import { useLayoutEffect, useRef } from 'react';
import { Chrome, Shield, Zap, CheckCircle2, ArrowRight, Download, MousePointer2, Layers, Cpu } from 'lucide-react';
import gsap from 'gsap';

export default function ExtensionPage() {
  const containerRef = useRef<HTMLDivElement>(null);

  useLayoutEffect(() => {
    const ctx = gsap.context(() => {
      gsap.from(".reveal-up", {
        y: 20,
        opacity: 0,
        duration: 0.8,
        stagger: 0.08,
        ease: "power2.out"
      });
    }, containerRef);
    return () => ctx.revert();
  }, []);

  return (
    <div ref={containerRef} className="space-y-12 pb-20">
      
      {/* Header Section */}
      <div className="flex flex-col lg:flex-row lg:items-center justify-between gap-12 reveal-up">
        <div className="space-y-6">
          <div className="inline-flex items-center gap-3 px-3 py-1 bg-blue-50 border border-blue-100 rounded-full text-blue-700 text-[10px] font-black uppercase tracking-widest">
            <Chrome size={14} /> Nexus Bridge v2.4
          </div>
          <h1 className="text-5xl lg:text-7xl font-bold tracking-tight text-slate-900 leading-[0.95]">
            Browser <br/> <span className="text-blue-600 italic">Auto-Sync</span>.
          </h1>
          <p className="text-lg text-slate-500 font-medium max-w-lg leading-relaxed">
             Deploy the Anapu Nexus Bridge to your browser. Seamlessly synchronize your neural artifacts with LinkedIn, Greenhouse, and Lever portals in real-time.
          </p>
          <div className="flex flex-col sm:flex-row gap-6 pt-4">
             <button className="btn-primary py-5 px-10 text-xs tracking-widest uppercase shadow-blue-500/20">
                Install for Chrome <Download size={18} />
             </button>
             <button className="btn-secondary py-5 px-10 text-xs tracking-widest uppercase">
                Setup Documentation
             </button>
          </div>
        </div>

        <div className="relative group">
           <div className="absolute inset-0 bg-blue-600/10 blur-[100px] rounded-full opacity-0 group-hover:opacity-100 transition-opacity" />
           <div className="card-premium aspect-square w-[400px] flex items-center justify-center relative overflow-hidden bg-white">
              <div className="absolute top-0 left-0 w-full p-6 border-b border-slate-50 flex items-center justify-between">
                 <div className="flex gap-2">
                    <div className="w-2.5 h-2.5 rounded-full bg-slate-200" />
                    <div className="w-2.5 h-2.5 rounded-full bg-slate-200" />
                    <div className="w-2.5 h-2.5 rounded-full bg-slate-200" />
                 </div>
                 <GlobeIcon />
              </div>
              <div className="space-y-8 text-center px-12">
                 <div className="w-24 h-24 bg-blue-50 rounded-3xl mx-auto flex items-center justify-center text-blue-600 relative">
                    <Shield size={48} />
                    <div className="absolute -bottom-2 -right-2 w-8 h-8 bg-emerald-500 rounded-full border-4 border-white flex items-center justify-center text-white">
                       <CheckCircle2 size={16} />
                    </div>
                 </div>
                 <div className="space-y-2">
                    <div className="text-xs font-bold text-slate-400 uppercase tracking-widest italic">Nexus Link Encryption</div>
                    <div className="text-xl font-bold text-slate-900 uppercase tracking-tight">Proxy Bridge: ACTIVE</div>
                 </div>
              </div>
           </div>
        </div>
      </div>

      {/* Feature Grid */}
      <div className="grid grid-cols-1 md:grid-cols-3 gap-10">
        {[
          { icon: Zap, title: "Real-time Detection", desc: "Instantly detects job portal fields and suggests optimal neural artifact alignment." },
          { icon: MousePointer2, title: "Auto-Populate", desc: "Apply to missions with a single sequence click. Zero manual data entry required." },
          { icon: Layers, title: "Artifact Cycling", desc: "Cycle between multiple professional identities optimized for specific sectors." }
        ].map((f, i) => (
          <div key={i} className="reveal-up card-premium p-10 space-y-8 hover:border-blue-500/30 transition-all bg-white group">
            <div className="w-16 h-16 bg-slate-50 border border-slate-100 rounded-2xl flex items-center justify-center text-blue-600 group-hover:bg-blue-600 group-hover:text-white transition-all duration-500">
               <f.icon size={28} />
            </div>
            <div className="space-y-4">
               <h3 className="text-2xl font-bold text-slate-900 tracking-tight uppercase italic">{f.title}</h3>
               <p className="text-sm text-slate-500 font-medium leading-relaxed">{f.desc}</p>
            </div>
          </div>
        ))}
      </div>

      {/* Integration Banner */}
      <div className="reveal-up card-premium bg-slate-50 border-blue-100 p-12 flex flex-col lg:flex-row items-center justify-between gap-12 group hover:border-blue-200 transition-all">
         <div className="flex items-center gap-8 flex-1">
            <div className="w-20 h-20 bg-white border border-slate-200 rounded-2xl flex items-center justify-center text-blue-600 shadow-xl shadow-blue-500/5">
               <Cpu size={36} />
            </div>
            <div className="space-y-2">
               <h3 className="text-2xl font-bold text-slate-900 tracking-tight uppercase italic">Portal Interoperability</h3>
               <p className="text-sm text-slate-500 font-medium max-w-xl">
                  The Nexus Bridge utilizes an universal portal adaptation layer, ensuring compatibility with <span className="text-slate-900 font-bold">50+ job platforms</span> including complex internal HCM portals.
               </p>
            </div>
         </div>
         <button className="px-10 py-5 bg-blue-600 text-white font-bold rounded-2xl text-[10px] uppercase tracking-widest hover:bg-blue-700 transition-all shadow-xl shadow-blue-600/20 active:scale-[0.98]">
            View Compatibility Map <ArrowRight size={16} />
         </button>
      </div>
    </div>
  );
}

function GlobeIcon() {
  return (
    <div className="flex items-center gap-2 px-3 py-1 bg-emerald-50 border border-emerald-100 rounded-full overflow-hidden">
       <div className="w-2 h-2 rounded-full bg-emerald-500 animate-pulse" />
       <span className="text-[10px] font-bold text-emerald-600 uppercase tracking-widest">Global Sync</span>
    </div>
  );
}
