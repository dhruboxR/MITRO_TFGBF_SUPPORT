// ---------- SECTION 03: TFGBV CATEGORIES ----------
const tfgbvCategories = [
  {
    id: 'harassment',
    tag: 'ONLINE HARASSMENT',
    title: 'Online Harassment',
    steps: 'Capture full-screen screenshots with visible handles, URLs, and timestamps before muting or blocking. Tighten comment/DM permissions and step away for a grounding break.'
  },
  {
    id: 'leaks',
    tag: 'LEAKED PRIVATE IMAGES',
    title: 'Leaked Private Images',
    steps: 'Preserve exact URLs and timestamps without resharing. Use platform reporting workflows and StopNCII / takedown channels where applicable, and reach out to a trusted ally.'
  },
  {
    id: 'deepfakes',
    tag: 'AI-GENERATED FAKE IMAGES',
    title: 'AI-Generated Fake Images',
    steps: 'Record links and timestamps showing the synthetic claim or post. Report manipulated media directly to the hosting platform and document context clearly.'
  },
  {
    id: 'impersonation',
    tag: 'IMPERSONATION',
    title: 'Impersonation',
    steps: 'Document the impersonating profile URL and any deceptive messages. Ask trusted friends to report the fake account and warn contacts not to engage or send money.'
  },
  {
    id: 'blackmail',
    tag: 'BLACKMAIL / SEXTORTION',
    title: 'Blackmail / Sextortion',
    steps: 'Preserve proof of threats and payment demands. Pause before responding under pressure, lock down accounts/sessions, and connect with trusted support or legal referrals.'
  },
  {
    id: 'stalking',
    tag: 'DIGITAL THREATS & STALKING',
    title: 'Digital Threats & Stalking',
    steps: 'Review device sharing, location permissions, and active sessions. Keep a chronological log of incidents and consult local legal or safety referral channels if threats escalate.'
  }
];


const categoryGrid = document.getElementById('tfgbvCategoryGrid');
const categoryButtons = [...categoryGrid.querySelectorAll('[data-category]')];
const categoryPanel = document.getElementById('activeCategoryPanel');
const categoryTitle = document.getElementById('activeCatTitle');
let activeCategory = tfgbvCategories[0];
let guidanceAnimation;

window.selectCategory = function (idx) {
  activeCategory = tfgbvCategories[idx] || tfgbvCategories[0];
  document.getElementById('activeCatTag').textContent = activeCategory.tag;
  categoryTitle.textContent = activeCategory.title;
  document.getElementById('activeCatSteps').textContent = activeCategory.steps;

  for (const button of categoryButtons) {
    button.setAttribute('aria-pressed', String(button.dataset.category === activeCategory.id));
  }
};

function renderCategories() {
  categoryGrid.addEventListener('click', event => {
    const button = event.target.closest('button[data-category]');
    if (!button) return;

    selectCategory(tfgbvCategories.findIndex(category => category.id === button.dataset.category));
    categoryTitle.focus({ preventScroll: true });
    const reducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    categoryPanel.scrollIntoView({ block: 'nearest', behavior: reducedMotion ? 'instant' : 'smooth' });
    guidanceAnimation?.cancel();
    if (!reducedMotion && categoryPanel.animate) {
      guidanceAnimation = categoryPanel.animate([
        { opacity: .88, transform: 'translateY(4px)' },
        { opacity: 1, transform: 'translateY(0)' }
      ], { duration: 160, easing: 'ease-out' });
    }
  });

  document.getElementById('activeCatEmergencyBtn').addEventListener('click', () => {
    const concern = document.getElementById('emConcernSelect');
    if (concern && [...concern.options].some(option => option.value === activeCategory.title)) {
      concern.value = activeCategory.title;
    }
    navigateTo('emergency');
  });
}