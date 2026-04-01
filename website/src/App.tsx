import { useState, useEffect } from 'react';
import { BrowserRouter as Router, Routes, Route, Link, useLocation, useNavigate } from 'react-router-dom';
import { LayoutDashboard, History, LogOut, Radio, Chrome, Settings, PlusCircle } from 'lucide-react';
import { AnimatePresence, motion } from 'framer-motion';
import DashboardPage from './pages/DashboardPage';
import ResumesPage from './pages/ResumesPage';
import HistoryPage from './pages/HistoryPage';
import ExtensionPage from './pages/ExtensionPage';
import JobMatchesPage from './pages/JobMatchesPage';
import SettingsPage from './pages/SettingsPage';
import AuthPage from './pages/AuthPage';
import MarketingPage from './pages/MarketingPage';
import EntranceExperience from './components/EntranceExperience';
import { supabase } from './lib/supabase';
import Logo from './components/Logo';

const SidebarItem = ({ icon: Icon, label, active, onClick }: { icon: any, label: string, active: boolean, onClick: () => void }) => (
  <button 
    onClick={onClick}
    className={`w-full flex items-center gap-4 px-6 py-4 rounded-xl text-xs font-bold transition-all duration-500 group relative ${
      active 
        ? 'text-white border border-white/10 bg-white/5 shadow-[0_0_20px_rgba(59,130,246,0.15)]' 
        : 'text-slate-500 hover:text-blue-400 hover:bg-white/5'
    }`}
  >
    <Icon size={16} className={`${active ? 'text-blue-400' : 'group-hover:text-blue-400'} transition-all`} />
    <span className="tracking-[0.1em] uppercase">{label}</span>
    {active && (
      <motion.div 
        layoutId="activeGlow"
        className="absolute inset-x-0 -bottom-px h-px bg-gradient-to-r from-transparent via-blue-500 to-transparent opacity-50"
      />
    )}
  </button>
);

function Sidebar({ session, onLogout }: { session: any, onLogout: () => void }) {
  const location = useLocation();
  const navigate = useNavigate();
  const isActive = (path: string) => location.pathname === path;

  return (
    <aside className="w-[300px] hidden lg:flex flex-col border-r border-white/5 bg-[var(--bg-card)]/50 backdrop-blur-3xl relative z-50">
      <div className="p-10 flex flex-col h-full">
        <Link to="/" className="group inline-block mb-10">
          <Logo variant="inverted" className="h-7 w-auto transition-all hover:scale-105" />
        </Link>

        <nav className="space-y-3">
          <SidebarItem icon={LayoutDashboard} label="Neural Dashboard" active={isActive('/dashboard')} onClick={() => navigate('/dashboard')} />
          <SidebarItem icon={PlusCircle} label="Artifact Builder" active={isActive('/resumes')} onClick={() => navigate('/resumes')} />
          <SidebarItem icon={History} label="Deployment History" active={isActive('/history')} onClick={() => navigate('/history')} />
          <SidebarItem icon={Radio} label="Signal Matches" active={isActive('/matches')} onClick={() => navigate('/matches')} />
          <SidebarItem icon={Chrome} label="Nexus Extension" active={isActive('/extension')} onClick={() => navigate('/extension')} />
          <div className="h-px bg-white/5 my-8 mx-4" />
          <SidebarItem icon={Settings} label="System Config" active={isActive('/settings')} onClick={() => navigate('/settings')} />
        </nav>

        <div className="mt-auto space-y-6">
          {/* Nexus Identity Key (Copy for Extension) */}
          <div className="p-6 rounded-2xl bg-slate-900/40 border border-blue-500/10 space-y-3 group hover:border-blue-500/20 transition-all overflow-hidden relative">
            <div className="flex items-center justify-between">
              <div className="flex items-center gap-2">
                <Chrome size={12} className="text-blue-400" />
                <span className="text-[10px] font-black uppercase tracking-widest text-blue-400">Nexus Key</span>
              </div>
              <div className="h-1.5 w-1.5 rounded-full bg-emerald-500 animate-pulse shadow-[0_0_8px_#10b981]" />
            </div>
            
            <div className="relative">
              <div 
                className="w-full bg-black/40 p-3 rounded-lg border border-white/5 text-[9px] font-mono text-slate-300 break-all select-all cursor-pointer hover:bg-black/60 transition-colors"
                title="Click to select all, then Copy"
              >
                {session?.user?.id || 'NO_SESSION_ACTIVE'}
              </div>
              <div className="mt-2 text-[8px] font-bold text-slate-600 uppercase tracking-tight text-center">Copy & Paste in Extension Setup</div>
            </div>
          </div>

          <button onClick={onLogout} className="w-full py-5 bg-white/5 border border-white/10 rounded-2xl text-slate-500 hover:text-red-400 hover:bg-red-500/10 hover:border-red-500/20 text-[9px] font-black uppercase tracking-[0.2em] transition-all flex items-center justify-center gap-3 group">
             Terminate Session <LogOut size={12} className="group-hover:translate-x-1 transition-transform" />
          </button>
        </div>
      </div>
    </aside>
  );
}

function MainApp() {
  const [session, setSession] = useState<any>(null);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    supabase.auth.getSession().then(({ data: { session } }) => {
      setSession(session);
      setLoading(false);
    });

    const {
      data: { subscription },
    } = supabase.auth.onAuthStateChange((_event, session) => {
      setSession(session);
    });

    return () => subscription.unsubscribe();
  }, []);

  // Bridge: Write user identity to localStorage for the Chrome extension
  useEffect(() => {
    if (session?.user?.id) {
      localStorage.setItem('anapu_nexus_id', session.user.id);
      localStorage.setItem('anapu_nexus_email', session.user.email || '');
      // Also dispatch a custom event so the content script picks it up immediately
      window.dispatchEvent(new CustomEvent('anapu-auth-sync', { 
        detail: { userId: session.user.id } 
      }));
    } else {
      localStorage.removeItem('anapu_nexus_id');
      localStorage.removeItem('anapu_nexus_email');
    }
  }, [session]);

  const [showExperience, setShowExperience] = useState(() => {
    return !sessionStorage.getItem('anapu_initialized');
  });

  const handleExperienceComplete = () => {
    sessionStorage.setItem('anapu_initialized', 'true');
    setShowExperience(false);
  };

  if (loading) return null;

  return (
    <Router>
      <AnimatePresence mode="wait">
        {showExperience ? (
          <EntranceExperience key="experience" onComplete={handleExperienceComplete} />
        ) : (
          <Routes>
            <Route path="/" element={<MarketingPage />} />
            <Route 
              path="/*" 
              element={
                !session ? (
                  <AuthPage />
                ) : (
                  <div className="flex min-h-screen bg-[var(--bg-main)] text-[var(--text-main)] selection:bg-blue-500/30 selection:text-blue-400 transition-colors duration-1000">
                    <Sidebar session={session} onLogout={() => supabase.auth.signOut()} />
                    <main className="flex-1 h-screen overflow-y-auto relative p-10 lg:p-20">
                      {/* Ambient Background Glows */}
                      <div className="fixed top-0 right-0 w-[50vw] h-[50vw] bg-blue-600/5 blur-[120px] rounded-full -translate-y-1/2 translate-x-1/2 pointer-events-none" />
                      <div className="fixed bottom-0 left-0 w-[40vw] h-[40vw] bg-indigo-600/5 blur-[120px] rounded-full translate-y-1/2 -translate-x-1/2 pointer-events-none" />
                      
                      <div className="max-w-7xl mx-auto relative z-10">
                        <Routes>
                          <Route path="/dashboard" element={<DashboardPage />} />
                          <Route path="/resumes" element={<ResumesPage />} />
                          <Route path="/history" element={<HistoryPage />} />
                          <Route path="/extension" element={<ExtensionPage />} />
                          <Route path="/matches" element={<JobMatchesPage />} />
                          <Route path="/settings" element={<SettingsPage />} />
                        </Routes>
                      </div>
                    </main>
                  </div>
                )
              } 
            />
          </Routes>
        )}
      </AnimatePresence>
    </Router>
  );
}

export default function App() {
  return (
    <MainApp />
  );
}
