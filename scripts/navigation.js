// ---------- MULTI-VIEW ROUTING ----------
const views = [
  'landing', 'emergency', 'register', 'login',
  'how-it-works', 'trusted-circle', 'resources', 'about', 'privacy'
];

window.navigateTo = function (viewName) {
  if (!views.includes(viewName)) viewName = 'landing';
  views.forEach(v => {
    const el = document.getElementById(`view-${v}`);
    if (el) {
      if (v === viewName) el.classList.remove('hidden');
      else el.classList.add('hidden');
    }
  });

  document.querySelectorAll('.nav-link').forEach(btn => {
    if (btn.dataset.nav === viewName) {
      btn.classList.add('bg-amber', 'text-ink', 'border', 'border-ink', 'font-bold');
    } else {
      btn.classList.remove('bg-amber', 'text-ink', 'border', 'border-ink', 'font-bold');
    }
  });

  window.scrollTo({ top: 0, behavior: prefersReducedMotion ? 'auto' : 'smooth' });
  if (viewName === 'emergency') updateEmergencyPreview();
};

window.closeDrawer = function () {
  const drawer = document.getElementById('mobileNavDrawer');
  const btn = document.getElementById('drawerToggleBtn');
  if (drawer) drawer.classList.add('hidden');
  if (btn) btn.setAttribute('aria-expanded', 'false');
};

document.getElementById('drawerToggleBtn').addEventListener('click', function () {
  const drawer = document.getElementById('mobileNavDrawer');
  const isHidden = drawer.classList.contains('hidden');
  drawer.classList.toggle('hidden');
  this.setAttribute('aria-expanded', String(isHidden));
});