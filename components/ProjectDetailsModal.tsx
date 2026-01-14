
import React, { useState } from 'react';
import { X, ExternalLink, Github, Cpu, Calendar, Eye, MessageSquare, Images, Maximize2 } from 'lucide-react';
import { Project } from '../types';

interface ProjectDetailsModalProps {
  project: Project;
  isOpen: boolean;
  onClose: () => void;
}

const ProjectDetailsModal: React.FC<ProjectDetailsModalProps> = ({ project, isOpen, onClose }) => {
  const [selectedScreenshot, setSelectedScreenshot] = useState<string | null>(null);

  if (!isOpen) return null;

  return (
    <>
      <div className="fixed inset-0 z-[100] flex items-center justify-center p-2 md:p-6 bg-slate-900/80 backdrop-blur-md animate-fadeIn">
        <div 
          className="bg-white dark:bg-slate-900 w-full max-w-5xl max-h-[95vh] rounded-3xl shadow-2xl border border-slate-200 dark:border-slate-800 overflow-hidden flex flex-col animate-scaleIn"
          onClick={(e) => e.stopPropagation()}
        >
          {/* Header Fixo */}
          <div className="p-4 md:p-6 border-b border-slate-100 dark:border-slate-800 flex justify-between items-center bg-white dark:bg-slate-900 z-10">
            <div className="flex items-center gap-3">
              <div className="p-2 bg-blue-600 rounded-xl text-white">
                <Cpu size={20} />
              </div>
              <div>
                <h3 className="text-lg md:text-xl font-black text-slate-900 dark:text-white leading-none">{project.title}</h3>
                <p className="text-[10px] uppercase font-bold text-slate-400 tracking-widest mt-1">Detalhes do Projeto</p>
              </div>
            </div>
            <button 
              onClick={onClose}
              className="p-2 hover:bg-slate-100 dark:hover:bg-slate-800 rounded-full transition-colors text-slate-400 hover:text-slate-600 dark:hover:text-slate-200"
            >
              <X size={24} />
            </button>
          </div>

          {/* Conteúdo Scrollável */}
          <div className="flex-grow overflow-y-auto p-4 md:p-8 space-y-8 custom-scrollbar">
            {/* Banner Principal */}
            <div className="relative aspect-video w-full rounded-2xl overflow-hidden bg-slate-100 dark:bg-slate-800 border border-slate-200 dark:border-slate-700 shadow-inner">
              {project.image_url ? (
                <img src={project.image_url} alt={project.title} className="w-full h-full object-cover" />
              ) : (
                <div className="w-full h-full flex flex-col items-center justify-center text-slate-300 dark:text-slate-600">
                  <Cpu size={64} className="mb-2 opacity-20" />
                  <span className="text-sm font-bold opacity-30">Visualização indisponível</span>
                </div>
              )}
              {project.featured && (
                <div className="absolute top-4 left-4">
                  <span className="bg-blue-600 text-white text-[10px] font-black px-3 py-1.5 rounded-lg shadow-xl uppercase">Destaque</span>
                </div>
              )}
            </div>

            <div className="grid grid-cols-1 lg:grid-cols-12 gap-8">
              {/* Coluna Esquerda: Informações */}
              <div className="lg:col-span-8 space-y-10">
                <div>
                  <h4 className="text-sm font-black text-slate-900 dark:text-white uppercase tracking-widest mb-4 flex items-center gap-2">
                    <MessageSquare size={16} className="text-blue-600" />
                    Sobre o Projeto
                  </h4>
                  <p className="text-slate-600 dark:text-slate-400 leading-relaxed whitespace-pre-wrap text-sm md:text-base">
                    {project.description}
                  </p>
                </div>

                {/* GALERIA DE SCREENSHOTS (Dashboard/Login/Privados) */}
                {project.screenshots && project.screenshots.length > 0 && (
                  <div className="animate-fadeIn">
                    <h4 className="text-sm font-black text-slate-900 dark:text-white uppercase tracking-widest mb-6 flex items-center gap-2">
                      <Images size={16} className="text-blue-600" />
                      Capturas de Tela do Sistema
                    </h4>
                    <div className="grid grid-cols-2 sm:grid-cols-3 gap-4">
                      {project.screenshots.map((url, idx) => (
                        <div 
                          key={idx} 
                          className="group relative aspect-video rounded-xl overflow-hidden border border-slate-200 dark:border-slate-700 cursor-zoom-in bg-slate-50 dark:bg-slate-800"
                          onClick={() => setSelectedScreenshot(url)}
                        >
                          <img src={url} className="w-full h-full object-cover transition-transform group-hover:scale-110" alt={`Screenshot ${idx + 1}`} />
                          <div className="absolute inset-0 bg-blue-600/20 opacity-0 group-hover:opacity-100 transition-opacity flex items-center justify-center">
                             <Maximize2 size={20} className="text-white" />
                          </div>
                        </div>
                      ))}
                    </div>
                  </div>
                )}
              </div>

              {/* Coluna Direita: Tech & Links */}
              <div className="lg:col-span-4 space-y-8">
                <div className="p-6 bg-slate-50 dark:bg-slate-800/40 rounded-2xl border border-slate-100 dark:border-slate-700 space-y-6">
                  <div>
                    <h4 className="text-xs font-black text-slate-400 uppercase tracking-widest mb-4">Tech Stack</h4>
                    <div className="flex flex-wrap gap-2">
                      {project.technologies.map(tech => (
                        <span key={tech} className="px-3 py-1.5 bg-white dark:bg-slate-900 text-slate-600 dark:text-slate-300 rounded-lg text-[10px] font-bold border border-slate-200 dark:border-slate-800">
                          {tech}
                        </span>
                      ))}
                    </div>
                  </div>

                  <div className="grid grid-cols-2 gap-3">
                    <div className="text-center p-3 bg-white dark:bg-slate-900 rounded-xl border border-slate-100 dark:border-slate-800">
                       <p className="text-[10px] text-slate-400 font-bold uppercase mb-1">Views</p>
                       <p className="text-sm font-black text-slate-900 dark:text-white">{project.views_count || 0}</p>
                    </div>
                    <div className="text-center p-3 bg-white dark:bg-slate-900 rounded-xl border border-slate-100 dark:border-slate-800">
                       <p className="text-[10px] text-slate-400 font-bold uppercase mb-1">Data</p>
                       <p className="text-sm font-black text-slate-900 dark:text-white">{new Date(project.created_at).getFullYear()}</p>
                    </div>
                  </div>
                </div>

                <div className="space-y-3">
                  <h4 className="text-sm font-black text-slate-900 dark:text-white uppercase tracking-widest mb-4">Acesso</h4>
                  {project.live_url ? (
                    <a 
                      href={project.live_url} 
                      target="_blank" 
                      rel="noopener noreferrer"
                      className="flex items-center justify-center gap-3 w-full py-4 bg-blue-600 hover:bg-blue-700 text-white rounded-xl font-black text-xs transition-all shadow-lg shadow-blue-100 dark:shadow-none uppercase tracking-widest"
                    >
                      <ExternalLink size={16} />
                      Ver Demo Online
                    </a>
                  ) : (
                    <div className="p-4 bg-slate-50 dark:bg-slate-800 rounded-xl border border-slate-200 dark:border-slate-700 flex items-center gap-3">
                       <div className="p-2 bg-slate-200 dark:bg-slate-700 rounded-lg text-slate-400">
                         <Maximize2 size={16} />
                       </div>
                       <p className="text-[10px] font-bold text-slate-500 leading-tight uppercase">Sistema Restrito • Use a galeria para visualizar</p>
                    </div>
                  )}
                  {project.github_url && (
                    <a 
                      href={project.github_url} 
                      target="_blank" 
                      rel="noopener noreferrer"
                      className="flex items-center justify-center gap-3 w-full py-4 bg-slate-900 dark:bg-slate-100 text-white dark:text-slate-900 rounded-xl font-black text-xs transition-all shadow-lg hover:opacity-90 uppercase tracking-widest"
                    >
                      <Github size={16} />
                      Código no GitHub
                    </a>
                  )}
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>

      {/* LIGHTBOX DE IMAGEM */}
      {selectedScreenshot && (
        <div 
          className="fixed inset-0 z-[200] bg-black/95 flex items-center justify-center p-4 md:p-10 animate-fadeIn"
          onClick={() => setSelectedScreenshot(null)}
        >
          <button className="absolute top-4 right-4 text-white p-2 bg-white/10 rounded-full hover:bg-white/20 transition-all">
            <X size={32} />
          </button>
          <img src={selectedScreenshot} className="max-w-full max-h-full object-contain shadow-2xl animate-scaleIn" alt="Screenshot Full" />
        </div>
      )}
    </>
  );
};

export default ProjectDetailsModal;
