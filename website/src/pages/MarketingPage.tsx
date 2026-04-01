import { useLayoutEffect, useRef } from 'react';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import { ArrowRight, Cpu, Sparkles, Layers, Globe, Plus, Terminal, Code, Database, Github, ShieldCheck, Zap, Star, Quote } from 'lucide-react';
import { Link } from 'react-router-dom';
import DocumentScene from '../components/DocumentScene';
import FloatingResume from '../components/FloatingResume';
import Logo from '../components/Logo';

export default function MarketingPage() {
  const containerRef = useRef<HTMLDivElement>(null);

  useLayoutEffect(() => {
    gsap.registerPlugin(ScrollTrigger);
    
    const ctx = gsap.context(() => {
      // Hero Reveal
      gsap.from(".hero-content > *", {
        y: 60,
        opacity: 0,
        duration: 1.2,
        stagger: 0.15,
        ease: "power4.out"
      });

      // Feature Stagger (ScrollTrigger)
      gsap.from(".feature-card", {
        scrollTrigger: {
          trigger: ".features-grid",
          start: "top 80%",
        },
        y: 40,
        opacity: 0,
        duration: 0.8,
        stagger: 0.1,
        ease: "power2.out"
      });

      // FAQ Stagger
      gsap.from(".faq-item", {
        scrollTrigger: {
          trigger: ".faq-section",
          start: "top 85%",
        },
        x: -20,
        opacity: 0,
        duration: 0.6,
        stagger: 0.1,
        ease: "power2.out"
      });
    }, containerRef);

    return () => ctx.revert();
  }, []);

  return (
    <div ref={containerRef} className="min-h-screen bg-[var(--bg-main)] text-[var(--text-main)] selection:bg-blue-500/30">
      {/* Navigation */}
      <nav className="fixed top-0 w-full z-50 bg-[#050505]/40 backdrop-blur-2xl border-b border-white/5">
        <div className="max-w-7xl mx-auto px-10 h-24 flex items-center justify-between">
          <Logo variant="inverted" className="h-8 w-auto hover:scale-105 transition-transform" />
          <div className="hidden md:flex items-center gap-12">
            {['Strategy', 'Architectures', 'Nodes', 'FAQ'].map((link) => (
              <a key={link} href={`#${link.toLowerCase()}`} className="text-[10px] font-black text-slate-500 uppercase tracking-[0.2em] hover:text-blue-400 transition-colors">
                {link}
              </a>
            ))}
            <Link to="/auth" className="btn-primary py-4 px-10 text-[10px] tracking-[0.2em] uppercase shadow-[0_0_20px_rgba(59,130,246,0.3)]">
              Initialize
            </Link>
          </div>
        </div>
      </nav>

      {/* Hero Section */}
      <section className="relative pt-0 pb-24 overflow-hidden">
        {/* Subtle Background Elements */}
        <div className="absolute top-0 right-0 w-[60vw] h-[60vw] bg-blue-600/10 blur-[150px] rounded-full -translate-y-1/2 translate-x-1/2" />
        <div className="absolute bottom-0 left-0 w-[50vw] h-[50vw] bg-indigo-600/5 blur-[150px] rounded-full translate-y-1/2 -translate-x-1/2" />

        <div className="max-w-7xl mx-auto px-10 grid lg:grid-cols-2 gap-24 items-center">
          <div className="hero-content space-y-12 relative z-10">
            <div className="inline-flex items-center gap-3 px-5 py-2 bg-blue-500/10 border border-blue-500/20 rounded-full text-blue-400 text-[10px] font-black uppercase tracking-[0.3em]">
              <Sparkles size={14} className="animate-pulse" /> Neural Protocol 2.0
            </div>
            
            <h1 className="text-8xl lg:text-9xl font-black tracking-tighter text-white leading-[0.85] uppercase italic">
              Architect <br /> <span className="text-blue-500 not-italic">Your Future</span>.
            </h1>
            
            <p className="text-2xl text-slate-400 font-medium leading-relaxed max-w-xl">
              The high-performance platform for elite engineers. Automate, optimize, and deploy your career artifacts with neural precision.
            </p>

            <div className="flex flex-col sm:flex-row gap-8 pt-6">
              <Link to="/auth" className="btn-primary text-xs px-12 py-6 uppercase tracking-[0.2em] shadow-blue-500/20 hover:scale-105 transition-all">
                Synchronize Profile <ArrowRight size={20} className="ml-3" />
              </Link>
              <button className="btn-secondary bg-white/5 border-white/10 hover:bg-white/10 text-white text-xs px-12 py-6 uppercase tracking-[0.2em]">
                View Protocol
              </button>
            </div>

            <div className="flex items-center gap-12 pt-14 border-t border-white/5">
              <div className="space-y-2">
                 <div className="text-3xl font-black text-white italic tracking-tight">12.4K</div>
                 <div className="text-[9px] font-black text-slate-500 uppercase tracking-[0.2em]">Active Nodes</div>
              </div>
              <div className="w-px h-12 bg-white/5" />
              <div className="space-y-2">
                 <div className="text-3xl font-black text-white italic tracking-tight">96%</div>
                 <div className="text-[9px] font-black text-slate-500 uppercase tracking-[0.2em]">Match Strength</div>
              </div>
              <div className="w-px h-12 bg-white/5" />
              <div className="flex -space-x-4">
                 {[1,2,3,4].map(i => (
                   <div key={i} className="w-12 h-12 rounded-full border-2 border-[#050505] bg-slate-900 flex items-center justify-center shadow-xl">
                      <Globe size={18} className="text-blue-500/50" />
                   </div>
                 ))}
              </div>
            </div>
          </div>

          <div className="relative group flex justify-center lg:justify-end">
            <div className="absolute inset-0 bg-blue-500/5 blur-[100px] rounded-full opacity-0 group-hover:opacity-100 transition-opacity duration-1000" />
            
            {/* The centerpiece: Floating Glass Resume */}
            <div className="relative z-20 w-full max-w-[500px]">
               <FloatingResume />
            </div>

            {/* Background enhancement scene */}
            <DocumentScene />
            
            {/* Overlay Status Card */}
            <div className="absolute -bottom-6 -left-12 glass-card p-8 space-y-4 border-blue-500/20 hidden sm:block animate-bounce-slow z-30 bg-blue-500/5 backdrop-blur-3xl shadow-2xl">
               <div className="flex items-center gap-6">
                  <div className="w-16 h-16 bg-blue-500/20 rounded-2xl flex items-center justify-center text-blue-400 border border-blue-500/30 shadow-[0_0_20px_rgba(59,130,246,0.2)]">
                     <Cpu size={32} />
                  </div>
                  <div className="space-y-1">
                     <div className="text-[10px] font-black text-blue-500 uppercase tracking-[0.3em] italic">Neural Status</div>
                     <div className="text-xl font-black text-white italic tracking-tighter uppercase whitespace-nowrap">+34% Core Efficiency</div>
                  </div>
               </div>
            </div>
          </div>
        </div>
      </section>

      {/* Strategy Section */}
      <section id="strategy" className="pt-24 pb-8 bg-[#080808] relative">
        <div className="absolute inset-0 bg-[radial-gradient(circle_at_bottom_left,rgba(59,130,246,0.05),transparent)]" />
        {/* Neural Grid Pattern */}
        <div className="absolute inset-0 opacity-20 pointer-events-none" 
          style={{ backgroundImage: 'radial-gradient(rgba(59,130,246,0.15) 1px, transparent 1px)', backgroundSize: '40px 40px' }} />
        <div className="max-w-7xl mx-auto px-10 relative z-10">
          <div className="flex flex-col md:flex-row justify-between items-end gap-12 mb-20">
            <div className="space-y-6 max-w-2xl reveal-up">
              <h2 className="text-6xl lg:text-7xl font-black tracking-tighter text-white uppercase italic leading-none">The Core <span className="text-blue-500 not-italic">Strategy</span>.</h2>
              <p className="text-xl text-slate-400 font-medium leading-relaxed italic">Precision-engineered tools to eliminate friction in your elite career progression.</p>
            </div>
            <div className="hidden md:flex gap-4 reveal-up">
               <div className="px-6 py-3 border border-white/5 bg-white/[0.02] rounded-2xl flex items-center gap-3">
                  <div className="w-2 h-2 rounded-full bg-emerald-500 animate-pulse" />
                  <span className="text-[10px] font-black text-slate-500 uppercase tracking-widest leading-none">System Status: Optimal</span>
               </div>
            </div>
          </div>

          {/* Process Flow Architecture */}
          <div className="relative mb-12 reveal-up">
             {/* SVG Connectors Overlay */}
             <svg className="absolute inset-0 w-full h-full hidden lg:block pointer-events-none opacity-20" preserveAspectRatio="none">
                <defs>
                   <linearGradient id="flowGrad" x1="0%" y1="0%" x2="100%" y2="0%">
                      <stop offset="0%" stopColor="#3b82f6" stopOpacity="0" />
                      <stop offset="50%" stopColor="#3b82f6" stopOpacity="1" />
                      <stop offset="100%" stopColor="#3b82f6" stopOpacity="0" />
                   </linearGradient>
                </defs>
                <path d="M 12.5% 50 L 37.5% 50 M 37.5% 50 L 62.5% 50 M 62.5% 50 L 87.5% 50" stroke="url(#flowGrad)" strokeWidth="2" fill="none" strokeDasharray="10 10" />
                {/* Moving Signal Packets */}
                <circle r="3" fill="#3b82f6" className="animate-flow-move">
                   <animateMotion dur="3s" repeatCount="indefinite" path="M 12.5% 50 L 87.5% 50" />
                </circle>
             </svg>
             
             <div className="grid grid-cols-2 lg:grid-cols-4 gap-6 relative z-10">
                {[
                  { label: "Extraction", icon: Database, status: "Analyzing Assets", color: "blue", meta: "Source: PDF/LinkedIn", text: "text-blue-400", bg: "bg-blue-500/10", border: "border-blue-500/20", dot: "bg-blue-500", iconCol: "text-blue-500" },
                  { label: "Synthesis", icon: Sparkles, status: "Neural Phrasing", color: "indigo", meta: "99.8% Optimized", text: "text-indigo-400", bg: "bg-indigo-500/10", border: "border-indigo-500/20", dot: "bg-indigo-500", iconCol: "text-indigo-500" },
                  { label: "Alignment", icon: Layers, status: "Semantic Match", color: "cyan", meta: "Recruiter Signals", text: "text-cyan-400", bg: "bg-cyan-500/10", border: "border-cyan-500/20", dot: "bg-cyan-500", iconCol: "text-cyan-500" },
                  { label: "Deployment", icon: Zap, status: "Nexus Sync", color: "emerald", meta: "System Initialized", text: "text-emerald-400", bg: "bg-emerald-500/10", border: "border-emerald-500/20", dot: "bg-emerald-500", iconCol: "text-emerald-500" }
                ].map((node, i) => (
                  <div key={i} className="group glass-card p-8 rounded-[40px] border-white/5 bg-white/[0.01] hover:bg-white/[0.04] transition-all duration-700 flex flex-col gap-8 relative overflow-hidden">
                     <div className="absolute top-0 right-0 p-6 opacity-5 group-hover:opacity-20 transition-opacity">
                        <node.icon size={64} className={node.iconCol} />
                     </div>
                     <div className="flex items-center justify-between">
                        <div className={`w-14 h-14 rounded-2xl ${node.bg} border ${node.border} flex items-center justify-center ${node.text} group-hover:scale-110 transition-transform duration-700`}>
                           <node.icon size={28} />
                        </div>
                        <div className="text-[9px] font-black text-slate-500 uppercase tracking-widest">{node.meta}</div>
                     </div>
                     <div className="space-y-3">
                        <h4 className="text-2xl font-black text-white italic tracking-tighter uppercase leading-none">{node.label}</h4>
                        <div className="flex items-center gap-2">
                           <div className={`w-1.5 h-1.5 rounded-full ${node.dot} group-hover:animate-ping`} />
                           <span className={`text-[10px] font-bold ${node.text} uppercase tracking-widest`}>{node.status}</span>
                        </div>
                     </div>
                     <div className="pt-6 border-t border-white/5 flex gap-1">
                        {[1,2,3,4,5,6].map(b => (
                           <div key={b} className={`h-1.5 flex-1 ${node.bg} rounded-sm overflow-hidden`}>
                              <div className={`h-full ${node.dot}/40 w-0 group-hover:w-full transition-all duration-[2000ms] ease-out`} />
                           </div>
                        ))}
                     </div>
                  </div>
                ))}
             </div>
          </div>

          {/* System Validation - User Reviews (relocated to fill the void) */}
          <div id="reviews" className="py-20 relative z-10">
            <div className="text-center space-y-8 mb-20 reveal-up">
               <div className="inline-flex items-center gap-3 px-4 py-1.5 bg-blue-500/10 border border-blue-500/20 rounded-full text-blue-500 text-[9px] font-black uppercase tracking-[0.3em]">
                 <ShieldCheck className="w-3 h-3" /> System Validation [ACTIVE]
               </div>
               <h2 className="text-6xl lg:text-7xl font-black tracking-tighter uppercase italic leading-none text-white">The Neural <span className="text-blue-500 not-italic">Consensus</span>.</h2>
               
               {/* 4.8 Avg Rating Bar */}
               <div className="flex flex-col items-center gap-4 pt-10">
                  <div className="flex gap-1.5">
                     {[1,2,3,4,5].map((star, i) => (
                       <Star key={star} size={28} className={i < 4 ? "text-blue-500 fill-blue-500" : "text-blue-500/30 fill-blue-500/10"} />
                     ))}
                  </div>
                  <div className="flex items-center gap-4">
                     <span className="text-5xl font-black italic tracking-tighter text-white">4.8</span>
                     <div className="h-10 w-px bg-white/10" />
                     <div className="text-left">
                        <div className="text-[10px] font-black uppercase tracking-widest text-slate-500">Aggregate Precision</div>
                        <div className="text-xs font-bold text-blue-400 uppercase tracking-tighter">12,400+ Active Syncs</div>
                     </div>
                  </div>
               </div>
            </div>

            <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-10">
              {[
                { name: "Anirudh Sharma", role: "Senior Software Engineer", img: "/avatars/anirudh.png", review: "The neural synthesis engine is a game changer. It captured subtle technical nuances in my work that I didn't even know how to phrase. Absolute precision." },
                { name: "Priyanka Rao", role: "Product Manager", img: "/avatars/priyanka.png", review: "I've never seen signal alignment like this. Anapu correlates your history with recruiter demand so perfectly that the responses are almost immediate." },
                { name: "Rohan Das", role: "DevOps Architect", img: "/avatars/rohan.png", review: "The nexus deployment protocol is flawlessly fast. Managing multiple professional artifacts used to be a chaos; now it's a synchronized elite mission." }
              ].map((user, i) => (
                <div key={i} className="reveal-up p-12 rounded-[56px] bg-white/[0.02] border border-white/5 hover:border-blue-500/30 hover:bg-white/[0.04] transition-all duration-700 group flex flex-col justify-between relative overflow-hidden shadow-2xl">
                   <div className="absolute top-12 right-12 text-blue-500/10 opacity-30 group-hover:opacity-100 transition-opacity">
                      <Quote size={80} />
                   </div>
                   
                   <div className="space-y-10 relative z-10">
                      <div className="flex gap-1">
                         {[1,2,3,4,5].map((star) => (
                           <Star key={star} size={14} className="text-blue-500 fill-blue-500" />
                         ))}
                      </div>
                      <p className="text-xl text-slate-300 font-medium leading-relaxed italic">"{user.review}"</p>
                   </div>

                   <div className="pt-12 border-t border-white/5 flex items-center gap-6 mt-12 relative z-10">
                      <div className="relative">
                         <img src={user.img} alt={user.name} className="w-16 h-16 rounded-2xl object-cover border-2 border-white/10 group-hover:border-blue-500/50 transition-colors" />
                         <div className="absolute -bottom-1 -right-1 w-6 h-6 bg-blue-500 rounded-lg flex items-center justify-center border-2 border-[#080808]">
                            <ShieldCheck className="w-3 h-3 text-white" />
                         </div>
                      </div>
                      <div>
                         <h4 className="text-lg font-black text-white italic uppercase tracking-tight">{user.name}</h4>
                         <div className="text-[10px] font-black text-blue-500/60 uppercase tracking-widest">{user.role}</div>
                      </div>
                   </div>
                </div>
              ))}
            </div>
          </div>

          {/* Neural Sync Telemetry - High Density Transmission Bar */}
          <div className="reveal-up py-4 border-y border-white/5 bg-blue-500/[0.02] flex items-center justify-center gap-12 overflow-hidden mb-12">
            {[
              { label: "LATENCY", value: "0.24ms", color: "text-emerald-400" },
              { label: "NODE_DENSITY", value: "HIGH", color: "text-blue-400" },
              { label: "SIGNAL_LOCK", value: "99.8%", color: "text-indigo-400" },
              { label: "SYNC_PROTOCOL", value: "V2.0.4", color: "text-cyan-400" }
            ].map((stat, i) => (
              <div key={i} className="flex items-center gap-3">
                <div className="w-1.5 h-1.5 rounded-full bg-blue-500/20 flex items-center justify-center">
                  <div className="w-0.5 h-0.5 rounded-full bg-blue-400 shadow-[0_0_5px_#3b82f6]" />
                </div>
                <span className="text-[8px] font-black uppercase tracking-[0.4em] text-slate-500">{stat.label}:</span>
                <span className={`text-[10px] font-black tracking-tighter ${stat.color}`}>{stat.value}</span>
              </div>
            ))}
          </div>

          <div className="features-grid grid md:grid-cols-3 gap-12">
            {[
              { icon: Layers, title: "Neural Parsing", desc: "Our engine deconstructs your history into semantic value nodes for perfect targeting." },
              { icon: Globe, title: "Nexus Bridge", desc: "Direct browser integration that modifies job portals in real-time with your data." },
              { icon: Plus, title: "Artifact Vault", desc: "Manage multiple professional identities optimized for specific mission roles." }
            ].map((f, i) => (
              <div key={i} className="feature-card group p-12 bg-white/[0.02] border border-white/5 rounded-[40px] hover:bg-white/[0.04] hover:border-blue-500/30 hover:shadow-[0_0_40px_rgba(0,0,0,0.5)] transition-all duration-700">
                <div className="w-20 h-20 bg-white/5 rounded-3xl border border-white/10 flex items-center justify-center text-blue-400 mb-10 group-hover:bg-blue-500 group-hover:text-white group-hover:shadow-[0_0_20px_rgba(59,130,246,0.4)] transition-all duration-700">
                  <f.icon size={32} />
                </div>
                <h3 className="text-3xl font-black text-white mb-6 italic tracking-tight uppercase">{f.title}</h3>
                <p className="text-slate-500 leading-relaxed font-medium text-lg">{f.desc}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Dev Corner Section */}

      <section id="nodes" className="pt-8 pb-32 bg-[var(--bg-main)] text-white overflow-hidden relative">
        <div className="absolute top-0 right-0 w-full h-full bg-[radial-gradient(circle_at_50%_-20%,rgba(59,130,246,0.1),transparent)]" />
        
        <div className="max-w-7xl mx-auto px-10 grid md:grid-cols-2 gap-32 items-center relative z-10">
          <div className="space-y-12">
            <div className="inline-flex items-center gap-3 px-5 py-2 bg-blue-500/10 border border-blue-500/20 rounded-full text-blue-400 text-[10px] font-black uppercase tracking-[0.3em]">
              <Terminal size={14} /> Engineer's Terminal
            </div>
            <h2 className="text-7xl font-black tracking-tighter uppercase italic leading-[0.9]">Built for <br/><span className="text-blue-500 not-italic">Maximum Scale</span>.</h2>
            <p className="text-slate-400 text-xl font-medium leading-relaxed max-w-lg">
              We leverage a high-performance neural stack to ensure your data is always optimized, secure, and ready for deployment.
            </p>
            
            <div className="grid grid-cols-2 gap-12 pt-6">
              <div className="space-y-4">
                 <Code className="text-blue-500" size={32} />
                 <h4 className="text-xl font-black uppercase italic tracking-tight">GSAP Core Sync</h4>
                 <p className="text-base text-slate-500 font-medium">Ultra-smooth transition architecture for elite UX feel.</p>
              </div>
              <div className="space-y-4">
                 <Database className="text-blue-400" size={32} />
                 <h4 className="text-xl font-black uppercase italic tracking-tight">Supabase Neural</h4>
                 <p className="text-base text-slate-500 font-medium">Relational reliability for mission-critical career assets.</p>
              </div>
            </div>

            <div className="pt-10">
               <button className="flex items-center gap-6 px-10 py-5 bg-white/5 border border-white/10 rounded-2xl text-[10px] font-black uppercase tracking-[0.3em] hover:bg-white/10 hover:border-blue-500/30 transition-all group">
                 <Github size={20} className="group-hover:text-blue-400 transition-colors" /> View Protocol Stack
               </button>
            </div>
          </div>

          <div className="relative group">
             <div className="absolute inset-0 bg-blue-600/20 blur-[120px] opacity-20 group-hover:opacity-40 transition-opacity duration-1000" />
             <div className="bg-white/5 border border-white/10 rounded-[48px] p-2 shadow-2xl relative overflow-hidden backdrop-blur-xl">
                <div className="bg-[#0c0c0c] rounded-[40px] p-12 space-y-10">
                   <div className="flex gap-3">
                      <div className="w-4 h-4 rounded-full bg-red-500/30 border border-red-500/20" />
                      <div className="w-4 h-4 rounded-full bg-amber-500/30 border border-amber-500/20" />
                      <div className="w-4 h-4 rounded-full bg-blue-500/30 border border-blue-500/20" />
                   </div>
                   <div className="font-mono text-base space-y-6">
                      <div className="text-blue-500/60 font-bold tracking-tight">// INITIALIZING MISSION IDENTITY</div>
                      <div className="text-slate-400 leading-relaxed">
                        <span className="text-blue-400">const</span> identity = <span className="text-amber-500">new</span> <span className="text-indigo-400 font-bold uppercase tracking-tighter">CareerSync</span>({"{ "}
                        <br />&nbsp;&nbsp;subject: <span className="text-emerald-400">'ELITE ARCHITECT'</span>,
                        <br />&nbsp;&nbsp;protocol: <span className="text-emerald-400">'STEALTH'</span>,
                        <br />&nbsp;&nbsp;neural: <span className="text-blue-400">true</span>
                        <br />{"}"});
                      </div>
                      <div className="text-slate-400 leading-relaxed">
                        <span className="text-indigo-400 font-bold">await</span> identity.<span className="text-white font-black underline decoration-blue-500 decoration-2 underline-offset-4">deployArtifact</span>();
                      </div>
                      <div className="pt-8 text-emerald-500 font-black tracking-widest text-[11px] animate-pulse">
                        {">"} SESSION SYNCHRONIZED [COMPLETE]
                      </div>
                   </div>
                </div>
             </div>
          </div>
        </div>
      </section>

      {/* Protocol Architecture Section (Formerly FAQ) */}
      <section id="protocols" className="py-24 bg-[#080808] relative overflow-hidden">
        <div className="absolute inset-0 opacity-10 pointer-events-none" 
          style={{ backgroundImage: 'radial-gradient(rgba(59,130,246,0.1) 1px, transparent 1px)', backgroundSize: '60px 60px' }} />
        <div className="absolute top-0 right-0 w-[40vw] h-[40vw] bg-blue-600/5 blur-[120px] rounded-full -translate-y-1/2 translate-x-1/2" />
        
        <div className="max-w-7xl mx-auto px-10 relative z-10">
          <div className="text-center space-y-8 mb-32 reveal-up">
             <div className="inline-flex items-center gap-3 px-4 py-1.5 bg-blue-500/10 border border-blue-500/20 rounded-full text-blue-500 text-[9px] font-black uppercase tracking-[0.3em]">
               <Terminal size={12} /> System Infrastructure
             </div>
             <h2 className="text-7xl lg:text-8xl font-black tracking-tighter text-white italic uppercase leading-none">The <span className="text-blue-500 not-italic tracking-[-0.1em]">Protocols</span>.</h2>
             <p className="text-xl text-slate-500 font-medium tracking-tight max-w-2xl mx-auto italic">Everything you need to know about the Anapu neural engine infrastructure.</p>
          </div>

          <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-10">
            {[
              { q: "Neural Synthesis", a: "AI-driven phrasing engine for high-signal technical identity creation.", icon: Sparkles, stats: "Latency: 2ms" },
              { q: "Entropy Shield", a: "AES-256 grade encryption for all career artifacts and TLS 1.3 sync.", icon: ShieldCheck, stats: "Cipher: AES-256" },
              { q: "Nexus Latency", a: "Global signal distribution ensuring rapid document synchronization.", icon: Zap, stats: "Sync: 99.9%" },
              { q: "Semantic Mapping", a: "The neural engine correlates artifact nodes with live recruiter signatures.", icon: Layers, stats: "Matches: 12.4K" },
              { q: "Node Sovereignty", a: "Absolute ownership of your career artifacts on the decentralized nexus.", icon: Globe, stats: "Nodes: 48" },
              { q: "Signal Alignment", a: "Ensure 99.8% precision matching with elite technical job portals.", icon: Code, stats: "99.8% Match" }
            ].map((item, i) => (
              <div key={i} className="reveal-up p-10 rounded-[40px] bg-white/[0.02] border border-white/5 hover:border-blue-500/30 hover:bg-white/[0.04] transition-all group relative overflow-hidden flex flex-col justify-between min-h-[340px]">
                 <div className="absolute top-0 right-0 p-8 opacity-10 group-hover:opacity-30 transition-opacity">
                    <item.icon size={80} className="text-blue-500" />
                 </div>
                 
                 <div className="space-y-6 relative z-10">
                   <div className="w-12 h-12 rounded-2xl bg-blue-500/10 border border-blue-500/20 flex items-center justify-center text-blue-400 group-hover:scale-110 transition-transform">
                      <item.icon size={24} />
                   </div>
                   <h4 className="text-2xl font-black text-white italic group-hover:text-blue-400 transition-colors uppercase tracking-tight leading-none">{item.q}</h4>
                   <p className="text-base text-slate-500 leading-relaxed font-medium">{item.a}</p>
                 </div>

                 <div className="pt-8 border-t border-white/5 flex items-center justify-between mt-auto">
                    <span className="text-[9px] font-black text-blue-500/60 uppercase tracking-[0.2em]">{item.stats}</span>
                    <div className="flex gap-1.5">
                       {[1,2,3].map(bit => (
                         <div key={bit} className="w-1 h-3 bg-blue-500/20 rounded shadow-inner" />
                       ))}
                    </div>
                 </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* The Architect's Vision - High-Fidelity Match */}
      <section className="py-24 bg-[var(--bg-main)] relative flex items-center min-h-[900px] overflow-visible">
        {/* Subtle Neural Grid Background */}
        <div className="absolute inset-0 opacity-[0.03] pointer-events-none" 
          style={{ backgroundImage: 'radial-gradient(var(--brand-primary) 1px, transparent 1px)', backgroundSize: '40px 40px' }} />
        <div className="absolute inset-0 bg-[radial-gradient(circle_at_50%_50%,rgba(59,130,246,0.08),transparent)]" />

        <div className="max-w-7xl mx-auto px-10 relative z-10 w-full">
          <div className="relative">
            {/* Left Content - Typography Match */}
            <div className="max-w-2xl space-y-4 mb-20 relative z-20 reveal-up">
              <h2 className="text-7xl lg:text-9xl font-black italic tracking-tighter text-white leading-[0.8] uppercase">
                Built to <br />
                Empower <br />
                <span className="text-blue-500 not-italic">Elite <br /> Engineers.</span>
              </h2>
            </div>

            {/* Central Architect Portrait with Floating HUD */}
            <div className="absolute top-1/2 left-1/2 -translate-x-1/4 -translate-y-[45%] w-full max-w-4xl opacity-90 transition-all z-10">
              <div className="relative h-[750px] w-full flex items-center justify-center">
                {/* Main Photo Container */}
                <div className="relative w-full h-full rounded-[64px] border border-white/5 shadow-2xl overflow-visible">
                   <img 
                      src="/architect_v3.png" 
                      alt="Lead Architect"
                      className="w-full h-full object-contain object-top mix-blend-screen brightness-110 contrast-110 grayscale"
                      style={{ maskImage: 'linear-gradient(to bottom, black 80%, transparent 100%)', WebkitMaskImage: 'linear-gradient(to bottom, black 80%, transparent 100%)' }}
                      onError={(e) => {
                        e.currentTarget.style.display = 'none';
                        const parent = e.currentTarget.parentElement;
                        if (parent) {
                          const placeholder = document.createElement('div');
                          placeholder.className = "w-full h-full bg-slate-900";
                          parent.appendChild(placeholder);
                        }
                      }}
                   />
                   <div className="absolute inset-0 bg-gradient-to-t from-[#050505] via-transparent to-transparent opacity-60" />
                </div>

                {/* Floating Glass Card 1 (Top Right) */}
                <div className="absolute -top-10 -right-10 w-64 aspect-video glass-card p-6 border-white/10 animate-float-slow z-30">
                   <div className="text-[4rem] font-black text-blue-500/10 italic absolute top-0 right-4 select-none">AM</div>
                   <div className="h-px w-full bg-blue-500/20 mb-4" />
                   <div className="space-y-1 text-[8px] font-black text-slate-500 uppercase tracking-widest">
                      <div>// NEURAL_SENSORY_MAP</div>
                      <div>// STATUS: ACTIVE</div>
                   </div>
                </div>

                {/* Floating Glass Card 2 (Bottom Left) */}
                <div className="absolute bottom-10 -left-20 w-64 aspect-video glass-card p-6 border-white/10 animate-float z-30" style={{ animationDelay: '1s' }}>
                   <div className="text-[4rem] font-black text-blue-500/10 italic absolute top-0 right-4 select-none">AM</div>
                   <div className="flex gap-1 mb-4">
                      {[1,2,3,4].map(i => <div key={i} className="w-1 h-3 bg-blue-500/20 rounded-full" />)}
                   </div>
                   <div className="text-[8px] font-black text-slate-500 uppercase tracking-widest">// ARCHIVE_NODE_SYNC</div>
                </div>

                {/* Floating Glass Card 3 (Lead Label - Bottom Right) */}
                <div className="absolute -bottom-6 -right-12 min-w-[320px] glass-card p-8 border-blue-500/30 bg-blue-500/10 shadow-[0_0_50px_rgba(59,130,246,0.2)] z-40">
                   <div className="space-y-4">
                      <div className="inline-flex items-center gap-2 px-3 py-1 bg-blue-500/20 rounded-full text-[8px] font-black text-blue-400 uppercase tracking-widest">
                         <div className="w-1.5 h-1.5 rounded-full bg-blue-400 animate-pulse" /> Lead Architect
                      </div>
                      <div className="text-4xl font-black text-white italic uppercase tracking-tighter leading-none">ANMOL</div>
                      <div className="text-[9px] font-black text-blue-500/60 uppercase tracking-[0.4em]">Nexus Core // ID: 0xFF021A</div>
                   </div>
                </div>
              </div>
            </div>
          </div>

          {/* Bottom Philosophy Text - Centered Match */}
          <div className="mt-24 text-center max-w-3xl mx-auto space-y-4 reveal-up pt-16">
             <p className="text-base text-slate-500 font-medium leading-relaxed max-w-2xl mx-auto uppercase tracking-tighter">
                Hope you enjoy the service. At its core, Anapu is about precision and mission reliability. 
                Every artifact you build here is a node in your career evolution.
             </p>
             <div className="w-24 h-px bg-white/10 mx-auto mt-10" />
          </div>
        </div>
      </section>

      {/* CTA Section */}
      <section className="py-24 px-10">
        <div className="max-w-7xl mx-auto bg-gradient-to-br from-blue-600 to-indigo-700 rounded-[64px] p-24 text-center space-y-12 relative overflow-hidden shadow-[0_40px_100px_rgba(59,130,246,0.25)] border border-white/10">
           <div className="absolute inset-0 bg-[radial-gradient(circle_at_top_right,white,transparent)] opacity-10" />
           <div className="absolute -top-20 -right-20 w-80 h-80 bg-white/20 blur-[100px] rounded-full" />
           
           <div className="relative z-10 space-y-10">
              <h2 className="text-7xl lg:text-8xl font-black text-white tracking-tighter uppercase italic leading-[0.85]">Ready to <br/>Initialize Mission?</h2>
              <p className="text-blue-50 text-2xl font-medium max-w-2xl mx-auto leading-relaxed">
                 Join 12,000+ elite engineers and professionals architecting their future with neural precision.
              </p>
              <div className="flex justify-center pt-8">
                 <Link to="/auth" className="bg-white text-blue-600 px-16 py-7 rounded-[28px] font-black text-sm uppercase tracking-[0.3em] hover:scale-110 transition-all shadow-[0_20px_40px_rgba(0,0,0,0.2)]">
                    Activate Protocol Now
                 </Link>
              </div>
           </div>
        </div>
      </section>

      {/* Footer */}
      <footer className="py-24 border-t border-white/5">
         <div className="max-w-7xl mx-auto px-10 flex flex-col md:flex-row justify-between items-center gap-16">
            <Logo variant="inverted" className="h-7 w-auto transition-all grayscale opacity-40 hover:grayscale-0 hover:opacity-100" />
            <div className="flex gap-12">
               {['Strategy', 'Legal', 'Architectures', 'Nexus'].map(l => (
                 <a key={l} href="#" className="text-[10px] font-black text-slate-600 uppercase tracking-[0.3em] hover:text-blue-500 transition-colors">{l}</a>
               ))}
            </div>
            <div className="text-[9px] font-black text-slate-700 uppercase tracking-[0.4em] italic">
               © 2026 ARCHITECTED BY ANAPU NEURAL NETS.
            </div>
         </div>
      </footer>
    </div>
  );
}
