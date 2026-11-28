// ---------- SECTION 06 & VIEW 6: TRUSTED CIRCLE (FICTIONAL DEMO DATA) ----------
let demoCircle = [
  { id: 1, name: 'Nadia (Demo)', role: 'Calm Check-In', boundary: 'Check-in status only', active: true, color: '#F8BE36' },
  { id: 2, name: 'Rafi (Demo)', role: 'Account Lockdown Guide', boundary: 'Tech checklist reminders', active: true, color: '#DCECF1' },
  { id: 3, name: 'Sadia (Demo)', role: 'Evidence & Notes Ally', boundary: 'Saved links & timestamps', active: true, color: '#D5EB72' },
  { id: 4, name: 'Tariq (Demo)', role: 'Referral Backup', boundary: 'Only if requested by you', active: false, color: '#E51C23' }
];

const renderTrustedCircleViews = function () {
  const landingBox = document.getElementById('landingCircleControls');
  const fullBox = document.getElementById('fullCircleList');
  const svg = document.getElementById('circleNetworkSvg');
  const countText = document.getElementById('activeCircleCountText');

  const activeMembers = demoCircle.filter(m => m.active);
  if (countText) countText.textContent = `${activeMembers.length} Active Links`;

  if (landingBox) {
    landingBox.innerHTML = demoCircle.map(m => `
      <div class="bg-cream ink-border-thin p-3.5 flex items-center justify-between gap-3">
        <div>
          <p class="font-display font-bold text-sm text-ink">${m.name} <span class="font-mono-label text-xs font-normal text-ink/70">• ${m.role}</span></p>
          <p class="text-xs font-mono-label text-ink/75">Consent: ${m.boundary}</p>
        </div>
        <button type="button" onclick="toggleCircleMember(${m.id})"
          class="px-3 py-1.5 font-mono-label text-xs font-bold border border-ink cursor-pointer ${m.active ? 'bg-lime text-ink' : 'bg-white text-ink/60'}">
          ${m.active ? 'Active' : 'Paused'}
        </button>
      </div>
    `).join('');
  }

  if (fullBox) {
    fullBox.innerHTML = demoCircle.map(m => `
      <div class="bg-cream ink-border-thin p-4 flex flex-wrap items-center justify-between gap-3">
        <div>
          <p class="font-display font-bold text-base">${m.name}</p>
          <p class="text-xs font-mono-label text-ink/75">Role: ${m.role} • Boundary: ${m.boundary}</p>
        </div>
        <button type="button" onclick="toggleCircleMember(${m.id})"
          class="px-3.5 py-1.5 font-mono-label text-xs font-bold border border-ink cursor-pointer ${m.active ? 'bg-lime' : 'bg-white'}">
          ${m.active ? 'Connected' : 'Muted'}
        </button>
      </div>
    `).join('');
  }

  if (svg) {
    const cx = 260, cy = 150;
    const spots = [
      { x: 105, y: 72 },
      { x: 415, y: 72 },
      { x: 105, y: 228 },
      { x: 415, y: 228 }
    ];

    let content = '';
    demoCircle.slice(0, 4).forEach((m, i) => {
      const pt = spots[i];
      content += `<line x1="${cx}" y1="${cy}" x2="${pt.x}" y2="${pt.y}" stroke="#191919" stroke-width="${m.active ? '2.5' : '1.2'}" stroke-dasharray="${m.active ? '6 6' : '3 5'}" opacity="${m.active ? '1' : '0.3'}" class="${m.active ? 'animate-dash-flow' : ''}"/>`;
      content += `<g transform="translate(${pt.x - 52}, ${pt.y - 20})">
        <rect width="104" height="40" fill="${m.active ? m.color : '#F0EEE2'}" stroke="#191919" stroke-width="2"/>
        <text x="52" y="17" text-anchor="middle" font-family="Space Grotesk, sans-serif" font-size="11" font-weight="700" fill="#191919">${m.name.replace(' (Demo)', '')}</text>
        <text x="52" y="30" text-anchor="middle" font-family="IBM Plex Mono, monospace" font-size="8.5" fill="#191919">${m.active ? 'CONSENT ON' : 'PAUSED'}</text>
      </g>`;
    });

    content += `<g transform="translate(${cx - 56}, ${cy - 24})">
      <rect width="112" height="48" fill="#191919" stroke="#191919" stroke-width="2"/>
      <text x="56" y="21" text-anchor="middle" font-family="Space Grotesk, sans-serif" font-size="13" font-weight="700" fill="#F8BE36">MAYA (YOU)</text>
      <text x="56" y="36" text-anchor="middle" font-family="IBM Plex Mono, monospace" font-size="9" fill="#F0EEE2">CIRCLE HUB</text>
    </g>`;

    svg.innerHTML = content;
  }
};

window.toggleCircleMember = function (id) {
  demoCircle = demoCircle.map(m => m.id === id ? { ...m, active: !m.active } : m);
  renderTrustedCircleViews();
};

document.getElementById('addCircleMemberForm').addEventListener('submit', function (e) {
  e.preventDefault();
  const nameVal = document.getElementById('newMemberName').value.trim();
  const roleVal = document.getElementById('newMemberRole').value.trim();
  if (!nameVal || !roleVal) return;

  const palette = ['#F8BE36', '#DCECF1', '#D5EB72'];
  demoCircle.push({
    id: Date.now(),
    name: `${nameVal} (Demo)`,
    role: roleVal,
    boundary: 'Demo consent rule',
    active: true,
    color: palette[demoCircle.length % palette.length]
  });
  this.reset();
  renderTrustedCircleViews();
});