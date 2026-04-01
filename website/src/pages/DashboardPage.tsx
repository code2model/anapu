import { useLayoutEffect, useRef } from 'react';
import { FileText, Zap, TrendingUp, Plus, LayoutDashboard, Search, Bell, Briefcase, Star, Sparkles } from 'lucide-react';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import { Link } from 'react-router-dom';

const StatCard = ({ label, value, icon: Icon, trend, color }: any) => (
  <div className="reveal-up glass-card p-10 flex flex-col gap-10 hover:border-blue-500/30 hover:bg-white/[0.04] transition-all duration-500 group relative overflow-hidden">
    <div className="absolute top-0 right-0 w-32 h-32 bg-blue-500/5 blur-3xl rounded-full translate-x-1/2 -translate-y-1/2 opacity-0 group-hover:opacity-100 transition-opacity" />
    <div className="flex justify-between items-start relative z-10">
      <div className={`p-5 rounded-2xl bg-white/5 border border-white/10 ${color} shadow-lg shadow-black/20 group-hover:scale-110 transition-transform duration-500`}>
        <Icon size={28} />
      </div>
      <div className="flex flex-col items-end gap-1">
         <span className="text-[9px] font-black text-slate-500 uppercase tracking-[0.2em] italic">{label}</span>
         <span className="text-4xl font-black text-white italic tracking-tighter">{value}</span>
      </div>
    </div>
    <div className="flex items-center gap-4 pt-6 border-t border-white/5 relative z-10">
      <div className="flex items-center gap-1.5 text-[9px] font-black text-emerald-400 bg-emerald-500/10 px-3 py-1 rounded-full border border-emerald-500/20 uppercase tracking-widest">
        <TrendingUp size={12} /> {trend}
      </div>
      <span className="text-[9px] font-black text-slate-600 uppercase tracking-[0.2em]">Signal Delta</span>
    </div>
  </div>
);

const RecentActivity = ({ role, company, time, status, score }: any) => (
  <div className="reveal-up dynamic-item flex items-center justify-between p-8 rounded-[32px] bg-white/[0.02] border border-white/5 hover:border-blue-500/30 hover:bg-white/[0.04] hover:shadow-2xl transition-all duration-500 group cursor-pointer relative overflow-hidden">
    <div className="absolute inset-y-0 left-0 w-1 bg-transparent group-hover:bg-blue-500 transition-all duration-500" />
    <div className="flex items-center gap-8 relative z-10">
      <div className="w-16 h-16 rounded-[22px] bg-white/5 border border-white/10 flex items-center justify-center text-blue-400 font-black text-2xl group-hover:bg-blue-500 group-hover:text-white transition-all duration-500 italic shadow-xl">
        {company[0]}
      </div>
      <div className="space-y-1 min-w-0 flex-1">
        <h4 className="text-xl font-black text-white group-hover:text-blue-400 transition-colors tracking-tight uppercase italic truncate">{role}</h4>
        <div className="flex items-center gap-4 text-[9px] font-black text-slate-500 uppercase tracking-[0.2em] truncate">
           <span className="text-slate-300 italic truncate max-w-[120px]">{company}</span>
           <span className="h-1 w-1 rounded-full bg-slate-700 flex-shrink-0" />
           <span className="flex-shrink-0">{time}</span>
        </div>
      </div>
    </div>
    <div className="flex items-center gap-10 relative z-10">
       <div className="text-right space-y-1">
          <div className="text-xs font-black text-blue-500 uppercase tracking-[0.15em] italic">{score}% Match</div>
          <div className="text-[9px] font-black text-slate-600 uppercase tracking-[0.2em]">{status}</div>
       </div>
    </div>
  </div>
);

export default function DashboardPage() {
  const containerRef = useRef<HTMLDivElement>(null);

  // 1. Initial Reveal for static layout (Stats, Welcome, etc.)
  useLayoutEffect(() => {
    gsap.registerPlugin(ScrollTrigger);
    const ctx = gsap.context(() => {
      gsap.from(".reveal-up:not(.dynamic-item)", {
        y: 30,
        opacity: 0,
        duration: 1,
        stagger: 0.1,
        ease: "power4.out"
      });
    }, containerRef);
    return () => ctx.revert();
  }, []); // Run ONLY once on mount

  // 2. Individual ScrollTriggers for dynamic activity list
  useLayoutEffect(() => {
    // Only proceed if activity list might have changed (though dependencies are [])
    // We target existing and new activity items safely
    const ctx = gsap.context(() => {
      gsap.utils.toArray<HTMLElement>(".reveal-up.dynamic-item").forEach((item) => {
        if (item.classList.contains("is-revealed")) return;

        gsap.fromTo(item, 
          { y: 20, opacity: 0 },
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
            duration: 0.6,
            ease: "power3.out"
          }
        );
      });
    }, containerRef);

    return () => ctx.revert();
  }, []);

  return (
    <div ref={containerRef} className="space-y-12 pb-32">
      
      {/* Header Section */}
      <div className="flex flex-col lg:flex-row lg:items-end justify-between gap-12 reveal-up">
        <div className="space-y-6">
          <div className="inline-flex items-center gap-3 px-4 py-2 bg-blue-500/10 border border-blue-500/20 rounded-full text-blue-400 text-[10px] font-black uppercase tracking-[0.3em]">
            <LayoutDashboard size={14} className="animate-pulse" /> Neural Core Status: Online
          </div>
          <h1 className="text-7xl font-black tracking-tighter text-white italic leading-[0.85] uppercase">
            Welcome Back, <br/><span className="text-blue-500 not-italic">Operator</span>.
          </h1>
          <p className="text-xl text-slate-400 font-medium max-w-xl leading-relaxed">
             Your specialized artifact vault is synchronized. System monitoring active for high-signal career nodes.
          </p>
        </div>

        <div className="flex items-center gap-6">
           <button className="p-4 bg-white/5 border border-white/10 rounded-2xl text-slate-400 hover:text-blue-400 hover:border-blue-500/30 transition-all relative group">
              <Search size={22} className="group-hover:scale-110 transition-transform" />
           </button>
           <button className="p-4 bg-white/5 border border-white/10 rounded-2xl text-slate-400 hover:text-blue-400 hover:border-blue-500/30 transition-all relative group">
              <Bell size={22} className="group-hover:scale-110 transition-transform" />
              <div className="absolute top-4 right-4 w-2.5 h-2.5 bg-red-500 rounded-full border-2 border-[#050505] shadow-[0_0_8px_#ef4444]" />
           </button>
           <Link to="/resumes" className="btn-primary py-5 px-10 text-[10px] tracking-[0.2em] uppercase shadow-[0_0_30px_rgba(59,130,246,0.3)] hover:scale-105 transition-all">
              <Plus size={18} className="mr-2" /> Initialize Artifact
           </Link>
        </div>
      </div>

      {/* Stats Cluster */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-10">
        <StatCard label="Artifact Nodes" value="48" icon={FileText} trend="+12.4%" color="text-blue-400" />
        <StatCard label="Neural Syncs" value="12" icon={Zap} trend="+24.8%" color="text-indigo-400" />
        <StatCard label="Avg Match Strength" value="94%" icon={Star} trend="+5.2%" color="text-amber-400" />
        <StatCard label="Interview Pulses" value="6" icon={Briefcase} trend="+18.4%" color="text-emerald-400" />
      </div>

      {/* Main Grid: Artifacts and Matches */}
      <div className="grid lg:grid-cols-4 gap-12">
        
        {/* Column 1: System Status & Quick Actions */}
        <div className="space-y-12">
           <div className="reveal-up glass-card bg-gradient-to-br from-slate-900 to-black border-white/10 p-10 space-y-10 relative overflow-hidden group">
              <div className="absolute top-0 right-0 w-48 h-48 bg-blue-600/10 blur-[80px] rounded-full -translate-y-1/2 translate-x-1/2 group-hover:bg-blue-600/20 transition-all duration-1000" />
              <div className="space-y-2">
                 <h4 className="text-xl font-black uppercase tracking-tighter italic text-white leading-none">Nexus Node</h4>
                 <p className="text-[9px] font-black text-slate-500 uppercase tracking-[0.2em] italic">Chrome Sync</p>
              </div>
              <div className="flex items-center gap-4 p-4 bg-white/5 border border-white/10 rounded-2xl group-hover:border-blue-500/30 transition-all">
                 <div className="w-2.5 h-2.5 rounded-full bg-emerald-500 animate-pulse shadow-[0_0_15px_#10b981]" />
                 <span className="text-[9px] font-black text-emerald-400 uppercase tracking-[0.2em] italic">Active</span>
              </div>
              <button className="w-full py-4 bg-white text-black rounded-xl text-[9px] font-black uppercase tracking-[0.3em] hover:scale-105 transition-all shadow-xl">
                Proxy Node
              </button>
           </div>

           <div className="reveal-up space-y-8">
              <h4 className="text-[10px] font-black text-white uppercase tracking-[0.4em] px-2 italic text-center">Neural Sync Map</h4>
              <div className="aspect-square bg-white/[0.02] border border-white/5 rounded-3xl relative overflow-hidden p-6 flex flex-col justify-between">
                 <div className="absolute inset-0 opacity-10" 
                   style={{ backgroundImage: 'radial-gradient(circle, #3b82f6 1px, transparent 1px)', backgroundSize: '20px 20px' }} />
                 <div className="relative z-10 flex flex-wrap gap-2">
                    {[...Array(16)].map((_, i) => (
                       <div key={i} className={`w-3 h-3 rounded-sm border border-white/10 ${i % 3 === 0 ? 'bg-blue-500/40' : 'bg-white/5 shadow-inner'}`} />
                    ))}
                 </div>
                 <div className="relative z-10 text-[9px] font-black text-slate-600 uppercase tracking-[0.2em] text-center pt-4">
                    Global Pulse Latency: 24ms
                 </div>
              </div>
           </div>
        </div>

        {/* Column 2-3: Main Activity List (Center) */}
        <div className="lg:col-span-2 space-y-12">
          <div className="flex items-center justify-between reveal-up pl-1">
            <h3 className="text-4xl font-black text-white tracking-tighter uppercase italic">Recent <span className="text-blue-500 not-italic">Deployments</span>.</h3>
            <button className="text-[10px] font-black text-slate-500 uppercase tracking-[0.3em] hover:text-blue-400 transition-colors">View All Signals</button>
          </div>
          
          <div className="space-y-6">
             <RecentActivity role="Senior Neural Architect" company="Google" time="2 HOURS" status="Deployed" score="96" />
             <RecentActivity role="AI Product Lead" company="Meta" time="1 DAY" status="Pulse Detected" score="84" />
             <RecentActivity role="Principal UX Engineer" company="NVIDIA" time="3 DAYS" status="Optimized" score="92" />
             <RecentActivity role="Systems Architect" company="Vercel" time="1 WEEK" status="Finalized" score="88" />
             <RecentActivity role="Lead DevOps Node" company="Stripe" time="2 WEEKS" status="Synchronized" score="94" />
          </div>
        </div>

        {/* Column 4: Personal Section & Telemetry */}
        <div className="space-y-12">
           <div className="reveal-up glass-card bg-blue-500/5 border-blue-500/20 p-10 space-y-8 relative overflow-hidden group">
              <div className="absolute top-0 right-0 w-32 h-32 bg-blue-500/10 blur-[60px] rounded-full -translate-y-1/2 translate-x-1/2" />
              <div className="flex items-center gap-4">
                 <div className="w-10 h-10 rounded-full bg-blue-500/20 flex items-center justify-center text-blue-400 border border-blue-500/30">
                    <Sparkles size={20} />
                 </div>
                 <div className="space-y-0.5">
                    <h4 className="text-[11px] font-black uppercase tracking-[0.3em] text-white italic">Creator's Dispatch</h4>
                    <p className="text-[9px] font-black text-blue-500/60 uppercase tracking-[0.2em]">Priority Secure Channel</p>
                 </div>
              </div>
              <p className="text-sm text-slate-300 leading-relaxed font-medium italic">
                "Operator, hope you enjoy the service. We're constantly refining the neural engine for your success. Thanks for visiting the Nexus."
              </p>
              <div className="flex items-center justify-between pt-4 border-t border-white/5">
                 <span className="text-[9px] font-black text-slate-500 uppercase tracking-[0.2em]">Auth: ANMOL</span>
                 <div className="flex gap-2">
                    <div className="w-1 h-1 rounded-full bg-blue-500" />
                    <div className="w-1 h-1 rounded-full bg-blue-500/50" />
                    <div className="w-1 h-1 rounded-full bg-blue-500/20" />
                 </div>
              </div>
           </div>

           <div className="reveal-up space-y-10">
              <h4 className="text-[11px] font-black text-white uppercase tracking-[0.4em] px-2 italic">System Telemetry</h4>
              <div className="space-y-4">
                 {[
                   { msg: "Artifact #4 updated", time: "12:04" },
                   { msg: "New Match: Stripe", time: "09:42" },
                   { msg: "Sync freq: 4Hz", time: "Yesterday" }
                 ].map((log, i) => (
                    <div key={i} className="flex gap-6 items-center p-6 bg-white/[0.02] border border-white/5 rounded-3xl group hover:border-blue-500/30 hover:bg-white/[0.04] transition-all">
                       <div className="text-[10px] font-black text-blue-500 bg-blue-500/10 border border-blue-500/20 rounded-lg px-3 py-1 italic">{log.time}</div>
                       <p className="text-[10px] font-black text-slate-500 group-hover:text-slate-200 transition-colors uppercase tracking-[0.1em]">{log.msg}</p>
                    </div>
                 ))}
              </div>
           </div>
        </div>
      </div>

    </div>
  );
}
