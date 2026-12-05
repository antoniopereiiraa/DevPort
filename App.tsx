
import React, { useState, useEffect } from 'react';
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
import Spotlight from './components/Spotlight';
import { LanguageProvider, useLanguage } from './lib/i18n';

const AppContent: React.FC = () => {
  const { t } = useLanguage();
  const [activeTab, setActiveTab] = useState('home');
  const [selectedProjectId, setSelectedProjectId] = useState<string | null>(null);
  const [user, setUser] = useState<AuthUser>(null);
  const [loadingAuth, setLoadingAuth] = useState(true);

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
    const titles: Record<string, string> = {
      home: t.app.titles.home,
      about: t.app.titles.about,
      projects: t.app.titles.projects,
      certificates: t.app.titles.certificates,
      contact: t.app.titles.contact,
      admin: t.app.titles.admin,
      'project-details': t.app.titles.projectDetails,
    };
    document.title = titles[activeTab] || t.app.titles.home;
  }, [activeTab, t]);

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
          <div className="w-12 h-12 border-4 border-violet-600 border-t-transparent rounded-full animate-spin" />
          <p className="mt-4 text-slate-600 dark:text-slate-400 font-medium text-sm">{t.app.validatingAccess}</p>
        </div>
      </div>
    );
  }

  const showMobileBottomNav = !['admin'].includes(activeTab);

  return (
    <div className={`min-h-screen font-sans bg-[var(--page-bg)] transition-colors duration-500 relative ${activeTab !== 'admin' && activeTab !== 'project-details' ? 'has-mobile-bottom-nav' : ''}`}>
      <Spotlight />
      <BackgroundDecor />
      
      <div className="window-card w-full min-h-screen flex flex-col relative z-10 !rounded-none !border-none !shadow-none">
        <div className="w-full max-w-7xl mx-auto flex flex-col flex-grow">
          <Navbar activeTab={activeTab} setActiveTab={(tab) => window.location.hash = `#/${tab}`} isAdmin={!!user} />
          <main className="flex-grow relative z-10 flex flex-col w-full">{renderContent()}</main>
        </div>
      </div>

      {showMobileBottomNav && (
        <MobileBottomNav activeTab={activeTab} setActiveTab={(tab) => { window.location.hash = `#/${tab}`; }} />
      )}
      
      <footer className="relative z-10 mt-auto w-full border-t border-[var(--window-border)] bg-[var(--window-bg)] px-6 py-8 sm:px-10">
        <div className="mx-auto flex max-w-7xl flex-col gap-6 sm:flex-row sm:items-center sm:justify-between">
          <div>
            <p className="text-sm font-bold text-slate-900 dark:text-white">Antônio Pereira</p>
            <p className="mt-1 text-xs text-slate-500 dark:text-slate-400">
              {t.app.footerTagline}
            </p>
          </div>
          <nav aria-label={t.nav.footerLinks} className="flex flex-wrap gap-x-5 gap-y-2 text-xs font-medium text-slate-600 dark:text-slate-400">
            {[
              { id: 'home', label: t.nav.home },
              { id: 'about', label: t.nav.about },
              { id: 'projects', label: t.nav.projects },
              { id: 'certificates', label: t.nav.certificates },
              { id: 'contact', label: t.nav.contact },
            ].map((item) => (
              <button
                key={item.id}
                type="button"
                onClick={() => {
                  window.location.hash = `#/${item.id}`;
                }}
                className="transition hover:text-violet-600 dark:hover:text-violet-300"
              >
                {item.label}
              </button>
            ))}
          </nav>
        </div>
        <div className="mx-auto mt-6 max-w-7xl border-t border-slate-200/70 pt-5 text-center dark:border-slate-800/80 sm:text-left">
          <p className="font-mono text-[11px] text-slate-500">
            &copy; {new Date().getFullYear()} Antônio Pereira. {t.app.rightsReserved}
          </p>
        </div>
      </footer>
    </div>
  );
};

const App: React.FC = () => (
  <LanguageProvider>
    <AppContent />
  </LanguageProvider>
);

export default App;
