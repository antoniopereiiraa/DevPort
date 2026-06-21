import React, { useEffect, useState } from 'react';
import { User, Cpu, Mail, MapPin, Globe, Linkedin, Github } from 'lucide-react';
import { db } from '../services/database';
import { Profile } from '../types';
import { getOptimizedUrl } from '../lib/imageUtils';

const About: React.FC = () => {
  const [profile, setProfile] = useState<Profile | null>(null);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    async function loadProfile() {
      try {
        const data = await db.getProfile();
        setProfile(data || null);
      } catch (err: any) {
        console.error("Error loading profile:", err?.message || err);
      } finally {
        setLoading(false);
      }
    }
    loadProfile();
  }, []);

  const defaultAbout = "Estudante apaixonado por tecnologia no 4º período de Sistemas de Informação. Busco constantemente aprender novas ferramentas e metodologias para desenvolver aplicações web modernas e eficientes. Tenho interesse em desenvolvimento Full Stack, arquitetura de software e experiência do usuário.";

  return (
    <div className="relative py-16 max-w-7xl mx-auto px-4 sm:px-8 lg:px-12 overflow-hidden animate-fadeIn min-h-[75vh]">
      {/* Decorative background HTML tags */}
      <div className="absolute inset-0 pointer-events-none opacity-10 font-mono text-2xl font-bold select-none text-slate-800 dark:text-slate-300">
        <div className="absolute top-0 left-[10%]">&lt;section id="about"&gt;</div>
        <div className="absolute bottom-10 right-[5%]">&lt;/section&gt;</div>
        <div className="absolute top-[50%] right-[10%]">&lt;div class="profile"&gt;</div>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 relative z-10">
        
        {/* Profile Info - Left Side */}
        <div className="lg:col-span-4 space-y-6">
          <div className="glass-card p-8 relative animate-scaleIn border-[var(--window-border)] bg-[var(--glass-bg)] shadow-xl">
            {/* Neon top border */}
            <div className="absolute top-0 left-0 w-full h-1 bg-[var(--accent-from)] shadow-[0_0_15px_var(--accent-from)]"></div>
            
            <div className="w-40 h-40 mx-auto mb-6 relative">
              <div className="absolute inset-0 rounded-full bg-[var(--accent-from)]/20 blur-xl"></div>
              <div className="relative w-full h-full rounded-full bg-slate-200 dark:bg-slate-800 flex items-center justify-center text-slate-400 overflow-hidden border-2 border-[var(--accent-from)]/50">
               {profile?.avatar_url ? (
                 <img src={getOptimizedUrl(profile.avatar_url, { width: 300, quality: 80 })} alt={profile.full_name} className="w-full h-full object-cover animate-fadeIn" />
               ) : (
                 <User size={80} className="text-[var(--accent-from)] opacity-50" />
               )}
              </div>
            </div>
            
            <div className="text-center space-y-2 mb-8">
              <div className="font-mono text-slate-400 dark:text-slate-500 mb-1 text-xs">&lt;h2&gt;</div>
              <h2 className="text-3xl font-sans font-bold text-slate-800 dark:text-white tracking-tight">
                {profile?.full_name || 'Seu Nome'}
              </h2>
              <div className="font-mono text-slate-400 dark:text-slate-500 mt-1 mb-1 text-xs">&lt;/h2&gt;</div>
              
              <p className="text-[var(--accent-from)] font-mono font-semibold text-sm uppercase tracking-wider mt-2">
                &lt;{profile?.course || 'Sistemas de Informação'}/&gt;
              </p>
              <p className="text-slate-500 font-mono text-xs">
                {profile?.semester || '4º Período'}
              </p>
            </div>

            <div className="space-y-4 pt-6 border-t border-slate-200 dark:border-slate-700">
              <div className="flex items-center gap-3 text-slate-600 dark:text-slate-400 font-mono text-sm">
                <Mail size={16} className="text-[var(--accent-from)]" />
                <span className="truncate">{profile?.email || 'email@exemplo.com'}</span>
              </div>
              <div className="flex items-center gap-3 text-slate-600 dark:text-slate-400 font-mono text-sm">
                <MapPin size={16} className="text-[var(--accent-from)]" />
                <span>Brasil</span>
              </div>
              <div className="flex items-center gap-3 text-slate-600 dark:text-slate-400 font-mono text-sm">
                <Globe size={16} className="text-[var(--accent-from)]" />
                <span>Disponível para Projetos</span>
              </div>
            </div>

            <div className="flex items-center justify-center gap-4 mt-8">
               <a href={profile?.github || '#'} target="_blank" rel="noreferrer" className="p-3 glass-strong rounded-full hover:bg-[var(--accent-from)]/10 hover:text-[var(--accent-from)] hover:border-[var(--accent-from)] transition-all duration-300 hover:scale-110">
                  <Github size={20} />
               </a>
               <a href={profile?.linkedin || '#'} target="_blank" rel="noreferrer" className="p-3 glass-strong rounded-full hover:bg-[var(--accent-from)]/10 hover:text-[var(--accent-from)] hover:border-[var(--accent-from)] transition-all duration-300 hover:scale-110">
                  <Linkedin size={20} />
               </a>
            </div>
          </div>
        </div>

        {/* Content - Right Side */}
        <div className="lg:col-span-8 space-y-12">
          {loading ? (
            <div className="space-y-6">
               <div className="h-10 w-48 bg-slate-200 dark:bg-slate-800 animate-pulse rounded-lg"></div>
               <div className="h-32 w-full bg-slate-200 dark:bg-slate-800 animate-pulse rounded-xl"></div>
               <div className="h-10 w-48 bg-slate-200 dark:bg-slate-800 animate-pulse rounded-lg"></div>
               <div className="grid grid-cols-4 gap-4">
                  {[1,2,3,4].map(i => <div key={i} className="h-20 bg-slate-200 dark:bg-slate-800 animate-pulse rounded-xl"></div>)}
               </div>
            </div>
          ) : (
            <>
              <section className="animate-slideUp">
                <div className="font-mono text-slate-400 dark:text-slate-500 mb-2 text-sm ml-4">&lt;article className="about-me"&gt;</div>
                <h3 className="text-4xl font-sans font-bold text-slate-800 dark:text-white mb-6 ml-8">
                  Sobre <span className="text-[var(--accent-from)]">Mim</span>
                </h3>
                <div className="glass-card p-8 border-[var(--window-border)] bg-[var(--glass-bg)]/50 shadow-lg ml-8 relative">
                  <p className="text-lg font-mono text-slate-600 dark:text-slate-300 leading-relaxed whitespace-pre-wrap tracking-wide">
                    {profile?.about_text || defaultAbout}
                  </p>
                </div>
                <div className="font-mono text-slate-400 dark:text-slate-500 mt-4 text-sm ml-4">&lt;/article&gt;</div>
              </section>

              <section className="animate-slideUp delay-200">
                <div className="font-mono text-slate-400 dark:text-slate-500 mb-2 text-sm ml-4">&lt;div className="skills"&gt;</div>
                <h3 className="text-3xl font-sans font-bold text-slate-800 dark:text-white mb-6 ml-8">
                  Tecnologias & <span className="text-[var(--accent-from)]">Skills</span>
                </h3>
                <div className="grid grid-cols-2 sm:grid-cols-4 gap-4 ml-8">
                  {(profile?.technologies || ['JavaScript', 'TypeScript', 'React', 'Next.js', 'Node.js', 'PostgreSQL', 'Tailwind', 'Git']).map((tech, i) => (
                    <div key={tech} className="glass-card p-5 text-center group animate-scaleIn border-[var(--window-border)] bg-[var(--glass-bg)] hover:bg-[var(--accent-from)]/5 transition-colors duration-300" style={{ animationDelay: `${i * 50}ms` }}>
                       <Cpu size={28} className="mx-auto mb-3 text-slate-400 group-hover:text-[var(--accent-from)] transition-colors duration-300" />
                       <span className="text-slate-700 dark:text-slate-200 font-mono font-bold text-sm tracking-wider">{tech}</span>
                    </div>
                  ))}
                </div>
                <div className="font-mono text-slate-400 dark:text-slate-500 mt-4 text-sm ml-4">&lt;/div&gt;</div>
              </section>
            </>
          )}
        </div>
      </div>
    </div>
  );
};

export default About;
