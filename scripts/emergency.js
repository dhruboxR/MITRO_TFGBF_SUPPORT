// ---------- VIEW 2: EMERGENCY ASSISTANCE PLAN PREVIEW ----------
window.updateEmergencyPreview = function () {
  const concern = document.getElementById('emConcernSelect')?.value || 'Online Harassment';
  const helper = document.getElementById('emHelperSelect')?.value || 'Female';
  const level = Number(document.getElementById('emCheckinRange')?.value || 2);

  const labels = {
    1: '1 / 5 (High Distress)',
    2: '2 / 5 (Tense)',
    3: '3 / 5 (Steady-ish)',
    4: '4 / 5 (Calm)',
    5: '5 / 5 (Grounded)'
  };
  const labelEl = document.getElementById('emCheckinLabel');
  const textEl = document.getElementById('emPlanText');
  if (labelEl) labelEl.textContent = labels[level] || '2 / 5';
  if (textEl) {
    textEl.textContent = `Concern: ${concern} • Helper preference: ${helper} (Demo). Step 1: Capture full-screen screenshots with URLs and timestamps before blocking. Step 2: Check active sessions and 2FA. Step 3: Reach out to a trusted contact or explore legal/takedown guides. (Prototype simulation only; not emergency dispatch.)`;
  }
};