import { useState } from 'react';
import { ArrowRight, Lock, Shield, Github, Globe, CheckCircle2, Mail } from 'lucide-react';
import { supabase } from '../lib/supabase';
import { useNavigate } from 'react-router-dom';
import Logo from '../components/Logo';

export default function AuthPage() {
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState<string | null>(null);
  const navigate = useNavigate();

  const handleAuth = async (e: React.FormEvent, type: 'login' | 'signup') => {
    e.preventDefault();
    setLoading(true);
    setError(null);

    try {
      const { error } = type === 'login' 
        ? await supabase.auth.signInWithPassword({ email, password })
        : await supabase.auth.signUp({ email, password });

      if (error) throw error;
      navigate('/dashboard');
    } catch (err: any) {
      setError(err.message);
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="min-h-screen bg-[#050505] flex items-center justify-center p-8 relative overflow-hidden">
      {/* Dynamic Background Elements */}
      <div className="absolute top-0 right-0 w-[800px] h-[800px] bg-blue-600/10 blur-[160px] rounded-full -translate-y-1/2 translate-x-1/2 animate-pulse" />
      <div className="absolute bottom-0 left-0 w-[600px] h-[600px] bg-indigo-600/10 blur-[160px] rounded-full translate-y-1/2 -translate-x-1/2" />
      <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-full h-full bg-[url('https://grainy-gradients.vercel.app/noise.svg')] opacity-20 pointer-events-none" />

      <div className="w-full max-w-2xl space-y-16 relative z-10">
        {/* Header Section */}
        <div className="text-center space-y-8">
          <div className="flex justify-center mb-10 scale-125">
            <Logo variant="primary" className="h-12 w-auto" />
          </div>
          <div className="inline-flex items-center gap-3 px-5 py-2 bg-blue-500/10 border border-blue-500/20 rounded-full text-blue-400 text-[10px] font-black uppercase tracking-[0.4em] italic">
            <Shield size={14} className="animate-pulse" /> Identity Access Required
          </div>
          <h1 className="text-7xl font-black tracking-tighter text-white italic leading-[0.8] uppercase">
            Initialize <br/><span className="text-blue-500 not-italic">Auth</span>.
          </h1>
          <p className="text-xl text-slate-500 font-medium max-w-md mx-auto leading-relaxed">
             Access your high-performance career vault and secure neural artifacts.
          </p>
        </div>

        {/* Auth Card Interface */}
        <div className="glass-card p-14 bg-white/[0.01] border-white/5 shadow-[0_0_100px_rgba(0,0,0,0.5)]">
          <form className="space-y-8 group/form">
            <div className="space-y-3">
              <label className="text-[10px] font-black text-slate-500 uppercase tracking-[0.3em] italic px-2">Access Node (Email)</label>
              <div className="relative group">
                <Mail className="absolute left-6 top-1/2 -translate-y-1/2 text-slate-600 group-focus-within:text-blue-500 transition-colors" size={20} />
                <input 
                  type="email" 
                  value={email}
                  onChange={(e) => setEmail(e.target.value)}
                  placeholder="name@anapu.ai" 
                  className="w-full pl-16 pr-6 py-5 bg-white/[0.03] border border-white/10 rounded-2xl focus:border-blue-500/50 outline-none transition-all text-base font-black text-white italic tracking-tight placeholder:text-slate-700"
                />
              </div>
            </div>

            <div className="space-y-3">
              <label className="text-[10px] font-black text-slate-500 uppercase tracking-[0.3em] italic px-2">Secure Sequence (Password)</label>
              <div className="relative group">
                <Lock className="absolute left-6 top-1/2 -translate-y-1/2 text-slate-600 group-focus-within:text-blue-500 transition-colors" size={20} />
                <input 
                  type="password" 
                  value={password}
                  onChange={(e) => setPassword(e.target.value)}
                  placeholder="••••••••••••" 
                  className="w-full pl-16 pr-6 py-5 bg-white/[0.03] border border-white/10 rounded-2xl focus:border-blue-500/50 outline-none transition-all text-base font-black text-white italic tracking-tight placeholder:text-slate-700"
                />
              </div>
            </div>

            {error && (
              <div className="p-5 bg-red-500/10 border border-red-500/20 rounded-2xl flex items-center gap-4 text-red-500 text-[10px] font-black uppercase tracking-widest italic">
                <div className="w-2 h-2 rounded-full bg-red-500 animate-pulse shadow-[0_0_10px_#ef4444]" />
                {error}
              </div>
            )}

            <div className="grid grid-cols-1 sm:grid-cols-2 gap-6 pt-6 italic">
              <button 
                onClick={(e) => handleAuth(e, 'login')}
                disabled={loading}
                className="btn-primary py-5 px-10 text-[10px] tracking-[0.3em] uppercase shadow-[0_0_40px_rgba(59,130,246,0.3)] disabled:opacity-50 hover:scale-[1.02] active:scale-[0.98] transition-all"
              >
                {loading ? 'Decrypting...' : 'Sign In'} <ArrowRight size={18} className="ml-2" />
              </button>
              <button 
                onClick={(e) => handleAuth(e, 'signup')}
                disabled={loading}
                className="w-full py-5 px-10 bg-white/5 border border-white/10 rounded-[20px] text-[10px] font-black text-white hover:bg-white/10 hover:border-white/20 transition-all uppercase tracking-[0.3em] disabled:opacity-50"
              >
                Establish Link
              </button>
            </div>
          </form>

          {/* Social Auth Node */}
          <div className="mt-12 pt-12 border-t border-white/5 italic">
            <button className="w-full py-5 px-8 bg-white/[0.02] border border-white/5 rounded-2xl flex items-center justify-center gap-4 text-[10px] font-black text-slate-500 hover:bg-white/5 hover:text-white transition-all uppercase tracking-[0.3em]">
              <Github size={22} className="text-white" /> Continue with Proxy Node
            </button>
          </div>
        </div>

        {/* Footer Meta */}
        <div className="flex flex-col md:flex-row justify-center items-center gap-12 text-[10px] font-black text-slate-600 uppercase tracking-[0.4em] italic reveal-up">
           <div className="flex items-center gap-3"><CheckCircle2 size={16} className="text-emerald-500 shadow-[0_0_10px_#10b981]" /> Encrypted Protocol</div>
           <div className="flex items-center gap-3"><Globe size={16} className="text-blue-500 shadow-[0_0_10px_#3b82f6]" /> Global Anycast Edge</div>
        </div>
      </div>
    </div>
  );
}
