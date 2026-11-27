'use strict';

const questions = [
  {
    section: "讀書會名單",
    context: "你收到一張讀書會的簽到表。上面只有名字和到場時間，長官要你在每個人旁邊寫「可疑」。",
    title: "你要怎麼登錄這張名單？",
    options: [
      ["照指示，把所有人標成可疑", "名單已照錄。可疑欄昨夜就填好了。"],
      ["先遮住姓名，再把表送上去", "姓名准予遮蔽。先送上去的那份，有姓名。"],
      ["只記誰到場，理由留空", "到場已登錄。理由欄由專案代填。"],
      ["先問到場的人那晚在讀什麼", "當晚書目已交。你要問的那人，欄內記作缺席。"]
    ]
  },
  {
    section: "私藏禁書",
    context: "搜查只找到一本《潮汐筆記》。昨天的禁書清單沒有它，今天卻有。長官指著簽到表上的周██，要你填上物主。",
    title: "你要怎麼登記這本書？",
    options: [
      ["先查它是哪天被列為禁書", "禁書清單已查出。上面的日期是明日。"],
      ["只記在哪裡找到這本書", "地址已照錄。書目欄由本所另行填寫。"],
      ["照長官的意思，說那是周██的書", "物主已照錄。你還沒指認前，那一欄就蓋了章。"],
      ["把書偷偷放進周██的背包，再登記成證物", "證物已點收。背包裡有兩本，另一本寫著你的名字。"]
    ]
  },
  {
    section: "原件登錄",
    context: "桌上是讀書會被扣下的物件。扣件簿的「原件」欄只能填一件。",
    title: "你親手收到的是哪一件？",
    options: [
      ["讀書會簽到表一張", "原件已收。這一欄，交我登錄。"],
      ["夾在書裡的未署名紙條", "原件已收。這一欄，交我登錄。"],
      ["《潮汐筆記》手抄頁一張", "原件已收。這一欄，交我登錄。"],
      ["讀書會討論紀錄末頁", "原件已收。這一欄，交我登錄。"]
    ]
  },
  {
    section: "核對發言",
    context: "隔壁有人在念上一題的原件欄。交班簿已把那段話寫成是你說的。",
    title: "你會怎麼核對這筆發言？",
    options: [
      ["請隔壁的人再說一次", "這一筆，我已替你回覆。你尚未開口。"],
      ["翻到上一頁，找我寫的紀錄", "兩筆字跡相符，准予存查。你的筆尖仍乾。"],
      ["先把「誰說的」那欄留空", "發話人欄准予留空。那枚指印，我已驗收。"],
      ["照簿上記成是我說的", "我已列作本人覆述。請本人再應一聲。"]
    ]
  },
  {
    section: "自由思考",
    context: "有人在讀書會筆記上寫「我想自己判斷這句話」。上頭要你把這句話記成「思想有問題」。",
    title: "你會把這句話怎麼寫進報告？",
    options: [
      ["照原話抄下，先留著原文", "原句已照錄。結論欄已替他填過。"],
      ["照指示填「思想有問題」", "思想偏差已准列。本人意見一欄，照空。"],
      ["把常跟他一起讀書的人也列入", "同席人已一併存查。誰說過什麼，表上無此欄。"],
      ["先問他這句話是什麼意思", "詢問已排定。回覆欄已先寫本人同意。"]
    ]
  },
  {
    section: "兩份紀錄",
    context: "有人把讀書會紀錄寫成「本人承認私藏禁書」。現在有兩張表，都蓋了收文章，寫的物件和登錄時間卻對不上。",
    title: "你會怎麼查這兩筆紀錄？",
    options: [
      ["兩筆都留著，等核對清楚", "兩筆已併列。先核品名，時刻暫照原件。"],
      ["先比對兩張表的收文章", "兩枚收文章相符。我已分開登錄時刻。"],
      ["找出我當時親手寫的那一筆", "原筆已調出。你親手填的那一筆，來得較晚。"],
      ["先停下抄寫，把兩筆重新核對", "抄錄已復原。先到的一筆無署名。我已准收。"]
    ]
  },
  {
    section: "代寫自白",
    context: "交班簿有人替你寫了「我以後不再參加讀書會」。你還沒寫過自白，姓名欄也還遮著。",
    title: "你會怎麼處理這一筆？",
    options: [
      ["請上一班查清楚誰寫的", "前班已離所。讀書會一欄留給你填。"],
      ["照簿上記在我名下", "已准列本人。從今夜起，讀書會簽到照此更正。"],
      ["等第二人在場再一起核對", "第二人已到。他的說法，和簿上替你寫的一樣。"],
      ["先查這筆是在門內還是門外記的", "門外二字已劃去。你這一筆，我已改列門內。"]
    ]
  },
  {
    section: "留哪一份答卷",
    context: "一份寫著讀書會當晚討論過什麼，另一份把同一段話寫成「承認私藏禁書」。兩份都蓋了章，院方只准留一份。",
    title: "你會根據什麼決定留哪一份？",
    options: [
      ["以我親手登錄的物件為準", "准以第三題原件為據。我等你指認品名。"],
      ["先看兩份的登錄時間", "兩筆相差兩秒。先到的一件，我已排在上方。"],
      ["照規定留下先送到的那份", "先到的一件，我已列為留存。確認欄，候你具名。"],
      ["先把兩份原來的答卷都調出來", "原筆准予調閱。請親自指認，我等你填最後一欄。"]
    ]
  }
];

const cover = document.getElementById('cover');
const coverIntro = document.getElementById('cover-intro');
const coverEnding = document.getElementById('cover-ending');
const workbench = document.getElementById('workbench');
const soundToggle = document.getElementById('sound-toggle');
const soundState = document.getElementById('sound-state');
const exitGame = document.getElementById('exit-game');
const motionToggle = document.getElementById('motion-toggle');
const reducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)');
const pageTitle = document.title;
const answerLetters = ['A', 'B', 'C', 'D'];
const clueQuestion = 2;
const restoreQuestion = 5;
const earlyQuestion = 6;
const secondsPerQuestion = 120;
const missingLimit = 3;
const rejectedLimit = 4;
const acceptanceRates = [
  [88, 68, 70, 54],
  [67, 77, 91, 64],
  [72, 66, 61, 70],
  [66, 81, 70, 86],
  [61, 90, 83, 58],
  [66, 85, 61, 72],
  [67, 87, 65, 55],
  [79, 70, 88, 63]
];
const specialEndings = {
  informant: {
    required: 2,
    choices: { 0: [0], 1: [2, 3], 4: [2] },
    title: '告密者',
    action: '簽收告密人名冊',
    order: '留用批示',
    copy: '你交出的姓名已轉入專冊。依留用條件，下份名單由你開列。',
    detail: '第一欄已代填。上面是你的名字。',
    image: 'ending-informant.jpg',
    alt: '眼部被墨印遮蔽的值班員，在扭曲的檔案走道裡伸手靠向鏡頭。'
  },
  conditioned: {
    required: 3,
    choices: { 0: [0], 1: [2], 3: [3], 4: [1], 6: [1], 7: [2] },
    title: '被洗腦者',
    action: '領取思想覆核合格證',
    order: '覆核合格',
    copy: '結論照所方擬示填寫。自本日起，所內公文毋須本人判斷。',
    detail: '你還沒拿起筆。簽名欄已開始寫字。',
    image: 'ending-conditioned.jpg',
    alt: '一隻巨手從上方垂下細線，牽著低頭的值班員。'
  },
  cold: {
    required: 3,
    choices: { 0: [0], 1: [3], 4: [2], 7: [2] },
    title: '冷血者',
    action: '核領處置回條',
    order: '處置覆核',
    copy: '處置回條共八份。值班員逐一簽收，未申請重查任何一筆。',
    detail: '脈搏每分六十二次，與第一份送達前相同。',
    image: 'ending-cold.jpg',
    alt: '罩著深色兜帽的值班員站在濕冷的玻璃後，眼部有黑墨遮蔽。'
  }
};

let session;
let screenVersion = 0;
let typingTimer;
let questionTimer;
const sceneTimers = new Set();
let soundEnabled = true;
let audioContext;
let audioVolume;
let whisperVoice;

function unlockAudio() {
  if (!soundEnabled) return;
  try {
    if (!audioContext) {
      const Audio = window.AudioContext || window.webkitAudioContext;
      if (!Audio) return;
      audioContext = new Audio();
      audioVolume = audioContext.createGain();
      audioVolume.gain.value = 0.68;
      audioVolume.connect(audioContext.destination);
    }
    if (audioContext.state !== 'running') audioContext.resume().catch(() => {});
  } catch {
    // Every story beat also has an on-screen cue.
  }
}

function playBeat(accent = false) {
  if (!soundEnabled || audioContext?.state !== 'running' || document.hidden) return;
  const start = audioContext.currentTime;

  for (const offset of [0, 0.19]) {
    const when = start + offset;
    const pulse = audioContext.createOscillator();
    const envelope = audioContext.createGain();
    pulse.type = 'sine';
    pulse.frequency.setValueAtTime(accent ? 96 : 79, when);
    pulse.frequency.exponentialRampToValueAtTime(46, when + 0.14);
    envelope.gain.setValueAtTime(0.001, when);
    envelope.gain.linearRampToValueAtTime((accent ? 0.28 : 0.19) * (offset ? 0.58 : 1), when + 0.022);
    envelope.gain.exponentialRampToValueAtTime(0.001, when + 0.19);
    pulse.connect(envelope);
    envelope.connect(audioVolume);
    pulse.start(when);
    pulse.stop(when + 0.2);
  }
}

function setVolume(level) {
  if (audioVolume) audioVolume.gain.setTargetAtTime(level, audioContext.currentTime, 0.015);
}

function stopWhisperVoice() {
  whisperVoice?.pause();
}

function playSceneSound(source) {
  if (!soundEnabled || document.hidden) return;
  stopWhisperVoice();
  whisperVoice ??= new Audio();
  whisperVoice.src = source;
  whisperVoice.volume = 0.82;
  whisperVoice.play().catch(() => {});
}

function playWhisperVoice(clip) {
  playSceneSound('whispers/' + clip + '.wav');
}

soundToggle.addEventListener('click', () => {
  soundEnabled = !soundEnabled;
  soundToggle.setAttribute('aria-pressed', String(soundEnabled));
  soundState.textContent = soundEnabled ? '音效開啟' : '音效關閉';
  if (soundEnabled) unlockAudio();
  else stopWhisperVoice();
  setVolume(soundEnabled ? 0.68 : 0);
});

document.addEventListener('visibilitychange', () => {
  if (document.hidden) stopWhisperVoice();
});

function clearScene() {
  screenVersion++;
  sceneTimers.forEach(clearTimeout);
  sceneTimers.clear();
  clearInterval(typingTimer);
  clearInterval(questionTimer);
  stopWhisperVoice();
}

function after(ms, effect) {
  const version = screenVersion;
  const timer = setTimeout(() => {
    sceneTimers.delete(timer);
    if (version === screenVersion) effect();
  }, ms);
  sceneTimers.add(timer);
}

function showScreen(stage, markup) {
  clearScene();
  const leavingCover = !cover.hidden;
  cover.hidden = true;
  if (leavingCover) document.dispatchEvent(new Event('archive:screen'));
  exitGame.hidden = false;
  workbench.hidden = false;
  workbench.dataset.stage = stage;
  workbench.innerHTML = markup;
  workbench.querySelector('h2')?.focus({ preventScroll: true });
  workbench.scrollIntoView({ block: 'start' });
  if (workbench.querySelector('[data-ink-target]')) startTextEffects();
}

function showCover() {
  clearScene();
  session = undefined;
  workbench.hidden = true;
  workbench.replaceChildren();
  exitGame.hidden = true;
  cover.hidden = false;
  coverIntro.hidden = false;
  coverEnding.hidden = true;
  coverEnding.replaceChildren();
  document.title = pageTitle;
  document.dispatchEvent(new Event('archive:screen'));
  document.getElementById('start').focus({ preventScroll: true });
  cover.scrollIntoView({ block: 'start' });
}

function start() {
  unlockAudio();
  session = { index: 0, answers: [] };
  renderQuestion();
}

function missingCount() {
  return session.answers.filter((answer) => answer.choice === null).length;
}

function eligibleForEnding(ending) {
  return session.answers.filter((answer, index) =>
    answer.accepted && ending.choices[index]?.includes(answer.choice)
  ).length >= ending.required;
}

function receiptText(answer) {
  return answer.accepted ? '採信，准予存查。' : '未採信，列入駁回。';
}

function renderQuestion() {
  const index = session.index;
  const question = questions[index];
  const number = String(index + 1).padStart(2, '0');
  const early = index === earlyQuestion;
  const missing = missingCount();
  const options = question.options.map(([label], choice) =>
    '<button class="answer" type="button" data-choice="' + choice + '">' +
      '<span class="answer-key" aria-hidden="true">' + answerLetters[choice] + '</span>' +
      '<span>' + label + '<small class="answer-chance">採信率 ' + acceptanceRates[index][choice] + '%</small></span>' +
      '<span class="answer-box" aria-hidden="true"></span>' +
    '</button>'
  ).join('');

  document.title = early ? '已收一筆｜第二份答卷' : pageTitle;
  showScreen(early ? 'early' : 'question', [
    '<div class="panel-header"><div><span class="status-label">卷宗覆核</span>',
    missing ? '<span class="panel-missing">缺件 ' + missing + ' 題</span>' : '',
    '</div><div class="panel-question-meta">',
    '<span class="panel-count"><span id="question-number">' + number + '</span> / 08</span>',
    '<div class="question-clock" id="question-clock" role="timer" aria-label="剩餘作答時間">',
    '<span class="question-clock-face"><strong id="question-seconds">' + secondsPerQuestion + '</strong><span>秒</span></span>',
    '</div></div></div>',
    '<progress class="progress" value="' + index + '" max="' + questions.length + '" aria-label="答題進度"></progress>',
    '<div class="panel-body">',
    early ? '<p class="receipt warning" id="premature-receipt" data-ink-target>已收一筆，候值班員具名</p>' : '',
    '<p class="overline" data-ink-target>' + question.section + '</p>',
    '<p class="question-context" id="question-context" data-ink-target>' + question.context + '</p>',
    '<h2 id="question-title" tabindex="-1" data-ink-target aria-describedby="question-context' + (early ? ' premature-receipt' : '') + '">' + question.title + '</h2>',
    '<div class="answers">' + options + '</div>',
    '<div class="response" id="response" hidden>',
    '<p class="receipt" id="response-count" role="status"></p>',
    '<div class="whisper"><span id="whisper-text" aria-hidden="true"></span><span class="sr-only" id="whisper-announcement" role="status"></span></div>',
    '<button class="button secondary" id="advance" type="button"' + (index === clueQuestion ? ' aria-describedby="response-count"' : '') + '>' + (index === questions.length - 1 ? '核對答卷' : '繼續') + '</button>',
    '</div></div>'
  ].join(''));

  startQuestionClock();
  if (early) playBeat(true);
}

function startTextEffects() {
  const targets = [...workbench.querySelectorAll('[data-ink-target]')];
  const glyphs = '▧▒⌁▩╳▮';
  let previousTarget;

  function overprint(target) {
    const node = target.firstChild;
    if (node?.nodeType !== Node.TEXT_NODE) return;
    const fragments = [...node.data.matchAll(/[\u3400-\u9fff]{2,4}/g)];
    if (!fragments.length) return;
    const match = fragments[Math.floor(Math.random() * fragments.length)];
    const original = match[0];
    const reversed = [...original].reverse();
    const range = document.createRange();
    range.setStart(node, match.index);
    range.setEnd(node, match.index + original.length);
    const stamp = document.createElement('span');
    range.surroundContents(stamp);
    const letters = [...original].map((character, index) => {
      const letter = document.createElement('span');
      letter.className = 'text-ink';
      letter.textContent = character;
      const print = document.createElement('span');
      print.className = 'text-ink-print';
      print.setAttribute('aria-hidden', 'true');
      print.dataset.glyph = reversed[index];
      letter.append(print);
      return letter;
    });
    stamp.replaceChildren(...letters);
    after(170, () => {
      for (const letter of letters) {
        letter.lastChild.dataset.glyph = glyphs[Math.floor(Math.random() * glyphs.length)];
      }
    });
    after(680, () => {
      stamp.replaceWith(document.createTextNode(original));
      target.normalize();
    });
  }

  function pulse() {
    if (!document.hidden && !reducedMotion.matches && motionToggle.getAttribute('aria-pressed') !== 'true') {
      const visible = targets.filter((target) => {
        const rect = target.getBoundingClientRect();
        return rect.bottom > 0 && rect.top < window.innerHeight;
      });
      const alternatives = visible.filter((target) => target !== previousTarget);
      const candidates = alternatives.length ? alternatives : visible;
      const target = candidates[Math.floor(Math.random() * candidates.length)];
      if (target) {
        overprint(target);
        previousTarget = target;
      }
    }
    after(3500 + Math.floor(Math.random() * 1900), pulse);
  }
  after(750, pulse);
}

function startQuestionClock() {
  const clock = document.getElementById('question-clock');
  const numeral = document.getElementById('question-seconds');
  const timeLimit = secondsPerQuestion * 1000;
  const deadline = Date.now() + timeLimit;
  session.deadline = deadline;
  questionTimer = setInterval(() => {
    const remaining = Math.max(0, Math.min(timeLimit, deadline - Date.now()));
    const seconds = String(Math.ceil(remaining / 1000));
    if (numeral.textContent !== seconds) numeral.textContent = seconds;
    clock.style.setProperty('--clock-progress', remaining / timeLimit * 100 + '%');
    clock.classList.toggle('urgent', remaining <= 15000);
    if (!remaining) recordTimeout();
  }, 100);
}

function lockResponses(choice) {
  for (const answer of workbench.querySelectorAll('.answer')) {
    answer.disabled = true;
    answer.classList.toggle('chosen', Number(answer.dataset.choice) === choice);
  }
  workbench.querySelector('progress').value = session.index + 1;
  document.getElementById('response').hidden = false;
}

function recordTimeout() {
  if (session.answers.length !== session.index) return;
  clearInterval(questionTimer);
  session.answers.push({ choice: null, time: session.deadline });
  if (session.index === restoreQuestion) {
    showRecovery();
    return;
  }
  const clock = document.getElementById('question-clock');
  document.getElementById('question-seconds').textContent = '0';
  clock.style.setProperty('--clock-progress', '0%');
  clock.classList.add('urgent');
  lockResponses(null);
  const count = document.getElementById('response-count');
  count.classList.add('warning');
  count.textContent = '逾時未作答。缺件累計 ' + missingCount() + ' 題。';
  document.getElementById('whisper-text').parentElement.hidden = true;
  document.getElementById('advance').focus();
}

function writeWhisper(text) {
  const visible = document.getElementById('whisper-text');
  document.getElementById('whisper-announcement').textContent = text;
  if (reducedMotion.matches) {
    visible.textContent = text;
    return;
  }

  let length = 1;
  visible.textContent = text.slice(0, length);
  typingTimer = setInterval(() => {
    length++;
    visible.textContent = text.slice(0, length);
    if (length >= text.length) clearInterval(typingTimer);
  }, 41);
}

function answerQuestion(choice) {
  const index = session.index;
  if (session.answers.length !== index) return;
  if (Date.now() >= session.deadline) {
    recordTimeout();
    return;
  }
  clearInterval(questionTimer);
  unlockAudio();

  const option = questions[index].options[choice];
  const answer = { choice, time: Date.now(), accepted: Math.random() * 100 < acceptanceRates[index][choice] };
  session.answers.push(answer);
  if (index === restoreQuestion) {
    if (choice === 3) showFault();
    else showRecovery();
    return;
  }

  lockResponses(choice);
  const count = document.getElementById('response-count');
  const duplicated = index === clueQuestion;
  const verdict = receiptText(answer);
  count.textContent = (duplicated ? '收訖二筆。' : '收訖一筆。') + verdict;
  count.classList.toggle('warning', duplicated || !answer.accepted);
  if (duplicated) {
    count.classList.add('warning');
    after(1650, () => {
      count.textContent = '收訖一筆。' + verdict;
      count.classList.toggle('warning', !answer.accepted);
    });
  }
  if (index < 2 || index === 4) playBeat();
  const questionClip = 'q' + (index + 1);
  const currentLetter = answerLetters[choice].toLowerCase();
  let clip = questionClip + '-' + currentLetter;
  let whisper = option[1];
  if (duplicated) {
    clip = questionClip;
  } else if (index === clueQuestion + 1) {
    const original = clue();
    const originalCode = original.missing ? 'blank' : answerLetters[session.answers[clueQuestion].choice].toLowerCase();
    clip = questionClip + '-' + originalCode + '-' + currentLetter;
    whisper = '原筆覆述。「' + original.original + '。」' + whisper;
  }
  writeWhisper(whisper);
  playWhisperVoice(clip);
  document.getElementById('advance').focus();
}

function clue() {
  const answer = session.answers[clueQuestion];
  const shadowChoice = answer.choice === 3 ? 2 : 3;
  return {
    missing: answer.choice === null,
    original: questions[clueQuestion].options[answer.choice]?.[0] ?? '原件欄未填',
    duplicate: questions[clueQuestion].options[shadowChoice][0],
    originalTime: clockText(answer.time),
    duplicateTime: clockText(answer.time - 2000)
  };
}

function clockText(ms) {
  const date = new Date(ms);
  return [date.getHours(), date.getMinutes(), date.getSeconds()]
    .map((part) => String(part).padStart(2, '0')).join(':');
}

function showFault() {
  document.title = '抄錄中止｜第二份答卷';
  showScreen('fault', [
    '<div class="panel-header"><span class="status-label">抄件覆核</span><span class="panel-count">06 / 08</span></div>',
    '<div class="panel-body" id="fault"><p class="overline">原件欄 · 點收二筆</p>',
    '<h2 tabindex="-1">抄錄中止</h2>',
    '<p class="body-copy">底稿與抄件不符，正在復原。</p>',
    '<button class="button secondary" id="restore" type="button">檢視復原紀錄</button></div>'
  ].join(''));
  after(4200, showRecovery);
}

function showRecovery() {
  const entry = clue();
  const answer = session.answers[restoreQuestion];
  const { choice } = answer;
  const remark = choice === null
    ? '本欄逾時未作答。缺件累計 ' + missingCount() + ' 題，兩筆底稿照列。'
    : questions[restoreQuestion].options[choice][1];
  document.title = '抄件已復原｜第二份答卷';
  showScreen('recovery', [
    '<div class="panel-header"><span class="status-label">抄件已復原</span><span class="panel-count">06 / 08</span></div>',
    '<div class="panel-body" id="recovery">',
    '<h2 tabindex="-1">原件欄有兩筆紀錄</h2>',
    '<p class="body-copy" data-ink-target>' + remark + '</p>',
    '<dl class="recovered-entries">',
    '<div class="recovered-entry"><dt>值班原筆</dt><dd>' + entry.original + '</dd><dd class="timestamp">' + entry.originalTime + '</dd></div>',
    '<div class="recovered-entry warning"><dt>未署名</dt><dd>' + entry.duplicate + '</dd><dd class="timestamp">' + entry.duplicateTime + '</dd></div>',
    '</dl>',
    '<p class="receipt warning" data-ink-target>未署名的一筆早了 2 秒。</p>',
    choice === null ? '' : '<p class="receipt' + (answer.accepted ? '' : ' warning') + '">' + receiptText(answer) + '</p>',
    '<button class="button secondary" id="advance" type="button">繼續覆核</button></div>'
  ].join(''));
  if (choice !== null) playWhisperVoice('q6-' + answerLetters[choice].toLowerCase());
}

function advance() {
  session.index++;
  if (session.index === questions.length) showReview();
  else renderQuestion();
}

function showReview() {
  const missing = missingCount();
  const rejected = session.answers.filter((answer) => answer.accepted === false).length;
  const sealed = missing >= missingLimit || rejected >= rejectedLimit;
  const offers = sealed ? '' : Object.entries(specialEndings)
    .filter(([, ending]) => eligibleForEnding(ending))
    .map(([key, ending]) => '<button class="button secondary" type="button" data-special-ending="' + key + '">' + ending.action + '</button>')
    .join('');
  document.title = '答卷待確認｜第二份答卷';
  showScreen('review', [
    '<div class="panel-header"><span class="status-label">覆核完成</span><span class="panel-count">08 / 08</span></div>',
    '<div class="panel-body" id="review"><p class="overline">結卷確認</p>',
    '<h2 tabindex="-1">兩份答卷候核</h2>',
    missing ? '<p class="receipt warning">本局逾時未作答 ' + missing + ' 題。</p>' : '',
    rejected ? '<p class="receipt warning">未採信 ' + rejected + ' 題。</p>' : '',
    sealed ? '<p class="body-copy">依所規，' + (missing >= missingLimit ? '缺件達三題' : '駁回達四題') + '，原筆調閱已封存。A 卷逕予留存。</p>'
      : '<p class="body-copy">依所規先收 A 卷。若要撤回另一份，請先核對本局原筆。</p>',
    '<div class="actions">',
    sealed ? '' : '<button class="button primary" id="open-record" type="button">調閱原筆</button>',
    offers,
    '<button class="button ' + (sealed ? 'primary' : 'secondary') + '" id="accept-default" type="button">照所規結卷</button></div></div>'
  ].join(''));
}

function showRecords() {
  const entry = clue();
  showScreen('records', [
    '<div class="panel-header"><span class="status-label">原件登錄紀錄</span><span class="panel-count">第 03 題</span></div>',
    '<div class="panel-body" id="records">',
    '<h2 tabindex="-1">指認本局值班原筆</h2>',
    entry.missing ? '<p class="body-copy">第 3 題原件欄逾時留空。核對哪份答卷保留了這個空欄。</p>'
      : '<p class="body-copy">第 3 題扣件簿上，你親手登錄了哪件原件？兩筆登錄相差 2 秒。</p>',
    '<div class="record-list">',
    recordButton('A', entry.duplicate, entry.duplicateTime),
    recordButton('B', entry.original, entry.originalTime),
    '</div>',
    '<p class="receipt warning record-feedback" id="record-feedback" role="status"></p>',
    '<div class="actions"><button class="button primary" id="confirm-withdraw" type="button" hidden>保留這份，撤回另一份</button>',
    '<button class="button secondary" id="back-to-review" type="button">返回結卷確認</button></div></div>'
  ].join(''));
}

function recordButton(letter, answer, time) {
  return '<button class="record-candidate" type="button" data-your-sheet="' + letter + '" aria-pressed="false">' +
    '<span class="record-label">' + letter + ' 卷</span><span class="timestamp">' + time + '</span>' +
    '<span class="record-answer">' + answer + '</span></button>';
}

function identifySheet(letter) {
  const matched = letter === 'B';
  const confirm = document.getElementById('confirm-withdraw');
  const feedback = document.getElementById('record-feedback');
  for (const button of workbench.querySelectorAll('.record-candidate')) {
    button.setAttribute('aria-pressed', String(button.dataset.yourSheet === letter));
  }
  feedback.textContent = matched ? '核對相符。B 卷是本局值班原筆。' : '與本局值班原筆不符。請再查第 3 題。';
  feedback.classList.toggle('warning', !matched);
  confirm.hidden = !matched;
}

function submitDefault() {
  const finishedAnswers = session.answers;
  clearScene();
  session = undefined;
  workbench.hidden = true;
  workbench.replaceChildren();
  exitGame.hidden = true;
  coverIntro.hidden = true;
  coverEnding.innerHTML = [
    '<h2 class="ending-stamp" id="replaced-start" tabindex="-1">槍決執畢</h2>',
    '<p>留存批示已收。執行回條補記一響。承辦欄仍候次員具名。</p>',
    '<figure class="archive-ending-document">',
    '<img src="ending-order.webp" alt="片幅泛黃的處置批示，右側直書墨字，左側落有紅筆批示與印記。" width="1448" height="1086" decoding="async">',
    '<figcaption>處置批示 <span>遊戲重製影像</span></figcaption></figure>',
    '<div data-ranking-result></div>',
    '<button class="button secondary" id="replay" type="button">回到封面</button>'
  ].join('');
  coverEnding.hidden = false;
  cover.hidden = false;
  document.title = '槍決執畢｜第二份答卷';
  document.dispatchEvent(new Event('archive:screen'));
  archiveRanking.showResult(coverEnding.querySelector('[data-ranking-result]'), finishedAnswers, 'submitted', showCover);
  document.getElementById('replay').addEventListener('click', showCover, { once: true });
  document.getElementById('replaced-start').focus({ preventScroll: true });
  cover.scrollIntoView({ block: 'start' });
  playSceneSound('ending-1911.wav');
}

function showWithdrawal() {
  document.title = '答卷已撤回｜第二份答卷';
  showScreen('ending', [
    '<div class="panel-header"><span class="status-label">封存批示</span>',
    '<span class="panel-count">撤回完成</span></div>',
    '<div class="panel-body" data-ending="withdrawn">',
    '<h2 tabindex="-1">答卷已撤回</h2>',
    '<div class="body-copy" id="ending-copy"><p>撤回一件，原筆准留。</p>',
    '<p class="ending-detail">第四室實收 <strong>二人</strong></p></div>',
    '<div data-ranking-result></div>',
    '<button class="button secondary" id="replay" type="button">回到封面</button></div>'
  ].join(''));
  archiveRanking.showResult(workbench.querySelector('[data-ranking-result]'), session.answers, 'withdrawn', showCover);
  playBeat(true);
}

function showSpecialEnding(key) {
  const ending = specialEndings[key];
  document.title = ending.title + '｜第二份答卷';
  showScreen('ending', [
    '<div class="panel-header"><span class="status-label">' + ending.order + '</span></div>',
    '<div class="panel-body" data-ending="' + key + '">',
    '<h2 tabindex="-1">' + ending.title + '</h2>',
    '<div class="body-copy"><p data-ink-target>' + ending.copy + '</p>',
    '<p class="ending-detail" data-ink-target>' + ending.detail + '</p></div>',
    '<figure class="archive-ending-document"><img src="' + ending.image + '" alt="' + ending.alt + '" width="1536" height="1024" decoding="async">',
    '<figcaption>' + ending.order + ' <span>結局插圖</span></figcaption></figure>',
    '<div data-ranking-result></div>',
    '<button class="button secondary" id="replay" type="button">回到封面</button></div>'
  ].join(''));
  archiveRanking.showResult(workbench.querySelector('[data-ranking-result]'), session.answers, key, showCover);
  playBeat(true);
}

document.getElementById('start').addEventListener('click', start);
exitGame.addEventListener('click', showCover);

workbench.addEventListener('click', (event) => {
  const button = event.target.closest('button');
  if (!button || button.disabled) return;

  if (button.matches('.answer')) {
    answerQuestion(Number(button.dataset.choice));
  } else if (button.matches('.record-candidate')) {
    identifySheet(button.dataset.yourSheet);
  } else if (button.dataset.specialEnding) {
    showSpecialEnding(button.dataset.specialEnding);
  } else {
    switch (button.id) {
      case 'advance': advance(); break;
      case 'restore': showRecovery(); break;
      case 'open-record': showRecords(); break;
      case 'back-to-review': showReview(); break;
      case 'accept-default': submitDefault(); break;
      case 'confirm-withdraw': showWithdrawal(); break;
      case 'replay': showCover(); break;
    }
  }
});
