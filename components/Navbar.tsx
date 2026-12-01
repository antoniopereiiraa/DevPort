
import React from 'react';
import { Code2, Mail } from 'lucide-react';

interface NavbarProps {
  activeTab: string;
  setActiveTab: (tab: string) => void;
  isAdmin: boolean;
}

const Navbar: React.FC<NavbarProps> = ({ activeTab, setActiveTab, isAdmin }) => {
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

  return (
    <header className="sticky top-0 z-50 w-full border-b border-slate-200/70 bg-white/90 px-4 backdrop-blur-xl dark:border-slate-800/80 dark:bg-[#070b18]/90 sm:px-10">
      <nav className="mx-auto flex h-14 max-w-7xl items-center justify-between gap-3 sm:h-[68px] sm:gap-4">
        <button
          type="button"
          className="group flex min-w-0 shrink-0 items-center gap-2.5"
          onClick={() => handleNavClick('home')}
          aria-label="Voltar ao início"
        >
          <span className="flex h-9 w-9 items-center justify-center rounded-2xl bg-violet-500/10 text-violet-600 ring-1 ring-violet-500/15 transition group-hover:bg-violet-500/15 dark:text-violet-300">
            <Code2 size={20} />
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

        <div className="flex shrink-0 items-center gap-2 sm:gap-4">
          <button
            onClick={() => handleNavClick('contact')}
            className="hidden items-center gap-2 rounded-full bg-gradient-to-r from-violet-600 to-indigo-500 px-4 py-2.5 text-xs font-semibold text-white shadow-lg shadow-violet-950/20 transition hover:-translate-y-0.5 md:inline-flex"
          >
            Fale comigo <Mail size={14} />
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
