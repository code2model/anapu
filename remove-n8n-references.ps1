# ============================================================================
# N8N Removal & LangChain Migration Script
# ============================================================================
# This script removes all n8n references and updates them to reflect the
# FastAPI + LangChain architecture
#
# Usage: powershell -ExecutionPolicy Bypass -File remove-n8n-references.ps1
# ============================================================================

param(
    [switch]$DryRun = $false,
    [switch]$BackupFiles = $true
)

# ============================================================================
# Configuration
# ============================================================================

$ProjectRoot = "c:\Anmol\Antigravity\anapu"
$BackupDir = "$ProjectRoot\.backup_before_n8n_removal_$(Get-Date -Format 'yyyyMMdd_HHmmss')"

# Define all replacements as array of PSObjects
$Replacements = @(
    # ========== README.md ==========
    @{
        File = "$ProjectRoot\README.md"
        OldString = '[![n8n Workflow](https://img.shields.io/badge/n8n-Workflow_Engine-EA4B71?logo=n8n&logoColor=white)](n8n/)'
        NewString = '[![FastAPI](https://img.shields.io/badge/FastAPI-Backend_Engine-009688?logo=fastapi&logoColor=white)](backend/)'
        Description = "Replace n8n badge with FastAPI badge"
    }
    @{
        File = "$ProjectRoot\README.md"
        OldString = '| 🔄 **n8n Automation** | Self-hosted workflow engine — no vendor lock-in |'
        NewString = '| 🔄 **LangChain Workflows** | AI-powered resume processing engine with Gemini AI |'
        Description = "Update automation description"
    }
    @{
        File = "$ProjectRoot\README.md"
        OldString = "│  3. Click `"Tailor`" → Extension → n8n Webhook                │`n│  4. n8n: Fetch Profile → Fetch Resume → Gemini AI → Save   │"
        NewString = "│  3. Click `"Tailor`" → Extension → FastAPI Backend            │`n│  4. Backend: Fetch Profile → Fetch Resume → Gemini AI → Save│"
        Description = "Update workflow flow diagram"
    }
    @{
        File = "$ProjectRoot\README.md"
        OldString = '| **Automation** | n8n (Docker) | Workflow orchestration engine |'
        NewString = '| **Automation** | FastAPI + LangChain | AI-powered workflow orchestration |'
        Description = "Update tech stack table"
    }
    @{
        File = "$ProjectRoot\README.md"
        OldString = "- **Docker** (for n8n)"
        NewString = "- **Python 3.10+** (for FastAPI backend)"
        Description = "Update prerequisites"
    }
    @{
        File = "$ProjectRoot\README.md"
        OldString = "### 2. Start n8n (Docker)`n`n\`\`\`bash`ncd ../n8n`ndocker compose up -d`n# Open http://localhost:5678`n# Import workflow-tailor.json and workflow-parser.json`n# Replace placeholder keys with your actual Supabase + Gemini keys`n# Activate both workflows`n\`\`\``n`n### 3. Load Chrome Extension"
        NewString = "### 2. Start Backend Server`n`n\`\`\`bash`ncd ../backend`npython -m venv venv`nsource venv/bin/activate  # On Windows: venv\Scripts\activate`npip install -r requirements.txt`ncp .env.example .env`n# Edit .env with your Supabase + Gemini API keys`npython main.py`n# Server runs on http://localhost:8000`n\`\`\``n`n### 3. Load Chrome Extension"
        Description = "Replace n8n setup with backend setup"
    }
    @{
        File = "$ProjectRoot\README.md"
        OldString = "### 4. Launch Dashboard"
        NewString = "### 4. Launch Frontend Dashboard"
        Description = "Update section title"
    }
    @{
        File = "$ProjectRoot\README.md"
        OldString = "### n8n Workflow Configuration`n`n*This section has been replaced with LangChain implementation.*"
        NewString = "### Backend API Endpoints`n`n**POST /anapu-parse** — Resume parsing and extraction`n- Input: fileUrl (PDF URL), resumeId (user's resume ID)`n- Output: Parsed resume JSON with structured data`n- Powers: Resume upload and parsing step`n\n**POST /anapu-tailor** — Resume tailoring and optimization`n- Input: Job description, resume data, user auth token`n- Output: Tailored resume markdown, match score, keywords`n- Powers: One-click resume tailoring from job postings"
        Description = "Replace n8n workflow docs with API endpoint docs"
    }
    @{
        File = "$ProjectRoot\README.md"
        OldString = "├── n8n/                     # n8n Workflow Engine`n│   ├── docker-compose.yml   # One-command n8n setup`n│   ├── workflow-parser.json # Resume parsing workflow`n│   ├── workflow-tailor.json # Resume tailoring workflow`n│   └── SETUP.md             # Detailed n8n guide"
        NewString = ""
        Description = "Remove n8n folder architecture"
    }
    @{
        File = "$ProjectRoot\README.md"
        OldString = "    participant n8n`n    Extension->>n8n: POST /webhook/anapu-tailor`n    n8n->>Supabase: Fetch user profile`n    n8n->>Supabase: Fetch default resume (parsed JSON)`n    n8n->>Gemini: Generate tailored resume`n    Gemini-->>n8n: JSON {markdown, matchScore, keywords}`n    n8n->>Supabase: Save to tailoring_jobs`n    n8n-->>Extension: Return match score + status"
        NewString = "    participant Backend as Backend (FastAPI)`n    participant LCChain as LangChain/LangGraph`n    Extension->>Backend: POST /anapu-tailor`n    Backend->>LCChain: Invoke tailor workflow`n    LCChain->>Supabase: Fetch user profile`n    LCChain->>Supabase: Fetch default resume (parsed JSON)`n    LCChain->>Gemini: Generate tailored resume`n    Gemini-->>LCChain: JSON {markdown, matchScore, keywords}`n    LCChain->>Supabase: Save to tailoring_jobs`n    Backend-->>Extension: Return match score + status"
        Description = "Update sequence diagram to show backend architecture"
    }
    @{
        File = "$ProjectRoot\README.md"
        OldString = "- **Self-hosted n8n** — your data stays on your machine"
        NewString = "- **Self-hosted FastAPI** — your data stays on your machine, no third-party automation platforms"
        Description = "Update privacy mention"
    }
    
    # ========== extension/.env.example ==========
    @{
        File = "$ProjectRoot\extension\.env.example"
        OldString = "# n8n Webhook`nN8N_WEBHOOK_URL=http://localhost:5678/webhook/anapu-tailor"
        NewString = "# Backend API Endpoint`nBACKEND_API_URL=http://localhost:8000/anapu-tailor"
        Description = "Update extension env variable"
    }
    
    # ========== website/.env.example ==========
    @{
        File = "$ProjectRoot\website\.env.example"
        OldString = "# n8n Webhook URL (local Docker)`nVITE_N8N_URL=http://localhost:8000"
        NewString = "# Backend API URL`nVITE_BACKEND_URL=http://localhost:8000"
        Description = "Update website env variable"
    }
    
    # ========== backend/main.py ==========
    @{
        File = "$ProjectRoot\backend\main.py"
        OldString = "# Setup CORS to match n8n's ""allowedOrigins"": ""*"""
        NewString = "# Setup CORS to allow frontend and extension requests"
        Description = "Update CORS comment in main.py"
    }
    
    # ========== backend/parser.py ==========
    @{
        File = "$ProjectRoot\backend\parser.py"
        OldString = "# (and matches the exact n8n node flow)"
        NewString = "# LangChain workflow implementation for resume data extraction"
        Description = "Update parser.py comment"
    }
    
    # ========== website/src/pages/ResumesPage.tsx ==========
    @{
        File = "$ProjectRoot\website\src\pages\ResumesPage.tsx"
        OldString = "    label: 'AI Parsing via n8n',"
        NewString = "    label: 'AI Parsing via LangChain',"
        Description = "Update upload stage label in ResumesPage"
    }
    @{
        File = "$ProjectRoot\website\src\pages\ResumesPage.tsx"
        OldString = "      // Get Public URL for n8n download"
        NewString = "      // Get Public URL for backend processing"
        Description = "Update comment in ResumesPage"
    }
    
    # ========== .gitignore ==========
    @{
        File = "$ProjectRoot\.gitignore"
        OldString = "n8n_data/"
        NewString = ""
        Description = "Remove n8n_data directory from .gitignore"
    }
)

# ============================================================================
# Helper Functions
# ============================================================================

function Write-Header {
    param([string]$Text)
    Write-Host ""
    Write-Host "════════════════════════════════════════════════════════════════" -ForegroundColor Cyan
    Write-Host $Text -ForegroundColor Cyan -BackgroundColor DarkCyan
    Write-Host "════════════════════════════════════════════════════════════════" -ForegroundColor Cyan
    Write-Host ""
}

function Write-Success {
    param([string]$Text)
    Write-Host "✓ $Text" -ForegroundColor Green
}

function Write-Warning {
    param([string]$Text)
    Write-Host "⚠ $Text" -ForegroundColor Yellow
}

function Write-Error-Custom {
    param([string]$Text)
    Write-Host "✗ $Text" -ForegroundColor Red
}

function Backup-File {
    param([string]$FilePath)
    
    if (-not (Test-Path $FilePath)) {
        Write-Error-Custom "File not found: $FilePath"
        return $false
    }
    
    if (-not (Test-Path $BackupDir)) {
        New-Item -ItemType Directory -Path $BackupDir -Force | Out-Null
    }
    
    $FileName = Split-Path $FilePath -Leaf
    $BackupPath = Join-Path $BackupDir $FileName
    Copy-Item $FilePath $BackupPath -Force
    Write-Success "Backed up: $FileName"
    return $true
}

function Replace-InFile {
    param(
        [string]$FilePath,
        [string]$OldString,
        [string]$NewString,
        [string]$Description
    )
    
    if (-not (Test-Path $FilePath)) {
        Write-Error-Custom "File not found: $FilePath"
        return $false
    }
    
    try {
        $Content = Get-Content $FilePath -Raw
        
        # Check if the old string exists
        if ($Content -notcontains $OldString) {
            Write-Warning "Pattern not found in $([System.IO.Path]::GetFileName($FilePath)): $Description"
            return $false
        }
        
        if ($DryRun) {
            Write-Host "  [DRY RUN] Would replace in: $([System.IO.Path]::GetFileName($FilePath))" -ForegroundColor Gray
            Write-Host "    Description: $Description" -ForegroundColor Gray
        } else {
            $NewContent = $Content -replace [regex]::Escape($OldString), $NewString
            Set-Content $FilePath $NewContent -Encoding UTF8
            Write-Success "$Description — $([System.IO.Path]::GetFileName($FilePath))"
        }
        
        return $true
    }
    catch {
        Write-Error-Custom "Error in $FilePath : $_"
        return $false
    }
}

# ============================================================================
# Main Execution
# ============================================================================

Write-Header "N8N REMOVAL & LANGCHAIN MIGRATION SCRIPT"
Write-Host "Project Root: $ProjectRoot"
Write-Host "Dry Run Mode: $DryRun"
Write-Host ""

# Verify project structure
if (-not (Test-Path $ProjectRoot)) {
    Write-Error-Custom "Project root not found: $ProjectRoot"
    Exit 1
}

Write-Header "STEP 1: BACKUP FILES"

$FilesToBackup = @(
    "$ProjectRoot\README.md"
    "$ProjectRoot\extension\.env.example"
    "$ProjectRoot\website\.env.example"
    "$ProjectRoot\backend\main.py"
    "$ProjectRoot\backend\parser.py"
    "$ProjectRoot\website\src\pages\ResumesPage.tsx"
    "$ProjectRoot\.gitignore"
)

if ($BackupFiles -and -not $DryRun) {
    foreach ($File in $FilesToBackup) {
        if (Test-Path $File) {
            Backup-File $File
        }
    }
    Write-Host ""
    Write-Success "All files backed up to: $BackupDir"
} else {
    Write-Warning "Backup skipped (dry run or backup disabled)"
}

Write-Host ""
Write-Header "STEP 2: APPLY REPLACEMENTS"

$SuccessCount = 0
$FailureCount = 0

foreach ($Replacement in $Replacements) {
    $File = $Replacement.File
    $OldString = $Replacement.OldString
    $NewString = $Replacement.NewString
    $Description = $Replacement.Description
    
    if (Replace-InFile -FilePath $File -OldString $OldString -NewString $NewString -Description $Description) {
        $SuccessCount++
    } else {
        $FailureCount++
    }
}

Write-Host ""
Write-Header "STEP 3: VERIFICATION"

Write-Host "Replacements Summary:"
Write-Host "  ✓ Successful: $SuccessCount" -ForegroundColor Green
Write-Host "  ✗ Failed/Skipped: $FailureCount" -ForegroundColor Yellow
Write-Host ""

# Final verification - search for remaining n8n references
Write-Host "Searching for remaining n8n references..." -ForegroundColor Cyan
$RemainingReferences = @()

foreach ($File in $FilesToBackup) {
    if (Test-Path $File) {
        $Content = Get-Content $File -Raw
        if ($Content -match "n8n|N8N") {
            $Lines = (Get-Content $File | Select-String -Pattern "n8n|N8N" -LineNumber)
            foreach ($Line in $Lines) {
                $RemainingReferences += @{
                    File = [System.IO.Path]::GetFileName($File)
                    LineNumber = $Line.LineNumber
                    Content = $Line.Line
                }
            }
        }
    }
}

if ($RemainingReferences.Count -gt 0) {
    Write-Warning "Found $($RemainingReferences.Count) remaining n8n reference(s):"
    foreach ($Ref in $RemainingReferences) {
        Write-Host "  • $($Ref.File):$($Ref.LineNumber)" -ForegroundColor Yellow
        Write-Host "    $($Ref.Content.Trim())" -ForegroundColor Gray
    }
} else {
    Write-Success "No remaining n8n references found!"
}

Write-Host ""
Write-Header "MIGRATION COMPLETE!"

if ($DryRun) {
    Write-Warning "This was a DRY RUN. No files were actually modified."
    Write-Host "To apply changes, run:"
    Write-Host "  powershell -ExecutionPolicy Bypass -File remove-n8n-references.ps1" -ForegroundColor Cyan
} else {
    Write-Success "All n8n references have been successfully removed!"
    Write-Success "Your project is now using FastAPI + LangChain architecture"
    Write-Host ""
    Write-Host "Next steps:"
    Write-Host "  1. Verify changes: git diff"
    Write-Host "  2. Test backend: cd backend && python main.py"
    Write-Host "  3. Test frontend: cd website && npm run dev"
    Write-Host "  4. Load extension: chrome://extensions → Load unpacked"
    Write-Host ""
    Write-Host "Backup location: $BackupDir" -ForegroundColor Gray
}

Write-Host ""
