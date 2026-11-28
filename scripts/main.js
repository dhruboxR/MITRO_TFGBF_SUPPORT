renderCategories();
selectCategory(0);
initializeHelperPreference();
renderTrustedCircleViews();
filterResources('all');
renderFaq();
updateEmergencyPreview();
navigateTo('landing');

const journey = document.getElementById('sec-how-it-works');
if (journey && !prefersReducedMotion && 'IntersectionObserver' in window) {
  const observer = new IntersectionObserver(([entry]) => {
    if (!entry.isIntersecting) return;
    journey.classList.add('journey-entered');
    observer.disconnect();
  }, { threshold: .15 });
  observer.observe(journey);
}