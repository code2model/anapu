import { useLayoutEffect, useRef, useState, useEffect, useCallback } from 'react';
import { Plus, Upload, Filter, Search, FileText, Star, Sparkles, Wand2, Loader2, CheckCircle2, AlertTriangle, X, Zap, Brain, Database, ShieldCheck } from 'lucide-react';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import { supabase } from '../lib/supabase';

// ─── Upload Pipeline Stage Types ─────────────────────────────────────────────
type UploadStage = 'IDLE' | 'UPLOADING' | 'PARSING' | 'SYNCING' | 'SUCCESS' | 'ERROR';

interface StageConfig {
  label: string;
  sublabel: string;
  icon: React.ReactNode;
  color: string;
  glowColor: string;
}

const STAGE_CONFIG: Record<Exclude<UploadStage, 'IDLE'>, StageConfig> = {
  UPLOADING: {
    label: 'Uploading Artifact',
    sublabel: 'Transferring binary to Supabase Vault...',
    icon: <Database size={28} />,
    color: 'text-blue-400',
    glowColor: 'shadow-[0_0_60px_rgba(59,130,246,0.4)]',
  },
  PARSING: {
    label: 'AI Parsing via n8n',
    sublabel: 'Gemini is extracting structured data from your resume...',
    icon: <Brain size={28} />,
    color: 'text-purple-400',
    glowColor: 'shadow-[0_0_60px_rgba(168,85,247,0.4)]',
  },
  SYNCING: {
    label: 'Syncing Neural Record',
    sublabel: 'Finalizing parsed data in the database...',
    icon: <Zap size={28} />,
    color: 'text-amber-400',
    glowColor: 'shadow-[0_0_60px_rgba(245,158,11,0.4)]',
  },
  SUCCESS: {
    label: 'Ingestion Complete',
    sublabel: 'Your artifact is live in the vault.',
    icon: <ShieldCheck size={28} />,
    color: 'text-emerald-400',
    glowColor: 'shadow-[0_0_60px_rgba(16,185,129,0.4)]',
  },
  ERROR: {
    label: 'Ingestion Failed',
    sublabel: 'Something went wrong. Please try again.',
    icon: <AlertTriangle size={28} />,
    color: 'text-red-400',
    glowColor: 'shadow-[0_0_60px_rgba(239,68,68,0.4)]',
  },
};

const STAGE_ORDER: Exclude<UploadStage, 'IDLE' | 'ERROR'>[] = ['UPLOADING', 'PARSING', 'SYNCING', 'SUCCESS'];

// ─── Neural Ingestion Overlay ────────────────────────────────────────────────
const NeuralIngestionOverlay = ({
  stage,
  errorMsg,
  onDismiss,
}: {
  stage: UploadStage;
  errorMsg: string;
  onDismiss: () => void;
}) => {
  if (stage === 'IDLE') return null;

  const config = STAGE_CONFIG[stage as Exclude<UploadStage, 'IDLE'>];
  const currentIdx = stage === 'ERROR' ? -1 : STAGE_ORDER.indexOf(stage as any);
  const isTerminal = stage === 'SUCCESS' || stage === 'ERROR';

  return (
    <div
      className="fixed inset-0 z-[9999] flex items-center justify-center"
      style={{ backdropFilter: 'blur(20px)', WebkitBackdropFilter: 'blur(20px)' }}
    >
      {/* Backdrop */}
      <div className="absolute inset-0 bg-black/70" />

      {/* Card */}
      <div
        className={`relative w-full max-w-lg mx-6 rounded-[32px] border border-white/10 bg-[#0a0f1a]/95 p-10 flex flex-col items-center gap-8 ${config.glowColor}`}
        style={{ animation: 'overlaySlideIn 0.5s cubic-bezier(0.16,1,0.3,1)' }}
      >
        {/* Dismiss on terminal states */}
        {isTerminal && (
          <button
            onClick={onDismiss}
            className="absolute top-6 right-6 text-slate-500 hover:text-white transition-colors"
          >
            <X size={20} />
          </button>
        )}

        {/* Icon */}
        <div
          className={`w-20 h-20 rounded-full border border-white/10 flex items-center justify-center ${config.color} bg-white/5`}
          style={{
            animation: isTerminal ? 'none' : 'iconPulse 2s ease-in-out infinite',
          }}
        >
          {isTerminal ? config.icon : <Loader2 size={32} className="animate-spin" />}
        </div>

        {/* Title */}
        <div className="text-center space-y-2">
          <h3 className={`text-2xl font-black uppercase tracking-tight italic ${config.color}`}>
            {config.label}
          </h3>
          <p className="text-sm text-slate-400 font-medium max-w-sm">
            {stage === 'ERROR' ? errorMsg : config.sublabel}
          </p>
        </div>

        {/* Progress Steps */}
        <div className="w-full space-y-3 mt-2">
          {STAGE_ORDER.map((s, i) => {
            const stepConfig = STAGE_CONFIG[s];
            const isDone = currentIdx > i || stage === 'SUCCESS';
            const isActive = currentIdx === i && stage !== 'SUCCESS';
            const isPending = currentIdx < i && stage !== 'SUCCESS';
            const isFailed = stage === 'ERROR' && i >= (currentIdx === -1 ? 0 : currentIdx);

            return (
              <div
                key={s}
                className={`flex items-center gap-4 px-5 py-3 rounded-xl border transition-all duration-500 ${
                  isDone
                    ? 'border-emerald-500/30 bg-emerald-500/5'
                    : isActive
                    ? 'border-blue-500/30 bg-blue-500/5'
                    : isFailed
                    ? 'border-red-500/20 bg-red-500/5 opacity-50'
                    : 'border-white/5 bg-white/[0.01] opacity-40'
                }`}
              >
                {/* Step indicator */}
                <div className="w-8 h-8 rounded-lg flex items-center justify-center shrink-0">
                  {isDone ? (
                    <CheckCircle2 size={18} className="text-emerald-400" />
                  ) : isActive ? (
                    <Loader2 size={18} className="text-blue-400 animate-spin" />
                  ) : isFailed ? (
                    <AlertTriangle size={18} className="text-red-400" />
                  ) : (
                    <span className="text-[11px] font-black text-slate-600 italic">{String(i + 1).padStart(2, '0')}</span>
                  )}
                </div>

                {/* Step text */}
                <div className="flex-1 min-w-0">
                  <p
                    className={`text-[11px] font-black uppercase tracking-[0.15em] italic ${
                      isDone ? 'text-emerald-400' : isActive ? 'text-white' : 'text-slate-600'
                    }`}
                  >
                    {stepConfig.label}
                  </p>
                </div>

                {/* Progress bar for active step */}
                {isActive && (
                  <div className="w-16 h-1 rounded-full bg-white/10 overflow-hidden">
                    <div
                      className="h-full bg-blue-500 rounded-full"
                      style={{ animation: 'progressPulse 2s ease-in-out infinite' }}
                    />
                  </div>
                )}
              </div>
            );
          })}
        </div>

        {/* Terminal CTA */}
        {isTerminal && (
          <button
            onClick={onDismiss}
            className={`w-full py-4 rounded-2xl font-black text-[11px] uppercase tracking-[0.3em] italic transition-all hover:scale-[1.02] ${
              stage === 'SUCCESS'
                ? 'bg-emerald-600 text-white shadow-[0_0_20px_rgba(16,185,129,0.4)]'
                : 'bg-red-600/80 text-white shadow-[0_0_20px_rgba(239,68,68,0.3)]'
            }`}
          >
            {stage === 'SUCCESS' ? 'View Vault' : 'Dismiss'}
          </button>
        )}
      </div>

      {/* CSS Animations (injected inline) */}
      <style>{`
        @keyframes overlaySlideIn {
          0% { opacity: 0; transform: translateY(30px) scale(0.95); }
          100% { opacity: 1; transform: translateY(0) scale(1); }
        }
        @keyframes iconPulse {
          0%, 100% { transform: scale(1); opacity: 1; }
          50% { transform: scale(1.08); opacity: 0.85; }
        }
        @keyframes progressPulse {
          0% { width: 20%; }
          50% { width: 80%; }
          100% { width: 20%; }
        }
      `}</style>
    </div>
  );
};

// ─── Resume Card ─────────────────────────────────────────────────────────────
const ResumeCard = ({ title, date, score, active, parsed }: any) => (
  <div className={`reveal-up dynamic-item glass-card group hover:border-blue-500/30 transition-all duration-500 cursor-pointer relative overflow-hidden p-10 flex flex-col gap-10 bg-white/[0.02] ${active ? 'border-blue-500/50 shadow-[0_0_30px_rgba(59,130,246,0.15)]' : 'border-white/5'}`}>
    
    {active && (
      <div className="absolute top-0 right-0 px-6 py-2 bg-blue-600 text-white text-[9px] font-black uppercase tracking-[0.3em] rounded-bl-2xl shadow-xl italic">
        Primary Artifact
      </div>
    )}

    {parsed && (
      <div className="absolute top-0 left-0 px-4 py-1.5 bg-emerald-600/80 text-white text-[8px] font-black uppercase tracking-[0.2em] rounded-br-xl italic flex items-center gap-1.5">
        <CheckCircle2 size={10} /> Parsed
      </div>
    )}

    <div className="absolute top-0 right-0 w-32 h-32 bg-blue-500/5 blur-3xl rounded-full translate-x-1/2 -translate-y-1/2 opacity-0 group-hover:opacity-100 transition-opacity" />

    <div className="flex flex-col gap-10 relative z-10">
      <div className="w-16 h-16 rounded-2xl bg-white/5 border border-white/10 flex items-center justify-center text-blue-400 font-black shadow-2xl group-hover:bg-blue-500 group-hover:text-white transition-all duration-500 italic">
        <FileText size={28} />
      </div>

      <div className="space-y-4">
        <h4 className="text-2xl font-black text-white group-hover:text-blue-400 transition-colors uppercase tracking-tight leading-[1.1] italic break-words line-clamp-2 min-h-[2.2em]">{title}</h4>
        <div className="flex items-center justify-between text-[9px] font-black text-slate-500 uppercase tracking-[0.2em]">
           <span className="italic">Last Sync: {date}</span>
           <div className="flex items-center gap-2 text-blue-400 bg-blue-500/10 px-3 py-1 rounded-full border border-blue-500/20 italic">
              <Star size={12} fill="currentColor" /> {score}% Strength
           </div>
        </div>
      </div>

      <div className="flex gap-6 pt-10 border-t border-white/5">
        <button className="flex-1 py-4 bg-white/5 text-slate-400 font-black text-[10px] uppercase tracking-[0.3em] rounded-2xl hover:bg-white/10 hover:text-white transition-all italic border border-white/5">Profile</button>
        <button className="flex-1 py-4 bg-blue-600 text-white font-black text-[10px] uppercase tracking-[0.3em] rounded-2xl hover:bg-blue-500 hover:scale-105 transition-all shadow-lg italic">Deploy</button>
      </div>
    </div>
  </div>
);

// ─── Main Page ───────────────────────────────────────────────────────────────
export default function ResumesPage() {
  const containerRef = useRef<HTMLDivElement>(null);
  const fileInputRef = useRef<HTMLInputElement>(null);
  const [resumes, setResumes] = useState<any[]>([]);
  const [loading, setLoading] = useState(true);

  // Upload pipeline state
  const [uploadStage, setUploadStage] = useState<UploadStage>('IDLE');
  const [uploadError, setUploadError] = useState('');

  useEffect(() => {
    fetchResumes();
  }, []);

  const fetchResumes = async () => {
    try {
      const { data: { user } } = await supabase.auth.getUser();
      if (!user) return;

      const { data, error } = await supabase
        .from('resumes')
        .select('*')
        .eq('user_id', user.id)
        .order('created_at', { ascending: false });

      if (error) throw error;
      setResumes(data || []);
    } catch (error) {
      console.error('Error fetching resumes:', error);
    } finally {
      setLoading(false);
    }
  };

  const handleFileUpload = useCallback(async (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (!file) return;

    // Reset file input so the same file can be re-selected
    e.target.value = '';

    setUploadStage('UPLOADING');
    setUploadError('');

    try {
      const { data: { user } } = await supabase.auth.getUser();
      if (!user) throw new Error('You must be logged in to upload.');

      // ── STAGE 1: Upload binary to Supabase Storage ──
      const fileExt = file.name.split('.').pop();
      const fileName = `${user.id}/${Date.now()}.${fileExt}`;
      const { error: uploadError } = await supabase.storage
        .from('resumes')
        .upload(fileName, file);

      if (uploadError) throw uploadError;

      // Get Public URL for n8n download
      const { data: { publicUrl } } = supabase.storage
        .from('resumes')
        .getPublicUrl(fileName);

      // Create Database Record (NO 'status' column — doesn't exist in schema)
      const { data: insertedData, error: dbError } = await supabase
        .from('resumes')
        .insert({
          user_id: user.id,
          file_url: publicUrl,
          name: file.name.replace(`.${fileExt}`, ''),
        })
        .select('id')
        .single();

      if (dbError) throw dbError;

      const resumeId = insertedData.id;

      // ── STAGE 2: Trigger n8n Resume Parser Webhook ──
      setUploadStage('PARSING');

      const n8nBaseUrl = import.meta.env.VITE_N8N_URL || 'http://localhost:5678';
      const webhookUrl = `${n8nBaseUrl}/webhook/anapu-parse`;

      const n8nResponse = await fetch(webhookUrl, {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          resumeId,
          fileUrl: publicUrl,
        }),
      });

      if (!n8nResponse.ok) {
        const errText = await n8nResponse.text().catch(() => 'Unknown n8n error');
        throw new Error(`n8n parsing failed (${n8nResponse.status}): ${errText}`);
      }

      // ── STAGE 3: Sync — Refresh vault data ──
      setUploadStage('SYNCING');
      await fetchResumes();

      // ── STAGE 4: Success ──
      setUploadStage('SUCCESS');

    } catch (err: any) {
      console.error('Upload pipeline error:', err);
      setUploadError(err.message || 'An unknown error occurred.');
      setUploadStage('ERROR');
    }
  }, []);

  const dismissOverlay = useCallback(() => {
    setUploadStage('IDLE');
    setUploadError('');
  }, []);

  // 1. Initial Reveal for static layout parts (Header, Search, etc.)
  useLayoutEffect(() => {
    gsap.registerPlugin(ScrollTrigger);
    const ctx = gsap.context(() => {
      gsap.from(".reveal-up:not(.dynamic-item)", {
        y: 40,
        opacity: 0,
        duration: 1,
        stagger: 0.1,
        ease: "power4.out"
      });
    }, containerRef);
    return () => ctx.revert();
  }, []); // Run ONLY once on mount

  // 2. Individual ScrollTriggers for dynamic artifact cards
  useLayoutEffect(() => {
    if (resumes.length === 0) return;

    const ctx = gsap.context(() => {
      gsap.utils.toArray<HTMLElement>(".reveal-up.dynamic-item").forEach((item) => {
        // Only animate if not already revealed (prevents flickering)
        if (item.classList.contains("is-revealed")) return;

        gsap.fromTo(item, 
          { y: 40, opacity: 0 },
          {
            scrollTrigger: {
              trigger: item,
              start: "top 95%",
              toggleActions: "play none none none",
              once: true,
              onEnter: () => item.classList.add("is-revealed")
            },
            y: 0,
            opacity: 1,
            duration: 0.8,
            ease: "power3.out"
          }
        );
      });
    }, containerRef);

    return () => ctx.revert();
  }, [resumes]);

  const isUploading = uploadStage !== 'IDLE' && uploadStage !== 'SUCCESS' && uploadStage !== 'ERROR';

  return (
    <div ref={containerRef} className="space-y-20 pb-32">
      {/* Neural Ingestion Overlay */}
      <NeuralIngestionOverlay
        stage={uploadStage}
        errorMsg={uploadError}
        onDismiss={dismissOverlay}
      />

      <input 
        type="file" 
        ref={fileInputRef} 
        onChange={handleFileUpload} 
        className="hidden" 
        accept=".pdf,.doc,.docx"
      />
      
      {/* Header Section */}
      <div className="flex flex-col lg:flex-row lg:items-end justify-between gap-12 reveal-up">
        <div className="space-y-6">
          <div className="inline-flex items-center gap-3 px-4 py-2 bg-blue-500/10 border border-blue-500/20 rounded-full text-blue-400 text-[10px] font-black uppercase tracking-[0.3em]">
            <Sparkles size={14} className="animate-pulse" /> Neural Artifact Vault
          </div>
          <h1 className="text-7xl font-black tracking-tighter text-white italic leading-[0.85] uppercase">
            Career <br/><span className="text-blue-500 not-italic">Artifacts</span>.
          </h1>
          <p className="text-xl text-slate-400 font-medium max-w-xl leading-relaxed">
             Precision management of your professional identity. Each specialized artifact is tuned for high-signal mission nodes.
          </p>
        </div>

        <div className="flex items-center gap-8 p-10 rounded-[32px] bg-white/[0.02] border border-white/5 reveal-up group hover:border-blue-500/30 transition-all">
           <div className="text-right space-y-1">
              <div className="text-sm font-black text-white uppercase italic tracking-tight leading-none">Optimizer Status</div>
              <div className="text-[10px] font-black text-emerald-400 uppercase tracking-[0.2em] italic">Full Bio-Sync Active</div>
           </div>
           <div className="w-16 h-16 rounded-2xl bg-blue-500 text-white flex items-center justify-center shadow-[0_0_20px_rgba(59,130,246,0.5)] group-hover:scale-110 transition-transform">
              <Wand2 size={32} className="animate-pulse" />
           </div>
        </div>
      </div>

      {/* Search & Actions Bar */}
      <div className="flex flex-col md:flex-row items-center justify-between gap-10 reveal-up border-y border-white/5 py-12">
        <div className="relative w-full md:w-[480px] group">
          <Search className="absolute left-6 top-1/2 -translate-y-1/2 text-slate-500 group-focus-within:text-blue-400 transition-colors" size={20} />
          <input 
            type="text" 
            placeholder="Search artifact frequency..."
            className="w-full pl-16 pr-6 py-5 bg-white/[0.02] border border-white/10 rounded-2xl focus:border-blue-500/50 focus:bg-white/[0.04] outline-none transition-all text-white font-medium placeholder:text-slate-600 italic tracking-tight"
          />
        </div>
        <div className="flex items-center gap-6 w-full md:w-auto">
           <button className="flex-1 md:flex-none flex items-center justify-center gap-4 px-10 py-5 bg-white/5 border border-white/10 rounded-2xl text-[10px] font-black text-slate-400 hover:text-white hover:border-white/20 transition-all uppercase tracking-[0.3em] italic">
              <Filter size={18} /> Signal Filter
           </button>
           <button 
             onClick={() => fileInputRef.current?.click()}
             disabled={isUploading}
             className="flex-1 md:flex-none btn-primary py-5 px-12 text-[10px] tracking-[0.3em] uppercase italic shadow-[0_0_30px_rgba(59,130,246,0.3)] hover:scale-105 transition-all disabled:opacity-50 disabled:cursor-not-allowed disabled:hover:scale-100">
              <Plus size={20} className="mr-2" /> New Node
           </button>
        </div>
      </div>

      {/* Artifacts Grid */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-12">
         <div 
           onClick={() => !isUploading && fileInputRef.current?.click()}
           className={`reveal-up p-12 rounded-[40px] border-2 border-dashed border-white/5 hover:border-blue-500/30 hover:bg-white/[0.02] transition-all flex flex-col items-center justify-center gap-10 text-center cursor-pointer group relative overflow-hidden bg-white/[0.01] ${isUploading ? 'pointer-events-none opacity-50' : ''}`}>
            <div className="absolute inset-0 bg-gradient-to-br from-blue-500/5 to-transparent opacity-0 group-hover:opacity-100 transition-opacity" />
            <div className="w-20 h-20 rounded-full bg-white/5 flex items-center justify-center text-slate-500 group-hover:bg-blue-500 group-hover:text-white transition-all duration-700 shadow-2xl relative z-10">
               <Upload size={32} />
            </div>
            <div className="space-y-4 relative z-10">
               <h4 className="text-2xl font-black text-white tracking-tighter uppercase italic leading-none">
                 Upload Source
               </h4>
               <p className="text-base text-slate-500 font-medium max-w-[240px]">Drop baseline career file (.pdf / .docx) for neural ingestion.</p>
            </div>
         </div>

         {loading ? (
           <div className="col-span-full py-20 flex justify-center">
             <Loader2 size={48} className="animate-spin text-blue-500/50" />
           </div>
         ) : (
           resumes.map((resume) => (
             <ResumeCard 
               key={resume.id}
               title={resume.name || 'Untitled Artifact'}
               date={new Date(resume.created_at).toLocaleDateString()}
               score={resume.parsed_json ? '92' : '--'} 
               active={false}
               parsed={!!resume.parsed_json}
             />
           ))
         )}
      </div>

    </div>
  );
}
