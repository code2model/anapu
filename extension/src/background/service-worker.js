// ─── Configuration ───────────────────────────────────────────────────────────
const SUPABASE_URL = 'https://lwimuyhgnxcvmmjyrpsf.supabase.co';
const SUPABASE_ANON_KEY = 'eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9.eyJpc3MiOiJzdXBhYmFzZSIsInJlZiI6Imx3aW11eWhnbnhjdm1tanlycHNmIiwicm9sZSI6ImFub24iLCJpYXQiOjE3NzQ3MjQ0NDQsImV4cCI6MjA5MDMwMDQ0NH0.JzqgSrb--2-kmjAQpZvE0E7_PTHSlm3lVGOVBWhBT3k';
const BACKEND_URL = 'http://localhost:8000';
const DASHBOARD_URLS = ['http://localhost:5200', 'http://localhost:5175', 'http://localhost:5173'];

// ─── Message Router ──────────────────────────────────────────────────────────
chrome.runtime.onMessage.addListener((message, sender, sendResponse) => {
  // Identity sync from content script running on the dashboard
  if (message.type === 'AUTH_SYNC') {
    if (message.userId) {
      chrome.storage.local.set({ 
        anapu_user_id: message.userId,
        anapu_user_email: message.email || ''
      });
      console.log('[Anapu] Identity synced:', message.userId.substring(0, 8) + '...');
    }
    sendResponse({ success: true });
    return false;
  }

  if (message.type === 'GET_RESUMES') {
    fetchResumes()
      .then(data => sendResponse({ success: true, data }))
      .catch(err => {
        console.error('[Anapu] Fetch Resumes Error:', err);
        sendResponse({ success: false, error: err.message, data: [] });
      });
    return true;
  }

  if (message.type === 'TAILOR_RESUME') {
    tailorResume(message.payload)
      .then(result => sendResponse({ 
        success: true, 
        redirectUrl: `${DASHBOARD_URLS[0]}/history` 
      }))
      .catch(err => {
        console.error('[Anapu] Tailor Resume Error:', err);
        sendResponse({ success: false, error: err.message });
      });
    return true;
  }

  if (message.type === 'GET_AUTH_STATUS') {
    getUserId()
      .then(userId => sendResponse({ success: true, userId }))
      .catch(() => sendResponse({ success: false, userId: null }));
    return true;
  }
});

// ─── Get User ID (from chrome.storage only — set by content script or manual) ─
async function getUserId() {
  const stored = await chrome.storage.local.get(['anapu_user_id']);
  return stored.anapu_user_id || null;
}

// ─── Fetch Resumes (personalized — only shows YOUR resumes) ──────────────────
async function fetchResumes() {
  const userId = await getUserId();
  if (!userId) {
    return [];
  }

  const headers = {
    'apikey': SUPABASE_ANON_KEY,
    'Authorization': `Bearer ${SUPABASE_ANON_KEY}`
  };

  const url = `${SUPABASE_URL}/rest/v1/resumes?user_id=eq.${userId}&select=id,name,file_url,parsed_json,created_at&order=created_at.desc`;
  
  const response = await fetch(url, { headers });
  if (!response.ok) throw new Error(`Database error: ${response.status}`);
  
  return await response.json();
}

// ─── Tailor Resume ───────────────────────────────────────────────────────────
async function tailorResume(data) {
  const { resumeId, jobData, problem } = data;
  
  const userId = await getUserId();
  if (!userId) {
    throw new Error('Not linked. Open your Dashboard and refresh, or use Manual Link.');
  }

  const resumesList = await fetchResumes();
  const resume = resumesList.find(r => r.id === resumeId);
  if (!resume) throw new Error('Selected resume not found.');

  const payload = {
    resumeId,
    userId,
    resumeUrl: resume.file_url || '',
    parsedData: resume.parsed_json || null,
    title: jobData?.title || 'Unknown',
    company: jobData?.company || 'Unknown',
    description: jobData?.description || '',
    platform: jobData?.platform || 'General',
    problem: problem || '',
    timestamp: new Date().toISOString()
  };

  const backendResponse = await fetch(`${BACKEND_URL}/anapu-tailor`, {
    method: 'POST',
    headers: { 
      'Content-Type': 'application/json',
      'Authorization': `Bearer ${userId}`
    },
    body: JSON.stringify(payload)
  });

  if (!backendResponse.ok) {
    const errorText = await backendResponse.text().catch(() => 'Unknown error');
    throw new Error(`Tailoring failed (${backendResponse.status}): ${errorText}`);
  }
  
  const responseText = await backendResponse.text();
  if (!responseText || responseText.trim().length === 0) return { success: true };
  
  try {
    return JSON.parse(responseText);
  } catch {
    return { success: true, raw: responseText };
  }
}
