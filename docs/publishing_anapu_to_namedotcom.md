# 🚀 Guide: Publishing Anapu to Your Name.com Domain

This guide will walk you through deploying your **Anapu** platform from your local machine to your premium **Name.com** domain.

## 🛠 Prerequisites
1.  **Vercel Account**: Sign up at [vercel.com](https://vercel.com/signup).
2.  **GitHub Account**: Required for "Push-to-Deploy" functionality.
3.  **Name.com Domain**: You've already confirmed this is registered.

---

## 🏗 Phase 1: Deploy to Vercel (Hosting)
We'll use Vercel because it's the fastest way to host Vite/React projects and offers free SSL.

### 1. Push Your Code to GitHub
Locally, in your terminal at `c:\Anmol\Antigravity\anapu`:
```bash
git init
git add .
git commit -m "Initial deploy of Anapu"
# Create a new private repo on GitHub and follow their "push an existing repository" steps:
# git remote add origin https://github.com/yourusername/anapu.git
# git branch -M main
# git push -u origin main
```

### 2. Connect GitHub to Vercel
1.  Go to [Vercel Dashboard](https://vercel.com/new).
2.  Import your `anapu` repository.
3.  **CRITICAL SETTING**: In the "Build & Development" section, change the **Root Directory** to `website`.
4.  **Environment Variables**: Add your Supabase keys (from `website/.env`):
    *   `VITE_SUPABASE_URL`
    *   `VITE_SUPABASE_ANON_KEY`
5.  Click **Deploy**.

---

## 🌐 Phase 2: Link Name.com Domain
Once Vercel gives you a preview URL (e.g., `anapu-xyz.vercel.app`), let's connect your custom domain.

### 1. Add Domain in Vercel
1.  In your Vercel Project, go to **Settings > Domains**.
2.  Enter your domain (e.g., `anapu.app` or whatever you bought).
3.  Vercel will show a "Configuration Error" and provide two records:
    *   **A Record** (Value: `76.76.21.21`)
    *   **CNAME Record** (Value: `cname.vercel-dns.com`)

### 2. Update DNS on Name.com
1.  Log into your [Name.com account](https://www.name.com/account).
2.  Click **My Domains** and select your domain.
3.  Click **Manage DNS Records**.
4.  Add these two records (Delete any existing A or CNAME records first):
    *   **Type: A** | Host: `@` | Answer: `76.76.21.21`
    *   **Type: CNAME** | Host: `www` | Answer: `cname.vercel-dns.com`
5.  Click **Save Changes**.

---

## ✅ Phase 3: Final Verification
- **DNS Propagation**: It can take 5–10 minutes (sometimes up to 24 hours).
- **SSL**: Vercel will automatically issue an HTTPS certificate once the DNS is linked.
- **Check Your Site**: Navigate to your new domain in the browser!

---

> [!TIP]
> If you need help with a specific step, just ask! I'm here to guide you through it.
