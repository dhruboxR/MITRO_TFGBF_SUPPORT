const HERO_PREFIX_TEXT = 'You don’t have to ';
const HERO_EMPHASIS_TEXT = 'face it alone.';
let typewriterTimerId = null;

window.replayHeroTypewriter = function () {
  if (typewriterTimerId) {
    clearTimeout(typewriterTimerId);
    typewriterTimerId = null;
  }
  const prefixEl = document.getElementById('heroTypewriterPrefix');
  const emphasisEl = document.getElementById('heroTypewriterEmphasis');
  if (!prefixEl || !emphasisEl) return;

  if (prefersReducedMotion) {
    prefixEl.textContent = HERO_PREFIX_TEXT;
    emphasisEl.textContent = HERO_EMPHASIS_TEXT;
    return;
  }

  prefixEl.textContent = '';
  emphasisEl.textContent = '';
  const fullText = HERO_PREFIX_TEXT + HERO_EMPHASIS_TEXT;
  let idx = 0;

  function typeNextChar() {
    if (idx < fullText.length) {
      const ch = fullText.charAt(idx);
      if (idx < HERO_PREFIX_TEXT.length) {
        prefixEl.textContent += ch;
      } else {
        emphasisEl.textContent += ch;
      }
      idx += 1;
      const delay = ch === ' ' ? 38 : (ch === '.' ? 140 : 48);
      typewriterTimerId = setTimeout(typeNextChar, delay);
    } else {
      typewriterTimerId = null;
    }
  }

  typeNextChar();
};