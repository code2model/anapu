import { useLayoutEffect, useRef } from 'react';
import { Shield, User, Zap, Lock, Globe, Save, Search, CheckCircle2 } from 'lucide-react';
import gsap from 'gsap';

const SettingsSection = ({ title, icon: Icon, children }: any) => (
  <div className="reveal-up space-y-8">
    <div className="flex items-center gap-5 px-2">
      <div className="p-3 bg-blue-500/10 text-blue-400 rounded-2xl border border-blue-500/20 shadow-[0_0_15px_rgba(59,130,246,0.1)]">
        <Icon size={22} />
      </div>
      <h3 className="text-3xl font-black text-white tracking-tighter uppercase italic leading-none">{title}</h3>
    </div>
    <div className="glass-card p-12 bg-white/[0.01] border-white/5 space-y-10 relative overflow-hidden group hover:border-blue-500/20 transition-all duration-500">
      <div className="absolute top-0 right-0 w-32 h-32 bg-blue-600/5 blur-3xl rounded-full opacity-0 group-hover:opacity-100 transition-opacity" />
      {children}
    </div>
  </div>
);

const Toggle = ({ label, desc, active }: any) => (
  <div className="flex items-center justify-between py-4 group/toggle cursor-pointer">
    <div className="space-y-1.5">
      <div className="text-lg font-black text-white group-hover/toggle:text-blue-400 transition-colors uppercase tracking-tight italic">{label}</div>
      <div className="text-[10px] font-black text-slate-500 uppercase tracking-[0.2em] italic">{desc}</div>
    </div>
    <button className={`w-16 h-8 rounded-full transition-all relative border ${active ? 'bg-blue-600 border-blue-400' : 'bg-white/5 border-white/10 opacity-50'}`}>
       <div className={`absolute top-1 w-5 h-5 bg-white rounded-full transition-all shadow-[0_0_10px_rgba(255,255,255,0.5)] ${active ? 'right-1.5' : 'left-1.5'}`} />
    </button>
  </div>
);

export default function SettingsPage() {
  const containerRef = useRef<HTMLDivElement>(null);

  useLayoutEffect(() => {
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
  }, []);

  return (
    <div ref={containerRef} className="space-y-20 pb-32 max-w-5xl">
      
      {/* Header Section */}
      <div className="flex flex-col lg:flex-row lg:items-end justify-between gap-12 reveal-up">
        <div className="space-y-6">
          <div className="inline-flex items-center gap-3 px-4 py-2 bg-blue-500/10 border border-blue-500/20 rounded-full text-blue-400 text-[10px] font-black uppercase tracking-[0.3em]">
            <Zap size={14} className="animate-pulse" /> System Configuration
          </div>
          <h1 className="text-7xl font-black tracking-tighter text-white italic leading-[0.85] uppercase">
            User <br/><span className="text-blue-500 not-italic">Settings</span>.
          </h1>
          <p className="text-xl text-slate-400 font-medium max-w-xl leading-relaxed">
             Configure your professional protocol, neural sync frequency, and global encryption parameters.
          </p>
        </div>

        <button className="btn-primary py-5 px-12 text-[10px] tracking-[0.3em] uppercase flex items-center gap-4 reveal-up italic shadow-[0_0_30px_rgba(59,130,246,0.3)] hover:scale-105 transition-all">
           <Save size={20} /> Commit Changes
        </button>
      </div>

      <div className="space-y-16">
        {/* Profile Identity */}
        <SettingsSection title="Identity" icon={User}>
           <div className="grid md:grid-cols-2 gap-10">
              <div className="space-y-3">
                 <label className="text-[10px] font-black text-slate-500 uppercase tracking-[0.3em] italic">Display Name</label>
                 <input type="text" defaultValue="Alex Sterling" className="w-full px-6 py-4 bg-white/[0.03] border border-white/10 rounded-2xl focus:border-blue-500/50 outline-none text-base font-black text-white italic tracking-tight transition-all" />
              </div>
              <div className="space-y-3">
                 <label className="text-[10px] font-black text-slate-500 uppercase tracking-[0.3em] italic">Primary Sector</label>
                 <input type="text" defaultValue="Neural Engineering" className="w-full px-6 py-4 bg-white/[0.03] border border-white/10 rounded-2xl focus:border-blue-500/50 outline-none text-base font-black text-white italic tracking-tight transition-all" />
              </div>
           </div>
        </SettingsSection>

        {/* Security Sequence */}
        <SettingsSection title="Security" icon={Lock}>
           <div className="space-y-8 divide-y divide-white/5">
              <Toggle label="Biometric Encryption" desc="Enable hardware-level identity verification for artifact deployment." active={true} />
              <Toggle label="Neural Masking" desc="Anonymize your baseline identity until a high-order match is confirmed." active={false} />
              <div className="pt-10">
                 <button className="flex items-center gap-4 text-red-500 text-[10px] font-black uppercase tracking-[0.3em] hover:bg-red-500/10 px-6 py-3 rounded-xl transition-all border border-transparent hover:border-red-500/30 italic">
                    <Shield size={18} /> Reset Auth Token
                 </button>
              </div>
           </div>
        </SettingsSection>

        {/* Sync Node Configuration */}
        <SettingsSection title="Nexus Sync" icon={Globe}>
           <div className="space-y-10">
              <div className="space-y-3">
                 <label className="text-[10px] font-black text-slate-500 uppercase tracking-[0.3em] italic">Sync Frequency (Neural Hz)</label>
                 <div className="relative">
                    <select className="w-full px-6 py-4 bg-white/[0.03] border border-white/10 rounded-2xl focus:border-blue-500/50 outline-none text-base font-black text-white italic tracking-tight appearance-none transition-all cursor-pointer">
                       <option>High Priority (Real-time)</option>
                       <option>Standard Sequence (12h)</option>
                       <option>Passive Mode (Weekly)</option>
                    </select>
                    <div className="absolute right-6 top-1/2 -translate-y-1/2 pointer-events-none text-slate-500 italic text-[10px] font-black uppercase">Click to Select</div>
                 </div>
              </div>
              <Toggle label="Market Signal Notifications" desc="Real-time alert sequence for matches over 90%." active={true} />
           </div>
        </SettingsSection>

        {/* Danger Zone */}
        <div className="reveal-up p-12 border-2 border-dashed border-red-500/20 rounded-[48px] bg-red-500/[0.02] space-y-8 relative overflow-hidden group">
           <div className="absolute inset-0 bg-red-500/[0.02] opacity-0 group-hover:opacity-100 transition-opacity" />
           <div className="space-y-3 relative z-10">
              <h4 className="text-3xl font-black text-red-500 uppercase tracking-tighter italic leading-none">Purge Sequence</h4>
              <p className="text-lg text-slate-500 font-medium tracking-tight leading-relaxed max-w-2xl">
                 Permanently delete all neural artifacts, mission logs, and identity nodes. This action is irreversible.
              </p>
           </div>
           <button className="px-12 py-5 bg-red-600 text-white font-black rounded-[20px] text-[10px] uppercase tracking-[0.3em] hover:bg-red-500 hover:scale-105 transition-all shadow-[0_0_30px_rgba(239,68,68,0.2)] italic relative z-10">
              Initialize Purge
           </button>
        </div>

      </div>

      {/* Footer Branding */}
      <div className="flex flex-col md:flex-row justify-center items-center gap-12 text-[10px] font-black text-slate-600 uppercase tracking-[0.4em] reveal-up pt-10 italic">
         <div className="flex items-center gap-3"><CheckCircle2 size={16} className="text-emerald-500 shadow-[0_0_10px_#10b981]" /> End-to-End Encrypted</div>
         <div className="flex items-center gap-3"><Search size={16} className="text-blue-500 shadow-[0_0_10px_#3b82f6]" /> Audit Log Available</div>
      </div>

    </div>
  );
}
