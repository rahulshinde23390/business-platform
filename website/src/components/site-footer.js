class TaktrixFooter extends HTMLElement {
  connectedCallback() {
    const year = new Date().getFullYear();
    this.innerHTML = `
      <footer class="site-footer">
        <div class="container">
          <div class="footer-grid">
            <div>
              <a href="./index.html" class="brand" style="margin-bottom: 14px;">
                <img src="./public/logo.svg" alt="Taktrix Systems Logo" class="brand__logo" width="42" height="42" />
                <span class="brand__text">
                  <span class="brand__name" style="color: #fff;">Taktrix Systems</span>
                  <span class="brand__tagline" style="color: #94a3b8;">Software That Works the Way Your Business Does.</span>
                </span>
              </a>
              <p style="font-size: 0.88rem; color: #94a3b8; max-width: 330px;">
                Your Technology Partner for Custom Software, Business Automation, and Digital Transformation.
              </p>
            </div>

            <div>
              <h4>Quick Links</h4>
              <ul class="footer-links">
                <li><a href="./index.html">Home</a></li>
                <li><a href="./about.html">About Us</a></li>
                <li><a href="./services.html">Services</a></li>
                <li><a href="./industries.html">Industries</a></li>
                <li><a href="./technology.html">Technology</a></li>
                <li><a href="./why-us.html">Why Choose Us</a></li>
                <li><a href="./contact.html">Contact</a></li>
              </ul>
            </div>

            <div>
              <h4>Featured Solutions</h4>
              <ul class="footer-links">
                <li><a href="./solutions.html#dpms">Daily Production Management (DPMS)</a></li>
                <li><a href="./solutions.html#job-work">Job Work Management System</a></li>
                <li><a href="./solutions.html#lead-to-delivery">Lead-to-Delivery Planning (Upcoming)</a></li>
                <li><a href="./services.html#custom-software">Custom Software Development</a></li>
                <li><a href="./services.html#business-automation">Business Process Automation</a></li>
                <li><a href="./services.html#integrations">API &amp; System Integrations</a></li>
              </ul>
            </div>

            <div>
              <h4>Contact</h4>
              <ul class="footer-links">
                <li>Office: Jadhavwadi / Chikhali, Pune (PCMC) 411062, Maharashtra, India</li>
                <li><a href="tel:+917588622843">Phone: +91 7588622843</a></li>
                <li><a href="mailto:rahulshinde23390@gmail.com">Email: rahulshinde23390@gmail.com</a></li>
                <li><a href="https://wa.me/917588622843" target="_blank" rel="noopener noreferrer">WhatsApp: +91 7588622843</a></li>
                <li>Hours: Mon–Sat, 9:30 AM – 6:30 PM IST</li>
              </ul>
            </div>
          </div>

          <div class="footer-bottom">
            <span>&copy; ${year} Taktrix Systems. Software That Works the Way Your Business Does.</span>
            <span>Custom Software Development &amp; Business Automation Partner</span>
          </div>
        </div>
      </footer>
    `;
  }
}

customElements.define('taktrix-footer', TaktrixFooter);
