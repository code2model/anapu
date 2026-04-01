// ─── Anapu Content Script ────────────────────────────────────────────────────
// Two jobs:
// 1. On dashboard pages → sync user identity to the extension
// 2. On job pages → scrape job details for the popup

const DASHBOARD_HOSTS = ['localhost', '127.0.0.1'];
const DASHBOARD_PORTS = ['5173', '5175'];

// ─── Identity Sync (runs on dashboard) ───────────────────────────────────────
function isDashboardPage() {
  const host = window.location.hostname;
  const port = window.location.port;
  return DASHBOARD_HOSTS.includes(host) && DASHBOARD_PORTS.includes(port);
}

function syncIdentity() {
  const userId = localStorage.getItem('anapu_nexus_id');
  if (userId) {
    chrome.runtime.sendMessage({ 
      type: 'AUTH_SYNC', 
      userId: userId,
      email: localStorage.getItem('anapu_nexus_email') || ''
    });
  }
}

if (isDashboardPage()) {
  // Sync immediately
  syncIdentity();
  
  // Re-sync whenever the website dispatches the auth event
  window.addEventListener('anapu-auth-sync', (e) => {
    chrome.runtime.sendMessage({ 
      type: 'AUTH_SYNC', 
      userId: e.detail?.userId || localStorage.getItem('anapu_nexus_id'),
      email: localStorage.getItem('anapu_nexus_email') || ''
    });
  });

  // Also poll every 3 seconds for the first 30 seconds (covers slow React hydration)
  let pollCount = 0;
  const pollInterval = setInterval(() => {
    syncIdentity();
    pollCount++;
    if (pollCount >= 10) clearInterval(pollInterval);
  }, 3000);
}

// ─── Job Scraping (runs on job pages) ────────────────────────────────────────
chrome.runtime.onMessage.addListener((message, sender, sendResponse) => {
  if (message.type === 'SCRAPE_JOB') {
    try {
      const jobData = scrapeJobData();
      sendResponse(jobData);
    } catch (err) {
      console.error('[Anapu] Scrape error:', err);
      sendResponse(null);
    }
  }
});

function scrapeJobData() {
  const url = window.location.href;
  
  // ── LinkedIn ──────────────────────────────────────────────
  if (url.includes('linkedin.com')) {
    return {
      title: qs('.job-details-jobs-unified-top-card__job-title')?.trim() || 
             qs('h1')?.trim() ||
             qs('.t-24.t-bold')?.trim(),
      company: qs('.job-details-jobs-unified-top-card__primary-description-container a')?.trim() || 
               qs('.jobs-unified-top-card__company-name')?.trim() ||
               qs('.job-details-jobs-unified-top-card__company-name')?.trim(),
      description: qs('.jobs-description__content')?.trim() || 
                   qs('#job-details')?.trim() ||
                   qs('.jobs-description-content__text')?.trim(),
      platform: 'LinkedIn'
    };
  }

  // ── Indeed ────────────────────────────────────────────────
  if (url.includes('indeed.com')) {
    return {
      title: qs('.jobsearch-JobInfoHeader-title')?.trim() || 
             qs('h1')?.trim(),
      company: qs('[data-company-name]')?.trim() || 
               qs('.css-1x7skt1')?.trim(),
      description: qs('#jobDescriptionText')?.trim() || 
                   qs('.jobsearch-jobDescriptionText')?.trim(),
      platform: 'Indeed'
    };
  }

  // ── Glassdoor ─────────────────────────────────────────────
  if (url.includes('glassdoor.com')) {
    return {
      title: qs('[data-test="jobTitle"]')?.trim() ||
             qs('.css-1vg6q84')?.trim() ||
             qs('h1')?.trim(),
      company: qs('[data-test="employerName"]')?.trim() ||
               qs('.css-87uc0g')?.trim(),
      description: qs('[data-test="jobDescription"]')?.trim() ||
                   qs('.jobDescriptionContent')?.trim(),
      platform: 'Glassdoor'
    };
  }

  // ── Workday ───────────────────────────────────────────────
  if (url.includes('.myworkdayjobs.com') || url.includes('workday.com')) {
    return {
      title: qs('[data-automation-id="jobPostingHeader"]')?.trim() || 
             qs('h2')?.trim(),
      company: qs('.css-1p9x5r6')?.trim() || 
               extractDomainName(url),
      description: qs('[data-automation-id="jobDescriptionText"]')?.trim() || 
                   document.body.innerText.substring(0, 6000),
      platform: 'Workday'
    };
  }

  // ── Greenhouse ────────────────────────────────────────────
  if (url.includes('greenhouse.io') || url.includes('boards.greenhouse')) {
    return {
      title: qs('.app-title')?.trim() || qs('h1')?.trim(),
      company: qs('.company-name')?.trim() || extractDomainName(url),
      description: qs('#content')?.trim() || qs('.content')?.trim(),
      platform: 'Greenhouse'
    };
  }

  // ── Lever ─────────────────────────────────────────────────
  if (url.includes('lever.co') || url.includes('jobs.lever.co')) {
    return {
      title: qs('.posting-headline h2')?.trim() || qs('h1')?.trim(),
      company: qs('.posting-headline .sort-by-time')?.trim() || extractDomainName(url),
      description: qs('.posting-page')?.trim()?.substring(0, 6000),
      platform: 'Lever'
    };
  }

  // ── Naukri ────────────────────────────────────────────────
  if (url.includes('naukri.com')) {
    return {
      title: qs('.jd-header-title')?.trim() || qs('h1')?.trim(),
      company: qs('.comp-name')?.trim() || qs('.jd-header-comp-name')?.trim(),
      description: qs('.job-desc')?.trim() || qs('.dang-inner-html')?.trim(),
      platform: 'Naukri'
    };
  }

  // ── Fallback for ANY Career Site ───────────────────────────
  let title = qs('h1')?.trim() || 
              qs('h2')?.trim() || 
              document.title.split('|')[0].split('-')[0].trim();
  
  let company = extractDomainName(url);

  return {
    title: title || 'Job Post',
    company: company || 'Company',
    description: document.body.innerText.substring(0, 6000),
    platform: 'Careers Site'
  };
}

// ── Utility ─────────────────────────────────────────────────
function qs(selector) {
  const el = document.querySelector(selector);
  return el?.innerText || null;
}

function extractDomainName(url) {
  try {
    const hostname = new URL(url).hostname;
    const parts = hostname.replace(/^www\./, '').split('.');
    const main = parts.length >= 2 ? parts[parts.length - 2] : parts[0];
    return main.charAt(0).toUpperCase() + main.slice(1);
  } catch {
    return 'Career Site';
  }
}
