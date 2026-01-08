
import React, { useState, useEffect } from 'react';
import { ExternalLink, Github, Image as ImageIcon } from 'lucide-react';
import { Project } from '../types';

interface ProjectCardProps {
  project: Project;
  onView?: (id: string) => void;
}

const ProjectCard: React.FC<ProjectCardProps> = ({ project, onView }) => {
  const [imageLoaded, setImageLoaded] = useState(false);
  const [error, setError] = useState(false);

  // Garantir que o estado de carregamento seja resetado se a imagem mudar
  useEffect(() => {
    setImageLoaded(false);
    setError(false);
  }, [project.image_url]);

  const handleExplore = (e: React.MouseEvent) => {
    e.stopPropagation();
    
    // Contabiliza a visualização no banco de dados
    if (onView) {
      onView(project.id);
    }

    // Abre o link em nova aba
    const targetUrl = project.live_url || project.github_url;
    if (targetUrl) {
      window.open(targetUrl, '_blank', 'noopener,noreferrer');
    }
  };

  const hasLink = !!(project.live_url || project.github_url);

  return (
    <div className="group bg-white dark:bg-slate-800 rounded-2xl overflow-hidden border border-slate-200 dark:border-slate-700 shadow-sm hover:shadow-2xl transition-all duration-500 hover:-translate-y-1">
      <div className="relative aspect-[16/10] overflow-hidden bg-slate-100 dark:bg-slate-900">
        
        {/* Placeholder / Shimmer Effect */}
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
            className={`w-full h-full object-cover group-hover:scale-105 transition-all duration-1000 ease-out ${
              imageLoaded ? 'opacity-100' : 'opacity-0'
            }`}
          />
        ) : (
          <div className="flex flex-col items-center justify-center h-full text-slate-400 bg-slate-50 dark:bg-slate-900/50">
            <ImageIcon size={40} className="mb-2 opacity-20" />
            <span className="text-xs font-medium opacity-40">Sem imagem disponível</span>
          </div>
        )}

        {/* Badge de Destaque */}
        {project.featured && (
          <div className="absolute top-4 left-4 z-10">
            <span className="bg-blue-600/90 backdrop-blur-md text-white text-[10px] font-black px-3 py-1.5 rounded-full shadow-xl uppercase tracking-tighter">
              Destaque
            </span>
          </div>
        )}

        {/* Overlay no Hover para Desktop */}
        <div className="absolute inset-0 bg-gradient-to-t from-slate-900/60 via-transparent to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-300 pointer-events-none"></div>
      </div>
      
      <div className="p-6 space-y-4">
        <div>
          <h3 className="text-xl font-bold text-slate-900 dark:text-slate-100 line-clamp-1 group-hover:text-blue-600 transition-colors">
            {project.title}
          </h3>
          <p className="text-sm text-slate-600 dark:text-slate-400 line-clamp-2 mt-2 leading-relaxed min-h-[40px]">
            {project.description}
          </p>
        </div>
        
        <div className="flex flex-wrap gap-2">
          {project.technologies.slice(0, 3).map((tech) => (
            <span key={tech} className="bg-slate-50 dark:bg-slate-700/50 text-slate-600 dark:text-slate-300 text-[10px] uppercase tracking-widest font-bold px-2.5 py-1 rounded-lg border border-slate-100 dark:border-slate-600/50">
              {tech}
            </span>
          ))}
          {project.technologies.length > 3 && (
            <span className="text-[10px] text-slate-400 font-bold self-center">+{project.technologies.length - 3}</span>
          )}
        </div>

        <div className="pt-2 flex items-center justify-between border-t border-slate-50 dark:border-slate-700/50 mt-4">
          <button 
            onClick={handleExplore}
            disabled={!hasLink}
            className={`flex items-center gap-2 text-sm font-bold transition-all ${
              hasLink 
                ? 'text-blue-600 dark:text-blue-400 hover:gap-3 cursor-pointer' 
                : 'text-slate-400 cursor-not-allowed'
            }`}
          >
            {hasLink ? 'Explorar projeto' : 'Em breve'}
            {hasLink && <ExternalLink size={14} />}
          </button>
          
          <div className="flex items-center gap-2">
            {project.github_url && (
              <a 
                href={project.github_url} 
                target="_blank" 
                rel="noopener noreferrer" 
                className="p-2 text-slate-400 hover:text-slate-900 dark:hover:text-white hover:bg-slate-100 dark:hover:bg-slate-700 rounded-xl transition-all"
                title="Ver Código"
              >
                <Github size={20} />
              </a>
            )}
            {project.live_url && (
              <a 
                href={project.live_url} 
                target="_blank" 
                rel="noopener noreferrer" 
                className="p-2 text-slate-400 hover:text-blue-600 hover:bg-blue-50 dark:hover:bg-blue-900/30 rounded-xl transition-all"
                title="Acessar Demo"
              >
                <ExternalLink size={20} />
              </a>
            )}
          </div>
        </div>
      </div>
    </div>
  );
};

export default ProjectCard;
