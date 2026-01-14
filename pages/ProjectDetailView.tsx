
import React, { useEffect, useState } from 'react';
import { 
  ArrowLeft, ExternalLink, Github, Cpu, Calendar, Eye, 
  Images, Maximize2, X, ChevronRight, Share2, Info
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
      <div className="min-h-screen bg-slate-50 dark:bg-slate-900 flex flex-col items-center justify-center">
        <div className="w-12 h-12 border-4 border-blue-600 border-t-transparent rounded-full animate-spin"></div>
        <p className="mt-4 text-slate-500 font-bold uppercase tracking-widest text-xs">Carregando Projeto...</p>
      </div>
    );
  }

  if (!project) {
    return (
      <div className="min-h-screen flex flex-col items-center justify-center p-4">
        <Info size={48} className="text-slate-300 mb-4" />
        <h2 className="text-2xl font-bold text-slate-900 dark:text-white mb-2">Projeto não encontrado</h2>
        <button onClick={onBack} className="text-blue-600 font-bold hover:underline">Voltar para projetos</button>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-white dark:bg-slate-950 animate-fadeIn">
      {/* Hero Header */}
      <section className="relative h-[40vh] md:h-[60vh] overflow-hidden group">
        <div className="absolute inset-0 bg-slate-900/40 z-10"></div>
        <div className="absolute inset-0 bg-gradient-to-t from-white dark:from-slate-950 via-transparent to-transparent z-20"></div>
        
        {project.image_url ? (
          <img src={project.image_url} alt={project.title} className="w-full h-full object-cover transition-transform duration-1000 group-hover:scale-105" />
        ) : (
          <div className="w-full h-full bg-slate-200 dark:bg-slate-800 flex items-center justify-center">
            <Cpu size={120} className="text-slate-300 dark:text-slate-700 opacity-20" />
          </div>
        )}

        <div className="absolute bottom-0 left-0 right-0 z-30 p-6 md:p-20">
          <div className="max-w-7xl mx-auto">
            <div className="flex flex-col md:flex-row md:items-end justify-between gap-8">
              <div className="space-y-4 animate-slideUp">
                <button 
                  onClick={onBack}
                  className="inline-flex items-center gap-2 px-4 py-2 bg-white/10 backdrop-blur-md border border-white/20 text-white rounded-full text-xs font-black uppercase tracking-widest hover:bg-white/20 transition-all mb-4"
                >
                  <ArrowLeft size={14} />
                  Voltar
                </button>
                <div className="flex items-center gap-3">
                  <span className="px-3 py-1 bg-blue-600 text-white text-[10px] font-black rounded-lg uppercase tracking-tighter shadow-lg">
                    {project.featured ? 'Destaque' : 'Projeto Acadêmico'}
                  </span>
                  <span className="text-slate-400 font-bold text-xs uppercase tracking-widest flex items-center gap-2">
                    <Eye size={14} /> {project.views_count || 0} visualizações
                  </span>
                </div>
                <h1 className="text-4xl md:text-7xl font-black text-slate-900 dark:text-white leading-none">
                  {project.title}
                </h1>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Main Content Grid */}
      <section className="max-w-7xl mx-auto px-6 md:px-20 py-12 md:py-24">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-24">
          
          {/* Lado Esquerdo: Narrativa */}
          <div className="lg:col-span-7 space-y-16">
            <div className="space-y-8 animate-fadeIn delay-100">
              <div className="flex items-center gap-4">
                 <div className="w-12 h-1.5 bg-blue-600 rounded-full"></div>
                 <h2 className="text-xl md:text-2xl font-black text-slate-900 dark:text-white uppercase tracking-tight">Sobre o Desenvolvimento</h2>
              </div>
              <p className="text-lg md:text-2xl text-slate-600 dark:text-slate-400 leading-relaxed font-medium whitespace-pre-wrap">
                {project.description}
              </p>
            </div>

            {/* Screenshots Gallery */}
            {project.screenshots && project.screenshots.length > 0 && (
              <div className="pt-16 border-t border-slate-100 dark:border-slate-800 space-y-10 animate-fadeIn delay-200">
                <div className="flex items-center justify-between">
                  <h3 className="text-xl font-black text-slate-900 dark:text-white uppercase tracking-widest flex items-center gap-3">
                    <Images className="text-blue-600" /> Interface & Detalhes
                  </h3>
                  <span className="text-[10px] text-slate-400 font-bold uppercase tracking-widest">{project.screenshots.length} imagens</span>
                </div>
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-6">
                  {project.screenshots.map((url, idx) => (
                    <div 
                      key={idx} 
                      className="group relative aspect-video rounded-3xl overflow-hidden border border-slate-200 dark:border-slate-800 bg-slate-50 dark:bg-slate-900 cursor-zoom-in hover:shadow-2xl transition-all duration-500"
                      onClick={() => setSelectedScreenshot(url)}
                    >
                      <img src={url} className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-105" alt={`Captura ${idx + 1}`} />
                      <div className="absolute inset-0 bg-blue-600/40 opacity-0 group-hover:opacity-100 transition-opacity flex items-center justify-center">
                         <Maximize2 size={32} className="text-white transform scale-50 group-hover:scale-100 transition-transform duration-500" />
                      </div>
                    </div>
                  ))}
                </div>
              </div>
            )}
          </div>

          {/* Lado Direito: Dashboard Sidebar */}
          <div className="lg:col-span-5 space-y-8 h-fit lg:sticky lg:top-24">
            <div className="p-8 md:p-12 bg-slate-50 dark:bg-slate-900/50 rounded-[3rem] border border-slate-200 dark:border-slate-800 shadow-sm space-y-12">
              
              {/* Stack Tecnológica */}
              <div className="space-y-6">
                <h4 className="text-[10px] font-black text-slate-400 uppercase tracking-[0.3em]">Stack Tecnológica</h4>
                <div className="flex flex-wrap gap-3">
                  {project.technologies.map(tech => (
                    <span key={tech} className="px-5 py-2.5 bg-white dark:bg-slate-800 text-slate-700 dark:text-slate-200 rounded-2xl text-xs font-black border border-slate-200 dark:border-slate-700 shadow-sm transition-all hover:border-blue-500">
                      {tech}
                    </span>
                  ))}
                </div>
              </div>

              {/* Informações Finais */}
              <div className="grid grid-cols-2 gap-4">
                <div className="bg-white dark:bg-slate-800 p-6 rounded-3xl border border-slate-100 dark:border-slate-700 text-center flex flex-col items-center">
                  <Calendar size={24} className="mb-3 text-blue-600" />
                  <p className="text-[10px] text-slate-400 font-bold uppercase">Lançado em</p>
                  <p className="text-xl font-black text-slate-900 dark:text-white">{new Date(project.created_at).getFullYear()}</p>
                </div>
                <div className="bg-white dark:bg-slate-800 p-6 rounded-3xl border border-slate-100 dark:border-slate-700 text-center flex flex-col items-center">
                  <Share2 size={24} className="mb-3 text-indigo-600" />
                  <p className="text-[10px] text-slate-400 font-bold uppercase">Plataforma</p>
                  <p className="text-xl font-black text-slate-900 dark:text-white">Web App</p>
                </div>
              </div>

              {/* Call to Actions */}
              <div className="space-y-4 pt-6">
                {project.live_url ? (
                  <a 
                    href={project.live_url} 
                    target="_blank" 
                    rel="noopener noreferrer"
                    className="flex items-center justify-center gap-4 w-full py-5 bg-blue-600 hover:bg-blue-700 text-white rounded-[1.5rem] font-black text-sm transition-all shadow-2xl shadow-blue-500/30 uppercase tracking-[0.1em] active:scale-[0.98]"
                  >
                    <ExternalLink size={20} />
                    Ver Projeto Online
                  </a>
                ) : (
                   <div className="p-8 bg-slate-100 dark:bg-slate-800/80 rounded-[1.5rem] border-2 border-dashed border-slate-200 dark:border-slate-700 flex flex-col items-center text-center gap-4">
                      <p className="text-[10px] font-black text-slate-400 uppercase tracking-tighter leading-relaxed">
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
                    className="flex items-center justify-center gap-4 w-full py-5 bg-slate-900 dark:bg-slate-100 text-white dark:text-slate-900 rounded-[1.5rem] font-black text-sm transition-all shadow-xl hover:opacity-95 uppercase tracking-[0.1em] active:scale-[0.98]"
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
