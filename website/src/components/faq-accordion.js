const FAQS = [
  {
    q: 'Why choose custom software over off-the-shelf tools?',
    a: 'Off-the-shelf software forces your team to change how they work or pay for features you never use. Custom software is engineered around your exact business process, approvals, and reporting needs.',
  },
  {
    q: 'Do we need to know the technical architecture before contacting you?',
    a: 'Not at all. Simply explain your current business process, operational challenges, or repetitive tasks. We evaluate your workflow and recommend the right architecture and solution.',
  },
  {
    q: 'Can you build solutions for industries outside manufacturing?',
    a: 'Yes. While we have deep domain strength in manufacturing (DPMS and Job Work Management), we build custom software, workflow automation, and web applications for trading, logistics, retail, service businesses, startups, and SMEs.',
  },
  {
    q: 'Do you handle deployment, hosting, and long-term support?',
    a: 'Yes. We support the complete lifecycle—from discovery and UI/UX design to development, validation, cloud deployment (AWS/Docker), and ongoing maintenance and feature scaling.',
  },
];

class TaktrixFaq extends HTMLElement {
  connectedCallback() {
    this.openIndex = 0;
    this.render();
  }

  render() {
    this.innerHTML = `
      <div class="faq-list">
        ${FAQS.map(
          (item, i) => `
          <div class="faq-item ${this.openIndex === i ? 'is-open' : ''}">
            <button type="button" class="faq-trigger" data-idx="${i}" aria-expanded="${this.openIndex === i}">
              <span>${item.q}</span>
              <span class="faq-icon" aria-hidden="true">${this.openIndex === i ? '−' : '+'}</span>
            </button>
            <div class="faq-panel" ${this.openIndex === i ? '' : 'hidden'}>
              <p style="margin: 0; font-size: 0.88rem; color: var(--color-text-secondary);">${item.a}</p>
            </div>
          </div>
        `
        ).join('')}
      </div>
    `;

    this.querySelectorAll('.faq-trigger').forEach((btn) => {
      btn.addEventListener('click', () => {
        const idx = Number(btn.dataset.idx);
        this.openIndex = this.openIndex === idx ? -1 : idx;
        this.render();
      });
    });
  }
}

customElements.define('taktrix-faq', TaktrixFaq);
