
import React, { useState, useRef, useEffect } from 'react';
import { Menu, X, Code2, Sun, Moon, SunMoon, ChevronDown } from 'lucide-react';
import { ThemeMode } from '../App';

interface NavbarProps {
  activeTab: string;
  setActiveTab: (tab: string) => void;
  themeMode: ThemeMode;
  setThemeMode: (val: ThemeMode) => void;
  isAdmin: boolean;
}

const Navbar: React.FC<NavbarProps> = ({ activeTab, setActiveTab, themeMode, setThemeMode, isAdmin }) => {
  const [isOpen, setIsOpen] = useState(false);
  const [isThemeMenuOpen, setIsThemeMenuOpen] = useState(false);
  const themeMenuRef = useRef<HTMLDivElement>(null);

  const navLinks = [
    { id: 'home', label: 'Início' },
    { id: 'about', label: 'Sobre' },
    { id: 'projects', label: 'Projetos' },
    { id: 'certificates', label: 'Certificados' },
    { id: 'contact', label: 'Contato' },
  ];

  const handleNavClick = (id: string) => {
    setActiveTab(id);
    setIsOpen(false);
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  const isCurrentlyAdmin = activeTab === 'admin';

  // Fechar menu de tema ao clicar fora
  useEffect(() => {
    const handleClickOutside = (event: MouseEvent) => {
      if (themeMenuRef.current && !themeMenuRef.current.contains(event.target as Node)) {
        setIsThemeMenuOpen(false);
      }
    };
    document.addEventListener('mousedown', handleClickOutside);
    return () => document.removeEventListener('mousedown', handleClickOutside);
  }, []);

  const themeOptions = [
    { id: 'light', label: 'Claro', icon: Sun },
    { id: 'dark', label: 'Escuro', icon: Moon },
    { id: 'system', label: 'Automático', icon: SunMoon },
  ];

  const CurrentThemeIcon = themeOptions.find(opt => opt.id === themeMode)?.icon || SunMoon;

  return (
    <nav className="sticky top-0 z-50 bg-white/80 dark:bg-slate-900/80 backdrop-blur-md border-b border-slate-200 dark:border-slate-800">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex items-center justify-between h-16">
          <div className="flex items-center gap-2 cursor-pointer" onClick={() => handleNavClick('home')}>
            <div className="p-2 bg-blue-600 rounded-lg text-white">
              <Code2 size={24} />
            </div>
            <span className="text-xl font-bold tracking-tight bg-clip-text text-transparent bg-gradient-to-r from-blue-600 to-indigo-600">
              DevPort
            </span>
          </div>

          <div className="hidden md:flex items-center space-x-1">
            {navLinks.map((link) => (
              <button
                key={link.id}
                onClick={() => handleNavClick(link.id)}
                className={`px-4 py-2 rounded-lg text-sm font-medium transition-all ${
                  activeTab === link.id
                    ? 'text-blue-600 bg-blue-50 dark:bg-blue-900/20 dark:text-blue-400'
                    : 'text-slate-600 dark:text-slate-400 hover:text-blue-600 dark:hover:text-blue-400 hover:bg-slate-100 dark:hover:bg-slate-800'
                }`}
              >
                {link.label}
              </button>
            ))}
            
            <div className="h-6 w-px bg-slate-200 dark:bg-slate-700 mx-2"></div>
            
            {/* Seletor de Tema Desktop */}
            <div className="relative" ref={themeMenuRef}>
              <button
                onClick={() => setIsThemeMenuOpen(!isThemeMenuOpen)}
                className="flex items-center gap-2 p-2 text-slate-500 hover:bg-slate-100 dark:hover:bg-slate-800 rounded-lg transition-colors min-w-[40px] justify-center"
                title="Trocar Tema"
              >
                <CurrentThemeIcon size={20} className="transition-all" />
                <ChevronDown size={14} className={`transition-transform duration-300 ${isThemeMenuOpen ? 'rotate-180' : ''}`} />
              </button>

              {isThemeMenuOpen && (
                <div className="absolute right-0 mt-2 w-40 bg-white dark:bg-slate-800 rounded-xl shadow-2xl border border-slate-100 dark:border-slate-700 p-1.5 animate-scaleIn z-50">
                  {themeOptions.map((opt) => (
                    <button
                      key={opt.id}
                      onClick={() => {
                        setThemeMode(opt.id as ThemeMode);
                        setIsThemeMenuOpen(false);
                      }}
                      className={`w-full flex items-center gap-3 px-3 py-2.5 rounded-lg text-xs font-bold transition-all ${
                        themeMode === opt.id 
                          ? 'bg-blue-600 text-white shadow-lg' 
                          : 'text-slate-600 dark:text-slate-400 hover:bg-slate-50 dark:hover:bg-slate-700'
                      }`}
                    >
                      <opt.icon size={16} />
                      {opt.label}
                    </button>
                  ))}
                </div>
              )}
            </div>

            {isAdmin && (
               <button
                onClick={() => handleNavClick('admin')}
                className={`ml-2 px-3 py-1 rounded-full text-[10px] font-bold border ${
                  isCurrentlyAdmin 
                    ? 'bg-blue-600 text-white border-blue-600' 
                    : 'text-blue-600 border-blue-600 hover:bg-blue-50'
                }`}
              >
                MODO ADMIN
              </button>
            )}
          </div>

          <div className="md:hidden flex items-center gap-2">
            {/* Tema Mobile Simples (Ciclo rápido) */}
            <button
              onClick={() => {
                const modes: ThemeMode[] = ['light', 'dark', 'system'];
                const next = modes[(modes.indexOf(themeMode) + 1) % modes.length];
                setThemeMode(next);
              }}
              className="p-2 text-slate-600 dark:text-slate-300 hover:bg-slate-100 dark:hover:bg-slate-800 rounded-lg flex items-center gap-2 border border-slate-100 dark:border-slate-800 transition-all active:scale-90"
            >
              <CurrentThemeIcon size={20} />
              <span className="text-[10px] font-black uppercase tracking-tighter opacity-70">
                {themeMode === 'system' ? 'Auto' : themeMode === 'light' ? 'Claro' : 'Escuro'}
              </span>
            </button>
            
            <button
              onClick={() => setIsOpen(!isOpen)}
              className="p-2 text-slate-600 dark:text-slate-300"
            >
              {isOpen ? <X size={24} /> : <Menu size={24} />}
            </button>
          </div>
        </div>
      </div>

      {/* Mobile Menu */}
      {isOpen && (
        <div className="md:hidden bg-white dark:bg-slate-900 border-b border-slate-200 dark:border-slate-800 px-2 pt-2 pb-3 space-y-1 animate-fadeIn">
          {navLinks.map((link) => (
            <button
              key={link.id}
              onClick={() => handleNavClick(link.id)}
              className={`block w-full text-left px-4 py-3 rounded-lg text-base font-medium ${
                activeTab === link.id
                  ? 'text-blue-600 bg-blue-50 dark:bg-blue-900/20 dark:text-blue-400'
                  : 'text-slate-600 dark:text-slate-400 hover:bg-slate-100 dark:hover:bg-slate-800'
              }`}
            >
              {link.label}
            </button>
          ))}
          {isAdmin && (
             <button
              onClick={() => handleNavClick('admin')}
              className="block w-full text-left px-4 py-3 text-blue-600 font-bold"
            >
              Painel Administrativo
            </button>
          )}
        </div>
      )}
    </nav>
  );
};

export default Navbar;
