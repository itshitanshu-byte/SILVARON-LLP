const http = require('http');
const fs = require('fs/promises');
const path = require('path');
const crypto = require('crypto');
const catalog = require('./data/catalog');

const PORT = Number(process.env.PORT) || 3000;
const PUBLIC_DIR = path.join(__dirname, 'public');
const SUBMISSIONS_FILE = path.join(__dirname, 'data', 'submissions.json');

const MIME_TYPES = {
  '.html': 'text/html; charset=utf-8',
  '.css': 'text/css; charset=utf-8',
  '.js': 'application/javascript; charset=utf-8',
  '.json': 'application/json; charset=utf-8',
  '.svg': 'image/svg+xml',
  '.png': 'image/png',
  '.jpg': 'image/jpeg',
  '.jpeg': 'image/jpeg',
  '.webp': 'image/webp',
  '.ico': 'image/x-icon',
  '.woff2': 'font/woff2',
  '.txt': 'text/plain; charset=utf-8'
};

const DEFAULT_STORE = {
  inquiries: [],
  applications: [],
  newsletter: []
};

// Simple write queue so concurrent API writes never corrupt submissions.json
let writeQueue = Promise.resolve();

async function ensureStore() {
  try {
    await fs.access(SUBMISSIONS_FILE);
  } catch {
    await fs.mkdir(path.dirname(SUBMISSIONS_FILE), { recursive: true });
    await fs.writeFile(SUBMISSIONS_FILE, JSON.stringify(DEFAULT_STORE, null, 2), 'utf8');
  }
}

async function readStore() {
  await ensureStore();
  try {
    const raw = await fs.readFile(SUBMISSIONS_FILE, 'utf8');
    const parsed = JSON.parse(raw);
    return {
      inquiries: Array.isArray(parsed.inquiries) ? parsed.inquiries : [],
      applications: Array.isArray(parsed.applications) ? parsed.applications : [],
      newsletter: Array.isArray(parsed.newsletter) ? parsed.newsletter : []
    };
  } catch {
    return { ...DEFAULT_STORE };
  }
}

function mutateStore(mutator) {
  const next = writeQueue.then(async () => {
    const store = await readStore();
    const result = await mutator(store);
    await fs.writeFile(SUBMISSIONS_FILE, JSON.stringify(store, null, 2), 'utf8');
    return result;
  });
  writeQueue = next.catch(() => {});
  return next;
}

function sendJson(res, statusCode, payload) {
  const body = JSON.stringify(payload);
  res.writeHead(statusCode, {
    'Content-Type': 'application/json; charset=utf-8',
    'Cache-Control': 'no-store'
  });
  res.end(body);
}

function readBody(req, maxBytes = 1024 * 1024) {
  return new Promise((resolve, reject) => {
    let size = 0;
    const chunks = [];
    req.on('data', (chunk) => {
      size += chunk.length;
      if (size > maxBytes) {
        reject(new Error('Payload too large'));
        req.destroy();
        return;
      }
      chunks.push(chunk);
    });
    req.on('end', () => {
      const raw = Buffer.concat(chunks).toString('utf8');
      if (!raw) return resolve({});
      try {
        resolve(JSON.parse(raw));
      } catch {
        reject(new Error('Invalid JSON payload'));
      }
    });
    req.on('error', reject);
  });
}

function isValidEmail(email) {
  return typeof email === 'string' && /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email.trim());
}

function makeRef(prefix) {
  const suffix = crypto.randomBytes(3).toString('hex').toUpperCase();
  return `${prefix}-${new Date().getFullYear()}-${suffix}`;
}

function matchesQuery(item, q, fields) {
  if (!q) return true;
  const term = q.trim().toLowerCase();
  return fields.some((field) => String(item[field] || '').toLowerCase().includes(term));
}

async function handleApi(req, res, urlObj) {
  const { pathname, searchParams } = urlObj;

  if (req.method === 'GET' && pathname === '/api/health') {
    const store = await readStore();
    return sendJson(res, 200, {
      status: 'ok',
      service: 'SILVARON LLP Enterprise Platform',
      counts: {
        sectors: catalog.sectors.length,
        projects: catalog.projects.length,
        jobs: catalog.jobs.length,
        inquiries: store.inquiries.length,
        applications: store.applications.length,
        subscribers: store.newsletter.length
      }
    });
  }

  if (req.method === 'GET' && pathname === '/api/overview') {
    return sendJson(res, 200, {
      sectors: catalog.sectors,
      services: catalog.services,
      offices: catalog.offices,
      kpis: [
        { label: 'Landmark Projects Delivered', value: 215, suffix: '+' },
        { label: 'Power & Grid Capacity', value: 44, suffix: ' GW+' },
        { label: 'Metro & Transit Corridors', value: 1280, suffix: ' km' },
        { label: 'Safe Man-Hours Index', value: 99.94, suffix: '%' }
      ]
    });
  }

  if (req.method === 'GET' && pathname === '/api/projects') {
    const sector = searchParams.get('sector') || 'all';
    const status = searchParams.get('status') || 'all';
    const q = searchParams.get('q') || '';

    const filtered = catalog.projects.filter((p) => {
      const sectorOk = sector === 'all' || p.sectorId === sector;
      const statusOk = status === 'all' || p.status.toLowerCase() === status.toLowerCase();
      const qOk = matchesQuery(p, q, ['title', 'sectorName', 'location', 'summary', 'client']);
      return sectorOk && statusOk && qOk;
    });
    return sendJson(res, 200, { projects: filtered, total: filtered.length });
  }

  const projectBriefMatch = pathname.match(/^\/api\/projects\/([a-z0-9-]+)\/brief$/);
  if (req.method === 'GET' && projectBriefMatch) {
    const project = catalog.projects.find((p) => p.id === projectBriefMatch[1]);
    if (!project) return sendJson(res, 404, { error: 'Project not found' });
    const lines = [
      `SILVARON LLP — ENGINEERING PROJECT BRIEF`,
      `====================================================`,
      `Project Title : ${project.title}`,
      `Sector        : ${project.sectorName}`,
      `Location      : ${project.location}`,
      `Client        : ${project.client}`,
      `Status        : ${project.status} (${project.year})`,
      `Contract Value: ${project.value}`,
      `Impact Metric : ${project.impactMetric}`,
      ``,
      `EXECUTIVE SUMMARY`,
      `${project.summary}`,
      ``,
      `KEY ENGINEERING SCOPE`,
      ...project.scope.map((item, i) => `  ${i + 1}. ${item}`),
      ``,
      `EXECUTION MILESTONES`,
      ...project.milestones.map((m) => `  - ${m.phase}: ${m.progress}%`),
      ``,
      `Generated via SILVARON LLP Engineering Desk (${new Date().toISOString()})`
    ].join('\n');

    res.writeHead(200, {
      'Content-Type': 'text/plain; charset=utf-8',
      'Content-Disposition': `attachment; filename="${project.id}-engineering-brief.txt"`
    });
    return res.end(lines);
  }

  const projectMatch = pathname.match(/^\/api\/projects\/([a-z0-9-]+)$/);
  if (req.method === 'GET' && projectMatch) {
    const project = catalog.projects.find((p) => p.id === projectMatch[1]);
    if (!project) return sendJson(res, 404, { error: 'Project not found' });
    return sendJson(res, 200, { project });
  }

  if (req.method === 'GET' && pathname === '/api/jobs') {
    const department = searchParams.get('department') || 'all';
    const q = searchParams.get('q') || '';
    const filtered = catalog.jobs.filter((job) => {
      const deptOk = department === 'all' || job.department === department;
      const qOk = matchesQuery(job, q, ['title', 'department', 'location', 'summary']);
      return deptOk && qOk;
    });
    const departments = [...new Set(catalog.jobs.map((j) => j.department))];
    return sendJson(res, 200, { jobs: filtered, departments });
  }

  if (req.method === 'GET' && pathname === '/api/news') {
    const category = searchParams.get('category') || 'all';
    const filtered = catalog.newsArticles.filter(
      (n) => category === 'all' || n.category.toLowerCase() === category.toLowerCase()
    );
    return sendJson(res, 200, { articles: filtered });
  }

  if (req.method === 'GET' && pathname === '/api/search') {
    const q = (searchParams.get('q') || '').trim();
    if (!q) {
      return sendJson(res, 200, { projects: [], sectors: [], jobs: [], articles: [] });
    }
    return sendJson(res, 200, {
      projects: catalog.projects.filter((p) => matchesQuery(p, q, ['title', 'sectorName', 'location', 'summary'])),
      sectors: catalog.sectors.filter((s) => matchesQuery(s, q, ['name', 'tagline', 'description'])),
      jobs: catalog.jobs.filter((j) => matchesQuery(j, q, ['title', 'department', 'location', 'summary'])),
      articles: catalog.newsArticles.filter((a) => matchesQuery(a, q, ['title', 'category', 'excerpt', 'body']))
    });
  }

  if (req.method === 'GET' && pathname === '/api/submissions') {
    const store = await readStore();
    return sendJson(res, 200, store);
  }

  if (req.method === 'POST' && pathname === '/api/inquiries') {
    let body;
    try {
      body = await readBody(req);
    } catch (err) {
      return sendJson(res, 400, { error: err.message });
    }

    const name = String(body.name || '').trim();
    const email = String(body.email || '').trim();
    const organization = String(body.organization || '').trim();
    const sector = String(body.sector || 'General Infrastructure').trim();
    const inquiryType = String(body.inquiryType || 'RFP / Tender').trim();
    const budget = String(body.budget || 'Not specified').trim();
    const message = String(body.message || '').trim();

    if (name.length < 2) return sendJson(res, 400, { error: 'Please enter your full name.' });
    if (!isValidEmail(email)) return sendJson(res, 400, { error: 'Please enter a valid work email address.' });
    if (message.length < 10) return sendJson(res, 400, { error: 'Please include brief project or inquiry details (at least 10 characters).' });

    const entry = await mutateStore((store) => {
      const record = {
        id: makeRef('RFP'),
        name,
        email,
        organization: organization || 'Independent / Direct',
        sector,
        inquiryType,
        budget,
        message,
        status: 'Received',
        createdAt: new Date().toISOString()
      };
      store.inquiries.unshift(record);
      return record;
    });

    return sendJson(res, 201, {
      message: 'Inquiry logged successfully. Our EPC bids desk will respond within 1 business day.',
      inquiry: entry
    });
  }

  const inquiryPatchMatch = pathname.match(/^\/api\/inquiries\/([A-Za-z0-9-]+)$/);
  if (req.method === 'PATCH' && inquiryPatchMatch) {
    let body;
    try {
      body = await readBody(req);
    } catch (err) {
      return sendJson(res, 400, { error: err.message });
    }
    const allowedStatuses = ['Received', 'Under Review', 'Proposal Assigned'];
    if (!allowedStatuses.includes(body.status)) {
      return sendJson(res, 400, { error: 'Invalid status value.' });
    }

    const updated = await mutateStore((store) => {
      const target = store.inquiries.find((item) => item.id === inquiryPatchMatch[1]);
      if (!target) return null;
      target.status = body.status;
      target.updatedAt = new Date().toISOString();
      return target;
    });

    if (!updated) return sendJson(res, 404, { error: 'Inquiry reference not found.' });
    return sendJson(res, 200, { inquiry: updated });
  }

  if (req.method === 'POST' && pathname === '/api/applications') {
    let body;
    try {
      body = await readBody(req);
    } catch (err) {
      return sendJson(res, 400, { error: err.message });
    }

    const jobId = String(body.jobId || '').trim();
    const job = catalog.jobs.find((j) => j.id === jobId);
    const fullName = String(body.fullName || '').trim();
    const email = String(body.email || '').trim();
    const phone = String(body.phone || '').trim();
    const experienceYears = String(body.experienceYears || '').trim();
    const portfolioUrl = String(body.portfolioUrl || '').trim();
    const coverNote = String(body.coverNote || '').trim();

    if (!job) return sendJson(res, 400, { error: 'Selected job role does not exist.' });
    if (fullName.length < 2) return sendJson(res, 400, { error: 'Please provide your full name.' });
    if (!isValidEmail(email)) return sendJson(res, 400, { error: 'Please provide a valid email address.' });
    if (phone.length < 7) return sendJson(res, 400, { error: 'Please provide a contact phone number.' });

    const application = await mutateStore((store) => {
      const record = {
        id: makeRef('APP'),
        jobId: job.id,
        jobTitle: job.title,
        department: job.department,
        fullName,
        email,
        phone,
        experienceYears: experienceYears || job.experience,
        portfolioUrl,
        coverNote,
        status: 'Shortlist Screening',
        submittedAt: new Date().toISOString()
      };
      store.applications.unshift(record);
      return record;
    });

    return sendJson(res, 201, {
      message: `Application submitted for ${job.title}.`,
      application
    });
  }

  if (req.method === 'POST' && pathname === '/api/newsletter') {
    let body;
    try {
      body = await readBody(req);
    } catch (err) {
      return sendJson(res, 400, { error: err.message });
    }
    const email = String(body.email || '').trim().toLowerCase();
    if (!isValidEmail(email)) {
      return sendJson(res, 400, { error: 'Please provide a valid email address.' });
    }

    const result = await mutateStore((store) => {
      const exists = store.newsletter.find((s) => s.email === email);
      if (exists) return { duplicate: true, subscriber: exists };
      const subscriber = {
        id: makeRef('SUB'),
        email,
        subscribedAt: new Date().toISOString()
      };
      store.newsletter.unshift(subscriber);
      return { duplicate: false, subscriber };
    });

    if (result.duplicate) {
      return sendJson(res, 200, {
        message: 'You are already subscribed to the SILVARON LLP Engineering & ESG Digest.',
        subscriber: result.subscriber
      });
    }
    return sendJson(res, 201, {
      message: 'Subscribed! Quarterly EPC & Net-Zero briefings will arrive in your inbox.',
      subscriber: result.subscriber
    });
  }

  return sendJson(res, 404, { error: 'API endpoint not found' });
}

async function serveStatic(req, res, pathname) {
  const safePath = pathname === '/' ? '/index.html' : pathname;
  const resolved = path.normalize(path.join(PUBLIC_DIR, safePath));
  if (!resolved.startsWith(PUBLIC_DIR)) {
    res.writeHead(403);
    return res.end('Forbidden');
  }

  try {
    const stat = await fs.stat(resolved);
    if (stat.isDirectory()) {
      const indexFile = path.join(resolved, 'index.html');
      const content = await fs.readFile(indexFile);
      res.writeHead(200, { 'Content-Type': MIME_TYPES['.html'] });
      return res.end(content);
    }
    const ext = path.extname(resolved).toLowerCase();
    const content = await fs.readFile(resolved);
    const headers = { 'Content-Type': MIME_TYPES[ext] || 'application/octet-stream' };
    if (['.jpg', '.jpeg', '.png', '.webp', '.svg', '.woff2'].includes(ext)) {
      headers['Cache-Control'] = 'public, max-age=86400';
    }
    res.writeHead(200, headers);
    return res.end(content);
  } catch {
    // Fallback to index.html for SPA anchor/route navigation
    try {
      const fallback = await fs.readFile(path.join(PUBLIC_DIR, 'index.html'));
      res.writeHead(200, { 'Content-Type': MIME_TYPES['.html'] });
      return res.end(fallback);
    } catch {
      res.writeHead(404);
      return res.end('Not Found');
    }
  }
}

const server = http.createServer(async (req, res) => {
  try {
    const urlObj = new URL(req.url, `http://${req.headers.host || 'localhost'}`);
    if (urlObj.pathname.startsWith('/api/')) {
      return await handleApi(req, res, urlObj);
    }
    if (req.method !== 'GET' && req.method !== 'HEAD') {
      res.writeHead(405);
      return res.end('Method Not Allowed');
    }
    return await serveStatic(req, res, urlObj.pathname);
  } catch (err) {
    console.error('Server error:', err);
    return sendJson(res, 500, { error: 'Internal server error' });
  }
});

ensureStore().then(() => {
  server.listen(PORT, () => {
    console.log(`SILVARON LLP EPC platform running at http://localhost:${PORT}`);
  });
});
