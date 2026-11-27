'use strict';

const archiveRankingCloud = (() => {
  const configured = typeof window.QING_LEADERBOARD_URL === 'string' ? window.QING_LEADERBOARD_URL.trim() : '';
  const endpoint = /^https:\/\/script\.google\.com\/(?:macros\/s|a\/macros\/[a-z0-9.-]+\/s)\/[a-zA-Z0-9_-]+\/exec$/.test(configured)
    ? configured
    : '';
  let sequence = 0;
  const idPattern = /^qing-v8-ranking:[a-z0-9-]{12,80}$/i;
  const fields = ['cold', 'conditioned', 'agency'];

  function validRun(run) {
    return typeof run?.id === 'string' && idPattern.test(run.id) &&
      fields.every((field) => Number.isInteger(run.scores?.[field]) &&
        run.scores[field] >= 0 && run.scores[field] <= 100);
  }

  function read(ack) {
    return new Promise((resolve, reject) => {
      const name = 'qingBoard_' + Date.now() + (++sequence);
      const address = new URL(endpoint);
      address.searchParams.set('callback', name);
      if (ack) address.searchParams.set('ack', ack);
      const script = document.createElement('script');
      let finished = false;
      let timer;

      function finish(error, data) {
        if (finished) return;
        finished = true;
        clearTimeout(timer);
        delete window[name];
        script.remove();
        if (error) reject(error);
        else resolve(data);
      }

      window[name] = (data) => {
        if (data?.ok !== true || !fields.every((field) => Array.isArray(data.board?.[field]))) {
          finish(new Error('Leaderboard response is unavailable'));
        } else {
          finish(null, data);
        }
      };
      script.async = true;
      script.referrerPolicy = 'no-referrer';
      script.src = address.href;
      script.onerror = () => finish(new Error('Leaderboard could not be reached'));
      script.onload = () => finish(new Error('Leaderboard did not return a callback'));
      timer = setTimeout(() => finish(new Error('Leaderboard request timed out')), 10000);
      document.head.append(script);
    });
  }

  async function submit(run) {
    if (!validRun(run)) throw new Error('Invalid score submission');
    const controller = new AbortController();
    const timer = setTimeout(() => controller.abort(), 14000);
    try {
      // ContentService replies can redirect. Do not treat the opaque POST as a receipt.
      await fetch(endpoint, {
        method: 'POST',
        mode: 'no-cors',
        credentials: 'omit',
        headers: { 'Content-Type': 'text/plain;charset=UTF-8' },
        body: JSON.stringify({
          id: run.id,
          scores: Object.fromEntries(fields.map((field) => [field, run.scores[field]]))
        }),
        keepalive: true,
        signal: controller.signal
      });
    } catch {
      // A lost response can occur after the sheet has already received the row.
    } finally {
      clearTimeout(timer);
    }

    for (const delay of [0, 700, 1500]) {
      if (delay) await new Promise((resolve) => setTimeout(resolve, delay));
      const receipt = await read(run.id);
      if (receipt.accepted === true) return receipt;
    }
    throw new Error('Score has not been confirmed');
  }

  return { endpoint, invalidConfig: Boolean(configured && !endpoint), validRun, read, submit };
})();

