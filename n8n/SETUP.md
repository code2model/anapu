# 🔧 Anapu — n8n Workflow Setup Guide

## Quick Start (1 command)

```bash
cd anapu/n8n
docker compose up -d
```

This starts n8n at **http://localhost:5678**. First launch takes ~30 seconds.

---

## Step-by-Step Setup

### 1. Start n8n

```bash
cd anapu/n8n
docker compose up -d
```

Open http://localhost:5678 and create your admin account (first time only).

### 2. Import Workflows

You have 2 workflow JSON files to import:

| File | Purpose |
|------|---------|
| `workflow-tailor.json` | Main resume tailoring engine (Gemini AI) |
| `workflow-parser.json` | Resume PDF parser |

**To import each:**
1. Go to n8n → **Workflows** → **⋮ menu** → **Import from File**
2. Select the JSON file
3. Click **Save**
4. Toggle the workflow **Active** (top-right switch)

### 3. Update API Keys (if needed)

The workflows contain these keys that you may need to update:

| Key | Location in Workflow | How to Get |
|-----|---------------------|------------|
| Supabase `apikey` | "Get User Profile", "Get Default Resume", "Save to History" nodes | Supabase Dashboard → Settings → API → `anon` key |
| Gemini API Key | "Gemini AI" node URL | https://aistudio.google.com/apikey |

### 4. Verify Webhook URL

After import, your webhook endpoints will be:
- **Tailor**: `http://localhost:5678/webhook/anapu-tailor` (POST)
- **Parser**: Check the webhook path in the parser workflow

---

## Environment (What talks to what)

```
┌─────────────────┐     ┌──────────────┐     ┌──────────────┐
│  Chrome Extension │────▶│  n8n (Docker) │────▶│  Supabase    │
│  (localhost)      │     │  :5678       │     │  (cloud)     │
└─────────────────┘     └──────┬───────┘     └──────────────┘
                               │
                               ▼
                        ┌──────────────┐
                        │  Gemini API  │
                        │  (Google)    │
                        └──────────────┘

┌─────────────────┐
│  Website (Vite)  │────▶ Supabase (direct)
│  :5173 / :5175   │
└─────────────────┘
```

---

## Stopping / Restarting

```bash
# Stop n8n
docker compose down

# Restart n8n
docker compose up -d

# View logs
docker compose logs -f

# Reset everything (⚠️ deletes all workflows)
docker compose down -v
```

---

## Troubleshooting

**"Webhook not found" error?**
→ Make sure the workflow is toggled **Active** (green switch, top-right in n8n editor)

**"Bad request" in Get User Profile?**
→ The `authToken` must be a clean UUID (no "Bearer " prefix). Check the "Validate & Extract" node output.

**Extension can't reach n8n?**
→ Verify n8n is running: `docker ps | grep anapu-n8n`
→ Test: `curl http://localhost:5678/healthz`

---

## Files in this directory

```
n8n/
├── docker-compose.yml      # One-command n8n setup
├── workflow-tailor.json     # Resume tailoring workflow (Gemini)
├── workflow-parser.json     # Resume PDF parser workflow
└── SETUP.md                # This file
```
