import { useLayoutEffect, useRef, useState, useEffect } from 'react';
import { Search, Filter, Clock, Download, Radio, Loader2, RefreshCw, Eye } from 'lucide-react';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import { supabase } from '../lib/supabase';

const HistoryItem = ({ role, company, date, status, matchScore, onView, onDownload }: any) => (
  <tr className="reveal-up dynamic-item border-b border-white/5 hover:bg-white/[0.04] transition-all group cursor-pointer">
    <td className="py-8 px-10">
      <div className="flex items-center gap-6">
        <div className="w-12 h-12 rounded-2xl bg-white/5 border border-white/10 flex items-center justify-center text-blue-400 font-black group-hover:bg-blue-500 group-hover:text-white transition-all duration-500 shadow-xl italic">
          {company?.[0] || 'A'}
        </div>
        <div>
          <div className="text-lg font-black text-white group-hover:text-blue-400 transition-colors uppercase tracking-tight italic leading-tight truncate max-w-[200px]">{role || 'Untitled Mission'}</div>
          <div className="text-[9px] font-black text-slate-500 uppercase tracking-[0.2em] italic truncate max-w-[150px]">{company || 'Unknown Node'}</div>
        </div>
      </div>
    </td>
    <td className="py-8 px-4">
       <div className="text-[10px] font-black text-slate-400 uppercase tracking-[0.2em] italic">{date}</div>
    </td>
    <td className="py-8 px-10">
       <div className="flex items-center gap-3">
          <div className={`w-2 h-2 rounded-full ${status === 'SUCCESS' ? 'bg-emerald-500 shadow-[0_0_12px_#10b981]' : status === 'PROCESSING' ? 'bg-blue-500 shadow-[0_0_12px_#3b82f6]' : 'bg-slate-500 shadow-[0_0_12px_#64748b]'} animate-pulse`} />
          <span className={`text-[10px] font-black uppercase tracking-[0.2em] italic ${status === 'SUCCESS' ? 'text-emerald-400' : status === 'PROCESSING' ? 'text-blue-400' : 'text-slate-500'}`}>{status}</span>
       </div>
    </td>
    <td className="py-8 px-4">
       <div className={`px-4 py-1.5 rounded-full text-[9px] font-black uppercase tracking-[0.2em] w-max italic ${
         matchScore >= 75 ? 'bg-emerald-500/10 border border-emerald-500/20 text-emerald-400' :
         matchScore >= 50 ? 'bg-blue-500/10 border border-blue-500/20 text-blue-400' :
         'bg-slate-500/10 border border-slate-500/20 text-slate-400'
       }`}>
          {matchScore ? `${matchScore}% MATCH` : 'PENDING'}
       </div>
    </td>
    <td className="py-8 px-10 text-right">
       <div className="flex items-center gap-3 justify-end">
         <button 
           onClick={onView}
           className="p-3 text-slate-600 hover:text-blue-400 transition-all border border-transparent hover:border-blue-500/30 rounded-xl hover:bg-blue-500/5"
           title="Preview Resume"
         >
           <Eye size={18} />
         </button>
         <button 
           onClick={onDownload}
           className="p-3 text-slate-600 hover:text-emerald-400 transition-all border border-transparent hover:border-emerald-500/30 rounded-xl hover:bg-emerald-500/5"
           title="Download Resume"
         >
           <Download size={18} />
         </button>
       </div>
    </td>
  </tr>
);

const PreviewModal = ({ item, onClose }: { item: any, onClose: () => void }) => {
  const markdown = item?.tailored_json?.markdown || 'No content available';
  
  return (
    <div className="fixed inset-0 z-[100] flex items-center justify-center bg-black/80 backdrop-blur-xl p-8" onClick={onClose}>
      <div 
        className="bg-[#0a0a14] border border-white/10 rounded-3xl max-w-3xl w-full max-h-[85vh] overflow-y-auto p-12 relative shadow-2xl"
        onClick={(e) => e.stopPropagation()}
      >
        <div className="flex items-center justify-between mb-8">
          <div>
            <h3 className="text-xl font-black text-white uppercase italic tracking-tight">{item.job_title}</h3>
            <p className="text-[10px] font-black text-blue-400 uppercase tracking-[0.2em]">{item.company} · {item.platform}</p>
          </div>
          <div className="flex gap-3">
            <button 
              onClick={() => downloadMarkdown(item)}
              className="px-6 py-3 bg-emerald-500/10 border border-emerald-500/20 rounded-xl text-emerald-400 text-[10px] font-black uppercase tracking-[0.2em] hover:bg-emerald-500/20 transition-all"
            >
              Download .md
            </button>
            <button 
              onClick={onClose}
              className="px-6 py-3 bg-white/5 border border-white/10 rounded-xl text-slate-400 text-[10px] font-black uppercase tracking-[0.2em] hover:bg-white/10 transition-all"
            >
              Close
            </button>
          </div>
        </div>

        {item.match_score && (
          <div className="flex gap-4 mb-8">
            <div className="px-4 py-2 bg-blue-500/10 border border-blue-500/20 rounded-lg text-blue-400 text-[9px] font-black uppercase tracking-widest">
              {item.match_score}% Match
            </div>
            {item.keywords_matched?.length > 0 && (
              <div className="px-4 py-2 bg-emerald-500/10 border border-emerald-500/20 rounded-lg text-emerald-400 text-[9px] font-black uppercase tracking-widest">
                {item.keywords_matched.length} Keywords Hit
              </div>
            )}
          </div>
        )}

        <div className="prose prose-invert prose-sm max-w-none">
          <pre className="whitespace-pre-wrap text-sm text-slate-300 font-sans leading-relaxed bg-transparent border-none p-0">{markdown}</pre>
        </div>
      </div>
    </div>
  );
};

function downloadMarkdown(item: any) {
  const markdown = item?.tailored_json?.markdown || 'No content';
  const filename = `${(item.job_title || 'resume').replace(/[^a-zA-Z0-9]/g, '_')}_${item.company || 'company'}.md`;
  const blob = new Blob([markdown], { type: 'text/markdown' });
  const url = URL.createObjectURL(blob);
  const a = document.createElement('a');
  a.href = url;
  a.download = filename;
  document.body.appendChild(a);
  a.click();
  document.body.removeChild(a);
  URL.revokeObjectURL(url);
}

export default function HistoryPage() {
  const containerRef = useRef<HTMLDivElement>(null);
  const [history, setHistory] = useState<any[]>([]);
  const [loading, setLoading] = useState(true);
  const [previewItem, setPreviewItem] = useState<any>(null);

  useEffect(() => {
    fetchHistory();
  }, []);

  const fetchHistory = async () => {
    setLoading(true);
    try {
      const { data: { user } } = await supabase.auth.getUser();
      if (!user) return;

      const { data, error } = await supabase
        .from('tailoring_jobs')
        .select('*')
        .eq('user_id', user.id)
        .order('created_at', { ascending: false });

      if (error) throw error;
      setHistory(data || []);
    } catch (error) {
       console.error('Error fetching history:', error);
    } finally {
       setLoading(false);
    }
  };

  useLayoutEffect(() => {
    gsap.registerPlugin(ScrollTrigger);
    const ctx = gsap.context(() => {
      gsap.from(".reveal-up:not(.dynamic-item)", {
        y: 40, opacity: 0, duration: 1, stagger: 0.1, ease: "power4.out"
      });
    }, containerRef);
    return () => ctx.revert();
  }, []);

  useLayoutEffect(() => {
    if (history.length === 0) return;
    const ctx = gsap.context(() => {
      gsap.utils.toArray<HTMLElement>(".reveal-up.dynamic-item").forEach((item) => {
        if (item.classList.contains("is-revealed")) return;
        gsap.fromTo(item, 
          { y: 20, opacity: 0 },
          {
            scrollTrigger: { trigger: item, start: "top 95%", toggleActions: "play none none none", once: true, onEnter: () => item.classList.add("is-revealed") },
            y: 0, opacity: 1, duration: 0.6, ease: "power3.out"
          }
        );
      });
    }, containerRef);
    return () => ctx.revert();
  }, [history]);

  const avgScore = history.length > 0 
    ? (history.reduce((sum, h) => sum + (h.match_score || 0), 0) / history.length).toFixed(1)
    : '0.0';

  return (
    <div ref={containerRef} className="space-y-20 pb-32">
      
      <div className="flex flex-col md:flex-row items-center justify-between gap-10 reveal-up border-b border-white/5 pb-12">
        <div className="relative w-full md:w-[480px] group">
          <Search className="absolute left-6 top-1/2 -translate-y-1/2 text-slate-500 group-focus-within:text-blue-400 transition-colors" size={20} />
          <input 
            type="text" 
            placeholder="Search mission logs..."
            className="w-full pl-16 pr-6 py-5 bg-white/[0.02] border border-white/10 rounded-2xl focus:border-blue-500/50 focus:bg-white/[0.04] outline-none transition-all text-white font-medium placeholder:text-slate-600 italic tracking-tight"
          />
        </div>
        <div className="flex items-center gap-6 w-full md:w-auto">
           <button className="flex-1 md:flex-none flex items-center justify-center gap-4 px-10 py-5 bg-white/5 border border-white/10 rounded-2xl text-[10px] font-black text-slate-400 hover:text-white hover:border-white/20 transition-all uppercase tracking-[0.3em] italic">
              <Filter size={18} /> Data Threshold
           </button>
           <button 
             onClick={fetchHistory}
             className="flex-1 md:flex-none p-5 bg-white/5 border border-white/10 rounded-2xl text-slate-500 hover:text-blue-400 hover:border-blue-500/30 transition-all group">
              <RefreshCw size={24} className={`group-hover:scale-110 transition-transform ${loading ? 'animate-spin text-blue-500' : ''}`} />
           </button>
        </div>
      </div>

      <div className="flex flex-col lg:flex-row lg:items-end justify-between gap-12 reveal-up">
        <div className="space-y-6">
          <div className="inline-flex items-center gap-3 px-4 py-2 bg-blue-500/10 border border-blue-500/20 rounded-full text-blue-400 text-[10px] font-black uppercase tracking-[0.3em]">
            <Clock size={14} className="animate-pulse" /> Tailoring Timeline
          </div>
          <h1 className="text-7xl font-black tracking-tighter text-white italic leading-[0.85] uppercase">
            Process <br/><span className="text-blue-500 not-italic">History</span>.
          </h1>
          <p className="text-xl text-slate-400 font-medium max-w-xl leading-relaxed">
             Comprehensive audit of all tailoring deployments. Track, preview, and download your AI-crafted resumes.
          </p>
        </div>

        <div className="flex items-center gap-10 bg-white/[0.02] border border-white/5 p-10 rounded-[40px] reveal-up relative overflow-hidden group hover:border-blue-500/30 transition-all">
           <div className="absolute top-0 right-0 w-48 h-48 bg-blue-600/5 blur-[80px] rounded-full translate-x-1/2 -translate-y-1/2 group-hover:bg-blue-600/10 transition-all duration-1000" />
           <div className="space-y-3 relative z-10">
              <div className="text-[10px] font-black text-slate-500 uppercase tracking-[0.4em] italic leading-none">Avg Match Score</div>
              <div className="text-5xl font-black italic uppercase tracking-tighter text-white">{avgScore}<span className="text-blue-500">%</span></div>
           </div>
           <div className="space-y-3 relative z-10">
              <div className="text-[10px] font-black text-slate-500 uppercase tracking-[0.4em] italic leading-none">Total Deploys</div>
              <div className="text-5xl font-black italic uppercase tracking-tighter text-white">{history.length}</div>
           </div>
           <Radio className="text-blue-500 animate-pulse relative z-10 shadow-[0_0_20px_rgba(59,130,246,0.3)]" size={48} />
        </div>
      </div>

      <div className="reveal-up relative">
         <div className="absolute inset-0 bg-blue-500/5 blur-[120px] rounded-full -translate-y-1/2 opacity-20 pointer-events-none" />
         <div className="glass-card p-0 pt-10 overflow-hidden relative z-10 bg-white/[0.01]">
            <div className="px-10 pb-8 border-b border-white/5 flex items-center justify-between">
               <h4 className="text-[11px] font-black text-slate-500 uppercase tracking-[0.4em] italic">Deployment Log v4.2 // Unified Sequence</h4>
               <div className="flex items-center gap-3">
                  <div className="w-2 h-2 rounded-full bg-blue-500 shadow-[0_0_8px_#3b82f6] animate-pulse" />
                  <span className="text-[9px] font-black text-blue-400 uppercase tracking-[0.2em] italic">{loading ? 'Syncing...' : 'Real-time Stream Active'}</span>
               </div>
            </div>
            <div className="overflow-x-auto">
               <table className="w-full text-left">
                 <thead>
                   <tr className="bg-white/[0.02] border-b border-white/5">
                     <th className="py-6 px-10 text-[10px] font-black text-slate-500 uppercase tracking-[0.3em] italic">Target Role / Node</th>
                     <th className="py-6 px-4 text-[10px] font-black text-slate-500 uppercase tracking-[0.3em] italic">Phase Date</th>
                     <th className="py-6 px-10 text-[10px] font-black text-slate-500 uppercase tracking-[0.3em] italic">Status</th>
                     <th className="py-6 px-4 text-[10px] font-black text-slate-500 uppercase tracking-[0.3em] italic">Match Score</th>
                     <th className="py-6 px-10 text-right text-[10px] font-black text-slate-500 uppercase tracking-[0.3em] italic">Actions</th>
                   </tr>
                 </thead>
                 <tbody className="px-6">
                   {loading && history.length === 0 ? (
                      <tr>
                        <td colSpan={5} className="py-20 text-center">
                           <Loader2 size={32} className="animate-spin text-blue-500 mx-auto" />
                        </td>
                      </tr>
                   ) : history.length === 0 ? (
                      <tr>
                        <td colSpan={5} className="py-20 text-center text-slate-500 font-black uppercase text-[10px] tracking-[0.3em]">
                           No tailoring jobs found. Use the extension on a job page to get started.
                        </td>
                      </tr>
                   ) : (
                     history.map((item) => (
                       <HistoryItem 
                         key={item.id}
                         role={item.job_title}
                         company={item.company}
                         date={new Date(item.created_at).toLocaleDateString()}
                         status={item.tailored_json ? 'SUCCESS' : 'PROCESSING'}
                         matchScore={item.match_score}
                         onView={() => setPreviewItem(item)}
                         onDownload={() => downloadMarkdown(item)}
                       />
                     ))
                   )}
                 </tbody>
               </table>
            </div>
         </div>
      </div>

      {previewItem && (
        <PreviewModal item={previewItem} onClose={() => setPreviewItem(null)} />
      )}
    </div>
  );
}
