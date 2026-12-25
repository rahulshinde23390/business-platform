/**
 * Cinematic, story-driven realistic 3D cartoon scenes with live animated HUD overlays.
 */

class TaktrixSceneValue extends HTMLElement {
  connectedCallback() {
    this.innerHTML = `
      <figure class="illustration-frame scene-cinema" style="margin: 0;">
        <div class="scene-cinema__media">
          <img
            src="./public/images/value-story.jpg"
            alt="3D cartoon story: stressed factory owner with paper registers transforms into calm owner with live KPIs"
            class="scene-cinema__img"
            loading="lazy"
          />
          <div class="scene-cinema__vignette"></div>

          <div class="scene-hud-top">
            <span class="scene-hud-pill">
              <span class="eq-bars" aria-hidden="true"><span></span><span></span><span></span></span>
              Operational Visibility
            </span>
            <span class="scene-hud-pill scene-hud-pill--emerald">Real-Time KPIs</span>
          </div>

          <div class="scene-hud-bottom">
            <span class="scene-hud-pill">Manual Registers</span>
            <span class="scene-hud-pill scene-hud-pill--emerald">Unified Digital Control</span>
          </div>
        </div>
        <figcaption class="illustration-caption">
          <span>From Manual Tracking to Real-Time Operational Clarity</span>
          <span class="badge">Business Value</span>
        </figcaption>
      </figure>
    `;
  }
}

class TaktrixSceneDeliverables extends HTMLElement {
  connectedCallback() {
    this.innerHTML = `
      <figure class="illustration-frame scene-cinema" style="margin: 0;">
        <div class="scene-cinema__media">
          <img
            src="./public/images/deliverables-story.jpg"
            alt="3D cartoon story: Taktrix developer handing over a hosted web dashboard to a happy business owner"
            class="scene-cinema__img"
            loading="lazy"
          />
          <div class="scene-cinema__vignette"></div>

          <div class="scene-hud-top">
            <span class="scene-hud-pill">
              <span class="eq-bars" aria-hidden="true"><span></span><span></span><span></span></span>
              Cloud Architecture
            </span>
            <span class="scene-hud-pill scene-hud-pill--emerald">SSL &amp; Role Security</span>
          </div>

          <div class="scene-hud-bottom">
            <span class="scene-hud-pill">Custom Web Application</span>
            <span class="scene-hud-pill scene-hud-pill--emerald">Managed Deployment &amp; Support</span>
          </div>
        </div>
        <figcaption class="illustration-caption">
          <span>Full-Lifecycle Delivery: Design, Build, Deploy &amp; Support</span>
          <span class="badge">End-to-End</span>
        </figcaption>
      </figure>
    `;
  }
}

class TaktrixSceneWorkflow extends HTMLElement {
  connectedCallback() {
    this.innerHTML = `
      <figure class="illustration-frame scene-cinema" style="margin: 0;">
        <div class="scene-cinema__media">
          <img
            src="./public/images/workflow-story.jpg"
            alt="3D cartoon story: operator logging hourly data, supervisor approving, and manager viewing live KPIs"
            class="scene-cinema__img"
            loading="lazy"
          />
          <div class="scene-cinema__vignette"></div>

          <div class="scene-hud-top">
            <span class="scene-hud-pill">
              <span class="eq-bars" aria-hidden="true"><span></span><span></span><span></span></span>
              01 Floor Capture
            </span>
            <span class="scene-hud-pill scene-hud-pill--emerald">02 Supervisor Approval</span>
          </div>

          <div class="scene-hud-bottom">
            <span class="scene-hud-pill">Action-Level Audit Trail</span>
            <span class="scene-hud-pill scene-hud-pill--emerald">03 Management Dashboards</span>
          </div>
        </div>
        <figcaption class="illustration-caption">
          <span>Structured Execution: Capture, Authorize, Audit &amp; Report</span>
          <span class="badge">Workflow</span>
        </figcaption>
      </figure>
    `;
  }
}

class TaktrixSceneIndustries extends HTMLElement {
  connectedCallback() {
    this.innerHTML = `
      <figure class="illustration-frame scene-cinema" style="margin: 0;">
        <div class="scene-cinema__media">
          <img
            src="./public/images/industries-story.jpg"
            alt="3D cartoon story: CNC machinist, warehouse coordinator, and business owner connected via digital data ribbons"
            class="scene-cinema__img"
            loading="lazy"
          />
          <div class="scene-cinema__vignette"></div>

          <div class="scene-hud-top">
            <span class="scene-hud-pill">
              <span class="eq-bars" aria-hidden="true"><span></span><span></span><span></span></span>
              Cross-Industry Solutions
            </span>
            <span class="scene-hud-pill scene-hud-pill--emerald">Tailored Architecture</span>
          </div>

          <div class="scene-hud-bottom">
            <span class="scene-hud-pill">Manufacturing</span>
            <span class="scene-hud-pill">Trading &amp; Logistics</span>
            <span class="scene-hud-pill scene-hud-pill--emerald">Services &amp; SMEs</span>
          </div>
        </div>
        <figcaption class="illustration-caption">
          <span>Connected Systems Across Manufacturing, Trade &amp; Services</span>
          <span class="badge">Multi-Domain</span>
        </figcaption>
      </figure>
    `;
  }
}

customElements.define('taktrix-scene-value', TaktrixSceneValue);
customElements.define('taktrix-scene-deliverables', TaktrixSceneDeliverables);
customElements.define('taktrix-scene-workflow', TaktrixSceneWorkflow);
customElements.define('taktrix-scene-industries', TaktrixSceneIndustries);
