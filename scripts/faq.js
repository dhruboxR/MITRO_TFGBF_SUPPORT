// ---------- SECTION 11: FAQ ACCORDION ----------
const faqs = [
  {
    q: 'Do I need to register to use Emergency Assistance?',
    a: 'No. Emergency Assistance works immediately as a guest without registration so you can explore first steps right away.'
  },
  {
    q: 'Is MITRO a live helpline or real emergency service?',
    a: 'No. This is a hackathon prototype using fictional demonstration data only. It does not provide live human helpers, real emergency dispatch, legal representation, or guaranteed content takedown.'
  },
  {
    q: 'How does the Personal Helper Preference work in this prototype?',
    a: 'Selecting Female, Male, or No Preference updates the support preview and safety plan framing to reflect comfort-first support preferences.'
  },
  {
    q: 'Should I enter real personal data or abuse evidence here?',
    a: 'No. Please use only fictional demo names and test inputs—do not enter real personal data, passwords, or sensitive abuse evidence.'
  }
];

const renderFaq = function () {
  const container = document.getElementById('faqAccordionContainer');
  if (!container) return;
  container.innerHTML = faqs.map((item, idx) => `
    <div class="bg-white ink-border">
      <button type="button" aria-expanded="${idx === 0}" onclick="toggleFaq(${idx})"
        class="w-full text-left px-5 py-4 flex items-center justify-between gap-4 font-display font-bold text-base sm:text-lg cursor-pointer">
        <span>${item.q}</span>
        <span id="faq-icon-${idx}" class="font-mono-label text-lg shrink-0">${idx === 0 ? '−' : '+'}</span>
      </button>
      <div id="faq-panel-${idx}" class="${idx === 0 ? '' : 'hidden'} px-5 pb-4 text-sm text-ink/80 leading-relaxed border-t border-ink/15 pt-3">
        ${item.a}
      </div>
    </div>
  `).join('');
};

window.toggleFaq = function (idx) {
  const panel = document.getElementById(`faq-panel-${idx}`);
  const icon = document.getElementById(`faq-icon-${idx}`);
  if (!panel || !icon) return;
  const isHidden = panel.classList.contains('hidden');
  panel.classList.toggle('hidden');
  icon.textContent = isHidden ? '−' : '+';
};