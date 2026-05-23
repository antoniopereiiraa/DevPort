
import React, { useState, useEffect, useCallback } from 'react';
import Navbar from './components/Navbar';
import Home from './pages/Home';
import About from './pages/About';
import Projects from './pages/Projects';
import Certificates from './pages/Certificates';
import Contact from './pages/Contact';
import AdminLogin from './pages/AdminLogin';
import AdminDashboard from './pages/AdminDashboard';
import ProjectDetailView from './pages/ProjectDetailView';
import { supabase, isSupabaseConfigured } from './lib/supabase';
import { AuthUser } from './types';
import { Github, Linkedin, Mail } from 'lucide-react';
import BackgroundDecor from './components/BackgroundDecor';
import MobileBottomNav from './components/MobileBottomNav';

export type ThemeMode = 'light' | 'dark' | 'system';

const App: React.FC = () => {
  const [activeTab, setActiveTab] = useState('home');
  const [selectedProjectId, setSelectedProjectId] = useState<string | null>(null);
  const [themeMode, setThemeMode] = useState<ThemeMode>(() => (localStorage.getItem('theme-mode') as ThemeMode) || 'system');
  const [user, setUser] = useState<AuthUser>(null);
  const [loadingAuth, setLoadingAuth] = useState(true);

  const applyTheme = useCallback((mode: ThemeMode) => {
    const root = window.document.documentElement;
    const isDark =
      mode === 'dark' ||
      (mode === 'system' && window.matchMedia('(prefers-color-scheme: dark)').matches);

    root.classList.toggle('dark', isDark);
    root.style.colorScheme = isDark ? 'dark' : 'light';
  }, []);

  useEffect(() => {
    applyTheme(themeMode);
    localStorage.setItem('theme-mode', themeMode);
  }, [themeMode, applyTheme]);

  useEffect(() => {
    if (themeMode !== 'system') return;

    const mq = window.matchMedia('(prefers-color-scheme: dark)');
    const onChange = () => applyTheme('system');
    mq.addEventListener('change', onChange);
    return () => mq.removeEventListener('change', onChange);
  }, [themeMode, applyTheme]);

  useEffect(() => {
    const handleHashChange = () => {
      const hash = window.location.hash.replace('#/', '');
      const validTabs = ['home', 'about', 'projects', 'certificates', 'contact', 'admin'];
      
      if (hash.startsWith('project/')) {
        const id = hash.split('/')[1];
        setSelectedProjectId(id);
        setActiveTab('project-details');
      } else if (validTabs.includes(hash)) {
        setActiveTab(hash);
        setSelectedProjectId(null);
      } else {
        setActiveTab('home');
        setSelectedProjectId(null);
      }
      window.scrollTo({ top: 0, behavior: 'smooth' });
    };

    handleHashChange();
    window.addEventListener('hashchange', handleHashChange);
    return () => window.removeEventListener('hashchange', handleHashChange);
  }, []);

  useEffect(() => {
    if (isSupabaseConfigured && supabase) {
      supabase.auth.getSession().then(({ data: { session } }) => {
        if (session) setUser({ id: session.user.id, email: session.user.email || '' });
      }).finally(() => setLoadingAuth(false));

      const { data: { subscription } } = supabase.auth.onAuthStateChange((_event, session) => {
        setUser(session ? { id: session.user.id, email: session.user.email || '' } : null);
      });
      return () => subscription.unsubscribe();
    } else {
      setLoadingAuth(false);
    }
  }, []);

  const renderContent = () => {
    if (activeTab === 'admin') {
      return user ? <AdminDashboard user={user} setActiveTab={(tab) => window.location.hash = `#/${tab}`} /> : <AdminLogin onLoginSuccess={() => window.location.hash = '#/admin'} />;
    }

    if (activeTab === 'project-details' && selectedProjectId) {
      return <ProjectDetailView id={selectedProjectId} onBack={() => window.location.hash = '#/projects'} />;
    }

    switch (activeTab) {
      case 'home': return <Home setActiveTab={(tab) => window.location.hash = `#/${tab}`} />;
      case 'about': return <About />;
      case 'projects': return <Projects />;
      case 'certificates': return <Certificates />;
      case 'contact': return <Contact />;
      default: return <Home setActiveTab={(tab) => window.location.hash = `#/${tab}`} />;
    }
  };

  if (loadingAuth) {
    return (
      <div className="h-screen w-screen flex flex-col items-center justify-center relative">
        <BackgroundDecor />
        <div className="glass-strong rounded-3xl p-10 flex flex-col items-center animate-scaleIn">
          <div className="w-12 h-12 border-4 border-blue-600 border-t-transparent rounded-full animate-spin" />
          <p className="mt-4 text-slate-600 dark:text-slate-400 font-medium text-sm">Validando acesso...</p>
        </div>
      </div>
    );
  }

  const showMobileBottomNav = !['admin'].includes(activeTab);

  return (
    <div className={`min-h-screen flex flex-col transition-colors duration-500 relative ${showMobileBottomNav ? 'has-mobile-bottom-nav' : ''}`}>
      <BackgroundDecor />
      <Navbar activeTab={activeTab} setActiveTab={(tab) => window.location.hash = `#/${tab}`} themeMode={themeMode} setThemeMode={setThemeMode} isAdmin={!!user} />
      <main className="flex-grow relative z-10">{renderContent()}</main>
      {showMobileBottomNav && (
        <MobileBottomNav activeTab={activeTab} setActiveTab={(tab) => { window.location.hash = `#/${tab}`; }} />
      )}
      <footer className="glass border-t border-slate-200/80 dark:border-white/5 py-12 md:py-12 pb-28 md:pb-12 relative z-10 mt-auto">
        <div className="max-w-7xl mx-auto px-4 text-center">
          <div className="flex flex-col md:flex-row justify-between items-center gap-8 mb-8">
            <div className="text-left">
              <h4 className="text-xl font-bold text-gradient">DevPort</h4>
              <p className="text-slate-500 dark:text-slate-400 mt-1 max-w-sm">Estudante de Sistemas de Informação construindo o futuro, um código de cada vez.</p>
            </div>
            <div className="flex items-center gap-3">
              <a href="#" className="p-3 glass rounded-full text-slate-600 dark:text-slate-400 hover:text-white hover:bg-blue-600 hover:border-blue-600 transition-all duration-300 hover:scale-110"><Github size={20} /></a>
              <a href="#" className="p-3 glass rounded-full text-slate-600 dark:text-slate-400 hover:text-white hover:bg-blue-600 hover:border-blue-600 transition-all duration-300 hover:scale-110"><Linkedin size={20} /></a>
              <a href="#" className="p-3 glass rounded-full text-slate-600 dark:text-slate-400 hover:text-white hover:bg-blue-600 hover:border-blue-600 transition-all duration-300 hover:scale-110"><Mail size={20} /></a>
            </div>
          </div>
          <p className="text-slate-400 text-sm">&copy; {new Date().getFullYear()} Desenvolvido com React, Supabase e Tailwind CSS.</p>
        </div>
      </footer>
    </div>
  );
};

export default App;
