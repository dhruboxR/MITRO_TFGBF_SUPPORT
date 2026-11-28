(() => {
  const stage = document.getElementById('production-scene');
  if (!stage) return;

  const headline = document.getElementById('hero-heading');
  const lines = [...headline.querySelectorAll('.production-headline-line')].map(line => ({
    full: line.querySelector('.production-headline-reserve').textContent,
    typed: line.querySelector('.production-headline-typed')
  }));
  const headlineLength = lines.reduce((sum, line) => sum + line.full.length, 0);

  const castStage = stage.querySelector('.production-cast');
  const cues = {
    survivor: { at: 0, x: 0, headX: .56, text: 'I need help... But where do I turn?' },
    helper: { at: 1500, x: 30, headX: .54, text: "I'm here to listen." },
    friend: { at: 3000, x: -30, headX: .51, text: "We're here for you." },
    guide: { at: 4500, x: 35, headX: .57, text: "Let's explore your options." }
  };
  const cast = [...stage.querySelectorAll('[data-hero-actor]')].map(actor => ({
    actor,
    cue: cues[actor.dataset.heroActor],
    entrance: actor.querySelector('.production-entrance'),
    idle: actor.querySelector('.production-idle'),
    image: actor.querySelector('img')
  }));

  const end = 7000;
  const entranceDuration = 500;
  const bubbleDelay = 100;
  const bubbleDuration = 175;
  const letterDuration = 50;
  const idlePeriod = 5200;
  const messages = Object.entries(cues).map(([id, cue]) => ({
    id,
    text: cue.text,
    showAt: cue.at + entranceDuration + bubbleDelay,
    kind: id === 'survivor' ? 'thought' : 'speech'
  }));
  messages.push({ showAt: end, kind: 'final', text: 'You are not alone.' });

  const motion = matchMedia('(prefers-reduced-motion: reduce)');
  const bubble = stage.querySelector('[data-hero-bubble]');
  const toggle = stage.querySelector('[data-hero-toggle]');
  const replay = stage.querySelector('[data-hero-replay]');
  const clamp = n => Math.max(0, Math.min(1, n));
  const ease = n => 1 - (1 - clamp(n)) ** 3;

  let startedAt = performance.now();
  let elapsed = 0;
  let paused = false;
  let frame = null;
  let bubbleMessage = null;
  let visibleActors = 0;

  function positionBubble() {
    if (!bubbleMessage) return;

    const stageWidth = stage.clientWidth;
    const bubbleWidth = bubble.offsetWidth;
    if (!stageWidth || !bubbleWidth) return;

    // Measure layout boxes outside the entrance and idle transforms.
    const actors = cast.filter(({ actor }) => !actor.hidden).map(({ actor, cue }) => {
      const width = actor.offsetWidth;
      const left = actor.offsetLeft - width / 2;
      return {
        id: actor.dataset.heroActor,
        headX: left + width * cue.headX,
        top: Math.max(actor.offsetTop, 0) + castStage.offsetTop,
        left,
        right: left + width
      };
    });
    const speaker = actors.find(({ id }) => id === bubbleMessage.id);
    const anchor = speaker?.headX ?? stageWidth / 2;
    const inset = 8;
    const gap = stageWidth < 400 ? 12 : 18;
    const firstLeft = Math.max(inset, anchor - bubbleWidth + 12);
    const lastLeft = Math.min(stageWidth - bubbleWidth - inset, anchor - 12);
    const clampLeft = value => Math.max(firstLeft, Math.min(lastLeft, value));
    const centeredLeft = clampLeft(anchor - bubbleWidth / 2);
    const artTopAt = left => actors.reduce((top, actor) => {
      const intersects = actor.left < left + bubbleWidth + inset && actor.right > left - inset;
      return intersects ? Math.min(top, actor.top) : top;
    }, speaker?.top ?? Infinity);

    let left = centeredLeft;
    let anchorTop = artTopAt(left);
    if (speaker) {
      // Try the sides of neighboring artwork while keeping the pointer on the speaker.
      for (const actor of actors) {
        for (const edge of [actor.left - bubbleWidth - inset, actor.right + inset]) {
          const candidate = clampLeft(edge);
          const candidateTop = artTopAt(candidate);
          if (candidateTop > anchorTop ||
              (candidateTop === anchorTop && Math.abs(candidate - centeredLeft) < Math.abs(left - centeredLeft))) {
            left = candidate;
            anchorTop = candidateTop;
          }
        }
      }
    }
    if (!Number.isFinite(anchorTop)) anchorTop = stage.clientHeight * .27;
    const top = Math.max(inset, anchorTop - bubble.offsetHeight - gap);
    const pointer = Math.max(12, Math.min(bubbleWidth - 12, anchor - left));

    bubble.style.setProperty('--bubble-left', `${left + bubbleWidth / 2}px`);
    bubble.style.setProperty('--bubble-top', `${top}px`);
    bubble.style.setProperty('--bubble-pointer', `${pointer}px`);
  }

  function renderHeadline(time) {
    let letters = Math.min(headlineLength, 1 + Math.floor(time / letterDuration));
    const typing = letters < headlineLength;
    headline.toggleAttribute('data-typing', typing);
    for (const line of lines) {
      const text = line.full.slice(0, Math.max(0, letters));
      if (line.typed.textContent !== text) line.typed.textContent = text;
      line.typed.toggleAttribute('data-cursor',
        typing && letters >= 0 && letters < line.full.length && Math.floor(time / 320) % 2 === 0);
      letters -= line.full.length;
    }
  }

  function render() {
    const still = motion.matches;
    const time = still ? end : elapsed;
    renderHeadline(time);

    let actorCount = 0;
    for (const [index, { actor, cue, entrance, idle }] of cast.entries()) {
      const entry = ease((time - cue.at) / entranceDuration);
      actor.hidden = time < cue.at || actor.dataset.missing === 'true';
      if (!actor.hidden) actorCount++;
      entrance.style.opacity = String(entry);
      entrance.style.transform =
        `translate(${cue.x * (1 - entry)}px, ${12 * (1 - entry)}px) scale(${.97 + .03 * entry})`;
      const restingTime = Math.max(0, time - cue.at - entranceDuration);
      const breathe = still ? 0 : Math.sin(restingTime * 2 * Math.PI / idlePeriod + index * .4) *
        entry * clamp((end - time) / 400) * 1.25;
      idle.style.transform = `translateY(${breathe}px)`;
    }

    // Keep each line visible until the next cue, with one bubble on every viewport.
    const message = messages.findLast(cue => time >= cue.showAt);
    bubble.hidden = !message;
    if (!message) delete bubble.dataset.kind;
    if (message) {
      const entry = message.kind === 'final' ? 1 : ease((time - message.showAt) / bubbleDuration);
      if (bubble.textContent !== message.text) bubble.textContent = message.text;
      bubble.dataset.kind = message.kind;
      bubble.style.opacity = String(entry);
      bubble.style.transform = `translateX(-50%) scale(${.96 + .04 * entry})`;
    }

    if (message !== bubbleMessage || actorCount !== visibleActors) {
      bubbleMessage = message;
      visibleActors = actorCount;
      positionBubble();
    }

    const moveFocus = time >= end && document.activeElement === toggle;
    toggle.hidden = still || time >= end;
    replay.hidden = still;
    toggle.textContent = paused ? 'Resume' : 'Pause';
    if (moveFocus && !replay.hidden) replay.focus({ preventScroll: true });
  }

  function stop() {
    if (frame !== null) cancelAnimationFrame(frame);
    frame = null;
  }

  function tick(now) {
    frame = null;
    elapsed = Math.min(end, now - startedAt);
    render();
    if (elapsed < end) frame = requestAnimationFrame(tick);
  }

  function sync() {
    stop();
    render();
    if (!paused && !motion.matches && elapsed < end) {
      startedAt = performance.now() - elapsed;
      frame = requestAnimationFrame(tick);
    }
  }

  for (const { actor, image } of cast) {
    const missing = () => {
      actor.dataset.missing = 'true';
      actor.hidden = true;
      positionBubble();
    };
    image.addEventListener('error', missing);
    if (image.complete && !image.naturalWidth) missing();
  }

  toggle.addEventListener('click', () => {
    if (!paused) elapsed = Math.min(end, performance.now() - startedAt);
    paused = !paused;
    sync();
  });
  replay.addEventListener('click', () => {
    elapsed = 0;
    paused = false;
    sync();
  });
  motion.addEventListener('change', () => {
    elapsed = end;
    paused = false;
    sync();
  });

  if ('ResizeObserver' in window) {
    const observer = new ResizeObserver(positionBubble);
    observer.observe(stage);
    observer.observe(bubble);
  } else {
    window.addEventListener('resize', positionBubble);
  }

  sync();
})();