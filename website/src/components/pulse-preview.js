class TaktrixPulsePreview extends HTMLElement {
  connectedCallback() {
    this.state = {
      activeTab: 'hourly',
      logged: 420,
      target: 500,
      crApproved: false,
      auditLog: [
        { time: '10:15 AM', actor: 'R. Patil (Supervisor)', action: 'Verified Shift A Hour-3 output (140 pcs)' },
        { time: '09:30 AM', actor: 'A. More (Operator)', action: 'Logged Hour-2 output on CNC-04 (145 pcs)' },
      ],
    };

    this.render();
  }

  render() {
    const pct = Math.min(100, Math.round((this.state.logged / this.state.target) * 100));
    const { activeTab, logged, target, crApproved, auditLog } = this.state;

    this.innerHTML = `
      <aside class="shopfloor-card shopfloor-card--interactive" aria-label="Interactive Taktrix Pulse Demo">
        <div class="shopfloor-card__top">
          <div style="display: flex; align-items: center; gap: 8px;">
            <span style="font-weight: 700; color: #fff;">DPMS &bull; Execution Console</span>
            <span style="font-size: 0.72rem; padding: 2px 8px; border-radius: 999px; background: rgba(56,189,248,0.15); color: #38bdf8; border: 1px solid rgba(56,189,248,0.3);">Interactive Preview</span>
          </div>
          <span class="status-dot">
            <span class="eq-bars" aria-hidden="true"><span></span><span></span><span></span></span>
            Live Sync
          </span>
        </div>

        <!-- Interactive Tabs -->
        <div class="pulse-tabs" role="tablist" aria-label="Dashboard Views">
          <button type="button" class="pulse-tab ${activeTab === 'hourly' ? 'is-active' : ''}" data-tab="hourly" role="tab" aria-selected="${activeTab === 'hourly'}">Hourly Output</button>
          <button type="button" class="pulse-tab ${activeTab === 'approvals' ? 'is-active' : ''}" data-tab="approvals" role="tab" aria-selected="${activeTab === 'approvals'}">Approvals &amp; Audit</button>
          <button type="button" class="pulse-tab ${activeTab === 'kpi' ? 'is-active' : ''}" data-tab="kpi" role="tab" aria-selected="${activeTab === 'kpi'}">KPI View</button>
        </div>

        ${
          activeTab === 'hourly'
            ? `
          <div class="shopfloor-row">
            <div class="shopfloor-row__head">
              <span>Shift A &bull; CNC-04 Shaft Machining</span>
              <span style="color: #38bdf8; font-family: var(--font-mono);">${pct}%</span>
            </div>
            <div class="progress-bar">
              <div class="progress-bar__fill" style="width: ${pct}%;"></div>
            </div>
            <div class="shopfloor-row__meta">
              <span>Target: ${target} pcs &bull; Logged: <strong style="color:#fff;">${logged}</strong></span>
              <span>Reject: 0.8%</span>
            </div>
          </div>

          <div class="shopfloor-row" style="display: flex; align-items: center; justify-content: space-between; gap: 12px;">
            <div>
              <div style="font-size: 0.8rem; font-weight: 600; color: #f8fafc;">Try Live Operator Entry</div>
              <div style="font-size: 0.74rem; color: #94a3b8;">Click to log +20 pcs &amp; record audit trail</div>
            </div>
            <button type="button" class="pulse-action-btn" id="pulse-log-btn">+20 Pcs</button>
          </div>
        `
            : ''
        }

        ${
          activeTab === 'approvals'
            ? `
          <div class="shopfloor-row">
            <div class="shopfloor-row__head">
              <span>Change Request #CR-104</span>
              <span style="color: ${crApproved ? '#34d399' : '#38bdf8'};">${crApproved ? 'Approved' : 'Pending Review'}</span>
            </div>
            <div style="font-size: 0.78rem; color: #cbd5e1; margin-bottom: 10px;">
              Update CNC-04 cycle target from 45s to 42s for Batch #B-88.
            </div>
            <div style="display: flex; justify-content: space-between; align-items: center;">
              <span style="font-size: 0.74rem; color: #94a3b8;">Role: Supervisor Auth</span>
              <button type="button" class="pulse-action-btn ${crApproved ? 'is-done' : ''}" id="pulse-approve-btn">
                ${crApproved ? 'Approved ✓' : 'Approve CR'}
              </button>
            </div>
          </div>

          <div class="shopfloor-row">
            <div style="font-size: 0.75rem; font-weight: 700; color: #94a3b8; text-transform: uppercase; letter-spacing: 0.05em; margin-bottom: 6px;">Recent Action Audit Log</div>
            ${auditLog
              .slice(0, 2)
              .map(
                (item) => `
              <div style="font-size: 0.76rem; color: #cbd5e1; padding: 4px 0; border-top: 1px solid rgba(255,255,255,0.06);">
                <span style="color: #38bdf8; font-family: var(--font-mono);">${item.time}</span> &bull; ${item.actor}: ${item.action}
              </div>
            `
              )
              .join('')}
          </div>
        `
            : ''
        }

        ${
          activeTab === 'kpi'
            ? `
          <div style="display: grid; grid-template-columns: 1fr 1fr; gap: 10px; margin-bottom: 10px;">
            <div class="shopfloor-row" style="margin-bottom: 0;">
              <div style="font-size: 0.74rem; color: #94a3b8;">Shift Efficiency</div>
              <div style="font-size: 1.25rem; font-weight: 700; color: #34d399; font-family: var(--font-mono);">92.4%</div>
            </div>
            <div class="shopfloor-row" style="margin-bottom: 0;">
              <div style="font-size: 0.74rem; color: #94a3b8;">Active Tenants</div>
              <div style="font-size: 1.25rem; font-weight: 700; color: #38bdf8; font-family: var(--font-mono);">Multi-Plant</div>
            </div>
          </div>
          <div class="shopfloor-row">
            <div class="shopfloor-row__head">
              <span>Management KPI Summary</span>
              <span style="color: #34d399;">Synced</span>
            </div>
            <div class="progress-bar">
              <div class="progress-bar__fill progress-bar__fill--green" style="width: 92%;"></div>
            </div>
            <div class="shopfloor-row__meta">
              <span>Live Output: ${logged}/${target} pcs</span>
              <span>Audit Trail: 100%</span>
            </div>
          </div>

          <div class="ai-insight-box">
            <span class="ai-insight-badge">AI Insight</span>
            <span>Shift A pacing <strong style="color:#34d399;">+4.2%</strong> ahead of 7-day avg. Zero cycle bottlenecks flagged on CNC-04.</span>
          </div>
        `
            : ''
        }
      </aside>
    `;

    this.querySelectorAll('.pulse-tab').forEach((btn) => {
      btn.addEventListener('click', () => {
        this.state.activeTab = btn.dataset.tab;
        this.render();
      });
    });

    const logBtn = this.querySelector('#pulse-log-btn');
    if (logBtn) {
      logBtn.addEventListener('click', () => {
        this.state.logged = this.state.logged >= this.state.target ? 420 : Math.min(this.state.target, this.state.logged + 20);
        this.state.auditLog.unshift({
          time: 'Just now',
          actor: 'Demo Operator',
          action: `Logged +20 pcs (Total: ${this.state.logged})`,
        });
        this.render();
      });
    }

    const approveBtn = this.querySelector('#pulse-approve-btn');
    if (approveBtn) {
      approveBtn.addEventListener('click', () => {
        this.state.crApproved = !this.state.crApproved;
        this.state.auditLog.unshift({
          time: 'Just now',
          actor: 'Supervisor',
          action: this.state.crApproved ? 'Approved Change Request #CR-104' : 'Reopened #CR-104',
        });
        this.render();
      });
    }
  }
}

customElements.define('taktrix-pulse-preview', TaktrixPulsePreview);
