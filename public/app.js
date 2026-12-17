(() => {
  const state = {
    sectors: [],
    offices: [],
    projects: [],
    allProjects: [],
    jobs: [],
    heroIndex: 0,
    projectSector: 'all',
    projectStatus: 'all',
    projectQuery: '',
    selectedOfficeId: null
  };

  const $ = (sel) => document.querySelector(sel);
  const $$ = (sel) => Array.from(document.querySelectorAll(sel));

  function escapeHtml(str) {
    return String(str ?? '')
      .replace(/&/g, '&amp;')
      .replace(/</g, '&lt;')
      .replace(/>/g, '&gt;')
      .replace(/"/g, '&quot;')
      .replace(/'/g, '&#39;');
  }

  function showToast(message, isError = false) {
    const toast = $('#toastBox');
    toast.textContent = message;
    toast.className = `toast show${isError ? ' error' : ''}`;
    clearTimeout(toast._timer);
    toast._timer = setTimeout(() => {
      toast.classList.remove('show');
    }, 4200);
  }

  async function apiJson(url, options = {}) {
    const res = await fetch(url, {
      headers: { 'Content-Type': 'application/json', ...(options.headers || {}) },
      ...options
    });
    const data = await res.json().catch(() => ({}));
    if (!res.ok) {
      throw new Error(data.error || `Request failed (${res.status})`);
    }
    return data;
  }

  function openModal(eyebrow, title, bodyHtml) {
    $('#modalEyebrow').textContent = eyebrow;
    $('#modalTitle').textContent = title;
    $('#modalBody').innerHTML = bodyHtml;
    $('#appModal').classList.add('open');
  }

  function closeModal() {
    $('#appModal').classList.remove('open');
  }

  /* ---------------- HERO FEATURED PROJECT ---------------- */
  function renderHeroSlide() {
    const featured = state.allProjects.slice(0, 4);
    if (!featured.length) return;
    const idx = state.heroIndex % featured.length;
    const item = featured[idx];

    $('#heroCardBadge').textContent = `${item.sectorName} · ${item.status}`;
    $('#heroCardArt').innerHTML = `<img src="${escapeHtml(item.image)}" alt="${escapeHtml(item.imageAlt || item.title)}" />`;
    $('#heroCardTitle').textContent = item.title;
    $('#heroCardMeta').textContent = `${item.location} · ${item.impactMetric}`;
    $('#heroCardValue').textContent = item.value;
    $('#heroSlideCount').textContent = `${idx + 1} / ${featured.length}`;
    $('#heroInspectBtn').onclick = () => openProjectModal(item.id);

    const dots = $('#heroDots');
    dots.innerHTML = featured
      .map(
        (p, i) =>
          `<button type="button" class="carousel-dot ${i === idx ? 'active' : ''}" data-slide="${i}" aria-label="Show ${escapeHtml(p.title)}"></button>`
      )
      .join('');

    $$('#heroDots .carousel-dot').forEach((btn) => {
      btn.addEventListener('click', () => {
        state.heroIndex = Number(btn.dataset.slide);
        renderHeroSlide();
      });
    });
  }

  /* ---------------- 4 CORE SERVICES ---------------- */
  function renderServicesGrid() {
    const grid = $('#servicesGrid');
    grid.innerHTML = state.sectors
      .map(
        (s, idx) => `
      <article class="service-card">
        <div class="service-card-media">
          <img src="${escapeHtml(s.image)}" alt="${escapeHtml(s.imageAlt || s.name)}" loading="lazy" />
        </div>
        <div class="service-card-body">
          <div>
            <span class="mono-label">0${idx + 1} &middot; ${escapeHtml(s.stats)}</span>
            <h3>${escapeHtml(s.name)}</h3>
            <p>${escapeHtml(s.description)}</p>
          </div>
          <div style="display:flex; gap:0.5rem; flex-wrap:wrap;">
            <button type="button" class="btn btn-primary btn-sm" data-filter-sector="${escapeHtml(s.id)}">View Projects</button>
            <button type="button" class="btn btn-outline btn-sm" data-inquire-sector="${escapeHtml(s.name)}">Inquire</button>
          </div>
        </div>
      </article>
    `
      )
      .join('');

    $$('[data-filter-sector]').forEach((btn) => {
      btn.addEventListener('click', () => {
        state.projectSector = btn.dataset.filterSector;
        syncProjectSectorButtons();
        loadProjects();
        document.getElementById('projects').scrollIntoView({ behavior: 'smooth' });
      });
    });

    $$('[data-inquire-sector]').forEach((btn) => {
      btn.addEventListener('click', () => openRfpModal(btn.dataset.inquireSector));
    });
  }

  /* ---------------- PROJECTS ---------------- */
  function syncProjectSectorButtons() {
    $$('#projectSectorFilters .filter-tab').forEach((btn) => {
      btn.classList.toggle('active', btn.dataset.sector === state.projectSector);
    });
  }

  function renderProjectSectorFilterPills() {
    const wrap = $('#projectSectorFilters');
    const btns = [
      { id: 'all', label: 'All' },
      ...state.sectors.map((s) => ({ id: s.id, label: s.shortName }))
    ];
    wrap.innerHTML = btns
      .map(
        (b) =>
          `<button type="button" class="filter-tab ${b.id === state.projectSector ? 'active' : ''}" data-sector="${escapeHtml(b.id)}">${escapeHtml(b.label)}</button>`
      )
      .join('');

    $$('#projectSectorFilters .filter-tab').forEach((btn) => {
      btn.addEventListener('click', () => {
        state.projectSector = btn.dataset.sector;
        syncProjectSectorButtons();
        loadProjects();
      });
    });
  }

  async function loadProjects() {
    const params = new URLSearchParams({
      sector: state.projectSector,
      status: state.projectStatus,
      q: state.projectQuery
    });
    const data = await apiJson(`/api/projects?${params.toString()}`);
    state.projects = data.projects;
    renderProjectsGrid();
  }

  function renderProjectsGrid() {
    const grid = $('#projectsGrid');
    if (!state.projects.length) {
      grid.innerHTML = `
        <div style="grid-column:1/-1; text-align:center; padding:2.5rem; background:var(--bg-surface); border-radius:var(--radius-md); border:1px dashed var(--rule);">
          <h3 style="margin:0 0 0.4rem; font-family:var(--font-serif);">No matching projects found</h3>
          <p style="margin:0 0 1rem; color:var(--ink-secondary);">Try clearing the search term or switching back to All.</p>
          <button type="button" class="btn btn-primary btn-sm" id="resetProjectFiltersBtn">Reset Filters</button>
        </div>
      `;
      $('#resetProjectFiltersBtn').onclick = () => {
        state.projectSector = 'all';
        state.projectStatus = 'all';
        state.projectQuery = '';
        $('#projectSearchInput').value = '';
        syncProjectSectorButtons();
        $$('[data-status]').forEach((b) => b.classList.toggle('active', b.dataset.status === 'all'));
        loadProjects();
      };
      return;
    }

    grid.innerHTML = state.projects
      .map(
        (p) => `
      <article class="project-card">
        <div class="project-thumb">
          <img src="${escapeHtml(p.image)}" alt="${escapeHtml(p.imageAlt || p.title)}" loading="lazy" />
          <span class="status-chip ${p.status.toLowerCase() === 'completed' ? 'completed' : ''}">${escapeHtml(p.status)} &middot; ${escapeHtml(p.year)}</span>
        </div>
        <div class="project-body">
          <span class="project-sector-label">${escapeHtml(p.sectorName)}</span>
          <h3>${escapeHtml(p.title)}</h3>
          <div class="project-meta-row">
            <span>${escapeHtml(p.location)}</span>
            <strong>${escapeHtml(p.value)}</strong>
          </div>
          <p class="project-summary">${escapeHtml(p.summary)}</p>
          <div class="project-card-actions">
            <button type="button" class="btn btn-primary btn-sm" data-inspect-project="${escapeHtml(p.id)}" style="flex:1;">Case Study &rarr;</button>
            <a class="btn btn-outline btn-sm" href="/api/projects/${encodeURIComponent(p.id)}/brief" download>Brief</a>
          </div>
        </div>
      </article>
    `
      )
      .join('');

    $$('[data-inspect-project]').forEach((btn) => {
      btn.addEventListener('click', () => openProjectModal(btn.dataset.inspectProject));
    });
  }

  async function openProjectModal(projectId) {
    try {
      const { project: p } = await apiJson(`/api/projects/${encodeURIComponent(projectId)}`);
      openModal(
        `${p.sectorName} · ${p.status} (${p.year})`,
        p.title,
        `
        <div style="border-radius:var(--radius-sm); overflow:hidden; aspect-ratio:16/9; margin-bottom:1.1rem; border:1px solid var(--rule);">
          <img src="${escapeHtml(p.image)}" alt="${escapeHtml(p.imageAlt || p.title)}" style="width:100%; height:100%; object-fit:cover;" />
        </div>
        <div style="display:grid; grid-template-columns:repeat(auto-fit,minmax(160px,1fr)); gap:0.75rem; background:var(--bg-paper); border:1px solid var(--rule); padding:0.9rem; border-radius:var(--radius-sm); margin-bottom:1rem;">
          <div><small style="color:var(--ink-muted); font-family:var(--font-mono); text-transform:uppercase; font-size:0.72rem;">Location</small><div style="font-weight:600;">${escapeHtml(p.location)}</div></div>
          <div><small style="color:var(--ink-muted); font-family:var(--font-mono); text-transform:uppercase; font-size:0.72rem;">Contract Value</small><div class="mono-val" style="font-weight:600;">${escapeHtml(p.value)}</div></div>
          <div><small style="color:var(--ink-muted); font-family:var(--font-mono); text-transform:uppercase; font-size:0.72rem;">Client</small><div style="font-weight:600;">${escapeHtml(p.client)}</div></div>
        </div>
        <p style="margin:0 0 1rem; color:var(--ink-secondary);">${escapeHtml(p.summary)}</p>
        <div style="font-weight:600; color:var(--ink-primary); margin-bottom:0.4rem;">Key Scope</div>
        <ul class="check-list" style="margin-bottom:1.25rem;">
          ${p.scope.map((item) => `<li><span class="check-dot">&mdash;</span><span>${escapeHtml(item)}</span></li>`).join('')}
        </ul>
        <div style="font-weight:600; color:var(--ink-primary); margin-bottom:0.6rem;">Site Progress</div>
        <div style="display:grid; gap:0.75rem; margin-bottom:1.4rem;">
          ${p.milestones
            .map(
              (m) => `
            <div>
              <div style="display:flex; justify-content:space-between; font-size:0.86rem; font-weight:500;">
                <span>${escapeHtml(m.phase)}</span>
                <span class="mono-val">${escapeHtml(m.progress)}%</span>
              </div>
              <div class="progress-track"><div class="progress-fill" style="width:${Number(m.progress)}%;"></div></div>
            </div>
          `
            )
            .join('')}
        </div>
        <div style="display:flex; gap:0.75rem; flex-wrap:wrap;">
          <a class="btn btn-primary" href="/api/projects/${encodeURIComponent(p.id)}/brief" download>Download Fact Sheet (.txt)</a>
          <button type="button" class="btn btn-outline" id="modalRfpForProjectBtn">Inquire About Similar Work</button>
        </div>
      `
      );
      $('#modalRfpForProjectBtn').onclick = () => {
        closeModal();
        openRfpModal(p.sectorName, `Inquiry related to ${p.title} (${p.location}).`);
      };
    } catch (err) {
      showToast(err.message, true);
    }
  }

  /* ---------------- CAREERS ---------------- */
  async function loadJobs() {
    const data = await apiJson('/api/jobs');
    state.jobs = data.jobs;
    const grid = $('#jobsGrid');
    grid.innerHTML = state.jobs
      .map(
        (job) => `
      <article class="job-card">
        <div class="job-meta-tags">
          <span class="meta-tag">${escapeHtml(job.department)}</span>
          <span class="meta-tag">${escapeHtml(job.location)}</span>
          <span class="meta-tag">${escapeHtml(job.experience)}</span>
        </div>
        <h3>${escapeHtml(job.title)}</h3>
        <p style="margin:0; font-size:0.89rem; color:var(--ink-secondary); flex:1;">${escapeHtml(job.summary)}</p>
        <div class="job-card-foot">
          <small class="mono-label">${escapeHtml(job.id)}</small>
          <button type="button" class="btn btn-primary btn-sm" data-apply-job="${escapeHtml(job.id)}">Apply Now</button>
        </div>
      </article>
    `
      )
      .join('');

    $$('[data-apply-job]').forEach((btn) => {
      btn.addEventListener('click', () => openJobApplyModal(btn.dataset.applyJob));
    });
  }

  function openJobApplyModal(jobId) {
    const job = state.jobs.find((j) => j.id === jobId);
    if (!job) return;
    openModal(
      `${job.department} · ${job.location}`,
      `Apply: ${job.title}`,
      `
      <form id="jobApplyForm">
        <div class="form-grid">
          <div class="field">
            <label for="appName">Full Name *</label>
            <input id="appName" type="text" required placeholder="Your full name" />
          </div>
          <div class="field">
            <label for="appEmail">Email Address *</label>
            <input id="appEmail" type="email" required placeholder="name@domain.in" />
          </div>
        </div>
        <div class="form-grid">
          <div class="field">
            <label for="appPhone">Phone Number *</label>
            <input id="appPhone" type="tel" required placeholder="+91 98XXXXXXXX" />
          </div>
          <div class="field">
            <label for="appExp">Total Experience</label>
            <input id="appExp" type="text" placeholder="e.g., 4 years" value="${escapeHtml(job.experience)}" />
          </div>
        </div>
        <div class="field">
          <label for="appPortfolio">LinkedIn / Resume URL</label>
          <input id="appPortfolio" type="url" placeholder="https://linkedin.com/in/..." />
        </div>
        <div class="field">
          <label for="appNote">Short Note</label>
          <textarea id="appNote" rows="3" placeholder="Briefly share relevant site experience and notice period..."></textarea>
        </div>
        <button type="submit" class="btn btn-primary" style="width:100%;">Submit Application</button>
      </form>
    `
    );

    $('#jobApplyForm').onsubmit = async (e) => {
      e.preventDefault();
      try {
        const result = await apiJson('/api/applications', {
          method: 'POST',
          body: JSON.stringify({
            jobId: job.id,
            fullName: $('#appName').value,
            email: $('#appEmail').value,
            phone: $('#appPhone').value,
            experienceYears: $('#appExp').value,
            portfolioUrl: $('#appPortfolio').value,
            coverNote: $('#appNote').value
          })
        });
        closeModal();
        showToast(`${result.message} ID: ${result.application.id}`);
        refreshSubmissionCount();
      } catch (err) {
        showToast(err.message, true);
      }
    };
  }

  /* ---------------- OFFICES ---------------- */
  function renderOffices() {
    const tabs = $('#officeTabs');
    tabs.innerHTML = state.offices
      .map(
        (o) =>
          `<button type="button" class="tab-link ${o.id === state.selectedOfficeId ? 'active' : ''}" data-office="${escapeHtml(o.id)}">${escapeHtml(o.city.split('—')[0].trim())}</button>`
      )
      .join('');

    $$('#officeTabs .tab-link').forEach((btn) => {
      btn.addEventListener('click', () => {
        state.selectedOfficeId = btn.dataset.office;
        renderOffices();
      });
    });

    const active = state.offices.find((o) => o.id === state.selectedOfficeId) || state.offices[0];
    if (!active) return;

    $('#officeDetailCard').innerHTML = `
      <span class="eyebrow">${escapeHtml(active.region)}</span>
      <h4>${escapeHtml(active.city)}</h4>
      <p style="margin:0 0 0.85rem; color:var(--ink-secondary); font-size:0.92rem;">${escapeHtml(active.address)}</p>
      <div style="font-size:0.89rem; margin-bottom:0.3rem;"><strong>Phone:</strong> <span class="mono-val">${escapeHtml(active.phone)}</span></div>
      <div style="font-size:0.89rem; margin-bottom:0.7rem;"><strong>Email:</strong> <span class="mono-val">${escapeHtml(active.email)}</span></div>
      <div style="font-size:0.84rem; color:var(--ink-muted); margin-bottom:1.1rem;"><strong>Focus:</strong> ${escapeHtml(active.focus)}</div>
      <button type="button" class="btn btn-outline btn-sm" id="copyOfficeBtn">Copy Contact</button>
    `;

    $('#copyOfficeBtn').onclick = async () => {
      const text = `${active.city}\n${active.address}\n${active.phone} | ${active.email}`;
      try {
        await navigator.clipboard.writeText(text);
        showToast('Office contact copied.');
      } catch {
        showToast(`${active.email} · ${active.phone}`);
      }
    };
  }

  /* ---------------- MODALS: RFP, SEARCH, SUBMISSIONS ---------------- */
  function openRfpModal(defaultSector = '', defaultMessage = '') {
    const sectorOptions = state.sectors
      .map((s) => `<option value="${escapeHtml(s.name)}" ${s.name === defaultSector ? 'selected' : ''}>${escapeHtml(s.name)}</option>`)
      .join('');

    openModal(
      'Project Inquiry',
      'Request a Quote or Tender Discussion',
      `
      <form id="modalRfpForm">
        <div class="form-grid">
          <div class="field">
            <label for="mRfpName">Full Name *</label>
            <input id="mRfpName" type="text" required placeholder="Your full name" />
          </div>
          <div class="field">
            <label for="mRfpEmail">Work Email *</label>
            <input id="mRfpEmail" type="email" required placeholder="name@company.in" />
          </div>
        </div>
        <div class="form-grid">
          <div class="field">
            <label for="mRfpOrg">Company / Agency</label>
            <input id="mRfpOrg" type="text" placeholder="Organization name" />
          </div>
          <div class="field">
            <label for="mRfpSector">Service Area</label>
            <select id="mRfpSector">${sectorOptions}</select>
          </div>
        </div>
        <div class="field">
          <label for="mRfpMsg">Scope &amp; Location *</label>
          <textarea id="mRfpMsg" rows="4" required placeholder="Outline site location, broad scope, and timeline...">${escapeHtml(defaultMessage)}</textarea>
        </div>
        <button type="submit" class="btn btn-primary" style="width:100%;">Submit Inquiry</button>
      </form>
    `
    );

    $('#modalRfpForm').onsubmit = async (e) => {
      e.preventDefault();
      try {
        const res = await apiJson('/api/inquiries', {
          method: 'POST',
          body: JSON.stringify({
            name: $('#mRfpName').value,
            email: $('#mRfpEmail').value,
            organization: $('#mRfpOrg').value,
            sector: $('#mRfpSector').value,
            inquiryType: 'RFP / Tender',
            message: $('#mRfpMsg').value
          })
        });
        closeModal();
        showToast(`Inquiry logged. Reference ID: ${res.inquiry.id}`);
        refreshSubmissionCount();
      } catch (err) {
        showToast(err.message, true);
      }
    };
  }

  function openSearchModal() {
    openModal(
      'Search',
      'Search Projects, Services & Roles',
      `
      <div class="field">
        <input id="globalSearchInput" type="search" placeholder="Type e.g. Pune, Solar, Viaduct, Water, Planning..." autofocus />
      </div>
      <div id="globalSearchResults" style="display:grid; gap:0.85rem; margin-top:1rem;">
        <p style="color:var(--ink-muted); margin:0;">Type a keyword to search across projects, service areas, and open roles.</p>
      </div>
    `
    );

    const input = $('#globalSearchInput');
    setTimeout(() => input.focus(), 50);

    input.addEventListener('input', async () => {
      const q = input.value.trim();
      const box = $('#globalSearchResults');
      if (!q) {
        box.innerHTML = `<p style="color:var(--ink-muted); margin:0;">Type a keyword to search...</p>`;
        return;
      }
      const res = await apiJson(`/api/search?q=${encodeURIComponent(q)}`);
      const blocks = [];

      if (res.projects.length) {
        blocks.push(
          `<div><strong>Projects (${res.projects.length})</strong><div class="portal-list">${res.projects
            .map(
              (p) =>
                `<div class="portal-item" style="display:flex; justify-content:space-between; align-items:center; gap:0.5rem;">
                  <div><strong>${escapeHtml(p.title)}</strong><div style="font-size:0.82rem; color:var(--ink-muted);">${escapeHtml(p.location)} · ${escapeHtml(p.sectorName)}</div></div>
                  <button type="button" class="btn btn-primary btn-sm" data-jump-project="${escapeHtml(p.id)}">Open</button>
                </div>`
            )
            .join('')}</div></div>`
        );
      }
      if (res.sectors.length) {
        blocks.push(
          `<div><strong>Services (${res.sectors.length})</strong><div class="portal-list">${res.sectors
            .map(
              (s) =>
                `<div class="portal-item" style="display:flex; justify-content:space-between; align-items:center; gap:0.5rem;">
                  <div><strong>${escapeHtml(s.name)}</strong><div style="font-size:0.82rem; color:var(--ink-muted);">${escapeHtml(s.stats)}</div></div>
                  <button type="button" class="btn btn-outline btn-sm" data-jump-sector="${escapeHtml(s.id)}">View</button>
                </div>`
            )
            .join('')}</div></div>`
        );
      }
      if (res.jobs.length) {
        blocks.push(
          `<div><strong>Open Roles (${res.jobs.length})</strong><div class="portal-list">${res.jobs
            .map(
              (j) =>
                `<div class="portal-item" style="display:flex; justify-content:space-between; align-items:center; gap:0.5rem;">
                  <div><strong>${escapeHtml(j.title)}</strong><div style="font-size:0.82rem; color:var(--ink-muted);">${escapeHtml(j.location)}</div></div>
                  <button type="button" class="btn btn-outline btn-sm" data-jump-job="${escapeHtml(j.id)}">Apply</button>
                </div>`
            )
            .join('')}</div></div>`
        );
      }

      box.innerHTML = blocks.length ? blocks.join('') : `<p style="color:var(--ink-muted); margin:0;">No matches for "${escapeHtml(q)}".</p>`;

      $$('[data-jump-project]').forEach((b) => {
        b.onclick = () => openProjectModal(b.dataset.jumpProject);
      });
      $$('[data-jump-sector]').forEach((b) => {
        b.onclick = () => {
          closeModal();
          document.getElementById('services').scrollIntoView({ behavior: 'smooth' });
        };
      });
      $$('[data-jump-job]').forEach((b) => {
        b.onclick = () => openJobApplyModal(b.dataset.jumpJob);
      });
    });
  }

  async function openSubmissionsPortal() {
    try {
      const store = await apiJson('/api/submissions');
      const total = store.inquiries.length + store.applications.length;

      const inquiriesHtml = store.inquiries.length
        ? store.inquiries
            .map(
              (inq) => `
          <div class="portal-item">
            <div class="portal-item-head">
              <strong><span class="mono-val">${escapeHtml(inq.id)}</span> · ${escapeHtml(inq.name)} (${escapeHtml(inq.organization)})</strong>
              <select class="search-input" style="min-width:150px; padding:0.25rem 0.5rem;" data-status-update="${escapeHtml(inq.id)}">
                <option value="Received" ${inq.status === 'Received' ? 'selected' : ''}>Received</option>
                <option value="Under Review" ${inq.status === 'Under Review' ? 'selected' : ''}>Under Review</option>
                <option value="Proposal Assigned" ${inq.status === 'Proposal Assigned' ? 'selected' : ''}>Proposal Assigned</option>
              </select>
            </div>
            <div style="font-size:0.84rem; color:var(--ink-secondary);">${escapeHtml(inq.sector)} · ${escapeHtml(inq.inquiryType)} · ${escapeHtml(inq.budget)}</div>
            <div style="font-size:0.84rem; color:var(--ink-muted); margin-top:0.25rem;">${escapeHtml(inq.message)}</div>
          </div>
        `
            )
            .join('')
        : `<p style="color:var(--ink-muted);">No inquiries logged yet.</p>`;

      const appsHtml = store.applications.length
        ? store.applications
            .map(
              (app) => `
          <div class="portal-item">
            <div class="portal-item-head">
              <strong><span class="mono-val">${escapeHtml(app.id)}</span> · ${escapeHtml(app.fullName)}</strong>
              <span class="meta-tag">${escapeHtml(app.status)}</span>
            </div>
            <div style="font-size:0.84rem; color:var(--ink-secondary);">${escapeHtml(app.jobTitle)} (${escapeHtml(app.experienceYears)})</div>
            <div style="font-size:0.82rem; color:var(--ink-muted);">${escapeHtml(app.email)} · ${escapeHtml(app.phone)}</div>
          </div>
        `
            )
            .join('')
        : `<p style="color:var(--ink-muted);">No job applications submitted yet.</p>`;

      openModal(
        'Submissions Desk',
        `Logged Inquiries & Applications (${total})`,
        `
        <div style="display:grid; gap:1.25rem;">
          <div>
            <h4 style="margin:0 0 0.4rem;">Project Inquiries (${store.inquiries.length})</h4>
            <div class="portal-list">${inquiriesHtml}</div>
          </div>
          <div>
            <h4 style="margin:0 0 0.4rem;">Job Applications (${store.applications.length})</h4>
            <div class="portal-list">${appsHtml}</div>
          </div>
        </div>
      `
      );

      $$('[data-status-update]').forEach((sel) => {
        sel.addEventListener('change', async () => {
          try {
            await apiJson(`/api/inquiries/${encodeURIComponent(sel.dataset.statusUpdate)}`, {
              method: 'PATCH',
              body: JSON.stringify({ status: sel.value })
            });
            showToast(`Updated ${sel.dataset.statusUpdate} to "${sel.value}".`);
          } catch (err) {
            showToast(err.message, true);
          }
        });
      });
    } catch (err) {
      showToast(err.message, true);
    }
  }

  async function refreshSubmissionCount() {
    try {
      const health = await apiJson('/api/health');
      const total = health.counts.inquiries + health.counts.applications;
      $('#submissionsBadge').textContent = String(total);
    } catch {
      // ignore transient errors
    }
  }

  /* ---------------- BOOTSTRAP ---------------- */
  async function init() {
    try {
      const [overview, projData] = await Promise.all([apiJson('/api/overview'), apiJson('/api/projects')]);
      state.sectors = overview.sectors;
      state.offices = overview.offices;
      state.allProjects = projData.projects;
      state.projects = projData.projects;
      state.selectedOfficeId = state.offices[0]?.id || null;

      $('#kpiGrid').innerHTML = overview.kpis
        .map(
          (k) => `<div class="kpi-item"><div class="kpi-value">${escapeHtml(k.value)}${escapeHtml(k.suffix)}</div><div class="kpi-label">${escapeHtml(k.label)}</div></div>`
        )
        .join('');

      $('#cSector').innerHTML = state.sectors
        .map((s) => `<option value="${escapeHtml(s.name)}">${escapeHtml(s.name)}</option>`)
        .join('');

      renderHeroSlide();
      renderServicesGrid();
      renderProjectSectorFilterPills();
      renderProjectsGrid();
      renderOffices();
      await Promise.all([loadJobs(), refreshSubmissionCount()]);
    } catch (err) {
      showToast(`Could not load site data: ${err.message}`, true);
    }
  }

  /* ---------------- EVENTS ---------------- */
  window.addEventListener('scroll', () => {
    $('#siteHeader').classList.toggle('scrolled', window.scrollY > 18);
  });

  $('#mobileMenuBtn').onclick = () => {
    $('#navLinks').classList.toggle('open');
  };

  $$('#navLinks a').forEach((link) => {
    link.addEventListener('click', () => {
      $('#navLinks').classList.remove('open');
    });
  });

  $('#heroPrevBtn').onclick = () => {
    const count = Math.min(4, state.allProjects.length || 1);
    state.heroIndex = (state.heroIndex - 1 + count) % count;
    renderHeroSlide();
  };

  $('#heroNextBtn').onclick = () => {
    const count = Math.min(4, state.allProjects.length || 1);
    state.heroIndex = (state.heroIndex + 1) % count;
    renderHeroSlide();
  };

  $$('[data-status]').forEach((btn) => {
    btn.addEventListener('click', () => {
      state.projectStatus = btn.dataset.status;
      $$('[data-status]').forEach((b) => b.classList.toggle('active', b === btn));
      loadProjects();
    });
  });

  $('#projectSearchInput').addEventListener('input', (e) => {
    state.projectQuery = e.target.value;
    loadProjects();
  });

  $('#contactForm').addEventListener('submit', async (e) => {
    e.preventDefault();
    try {
      const payload = {
        name: $('#cName').value,
        email: $('#cEmail').value,
        organization: $('#cOrg').value,
        sector: $('#cSector').value,
        inquiryType: $('#cType').value,
        budget: $('#cBudget').value,
        message: $('#cMessage').value
      };
      const res = await apiJson('/api/inquiries', {
        method: 'POST',
        body: JSON.stringify(payload)
      });
      e.target.reset();
      showToast(`${res.message} Ticket: ${res.inquiry.id}`);
      refreshSubmissionCount();
    } catch (err) {
      showToast(err.message, true);
    }
  });

  $('#headerRfpBtn').onclick = () => openRfpModal();
  $('#mobileRfpBtn').onclick = () => {
    $('#navLinks').classList.remove('open');
    openRfpModal();
  };
  $('#heroRfpBtn').onclick = () => openRfpModal();
  $('#headerSearchBtn').onclick = openSearchModal;
  $('#footerSearchBtn').onclick = openSearchModal;
  $('#openPortalBtn').onclick = openSubmissionsPortal;
  $('#footerPortalBtn').onclick = openSubmissionsPortal;
  $('#modalCloseBtn').onclick = closeModal;

  $('#appModal').addEventListener('click', (e) => {
    if (e.target === $('#appModal')) closeModal();
  });

  window.addEventListener('keydown', (e) => {
    if ((e.ctrlKey || e.metaKey) && e.key.toLowerCase() === 'k') {
      e.preventDefault();
      openSearchModal();
    }
    if (e.key === 'Escape') closeModal();
  });

  init();
})();
