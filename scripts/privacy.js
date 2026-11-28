// ---------- SECTION 09 CONSENT LOG ----------
window.logConsentChange = function (msg) {
  const el = document.getElementById('footerStatusNote');
  if (el) el.textContent = `Consent Updated (Demo): ${msg}`;
};