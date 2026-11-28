// ---------- SECTION 10 & VIEW 7: SAFETY RESOURCES ----------
const resourcesList = [
  { cat: 'account', badge: 'ACCOUNT LOCKDOWN', title: 'Session & 2FA Checklist', body: 'Sign out of unfamiliar devices, rotate passwords on email first, and enable two-factor authentication.' },
  { cat: 'account', badge: 'ACCOUNT LOCKDOWN', title: 'Third-Party App Audit', body: 'Remove unnecessary connected apps and review account recovery numbers/emails.' },
  { cat: 'images', badge: 'LEAKS & DEEPFAKES', title: 'Documenting Non-Consensual Media', body: 'Record exact post URLs, dates, and context calmly before submitting platform takedown requests.' },
  { cat: 'images', badge: 'LEAKS & DEEPFAKES', title: 'Responding to Synthetic / Fake Posts', body: 'Avoid amplifying fake media; use platform synthetic/harassment reporting channels and lean on trusted allies.' },
  { cat: 'privacy', badge: 'PRIVACY HYGIENE', title: 'Profile & Location Boundaries', body: 'Limit public location tags, review friend/follower visibility, and keep personal routines private.' },
  { cat: 'privacy', badge: 'PRIVACY HYGIENE', title: 'Calm Break & Grounding', body: 'Step away from screens when overwhelmed and connect with a supportive friend or resource guide.' }
];

window.filterResources = function (category) {
  const grid = document.getElementById('resourceLibraryGrid');
  if (!grid) return;
  const items = category === 'all' ? resourcesList : resourcesList.filter(r => r.cat === category);
  grid.innerHTML = items.map(item => `
    <article class="bg-cream card-editorial p-6 space-y-2">
      <span class="px-2.5 py-0.5 bg-skyice border border-ink font-mono-label text-xs font-bold">${item.badge}</span>
      <h2 class="font-display font-bold text-xl">${item.title}</h2>
      <p class="text-sm text-ink/80 leading-relaxed">${item.body}</p>
    </article>
  `).join('');
};