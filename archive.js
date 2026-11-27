'use strict';

(() => {
  const cover = document.getElementById('cover');
  const intro = document.getElementById('cover-intro');
  const dialog = document.getElementById('dossier-dialog');
  const dialogTitle = document.getElementById('dossier-label');
  const closeButton = document.getElementById('close-dossier');
  const toggle = document.getElementById('motion-toggle');
  const check = document.getElementById('archive-checked');
  const ruling = document.getElementById('ruling');
  const annotation = document.getElementById('archive-annotation');
  const residue = document.getElementById('archive-residue');
  const reduced = window.matchMedia('(prefers-reduced-motion: reduce)');
  const canHover = window.matchMedia('(any-hover: hover) and (any-pointer: fine)');
  const targets = [...cover.querySelectorAll('[data-glitch]')];
  const blocked = 'script,style,button,a,input,textarea,select,label,[contenteditable],[aria-live],[role="status"],[aria-hidden="true"],[data-no-glitch="true"]';
  const titleByRecord = {
    dossier: '04 室觀察檔案',
    plan: '第四室平面圖',
    log: '交班補錄',
    'room-photo': '第四室門外',
    'staff-photo': '交班點名',
    history: '史料背景'
  };
  const opened = new Map();
  const section = intro.querySelector('[data-archive-section]');

  let paused = false;
  let effect;
  let ambientTimer;
  let hoverTimer;
  let cueTimer;
  let sectionTimer;
  let scrollFrame;
  let origin;
  let currentRecord;
  let fallback = false;
  let covered = [];
  let eligibleAfter = performance.now() + 5000;
  let lastInput = performance.now();
  let previousScroll = window.scrollY;
  let previousScrollTime = performance.now();
  let sectionVisible = false;
  let sectionSeen = false;
  let nextAllowed = new WeakMap();

  const random = (minimum, maximum) => Math.floor(minimum + Math.random() * (maximum - minimum + 1));
  const atHome = () => !cover.hidden && !intro.hidden;
  const allowed = () => atHome() && !origin && !document.hidden && !paused && !reduced.matches;

  function visible(node) {
    const rect = node.getBoundingClientRect();
    return rect.width > 0 && rect.height > 0 && rect.bottom > 0 && rect.top < window.innerHeight;
  }

  function textOf(target) {
    if (target.closest(blocked)) return '';
    const walker = document.createTreeWalker(target, NodeFilter.SHOW_TEXT, {
      acceptNode(node) {
        return node.parentElement.closest(blocked) ? NodeFilter.FILTER_REJECT : NodeFilter.FILTER_ACCEPT;
      }
    });
    let text = '';
    while (walker.nextNode()) text += walker.currentNode.nodeValue;
    return text.trim();
  }

  function cancelEffect() {
    if (!effect) return;
    for (const timer of effect.timers) clearTimeout(timer);
    for (const { target, layer } of effect.layers) {
      layer.remove();
      target.classList.remove('ink-obscured', 'ink-ghost');
    }
    effect = undefined;
  }

  function stopActivity() {
    clearTimeout(ambientTimer);
    clearTimeout(hoverTimer);
    clearTimeout(cueTimer);
    clearTimeout(sectionTimer);
    cancelAnimationFrame(scrollFrame);
    scrollFrame = undefined;
    cancelEffect();
  }

  function queueAmbient() {
    clearTimeout(ambientTimer);
    if (!allowed()) return;
    ambientTimer = setTimeout(() => {
      if (performance.now() - lastInput > 1700 && Math.random() < 0.4) {
        const candidates = targets.filter(visible);
        glitch([candidates[random(0, candidates.length - 1)]]);
      }
      queueAmbient();
    }, random(8000, 15000));
  }

  function resumeActivity() {
    stopActivity();
    queueAmbient();
    queueSection();
  }

  // Each effect owns its layers and timers. The underlying file text remains readable to assistive tech.
  function begin(nodes, cooldown) {
    const now = performance.now();
    if (!allowed() || effect || now < eligibleAfter) return [];
    const layers = [];
    for (const target of nodes) {
      if (!target || !visible(target) || now < (nextAllowed.get(target) || 0)) continue;
      const original = textOf(target);
      if (!original) continue;
      const layer = document.createElement('span');
      layer.className = 'archive-ink';
      layer.setAttribute('aria-hidden', 'true');
      const ink = document.createTextNode('');
      layer.append(ink);
      target.append(layer);
      layers.push({ target, layer, ink, original });
      nextAllowed.set(target, now + cooldown);
    }
    if (layers.length) {
      effect = { layers, timers: [] };
      eligibleAfter = now + 4000;
    }
    return layers;
  }

  function later(delay, update) {
    effect.timers.push(setTimeout(update, delay));
  }

  function glitch(nodes) {
    const layers = begin(nodes, random(8000, 12000));
    if (!layers.length) return false;
    const glyphs = '▦▧▥◬◇┇〆乄';
    const frames = random(3, 6);
    const linger = Math.random() < 0.25;
    const animateFrame = () => {
      for (const { ink, original } of layers) {
        // Keep each registered word intact, and limit the replacement to its ink layer.
        const size = Math.max(1, Math.min(4, Array.from(original).length));
        ink.nodeValue = Array.from({ length: size }, () => glyphs[random(0, glyphs.length - 1)]).join('');
      }
    };
    for (const { target } of layers) target.classList.add('ink-obscured');
    animateFrame();
    for (let i = 1; i < frames; i++) later(i * 120 / frames, animateFrame);
    later(120, () => {
      for (const { target, layer, ink } of layers) {
        target.classList.remove('ink-obscured');
        layer.classList.add('ink-residual');
        ink.nodeValue = linger ? glyphs[random(0, glyphs.length - 1)] : '';
      }
    });
    if (linger) {
      const fadeAt = 450 + random(1500, 2750);
      later(fadeAt, () => {
        for (const { layer } of layers) layer.classList.add('ink-fading');
      });
      later(fadeAt + 220, cancelEffect);
    } else {
      later(450, cancelEffect);
    }
    return true;
  }

  function fall(target) {
    if (!target || !allowed() || !visible(target)) return false;
    const rect = target.getBoundingClientRect();
    const paper = cover.getBoundingClientRect();
    const room = Math.min(paper.bottom, window.innerHeight) - rect.bottom - 7;
    let distance = Math.min(room, random(20, 36));

    for (const control of intro.querySelectorAll('button, input, summary, a, label')) {
      const area = control.getBoundingClientRect();
      if (area.width && area.height && area.bottom > rect.bottom &&
          area.left < rect.right + 6 && area.right > rect.left - 6) {
        distance = Math.min(distance, area.top - rect.bottom - 5);
      }
    }
    if (distance < 12) return false;
    const [entry] = begin([target], random(10000, 20000));
    if (!entry) return false;
    entry.target.classList.add('ink-ghost');
    entry.ink.nodeValue = entry.original;
    entry.layer.style.setProperty('--ink-fall', distance + 'px');
    entry.layer.style.setProperty('--ink-tilt', random(-6, 8) + 'deg');
    entry.layer.classList.add('ink-fall');
    later(1050, () => entry.layer.classList.add('ink-fading'));
    later(1290, cancelEffect);
    return true;
  }

  // Keep a deliberate tap usable during the opening reading window or a global cooldown.
  function requestFall(target) {
    if (!target || paused || document.hidden || !atHome()) return;
    clearTimeout(cueTimer);
    const note = () => { residue.textContent = '附記　原字下方另有一處淡墨。'; };
    if (reduced.matches || !visible(target)) {
      note();
      return;
    }
    const now = performance.now();
    if (now < (nextAllowed.get(target) || 0)) {
      note();
      return;
    }
    const wait = Math.max(eligibleAfter - now, 0);
    const show = () => {
      if (allowed() && target.getClientRects().length && !fall(target)) note();
    };
    if (wait > 0) cueTimer = setTimeout(show, wait + 25);
    else show();
  }

  function queueSection() {
    clearTimeout(sectionTimer);
    if (!allowed() || !sectionVisible || sectionSeen) return;
    const wait = Math.max(eligibleAfter - performance.now(), 80);
    sectionTimer = setTimeout(() => {
      if (!sectionVisible || !allowed()) return;
      sectionSeen = glitch([...section.querySelectorAll('[data-glitch]')]);
    }, wait + 100);
  }

  // The records share a viewer. The inline fallback supplies its own focus and background lock.
  function openRecord(button) {
    if (origin) return;
    origin = button;
    currentRecord = button.dataset.archiveRecord;
    stopActivity();
    dialogTitle.textContent = titleByRecord[currentRecord];
    for (const article of dialog.querySelectorAll('[data-archive-content]')) {
      article.hidden = article.dataset.archiveContent !== currentRecord;
    }

    if (typeof dialog.showModal === 'function') {
      try { dialog.showModal(); }
      catch { fallback = true; }
    } else {
      fallback = true;
    }
    if (fallback) {
      dialog.setAttribute('open', '');
      dialog.setAttribute('role', 'dialog');
      dialog.setAttribute('aria-modal', 'true');
      dialog.classList.add('dossier-inline');
      document.body.classList.add('archive-inline-open');
      closeButton.focus({ preventScroll: true });
      covered = Array.from(document.querySelectorAll('body > header, body > main, body > footer'), (node) => ({
        node, hidden: node.getAttribute('aria-hidden'), inert: node.inert
      }));
      for (const { node } of covered) {
        node.setAttribute('aria-hidden', 'true');
        if ('inert' in node) node.inert = true;
      }
    }
    closeButton.focus({ preventScroll: true });
    dialog.scrollTop = 0;
  }

  function finishClose() {
    if (!origin) return;
    const opener = origin;
    const record = currentRecord;
    origin = undefined;
    currentRecord = undefined;
    opener.focus({ preventScroll: true });
    const count = (opened.get(record) || 0) + 1;
    opened.set(record, count);
    if (record === 'plan') {
      annotation.textContent = '補記　門外查閱一員，姓名候填。';
      if (allowed()) cover.classList.add('archive-reviewed');
    }
    if (record === 'log' && count > 1) requestFall(intro.querySelector('[data-drop="log"]'));
    queueAmbient();
  }

  function closeRecord() {
    if (!origin) return;
    if (fallback) {
      fallback = false;
      dialog.removeAttribute('open');
      dialog.removeAttribute('role');
      dialog.removeAttribute('aria-modal');
      dialog.classList.remove('dossier-inline');
      document.body.classList.remove('archive-inline-open');
      for (const { node, hidden, inert } of covered) {
        if (hidden === null) node.removeAttribute('aria-hidden');
        else node.setAttribute('aria-hidden', hidden);
        if ('inert' in node) node.inert = inert;
      }
      covered = [];
      finishClose();
    } else {
      dialog.close();
    }
  }

  for (const opener of intro.querySelectorAll('[data-archive-record]')) {
    opener.addEventListener('click', () => openRecord(opener));
  }
  document.getElementById('archive-close-form').addEventListener('submit', (event) => {
    event.preventDefault();
    closeRecord();
  });
  dialog.addEventListener('close', finishClose);
  dialog.addEventListener('keydown', (event) => {
    if (!fallback) return;
    if (event.key === 'Escape') closeRecord();
    if (event.key !== 'Tab') return;
    const controls = Array.from(dialog.querySelectorAll('button:not([disabled]), a[href]'))
      .filter((control) => control.getClientRects().length);
    const first = controls[0];
    const last = controls[controls.length - 1];
    if (event.shiftKey && document.activeElement === first) {
      event.preventDefault();
      last.focus();
    } else if (!event.shiftKey && document.activeElement === last) {
      event.preventDefault();
      first.focus();
    }
  });

  toggle.addEventListener('click', () => {
    paused = !paused;
    toggle.setAttribute('aria-pressed', String(paused));
    toggle.textContent = paused ? '恢復異常' : '暫停異常';
    resumeActivity();
  });
  check.addEventListener('change', () => requestFall(intro.querySelector('[data-drop="measure"]')));
  ruling.addEventListener('toggle', () => {
    if (ruling.open) requestFall(intro.querySelector('[data-drop="ruling"]'));
    else if (effect?.layers.some(({ target }) => ruling.contains(target))) cancelEffect();
  });

  for (const target of targets) {
    target.addEventListener('pointerenter', (event) => {
      if (!canHover.matches || event.pointerType !== 'mouse' || !allowed()) return;
      clearTimeout(hoverTimer);
      hoverTimer = setTimeout(() => {
        if (target.dataset.drop) fall(target);
        else glitch([target]);
      }, target.dataset.drop ? 1550 : random(700, 1200));
    });
    target.addEventListener('pointerleave', () => clearTimeout(hoverTimer));
  }

  for (const event of ['pointerdown', 'keydown']) {
    document.addEventListener(event, () => { lastInput = performance.now(); }, { passive: true });
  }

  window.addEventListener('scroll', () => {
    lastInput = performance.now();
    if ((!allowed() || scrollFrame !== undefined)) return;
    scrollFrame = requestAnimationFrame(() => {
      scrollFrame = undefined;
      const now = performance.now();
      const scroll = window.scrollY;
      const speedy = now - previousScrollTime < 175 && Math.abs(scroll - previousScroll) >= 110;
      previousScroll = scroll;
      previousScrollTime = now;
      if (speedy) glitch(targets.filter(visible).slice(-2));
    });
  }, { passive: true });

  if ('IntersectionObserver' in window) {
    const watch = new IntersectionObserver((entries) => {
      for (const entry of entries) {
        sectionVisible = entry.isIntersecting;
        queueSection();
      }
    }, { threshold: 0.38 });
    watch.observe(section);
  }

  document.addEventListener('archive:screen', () => {
    if (atHome()) {
      check.checked = false;
      ruling.open = false;
      opened.clear();
      sectionSeen = false;
      nextAllowed = new WeakMap();
      annotation.textContent = '';
      residue.textContent = '';
      cover.classList.remove('archive-reviewed');
      eligibleAfter = performance.now() + 5000;
    }
    resumeActivity();
  });
  document.addEventListener('visibilitychange', resumeActivity);
  window.addEventListener('pagehide', stopActivity);
  window.addEventListener('pageshow', resumeActivity);
  window.addEventListener('resize', cancelEffect, { passive: true });
  if (reduced.addEventListener) reduced.addEventListener('change', resumeActivity);
  else reduced.addListener(resumeActivity);
  queueAmbient();
})();

