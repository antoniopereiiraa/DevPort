import React from 'react';
import { Award, FolderKanban, Home, Mail, User } from 'lucide-react';
import type { LucideIcon } from 'lucide-react';
import { useLanguage } from '../lib/i18n';

interface MobileBottomNavProps {
  activeTab: string;
  setActiveTab: (tab: string) => void;
}

const MobileBottomNav: React.FC<MobileBottomNavProps> = ({ activeTab, setActiveTab }) => {
  const { t } = useLanguage();
  const resolvedActive = activeTab === 'project-details' ? 'projects' : activeTab;

  const navItems: { id: string; label: string; shortLabel: string; icon: LucideIcon }[] = [
    { id: 'home', label: t.nav.home, shortLabel: t.nav.home, icon: Home },
    { id: 'about', label: t.nav.about, shortLabel: t.nav.about, icon: User },
    { id: 'projects', label: t.nav.projects, shortLabel: t.nav.projects, icon: FolderKanban },
    { id: 'certificates', label: t.nav.certificates, shortLabel: t.nav.certificatesShort, icon: Award },
    { id: 'contact', label: t.nav.contact, shortLabel: t.nav.contact, icon: Mail },
  ];

  const handleNavClick = (id: string) => {
    setActiveTab(id);
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  return (
    <nav className="mobile-bottom-nav md:hidden" aria-label={t.nav.mainNav}>
      <div className="mobile-bottom-nav__inner">
        {navItems.map(({ id, label, shortLabel, icon: Icon }) => {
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
                <Icon size={18} strokeWidth={isActive ? 2.4 : 2} />
              </span>
              <span className="mobile-bottom-nav__label">{shortLabel}</span>
            </button>
          );
        })}
      </div>
    </nav>
  );
};

export default MobileBottomNav;
