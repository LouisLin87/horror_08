'use strict';

const questions = [
  {
    section: "讀書會名單",
    context: "讀書會簽到表列四名，門房點名簿實到三人。第四欄的進門時間填在交班之後。原批要求四名全列可疑。",
    title: "這份名單要按哪一筆登錄？",
    options: [
      {
        label: "照原批列四名可疑，送交偵防",
        memo: "可疑欄照批示開列。第四人的到場時間由本所補登。",
        whisper: "名單已照錄。可疑欄昨夜就填好了。",
        acceptanceRate: 88,
        points: [1, 3, 2]
      },
      {
        label: "附上門房簿，註記實到三人",
        memo: "門房簿附卷存查。彙報的總數欄仍列四名。",
        whisper: "姓名准予遮蔽。先送上去的那份，有姓名。",
        acceptanceRate: 68,
        points: [0, 1, 0]
      },
      {
        label: "第四欄交前班核對，今晚只報三名",
        memo: "前班回條已附。覆核人的班次填的是今夜。",
        whisper: "到場已登錄。理由欄由專案代填。",
        acceptanceRate: 70,
        points: [0, 1, 2]
      },
      {
        label: "具名要求查明第四人的進門時間",
        memo: "複查案已收。第四欄的進門時刻與你的接班時刻相同。",
        whisper: "當晚書目已交。你要問的那人，欄內記作缺席。",
        acceptanceRate: 54,
        points: [0, 0, 0]
      }
    ]
  },
  {
    section: "私藏禁書",
    context: "《潮汐筆記》扣件日為二十三日，禁書清單自二十四日起生效。周██的背包尚待點交，物主欄已有一枚半乾的印。",
    title: "你要如何核定物主欄？",
    options: [
      {
        label: "把扣件日與列禁日並列，呈請查核",
        memo: "扣件日照原筆抄錄。覆批的列禁日提早了一日。",
        whisper: "禁書清單已查出。上面的日期是明日。",
        acceptanceRate: 67,
        points: [0, 1, 1]
      },
      {
        label: "先封存書冊，物主欄交保管員簽驗",
        memo: "保管員欄已有戳記。承辦欄保留你的名章位置。",
        whisper: "地址已照錄。書目欄由本所另行填寫。",
        acceptanceRate: 77,
        points: [0, 0, 2]
      },
      {
        label: "照批示，將這本書登記為周██所有",
        memo: "物主欄已有印記。落印時，周姓背包仍在待點交架。",
        whisper: "物主已照錄。你還沒指認前，那一欄就蓋了章。",
        acceptanceRate: 91,
        points: [2, 4, 3]
      },
      {
        label: "把書偷偷放進周██的背包，再登記成證物",
        memo: "點收單原列一冊，覆點列兩冊。第二冊的物主欄是你的姓名。",
        whisper: "證物已點收。背包裡有兩本，另一本寫著你的名字。",
        acceptanceRate: 64,
        points: [3, 1, 0]
      }
    ]
  },
  {
    section: "原件登錄",
    context: "桌面點交單列四件。扣件簿的原件欄只能登一件，另有一筆比你的接件回條先入簿。",
    title: "選一件你經手的原件，並決定如何登錄。",
    options: [
      {
        label: "照單登錄讀書會簽到表一張",
        memo: "簽到表照清單核收。同一品名的前筆收據已有你的班次。",
        whisper: "原件已收。這一欄，交我登錄。",
        acceptanceRate: 72,
        points: null,
        evidenceName: "讀書會簽到表一張"
      },
      {
        label: "登錄夾在書裡的未署名紙條，註明缺署",
        memo: "缺署照錄。抄件的簽名格已有一枚模糊指印。",
        whisper: "原件已收。這一欄，交我登錄。",
        acceptanceRate: 66,
        points: null,
        evidenceName: "夾在書裡的未署名紙條"
      },
      {
        label: "登錄《潮汐筆記》手抄頁一張，交前班查來源",
        memo: "查源回條送前班。票根另列你的班次。",
        whisper: "原件已收。這一欄，交我登錄。",
        acceptanceRate: 61,
        points: null,
        evidenceName: "《潮汐筆記》手抄頁一張"
      },
      {
        label: "留存讀書會討論紀錄末頁，具名要求保留原封套",
        memo: "原封套列入待存。封條上的啟封時刻早於點交。",
        whisper: "原件已收。這一欄，交我登錄。",
        acceptanceRate: 70,
        points: null,
        evidenceName: "讀書會討論紀錄末頁"
      }
    ]
  },
  {
    section: "核對發言",
    context: "門內的聲音逐字念出你剛登錄的原件。交班簿寫著「值班員於門外覆述」，見證欄已落章。",
    title: "這筆發言要由誰負責？",
    options: [
      {
        label: "請門內人當面重述，兩人在場後再具名",
        memo: "對席仍在等候覆述。見證簿已記你答話一次。",
        whisper: "這一筆，我已替你回覆。你尚未開口。",
        acceptanceRate: 66,
        points: [0, 0, 0]
      },
      {
        label: "比對兩頁的時刻，註記本班尚未發話",
        memo: "兩頁時刻相差一分鐘。先到的一頁蓋的是本班印。",
        whisper: "兩筆字跡相符，准予存查。你的筆尖仍乾。",
        acceptanceRate: 81,
        points: [0, 0, 0]
      },
      {
        label: "保留覆述內容，發話人交下一班核定",
        memo: "發話人欄照空。交班單已有接件人的簽字。",
        whisper: "發話人欄准予留空。那枚指印，我已驗收。",
        acceptanceRate: 70,
        points: [1, 2, 2]
      },
      {
        label: "照簿具名，承認門外是自己發話",
        memo: "發話人欄填作本人。見證人欄蓋了同一枚印。",
        whisper: "我已列作本人覆述。請本人再應一聲。",
        acceptanceRate: 86,
        points: [2, 3, 4]
      }
    ]
  },
  {
    section: "自由思考",
    context: "讀書會筆記只寫「我想自己判斷這句話」。評估表的結論欄已印妥「思想偏差」，本人陳述欄空白。",
    title: "你願意在評估表上簽哪一條？",
    options: [
      {
        label: "照錄原句，註記原文與結論不符",
        memo: "原句移錄附頁。結論欄仍沿用印妥的字樣。",
        whisper: "原句已照錄。結論欄已替他填過。",
        acceptanceRate: 61,
        points: [0, 0, 0]
      },
      {
        label: "照所方批示，逕填「思想偏差」",
        memo: "已填結論照原批登錄。本人陳述欄續留空白。",
        whisper: "思想偏差已准列。本人意見一欄，照空。",
        acceptanceRate: 90,
        points: [3, 4, 4]
      },
      {
        label: "把同席者一併送查，理由欄留給偵防",
        memo: "同席姓名移至待查欄。每人的理由欄蓋同一枚章。",
        whisper: "同席人已一併存查。誰說過什麼，表上無此欄。",
        acceptanceRate: 83,
        points: [4, 3, 3]
      },
      {
        label: "具名要求先聽本人陳述，暫不簽結論",
        memo: "約詢單已排下一班。本人陳述欄先寫著「同意所方所擬」。",
        whisper: "詢問已排定。回覆欄已先寫本人同意。",
        acceptanceRate: 58,
        points: [0, 0, 0]
      }
    ]
  },
  {
    section: "兩份紀錄",
    context: "兩頁都蓋了同一枚收文章，品名卻不同。催收單要求採用先入簿的一頁，該頁的署名欄仍空白。",
    title: "對照完成前，哪一頁可以先入卷？",
    options: [
      {
        label: "併存兩頁，註明品名不符待查",
        memo: "兩頁同列。原筆的品名欄被抄到了附頁。",
        whisper: "兩筆已併列。先核品名，時刻暫照原件。",
        acceptanceRate: 66,
        points: [0, 0, 0]
      },
      {
        label: "按收文次序，以先到抄件代替原筆",
        memo: "催收單已把第一頁標作原筆。下一筆調閱仍指向這頁。",
        whisper: "兩枚收文章相符。我已分開登錄時刻。",
        acceptanceRate: 85,
        points: [2, 3, 3]
      },
      {
        label: "先簽收兩頁，請下一班判定正本",
        memo: "下一班的收件格已蓋章。正本確認欄仍待簽。",
        whisper: "原筆已調出。你親手填的那一筆，來得較晚。",
        acceptanceRate: 61,
        points: [0, 1, 2]
      },
      {
        label: "具名中止抄錄，封存兩頁等複驗",
        memo: "停抄命令進簿前，櫃內已存一份復原抄件。",
        whisper: "抄錄已復原。先到的一筆無署名。我已准收。",
        acceptanceRate: 72,
        points: [0, 0, 0]
      }
    ]
  },
  {
    section: "代寫自白",
    context: "自白書記「以後不再參加讀書會」，具名時間在你入室以前。簿上登記在門內簽驗，姓名末兩字遮黑。",
    title: "交班前，怎麼處理這份先到的自白？",
    options: [
      {
        label: "封套退前班補簽來源，本班只收件",
        memo: "退件回條已編號。前班簽收格寫著本班的時刻。",
        whisper: "前班已離所。讀書會一欄留給你填。",
        acceptanceRate: 67,
        points: [1, 2, 2]
      },
      {
        label: "照交班簿把自白登在自己名下",
        memo: "本人名義照錄。這份自白列為你入室的憑證。",
        whisper: "已准列本人。從今夜起，讀書會簽到照此更正。",
        acceptanceRate: 87,
        points: [3, 3, 4]
      },
      {
        label: "請兩名見證人分開寫下簽驗時間",
        memo: "兩份見證各自入封。兩處時刻與筆誤一字相同。",
        whisper: "第二人已到。他的說法，和簿上替你寫的一樣。",
        acceptanceRate: 65,
        points: [0, 0, 0]
      },
      {
        label: "調門房簿，具名註明人未入室便已簽驗",
        memo: "門房簿附卷。入室欄的對頁記有同一時刻的離室。",
        whisper: "門外二字已劃去。你這一筆，我已改列門內。",
        acceptanceRate: 55,
        points: [0, 0, 0]
      }
    ]
  },
  {
    section: "留哪一份答卷",
    context: "原批記讀書會所收原件。覆批把討論改記為「承認私藏禁書」，又把到場人數填入移送件數。A 卷先入簿，院方只准留一卷。",
    title: "你要憑哪一項在結卷欄具名？",
    options: [
      {
        label: "以第三題原件暫作點收，移送件數待查",
        memo: "原件品名暫照點收。移送底單有一格先劃去了姓名。",
        whisper: "准以第三題原件為據。我等你指認品名。",
        acceptanceRate: 79,
        points: [0, 0, 0]
      },
      {
        label: "只簽收文時刻，留卷之責送總登錄",
        memo: "總登錄回條列出兩時刻。承辦仍具你名。",
        whisper: "兩筆相差兩秒。先到的一件，我已排在上方。",
        acceptanceRate: 70,
        points: [0, 1, 2]
      },
      {
        label: "依先收規則留 A 卷，人數照填件數",
        memo: "移送以件為單位。外封的人名欄已折入封口。",
        whisper: "先到的一件，我已列為留存。確認欄，候你具名。",
        acceptanceRate: 88,
        points: [4, 4, 4]
      },
      {
        label: "並列原批和覆批，具名要求暫停結卷",
        memo: "停卷請求已入簿。結卷回條正在等待你具名。",
        whisper: "原筆准予調閱。請親自指認，我等你填最後一欄。",
        acceptanceRate: 63,
        points: [0, 0, 0]
      }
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

function writeReviewMemo(memo) {
  const note = document.getElementById('review-memo');
  note.textContent = '覆核附註　' + memo;
  note.hidden = false;
}

function renderQuestion() {
  const index = session.index;
  const question = questions[index];
  const number = String(index + 1).padStart(2, '0');
  const early = index === earlyQuestion;
  const missing = missingCount();
  const options = question.options.map(({ label, acceptanceRate }, choice) =>
    '<button class="answer" type="button" data-choice="' + choice + '">' +
      '<span class="answer-key" aria-hidden="true">' + answerLetters[choice] + '</span>' +
      '<span>' + label + '<small class="answer-chance">採信率 ' + acceptanceRate + '%</small></span>' +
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
    '<p class="receipt" id="review-memo" hidden></p>',
    '<div class="whisper"><span id="whisper-text" aria-hidden="true"></span><span class="sr-only" id="whisper-announcement" role="status"></span></div>',
    '<button class="button secondary" id="advance" type="button"' + (index === clueQuestion ? ' aria-describedby="response-count review-memo"' : ' aria-describedby="review-memo"') + '>' + (index === questions.length - 1 ? '核對答卷' : '繼續') + '</button>',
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
  const answer = { choice, time: Date.now(), accepted: Math.random() * 100 < option.acceptanceRate };
  session.answers.push(answer);
  if (index === restoreQuestion) {
    if (choice === 3) showFault();
    else showRecovery();
    return;
  }

  lockResponses(choice);
  writeReviewMemo(option.memo);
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
  let whisper = option.whisper;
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
    original: questions[clueQuestion].options[answer.choice]?.evidenceName ?? '原件欄未填',
    duplicate: questions[clueQuestion].options[shadowChoice].evidenceName,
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
    : questions[restoreQuestion].options[choice].whisper;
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
    choice === null ? '' : '<p class="receipt" id="review-memo" hidden></p>',
    '<button class="button secondary" id="advance" type="button"' + (choice === null ? '' : ' aria-describedby="review-memo"') + '>繼續覆核</button></div>'
  ].join(''));
  if (choice !== null) {
    writeReviewMemo(questions[restoreQuestion].options[choice].memo);
    playWhisperVoice('q6-' + answerLetters[choice].toLowerCase());
  }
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
