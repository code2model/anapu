<div align="center">

![Anapu - AI Resume Tailoring Platform](docs/images/hero-banner.png)

# ⚡ ANAPU

### *AI-Powered Resume Tailoring Engine*

**Craft ATS-optimized resumes in seconds, not hours.**

[![License: MIT](https://img.shields.io/badge/License-MIT-blue.svg)](LICENSE)
[![Chrome Extension](https://img.shields.io/badge/Chrome-Extension-4285F4?logo=googlechrome&logoColor=white)](extension/)
[![n8n Workflow](https://img.shields.io/badge/n8n-Workflow_Engine-EA4B71?logo=n8n&logoColor=white)](n8n/)
[![Supabase](https://img.shields.io/badge/Supabase-Database-3ECF8E?logo=supabase&logoColor=white)](https://supabase.com)
[![Gemini AI](https://img.shields.io/badge/Gemini-AI_Engine-4285F4?logo=google&logoColor=white)](https://ai.google.dev)

[Demo](#-demo) · [Features](#-features) · [Quick Start](#-quick-start) · [Architecture](#-architecture) · [Setup Guide](#-detailed-setup)

</div>

---

## 🎯 What is Anapu?

Anapu is a **full-stack AI resume tailoring system** that automatically adapts your resume for each job application. Browse any job posting, click one button, and get an ATS-optimized resume tailored to that specific role - complete with match scores, keyword analysis, and downloadable output.

### The Problem
- Writing a new resume for every job application takes **30-60 minutes**
- Generic resumes get filtered by ATS systems - **75% never reach a human**
- Manually matching keywords is tedious and error-prone

### The Solution
Anapu intercepts job descriptions from career websites, combines them with your uploaded resume data, runs them through **Gemini AI** with a sophisticated prompting strategy, and delivers a tailored resume with:
- **Match Score** - percentage alignment with the job description
- **Keywords Matched** - skills the AI successfully integrated
- **Keywords Missing** - gaps to address manually
- **Downloadable Resume** - markdown format, ready for conversion

---

## 🖼️ Demo

<div align="center">

### 🌐 Dashboard - Process History
Track all your tailoring jobs with real-time status, match scores, and one-click downloads.

### 🧩 Chrome Extension - One-Click Tailoring
Browse any job listing → Click "Tailor Resume" → Get an AI-optimized resume in 30 seconds.

### 📄 Resume Preview
Preview your tailored resume right in the dashboard with full markdown rendering.

</div>

---

## ✨ Features

| Feature | Description |
|---------|-------------|
| 🤖 **AI Tailoring** | Gemini 2.5 Flash analyzes JD + your resume, outputs a perfectly matched document |
| 🎯 **ATS Optimization** | 80%+ keyword match rate with intelligent skill substitution |
| 📊 **Match Scoring** | Real-time percentage score showing how well your resume fits |
| 🔗 **Chrome Extension** | One-click tailoring from any job posting page |
| 🖥️ **Premium Dashboard** | Dark cinematic UI to manage resumes, track history, download artifacts |
| 🔄 **n8n Automation** | Self-hosted workflow engine - no vendor lock-in |
| 🔐 **Per-User Isolation** | Every user sees only their own data via Supabase RLS |
| 📥 **Resume Upload & Parse** | Upload PDF resumes → AI extracts structured JSON data |
| ⬇️ **Download & Preview** | Preview tailored resumes inline, download as markdown |

---

## 🏗️ Architecture

![Architecture Diagram](docs/images/architecture.png)

```
┌─────────────────────────────────────────────────────────────┐
│                      USER FLOW                               │
│                                                              │
│  1. Upload Resume (PDF) → Dashboard → Supabase Storage      │
│  2. Browse Job Posting → Extension scrapes JD               │
│  3. Click "Tailor" → Extension → n8n Webhook                │
│  4. n8n: Fetch Profile → Fetch Resume → Gemini AI → Save   │
│  5. Dashboard: View History → Preview → Download             │
└─────────────────────────────────────────────────────────────┘
```

### Tech Stack

| Layer | Technology | Purpose |
|-------|-----------|---------|
| **Frontend** | React + Vite + GSAP + Three.js | Premium cinematic dashboard |
| **Extension** | Chrome Manifest V3 | Job scraping + one-click tailoring |
| **Automation** | n8n (Docker) | Workflow orchestration engine |
| **AI Engine** | Google Gemini 2.5 Flash | Resume generation + optimization |
| **Database** | Supabase (PostgreSQL) | Auth, storage, realtime queries |
| **Auth Bridge** | Nexus Identity Link | Extension ↔ Dashboard sync |

---

## 🚀 Quick Start

### Prerequisites
- **Node.js** 18+
- **Docker** (for n8n)
- **Chrome** (for the extension)
- **Supabase** account (free tier works)
- **Gemini API** key (free at [aistudio.google.com](https://aistudio.google.com/apikey))

### 1. Clone & Install

```bash
git clone https://github.com/code2model/anapu.git
cd anapu

# Install website dependencies
cd website
npm install
cp .env.example .env
# Edit .env with your Supabase keys
```

### 2. Start n8n (Docker)

```bash
cd ../n8n
docker compose up -d
# Open http://localhost:5678
# Import workflow-tailor.json and workflow-parser.json
# Replace placeholder keys with your actual Supabase + Gemini keys
# Activate both workflows
```

### 3. Load Chrome Extension

```bash
# In Chrome: chrome://extensions → Enable "Developer mode"
# Click "Load unpacked" → Select the `extension/` folder
# Update service-worker.js with your Supabase credentials
```

### 4. Launch Dashboard

```bash
cd ../website
npm run dev
# Open http://localhost:5173
```

---

## 📖 Detailed Setup

### Supabase Setup

1. Create a project at [supabase.com](https://supabase.com)
2. Run the following SQL to create the required tables:

```sql
-- Profiles table (auto-created by Supabase Auth trigger)
CREATE TABLE IF NOT EXISTS profiles (
  id UUID REFERENCES auth.users PRIMARY KEY,
  email TEXT,
  full_name TEXT,
  created_at TIMESTAMPTZ DEFAULT NOW()
);

-- Resumes table
CREATE TABLE IF NOT EXISTS resumes (
  id UUID DEFAULT gen_random_uuid() PRIMARY KEY,
  user_id UUID REFERENCES profiles(id),
  name TEXT NOT NULL,
  file_url TEXT,
  parsed_json JSONB,
  is_default BOOLEAN DEFAULT false,
  created_at TIMESTAMPTZ DEFAULT NOW()
);

-- Tailoring jobs table
CREATE TABLE IF NOT EXISTS tailoring_jobs (
  id UUID DEFAULT gen_random_uuid() PRIMARY KEY,
  user_id UUID REFERENCES profiles(id),
  resume_id UUID REFERENCES resumes(id),
  job_title TEXT,
  company TEXT,
  platform TEXT,
  job_description TEXT,
  match_score INTEGER,
  keywords_matched JSONB,
  keywords_missing JSONB,
  tailored_json JSONB,
  created_at TIMESTAMPTZ DEFAULT NOW()
);

-- Enable RLS
ALTER TABLE profiles ENABLE ROW LEVEL SECURITY;
ALTER TABLE resumes ENABLE ROW LEVEL SECURITY;
ALTER TABLE tailoring_jobs ENABLE ROW LEVEL SECURITY;

-- RLS policies
CREATE POLICY "Users can view own profile" ON profiles FOR SELECT USING (auth.uid() = id);
CREATE POLICY "Users can view own resumes" ON resumes FOR SELECT USING (auth.uid() = user_id);
CREATE POLICY "Users can insert own resumes" ON resumes FOR INSERT WITH CHECK (auth.uid() = user_id);
CREATE POLICY "Users can view own tailoring jobs" ON tailoring_jobs FOR SELECT USING (auth.uid() = user_id);
```

3. Copy your **Project URL** and **Anon Key** from Settings → API

### n8n Workflow Configuration

After importing the workflow JSON files, update these placeholders in each node:

| Placeholder | Replace With | Where to Get |
|------------|-------------|-------------|
| `YOUR_SUPABASE_PROJECT.supabase.co` | Your Supabase URL | Supabase Dashboard → Settings → API |
| `YOUR_SUPABASE_ANON_KEY` | Your anon/public key | Supabase Dashboard → Settings → API |
| `YOUR_SUPABASE_SERVICE_ROLE_KEY` | Your service role key | Supabase Dashboard → Settings → API |
| `YOUR_GEMINI_API_KEY` | Your Gemini API key | [aistudio.google.com/apikey](https://aistudio.google.com/apikey) |

### Extension Configuration

Edit `extension/src/background/service-worker.js`:
```javascript
const SUPABASE_URL = 'https://YOUR_PROJECT.supabase.co';
const SUPABASE_ANON_KEY = 'your_anon_key_here';
```

---

## 📁 Project Structure

```
anapu/
├── website/                 # React + Vite dashboard
│   ├── src/
│   │   ├── pages/           # Dashboard, History, Resumes, etc.
│   │   ├── components/      # Reusable UI components
│   │   └── lib/             # Supabase client, utilities
│   └── .env.example         # Environment template
│
├── extension/               # Chrome Extension (Manifest V3)
│   ├── src/
│   │   ├── popup/           # Extension popup UI
│   │   ├── content/         # Content scripts (job scraping + auth bridge)
│   │   └── background/      # Service worker (API calls)
│   └── manifest.json
│
├── n8n/                     # n8n Workflow Engine
│   ├── docker-compose.yml   # One-command n8n setup
│   ├── workflow-tailor.json # Resume tailoring workflow
│   ├── workflow-parser.json # Resume PDF parser workflow
│   └── SETUP.md             # Detailed n8n guide
│
└── docs/
    └── images/              # README assets
```

---

## 🔄 How Resume Tailoring Works

```mermaid
sequenceDiagram
    participant User
    participant Extension
    participant n8n
    participant Gemini
    participant Supabase

    User->>Extension: Click "Tailor Resume" on job page
    Extension->>Extension: Scrape job description
    Extension->>n8n: POST /webhook/anapu-tailor
    n8n->>Supabase: Fetch user profile
    n8n->>Supabase: Fetch default resume (parsed JSON)
    n8n->>Gemini: Generate tailored resume
    Gemini-->>n8n: JSON {markdown, matchScore, keywords}
    n8n->>Supabase: Save to tailoring_jobs
    n8n-->>Extension: Return match score + status
    User->>Website: View History → Preview → Download
```

---

## 🛡️ Security

- **Row Level Security (RLS)** - every Supabase query is scoped to `auth.uid()`
- **No shared data** - User A cannot see User B's resumes or history
- **Identity Bridge** - Extension authenticates via the dashboard's session
- **API keys** - stored in `.env` files, never committed to git
- **Self-hosted n8n** - your data stays on your machine

---

## 🤝 Contributing

1. Fork the repo
2. Create a feature branch: `git checkout -b feature/amazing-feature`
3. Commit changes: `git commit -m 'Add amazing feature'`
4. Push: `git push origin feature/amazing-feature`
5. Open a Pull Request

---

## 📄 License

This project is licensed under the MIT License - see [LICENSE](LICENSE) for details.

---

<div align="center">

**Built with ❤️ by [Anmol Kumar](https://github.com/code2model)**

*Anapu - Because your resume deserves to be as unique as the job you're applying for.*

</div>
