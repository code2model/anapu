import { useState, useLayoutEffect, useRef } from 'react';
import { MapPin, DollarSign, Search, SlidersHorizontal, Bell, ArrowRight, Target, Orbit } from 'lucide-react';
import gsap from 'gsap';

const MatchCard = ({ company, role, location, salary, score, tags }: any) => (
  <div className="reveal-up glass-card group hover:border-blue-500/30 overflow-hidden relative flex flex-col justify-between h-full bg-white/[0.02] p-10 border-white/5 transition-all duration-500">
    <div className="absolute top-8 right-8 z-20">
       <div className="w-20 h-20 rounded-full bg-blue-500/10 text-blue-400 border border-blue-500/20 flex flex-col items-center justify-center font-black italic leading-none group-hover:scale-110 group-hover:bg-blue-600 group-hover:text-white transition-all shadow-[0_0_20px_rgba(59,130,246,0.1)] group-hover:shadow-[0_0_30px_rgba(59,130,246,0.4)]">
          <span className="text-2xl">{score}%</span>
          <span className="text-[8px] uppercase tracking-[0.2em] mt-1 italic">Match</span>
       </div>
    </div>

    <div className="space-y-10 relative z-10">
      <div className="w-16 h-16 rounded-2xl bg-white/5 border border-white/10 flex items-center justify-center text-blue-400 font-black text-2xl group-hover:bg-blue-500 group-hover:text-white transition-all shadow-2xl italic">
        {company[0]}
      </div>

      <div className="space-y-4">
        <h4 className="text-3xl font-black text-white group-hover:text-blue-400 transition-colors leading-none uppercase tracking-tighter italic">{role}</h4>
        <div className="flex flex-wrap items-center gap-6 text-[10px] text-slate-500 font-black uppercase tracking-[0.2em] italic">
           <span className="text-slate-300">{company}</span>
           <div className="flex items-center gap-2"><MapPin size={12} className="text-blue-500" /> {location}</div>
           <div className="flex items-center gap-2"><DollarSign size={12} className="text-emerald-500" /> {salary}</div>
        </div>
      </div>

      <div className="flex flex-wrap gap-3 pt-8 border-t border-white/5">
        {tags.map((tag: string, i: number) => (
          <span key={i} className="px-4 py-1.5 bg-white/5 border border-white/10 rounded-full text-[9px] font-black text-slate-400 uppercase tracking-[0.2em] italic">{tag}</span>
        ))}
      </div>
    </div>

    <div className="mt-12 relative z-10 transition-transform duration-500 group-hover:translate-y-[-4px]">
      <button className="btn-primary w-full py-5 text-[10px] uppercase tracking-[0.3em] shadow-[0_0_30px_rgba(59,130,246,0.2)] hover:shadow-[0_0_40px_rgba(59,130,246,0.4)] active:scale-[0.98] transition-all italic">
         Optimize Sequence <ArrowRight size={18} className="ml-2" />
      </button>
    </div>
    
    <div className="absolute inset-x-0 bottom-0 h-1 bg-gradient-to-r from-transparent via-blue-500/20 to-transparent opacity-0 group-hover:opacity-100 transition-opacity" />
  </div>
);

export default function JobMatchesPage() {
  const [loading, setLoading] = useState(true);
  const containerRef = useRef<HTMLDivElement>(null);

  useLayoutEffect(() => {
    const timer = setTimeout(() => setLoading(false), 500);
    return () => clearTimeout(timer);
  }, []);

  useLayoutEffect(() => {
    if (!loading) {
      const ctx = gsap.context(() => {
        gsap.from(".reveal-up", {
          y: 40,
          opacity: 0,
          duration: 1,
          stagger: 0.1,
          ease: "power4.out"
        });
      }, containerRef);
      return () => ctx.revert();
    }
  }, [loading]);

  return (
    <div ref={containerRef} className="space-y-20 pb-32">
      
      {/* Header Section */}
      <div className="flex flex-col lg:flex-row lg:items-end justify-between gap-12 reveal-up">
        <div className="space-y-6">
          <div className="inline-flex items-center gap-3 px-4 py-2 bg-blue-500/10 border border-blue-500/20 rounded-full text-blue-400 text-[10px] font-black uppercase tracking-[0.3em]">
            <Target size={14} className="animate-pulse" /> Neural Alignment Priority
          </div>
          <h1 className="text-7xl font-black tracking-tighter text-white italic leading-[0.85] uppercase">
            Job <br/><span className="text-blue-500 not-italic">Matches</span>.
          </h1>
          <p className="text-xl text-slate-400 font-medium max-w-xl leading-relaxed">
             High-order career matching. Every role is benchmarked against your secure identity to ensure maximum professional growth.
          </p>
        </div>

        <div className="flex items-center gap-4 bg-white/[0.02] border border-white/5 p-2 rounded-[24px] reveal-up shrink-0 italic">
           <button className="px-8 py-4 bg-blue-600 shadow-xl text-white font-black text-[10px] uppercase tracking-[0.3em] rounded-2xl transition-all">All Nodes</button>
           <button className="px-8 py-4 text-slate-500 font-black text-[10px] uppercase tracking-[0.3em] rounded-2xl hover:text-white transition-all">Priority</button>
           <button className="px-8 py-4 text-slate-500 font-black text-[10px] uppercase tracking-[0.3em] rounded-2xl hover:text-white transition-all">Archive</button>
        </div>
      </div>

      {/* Search & Utility Bar */}
      <div className="flex flex-col md:flex-row items-center justify-between gap-10 reveal-up border-y border-white/5 py-12">
        <div className="relative w-full md:w-[480px] group">
          <Search className="absolute left-6 top-1/2 -translate-y-1/2 text-slate-500 group-focus-within:text-blue-400 transition-colors" size={20} />
          <input 
            type="text" 
            placeholder="Search matching nodes by sector..."
            className="w-full pl-16 pr-6 py-5 bg-white/[0.02] border border-white/10 rounded-2xl focus:border-blue-500/50 focus:bg-white/[0.04] outline-none transition-all text-white font-medium placeholder:text-slate-600 italic tracking-tight"
          />
        </div>
        <div className="flex gap-6">
           <button className="p-5 bg-white/5 border border-white/10 rounded-2xl text-slate-500 hover:text-blue-400 hover:border-blue-500/30 transition-all group">
              <SlidersHorizontal size={24} className="group-hover:scale-110 transition-transform" />
           </button>
           <button className="p-5 bg-white/5 border border-white/10 rounded-2xl text-slate-500 hover:text-blue-400 hover:border-blue-500/30 transition-all relative group">
              <Bell size={24} className="group-hover:scale-110 transition-transform" />
              <div className="absolute top-5 right-5 w-2.5 h-2.5 bg-red-500 rounded-full border-2 border-[#050505] shadow-[0_0_10px_#ef4444]" />
           </button>
        </div>
      </div>

      {/* Main Grid */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-12">
        {loading ? (
          [1,2,3,4,5,6].map(i => (
            <div key={i} className="h-[500px] rounded-[40px] bg-white/[0.02] animate-pulse border border-white/5" />
          ))
        ) : (
          <>
            <MatchCard 
              company="Google" 
              role="Senior Neural Architect" 
              location="MOUNTAIN VIEW" 
              salary="$180K - $240K" 
              score="96" 
              tags={['React', 'GSAP', 'Next.js']}
            />
            <MatchCard 
              company="OpenAI" 
              role="Neural UX Engineer" 
              location="SAN FRANCISCO" 
              salary="$200K - $310K" 
              score="94" 
              tags={['AI/ML', 'Design Systems', 'Python']}
            />
            <MatchCard 
              company="Vercel" 
              role="DX Solutions Lead" 
              location="REMOTE" 
              salary="$160K - $220K" 
              score="88" 
              tags={['Frontend', 'Edge Networking']}
            />
            <MatchCard 
              company="Stripe" 
              role="Systems Product Lead" 
              location="HYBRID, NY" 
              salary="$190K - $260K" 
              score="92" 
              tags={['Product', 'APIs', 'Finance']}
            />
            <MatchCard 
              company="Airbnb" 
              role="Experience Director" 
              location="REMOTE" 
              salary="$210K - $290K" 
              score="85" 
              tags={['UI/UX', 'Strategy']}
            />
            <MatchCard 
              company="Netflix" 
              role="Delivery Architect" 
              location="LOS GATOS, CA" 
              salary="$400K+ TC" 
              score="82" 
              tags={['Backend', 'Performance']}
            />
          </>
        )}
      </div>

      {/* Predictive Analytics Panel */}
      <div className="reveal-up glass-card bg-gradient-to-br from-slate-900 to-black border-white/10 p-16 flex flex-col lg:flex-row items-center gap-16 relative overflow-hidden group">
         <div className="absolute inset-0 bg-blue-500/[0.03] opacity-0 group-hover:opacity-100 transition-opacity pointer-events-none" />
         <div className="w-24 h-24 rounded-full bg-blue-600 text-white flex items-center justify-center shrink-0 shadow-[0_0_40px_rgba(59,130,246,0.4)] relative z-10 group-hover:scale-110 transition-transform">
            <Orbit size={48} className="animate-spin-slow" />
         </div>
         <div className="space-y-4 flex-1 relative z-10">
            <h3 className="text-4xl font-black tracking-tighter text-white italic uppercase leading-none">Expanding Horizon.</h3>
            <p className="text-lg text-slate-400 font-medium leading-relaxed max-w-3xl">
               Anapu is currently scanning <span className="text-white font-black italic">12,402 MISSION NODES</span> in your sector. Enable Market Signal for real-time synchronization when matches exceed 90%.
            </p>
         </div>
         <div className="relative z-10">
            <button className="btn-primary px-12 py-5 text-[10px] uppercase tracking-[0.3em] shadow-[0_0_30px_rgba(59,130,246,0.3)] hover:scale-105 transition-all italic">Enable Market Signal</button>
         </div>
      </div>
    </div>
  );
}
