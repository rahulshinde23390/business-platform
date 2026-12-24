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
              Live Transformation
            </span>
            <span class="scene-hud-pill scene-hud-pill--emerald">+24% Productivity ✓</span>
          </div>

          <div class="scene-hud-bottom">
            <span class="scene-hud-pill">Before: Paper Chaos</span>
            <span class="scene-hud-pill scene-hud-pill--emerald">After: Calm KPI Clarity</span>
          </div>
        </div>
        <figcaption class="illustration-caption">
          <span>Story: Paper Overload &rarr; Calm Owner Clarity</span>
          <span class="badge">Mini Movie</span>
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
              Cloud Hosting + SSL
            </span>
            <span class="scene-hud-pill scene-hud-pill--emerald">99.9% Uptime ✓</span>
          </div>

          <div class="scene-hud-bottom">
            <span class="scene-hud-pill">Custom Web App</span>
            <span class="scene-hud-pill scene-hud-pill--emerald">1-on-1 Developer Support</span>
          </div>
        </div>
        <figcaption class="illustration-caption">
          <span>Story: Build &rarr; Host &rarr; Launch Together</span>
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
              01 Operator Input
            </span>
            <span class="scene-hud-pill scene-hud-pill--emerald">02 Approved &amp; Audited ✓</span>
          </div>

          <div class="scene-hud-bottom">
            <span class="scene-hud-pill">Real-Time Sync</span>
            <span class="scene-hud-pill scene-hud-pill--emerald">03 Live Owner KPIs</span>
          </div>
        </div>
        <figcaption class="illustration-caption">
          <span>Story: Operator &rarr; Supervisor &rarr; Live KPIs</span>
          <span class="badge">3-Act Story</span>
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
              Connected Teams
            </span>
            <span class="scene-hud-pill scene-hud-pill--emerald">Pune &amp; Maharashtra ✓</span>
          </div>

          <div class="scene-hud-bottom">
            <span class="scene-hud-pill">CNC Workshops</span>
            <span class="scene-hud-pill">Material &amp; Job-Work</span>
            <span class="scene-hud-pill scene-hud-pill--emerald">Local Business Apps</span>
          </div>
        </div>
        <figcaption class="illustration-caption">
          <span>Teams Connected Across Pune &amp; Maharashtra</span>
          <span class="badge">Live Network</span>
        </figcaption>
      </figure>
    `;
  }
}

customElements.define('taktrix-scene-value', TaktrixSceneValue);
customElements.define('taktrix-scene-deliverables', TaktrixSceneDeliverables);
customElements.define('taktrix-scene-workflow', TaktrixSceneWorkflow);
customElements.define('taktrix-scene-industries', TaktrixSceneIndustries);
