class TaktrixCtaBanner extends HTMLElement {
  connectedCallback() {
    const title =
      this.getAttribute('title') ||
      "Have a Business Challenge? Let's Find the Right Software Solution.";
    const subtitle =
      this.getAttribute('subtitle') ||
      'You don\u2019t need to know the technical solution before contacting us. Simply explain your current business process, challenges, or repetitive tasks. We will help evaluate your requirements and identify opportunities for automation and customized software development.';

    this.innerHTML = `
      <section class="section">
        <div class="container">
          <div class="consult-box">
            <div style="max-width: 680px;">
              <span class="badge badge--dark" style="margin-bottom: 14px;">Business Consultation</span>
              <h2>${title}</h2>
              <p>${subtitle}</p>
            </div>
            <div style="display: flex; flex-wrap: wrap; gap: 12px;">
              <a href="./contact.html#enquiry" class="btn btn--primary btn--lg">Let's Discuss Your Requirements</a>
              <a href="https://wa.me/917588622843?text=Hello%20Taktrix%20Systems%2C%20I%20would%20like%20to%20discuss%20our%20business%20software%20requirements." target="_blank" rel="noopener noreferrer" class="btn btn--outline-light btn--lg">WhatsApp Direct</a>
            </div>
          </div>
        </div>
      </section>
    `;
  }
}

customElements.define('taktrix-cta-banner', TaktrixCtaBanner);
