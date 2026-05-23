
import React, { useState, useRef, useEffect } from 'react';
import { Code2, Sun, Moon, SunMoon, ChevronDown } from 'lucide-react';
import { ThemeMode } from '../App';

interface NavbarProps {
  activeTab: string;
  setActiveTab: (tab: string) => void;
  themeMode: ThemeMode;
  setThemeMode: (val: ThemeMode) => void;
  isAdmin: boolean;
}

const Navbar: React.FC<NavbarProps> = ({ activeTab, setActiveTab, themeMode, setThemeMode, isAdmin }) => {
  const [isThemeMenuOpen, setIsThemeMenuOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);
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
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  const isCurrentlyAdmin = activeTab === 'admin';

  useEffect(() => {
    const handleClickOutside = (event: MouseEvent) => {
      if (themeMenuRef.current && !themeMenuRef.current.contains(event.target as Node)) {
        setIsThemeMenuOpen(false);
      }
    };
    document.addEventListener('mousedown', handleClickOutside);
    return () => document.removeEventListener('mousedown', handleClickOutside);
  }, []);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 20);
    window.addEventListener('scroll', onScroll, { passive: true });
    return () => window.removeEventListener('scroll', onScroll);
  }, []);

  const themeOptions = [
    { id: 'light', label: 'Claro', icon: Sun },
    { id: 'dark', label: 'Escuro', icon: Moon },
    { id: 'system', label: 'Automático', icon: SunMoon },
  ];

  const CurrentThemeIcon = themeOptions.find(opt => opt.id === themeMode)?.icon || SunMoon;

  return (
    <header className={`sticky top-0 z-50 transition-all duration-500 ${scrolled ? 'py-2' : 'py-3'}`}>
      <nav className={`max-w-5xl mx-auto px-4 transition-all duration-500 ${scrolled ? 'glass-strong rounded-full shadow-lg' : 'glass rounded-2xl'}`}>
        <div className="flex items-center justify-between h-14 px-2">
          <div className="flex items-center gap-2.5 cursor-pointer group" onClick={() => handleNavClick('home')}>
            <div className="p-2 rounded-full bg-gradient-to-br from-blue-600 to-violet-600 text-white shadow-lg shadow-blue-500/30 group-hover:scale-105 transition-transform duration-300">
              <Code2 size={20} />
            </div>
            <span className="text-lg font-bold text-gradient hidden sm:block">DevPort</span>
          </div>

          <div className="hidden md:flex items-center gap-1">
            {navLinks.map((link) => (
              <button
                key={link.id}
                onClick={() => handleNavClick(link.id)}
                className={`px-4 py-2 rounded-full text-sm font-semibold transition-all duration-300 ${
                  activeTab === link.id
                    ? 'nav-pill-active'
                    : 'text-slate-600 dark:text-slate-400 hover:text-blue-600 dark:hover:text-blue-400 hover:bg-slate-100 dark:hover:bg-white/5'
                }`}
              >
                {link.label}
              </button>
            ))}

            <div className="h-5 w-px bg-slate-200/80 dark:bg-slate-600/50 mx-2" />

            <div className="relative" ref={themeMenuRef}>
              <button
                onClick={() => setIsThemeMenuOpen(!isThemeMenuOpen)}
                className="flex items-center gap-1.5 p-2 rounded-full text-slate-500 hover:bg-slate-100 dark:hover:bg-white/5 transition-all duration-300"
                title="Trocar Tema"
              >
                <CurrentThemeIcon size={18} />
                <ChevronDown size={12} className={`transition-transform duration-300 ${isThemeMenuOpen ? 'rotate-180' : ''}`} />
              </button>

              {isThemeMenuOpen && (
                <div className="absolute right-0 mt-2 w-44 glass-strong rounded-2xl p-1.5 animate-scaleIn z-50">
                  {themeOptions.map((opt) => (
                    <button
                      key={opt.id}
                      onClick={() => {
                        setThemeMode(opt.id as ThemeMode);
                        setIsThemeMenuOpen(false);
                      }}
                      className={`w-full flex items-center gap-3 px-3 py-2.5 rounded-full text-xs font-bold transition-all duration-300 ${
                        themeMode === opt.id
                          ? 'bg-gradient-to-r from-blue-600 to-violet-600 text-white shadow-md'
                          : 'text-slate-600 dark:text-slate-400 hover:bg-slate-100 dark:hover:bg-white/5'
                      }`}
                    >
                      <opt.icon size={15} />
                      {opt.label}
                    </button>
                  ))}
                </div>
              )}
            </div>

            {isAdmin && (
              <button
                onClick={() => handleNavClick('admin')}
                className={`ml-1 px-3 py-1.5 rounded-full text-[10px] font-bold border transition-all duration-300 ${
                  isCurrentlyAdmin
                    ? 'bg-gradient-to-r from-blue-600 to-violet-600 text-white border-transparent shadow-md'
                    : 'text-blue-600 border-blue-500/40 hover:bg-blue-50 dark:hover:bg-blue-900/20'
                }`}
              >
                ADMIN
              </button>
            )}
          </div>

          <div className="md:hidden flex items-center gap-2">
            {isAdmin && (
              <button
                onClick={() => handleNavClick('admin')}
                className={`px-2.5 py-1 rounded-full text-[9px] font-bold border transition-all duration-300 ${
                  isCurrentlyAdmin
                    ? 'bg-gradient-to-r from-blue-600 to-violet-600 text-white border-transparent'
                    : 'text-blue-600 border-blue-500/40'
                }`}
              >
                ADMIN
              </button>
            )}
            <button
              onClick={() => {
                const modes: ThemeMode[] = ['light', 'dark', 'system'];
                const next = modes[(modes.indexOf(themeMode) + 1) % modes.length];
                setThemeMode(next);
              }}
              className="p-2 rounded-full glass text-slate-600 dark:text-slate-300 transition-all active:scale-90"
              title="Trocar tema"
            >
              <CurrentThemeIcon size={18} />
            </button>
          </div>
        </div>
      </nav>
    </header>
  );
};

export default Navbar;
