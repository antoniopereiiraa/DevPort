
import React, { useEffect, useState } from 'react';
import { User, Cpu, Mail, MapPin, Globe, Linkedin, Github } from 'lucide-react';
import { db } from '../services/database';
import { Profile } from '../types';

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
    <div className="py-16 max-w-7xl mx-auto px-4 animate-fadeIn">
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-12">
        
        {/* Profile Card */}
        <div className="lg:col-span-4 space-y-6">
          <div className="bg-white dark:bg-slate-800 rounded-3xl p-8 border border-slate-200 dark:border-slate-700 shadow-xl overflow-hidden relative">
            <div className="absolute top-0 left-0 w-full h-2 bg-gradient-to-r from-blue-600 to-indigo-600"></div>
            
            <div className="w-32 h-32 mx-auto bg-slate-100 dark:bg-slate-700 rounded-3xl flex items-center justify-center text-slate-300 dark:text-slate-500 mb-6 overflow-hidden shadow-inner">
               {profile?.avatar_url ? (
                 <img src={profile.avatar_url} alt={profile.full_name} className="w-full h-full object-cover animate-fadeIn" />
               ) : (
                 <User size={80} />
               )}
            </div>
            
            <div className="text-center space-y-2 mb-8">
              <h2 className="text-2xl font-bold text-slate-900 dark:text-white">
                {profile?.full_name || 'Seu Nome'}
              </h2>
              <p className="text-blue-600 dark:text-blue-400 font-semibold text-sm uppercase tracking-wider">
                {profile?.course || 'Sistemas de Informação'}
              </p>
              <p className="text-slate-500 text-sm">
                Graduando • {profile?.semester || '4º Período'}
              </p>
            </div>

            <div className="space-y-4 pt-6 border-t border-slate-100 dark:border-slate-700">
              <div className="flex items-center gap-3 text-slate-600 dark:text-slate-400">
                <Mail size={18} />
                <span className="text-sm font-medium truncate">{profile?.email || 'email@exemplo.com'}</span>
              </div>
              <div className="flex items-center gap-3 text-slate-600 dark:text-slate-400">
                <MapPin size={18} />
                <span className="text-sm font-medium">Brasil</span>
              </div>
              <div className="flex items-center gap-3 text-slate-600 dark:text-slate-400">
                <Globe size={18} />
                <span className="text-sm font-medium">Disponível para Projetos</span>
              </div>
            </div>

            <div className="flex items-center justify-center gap-4 mt-8">
               <a href={profile?.github || '#'} target="_blank" rel="noreferrer" className="p-3 bg-slate-100 dark:bg-slate-700 rounded-xl hover:bg-slate-900 hover:text-white dark:hover:bg-white dark:hover:text-slate-900 transition-all">
                  <Github size={20} />
               </a>
               <a href={profile?.linkedin || '#'} target="_blank" rel="noreferrer" className="p-3 bg-slate-100 dark:bg-slate-700 rounded-xl hover:bg-blue-600 hover:text-white transition-all">
                  <Linkedin size={20} />
               </a>
            </div>
          </div>
        </div>

        {/* Content */}
        <div className="lg:col-span-8 space-y-12">
          {loading ? (
            <div className="space-y-6">
               <div className="h-10 w-48 bg-slate-100 dark:bg-slate-800 animate-pulse rounded-lg"></div>
               <div className="h-32 w-full bg-slate-100 dark:bg-slate-800 animate-pulse rounded-xl"></div>
               <div className="h-10 w-48 bg-slate-100 dark:bg-slate-800 animate-pulse rounded-lg"></div>
               <div className="grid grid-cols-4 gap-4">
                  {[1,2,3,4].map(i => <div key={i} className="h-20 bg-slate-100 dark:bg-slate-800 animate-pulse rounded-xl"></div>)}
               </div>
            </div>
          ) : (
            <>
              <section>
                <h3 className="text-3xl font-bold text-slate-900 dark:text-white mb-6 flex items-center gap-3">
                  <div className="w-10 h-1 bg-blue-600 rounded-full"></div>
                  Sobre Mim
                </h3>
                <div className="bg-white dark:bg-slate-800 p-8 rounded-3xl border border-slate-200 dark:border-slate-700 shadow-sm">
                  <p className="text-lg text-slate-600 dark:text-slate-400 leading-relaxed whitespace-pre-wrap">
                    {profile?.about_text || defaultAbout}
                  </p>
                </div>
              </section>

              <section>
                <h3 className="text-3xl font-bold text-slate-900 dark:text-white mb-6 flex items-center gap-3">
                  <div className="w-10 h-1 bg-blue-600 rounded-full"></div>
                  Tecnologias & Skills
                </h3>
                <div className="grid grid-cols-2 sm:grid-cols-4 gap-4">
                  {(profile?.technologies || ['JavaScript', 'TypeScript', 'React', 'Next.js', 'Node.js', 'PostgreSQL', 'Tailwind', 'Git']).map(tech => (
                    <div key={tech} className="bg-white dark:bg-slate-800 p-4 rounded-2xl border border-slate-200 dark:border-slate-700 text-center shadow-sm hover:border-blue-500 transition-colors group">
                       <Cpu size={24} className="mx-auto mb-3 text-slate-400 group-hover:text-blue-600 transition-colors" />
                       <span className="text-slate-800 dark:text-slate-200 font-bold text-sm">{tech}</span>
                    </div>
                  ))}
                </div>
              </section>
            </>
          )}
        </div>
      </div>
    </div>
  );
};

export default About;
