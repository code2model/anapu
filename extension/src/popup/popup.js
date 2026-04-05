document.addEventListener('DOMContentLoaded', async () => {
  const statusBar = document.getElementById('status-bar');
  const statusText = document.getElementById('status-text');
  const tailorBtn = document.getElementById('tailor-btn');
  const resumeSelect = document.getElementById('resume-select');
  const jobTitle = document.getElementById('job-title');
  const jobCompany = document.getElementById('job-company');
  const jobPlatform = document.getElementById('job-platform');
  const platformText = document.getElementById('platform-text');
  const specialInstructions = document.getElementById('special-instructions');
  const errorMsg = document.getElementById('error-msg');
  const syncBtn = document.getElementById('sync-btn');
  const connectionBadge = document.getElementById('connection-badge');
  const resumeCount = document.getElementById('resume-count');

  // Manual link elements
  const toggleManual = document.getElementById('toggle-manual');
  const manualArea = document.getElementById('manual-area');
  const manualKeyInput = document.getElementById('manual-key-input');
  const saveManualBtn = document.getElementById('save-manual-btn');

  // ── Helpers ──────────────────────────────────────────────
  function setStatus(text, type = '') {
    statusText.innerText = text;
    statusBar.className = 'status-bar ' + type;
  }

  function showError(msg) {
    errorMsg.innerText = msg;
    errorMsg.style.display = 'block';
  }

  function hideError() {
    errorMsg.style.display = 'none';
  }

  // ── Load Resumes ─────────────────────────────────────────
  let resumesLoaded = false;

  async function loadResumes() {
    try {
      hideError();
      const response = await chrome.runtime.sendMessage({ type: 'GET_RESUMES' });
      
      if (response.success && response.data && response.data.length > 0) {
        resumeSelect.innerHTML = response.data
          .map(r => {
            const name = r.name || 'Untitled';
            const parsed = r.parsed_json ? '✓' : '○';
            return `<option value="${r.id}">${parsed} ${name}</option>`;
          })
          .join('');
        
        resumeCount.innerText = `${response.data.length} loaded`;
        resumeCount.style.display = 'inline';
        connectionBadge.innerText = 'Linked';
        connectionBadge.classList.remove('offline');
        syncBtn.style.display = 'none';
        tailorBtn.style.display = 'flex';
        resumesLoaded = true;
        return true;
      } else {
        resumeSelect.innerHTML = '<option value="">No resumes found</option>';
        connectionBadge.innerText = 'Not Linked';
        connectionBadge.classList.add('offline');
        tailorBtn.style.display = 'none';
        syncBtn.style.display = 'flex';
        setStatus('Open Dashboard tab → identity will sync automatically', '');
        return false;
      }
    } catch (err) {
      console.error('Resumes fetch failed:', err);
      resumeSelect.innerHTML = '<option value="">Connection error</option>';
      connectionBadge.innerText = 'Error';
      connectionBadge.classList.add('offline');
      syncBtn.style.display = 'flex';
      tailorBtn.style.display = 'none';
      return false;
    }
  }

  // Initial load
  await loadResumes();

  // ── Sync Button (triggers a dashboard tab visit) ─────────
  syncBtn.addEventListener('click', async () => {
    syncBtn.disabled = true;
    syncBtn.innerHTML = '<div class="loader"></div> Syncing...';
    setStatus('Opening dashboard to sync identity...', 'active');

    // Open the dashboard in a new tab — the content script will auto-sync
    const tab = await chrome.tabs.create({ url: 'http://localhost:5200/dashboard', active: false });
    
    // Wait 3 seconds for the page to load and content script to fire
    await new Promise(r => setTimeout(r, 3000));
    
    // Close the helper tab
    try { await chrome.tabs.remove(tab.id); } catch {}
    
    // Now retry
    const success = await loadResumes();
    
    if (success) {
      setStatus('Identity synced! Vault unlocked.', 'success');
    } else {
      syncBtn.disabled = false;
      syncBtn.innerHTML = 'Link Dashboard Identity';
      showError('Auto-sync failed. Use "Manual Link" at the bottom to paste your Nexus Key.');
      setStatus('Use Manual Link below', 'error');
    }
  });

  // ── Scrape Job Info ──────────────────────────────────────
  let jobDetected = false;
  try {
    const [tab] = await chrome.tabs.query({ active: true, currentWindow: true });
    
    await chrome.scripting.executeScript({
      target: { tabId: tab.id },
      files: ['src/content/content.js']
    }).catch(() => {});

    const jobData = await chrome.tabs.sendMessage(tab.id, { type: 'SCRAPE_JOB' });
    
    if (jobData && jobData.title) {
      jobTitle.innerText = jobData.title;
      jobCompany.innerText = jobData.company || '—';
      window.currentJobData = jobData;
      jobDetected = true;

      if (jobData.platform) {
        platformText.innerText = jobData.platform;
        jobPlatform.style.display = 'inline-flex';
      }

      setStatus(`Signal locked: ${jobData.platform || 'Career Page'}`, 'active');
    } else {
      jobTitle.innerText = 'No job signal detected';
      jobCompany.innerText = 'Navigate to a job posting';
      setStatus('Open a job listing page to start', '');
    }
  } catch (err) {
    console.warn('Scraping error:', err);
    jobTitle.innerText = 'Detection unavailable';
    jobCompany.innerText = 'Refresh the career page';
    setStatus('Navigate to a job page & reopen Anapu', '');
  }

  // Enable button only if both data sources are ready
  if (resumesLoaded && jobDetected) {
    tailorBtn.disabled = false;
  }

  // ── Handle Tailor Button ─────────────────────────────────
  tailorBtn.addEventListener('click', async () => {
    const resumeId = resumeSelect.value;
    const problem = specialInstructions.value;
    
    if (!resumeId) {
      showError('Select a resume profile first');
      return;
    }

    hideError();
    tailorBtn.disabled = true;
    tailorBtn.innerHTML = '<div class="loader"></div> Deploying Agent...';
    setStatus('Gemini is tailoring your resume...', 'active');

    try {
      const response = await chrome.runtime.sendMessage({
        type: 'TAILOR_RESUME',
        payload: {
          resumeId,
          jobData: window.currentJobData,
          problem
        }
      });

      if (response.success) {
        setStatus('Tailoring complete — opening dashboard', 'success');
        tailorBtn.innerHTML = '✓ Mission Complete';
        
        setTimeout(() => {
          chrome.tabs.create({ url: response.redirectUrl });
        }, 1000);
      } else {
        throw new Error(response.error || 'Tailoring failed. Check backend logs.');
      }
    } catch (err) {
      showError(err.message);
      setStatus('Mission failed — see error below', 'error');
      tailorBtn.disabled = false;
      tailorBtn.innerHTML = 'Deploy Tailor Agent';
    }
  });

  // ── Manual Identity Link ─────────────────────────────────
  toggleManual.addEventListener('click', (e) => {
    e.preventDefault();
    manualArea.style.display = manualArea.style.display === 'none' ? 'block' : 'none';
  });

  saveManualBtn.addEventListener('click', async () => {
    const key = manualKeyInput.value.trim();
    if (!key) {
      showError('Paste your Nexus Key from the Dashboard sidebar');
      return;
    }

    saveManualBtn.disabled = true;
    saveManualBtn.innerText = 'Linking...';
    
    await chrome.storage.local.set({ anapu_user_id: key });
    
    const success = await loadResumes();
    
    saveManualBtn.disabled = false;
    saveManualBtn.innerText = 'Save & Link';
    
    if (success) {
      manualArea.style.display = 'none';
      setStatus('Manual link established!', 'success');
    } else {
      showError('Key saved but no resumes found. Check if the key matches your Dashboard Nexus Key.');
    }
  });
});
