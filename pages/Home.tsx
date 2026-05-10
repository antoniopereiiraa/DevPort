
import React, { useEffect, useState } from 'react';
import { ArrowRight, Download, Code2, GraduationCap, Briefcase, User } from 'lucide-react';
import { db } from '../services/database';
import { Project, Profile, Certificate } from '../types';
import ProjectCard from '../components/ProjectCard';
import { getOptimizedUrl } from '../lib/imageUtils';

interface HomeProps {
  setActiveTab: (tab: string) => void;
}

const Home: React.FC<HomeProps> = ({ setActiveTab }) => {
  const [featuredProjects, setFeaturedProjects] = useState<Project[]>([]);
  const [profile, setProfile] = useState<Profile | null>(null);
  const [stats, setStats] = useState({
    projects: 0,
    techs: 0,
    certs: 0
  });
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    async function loadData() {
      try {
        const [allProjects, allCerts, prof] = await Promise.all([
          db.getProjects(),
          db.getCertificates(),
          db.getProfile()
        ]);

        const featured = allProjects.filter(p => p.featured).slice(0, 3);
        setFeaturedProjects(featured);
        setProfile(prof || null);

        setStats({
          projects: allProjects.length,
          techs: prof?.technologies?.length || 0,
          certs: allCerts.length
        });

      } catch (err: any) {
        console.error("Error loading home data:", err?.message || err);
      } finally {
        setLoading(false);
      }
    }
    loadData();
  }, []);

  return (
    <div className="overflow-x-hidden">
      {/* Hero Section */}
      <section className="relative overflow-hidden bg-white dark:bg-slate-900 pt-10 pb-16 md:pt-24 md:pb-32">
        <div className="absolute top-0 left-0 w-full h-full opacity-[0.03] dark:opacity-[0.05] pointer-events-none">
            <svg width="100%" height="100%" xmlns="http://www.w3.org/2000/svg">
                <defs>
                    <pattern id="grid" width="40" height="40" patternUnits="userSpaceOnUse">
                        <path d="M 40 0 L 0 0 0 40" fill="none" stroke="currentColor" strokeWidth="1" />
                    </pattern>
                </defs>
                <rect width="100%" height="100%" fill="url(#grid)" />
            </svg>
        </div>

        <div className="max-w-7xl mx-auto px-4 text-center">
          <div className="mb-6 md:mb-8 flex justify-center animate-scaleIn">
             <div className="w-20 h-20 md:w-32 md:h-32 rounded-2xl md:rounded-3xl overflow-hidden bg-slate-100 dark:bg-slate-800 border-4 border-white dark:border-slate-800 shadow-xl relative">
                {profile?.avatar_url ? (
                  <img 
                    src={getOptimizedUrl(profile.avatar_url, { width: 300, quality: 80 })} 
                    className="w-full h-full object-cover" 
                    alt="Avatar" 
                    // @ts-ignore
                    fetchPriority="high"
                  />
                ) : (
                  <div className="w-full h-full flex items-center justify-center text-slate-300"><User size={40}/></div>
                )}
             </div>
          </div>

          <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-blue-50 dark:bg-blue-900/30 text-blue-600 dark:text-blue-400 text-[10px] md:text-xs font-bold uppercase tracking-wider mb-4 md:mb-6 animate-fadeIn">
            <GraduationCap size={14} />
            {profile?.course || 'Sistemas de Informação'} • {profile?.semester || '4º Período'}
          </div>
          
          <h1 className="text-3xl md:text-6xl lg:text-7xl font-extrabold text-slate-900 dark:text-white mb-4 md:mb-6 tracking-tight animate-slideUp">
            Olá, eu sou <br className="sm:hidden" />
            <span className="bg-clip-text text-transparent bg-gradient-to-r from-blue-600 to-indigo-600">
              {profile?.full_name || 'Seu Nome'}
            </span>
          </h1>
          
          <p className="text-base md:text-xl text-slate-600 dark:text-slate-400 max-w-2xl mx-auto mb-8 md:mb-10 leading-relaxed animate-slideUp delay-100 px-2">
            {profile?.about_text ? (
              profile.about_text.length > 120 ? `${profile.about_text.substring(0, 120)}...` : profile.about_text
            ) : 'Desenvolvedor em formação apaixonado por criar soluções inovadoras e escaláveis.'}
          </p>
          
          <div className="flex flex-col sm:flex-row items-center justify-center gap-3 md:gap-4 animate-slideUp delay-200">
            <button 
              onClick={() => setActiveTab('projects')}
              className="w-full sm:w-auto px-6 py-3.5 md:px-8 md:py-4 bg-blue-600 hover:bg-blue-700 text-white rounded-xl font-bold text-base md:text-lg flex items-center justify-center gap-2 transition-all shadow-lg shadow-blue-100 dark:shadow-none hover:scale-105 active:scale-95"
            >
              Ver projetos
              <ArrowRight size={18} />
            </button>
            <button 
              onClick={() => setActiveTab('about')}
              className="w-full sm:w-auto px-6 py-3.5 md:px-8 md:py-4 bg-white dark:bg-slate-800 border border-slate-200 dark:border-slate-700 text-slate-700 dark:text-slate-200 rounded-xl font-bold text-base md:text-lg flex items-center justify-center gap-2 hover:bg-slate-50 dark:hover:bg-slate-700 transition-all hover:scale-105 active:scale-95"
            >
              Sobre mim
            </button>
          </div>
        </div>
      </section>

      {/* Stats Section */}
      <section className="bg-slate-50 dark:bg-slate-800/30 py-10 md:py-16 border-y border-slate-200 dark:border-slate-800">
        <div className="max-w-7xl mx-auto px-4 grid grid-cols-2 md:grid-cols-3 gap-4 md:gap-8">
            <div className="flex flex-col sm:flex-row items-center sm:items-center gap-3 md:gap-5 p-4 md:p-6 bg-white dark:bg-slate-900 rounded-2xl shadow-sm border border-slate-100 dark:border-slate-800 animate-scaleIn delay-100">
                <div className="p-3 md:p-4 bg-blue-100 dark:bg-blue-900/30 text-blue-600 dark:text-blue-400 rounded-xl">
                    <Briefcase size={24} />
                </div>
                <div className="text-center sm:text-left">
                    <div className="text-2xl md:text-3xl font-black text-slate-900 dark:text-white">
                      {loading ? <div className="h-8 w-12 shimmer rounded-lg mb-1" /> : stats.projects}
                    </div>
                    <div className="text-[10px] md:text-sm text-slate-500 uppercase font-bold tracking-tight">Projetos</div>
                </div>
            </div>
            <div className="flex flex-col sm:flex-row items-center sm:items-center gap-3 md:gap-5 p-4 md:p-6 bg-white dark:bg-slate-900 rounded-2xl shadow-sm border border-slate-100 dark:border-slate-800 animate-scaleIn delay-200">
                <div className="p-3 md:p-4 bg-indigo-100 dark:bg-indigo-900/30 text-indigo-600 dark:text-indigo-400 rounded-xl">
                    <Code2 size={24} />
                </div>
                <div className="text-center sm:text-left">
                    <div className="text-2xl md:text-3xl font-black text-slate-900 dark:text-white">
                      {loading ? <div className="h-8 w-12 shimmer rounded-lg mb-1" /> : stats.techs}
                    </div>
                    <div className="text-[10px] md:text-sm text-slate-500 uppercase font-bold tracking-tight">Skills</div>
                </div>
            </div>
            <div className="flex flex-col sm:flex-row items-center sm:items-center gap-3 md:gap-5 p-4 md:p-6 bg-white dark:bg-slate-900 rounded-2xl shadow-sm border border-slate-100 dark:border-slate-800 animate-scaleIn delay-300 col-span-2 md:col-span-1">
                <div className="p-3 md:p-4 bg-green-100 dark:bg-green-900/30 text-green-600 dark:text-green-400 rounded-xl">
                    <Download size={24} />
                </div>
                <div className="text-center sm:text-left">
                    <div className="text-2xl md:text-3xl font-black text-slate-900 dark:text-white">
                      {loading ? <div className="h-8 w-12 shimmer rounded-lg mb-1" /> : stats.certs}
                    </div>
                    <div className="text-[10px] md:text-sm text-slate-500 uppercase font-bold tracking-tight">Certificados</div>
                </div>
            </div>
        </div>
      </section>

      {/* Featured Projects Section */}
      <section className="py-16 md:py-24 max-w-7xl mx-auto px-4">
        <div className="flex flex-col md:flex-row justify-between items-start md:items-end gap-4 md:gap-6 mb-10 md:mb-12 animate-slideInRight">
          <div className="max-w-xl">
            <h2 className="text-2xl md:text-3xl font-extrabold text-slate-900 dark:text-white mb-2 md:mb-4">Destaques</h2>
            <p className="text-sm md:text-base text-slate-600 dark:text-slate-400">
              Trabalhos recentes que demonstram minhas principais habilidades técnicas.
            </p>
          </div>
          <button 
             onClick={() => setActiveTab('projects')}
             className="text-blue-600 dark:text-blue-400 text-sm font-black flex items-center gap-2 hover:underline transition-all hover:gap-3"
          >
            Ver tudo
            <ArrowRight size={18} />
          </button>
        </div>

        {loading ? (
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6 md:gap-8">
            {[1, 2, 3].map(i => (
              <div key={i} className="bg-slate-100 dark:bg-slate-800 animate-pulse rounded-2xl h-72"></div>
            ))}
          </div>
        ) : featuredProjects.length > 0 ? (
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6 md:gap-8">
            {featuredProjects.map((project, idx) => (
              <div key={project.id} className="animate-fadeIn" style={{ animationDelay: `${(idx + 1) * 150}ms` }}>
                <ProjectCard 
                  project={project} 
                  onView={(id) => {
                    db.incrementProjectViews(id);
                  }}
                />
              </div>
            ))}
          </div>
        ) : (
          <div className="text-center py-16 md:py-20 bg-slate-50 dark:bg-slate-800/10 rounded-2xl border-2 border-dashed border-slate-200 dark:border-slate-700">
            <p className="text-slate-500 text-sm">Nenhum projeto em destaque no momento.</p>
          </div>
        )}
      </section>
    </div>
  );
};

export default Home;
