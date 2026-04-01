import { motion } from 'framer-motion';
import { Sparkles, CheckCircle2, Trophy, Briefcase, MapPin, Mail, Globe } from 'lucide-react';

export default function ResumePreview() {
  
  return (
    <div className="relative w-full max-w-2xl aspect-[3/4] perspective-3000">
      {/* Subtle Professional Glows */}
      <div className="absolute -inset-20 bg-blue-500/5 blur-[120px] rounded-full animate-pulse" />
      
      <motion.div 
        initial={{ rotateX: 10, y: 30, opacity: 0 }}
        animate={{ rotateX: 5, y: 0, opacity: 1 }}
        transition={{ duration: 1, ease: "easeOut" }}
        className="relative h-full w-full bg-white border border-slate-200 rounded-[2px] shadow-2xl overflow-hidden p-16 space-y-10"
      >
        {/* Paper Texture Overlay */}
        <div className="absolute inset-0 opacity-[0.02] pointer-events-none bg-[url('https://www.transparenttextures.com/patterns/natural-paper.png')]" />

        {/* Header - High Contrast */}
        <div className="space-y-6 border-b border-slate-100 pb-10">
          <div className="space-y-1">
             <h2 className="text-3xl font-black tracking-tight text-slate-900 uppercase">Alex Sterling</h2>
             <p className="text-sm font-bold text-blue-600 uppercase tracking-[0.2em]">Senior Product Architect</p>
          </div>
          
          <div className="flex flex-wrap gap-6 text-[10px] font-bold text-slate-400 uppercase tracking-widest">
             <div className="flex items-center gap-2"><Mail size={12} className="text-blue-500" /> alex@sterling.dev</div>
             <div className="flex items-center gap-2"><MapPin size={12} className="text-blue-500" /> San Francisco, CA</div>
             <div className="flex items-center gap-2"><Globe size={12} className="text-blue-500" /> sterling.dev</div>
          </div>
        </div>

        {/* Professional Summary */}
        <div className="space-y-4">
           <div className="flex items-center gap-3 text-[10px] font-bold text-slate-900 uppercase tracking-[0.3em]">
              <Sparkles size={14} className="text-blue-600" /> Professional Summary
           </div>
           <div className="space-y-2">
              <div className="h-2 w-full bg-slate-100 rounded-full" />
              <div className="h-2 w-[95%] bg-slate-100 rounded-full" />
              <div className="h-2 w-[40%] bg-slate-100 rounded-full" />
           </div>
        </div>

        {/* Experience Section */}
        <div className="space-y-8">
           <div className="flex items-center gap-3 text-[10px] font-bold text-slate-900 uppercase tracking-[0.3em]">
              <Briefcase size={14} className="text-blue-600" /> Experience History
           </div>

           <div className="space-y-10">
              {/* Job 1 */}
              <div className="relative pl-8 border-l-2 border-slate-100 space-y-4">
                 <div className="absolute -left-[9px] top-0 w-4 h-4 rounded-full bg-white border-2 border-blue-600 shadow-sm" />
                 <div className="flex justify-between items-start">
                    <div className="space-y-1">
                       <h4 className="text-sm font-bold text-slate-900">Lead Design Systems Architect</h4>
                       <p className="text-[10px] font-bold text-slate-500 uppercase tracking-tight">Stripe • 2024 — Present</p>
                    </div>
                 </div>
                 <div className="space-y-3">
                    <div className="h-2 w-full bg-slate-50 rounded-full" />
                    <div className="h-2 w-[90%] bg-slate-50 rounded-full" />
                    
                    <motion.div 
                      initial={{ opacity: 0, x: -10 }}
                      animate={{ opacity: 1, x: 0 }}
                      transition={{ delay: 0.8 }}
                      className="inline-flex items-center gap-3 px-4 py-2 bg-emerald-50 border border-emerald-100 rounded-lg"
                    >
                       <CheckCircle2 size={12} className="text-emerald-600" />
                       <span className="text-[9px] font-bold text-emerald-700 uppercase tracking-widest">Neural Impact: +42% System Scale Efficiency</span>
                    </motion.div>
                 </div>
              </div>

              {/* Job 2 */}
              <div className="relative pl-8 border-l-2 border-slate-100 space-y-4 opacity-60">
                 <div className="absolute -left-[9px] top-0 w-4 h-4 rounded-full bg-slate-100 border-2 border-slate-200" />
                 <div className="space-y-1">
                    <h4 className="text-sm font-bold text-slate-900">Product Solutions Lead</h4>
                    <p className="text-[10px] font-bold text-slate-500 uppercase tracking-tight">Vercel • 2022 — 2024</p>
                 </div>
                 <div className="h-2 w-[85%] bg-slate-50 rounded-full" />
              </div>
           </div>
        </div>

        {/* Skills Section */}
        <div className="pt-6 border-t border-slate-100">
           <div className="flex items-center gap-3 text-[10px] font-bold text-slate-900 uppercase tracking-[0.3em] mb-6">
              <Trophy size={14} className="text-blue-600" /> Core Competencies
           </div>
           <div className="flex flex-wrap gap-3">
              {['Design Systems', 'React', 'TypeScript', 'GSAP', 'Next.js', 'AI Alignment'].map((skill, i) => (
                <div key={i} className="px-4 py-2 bg-slate-50 border border-slate-100 rounded-md text-[9px] font-bold text-slate-500 uppercase tracking-widest">
                  {skill}
                </div>
              ))}
           </div>
        </div>

      </motion.div>
    </div>
  );
}
