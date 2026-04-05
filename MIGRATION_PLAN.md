# N8N to LangChain Migration - Detailed Implementation Plan

**Project**: Anapu Resume Tailoring Platform  
**Task**: Remove n8n references and update to FastAPI + LangChain architecture  
**Date**: April 5, 2026  
**Status**: Ready for Implementation

---

## 🗺️ Migration Overview

This document provides a detailed, step-by-step plan for removing all n8n references from the Anapu project and updating documentation/configuration to accurately reflect the FastAPI + LangChain backend architecture.

### Current State
- **Backend**: FastAPI + LangChain (✅ Already implemented)
- **Frontend**: React + Vite (✅ No changes needed)
- **Documentation**: Still references n8n extensively (❌ Needs update)
- **Config Files**: Still reference n8n URLs (❌ Needs update)
- **Code Comments**: Explain n8n workflows (❌ Needs clarification)

### Target State
- **Backend**: FastAPI + LangChain (clearer documentation)
- **Frontend**: React + Vite (no changes)
- **Documentation**: Accurate, no n8n references
- **Config Files**: Point to FastAPI backend
- **Code Comments**: Accurately describe LangChain workflows

---

## 📂 Phase 1: File Analysis & Planning

### 1.1 Identify All Files Requiring Changes

```
PRIMARY FILES (Major Changes):
✓ README.md                      → Architecture diagrams, setup instructions
✓ extension/.env.example         → Environment variable naming
✓ website/.env.example           → Environment variable naming

SECONDARY FILES (Minor Changes):
✓ backend/main.py                → Comments only
✓ backend/parser.py              → Comments only
✓ website/src/pages/ResumesPage.tsx  → Labels and comments

CLEANUP FILES:
✓ .gitignore                      → Remove n8n_data/ reference
```

### 1.2 Locate Specific Sections

#### README.md
- Line 13: n8n badge
- Line 67: n8n description in features
- Lines 84-85: User flow mentioning n8n
- Line 96: Tech stack table
- Line 107: Prerequisites
- Lines 125-130: "Start n8n (Docker)" section - **MAJOR REWRITE**
- Line 211: "n8n Workflow Configuration" section - **MAJOR REWRITE**
- Lines 250-254: Project structure listing n8n folder
- Lines 268-280: Sequence diagram showing n8n
- Line 292: Privacy statement

#### extension/.env.example
- Lines 5-6: N8N_WEBHOOK_URL variable

#### website/.env.example
- Lines 5-6: VITE_N8N_URL variable

#### backend/main.py
- Line 16: CORS comment

#### backend/parser.py
- Line 115: Comment about workflow

#### website/src/pages/ResumesPage.tsx
- Line 27: 'AI Parsing via n8n'
- Line 311: Comment about n8n

#### .gitignore
- Line 37: n8n_data/

---

## 🔄 Phase 2: Content Mapping

### 2.1 Exact Replacements Required

#### Replacement 1: README Badge
**File**: README.md (Line 13)  
**Find**: `[![n8n Workflow](https://img.shields.io/badge/n8n-Workflow_Engine-EA4B71?logo=n8n&logoColor=white)](n8n/)`  
**Replace With**: `[![FastAPI](https://img.shields.io/badge/FastAPI-Backend_Engine-009688?logo=fastapi&logoColor=white)](backend/)`  
**Impact**: Visual indicator of tech stack  
**Validation**: Check that badge displays correctly in GitHub preview

#### Replacement 2: Feature Description
**File**: README.md (Line 67)  
**Find**: `| 🔄 **n8n Automation** | Self-hosted workflow engine — no vendor lock-in |`  
**Replace With**: `| 🔄 **LangChain Workflows** | AI-powered resume processing engine with Gemini AI |`  
**Impact**: Accurate description  
**Validation**: Matches features section

#### Replacement 3: User Flow
**File**: README.md (Lines 84-85)  
**Find**:
```
│  3. Click "Tailor" → Extension → n8n Webhook                │
│  4. n8n: Fetch Profile → Fetch Resume → Gemini AI → Save   │
```
**Replace With**:
```
│  3. Click "Tailor" → Extension → FastAPI Backend            │
│  4. Backend: Fetch Profile → Fetch Resume → Gemini AI → Save│
```
**Impact**: Clarity in user flow  
**Validation**: Text alignment and ASCII box integrity

#### Replacement 4: Tech Stack Table
**File**: README.md (Line 96)  
**Find**: `| **Automation** | n8n (Docker) | Workflow orchestration engine |`  
**Replace With**: `| **Automation** | FastAPI + LangChain | AI-powered workflow orchestration |`  
**Impact**: Accurate tech stack listing  
**Validation**: Table formatting preserved

#### Replacement 5: Prerequisites Update
**File**: README.md (Line 107)  
**Find**: `- **Docker** (for n8n)`  
**Replace With**: `- **Python 3.10+** (for FastAPI backend)`  
**Impact**: Correct setup requirements  
**Validation**: Python version requirements match actual backend

#### Replacement 6: Section 2 - MAJOR REWRITE
**File**: README.md (Lines 125-130)  
**Find**:
```bash
### 2. Start n8n (Docker)

```
cd ../n8n
docker compose up -d
# Open http://localhost:5678
# Import workflow-tailor.json and workflow-parser.json
# Replace placeholder keys with your actual Supabase + Gemini keys
# Activate both workflows
```

### 3. Load Chrome Extension
```

**Replace With**:
```bash
### 2. Start Backend Server

```
cd ../backend
python -m venv venv
source venv/bin/activate  # On Windows: venv\Scripts\activate
pip install -r requirements.txt
cp .env.example .env
# Edit .env with your Supabase + Gemini API keys
python main.py
# Server runs on http://localhost:8000
```

### 3. Load Chrome Extension
```

**Impact**: Users install backend correctly  
**Validation**: Instructions match actual backend setup process

#### Replacement 7: n8n Workflow Configuration → API Documentation
**File**: README.md (Line 211)  
**Find**: `### n8n Workflow Configuration`  
**Replace With**: `### Backend API Endpoints`  
**Add Content**:
```markdown
**POST /anapu-parse** — Resume parsing and extraction
- Input: fileUrl (PDF URL), resumeId (user's resume ID)
- Output: Parsed resume JSON with structured data
- Powers: Resume upload and parsing step

**POST /anapu-tailor** — Resume tailoring and optimization
- Input: Job description, resume data, user auth token
- Output: Tailored resume markdown, match score, keywords
- Powers: One-click resume tailoring from job postings
```
**Impact**: Accurate API documentation  
**Validation**: Endpoints match backend/main.py actual routes

#### Replacement 8: Project Structure
**File**: README.md (Lines 250-254)  
**Find**:
```
├── n8n/                     # n8n Workflow Engine
│   ├── docker-compose.yml   # One-command n8n setup
│   ├── workflow-parser.json # Resume parsing workflow
│   ├── workflow-tailor.json # Resume tailoring workflow
│   └── SETUP.md             # Detailed n8n guide
```
**Replace With**: *[Delete these lines completely]*  
**Impact**: Accurate folder structure  
**Validation**: No reference to non-existent folders

#### Replacement 9: Sequence Diagram
**File**: README.md (Lines 268-280)  
**Find**:
```
    participant n8n
    Extension->>n8n: POST /webhook/anapu-tailor
    n8n->>Supabase: Fetch user profile
    n8n->>Supabase: Fetch default resume (parsed JSON)
    n8n->>Gemini: Generate tailored resume
    Gemini-->>n8n: JSON {markdown, matchScore, keywords}
    n8n->>Supabase: Save to tailoring_jobs
    n8n-->>Extension: Return match score + status
```

**Replace With**:
```
    participant Backend as Backend (FastAPI)
    participant LCChain as LangChain/LangGraph
    Extension->>Backend: POST /anapu-tailor
    Backend->>LCChain: Invoke tailor workflow
    LCChain->>Supabase: Fetch user profile
    LCChain->>Supabase: Fetch default resume (parsed JSON)
    LCChain->>Gemini: Generate tailored resume
    Gemini-->>LCChain: JSON {markdown, matchScore, keywords}
    LCChain->>Supabase: Save to tailoring_jobs
    Backend-->>Extension: Return match score + status
```

**Impact**: Accurate architecture diagram  
**Validation**: Sequence flow matches actual code execution

#### Replacement 10: Privacy Statement
**File**: README.md (Line 292)  
**Find**: `- **Self-hosted n8n** — your data stays on your machine`  
**Replace With**: `- **Self-hosted FastAPI** — your data stays on your machine, no third-party automation platforms`  
**Impact**: Clarity on architecture benefits  
**Validation**: Accurate description

#### Replacement 11: Extension Environment Variable
**File**: extension/.env.example (Lines 5-6)  
**Find**:
```
# n8n Webhook
N8N_WEBHOOK_URL=http://localhost:5678/webhook/anapu-tailor
```

**Replace With**:
```
# Backend API Endpoint
BACKEND_API_URL=http://localhost:8000/anapu-tailor
```

**Impact**: Correct endpoint reference  
**Validation**: URL structure matches backend Port 8000

#### Replacement 12: Website Environment Variable
**File**: website/.env.example (Lines 5-6)  
**Find**:
```
# n8n Webhook URL (local Docker)
VITE_N8N_URL=http://localhost:8000
```

**Replace With**:
```
# Backend API URL
VITE_BACKEND_URL=http://localhost:8000
```

**Impact**: Consistent naming convention  
**Validation**: Variable name reflects FastAPI backend

#### Replacement 13: Backend Main Comments
**File**: backend/main.py (Line 16)  
**Find**: `# Setup CORS to match n8n's "allowedOrigins": "*"`  
**Replace With**: `# Setup CORS to allow frontend and extension requests`  
**Impact**: Clearer comment  
**Validation**: Accurately describes CORS purpose

#### Replacement 14: Parser Comments
**File**: backend/parser.py (Line 115)  
**Find**: `# (and matches the exact n8n node flow)`  
**Replace With**: `# LangChain workflow implementation for resume data extraction`  
**Impact**: Accurate workflow description  
**Validation**: Comment matches actual LangGraph nodes in parser.py

#### Replacement 15: ResumesPage Label
**File**: website/src/pages/ResumesPage.tsx (Line 27)  
**Find**: `label: 'AI Parsing via n8n',`  
**Replace With**: `label: 'AI Parsing via LangChain',`  
**Impact**: UI label accuracy  
**Validation**: Matches actual backend implementation

#### Replacement 16: ResumesPage Comment
**File**: website/src/pages/ResumesPage.tsx (Line 311)  
**Find**: `// Get Public URL for n8n download`  
**Replace With**: `// Get Public URL for backend processing`  
**Impact**: Clearer comment  
**Validation**: Matches actual code functionality

#### Replacement 17: .gitignore Cleanup
**File**: .gitignore (Line 37)  
**Find**: `n8n_data/`  
**Replace With**: *[Delete this line]*  
**Impact**: Remove reference to unused directory  
**Validation**: No harm in leaving it, but clean to remove

---

## ✅ Phase 3: Implementation Strategy

### 3.1 Pre-Implementation Checks
- [ ] Verify all file paths are correct
- [ ] Confirm files exist and are readable
- [ ] Backup all files before modification
- [ ] Document original content

### 3.2 Implementation Steps
1. Create backup directory with timestamp
2. For each file, read original content
3. Perform all replacements in correct order
4. Validate file syntax after modifications
5. Verify no "n8n" references remain (unless in comments about what was replaced)

### 3.3 Validation Steps
- [ ] Search project for remaining "n8n" references
- [ ] Verify markdown syntax in README.md
- [ ] Check JSON syntax in .env files
- [ ] Validate Python syntax in .py files
- [ ] Check TypeScript syntax in .tsx files
- [ ] Confirm all URLs use correct ports (8000 for backend)

---

## 🔍 Phase 4: Quality Assurance

### 4.1 Manual Verification Checklist
- [ ] README.md displays correctly on GitHub
- [ ] Badge image loads properly
- [ ] Code blocks have correct syntax highlighting
- [ ] Links are not broken
- [ ] Sequence diagram renders correctly
- [ ] All file formats are preserved

### 4.2 Testing
- [ ] Run git diff to verify changes
- [ ] Check file encoding (UTF-8)
- [ ] Verify line endings (CRLF/LF consistency)
- [ ] Confirm no accidental whitespace changes

---

## 🎯 Phase 5: Completion Criteria

✅ Success means:
1. **Zero n8n references** in user-facing documentation
2. **All URLs point to port 8000** (FastAPI backend)
3. **Environment variables** properly named (BACKEND_*instead of N8N_*)
4. **Code comments** accurately describe LangChain workflows
5. **File formatting** preserved (no line break changes)
6. **All syntax valid** (markdown, YAML, Python, TypeScript)
7. **Documentation** is clear and professional
8. **No broken links** or references

---

## 📋 Summary Table

| Task | Files | Comments | Priority |
|------|-------|----------|----------|
| Update badges & descriptions | README.md | 5 replacements | HIGH |
| Rewrite setup instructions | README.md | 1 major section | HIGH |
| Update API documentation | README.md | 1 section | HIGH |
| Update diagrams | README.md | 2 replacements | HIGH |
| Fix env variables | .env.example files | 2 replacements | HIGH |
| Update code comments | .py, .tsx files | 4 replacements | MEDIUM |
| Cleanup .gitignore | .gitignore | 1 deletion | LOW |
| Verify completeness | All files | Search for remaining refs | HIGH |

---

## 🚀 Ready for Implementation

This plan is comprehensive and ready for Anti-Gravity to evaluate and execute. Each replacement is clearly documented with:
- Exact file location and line numbers
- Current content to find
- New content to replace with
- Impact and validation criteria

Anti-Gravity can now autonomously:
1. Understand the full scope
2. Create its own execution strategy
3. Make all necessary changes
4. Validate completion
5. Report results

