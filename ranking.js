'use strict';

const archiveRanking = (() => {
  const cloud = archiveRankingCloud;
  const metrics = [
    { key: 'cold', label: '冷血程度' },
    { key: 'conditioned', label: '被洗腦程度' },
    { key: 'agency', label: '自主判斷流失' }
  ];
  // Per-choice points follow the question order in script.js. The original item
  // in question 3 is evidence for the ending and does not affect the rating.
  const pointsByQuestion = [
    [[1, 3, 2], [0, 2, 1], [1, 1, 1], [0, 0, 0]],
    [[0, 1, 1], [0, 0, 0], [2, 4, 3], [3, 1, 0]],
    null,
    [[1, 0, 1], [0, 0, 0], [1, 2, 2], [2, 3, 4]],
    [[0, 0, 0], [3, 4, 4], [4, 3, 3], [1, 1, 1]],
    [[0, 0, 0], [2, 3, 3], [0, 0, 0], [1, 1, 0]],
    [[1, 2, 1], [3, 3, 4], [0, 0, 0], [0, 1, 0]],
    [[0, 0, 0], [1, 0, 0], [4, 4, 4], [0, 0, 0]]
  ];
  const archivePoints = [4, 4, 4];
  const storagePrefix = 'qing-v8-ranking:';
  const outboxPrefix = 'qing-v8-outbox:';
  const surnames = '江許林沈周溫白嚴方洪蘇何邱曾傅宋葉簡紀梁陸韓伍潘';
  const endings = '禾岑霧榆霽澄珩聿硯黎朔晞遙弦沐樺若蘆桐青嶼衡弈稚淵瑄蔚荻竹澤';
  const displaySurnames = surnames + '陳黃張李王吳劉蔡楊鄭謝郭賴徐羅高鄒戴鍾馮杜彭袁夏魏程古游毛石田范施萬莊盧藍廖';
  const displayEndings = endings + '寧玥安知清晗霖瑾微辰祺璟靖桓槿森遲昀亦晴渟恆琛舟蕙允然曲羽笙蘅漪松枝庭璘倚';
  const mask = '██';
  const temporary = [];
  const panel = document.getElementById('archive-ranking');
  const filter = document.getElementById('ranking-metric');
  const table = document.getElementById('ranking-table');
  const tbody = document.getElementById('ranking-rows');
  const scoreTitle = document.getElementById('ranking-score-title');
  const empty = document.getElementById('ranking-empty');
  const template = document.getElementById('ranking-result-template');
  const syncStatus = document.getElementById('ranking-sync-status');
  const pending = new Map();
  const inFlight = new Map();
  let board;
  let boardRequest = 0;
  let uploadQueue = Promise.resolve();
  let activeCloudResult;

  function rate(answers, ending) {
    return Object.fromEntries(metrics.map(({ key }, index) => {
      let total = ending === 'submitted' ? archivePoints[index] : 0;
      let possible = archivePoints[index];
      for (const [question, choices] of pointsByQuestion.entries()) {
        if (!choices) continue;
        possible += Math.max(...choices.map((points) => points[index]));
        const choice = answers[question].choice;
        if (choice !== null) total += choices[choice][index];
      }
      return [key, Math.round(total / possible * 100)];
    }));
  }

  // Only the visible edge characters are generated. The middle never has a name character.
  function maskedAlias(seed) {
    let hash = 2166136261;
    for (const character of seed) hash = Math.imul(hash ^ character.charCodeAt(0), 16777619);
    const slot = (hash >>> 0) % (surnames.length * endings.length);
    return surnames[Math.floor(slot / endings.length)] + mask + endings[slot % endings.length];
  }

  function hasMaskedAlias(alias) {
    return typeof alias === 'string' && alias.length === 4 && alias.slice(1, 3) === mask &&
      surnames.includes(alias[0]) && endings.includes(alias[3]);
  }

  function showAlias(element, alias) {
    // Interpret the masked alias returned by the existing leaderboard as a slot.
    // Mapping the slot at display time also keeps local results and the shared board consistent.
    const slot = surnames.indexOf(alias[0]) * endings.length + endings.indexOf(alias[3]);
    const displaySlot = (slot * 137 + 53) % (displaySurnames.length * displayEndings.length);
    const surname = displaySurnames[Math.floor(displaySlot / displayEndings.length)];
    const ending = displayEndings[displaySlot % displayEndings.length];
    const block = document.createElement('span');
    block.className = 'ranking-name-mask';
    block.setAttribute('role', 'img');
    block.setAttribute('aria-label', '姓名中間已遮蔽');
    block.textContent = mask;
    element.replaceChildren(document.createTextNode(surname), block, document.createTextNode(ending));
  }

  function listEntries() {
    const entries = [...temporary];
    try {
      const storage = window.localStorage;
      for (let index = 0; index < storage.length; index++) {
        const key = storage.key(index);
        if (!key?.startsWith(storagePrefix)) continue;
        try {
          const entry = JSON.parse(storage.getItem(key));
          if (Number.isFinite(entry?.time) &&
              metrics.every(({ key }) => Number.isInteger(entry.scores?.[key]) &&
                entry.scores[key] >= 0 && entry.scores[key] <= 100)) {
            const alias = hasMaskedAlias(entry.alias) ? entry.alias : maskedAlias(key);
            const record = { alias, time: entry.time, scores: entry.scores };
            entries.push({ ...record, id: key });
            if (alias !== entry.alias) {
              try { storage.setItem(key, JSON.stringify(record)); }
              catch { /* Still display the anonymized record when storage is read-only. */ }
            }
          }
        } catch {
          // A damaged record does not stop the remaining scores from loading.
        }
      }
    } catch {
      // Browsers can block storage for a local file or a private session.
    }
    return entries;
  }

  function addEntry(id, alias, scores) {
    const entry = { alias, time: Date.now(), scores };
    let saved = true;
    // One independent storage key per run lets two tabs register without overwriting each other.
    try {
      window.localStorage.setItem(id, JSON.stringify(entry));
    } catch {
      temporary.push({ ...entry, id });
      saved = false;
    }
    render();
    return saved;
  }

  function rememberPending(run) {
    pending.set(run.id, run);
    try {
      window.localStorage.setItem(outboxPrefix + run.id, JSON.stringify({ ...run, endpoint: cloud.endpoint }));
      return true;
    } catch {
      return false;
    }
  }

  function recoverPending() {
    try {
      const storage = window.localStorage;
      for (let i = 0; i < storage.length; i++) {
        const key = storage.key(i);
        if (!key?.startsWith(outboxPrefix)) continue;
        try {
          const entry = JSON.parse(storage.getItem(key));
          // A deployment change must not forward unfinished uploads to a new owner.
          if (entry?.endpoint === cloud.endpoint && cloud.validRun(entry) && key === outboxPrefix + entry.id) {
            pending.set(entry.id, { id: entry.id, scores: entry.scores });
          }
        } catch {
          // Leave unreadable records alone and continue with the remainder.
        }
      }
    } catch {
      // The in-memory queue is still available if the browser blocks storage.
    }
  }

  function acceptBoard(receipt) {
    board = receipt.board;
    syncStatus.textContent = '';
    render();
  }

  async function refreshCloud() {
    const request = ++boardRequest;
    if (!board) syncStatus.textContent = '正在讀取共用排行。';
    try {
      const receipt = await cloud.read();
      if (request === boardRequest) acceptBoard(receipt);
    } catch {
      if (request === boardRequest) {
        syncStatus.textContent = board ? '共用榜暫時無法更新，顯示上次讀取結果。' : '共用榜暫時無法讀取。';
      }
    }
  }

  function uploadRun(run) {
    if (inFlight.has(run.id)) return inFlight.get(run.id);
    const attempt = uploadQueue.then(async () => {
      const receipt = await cloud.submit(run);
      pending.delete(run.id);
      try { window.localStorage.removeItem(outboxPrefix + run.id); }
      catch { /* The server deduplicates this run if a stored retry remains. */ }
      // Prevent a slower fetch started before the confirmed save from replacing its board.
      boardRequest++;
      acceptBoard(receipt);
      if (activeCloudResult?.id === run.id && activeCloudResult.result.isConnected) {
        activeCloudResult.retry.hidden = true;
        activeCloudResult.status.textContent = '已登錄共用排行。';
      }
    }).finally(() => inFlight.delete(run.id));
    inFlight.set(run.id, attempt);
    uploadQueue = attempt.catch(() => {});
    return attempt;
  }

  async function retryPending() {
    for (const run of [...pending.values()]) {
      if (!pending.has(run.id)) continue;
      try { await uploadRun(run); }
      catch { break; }
    }
  }

  function render() {
    const metric = metrics.find(({ key }) => key === filter.value) || metrics[0];
    const leaders = cloud.endpoint
      ? (board?.[metric.key] || []).filter((entry) => hasMaskedAlias(entry?.alias) &&
        Number.isInteger(entry.score) && entry.score >= 0 && entry.score <= 100).slice(0, 5)
      : listEntries().sort((a, b) => b.scores[metric.key] - a.scores[metric.key] ||
        b.time - a.time || a.id.localeCompare(b.id)).slice(0, 5)
        .map((entry) => ({ alias: entry.alias, score: entry.scores[metric.key] }));
    tbody.replaceChildren();
    for (const [index, leader] of leaders.entries()) {
      const row = tbody.insertRow();
      row.insertCell().textContent = String(index + 1).padStart(2, '0');
      showAlias(row.insertCell(), leader.alias);
      row.insertCell().textContent = leader.score;
    }
    scoreTitle.textContent = metric.label;
    table.hidden = !leaders.length;
    empty.hidden = Boolean(leaders.length) || Boolean(cloud.endpoint && !board);
  }

  function showResult(mount, answers, ending, backToCover) {
    const scores = rate(answers, ending);
    const token = window.crypto?.randomUUID?.() ||
      Date.now().toString(36) + Math.random().toString(36).slice(2).padEnd(16, '0');
    const id = storagePrefix + token;
    const alias = maskedAlias(id);
    const result = template.content.firstElementChild.cloneNode(true);
    const form = result.querySelector('.ranking-form');
    const status = result.querySelector('.ranking-status');
    const view = result.querySelector('[data-view-ranking]');
    const retry = result.querySelector('[data-retry-ranking]');
    showAlias(result.querySelector('[data-ranking-alias]'), alias);
    for (const { key } of metrics) {
      result.querySelector('[data-rating="' + key + '"]').textContent = scores[key];
    }

    mount.replaceChildren(result);
    if (cloud.endpoint) {
      const run = { id, scores };
      const saved = rememberPending(run);
      form.hidden = true;
      view.hidden = false;
      activeCloudResult = { id, result, retry, status };
      const upload = async () => {
        retry.hidden = true;
        status.textContent = '正在上傳匿名評分。';
        try {
          await uploadRun(run);
        } catch {
          retry.hidden = false;
          status.textContent = saved
            ? '尚未收到上傳確認。分數已保留，連線後會重試。'
            : '尚未收到上傳確認。分數暫存在本頁，可點擊重試。';
        }
      };
      retry.addEventListener('click', upload);
      upload();
    } else {
      let registered = false;
      form.addEventListener('submit', (event) => {
        event.preventDefault();
        if (registered) return;
        registered = true;
        const saved = addEntry(id, alias, scores);
        view.hidden = false;
        view.focus();
        form.hidden = true;
        status.textContent = saved
          ? '這一局已登錄到本機排行。'
          : '目前瀏覽器無法保存。這一局的排行紀錄會保留到關閉此頁或重新整理。';
      });
    }
    view.addEventListener('click', () => {
      backToCover();
      panel.focus({ preventScroll: true });
      panel.scrollIntoView({ block: 'start' });
      if (cloud.endpoint) refreshCloud();
    });
  }

  filter.addEventListener('change', render);
  if (cloud.endpoint) {
    document.getElementById('ranking-scope').textContent = '跨裝置共用排行 · 完成後自動上傳匿名評分';
    empty.textContent = '共用排行尚無紀錄。完成一次覆核後會自動登錄。';
    document.getElementById('ranking-link').addEventListener('click', refreshCloud);
    window.addEventListener('online', () => {
      recoverPending();
      retryPending();
      refreshCloud();
    });
    recoverPending();
    retryPending();
    refreshCloud();
  } else {
    if (cloud.invalidConfig) syncStatus.textContent = '共用排行網址格式有誤，目前顯示本機排行。';
    window.addEventListener('storage', (event) => {
      if (event.key === null || event.key.startsWith(storagePrefix)) render();
    });
  }
  render();

  return { showResult };
})();

