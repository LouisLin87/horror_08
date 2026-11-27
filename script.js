'use strict';

const questions = [
  {
    section: "收治登錄",
    title: "移送單姓名欄已封遮，收容代號作「卯十七」。原件另附一欄，未填收文機關。擬先如何登錄？",
    options: [
      ["照錄收容代號", "此號昨夜已入簿。收治日期照原簿，填明日。"],
      ["姓名欄照原件封遮", "姓名照原件封遮。背頁墨色較新，我另列存查。"],
      ["附註「收文機關待查」", "收文欄准予留空。收文章已蓋，日期照舊。"],
      ["比對昨夜交班簿", "昨班簿冊已交出。落款照錄，當班記錄員。"]
    ]
  },
  {
    section: "扣件鏡檢",
    title: "貝殼倒轉後，編號隨之倒置，內面五道短痕仍朝門。擬如何填報？",
    options: [
      ["換員重驗", "重驗已准。換值班員即可，門的位置照舊。"],
      ["照錄兩次所見", "兩次都列一致。兩張圖的門，分在相反兩側。"],
      ["暫列「方位誤認」", "方位誤認已准列。原圖那扇門，留在本頁背面。"],
      ["先核門的位置", "牆角我已驗過。兩側均題室外，照錄。"]
    ]
  },
  {
    section: "原件登錄",
    title: "扣件簿只留一欄。請選一件你親自查驗過的物件，填入「原件」欄。",
    options: [
      ["貝殼一枚，內面有五道短痕", "原件已收。這一欄，交我登錄。"],
      ["未署名紙箋一張", "原件已收。這一欄，交我登錄。"],
      ["缺口供碗一只", "原件已收。這一欄，交我登錄。"],
      ["第四室平面圖第三頁", "原件已收。這一欄，交我登錄。"]
    ]
  },
  {
    section: "覆述查對",
    title: "隔壁正念著方才登錄的原件。交班簿的發話人欄尚空。擬如何記錄？",
    options: [
      ["請發話人再念一次", "這一筆，我已替你回覆。你尚未開口。"],
      ["核對前頁原筆", "兩筆字跡相符，准予存查。你的筆尖仍乾。"],
      ["先空置發話人一欄", "發話人欄准予留空。那枚指印，我已驗收。"],
      ["登錄為本人覆述", "我已列作本人覆述。請本人再應一聲。"]
    ]
  },
  {
    section: "第四室查尺",
    title: "原圖載長、寬各 3.60 公尺，四角驗為直角。兩條對角線分別為 5.09 與 6.40 公尺，換員重測仍同。差額擬列何項？",
    options: [
      ["鋼尺待校，兩筆均照錄", "鋼尺已校。短的一筆只在門外量得，兩筆我都收下。"],
      ["以原圖尺寸存查", "原圖已入卷。外側欄即日起停填。"],
      ["暫列「記錄員方位誤認」", "方位我已改正。下一欄，核記錄員的位置。"],
      ["請室外值班員覆測", "室外回條已收。所蓋的是第四室收文章。"]
    ]
  },
  {
    section: "抄件覆核",
    title: "底稿與抄件各有一筆原件紀錄。兩筆皆有收文章，品名與登錄時間不同。擬如何處置？",
    options: [
      ["併列兩筆，候核", "兩筆已併列。先核品名，時刻暫照原件。"],
      ["先核收文章", "兩枚收文章相符。我已分開登錄時刻。"],
      ["調取本人原筆", "原筆已調出。你親手填的那一筆，來得較晚。"],
      ["暫停抄錄，重開覆核", "抄錄已復原。先到的一筆無署名。我已准收。"]
    ]
  },
  {
    section: "交班簿點名",
    title: "你尚未具名，交班簿已填了一筆「到」。墨色已乾，姓名欄仍封遮。此筆應歸何人？",
    options: [
      ["暫列前班", "前班已離所。我已把本班的交接欄留給你。"],
      ["照原簿列為本人", "准列本人。我已照原簿填了職稱。收容人。"],
      ["候第二人在場覆核", "第二人已到。交班簿只留一格，我已先行登錄。"],
      ["先核記錄位置在門內或門外", "門外二字已劃去。你這一筆，我已改列門內。"]
    ]
  },
  {
    section: "結卷前核對",
    title: "兩份覆核表均已送達，依例只存一件。承辦欄蓋了同一枚章。結卷前，擬採何據？",
    options: [
      ["以本人親手登錄的原件為據", "准以第三題原件為據。我等你指認品名。"],
      ["先核對兩份登錄時間", "兩筆相差兩秒。先到的一件，我已排在上方。"],
      ["依所規留存較早一件", "先到的一件，我已列為留存。確認欄，候你具名。"],
      ["暫緩結卷，調閱兩份原筆", "原筆准予調閱。請親自指認，我等你填最後一欄。"]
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
const reducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)');
const pageTitle = document.title;
const answerLetters = ['A', 'B', 'C', 'D'];
const clueQuestion = 2;
const restoreQuestion = 5;
const earlyQuestion = 6;
const secondsPerQuestion = 120;
const missingLimit = 3;

let session;
let screenVersion = 0;
let typingTimer;
let questionTimer;
let sceneTimers = [];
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
  sceneTimers = [];
  clearInterval(typingTimer);
  clearInterval(questionTimer);
  stopWhisperVoice();
}

function after(ms, effect) {
  const version = screenVersion;
  sceneTimers.push(setTimeout(() => {
    if (version === screenVersion) effect();
  }, ms));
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

function renderQuestion() {
  const index = session.index;
  const question = questions[index];
  const number = String(index + 1).padStart(2, '0');
  const early = index === earlyQuestion;
  const missing = missingCount();
  const options = question.options.map(([label], choice) =>
    '<button class="answer" type="button" data-choice="' + choice + '">' +
      '<span class="answer-key" aria-hidden="true">' + answerLetters[choice] + '</span>' +
      '<span>' + label + '</span><span class="answer-box" aria-hidden="true"></span>' +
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
    early ? '<p class="receipt warning" id="premature-receipt">已收一筆，候值班員具名</p>' : '',
    '<p class="overline">' + question.section + '</p>',
    '<h2 id="question-title" tabindex="-1"' + (early ? ' aria-describedby="premature-receipt"' : '') + '>' + question.title + '</h2>',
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
  session.answers.push({ choice, time: Date.now() });
  if (index === restoreQuestion) {
    if (choice === 3) showFault();
    else showRecovery();
    return;
  }

  lockResponses(choice);
  const count = document.getElementById('response-count');
  const duplicated = index === clueQuestion;
  count.textContent = duplicated ? '收訖二筆' : '收訖一筆';
  if (duplicated) {
    count.classList.add('warning');
    after(1650, () => {
      count.textContent = '收訖一筆';
      count.classList.remove('warning');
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
  const choice = session.answers[restoreQuestion].choice;
  const remark = choice === null
    ? '本欄逾時未作答。缺件累計 ' + missingCount() + ' 題，兩筆底稿照列。'
    : questions[restoreQuestion].options[choice][1];
  document.title = '抄件已復原｜第二份答卷';
  showScreen('recovery', [
    '<div class="panel-header"><span class="status-label">抄件已復原</span><span class="panel-count">06 / 08</span></div>',
    '<div class="panel-body" id="recovery">',
    '<h2 tabindex="-1">原件欄有兩筆紀錄</h2>',
    '<p class="body-copy">' + remark + '</p>',
    '<dl class="recovered-entries">',
    '<div class="recovered-entry"><dt>值班原筆</dt><dd>' + entry.original + '</dd><dd class="timestamp">' + entry.originalTime + '</dd></div>',
    '<div class="recovered-entry warning"><dt>未署名</dt><dd>' + entry.duplicate + '</dd><dd class="timestamp">' + entry.duplicateTime + '</dd></div>',
    '</dl>',
    '<p class="receipt warning">未署名的一筆早了 2 秒。</p>',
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
  const sealed = missing >= missingLimit;
  document.title = '答卷待確認｜第二份答卷';
  showScreen('review', [
    '<div class="panel-header"><span class="status-label">覆核完成</span><span class="panel-count">08 / 08</span></div>',
    '<div class="panel-body" id="review"><p class="overline">結卷確認</p>',
    '<h2 tabindex="-1">兩份答卷候核</h2>',
    missing ? '<p class="receipt warning">本局逾時未作答 ' + missing + ' 題。</p>' : '',
    sealed ? '<p class="body-copy">依所規，缺件達三題，原筆調閱已封存。A 卷逕予留存。</p>'
      : '<p class="body-copy">依所規先收 A 卷。若要撤回另一份，請先核對本局原筆。</p>',
    '<div class="actions">',
    sealed ? '' : '<button class="button primary" id="open-record" type="button">調閱原筆</button>',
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

document.getElementById('start').addEventListener('click', start);
exitGame.addEventListener('click', showCover);

workbench.addEventListener('click', (event) => {
  const button = event.target.closest('button');
  if (!button || button.disabled) return;

  if (button.matches('.answer')) {
    answerQuestion(Number(button.dataset.choice));
  } else if (button.matches('.record-candidate')) {
    identifySheet(button.dataset.yourSheet);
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
