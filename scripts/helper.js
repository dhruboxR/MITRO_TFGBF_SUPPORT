(() => {
  const section = document.getElementById('sec-personal-helper');
  const preference = document.getElementById('emHelperSelect');
  const radios = [...section.querySelectorAll('[name="personal-helper"]')];
  const stage = document.getElementById('helper-stage');
  const friend = document.getElementById('helper-friend-art');
  const pair = document.getElementById('helper-pair-art');
  const bubble = document.getElementById('helperDemoCaption');
  const profileLabel = document.getElementById('helperDemoTag');
  const names = document.getElementById('helperDemoStatus');
  const motion = matchMedia('(prefers-reduced-motion: reduce)');
  const profiles = {
    Female: { art: pair, label: '2 example helper profiles', names: ['Personal Helper', 'Digital Safety Guide'], message: "We're here to listen." },
    Male: { art: friend, label: '1 example helper profile', names: ['Trusted Friend'], message: "I'm here to support you." },
    'No Preference': { art: friend, label: 'Suggested profile', names: ['Trusted Friend'], message: "You don't have to do this alone." }
  };
  const keys = { female: 'Female', male: 'Male', none: 'No Preference' };
  const easing = 'cubic-bezier(.22, 1, .36, 1)';
  let observer;
  let revision = 0;
  let animations = [];
  let initial = true;
  let switching = false;

  function stop() {
    revision += 1;
    for (const animation of animations) animation.cancel();
    animations = [];
    switching = false;
  }

  function animate(element, frames, duration, delay = 0) {
    const animation = element.animate(frames, { duration, delay, easing, fill: 'both' });
    animations.push(animation);
    return animation.finished.catch(() => {});
  }

  function show(profile) {
    friend.hidden = profile.art !== friend;
    pair.hidden = profile.art !== pair;
    bubble.textContent = profile.message;
  }

  const bubbleIn = [
    { opacity: 0, transform: 'scale(.97)' },
    { opacity: 1, transform: 'scale(1)' }
  ];
  const artIn = [
    { opacity: 0, transform: 'translateY(10px)' },
    { opacity: 1, transform: 'translateY(0)' }
  ];

  function reveal() {
    initial = false;
    const profile = profiles[preference.value];
    const current = revision;
    switching = true;
    Promise.all([
      animate(stage, [{ opacity: .8 }, { opacity: 1 }], 300),
      animate(profile.art, artIn, 500, 200),
      animate(bubble, bubbleIn, 150, 850)
    ]).then(() => {
      if (current === revision) stop();
    });
  }

  async function crossfade(profile) {
    const current = revision;
    const previousArt = friend.hidden ? pair : friend;
    const sameArt = previousArt === profile.art;
    switching = true;
    const fadeOut = [{ opacity: 1 }, { opacity: 0 }];
    const outgoing = [animate(bubble, fadeOut, 150)];
    if (!sameArt) outgoing.push(animate(previousArt, fadeOut, 150));
    await Promise.all(outgoing);
    if (current !== revision) return;

    show(profile);
    const incoming = [animate(bubble, bubbleIn, 150, sameArt ? 0 : 500)];
    if (!sameArt) incoming.push(animate(profile.art, artIn, 350, 50));
    await Promise.all(incoming);
    if (current === revision) stop();
  }

  function setPreference(value, updateArt) {
    const normalized = Object.hasOwn(profiles, value) ? value : 'No Preference';
    preference.value = normalized;
    const profile = profiles[normalized];
    for (const radio of radios) radio.checked = radio.value === normalized;
    profileLabel.textContent = profile.label;
    names.replaceChildren(...profile.names.map(name => {
      const item = document.createElement('span');
      item.textContent = name;
      return item;
    }));

    const interrupted = switching;
    stop();
    if (updateArt && !initial && !interrupted && !motion.matches && typeof stage.animate === 'function') {
      crossfade(profile);
    } else {
      show(profile);
    }
    if (updateArt) {
      initial = false;
      observer?.disconnect();
    }
  }

  window.selectHelperPref = function (pref) {
    const value = Object.hasOwn(keys, pref) ? keys[pref] : pref;
    if (value !== preference.value) setPreference(value, true);
  };

  window.initializeHelperPreference = function () {
    setPreference(preference.value, false);
    section.addEventListener('change', event => {
      if (radios.includes(event.target)) selectHelperPref(event.target.value);
    });
    preference.addEventListener('change', () => setPreference(preference.value, true));
    motion.addEventListener('change', () => {
      stop();
      show(profiles[preference.value]);
      if (motion.matches) {
        initial = false;
        observer?.disconnect();
      }
    });
    for (const image of stage.querySelectorAll('img')) {
      const markMissing = () => { image.hidden = true; };
      image.addEventListener('error', markMissing);
      if (image.complete && !image.naturalWidth) markMissing();
    }
    if (!motion.matches && 'IntersectionObserver' in window && typeof stage.animate === 'function') {
      observer = new IntersectionObserver(([entry]) => {
        if (!entry.isIntersecting || !initial) return;
        observer.disconnect();
        reveal();
      }, { threshold: .18 });
      observer.observe(stage);
    }
  };
})();