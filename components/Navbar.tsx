
import React, { useState, useRef, useEffect } from 'react';
import { Sun, Moon, SunMoon, ChevronDown, Linkedin, Github, Mail } from 'lucide-react';
import { ThemeMode } from '../App';
import { db } from '../services/database';
import { Profile } from '../types';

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
  const [profile, setProfile] = useState<Profile | null>(null);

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
    db.getProfile().then(setProfile);
  }, []);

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
    <header className="w-full relative z-50 pt-6 px-6 sm:px-10">
      <nav className="flex items-center justify-between h-14">
        {/* Logo */}
        <div className="flex items-center gap-3 cursor-pointer group" onClick={() => handleNavClick('home')}>
          <span className="font-mono text-[var(--accent-from)] font-bold text-xl tracking-tighter">&lt;C/&gt;</span>
          <span className="text-lg font-mono font-bold hidden sm:block text-slate-800 dark:text-slate-100">Antonio Pereira</span>
        </div>

        {/* Links */}
        <div className="hidden md:flex items-center gap-2 lg:gap-6">
          {navLinks.map((link) => (
            <button
              key={link.id}
              onClick={() => handleNavClick(link.id)}
              className={`px-2 py-2 text-sm font-mono font-medium transition-colors duration-300 ${
                activeTab === link.id
                  ? 'text-[var(--accent-from)]'
                  : 'text-slate-500 hover:text-[var(--accent-from)]'
              }`}
            >
              {activeTab === link.id ? `<${link.label}>` : link.label}
            </button>
          ))}
        </div>

        {/* Right side (Socials + Theme) */}
        <div className="flex items-center gap-4">
          <div className="hidden lg:flex items-center gap-5">
            {profile?.linkedin && (
              <a href={profile.linkedin} target="_blank" rel="noopener noreferrer" className="flex items-center gap-2 text-slate-500 hover:text-[var(--accent-from)] font-mono text-xs font-semibold transition-colors">
                <Linkedin size={16} /> LinkedIn
              </a>
            )}
            {profile?.github && (
              <a href={profile.github} target="_blank" rel="noopener noreferrer" className="flex items-center gap-2 text-slate-500 hover:text-[var(--accent-from)] font-mono text-xs font-semibold transition-colors">
                <Github size={16} /> Github
              </a>
            )}
            <button onClick={() => handleNavClick('contact')} className="p-2.5 rounded-full bg-slate-100 dark:bg-slate-800 text-[var(--accent-from)] hover:bg-slate-200 dark:hover:bg-slate-700 transition-colors ml-2">
              <Mail size={18} />
            </button>
          </div>

          <div className="h-6 w-px bg-slate-300 dark:bg-slate-700 mx-2 hidden lg:block" />

          {/* Theme Toggle */}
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
                    className={`w-full flex items-center gap-3 px-3 py-2.5 rounded-xl text-xs font-bold transition-all duration-300 ${
                      themeMode === opt.id
                        ? 'bg-[var(--accent-from)] text-white shadow-md'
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
              className={`md:hidden px-2.5 py-1 rounded-full text-[9px] font-bold border transition-all duration-300 ${
                isCurrentlyAdmin
                  ? 'bg-[var(--accent-from)] text-white border-transparent'
                  : 'text-[var(--accent-from)] border-[var(--accent-from)]/40'
              }`}
            >
              ADMIN
            </button>
          )}
        </div>
      </nav>
    </header>
  );
};

export default Navbar;
