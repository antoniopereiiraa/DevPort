
import React, { useEffect, useState } from 'react';
import { ArrowRight, Download, Code2, GraduationCap, Briefcase, User, Sparkles } from 'lucide-react';
import { db } from '../services/database';
import { Project, Profile } from '../types';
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
      {/* Hero */}
      <section className="relative pt-12 pb-20 md:pt-20 md:pb-32">
        <div className="max-w-7xl mx-auto px-4 text-center">
          <div className="mb-8 flex justify-center animate-scaleIn">
            <div className="avatar-ring avatar-glow">
              <div className="w-24 h-24 md:w-36 md:h-36 rounded-full overflow-hidden bg-slate-100 dark:bg-slate-800 relative">
                {profile?.avatar_url ? (
                  <img
                    src={getOptimizedUrl(profile.avatar_url, { width: 300, quality: 80 })}
                    className="w-full h-full object-cover"
                    alt="Avatar"
                    // @ts-ignore
                    fetchPriority="high"
                  />
                ) : (
                  <div className="w-full h-full flex items-center justify-center text-slate-300"><User size={48} /></div>
                )}
              </div>
            </div>
          </div>

          <div className="pill-badge mb-6 animate-fadeIn mx-auto w-fit">
            <Sparkles size={14} className="text-violet-500" />
            <GraduationCap size={14} />
            {profile?.course || 'Sistemas de Informação'} • {profile?.semester || '4º Período'}
          </div>

          <h1 className="text-4xl md:text-6xl lg:text-7xl font-extrabold mb-6 tracking-tight animate-slideUp">
            <span className="text-slate-900 dark:text-white">Olá, eu sou </span>
            <span className="text-gradient-animated block sm:inline mt-1 sm:mt-0">
              {profile?.full_name || 'Seu Nome'}
            </span>
          </h1>

          <p className="text-base md:text-xl text-slate-600 dark:text-slate-400 max-w-2xl mx-auto mb-10 leading-relaxed animate-slideUp delay-100 px-2">
            {profile?.about_text ? (
              profile.about_text.length > 120 ? `${profile.about_text.substring(0, 120)}...` : profile.about_text
            ) : 'Desenvolvedor em formação apaixonado por criar soluções inovadoras e escaláveis.'}
          </p>

          <div className="flex flex-col sm:flex-row items-center justify-center gap-4 animate-slideUp delay-200">
            <button onClick={() => setActiveTab('projects')} className="btn-primary w-full sm:w-auto">
              Ver projetos
              <ArrowRight size={18} />
            </button>
            <button onClick={() => setActiveTab('about')} className="btn-ghost w-full sm:w-auto">
              Sobre mim
            </button>
          </div>
        </div>
      </section>

      {/* Stats */}
      <section className="py-12 md:py-16">
        <div className="max-w-7xl mx-auto px-4 grid grid-cols-2 md:grid-cols-3 gap-4 md:gap-6">
          {[
            { icon: Briefcase, value: stats.projects, label: 'Projetos', color: 'from-blue-500 to-blue-600', delay: 'delay-100' },
            { icon: Code2, value: stats.techs, label: 'Skills', color: 'from-violet-500 to-violet-600', delay: 'delay-200' },
            { icon: Download, value: stats.certs, label: 'Certificados', color: 'from-cyan-500 to-cyan-600', delay: 'delay-300', span: 'col-span-2 md:col-span-1' },
          ].map(({ icon: Icon, value, label, color, delay, span }) => (
            <div key={label} className={`glass-card p-5 md:p-6 flex flex-col sm:flex-row items-center gap-4 animate-scaleIn ${delay} ${span || ''}`}>
              <div className={`p-3 md:p-4 rounded-2xl bg-gradient-to-br ${color} text-white shadow-lg`}>
                <Icon size={24} />
              </div>
              <div className="text-center sm:text-left">
                <div className="text-2xl md:text-3xl font-black text-slate-900 dark:text-white">
                  {loading ? <div className="h-8 w-12 shimmer rounded-full mb-1" /> : value}
                </div>
                <div className="text-[10px] md:text-sm text-slate-500 uppercase font-bold tracking-wider">{label}</div>
              </div>
            </div>
          ))}
        </div>
      </section>

      {/* Featured Projects */}
      <section className="py-16 md:py-24 max-w-7xl mx-auto px-4">
        <div className="flex flex-col md:flex-row justify-between items-start md:items-end gap-4 mb-12 animate-slideInRight">
          <div>
            <h2 className="section-title mb-3">
              <span className="section-dot" />
              Destaques
            </h2>
            <p className="text-sm md:text-base text-slate-600 dark:text-slate-400 max-w-xl">
              Trabalhos recentes que demonstram minhas principais habilidades técnicas.
            </p>
          </div>
          <button
            onClick={() => setActiveTab('projects')}
            className="pill-badge hover:scale-105 transition-transform duration-300 cursor-pointer"
          >
            Ver tudo
            <ArrowRight size={16} />
          </button>
        </div>

        {loading ? (
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6 md:gap-8">
            {[1, 2, 3].map(i => (
              <div key={i} className="shimmer rounded-3xl h-72" />
            ))}
          </div>
        ) : featuredProjects.length > 0 ? (
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6 md:gap-8">
            {featuredProjects.map((project, idx) => (
              <div key={project.id} className="animate-scaleIn" style={{ animationDelay: `${(idx + 1) * 150}ms` }}>
                <ProjectCard
                  project={project}
                  onView={(id) => db.incrementProjectViews(id)}
                />
              </div>
            ))}
          </div>
        ) : (
          <div className="text-center py-16 glass-card rounded-3xl border-2 border-dashed border-slate-200/50 dark:border-slate-700/50">
            <p className="text-slate-500 text-sm">Nenhum projeto em destaque no momento.</p>
          </div>
        )}
      </section>
    </div>
  );
};

export default Home;
