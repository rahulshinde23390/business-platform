/**
 * Form submission configuration.
 * 1. Primary email: FormSubmit.co AJAX endpoint sends a clean table email to rahulshinde23390@gmail.com.
 * 2. Optional Google Sheets + Branded HTML Email: Paste your free Google Apps Script Web App URL
 *    into `googleSheetWebhook` (see website/google-sheets-webhook.gs & DEPLOYMENT.md) to automatically
 *    store every enquiry in Google Sheets and receive a styled HTML email.
 */
const FORM_CONFIG = {
  endpoint: 'https://formsubmit.co/ajax/rahulshinde23390@gmail.com',
  googleSheetWebhook: '',
  accessKey: '',
  fallbackEmail: 'rahulshinde23390@gmail.com',
  whatsappNumber: '917588622843',
};

const VALIDATORS = {
  fullName: (v) => (v.trim().length >= 2 ? '' : 'Please enter your name.'),
  companyName: (v) => (v.trim().length >= 2 ? '' : 'Please enter your company name.'),
  email: (v) =>
    /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(v.trim()) ? '' : 'Please enter a valid email address.',
  phone: (v) => {
    const digits = v.replace(/[\s\-+()]/g, '');
    return /^(91)?[6-9]\d{9}$/.test(digits)
      ? ''
      : 'Please enter a valid 10-digit phone number.';
  },
  businessType: (v) => (v ? '' : 'Please select your industry.'),
  message: (v) =>
    v.trim().length >= 10
      ? ''
      : 'Please briefly describe your business process or project requirements.',
};

class TaktrixEnquiryForm extends HTMLElement {
  connectedCallback() {
    this.innerHTML = `
      <form id="taktrix-enquiry-form" novalidate>
        <input type="checkbox" name="botcheck" tabindex="-1" autocomplete="off" style="display: none;" />

        <div class="form-grid">
          <div class="form-group">
            <label class="form-label" for="fullName">Name <span>*</span></label>
            <input class="form-control" id="fullName" name="fullName" type="text" placeholder="e.g., Rajesh Kulkarni" required autocomplete="name" />
            <span class="form-error" data-error-for="fullName"></span>
          </div>

          <div class="form-group">
            <label class="form-label" for="companyName">Company Name <span>*</span></label>
            <input class="form-control" id="companyName" name="companyName" type="text" placeholder="e.g., Apex Engineering Pvt. Ltd." required autocomplete="organization" />
            <span class="form-error" data-error-for="companyName"></span>
          </div>

          <div class="form-group">
            <label class="form-label" for="email">Email <span>*</span></label>
            <input class="form-control" id="email" name="email" type="email" placeholder="e.g., rajesh@company.com" required autocomplete="email" />
            <span class="form-error" data-error-for="email"></span>
          </div>

          <div class="form-group">
            <label class="form-label" for="phone">Phone Number <span>*</span></label>
            <input class="form-control" id="phone" name="phone" type="tel" placeholder="e.g., +91 98XXX XXXXX" required autocomplete="tel" />
            <span class="form-error" data-error-for="phone"></span>
          </div>

          <div class="form-group">
            <label class="form-label" for="businessType">Industry <span>*</span></label>
            <select class="form-control" id="businessType" name="businessType" required>
              <option value="">Select your industry...</option>
              <option value="Manufacturing & Engineering">Manufacturing &amp; Engineering</option>
              <option value="Automotive & Auto Components">Automotive &amp; Auto Components</option>
              <option value="Trading & Distribution">Trading &amp; Distribution</option>
              <option value="Logistics & Supply Chain">Logistics &amp; Supply Chain</option>
              <option value="Retail & Wholesale">Retail &amp; Wholesale</option>
              <option value="Service-Based Business">Service-Based Business</option>
              <option value="Startup / SME">Startup / SME</option>
              <option value="Other Industry">Other Industry-Specific Business</option>
            </select>
            <span class="form-error" data-error-for="businessType"></span>
          </div>

          <div class="form-group">
            <label class="form-label" for="requiredSolution">Required Solution</label>
            <select class="form-control" id="requiredSolution" name="requiredSolution">
              <option value="Custom Software Development">Custom Software Development</option>
              <option value="Business Process Automation">Business Process Automation</option>
              <option value="Daily Production Management System (DPMS)">Daily Production Management (DPMS)</option>
              <option value="Job Work Management System">Job Work Management System</option>
              <option value="Lead-to-Delivery Planning (Upcoming)">Lead-to-Delivery Planning (Upcoming)</option>
              <option value="API & System Integrations">API &amp; System Integrations</option>
              <option value="Web Application / Modernization">Web Application / Modernization</option>
            </select>
          </div>

          <div class="form-group form-group--full">
            <label class="form-label" for="budget">Estimated Budget (Optional)</label>
            <select class="form-control" id="budget" name="budget">
              <option value="Not decided yet / Need consultation">Not decided yet — would like a consultation</option>
              <option value="Under ₹1,00,000">Under ₹1,00,000</option>
              <option value="₹1,00,000 – ₹3,00,000">₹1,00,000 – ₹3,00,000</option>
              <option value="₹3,00,000 – ₹7,00,000">₹3,00,000 – ₹7,00,000</option>
              <option value="₹7,00,000+">₹7,00,000+</option>
            </select>
          </div>

          <div class="form-group form-group--full">
            <label class="form-label" for="message">Project Description <span>*</span></label>
            <textarea class="form-control" id="message" name="message" rows="4" placeholder="Explain your current business workflow, challenges, or repetitive tasks you want to automate..." required></textarea>
            <span class="form-error" data-error-for="message"></span>
          </div>
        </div>

        <div style="margin-top: 18px; display: flex; flex-wrap: wrap; align-items: center; gap: 16px;">
          <button type="submit" class="btn btn--primary btn--lg" id="enquiry-submit-btn">
            Request a Consultation
          </button>
          <span style="font-size: 0.84rem; color: var(--color-text-muted);">
            We review every enquiry and respond within 1 business day.
          </span>
        </div>

        <p style="margin-top: 12px; margin-bottom: 0; font-size: 0.8rem; color: var(--color-text-muted);">
          <strong>Privacy Notice:</strong> Your business and project details are kept strictly confidential and used solely to evaluate your requirements and respond to your enquiry.
        </p>

        <div id="enquiry-feedback" class="form-alert" role="status" aria-live="polite"></div>
      </form>
    `;

    const form = this.querySelector('#taktrix-enquiry-form');
    const feedback = this.querySelector('#enquiry-feedback');
    const submitBtn = this.querySelector('#enquiry-submit-btn');

    const params = new URLSearchParams(window.location.search);
    const solutionParam = params.get('solution');
    if (solutionParam) {
      const select = this.querySelector('#requiredSolution');
      if (select) {
        const match = Array.from(select.options).find((opt) =>
          opt.value.toLowerCase().includes(solutionParam.toLowerCase())
        );
        if (match) select.value = match.value;
      }
    }

    Object.keys(VALIDATORS).forEach((field) => {
      const input = form.elements[field];
      if (!input) return;
      input.addEventListener('blur', () => this.validateField(form, field));
      input.addEventListener('input', () => {
        if (input.classList.contains('is-invalid')) {
          this.validateField(form, field);
        }
      });
    });

    form.addEventListener('submit', async (e) => {
      e.preventDefault();
      feedback.className = 'form-alert';
      feedback.innerHTML = '';

      if (form.elements.botcheck.checked) return;

      let isValid = true;
      Object.keys(VALIDATORS).forEach((field) => {
        if (!this.validateField(form, field)) isValid = false;
      });

      if (!isValid) {
        feedback.className = 'form-alert form-alert--error is-visible';
        feedback.textContent = 'Please complete the highlighted required fields before submitting.';
        return;
      }

      const data = Object.fromEntries(new FormData(form).entries());
      delete data.botcheck;

      submitBtn.disabled = true;
      submitBtn.textContent = 'Submitting...';

      try {
        const submittedAt = new Date().toLocaleString('en-IN', { timeZone: 'Asia/Kolkata' });

        // If Google Apps Script webhook is configured, use it directly (stores in Google Sheets
        // and sends a custom-branded "Customer Enquiry" email without FormSubmit branding).
        if (FORM_CONFIG.googleSheetWebhook) {
          await fetch(FORM_CONFIG.googleSheetWebhook, {
            method: 'POST',
            mode: 'no-cors',
            headers: { 'Content-Type': 'application/json' },
            body: JSON.stringify({ ...data, submittedAt, sourcePage: window.location.href }),
          });
          this.showSuccess(feedback, data);
          form.reset();
        } else if (FORM_CONFIG.endpoint) {
          const formattedPayload = {
            _subject: `Customer Enquiry: ${data.companyName} — ${data.requiredSolution} (${data.fullName})`,
            _replyto: data.email,
            _template: 'table',
            _captcha: 'false',
            'Customer Name': data.fullName,
            'Company Name': data.companyName,
            'Email Address': data.email,
            'Phone / WhatsApp': data.phone,
            'Industry': data.businessType,
            'Required Solution': data.requiredSolution,
            'Estimated Budget': data.budget || 'Not specified',
            'Project Description': data.message,
            'Submitted At (IST)': submittedAt,
            'Source Page': window.location.href,
          };

          const res = await fetch(FORM_CONFIG.endpoint, {
            method: 'POST',
            headers: { 'Content-Type': 'application/json', Accept: 'application/json' },
            body: JSON.stringify(formattedPayload),
          });

          if (!res.ok) throw new Error('Submission failed');
          this.showSuccess(feedback, data);
          form.reset();
        } else {
          this.showSuccess(feedback, data);
          form.reset();
        }
      } catch {
        const whatsappHref = this.buildWhatsappHref(data);
        const mailtoHref = this.buildMailtoHref(data);
        feedback.className = 'form-alert form-alert--error is-visible';
        feedback.innerHTML = `
          Could not reach the automatic email server right now. Send your enquiry directly via WhatsApp or your Email app:
          <div style="display: flex; flex-wrap: wrap; gap: 10px; margin-top: 10px;">
            <a href="${whatsappHref}" target="_blank" rel="noopener noreferrer" class="btn btn--primary btn--sm">Send on WhatsApp (+91 7588622843)</a>
            <a href="${mailtoHref}" class="btn btn--secondary btn--sm">Send via Email App</a>
          </div>
        `;
      } finally {
        submitBtn.disabled = false;
        submitBtn.textContent = 'Request a Consultation';
      }
    });
  }

  validateField(form, fieldName) {
    const input = form.elements[fieldName];
    const errorEl = form.querySelector(`[data-error-for="${fieldName}"]`);
    const message = VALIDATORS[fieldName](input.value);

    if (message) {
      input.classList.add('is-invalid');
      if (errorEl) errorEl.textContent = message;
      return false;
    }

    input.classList.remove('is-invalid');
    if (errorEl) errorEl.textContent = '';
    return true;
  }

  buildSummaryText(data) {
    return `Hello Taktrix Systems,%0AName: ${encodeURIComponent(data.fullName)}%0ACompany: ${encodeURIComponent(data.companyName)}%0AEmail: ${encodeURIComponent(data.email)}%0APhone: ${encodeURIComponent(data.phone)}%0AIndustry: ${encodeURIComponent(data.businessType)}%0ARequired Solution: ${encodeURIComponent(data.requiredSolution)}%0AEstimated Budget: ${encodeURIComponent(data.budget || 'Not specified')}%0AProject Description: ${encodeURIComponent(data.message || 'N/A')}`;
  }

  buildWhatsappHref(data) {
    return `https://wa.me/${FORM_CONFIG.whatsappNumber}?text=${this.buildSummaryText(data)}`;
  }

  buildMailtoHref(data) {
    return `mailto:${FORM_CONFIG.fallbackEmail}?subject=${encodeURIComponent(`Project Enquiry from ${data.companyName}`)}&body=${this.buildSummaryText(data)}`;
  }

  showSuccess(feedback, data) {
    const mailtoHref = this.buildMailtoHref(data);
    const whatsappHref = this.buildWhatsappHref(data);

    feedback.className = 'form-alert form-alert--success is-visible';
    feedback.innerHTML = `
      <strong>Thank you, ${this.escapeHtml(data.fullName)}!</strong> Your project enquiry for <strong>${this.escapeHtml(data.companyName)}</strong> has been sent to our team at <strong>rahulshinde23390@gmail.com</strong>.
      <div style="margin-top: 10px; font-size: 0.875rem;">
        Want a faster response? You can also send this summary directly on WhatsApp:
        <div style="display: flex; flex-wrap: wrap; gap: 10px; margin-top: 10px;">
          <a href="${whatsappHref}" target="_blank" rel="noopener noreferrer" class="btn btn--primary btn--sm">Send on WhatsApp (+91 7588622843)</a>
          <a href="${mailtoHref}" class="btn btn--secondary btn--sm">Open in Email App</a>
        </div>
      </div>
    `;
  }

  escapeHtml(str) {
    const div = document.createElement('div');
    div.textContent = str;
    return div.innerHTML;
  }
}

customElements.define('taktrix-enquiry-form', TaktrixEnquiryForm);
