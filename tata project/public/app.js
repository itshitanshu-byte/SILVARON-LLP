(() => {
  const state = {
    sectors: [],
    services: [],
    offices: [],
    projects: [],
    allProjects: [],
    jobs: [],
    news: [],
    heroIndex: 0,
    heroPaused: false,
    heroTimer: null,
    selectedSectorId: null,
    projectSector: 'all',
    projectStatus: 'all',
    projectQuery: '',
    selectedServiceId: null,
    jobDept: 'all',
    jobQuery: '',
    newsCategory: 'all',
    selectedOfficeId: null
  };

  const ABOUT_CONTENT = {
    purpose: {
      title: 'Engineering National Foundations with Speed & Integrity',
      body: 'Built on over four decades of heavy civil and industrial execution, SILVARON LLP combines multidisciplinary engineering with disciplined field delivery for mission-critical national infrastructure.',
      points: [
        'Single-point EPC accountability from feasibility through commissioning',
        'Over 82% repeat mandates across strategic public & industrial clients',
        'Dedicated Centers of Excellence for Bridges, Cleanrooms, Tunnels & HVDC'
      ]
    },
    safety: {
      title: 'Zero-Harm Culture & Live Site Governance',
      body: 'Every project site operates under non-negotiable life-saving protocols, continuous sensor telemetry, and proactive behavioural safety coaching across 420M+ safe man-hours.',
      points: [
        'Automated perimeter telemetry monitoring PPE & crane exclusion zones 24/7',
        'Daily digital permit-to-work & confined-space atmospheric checks',
        'ISO 45001 & ISO 14001 certified operations across all domestic and global hubs'
      ]
    },
    digital: {
      title: '5D BIM, Drone Photogrammetry & Digital Twins',
      body: 'We verify every complex asset digitally before mobilizing on site—eliminating costly rework and integrating real-time Primavera scheduling with cost and carbon tracking.',
      points: [
        'Clash-free federated 3D/4D/5D BIM workflows with cloud CDE',
        'Drone LiDAR earthwork & linear corridor progress surveying',
        'Embedded concrete maturity sensors & predictive commissioning logs'
      ]
    },
    footprint: {
      title: 'Pan-India Core with Strategic Global Reach',
      body: 'Headquartered in Mumbai with central engineering hubs in Hyderabad, Noida, and Chennai, alongside active regional operations in MENA, South Asia, and Africa.',
      points: [
        '4 Central Engineering & Procurement Hubs + 95+ active project sites',
        '6,500+ vetted global and MSME manufacturing & fabrication partners',
        'Specialized marine & modular fabrication yards serving export corridors'
      ]
    }
  };

  const TIMELINE_DATA = {
    1979: {
      title: 'Foundation of Industrial EPC Excellence',
      text: 'Established with a mandate to deliver heavy industrial plants, thermal power balance-of-plant, and precision process erection across emerging industrial belts.'
    },
    2004: {
      title: 'Expansion into Transmission, Water & Urban Transit',
      text: 'Scaled into cross-country extra-high-voltage transmission lines, municipal water grids, and early urban elevated mass-transit viaduct packages.'
    },
    2018: {
      title: 'Mega-Project Era: Civic Landmarks, Metros & Sea Bridges',
      text: 'Adopted federated 5D BIM execution for underground TBM metro networks, orthotropic marine bridges, and landmark national civic complexes.'
    },
    2026: {
      title: 'Semiconductor Fabs, Green Hydrogen & Net-Zero 2040',
      text: 'Delivering ISO-class wafer fab cleanrooms, ±800 kV renewable HVDC evacuation links, and green ammonia export complexes on the path to Net-Zero 2040.'
    }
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

  /* ---------------- HERO CAROUSEL ---------------- */
  function renderHeroSlide() {
    const featured = state.allProjects.slice(0, 4);
    if (!featured.length) return;
    const item = featured[state.heroIndex % featured.length];

    $('#heroCardBadge').textContent = `${item.sectorName} · ${item.status}`;
    $('#heroCardArt').innerHTML = `<img src="${escapeHtml(item.image)}" alt="${escapeHtml(item.imageAlt || item.title)}" />`;
    $('#heroCardTitle').textContent = item.title;
    $('#heroCardMeta').textContent = `${item.location} · ${item.impactMetric}`;
    $('#heroCardValue').textContent = item.value;
    $('#heroInspectBtn').onclick = () => openProjectModal(item.id);

    const dots = $('#heroDots');
    dots.innerHTML = featured
      .map(
        (p, idx) =>
          `<button type="button" class="carousel-dot ${idx === state.heroIndex ? 'active' : ''}" data-slide="${idx}" aria-label="Show ${escapeHtml(p.title)}"></button>`
      )
      .join('');

    $$('#heroDots .carousel-dot').forEach((btn) => {
      btn.addEventListener('click', () => {
        state.heroIndex = Number(btn.dataset.slide);
        renderHeroSlide();
      });
    });
  }

  function startHeroAutoplay() {
    clearInterval(state.heroTimer);
    state.heroTimer = setInterval(() => {
      if (state.heroPaused || !state.allProjects.length) return;
      const count = Math.min(4, state.allProjects.length);
      state.heroIndex = (state.heroIndex + 1) % count;
      renderHeroSlide();
    }, 5200);
  }

  /* ---------------- ABOUT & TIMELINE ---------------- */
  function renderAboutTab(key) {
    const data = ABOUT_CONTENT[key] || ABOUT_CONTENT.purpose;
    $('#aboutPanel').innerHTML = `
      <h3>${escapeHtml(data.title)}</h3>
      <p style="margin:0; color:var(--ink-secondary);">${escapeHtml(data.body)}</p>
      <ul class="check-list">
        ${data.points.map((pt) => `<li><span class="check-dot">&mdash;</span><span>${escapeHtml(pt)}</span></li>`).join('')}
      </ul>
    `;
  }

  function renderTimelineYear(year) {
    const data = TIMELINE_DATA[year] || TIMELINE_DATA[1979];
    $('#heritageDetail').innerHTML = `
      <div class="mono-label" style="color:var(--copper); font-weight:600; margin-bottom:0.3rem;">Milestone · ${escapeHtml(year)}</div>
      <h4 style="margin:0 0 0.4rem; font-family:var(--font-serif); font-size:1.15rem; font-weight:600;">${escapeHtml(data.title)}</h4>
      <p style="margin:0; color:var(--ink-secondary); font-size:0.9rem;">${escapeHtml(data.text)}</p>
    `;
  }

  /* ---------------- SECTORS ---------------- */
  function renderSectors() {
    const grid = $('#sectorsGrid');
    grid.innerHTML = state.sectors
      .map(
        (s, idx) => `
      <button type="button" class="sector-card ${s.id === state.selectedSectorId ? 'active' : ''}" data-sector-id="${escapeHtml(s.id)}">
        <div class="sector-icon">${window.SilvaronIllustrations.getSectorIcon(s.icon)}</div>
        <div>
          <span class="sector-num">0${idx + 1}</span>
          <h3>${escapeHtml(s.name)}</h3>
          <div class="sector-stat">${escapeHtml(s.stats)}</div>
        </div>
      </button>
    `
      )
      .join('');

    $$('.sector-card').forEach((card) => {
      card.addEventListener('click', () => {
        state.selectedSectorId = card.dataset.sectorId;
        renderSectors();
      });
    });

    const active = state.sectors.find((s) => s.id === state.selectedSectorId) || state.sectors[0];
    if (!active) return;
    $('#sectorSpotlight').innerHTML = `
      <div class="sector-spotlight-media">
        <img src="${escapeHtml(active.image || '/images/hero-bridge.jpg')}" alt="${escapeHtml(active.imageAlt || active.name)}" loading="lazy" />
      </div>
      <div class="sector-spotlight-body">
        <span class="sector-spotlight-badge">${escapeHtml(active.stats)}</span>
        <h3>${escapeHtml(active.name)}</h3>
        <p style="color:var(--ink-secondary); margin:0 0 1rem; font-size:0.93rem;">${escapeHtml(active.description)}</p>
        <ul class="check-list">
          ${active.highlights.map((h) => `<li><span class="check-dot">&mdash;</span><span>${escapeHtml(h)}</span></li>`).join('')}
        </ul>
        <div style="display:flex; gap:0.6rem; flex-wrap:wrap; margin-top:1.35rem;">
          <button type="button" class="btn btn-primary btn-sm" id="sectorViewProjectsBtn">View Sector Projects</button>
          <button type="button" class="btn btn-outline btn-sm" id="sectorInquiryBtn">Request Sector Bid</button>
        </div>
      </div>
    `;

    $('#sectorViewProjectsBtn').onclick = () => {
      state.projectSector = active.id;
      syncProjectSectorButtons();
      loadProjects();
      document.getElementById('projects').scrollIntoView({ behavior: 'smooth' });
    };

    $('#sectorInquiryBtn').onclick = () => openRfpModal(active.name);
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
      { id: 'all', label: 'All Sectors' },
      ...state.sectors.slice(0, 7).map((s) => ({ id: s.id, label: s.shortName }))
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
          <p style="margin:0 0 1rem; color:var(--ink-secondary);">Try clearing the search term or switching back to All Sectors.</p>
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
        <div style="font-weight:600; color:var(--ink-primary); margin-bottom:0.4rem;">Key Engineering Scope</div>
        <ul class="check-list" style="margin-bottom:1.25rem;">
          ${p.scope.map((item) => `<li><span class="check-dot">&mdash;</span><span>${escapeHtml(item)}</span></li>`).join('')}
        </ul>
        <div style="font-weight:600; color:var(--ink-primary); margin-bottom:0.6rem;">Execution Milestone Progress</div>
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
          <a class="btn btn-primary" href="/api/projects/${encodeURIComponent(p.id)}/brief" download>Download Project Fact Sheet (.txt)</a>
          <button type="button" class="btn btn-outline" id="modalRfpForProjectBtn">Inquire About Similar Scope</button>
        </div>
      `
      );
      $('#modalRfpForProjectBtn').onclick = () => {
        closeModal();
        openRfpModal(p.sectorName, `Scope inquiry related to ${p.title} (${p.location}).`);
      };
    } catch (err) {
      showToast(err.message, true);
    }
  }

  /* ---------------- SERVICES STEPPER ---------------- */
  function renderServices() {
    const stepsWrap = $('#serviceSteps');
    stepsWrap.innerHTML = state.services
      .map(
        (svc) => `
      <button type="button" class="service-step-btn ${svc.id === state.selectedServiceId ? 'active' : ''}" data-svc-id="${escapeHtml(svc.id)}">
        <span class="step-num">${escapeHtml(svc.step)}</span>
        <div>
          <div style="font-weight:600;">${escapeHtml(svc.title)}</div>
          <div style="font-size:0.82rem; opacity:0.78;">${escapeHtml(svc.subtitle)}</div>
        </div>
      </button>
    `
      )
      .join('');

    $$('.service-step-btn').forEach((btn) => {
      btn.addEventListener('click', () => {
        state.selectedServiceId = btn.dataset.svcId;
        renderServices();
      });
    });

    const active = state.services.find((s) => s.id === state.selectedServiceId) || state.services[0];
    if (!active) return;

    $('#serviceDetailCard').innerHTML = `
      <div>
        <span class="eyebrow" style="color:#e8b08a;">Phase ${escapeHtml(active.step)}</span>
        <h3>${escapeHtml(active.title)}</h3>
        <p style="color:#d3dde8; margin:0 0 0.85rem; font-size:0.94rem;">${escapeHtml(active.description)}</p>
        <div class="service-metric-box">
          <strong>${escapeHtml(active.metricValue)}</strong>
          <span style="font-size:0.88rem; color:#d3dde8;">${escapeHtml(active.metricLabel)}</span>
        </div>
        <ul class="check-list">
          ${active.capabilities
            .map((c) => `<li><span class="check-dot">&mdash;</span><span>${escapeHtml(c)}</span></li>`)
            .join('')}
        </ul>
      </div>
      <div style="margin-top:1.5rem; display:flex; gap:0.75rem; flex-wrap:wrap;">
        <button type="button" class="btn btn-copper btn-sm" id="svcRfpBtn">Request Phase ${escapeHtml(active.step)} Deck</button>
        <a href="#contact" class="btn btn-hero-outline btn-sm">Speak With Engineering Desk</a>
      </div>
    `;
    $('#svcRfpBtn').onclick = () => openRfpModal('EPC Lifecycle Advisory', `Requesting technical capability deck for Phase ${active.step}: ${active.title}.`);
  }

  /* ---------------- ESG CALCULATOR ---------------- */
  function updateEsgCalculator() {
    const budget = Number($('#calcBudgetRange').value);
    const mix = Number($('#calcGreenMix').value);
    $('#calcBudgetVal').textContent = `₹${budget.toLocaleString('en-IN')} Cr`;
    $('#calcGreenMixVal').textContent = `${mix}%`;
    const savings = Math.round(budget * (mix / 100) * 30);
    $('#calcSavingsResult').textContent = `${savings.toLocaleString('en-IN')} Tonnes/Yr`;
    return { budget, mix, savings };
  }

  /* ---------------- CAREERS ---------------- */
  async function loadJobs(initFilters = false) {
    const params = new URLSearchParams({ department: state.jobDept, q: state.jobQuery });
    const data = await apiJson(`/api/jobs?${params.toString()}`);
    state.jobs = data.jobs;

    if (initFilters) {
      const deptWrap = $('#jobDeptFilters');
      deptWrap.innerHTML = [
        `<button type="button" class="filter-tab active" data-dept="all">All Departments</button>`,
        ...data.departments.map((d) => `<button type="button" class="filter-tab" data-dept="${escapeHtml(d)}">${escapeHtml(d)}</button>`)
      ].join('');
      $$('#jobDeptFilters .filter-tab').forEach((btn) => {
        btn.addEventListener('click', () => {
          state.jobDept = btn.dataset.dept;
          $$('#jobDeptFilters .filter-tab').forEach((b) => b.classList.toggle('active', b.dataset.dept === state.jobDept));
          loadJobs(false);
        });
      });
    }
    renderJobs();
  }

  function renderJobs() {
    const grid = $('#jobsGrid');
    if (!state.jobs.length) {
      grid.innerHTML = `<div style="grid-column:1/-1; padding:2rem; text-align:center; background:var(--bg-surface); border:1px solid var(--rule); border-radius:var(--radius-md);">No open positions match that filter.</div>`;
      return;
    }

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
        <p style="margin:0; font-size:0.9rem; color:var(--ink-secondary); flex:1;">${escapeHtml(job.summary)}</p>
        <div class="job-card-foot">
          <small class="mono-label" style="color:var(--ink-muted);">Ref: ${escapeHtml(job.id)}</small>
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
            <input id="appExp" type="text" placeholder="e.g., 8 years" value="${escapeHtml(job.experience)}" />
          </div>
        </div>
        <div class="field">
          <label for="appPortfolio">LinkedIn / Portfolio / Resume URL</label>
          <input id="appPortfolio" type="url" placeholder="https://linkedin.com/in/..." />
        </div>
        <div class="field">
          <label for="appNote">Engineering Highlights / Cover Note</label>
          <textarea id="appNote" rows="3" placeholder="Summarize relevant EPC projects, certifications, or notice period..."></textarea>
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
        showToast(`${result.message} Tracking ID: ${result.application.id}`);
        refreshSubmissionCount();
      } catch (err) {
        showToast(err.message, true);
      }
    };
  }

  /* ---------------- MEDIA CENTER ---------------- */
  async function loadNews() {
    const params = new URLSearchParams({ category: state.newsCategory });
    const data = await apiJson(`/api/news?${params.toString()}`);
    state.news = data.articles;
    $('#newsGrid').innerHTML = state.news
      .map(
        (a) => `
      <article class="news-card">
        <div class="news-thumb">
          <img src="${escapeHtml(a.image || '/images/hero-bridge.jpg')}" alt="${escapeHtml(a.title)}" loading="lazy" />
        </div>
        <div class="news-body">
          <div>
            <div style="display:flex; justify-content:space-between; align-items:center; gap:0.5rem; flex-wrap:wrap;">
              <span class="news-cat">${escapeHtml(a.category)}</span>
              <small class="mono-label">${escapeHtml(a.date)} &middot; ${escapeHtml(a.readTime)}</small>
            </div>
            <h3>${escapeHtml(a.title)}</h3>
            <p style="margin:0; color:var(--ink-secondary); font-size:0.89rem;">${escapeHtml(a.excerpt)}</p>
          </div>
          <div>
            <button type="button" class="btn btn-outline btn-sm" data-read-news="${escapeHtml(a.id)}">Read Briefing &rarr;</button>
          </div>
        </div>
      </article>
    `
      )
      .join('');

    $$('[data-read-news]').forEach((btn) => {
      btn.addEventListener('click', () => {
        const article = state.news.find((n) => n.id === btn.dataset.readNews);
        if (!article) return;
        openModal(
          `${article.category} · ${article.date}`,
          article.title,
          `
          <div style="border-radius:var(--radius-sm); overflow:hidden; aspect-ratio:16/9; margin-bottom:1.1rem; border:1px solid var(--rule);">
            <img src="${escapeHtml(article.image || '/images/hero-bridge.jpg')}" alt="${escapeHtml(article.title)}" style="width:100%; height:100%; object-fit:cover;" />
          </div>
          <p style="font-size:1rem; color:var(--ink-secondary); line-height:1.75; margin-top:0;">${escapeHtml(article.body)}</p>
          <div style="margin-top:1.4rem; padding-top:1rem; border-top:1px solid var(--rule); display:flex; justify-content:space-between; align-items:center; flex-wrap:wrap; gap:0.75rem;">
            <span style="font-size:0.84rem; color:var(--ink-muted);">SILVARON LLP Corporate Communications</span>
            <button type="button" class="btn btn-primary btn-sm" id="newsCloseActionBtn">Close</button>
          </div>
        `
        );
        $('#newsCloseActionBtn').onclick = closeModal;
      });
    });
  }

  /* ---------------- REGIONAL OFFICES & CONTACT ---------------- */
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
      <p style="margin:0 0 0.85rem; color:var(--ink-secondary); font-size:0.93rem;">${escapeHtml(active.address)}</p>
      <div style="font-size:0.9rem; margin-bottom:0.35rem;"><strong>Phone:</strong> <span class="mono-val">${escapeHtml(active.phone)}</span></div>
      <div style="font-size:0.9rem; margin-bottom:0.75rem;"><strong>Email:</strong> <span class="mono-val">${escapeHtml(active.email)}</span></div>
      <div style="font-size:0.85rem; color:var(--ink-muted); margin-bottom:1.15rem;"><strong>Mandates:</strong> ${escapeHtml(active.focus)}</div>
      <button type="button" class="btn btn-outline btn-sm" id="copyOfficeBtn">Copy Office Contact</button>
    `;

    $('#copyOfficeBtn').onclick = async () => {
      const text = `${active.city}\n${active.address}\n${active.phone} | ${active.email}`;
      try {
        await navigator.clipboard.writeText(text);
        showToast('Office details copied to clipboard.');
      } catch {
        showToast(`${active.email} · ${active.phone}`);
      }
    };
  }

  /* ---------------- RFP MODAL & SEARCH MODAL & PORTAL ---------------- */
  function openRfpModal(defaultSector = '', defaultMessage = '') {
    const sectorOptions = state.sectors
      .map((s) => `<option value="${escapeHtml(s.name)}" ${s.name === defaultSector ? 'selected' : ''}>${escapeHtml(s.name)}</option>`)
      .join('');

    openModal(
      'EPC Bids & Proposals Desk',
      'Partner With Us / Request Tender Brief',
      `
      <form id="modalRfpForm">
        <div class="form-grid">
          <div class="field">
            <label for="mRfpName">Full Name *</label>
            <input id="mRfpName" type="text" required placeholder="Your full name" />
          </div>
          <div class="field">
            <label for="mRfpEmail">Work Email *</label>
            <input id="mRfpEmail" type="email" required placeholder="name@organization.com" />
          </div>
        </div>
        <div class="form-grid">
          <div class="field">
            <label for="mRfpOrg">Organization</label>
            <input id="mRfpOrg" type="text" placeholder="Company or Public Authority" />
          </div>
          <div class="field">
            <label for="mRfpSector">Sector</label>
            <select id="mRfpSector">${sectorOptions}</select>
          </div>
        </div>
        <div class="field">
          <label for="mRfpMsg">Project Brief / Inquiry Details *</label>
          <textarea id="mRfpMsg" rows="4" required placeholder="Outline scope, location, and bid timeline...">${escapeHtml(defaultMessage)}</textarea>
        </div>
        <button type="submit" class="btn btn-primary" style="width:100%;">Submit Tender Inquiry</button>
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
        showToast(`Tender request logged! Reference ID: ${res.inquiry.id}`);
        refreshSubmissionCount();
      } catch (err) {
        showToast(err.message, true);
      }
    };
  }

  function openSearchModal() {
    openModal(
      'Catalog Search',
      'Search Projects, Sectors, Careers & Press',
      `
      <div class="field">
        <input id="globalSearchInput" type="search" placeholder="Type e.g. Airport, HVDC, Semiconductor, Mumbai, BIM..." autofocus />
      </div>
      <div id="globalSearchResults" style="display:grid; gap:0.85rem; margin-top:1rem;">
        <p style="color:var(--ink-muted); margin:0;">Search across our projects, engineering sectors, career mandates, and newsroom updates.</p>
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
          `<div><strong>Sectors (${res.sectors.length})</strong><div class="portal-list">${res.sectors
            .map(
              (s) =>
                `<div class="portal-item" style="display:flex; justify-content:space-between; align-items:center; gap:0.5rem;">
                  <div><strong>${escapeHtml(s.name)}</strong><div style="font-size:0.82rem; color:var(--ink-muted);">${escapeHtml(s.stats)}</div></div>
                  <button type="button" class="btn btn-outline btn-sm" data-jump-sector="${escapeHtml(s.id)}">Explore</button>
                </div>`
            )
            .join('')}</div></div>`
        );
      }
      if (res.jobs.length) {
        blocks.push(
          `<div><strong>Open Careers (${res.jobs.length})</strong><div class="portal-list">${res.jobs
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
      if (res.articles.length) {
        blocks.push(
          `<div><strong>Media Briefings (${res.articles.length})</strong><div class="portal-list">${res.articles
            .map(
              (a) =>
                `<div class="portal-item"><strong>${escapeHtml(a.title)}</strong><div style="font-size:0.82rem; color:var(--ink-muted);">${escapeHtml(a.date)} · ${escapeHtml(a.category)}</div></div>`
            )
            .join('')}</div></div>`
        );
      }

      box.innerHTML = blocks.length ? blocks.join('') : `<p style="color:var(--ink-muted); margin:0;">No records matched "${escapeHtml(q)}".</p>`;

      $$('[data-jump-project]').forEach((b) => {
        b.onclick = () => openProjectModal(b.dataset.jumpProject);
      });
      $$('[data-jump-sector]').forEach((b) => {
        b.onclick = () => {
          state.selectedSectorId = b.dataset.jumpSector;
          renderSectors();
          closeModal();
          document.getElementById('sectors').scrollIntoView({ behavior: 'smooth' });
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
      const total = store.inquiries.length + store.applications.length + store.newsletter.length;

      const inquiriesHtml = store.inquiries.length
        ? store.inquiries
            .map(
              (inq) => `
          <div class="portal-item">
            <div class="portal-item-head">
              <strong><span class="mono-val">${escapeHtml(inq.id)}</span> · ${escapeHtml(inq.name)} (${escapeHtml(inq.organization)})</strong>
              <select class="search-input" style="min-width:155px; padding:0.25rem 0.5rem;" data-status-update="${escapeHtml(inq.id)}">
                <option value="Received" ${inq.status === 'Received' ? 'selected' : ''}>Received</option>
                <option value="Under Review" ${inq.status === 'Under Review' ? 'selected' : ''}>Under Review</option>
                <option value="Proposal Assigned" ${inq.status === 'Proposal Assigned' ? 'selected' : ''}>Proposal Assigned</option>
              </select>
            </div>
            <div style="font-size:0.85rem; color:var(--ink-secondary);">${escapeHtml(inq.sector)} · ${escapeHtml(inq.inquiryType)} · ${escapeHtml(inq.budget)}</div>
            <div style="font-size:0.84rem; color:var(--ink-muted); margin-top:0.25rem;">${escapeHtml(inq.message)}</div>
          </div>
        `
            )
            .join('')
        : `<p style="color:var(--ink-muted);">No RFP or contact inquiries submitted yet. Submit an inquiry from the Contact section or Partner / RFP button.</p>`;

      const appsHtml = store.applications.length
        ? store.applications
            .map(
              (app) => `
          <div class="portal-item">
            <div class="portal-item-head">
              <strong><span class="mono-val">${escapeHtml(app.id)}</span> · ${escapeHtml(app.fullName)}</strong>
              <span class="meta-tag">${escapeHtml(app.status)}</span>
            </div>
            <div style="font-size:0.85rem; color:var(--ink-secondary);">${escapeHtml(app.jobTitle)} (${escapeHtml(app.experienceYears)})</div>
            <div style="font-size:0.82rem; color:var(--ink-muted);">${escapeHtml(app.email)} · ${escapeHtml(app.phone)}</div>
          </div>
        `
            )
            .join('')
        : `<p style="color:var(--ink-muted);">No job applications submitted yet.</p>`;

      const newsHtml = store.newsletter.length
        ? `<div class="job-meta-tags">${store.newsletter.map((s) => `<span class="meta-tag">${escapeHtml(s.email)}</span>`).join('')}</div>`
        : `<p style="color:var(--ink-muted);">No newsletter subscribers yet.</p>`;

      openModal(
        'Corporate Bids & Talent Desk',
        `Submissions Tracker (${total} Records)`,
        `
        <div style="display:grid; gap:1.25rem;">
          <div>
            <h4 style="margin:0 0 0.4rem;">RFP &amp; Contact Inquiries (${store.inquiries.length})</h4>
            <div class="portal-list">${inquiriesHtml}</div>
          </div>
          <div>
            <h4 style="margin:0 0 0.4rem;">Job Applications (${store.applications.length})</h4>
            <div class="portal-list">${appsHtml}</div>
          </div>
          <div>
            <h4 style="margin:0 0 0.4rem;">Newsletter Subscribers (${store.newsletter.length})</h4>
            ${newsHtml}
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
            showToast(`Updated ${sel.dataset.statusUpdate} status to "${sel.value}".`);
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
      const total = health.counts.inquiries + health.counts.applications + health.counts.subscribers;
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
      state.services = overview.services;
      state.offices = overview.offices;
      state.allProjects = projData.projects;
      state.projects = projData.projects;
      state.selectedSectorId = state.sectors[0]?.id || null;
      state.selectedServiceId = state.services[0]?.id || null;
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
      startHeroAutoplay();
      renderAboutTab('purpose');
      renderTimelineYear('1979');
      renderSectors();
      renderProjectSectorFilterPills();
      renderProjectsGrid();
      renderServices();
      updateEsgCalculator();
      renderOffices();
      await Promise.all([loadJobs(true), loadNews(), refreshSubmissionCount()]);
    } catch (err) {
      showToast(`Failed to load platform data: ${err.message}`, true);
    }
  }

  /* ---------------- EVENT LISTENERS ---------------- */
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

  $('#heroAutoToggle').onclick = () => {
    state.heroPaused = !state.heroPaused;
    $('#heroAutoToggle').textContent = state.heroPaused ? 'Resume' : 'Pause';
  };

  $('#heroCapabilitiesBtn').onclick = () => {
    document.getElementById('services').scrollIntoView({ behavior: 'smooth' });
  };

  $$('#aboutTabs .tab-link').forEach((btn) => {
    btn.addEventListener('click', () => {
      $$('#aboutTabs .tab-link').forEach((b) => b.classList.remove('active'));
      btn.classList.add('active');
      renderAboutTab(btn.dataset.about);
    });
  });

  $$('#timelineYears .year-btn').forEach((btn) => {
    btn.addEventListener('click', () => {
      $$('#timelineYears .year-btn').forEach((b) => b.classList.remove('active'));
      btn.classList.add('active');
      renderTimelineYear(btn.dataset.year);
    });
  });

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

  $('#jobSearchInput').addEventListener('input', (e) => {
    state.jobQuery = e.target.value;
    loadJobs(false);
  });

  $$('#newsFilters .filter-tab').forEach((btn) => {
    btn.addEventListener('click', () => {
      state.newsCategory = btn.dataset.cat;
      $$('#newsFilters .filter-tab').forEach((b) => b.classList.toggle('active', b === btn));
      loadNews();
    });
  });

  $('#calcBudgetRange').addEventListener('input', updateEsgCalculator);
  $('#calcGreenMix').addEventListener('input', updateEsgCalculator);

  $('#applyEsgToRfpBtn').onclick = () => {
    const { budget, mix, savings } = updateEsgCalculator();
    $('#cBudget').value = budget >= 2500 ? '₹2,500 Cr+ Mega Program' : '₹500 – 2,500 Cr';
    $('#cMessage').value = `Requesting a Green-EPC proposal for an estimated ₹${budget.toLocaleString('en-IN')} Cr project targeting ${mix}% green concrete & solar site share (estimated ${savings.toLocaleString('en-IN')} tonnes/yr CO2e abatement).`;
    document.getElementById('contact').scrollIntoView({ behavior: 'smooth' });
    showToast('ESG targets pre-filled into the Contact / RFP form below.');
  };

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

  $('#newsletterForm').addEventListener('submit', async (e) => {
    e.preventDefault();
    try {
      const res = await apiJson('/api/newsletter', {
        method: 'POST',
        body: JSON.stringify({ email: $('#newsletterEmail').value })
      });
      $('#newsletterEmail').value = '';
      showToast(res.message);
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
  $('#topSearchBtn').onclick = openSearchModal;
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
