
import React from 'react';
import { Home, User, FolderKanban, Award, Mail } from 'lucide-react';
import type { LucideIcon } from 'lucide-react';

interface MobileBottomNavProps {
  activeTab: string;
  setActiveTab: (tab: string) => void;
}

const NAV_ITEMS: { id: string; label: string; shortLabel: string; icon: LucideIcon }[] = [
  { id: 'home', label: 'Início', shortLabel: 'Início', icon: Home },
  { id: 'about', label: 'Sobre', shortLabel: 'Sobre', icon: User },
  { id: 'projects', label: 'Projetos', shortLabel: 'Projetos', icon: FolderKanban },
  { id: 'certificates', label: 'Certificados', shortLabel: 'Cert.', icon: Award },
  { id: 'contact', label: 'Contato', shortLabel: 'Contato', icon: Mail },
];

const MobileBottomNav: React.FC<MobileBottomNavProps> = ({ activeTab, setActiveTab }) => {
  const resolvedActive = activeTab === 'project-details' ? 'projects' : activeTab;

  const handleNavClick = (id: string) => {
    setActiveTab(id);
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  return (
    <nav
      className="mobile-bottom-nav md:hidden"
      aria-label="Navegação principal"
    >
      <div className="mobile-bottom-nav__inner">
        {NAV_ITEMS.map(({ id, label, shortLabel, icon: Icon }) => {
          const isActive = resolvedActive === id;
          return (
            <button
              key={id}
              type="button"
              onClick={() => handleNavClick(id)}
              aria-current={isActive ? 'page' : undefined}
              aria-label={label}
              title={label}
              className={`mobile-bottom-nav__item ${isActive ? 'mobile-bottom-nav__item--active' : ''}`}
            >
              <span className="mobile-bottom-nav__icon-wrap">
                <Icon size={20} strokeWidth={isActive ? 2.5 : 2} />
              </span>
              <span className="mobile-bottom-nav__label">
                {shortLabel}
              </span>
            </button>
          );
        })}
      </div>
    </nav>
  );
};

export default MobileBottomNav;
