
import React, { useState, useEffect, useCallback } from 'react';
import Navbar from './components/Navbar';
import Home from './pages/Home';
import About from './pages/About';
import Projects from './pages/Projects';
import Certificates from './pages/Certificates';
import Contact from './pages/Contact';
import AdminLogin from './pages/AdminLogin';
import AdminDashboard from './pages/AdminDashboard';
import { supabase, isSupabaseConfigured } from './lib/supabase';
import { AuthUser } from './types';
import { Github, Linkedin, Mail } from 'lucide-react';

const App: React.FC = () => {
  const [activeTab, setActiveTab] = useState('home');
  
  // Função auxiliar para obter o tema inicial de forma segura
  const getInitialTheme = () => {
    if (typeof window === 'undefined') return false;
    const savedTheme = localStorage.getItem('theme');
    if (savedTheme) return savedTheme === 'dark';
    return window.matchMedia('(prefers-color-scheme: dark)').matches;
  };

  const [isDark, setIsDark] = useState(getInitialTheme);
  const [user, setUser] = useState<AuthUser>(null);
  const [loadingAuth, setLoadingAuth] = useState(true);

  // Efeito para aplicar a classe no documento e persistir a escolha
  useEffect(() => {
    const root = window.document.documentElement;
    if (isDark) {
      root.classList.add('dark');
    } else {
      root.classList.remove('dark');
    }
  }, [isDark]);

  // Monitorar mudanças no sistema (Dark Mode do Celular/PC)
  useEffect(() => {
    const mediaQuery = window.matchMedia('(prefers-color-scheme: dark)');
    
    const handleChange = (e: MediaQueryListEvent | MediaQueryList) => {
      // Só altera automaticamente se o usuário nunca tiver clicado no botão manualmente
      const manualPref = localStorage.getItem('theme');
      if (!manualPref) {
        setIsDark(e.matches);
      }
    };

    // Suporte para navegadores antigos e novos
    if (mediaQuery.addEventListener) {
      mediaQuery.addEventListener('change', handleChange);
    } else {
      mediaQuery.addListener(handleChange);
    }

    return () => {
      if (mediaQuery.removeEventListener) {
        mediaQuery.removeEventListener('change', handleChange);
      } else {
        mediaQuery.removeListener(handleChange);
      }
    };
  }, []);

  // Monitorar mudanças de localStorage (entre abas)
  useEffect(() => {
    const handleStorage = (e: StorageEvent) => {
      if (e.key === 'theme') {
        setIsDark(e.newValue === 'dark');
      }
    };
    window.addEventListener('storage', handleStorage);
    return () => window.removeEventListener('storage', handleStorage);
  }, []);

  // Lógica de Roteamento via Hash (#)
  useEffect(() => {
    const handleHashChange = () => {
      const hash = window.location.hash.replace('#/', '');
      const validTabs = ['home', 'about', 'projects', 'certificates', 'contact', 'admin'];
      
      if (hash && validTabs.includes(hash)) {
        setActiveTab(hash);
      } else if (!hash || hash === '') {
        setActiveTab('home');
      }
    };

    handleHashChange();
    window.addEventListener('hashchange', handleHashChange);
    return () => window.removeEventListener('hashchange', handleHashChange);
  }, []);

  // Lógica de Autenticação
  useEffect(() => {
    if (isSupabaseConfigured && supabase) {
      supabase.auth.getSession()
        .then(({ data: { session } }) => {
          if (session) {
            setUser({ id: session.user.id, email: session.user.email || '' });
          }
        })
        .catch(err => console.error("Erro na sessão:", err))
        .finally(() => setLoadingAuth(false));

      const { data: { subscription } } = supabase.auth.onAuthStateChange((_event, session) => {
        if (session) {
          setUser({ id: session.user.id, email: session.user.email || '' });
        } else {
          setUser(null);
        }
      });

      return () => subscription.unsubscribe();
    } else {
      setLoadingAuth(false);
    }
  }, []);

  const toggleTheme = (val: boolean) => {
    setIsDark(val);
    localStorage.setItem('theme', val ? 'dark' : 'light');
  };

  const renderContent = () => {
    if (activeTab === 'admin') {
      return user ? (
        <AdminDashboard user={user} setActiveTab={(tab) => {
          window.location.hash = `#/${tab}`;
        }} />
      ) : (
        <AdminLogin onLoginSuccess={() => window.location.hash = '#/admin'} />
      );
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
      <div className="h-screen w-screen flex flex-col items-center justify-center bg-slate-50 dark:bg-slate-900">
        <div className="w-12 h-12 border-4 border-blue-600 border-t-transparent rounded-full animate-spin"></div>
        <p className="mt-4 text-slate-600 dark:text-slate-400 font-medium text-sm">Validando acesso...</p>
      </div>
    );
  }

  return (
    <div className="min-h-screen flex flex-col transition-colors duration-300">
      <Navbar 
        activeTab={activeTab} 
        setActiveTab={(tab) => window.location.hash = `#/${tab}`} 
        isDark={isDark} 
        setIsDark={toggleTheme}
        isAdmin={!!user}
      />
      
      <main className="flex-grow">
        {renderContent()}
      </main>

      <footer className="bg-white dark:bg-slate-900 border-t border-slate-200 dark:border-slate-800 py-12">
        <div className="max-w-7xl mx-auto px-4 text-center">
          <div className="flex flex-col md:flex-row justify-between items-center gap-8 mb-8">
            <div className="text-left">
              <h4 className="text-xl font-bold text-slate-900 dark:text-white">DevPort</h4>
              <p className="text-slate-500 dark:text-slate-400 mt-1 max-w-sm">
                Estudante de Sistemas de Informação construindo o futuro, um código de cada vez.
              </p>
            </div>
            
            <div className="flex items-center gap-4">
               <a href="#" className="p-2 bg-slate-100 dark:bg-slate-800 rounded-full text-slate-600 dark:text-slate-400 hover:bg-blue-600 hover:text-white transition-all">
                <Github size={20} />
              </a>
              <a href="#" className="p-2 bg-slate-100 dark:bg-slate-800 rounded-full text-slate-600 dark:text-slate-400 hover:bg-blue-600 hover:text-white transition-all">
                <Linkedin size={20} />
              </a>
              <a href="#" className="p-2 bg-slate-100 dark:bg-slate-800 rounded-full text-slate-600 dark:text-slate-400 hover:bg-blue-600 hover:text-white transition-all">
                <Mail size={20} />
              </a>
            </div>
          </div>
          <p className="text-slate-400 text-sm">
            &copy; {new Date().getFullYear()} Desenvolvido com React, Supabase e Tailwind CSS.
          </p>
        </div>
      </footer>
    </div>
  );
};

export default App;
