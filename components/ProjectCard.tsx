
import React, { useState, useEffect } from 'react';
import { ExternalLink, Github, Image as ImageIcon, Info } from 'lucide-react';
import { Project } from '../types';
import ProjectDetailsModal from './ProjectDetailsModal';

interface ProjectCardProps {
  project: Project;
  onView?: (id: string) => void;
}

const ProjectCard: React.FC<ProjectCardProps> = ({ project, onView }) => {
  const [imageLoaded, setImageLoaded] = useState(false);
  const [error, setError] = useState(false);
  const [isModalOpen, setIsModalOpen] = useState(false);

  // Garantir que o estado de carregamento seja resetado se a imagem mudar
  useEffect(() => {
    setImageLoaded(false);
    setError(false);
  }, [project.image_url]);

  const handleOpenDetails = () => {
    if (onView) onView(project.id);
    setIsModalOpen(true);
  };

  const handleOpenDemo = (e: React.MouseEvent) => {
    e.stopPropagation();
    if (onView) onView(project.id);
    if (project.live_url) {
      window.open(project.live_url, '_blank', 'noopener,noreferrer');
    }
  };

  return (
    <>
      <div className="group bg-white dark:bg-slate-800 rounded-3xl overflow-hidden border border-slate-200 dark:border-slate-700 shadow-sm hover:shadow-2xl transition-all duration-500 flex flex-col h-full">
        {/* Container da Imagem */}
        <div className="relative aspect-[16/10] overflow-hidden bg-slate-100 dark:bg-slate-900 cursor-pointer" onClick={handleOpenDetails}>
          {!imageLoaded && !error && (
            <div className="absolute inset-0 shimmer z-0 flex items-center justify-center">
              <ImageIcon className="text-slate-300 dark:text-slate-700 animate-pulse" size={48} />
            </div>
          )}

          {project.image_url && !error ? (
            <img 
              src={project.image_url} 
              alt={project.title}
              loading="lazy"
              onLoad={() => setImageLoaded(true)}
              onError={() => setError(true)}
              className={`w-full h-full object-cover group-hover:scale-110 transition-all duration-700 ease-out ${
                imageLoaded ? 'opacity-100' : 'opacity-0'
              }`}
            />
          ) : (
            <div className="flex flex-col items-center justify-center h-full text-slate-400 bg-slate-50 dark:bg-slate-900/50">
              <ImageIcon size={40} className="mb-2 opacity-20" />
              <span className="text-xs font-medium opacity-40 uppercase tracking-widest">Sem Preview</span>
            </div>
          )}

          {/* Badge de Destaque */}
          {project.featured && (
            <div className="absolute top-4 left-4 z-10">
              <span className="bg-blue-600/90 backdrop-blur-md text-white text-[10px] font-black px-3 py-1.5 rounded-lg shadow-xl uppercase tracking-tighter">
                Destaque
              </span>
            </div>
          )}

          {/* Overlay no Hover */}
          <div className="absolute inset-0 bg-blue-600/20 opacity-0 group-hover:opacity-100 transition-opacity duration-300 flex items-center justify-center pointer-events-none">
            <div className="p-3 bg-white text-blue-600 rounded-full shadow-2xl transform translate-y-4 group-hover:translate-y-0 transition-transform duration-300">
               <Info size={24} />
            </div>
          </div>
        </div>
        
        {/* Conteúdo do Card */}
        <div className="p-6 space-y-4 flex flex-col flex-grow">
          <div className="flex-grow">
            <h3 className="text-xl font-bold text-slate-900 dark:text-slate-100 line-clamp-1 group-hover:text-blue-600 transition-colors mb-2">
              {project.title}
            </h3>
            <p className="text-sm text-slate-500 dark:text-slate-400 line-clamp-2 leading-relaxed h-[40px]">
              {project.description}
            </p>
          </div>
          
          <div className="flex flex-wrap gap-2">
            {project.technologies.slice(0, 3).map((tech) => (
              <span key={tech} className="bg-slate-50 dark:bg-slate-700/40 text-slate-500 dark:text-slate-400 text-[9px] uppercase tracking-widest font-black px-2 py-1 rounded-md border border-slate-100 dark:border-slate-600/50">
                {tech}
              </span>
            ))}
            {project.technologies.length > 3 && (
              <span className="text-[9px] text-slate-400 font-black self-center">+{project.technologies.length - 3}</span>
            )}
          </div>

          {/* Ações */}
          <div className="pt-4 flex items-center gap-2 border-t border-slate-100 dark:border-slate-700/50 mt-auto">
            <button 
              onClick={handleOpenDetails}
              className="flex-grow flex items-center justify-center gap-2 py-3 bg-slate-50 dark:bg-slate-800 text-slate-700 dark:text-slate-200 rounded-xl text-xs font-black uppercase tracking-widest hover:bg-slate-100 dark:hover:bg-slate-700 transition-all border border-slate-200 dark:border-slate-700"
            >
              <Info size={14} />
              Detalhes
            </button>
            
            {project.live_url && (
              <button 
                onClick={handleOpenDemo}
                className="flex-grow flex items-center justify-center gap-2 py-3 bg-blue-600 hover:bg-blue-700 text-white rounded-xl text-xs font-black uppercase tracking-widest transition-all shadow-md shadow-blue-50 dark:shadow-none"
              >
                <ExternalLink size={14} />
                Demo
              </button>
            )}

            {project.github_url && (
              <a 
                href={project.github_url} 
                target="_blank" 
                rel="noopener noreferrer" 
                onClick={(e) => e.stopPropagation()}
                className="p-3 text-slate-400 hover:text-slate-900 dark:hover:text-white hover:bg-slate-100 dark:hover:bg-slate-700 rounded-xl transition-all border border-transparent hover:border-slate-200 dark:hover:border-slate-600"
                title="GitHub"
              >
                <Github size={18} />
              </a>
            )}
          </div>
        </div>
      </div>

      {/* Modal de Detalhes */}
      <ProjectDetailsModal 
        project={project} 
        isOpen={isModalOpen} 
        onClose={() => setIsModalOpen(false)} 
      />
    </>
  );
};

export default ProjectCard;
