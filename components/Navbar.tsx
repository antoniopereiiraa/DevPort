import React, { useEffect, useState } from 'react';
import { Code2, Mail, Moon, Sun } from 'lucide-react';
import { Language, useLanguage } from '../lib/i18n';

interface NavbarProps {
  activeTab: string;
  setActiveTab: (tab: string) => void;
  isAdmin: boolean;
}

const LANGUAGES: { code: Language; label: string }[] = [
  { code: 'pt', label: 'PT' },
  { code: 'en', label: 'EN' },
  { code: 'es', label: 'ES' },
];

const Navbar: React.FC<NavbarProps> = ({ activeTab, setActiveTab, isAdmin }) => {
  const { language, setLanguage, t } = useLanguage();
  const [isDark, setIsDark] = useState(true);

  useEffect(() => {
    const syncTheme = (dark: boolean) => {
      document.documentElement.classList.toggle('dark', dark);
      document.documentElement.style.colorScheme = dark ? 'dark' : 'light';
      setIsDark(dark);
    };

    const mediaQuery = window.matchMedia('(prefers-color-scheme: dark)');
    const saved = window.localStorage.getItem('theme');
    syncTheme(saved ? saved === 'dark' : mediaQuery.matches);

    const handleSystemChange = (event: MediaQueryListEvent) => {
      if (!window.localStorage.getItem('theme')) {
        syncTheme(event.matches);
      }
    };

    mediaQuery.addEventListener('change', handleSystemChange);
    return () => mediaQuery.removeEventListener('change', handleSystemChange);
  }, []);

  const toggleTheme = () => {
    const nextDark = !isDark;
    document.documentElement.classList.toggle('dark', nextDark);
    document.documentElement.style.colorScheme = nextDark ? 'dark' : 'light';
    window.localStorage.setItem('theme', nextDark ? 'dark' : 'light');
    setIsDark(nextDark);
  };

  const navLinks = [
    { id: 'home', label: t.nav.home },
    { id: 'about', label: t.nav.about },
    { id: 'projects', label: t.nav.projects },
    { id: 'certificates', label: t.nav.certificates },
    { id: 'contact', label: t.nav.contact },
  ];

  const handleNavClick = (id: string) => {
    setActiveTab(id);
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  const isCurrentlyAdmin = activeTab === 'admin';

  return (
    <header className="sticky top-0 z-50 w-full border-b border-slate-200/70 bg-white/90 px-6 backdrop-blur-xl dark:border-slate-800/80 dark:bg-[#070b18]/90 sm:px-10">
      <nav className="mx-auto flex h-14 max-w-7xl items-center justify-between gap-3 sm:h-[68px] sm:gap-4">
        <button
          type="button"
          className="group flex min-w-0 shrink-0 items-center gap-2.5"
          onClick={() => handleNavClick('home')}
          aria-label={t.nav.backHome}
        >
          <span className="flex h-8 w-8 items-center justify-center rounded-xl bg-violet-500/10 text-violet-600 ring-1 ring-violet-500/15 transition group-hover:bg-violet-500/15 dark:text-violet-300 sm:h-9 sm:w-9 sm:rounded-2xl">
            <Code2 size={18} className="sm:h-5 sm:w-5" />
          </span>
          <span className="truncate text-xs font-bold tracking-tight text-slate-800 dark:text-slate-100 sm:text-sm">Antônio Pereira</span>
        </button>

        <div className="hidden items-center gap-1 md:flex lg:gap-4">
          {navLinks.map((link) => (
            <button
              key={link.id}
              onClick={() => handleNavClick(link.id)}
              className={`relative px-2.5 py-2 text-xs font-medium transition-colors duration-300 lg:text-sm ${
                activeTab === link.id
                  ? 'text-violet-600 dark:text-violet-300'
                  : 'text-slate-500 hover:text-violet-600 dark:text-slate-400 dark:hover:text-violet-300'
              }`}
            >
              {link.label}
              {activeTab === link.id && (
                <span className="absolute inset-x-2.5 -bottom-[17px] h-0.5 rounded-full bg-violet-500" />
              )}
            </button>
          ))}
        </div>

        <div className="flex shrink-0 items-center gap-2 sm:gap-2.5">
          <div
            className="inline-flex items-center rounded-lg border border-slate-200 bg-white/80 p-0.5 dark:border-slate-800 dark:bg-slate-900/80"
            role="group"
            aria-label={t.nav.languageLabel}
          >
            {LANGUAGES.map((item) => (
              <button
                key={item.code}
                type="button"
                onClick={() => setLanguage(item.code)}
                className={`rounded-md px-1.5 py-1 font-mono text-[10px] font-semibold transition sm:px-2 ${
                  language === item.code
                    ? 'bg-violet-600 text-white'
                    : 'text-slate-500 hover:text-slate-800 dark:text-slate-400 dark:hover:text-slate-200'
                }`}
              >
                {item.label}
              </button>
            ))}
          </div>

          <button
            type="button"
            onClick={toggleTheme}
            aria-label={isDark ? t.nav.lightMode : t.nav.darkMode}
            title={isDark ? t.nav.lightMode : t.nav.darkMode}
            className="inline-flex h-8 w-8 items-center justify-center rounded-lg border border-slate-200 bg-white/80 text-slate-600 transition hover:border-violet-400 hover:text-violet-600 dark:border-slate-800 dark:bg-slate-900/80 dark:text-slate-300 dark:hover:text-violet-300 sm:h-9 sm:w-9"
          >
            {isDark ? <Sun size={15} /> : <Moon size={15} />}
          </button>

          <button
            onClick={() => handleNavClick('contact')}
            className="hidden items-center gap-2 rounded-lg bg-gradient-to-r from-violet-600 to-indigo-500 px-4 py-2 text-xs font-semibold text-white shadow-md shadow-violet-950/20 transition hover:-translate-y-0.5 md:inline-flex"
          >
            {t.nav.talkToMe} <Mail size={14} />
          </button>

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
