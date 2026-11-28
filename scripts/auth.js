// ---------- VIEW 3 & 4: DEMO REGISTRATION & LOGIN ----------
document.getElementById('demoRegisterForm').addEventListener('submit', function (e) {
  e.preventDefault();
  const alias = document.getElementById('regAlias').value.trim();
  const helper = document.getElementById('regHelper').value;
  document.getElementById('regFeedback').textContent =
    `Demo session created for "${alias}" with ${helper} helper preference (stored only in memory for this prototype).`;
});

document.getElementById('demoLoginForm').addEventListener('submit', function (e) {
  e.preventDefault();
  const alias = document.getElementById('loginAlias').value.trim();
  document.getElementById('loginFeedback').textContent =
    `Signed into fictional demo view as "${alias}". No real credentials were processed.`;
});