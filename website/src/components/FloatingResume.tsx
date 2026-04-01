import { useState, useEffect } from 'react';
import { motion, useMotionValue, useSpring, useTransform } from 'framer-motion';
import { Terminal, Sparkles, Code, Globe, Database, ShieldCheck } from 'lucide-react';

const RESUME_CONTENT = {
  name: "ANMOL",
  title: "Principal Neural Architect",
  summary: "Architecting high-performance career artifacts with neural precision. Specializing in visual engineering and scalable AI identity nodes.",
  experience: [
    { role: "Senior Systems Engineer", period: "2024-PRESENT", detail: "Optimized nexus links by 42% using adaptive telemetry." },
    { role: "AI Interface Lead", period: "2022-2024", detail: "Refined the Anapu core engine for elite technical synchronization." }
  ],
  skills: ["React", "Three.js", "Neural Eng", "GSAP", "Rust"]
};

const TypewriterText = ({ text, delay = 0, className = "" }: { text: string, delay?: number, className?: string }) => {
  const [displayText, setDisplayText] = useState("");
  
  useEffect(() => {
    let index = 0;
    const timeout = setTimeout(() => {
      const interval = setInterval(() => {
        if (index <= text.length) {
          setDisplayText(text.slice(0, index));
          index++;
        } else {
          clearInterval(interval);
        }
      }, 30);
      return () => clearInterval(interval);
    }, delay);
    
    return () => clearTimeout(timeout);
  }, [text, delay]);

  return <span className={className}>{displayText}<span className="inline-block w-1.5 h-4 bg-blue-500 animate-pulse ml-0.5 align-middle" /></span>;
};

export default function FloatingResume() {
  // Mouse hover 3D tilt
  const x = useMotionValue(0);
  const y = useMotionValue(0);
  
  const mouseXSpring = useSpring(x, { stiffness: 100, damping: 20 });
  const mouseYSpring = useSpring(y, { stiffness: 100, damping: 20 });

  const rotateX = useTransform(mouseYSpring, [-0.5, 0.5], ["10deg", "-10deg"]);
  const rotateY = useTransform(mouseXSpring, [-0.5, 0.5], ["-10deg", "10deg"]);

  const handleMouseMove = (e: React.MouseEvent) => {
    const rect = e.currentTarget.getBoundingClientRect();
    const width = rect.width;
    const height = rect.height;
    const mouseX = e.clientX - rect.left;
    const mouseY = e.clientY - rect.top;
    
    const xPct = (mouseX / width) - 0.5;
    const yPct = (mouseY / height) - 0.5;
    
    x.set(xPct);
    y.set(yPct);
  };

  const handleMouseLeave = () => {
    x.set(0);
    y.set(0);
  };

  return (
    <motion.div
      className="relative w-full max-w-[480px] aspect-[1/1.4] perspective-3000"
      onMouseMove={handleMouseMove}
      onMouseLeave={handleMouseLeave}
      initial={{ opacity: 0, y: 40 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 1.2, ease: "easeOut" }}
    >
      {/* 3D Floating Container */}
      <motion.div
        style={{ rotateX, rotateY, transformStyle: "preserve-3d" }}
        className="w-full h-full glass-card bg-[#050505]/60 border-white/10 overflow-hidden relative group p-12 space-y-10 shadow-[0_45px_70px_-20px_rgba(0,0,0,0.8)]"
      >
        {/* Animated Scanning Line */}
        <motion.div 
          animate={{ top: ["-10%", "110%"] }}
          transition={{ duration: 4, repeat: Infinity, ease: "linear" }}
          className="absolute left-0 right-0 h-px bg-gradient-to-r from-transparent via-blue-500/40 to-transparent z-20 pointer-events-none"
        />

        {/* Header Section */}
        <div className="space-y-6">
          <div className="flex items-center justify-between">
            <div className="w-12 h-12 rounded-xl bg-blue-500/20 border border-blue-500/30 flex items-center justify-center text-blue-400">
               <Sparkles size={24} className="animate-pulse" />
            </div>
            <div className="text-[10px] font-black text-blue-500 bg-blue-500/5 px-4 py-1.5 rounded-full border border-blue-500/20 uppercase tracking-[0.2em] italic">
               Neural Signal: Active
            </div>
          </div>
          
          <div className="space-y-2">
            <h2 className="text-5xl font-black text-white italic tracking-tighter uppercase leading-none">
              <TypewriterText text={RESUME_CONTENT.name} />
            </h2>
            <p className="text-blue-500 font-black text-xs uppercase tracking-[0.4em]">
              {RESUME_CONTENT.title}
            </p>
          </div>
        </div>

        {/* Summary (AI Writing Animation) */}
        <div className="p-6 bg-white/[0.02] border border-white/5 rounded-2xl relative overflow-hidden group/card shadow-inner">
           <div className="absolute top-0 left-0 w-1 h-full bg-blue-500 shadow-[0_0_15px_#3b82f6]" />
           <p className="text-sm text-slate-400 font-medium leading-relaxed italic">
             <TypewriterText text={RESUME_CONTENT.summary} delay={1000} />
           </p>
        </div>

        {/* Experience List */}
        <div className="space-y-8">
           <h4 className="text-[10px] font-black text-slate-500 uppercase tracking-[0.4em] flex items-center gap-3">
             <Terminal size={12} className="text-blue-500" /> Experience History
           </h4>
           <div className="space-y-6">
             {RESUME_CONTENT.experience.map((exp, i) => (
                <div key={i} className="flex gap-6 group/item relative">
                  <div className="w-px h-full bg-white/5 absolute left-2.5 top-0" />
                  <div className="w-5 h-5 rounded-full bg-[#050505] border-2 border-white/10 flex items-center justify-center z-10 group-hover/item:border-blue-500 transition-colors">
                     <div className="w-1.5 h-1.5 rounded-full bg-blue-500/30 group-hover/item:bg-blue-500 animate-glow" />
                  </div>
                  <div className="space-y-2">
                    <div className="flex items-center gap-3">
                      <span className="text-xs font-black text-white uppercase tracking-tight">{exp.role}</span>
                      <span className="text-[9px] font-black text-slate-600 uppercase tracking-widest">{exp.period}</span>
                    </div>
                    <p className="text-[11px] text-slate-500 font-medium leading-relaxed">
                       <TypewriterText text={exp.detail} delay={2000 + (i * 1500)} />
                    </p>
                  </div>
                </div>
             ))}
           </div>
        </div>

        {/* Skills Nodes */}
        <div className="pt-4 flex flex-wrap gap-2">
           {RESUME_CONTENT.skills.map((skill, i) => (
              <motion.div 
                key={i}
                whileHover={{ scale: 1.1, backgroundColor: "rgba(59,130,246,0.1)" }}
                className="px-4 py-2 rounded-lg bg-white/[0.03] border border-white/5 text-[9px] font-black text-slate-400 uppercase tracking-[0.2em] flex items-center gap-2 hover:border-blue-500/40 hover:text-white transition-all cursor-crosshair shadow-lg"
              >
                 <div className="w-1 h-1 rounded-full bg-blue-500 shadow-[0_0_8px_#3b82f6]" /> {skill}
              </motion.div>
           ))}
        </div>

        {/* Footer/Meta */}
        <div className="absolute bottom-10 left-12 right-12 flex justify-between items-center opacity-30 group-hover:opacity-60 transition-opacity">
           <div className="flex gap-2 items-center">
              <Globe size={12} className="text-blue-500" />
              <span className="text-[8px] font-black text-slate-500 uppercase tracking-widest">Global Protocol Sync</span>
           </div>
           <div className="flex gap-2 items-center">
              <ShieldCheck size={12} className="text-emerald-500" />
              <span className="text-[8px] font-black text-slate-500 uppercase tracking-widest">Secure Node</span>
           </div>
        </div>

        {/* Ambient Glows */}
        <div className="absolute -bottom-20 -right-20 w-64 h-64 bg-blue-500/10 blur-[100px] rounded-full group-hover:bg-blue-500/20 transition-all duration-1000" />
        <div className="absolute -top-20 -left-20 w-48 h-48 bg-indigo-500/5 blur-[80px] rounded-full" />
      </motion.div>
      
      {/* Extra floating bits to fill surrounding space */}
      <motion.div 
        animate={{ y: [0, -40, 0], x: [0, 10, 0] }}
        transition={{ duration: 8, repeat: Infinity, ease: "easeInOut" }}
        className="absolute -top-16 -right-16 w-32 h-32 glass-card border-white/5 flex flex-col items-center justify-center gap-3 p-4 bg-blue-500/5 shadow-2xl"
      >
        <Code size={20} className="text-blue-500/40" />
        <div className="w-full h-1 bg-white/5 rounded-full overflow-hidden">
           <motion.div 
             animate={{ width: ["0%", "100%", "0%"] }}
             transition={{ duration: 3, repeat: Infinity }}
             className="h-full bg-blue-500/30"
           />
        </div>
        <span className="text-[8px] font-black text-slate-600 uppercase tracking-widest text-center">Refining Syntax</span>
      </motion.div>

      <motion.div 
        animate={{ y: [0, 30, 0], x: [0, -15, 0] }}
        transition={{ duration: 6, repeat: Infinity, ease: "easeInOut", delay: 1 }}
        className="absolute -bottom-10 -left-20 glass-card bg-emerald-500/5 border-white/5 p-6 space-y-3 shadow-2xl"
      >
        <div className="flex items-center gap-3">
           <Database size={16} className="text-emerald-500/40" />
           <span className="text-[9px] font-black text-emerald-400 uppercase tracking-widest leading-none">Synapse DB</span>
        </div>
        <div className="flex gap-1.5">
           {[...Array(5)].map((_, i) => (
             <div key={i} className="w-1.5 h-3 bg-emerald-500/20 rounded shadow-inner" />
           ))}
        </div>
      </motion.div>
    </motion.div>
  );
}
