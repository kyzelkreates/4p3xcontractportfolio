/**
 * 4P3X Verse™ Hire / Contract Portfolio — app.js
 * Powered by 4P3X Intelligent AI™ — Created by Kyzel Kreates™
 * SECURITY: No API keys. No secrets. All notification routes are serverless only.
 */

'use strict';

// ── Projects data ──────────────────────────────────────────
const projects = [
  [
    'Base Core Refactorable Project',
    'https://basev0.vercel.app/',
    'Original fully working reusable base architecture — the foundation of the entire ecosystem.'
  ],
  [
    'TherapyLink™',
    'https://therapylinkos.vercel.app/4p3x_carelink/ap3x/demo/index.html',
    'Care and support refactor demonstrating guided support logic, dashboard flows and safeguarding concepts.'
  ],
  [
    'AutoSkill OS™',
    'https://autoskillos.vercel.app/ap3x/demo/index.html',
    'Skills, training and progression system — LMS-style dashboard and competency tracking demonstration.'
  ],
  [
    "Big V's Best Routes Fleet OS™",
    'https://bigvsfleetos.vercel.app/',
    'Safety-first route and fleet dashboard PWA concept for driver support and operational coordination.'
  ],
  [
    'ResponseLink OS™',
    'https://responselinkosv1.vercel.app/',
    'Community welfare and responder coordination refactor — real-time dashboard and alert logic concepts.'
  ],
  [
    'CareerLink OS™',
    'https://4p3xaiclos.vercel.app/',
    'Career support, job pathway and skills guidance system — AI-assisted career planning and tracking.'
  ],
  [
    'Recharge Burnout Recovery™',
    'https://burnout-mh.vercel.app/ap3x/companion/index.html',
    'Wellbeing companion and burnout recovery support PWA — self-directed mental health guidance.'
  ],
  [
    'Four Paws Training & Enrichment Academy™',
    'https://fourpawsdemo.vercel.app/ap3x/demo/index.html#deploy',
    'Training academy and LMS-style refactor applied to pet training, enrichment and booking concepts.'
  ],
  [
    'Quantum Compliance OS™',
    'https://4p3xaiqc.netlify.app/',
    'Compliance, evidence and audit-oriented dashboard concept for regulated environments.'
  ],
  [
    'TrustShield OS™',
    'https://4p3xaitsos.netlify.app/#/welcome',
    'Reputation and crisis monitoring product demonstration — trust signals and alert management.'
  ],
  [
    'Kyzel Clarity™',
    'https://4p3xkyzelclarityai.netlify.app/',
    'AI explainer and communication bridge — created from a real need to make complex project architecture easier to understand.'
  ]
];

// ── Render project cards ───────────────────────────────────
const grid = document.getElementById('projectGrid');
if (grid) {
  grid.innerHTML = projects
    .map(
      ([name, url, desc]) =>
        `<article class="panel project-card" role="listitem">
          <span class="type">Live deployed demo / product</span>
          <h3>${name}</h3>
          <p>${desc}</p>
          <a class="btn small" href="${url}" target="_blank" rel="noopener noreferrer">Open live URL ↗</a>
        </article>`
    )
    .join('');
}

// ── Mobile nav toggle ──────────────────────────────────────
const menuBtn = document.getElementById('menuBtn');
const nav = document.getElementById('nav');

if (menuBtn && nav) {
  menuBtn.addEventListener('click', () => {
    const isOpen = nav.classList.toggle('open');
    menuBtn.setAttribute('aria-expanded', String(isOpen));
    menuBtn.textContent = isOpen ? '✕' : '☰';
  });

  // Close nav when any link is clicked
  nav.querySelectorAll('a').forEach(a =>
    a.addEventListener('click', () => {
      nav.classList.remove('open');
      menuBtn.setAttribute('aria-expanded', 'false');
      menuBtn.textContent = '☰';
    })
  );

  // Close on Escape
  document.addEventListener('keydown', e => {
    if (e.key === 'Escape' && nav.classList.contains('open')) {
      nav.classList.remove('open');
      menuBtn.setAttribute('aria-expanded', 'false');
      menuBtn.textContent = '☰';
      menuBtn.focus();
    }
  });
}

// ── Portfolio Guide AI™ answers ───────────────────────────
const answers = {
  'What can Ciaran build?':
    'Ciaran can turn ideas into structured software prototypes: dashboards, PWAs, AI-guided explainers, admin panels, product pages, portfolio packs, grant/investor documents and backend-ready demo/live systems. Every product in the 4P3X ecosystem is a live deployed example of this.',

  'Why hire him?':
    'This portfolio shows rapid learning, systems thinking, AI-assisted development discipline, strong product communication, multi-sector refactoring and deployed proof rather than just theory. Ciaran is honest about being self-directed and learning fast — with 11 live deployed products as the evidence.',

  'Explain demo/live mode':
    'Demo Mode shows the product with safe local/demo data so anyone can preview it immediately. Live Mode runs the product when a backend such as Supabase or Firebase is configured for real users, authentication, persistent records and real-time sync. The boundary is always explicit and documented.',

  'Show live projects':
    'The Live Deployed Work section contains direct links to all 11 deployed products: Base Core, TherapyLink™, AutoSkill OS™, Big V\'s Best Routes Fleet OS™, ResponseLink OS™, CareerLink OS™, Recharge Burnout Recovery™, Four Paws Training Academy™, Quantum Compliance OS™, TrustShield OS™ and Kyzel Clarity™.',

  'What roles fit best?':
    'Best-fit roles include: AI-assisted product builder, junior product engineer, prompt engineer, prototype developer, PWA/dashboard builder, technical project assistant, no-code/low-code + AI build specialist, product documentation assistant, innovation lab support and grant/prototype delivery support.',

  'What is the 4P3X Verse?':
    'The 4P3X Verse™ is a connected ecosystem of live deployed software demonstrations built on one reusable modular base architecture. It shows how one well-structured foundation can be rapidly refactored into products for different sectors — care, education, fleet, compliance, wellbeing, career support and more.'
};

document.querySelectorAll('.quickQs button').forEach(btn => {
  btn.addEventListener('click', () => {
    const answer = document.getElementById('agentAnswer');
    if (answer) {
      answer.textContent =
        answers[btn.textContent] ||
        'I can explain the portfolio, project architecture, skills demonstrated and what work Ciaran could support for your team or project.';
    }
  });
});

// ── Agent card buttons ─────────────────────────────────────
document.querySelectorAll('[data-agent]').forEach(btn => {
  btn.addEventListener('click', () => {
    const target = btn.dataset.agent;
    if (target === 'contact') location.hash = 'contact';
    else if (target === 'admin') location.hash = 'admin';
    else {
      const panel = document.getElementById('agentPanel');
      if (panel) panel.scrollIntoView({ behavior: 'smooth', block: 'center' });
    }
  });
});

// ── Contact / Lead capture ────────────────────────────────
const LEAD_KEY = '4p3x_job_portfolio_leads';

function getLeads() {
  try {
    return JSON.parse(localStorage.getItem(LEAD_KEY) || '[]');
  } catch {
    return [];
  }
}

function setLeads(leads) {
  try {
    localStorage.setItem(LEAD_KEY, JSON.stringify(leads));
  } catch (e) {
    console.warn('4P3X: localStorage not available.', e);
  }
}

function renderLeads() {
  const box = document.getElementById('leadInbox');
  if (!box) return;
  const leads = getLeads();
  if (!leads.length) {
    box.innerHTML = '<p style="color:var(--muted);font-size:0.85rem;">No local enquiries yet.</p>';
    return;
  }
  box.innerHTML = leads
    .map(
      l => `<div class="lead-item">
        <b>${escapeHtml(l.name || 'Unnamed')}</b><br/>
        <span>${escapeHtml(l.interest || '')} &bull; ${escapeHtml(l.email || '')}${l.phone ? ' &bull; ' + escapeHtml(l.phone) : ''}</span>
        ${l.organisation ? `<p><em>${escapeHtml(l.organisation)}</em></p>` : ''}
        ${l.message ? `<p>${escapeHtml(l.message)}</p>` : ''}
        <small>${new Date(l.createdAt).toLocaleString()}</small>
      </div>`
    )
    .join('');
}

function escapeHtml(str) {
  return String(str)
    .replace(/&/g, '&amp;')
    .replace(/</g, '&lt;')
    .replace(/>/g, '&gt;')
    .replace(/"/g, '&quot;')
    .replace(/'/g, '&#039;');
}

const leadForm = document.getElementById('leadForm');
if (leadForm) {
  leadForm.addEventListener('submit', async e => {
    e.preventDefault();
    const formStatus = document.getElementById('formStatus');

    // Basic validation
    const nameVal = leadForm.elements['name']?.value?.trim();
    const consentVal = leadForm.elements['consent']?.checked;

    if (!nameVal) {
      if (formStatus) {
        formStatus.style.color = 'var(--gold)';
        formStatus.textContent = 'Please enter your name.';
      }
      leadForm.elements['name']?.focus();
      return;
    }

    if (!consentVal) {
      if (formStatus) {
        formStatus.style.color = 'var(--gold)';
        formStatus.textContent = 'Please tick the consent checkbox to proceed.';
      }
      return;
    }

    const data = Object.fromEntries(new FormData(e.target).entries());
    data.createdAt = new Date().toISOString();
    delete data.consent; // store flag but not in leads array

    const leads = getLeads();
    leads.unshift(data);
    setLeads(leads);
    renderLeads();

    if (formStatus) {
      formStatus.style.color = 'var(--green)';
      formStatus.textContent =
        '✓ Enquiry saved locally. Live TextBee notification requires secure Vercel environment variables to be configured in Admin.';
    }

    e.target.reset();

    // Optional: attempt serverless notification (gracefully ignored if unconfigured)
    try {
      const res = await fetch('/api/textbee-lead', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(data)
      });
      const json = await res.json();
      if (json.ok && formStatus) {
        formStatus.textContent = '✓ Enquiry saved and notification sent.';
      }
    } catch {
      // Serverless route not configured — silent graceful failure in demo mode
    }
  });
}

document.getElementById('exportLeads')?.addEventListener('click', () => {
  const leads = getLeads();
  if (!leads.length) {
    alert('No local leads to export yet.');
    return;
  }
  const blob = new Blob([JSON.stringify(leads, null, 2)], { type: 'application/json' });
  const a = document.createElement('a');
  a.href = URL.createObjectURL(blob);
  a.download = '4p3x-job-portfolio-leads.json';
  a.click();
  URL.revokeObjectURL(a.href);
});

document.getElementById('clearLeads')?.addEventListener('click', () => {
  if (confirm('Clear all locally stored demo leads? This cannot be undone.')) {
    setLeads([]);
    renderLeads();
  }
});

renderLeads();

// ── PWA Install ───────────────────────────────────────────
let deferredPrompt = null;

window.addEventListener('beforeinstallprompt', e => {
  e.preventDefault();
  deferredPrompt = e;
  const btn = document.getElementById('installBtn');
  if (btn) {
    btn.style.display = 'inline-flex';
    btn.textContent = '📱 Install Portfolio App';
  }
});

document.getElementById('installBtn')?.addEventListener('click', async () => {
  if (deferredPrompt) {
    deferredPrompt.prompt();
    const { outcome } = await deferredPrompt.userChoice;
    deferredPrompt = null;
    if (outcome === 'accepted') {
      const btn = document.getElementById('installBtn');
      if (btn) btn.textContent = '✓ Installed';
    }
  } else {
    alert(
      'To install: use your browser\'s "Add to Home Screen" or "Install App" option from the address bar or browser menu.'
    );
  }
});

window.addEventListener('appinstalled', () => {
  const btn = document.getElementById('installBtn');
  if (btn) btn.textContent = '✓ Installed';
  deferredPrompt = null;
});

// ── Service Worker registration ───────────────────────────
if ('serviceWorker' in navigator) {
  window.addEventListener('load', () => {
    navigator.serviceWorker
      .register('./sw.js')
      .catch(err => console.warn('4P3X SW registration skipped:', err));
  });
}
