
import React, { useEffect, useState } from 'react';
import { 
  ArrowLeft, ExternalLink, Github, Cpu, Calendar, Eye, 
  Images, Maximize2, X, Share2, Info
} from 'lucide-react';
import { db } from '../services/database';
import { Project } from '../types';

interface ProjectDetailViewProps {
  id: string;
  onBack: () => void;
}

const ProjectDetailView: React.FC<ProjectDetailViewProps> = ({ id, onBack }) => {
  const [project, setProject] = useState<Project | null>(null);
  const [loading, setLoading] = useState(true);
  const [selectedScreenshot, setSelectedScreenshot] = useState<string | null>(null);

  useEffect(() => {
    async function loadProject() {
      try {
        setLoading(true);
        const projects = await db.getProjects();
        const found = projects.find(p => p.id === id);
        if (found) {
          setProject(found);
          await db.incrementProjectViews(id);
        }
      } catch (err) {
        console.error("Erro ao carregar detalhes do projeto:", err);
      } finally {
        setLoading(false);
      }
    }
    loadProject();
  }, [id]);

  if (loading) {
    return (
      <div className="flex min-h-[70vh] flex-col items-center justify-center bg-slate-50 dark:bg-[#050816]">
        <div className="h-10 w-10 animate-spin rounded-full border-4 border-violet-600 border-t-transparent"></div>
        <p className="mt-4 text-xs font-medium text-slate-500 dark:text-slate-400">Carregando projeto...</p>
      </div>
    );
  }

  if (!project) {
    return (
      <div className="min-h-screen flex flex-col items-center justify-center p-4">
        <Info size={42} className="mb-4 text-slate-300 dark:text-slate-600" />
        <h2 className="mb-2 text-2xl font-bold text-slate-900 dark:text-white">Projeto não encontrado</h2>
        <button onClick={onBack} className="font-semibold text-violet-700 hover:underline dark:text-violet-300">Voltar para projetos</button>
      </div>
    );
  }

  return (
    <div className="min-h-screen animate-fadeIn bg-slate-50 dark:bg-[#050816]">
      {/* Hero Header */}
      <section className="relative h-[40vh] md:h-[60vh] overflow-hidden group">
        <div className="absolute inset-0 z-10 bg-slate-950/45"></div>
        <div className="absolute inset-0 z-20 bg-gradient-to-t from-[#050816] via-[#050816]/25 to-[#050816]/20"></div>
        
        {project.image_url ? (
          <img src={project.image_url} alt={project.title} className="w-full h-full object-cover transition-transform duration-1000 group-hover:scale-105" />
        ) : (
          <div className="w-full h-full bg-slate-200 dark:bg-slate-800 flex items-center justify-center">
            <Cpu size={120} className="text-slate-300 dark:text-slate-700 opacity-20" />
          </div>
        )}

        <div className="absolute bottom-0 left-0 right-0 z-30 p-4 sm:p-6 md:p-20">
          <div className="max-w-7xl mx-auto">
            <div className="flex flex-col md:flex-row md:items-end justify-between gap-8">
              <div className="space-y-4 animate-slideUp">
                <button 
                  onClick={onBack}
                  className="mb-4 inline-flex items-center gap-2 rounded-md border border-white/20 bg-slate-950/30 px-4 py-2 text-xs font-semibold text-white backdrop-blur-md transition hover:bg-white/15"
                >
                  <ArrowLeft size={14} />
                  Voltar
                </button>
                <div className="flex items-center gap-3">
                  <span className="rounded-md bg-violet-600 px-2.5 py-1 text-[10px] font-semibold text-white">
                    {project.featured ? 'Destaque' : 'Projeto Acadêmico'}
                  </span>
                  <span className="flex items-center gap-2 text-xs font-medium text-slate-300">
                    <Eye size={14} /> {project.views_count || 0} visualizações
                  </span>
                </div>
                <h1 className="text-3xl font-bold leading-tight text-white sm:text-5xl md:text-7xl">
                  {project.title}
                </h1>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Main Content Grid */}
      <section className="mx-auto max-w-7xl px-4 py-8 sm:px-10 sm:py-12 lg:px-12 lg:py-16">
        <div className="grid grid-cols-1 gap-8 lg:grid-cols-12 lg:gap-12">
          
          {/* Lado Esquerdo: Narrativa */}
          <div className="space-y-12 lg:col-span-7">
            <div className="space-y-8 animate-fadeIn delay-100">
              <div className="flex items-center gap-3">
                 <div className="h-6 w-1 rounded-full bg-violet-500"></div>
                 <h2 className="text-lg font-semibold text-slate-900 dark:text-white sm:text-xl">Sobre o desenvolvimento</h2>
              </div>
              <p className="whitespace-pre-wrap text-base leading-7 text-slate-600 dark:text-slate-300 sm:text-lg sm:leading-8">
                {project.description}
              </p>
            </div>

            {/* Screenshots Gallery */}
            {project.screenshots && project.screenshots.length > 0 && (
              <div className="space-y-6 border-t border-slate-200 pt-8 animate-fadeIn delay-200 dark:border-slate-800">
                <div className="flex items-center justify-between">
                  <h3 className="flex items-center gap-3 text-lg font-semibold text-slate-900 dark:text-white">
                    <Images className="text-violet-600 dark:text-violet-300" /> Interface e detalhes
                  </h3>
                  <span className="text-[10px] text-slate-400 font-bold uppercase tracking-widest">{project.screenshots.length} imagens</span>
                </div>
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-6">
                  {project.screenshots.map((url, idx) => (
                    <button
                      key={idx} 
                      type="button"
                      aria-label={`Ampliar captura ${idx + 1}`}
                      className="group relative aspect-video overflow-hidden rounded-xl border border-slate-200 bg-white transition hover:border-violet-400 hover:shadow-xl dark:border-slate-800 dark:bg-slate-900"
                      onClick={() => setSelectedScreenshot(url)}
                    >
                      <img src={url} className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-105" alt={`Captura ${idx + 1}`} />
                      <div className="absolute inset-0 flex items-center justify-center bg-violet-600/35 opacity-0 transition-opacity group-hover:opacity-100">
                         <Maximize2 size={32} className="text-white transform scale-50 group-hover:scale-100 transition-transform duration-500" />
                      </div>
                    </button>
                  ))}
                </div>
              </div>
            )}
          </div>

          {/* Lado Direito: Dashboard Sidebar */}
          <div className="h-fit space-y-5 lg:sticky lg:top-24 lg:col-span-5">
            <div className="space-y-6 rounded-2xl border border-slate-200 bg-white p-4 shadow-sm dark:border-slate-800 dark:bg-[#0b1120] sm:space-y-8 sm:rounded-xl sm:p-7">
              
              {/* Stack Tecnológica */}
              <div className="space-y-6">
                <h4 className="text-xs font-semibold uppercase tracking-wider text-slate-500 dark:text-slate-400">Stack tecnológica</h4>
                <div className="flex flex-wrap gap-3">
                  {project.technologies.map(tech => (
                    <span key={tech} className="rounded-md border border-violet-200 bg-violet-50 px-3 py-2 text-xs font-medium text-violet-700 transition hover:border-violet-400 dark:border-violet-500/20 dark:bg-violet-500/10 dark:text-violet-300">
                      {tech}
                    </span>
                  ))}
                </div>
              </div>

              {/* Informações Finais */}
              <div className="grid grid-cols-2 gap-4">
                <div className="flex flex-col items-center rounded-lg border border-slate-200 bg-slate-50 p-4 text-center dark:border-slate-800 dark:bg-slate-900/70">
                  <Calendar size={20} className="mb-2 text-violet-600 dark:text-violet-300" />
                  <p className="text-[10px] text-slate-400 font-bold uppercase">Lançado em</p>
                  <p className="text-lg font-semibold text-slate-900 dark:text-white">{new Date(project.created_at).getFullYear()}</p>
                </div>
                <div className="flex flex-col items-center rounded-lg border border-slate-200 bg-slate-50 p-4 text-center dark:border-slate-800 dark:bg-slate-900/70">
                  <Share2 size={20} className="mb-2 text-violet-600 dark:text-violet-300" />
                  <p className="text-[10px] text-slate-400 font-bold uppercase">Plataforma</p>
                  <p className="text-lg font-semibold text-slate-900 dark:text-white">Web App</p>
                </div>
              </div>

              {/* Call to Actions */}
              <div className="space-y-4 pt-6">
                {project.live_url ? (
                  <a 
                    href={project.live_url} 
                    target="_blank" 
                    rel="noopener noreferrer"
                    className="flex w-full items-center justify-center gap-3 rounded-md bg-violet-600 py-3.5 text-sm font-semibold text-white transition hover:bg-violet-500"
                  >
                    <ExternalLink size={20} />
                    Ver Projeto Online
                  </a>
                ) : (
                   <div className="flex flex-col items-center gap-2 rounded-lg border border-dashed border-slate-300 bg-slate-50 p-6 text-center dark:border-slate-700 dark:bg-slate-900/70">
                       <p className="text-xs font-medium leading-relaxed text-slate-500 dark:text-slate-400">
                        Este projeto é restrito <br/>
                        <span className="text-slate-400/60 lowercase font-medium italic">Confira as capturas de tela</span>
                      </p>
                   </div>
                )}
                
                {project.github_url && (
                  <a 
                    href={project.github_url} 
                    target="_blank" 
                    rel="noopener noreferrer"
                    className="flex w-full items-center justify-center gap-3 rounded-md border border-slate-200 bg-white py-3.5 text-sm font-semibold text-slate-800 transition hover:border-violet-400 hover:text-violet-700 dark:border-slate-700 dark:bg-slate-900 dark:text-slate-200 dark:hover:text-violet-300"
                  >
                    <Github size={20} />
                    Repositório no GitHub
                  </a>
                )}
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Lightbox para imagens em tela cheia */}
      {selectedScreenshot && (
        <div 
          className="fixed inset-0 z-[200] bg-slate-950/98 flex items-center justify-center p-6 md:p-12 animate-fadeIn"
          onClick={() => setSelectedScreenshot(null)}
        >
          <button className="absolute top-10 right-10 text-white p-4 bg-white/10 rounded-full hover:bg-white/20 transition-all z-[210]">
            <X size={40} />
          </button>
          <img 
            src={selectedScreenshot} 
            className="max-w-full max-h-full object-contain shadow-2xl animate-scaleIn rounded-3xl" 
            alt="Preview detalhado" 
          />
        </div>
      )}
    </div>
  );
};

export default ProjectDetailView;
