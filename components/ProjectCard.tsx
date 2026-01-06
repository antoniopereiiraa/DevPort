
import React, { useState } from 'react';
import { ExternalLink, Github } from 'lucide-react';
import { Project } from '../types';

interface ProjectCardProps {
  project: Project;
  onView?: (id: string) => void;
}

const ProjectCard: React.FC<ProjectCardProps> = ({ project, onView }) => {
  const [imageLoaded, setImageLoaded] = useState(false);

  return (
    <div className="group bg-white dark:bg-slate-800 rounded-xl overflow-hidden border border-slate-200 dark:border-slate-700 shadow-sm hover:shadow-xl transition-all duration-300">
      <div className="relative aspect-video overflow-hidden bg-slate-100 dark:bg-slate-900">
        {project.image_url ? (
          <>
            {!imageLoaded && (
              <div className="absolute inset-0 bg-slate-200 dark:bg-slate-700 animate-pulse flex items-center justify-center">
                <div className="w-8 h-8 border-2 border-slate-300 dark:border-slate-600 border-t-blue-500 rounded-full animate-spin"></div>
              </div>
            )}
            <img 
              src={project.image_url} 
              alt={project.title}
              loading="lazy"
              onLoad={() => setImageLoaded(true)}
              className={`w-full h-full object-cover group-hover:scale-110 transition-all duration-700 ${imageLoaded ? 'opacity-100 scale-100' : 'opacity-0 scale-105'}`}
            />
          </>
        ) : (
          <div className="flex items-center justify-center h-full text-slate-400">
            Sem imagem
          </div>
        )}
        {project.featured && (
          <span className="absolute top-3 right-3 bg-blue-600 text-white text-[10px] font-bold px-2 py-1 rounded shadow-lg z-10">
            DESTAQUE
          </span>
        )}
      </div>
      
      <div className="p-5 space-y-3">
        <h3 className="text-xl font-bold text-slate-900 dark:text-slate-100 line-clamp-1">{project.title}</h3>
        <p className="text-sm text-slate-600 dark:text-slate-400 line-clamp-2 h-10">
          {project.description}
        </p>
        
        <div className="flex flex-wrap gap-2">
          {project.technologies.slice(0, 3).map((tech) => (
            <span key={tech} className="bg-slate-100 dark:bg-slate-700 text-slate-600 dark:text-slate-300 text-[10px] uppercase tracking-wider font-semibold px-2 py-1 rounded">
              {tech}
            </span>
          ))}
          {project.technologies.length > 3 && (
            <span className="text-[10px] text-slate-400 font-medium">+{project.technologies.length - 3}</span>
          )}
        </div>

        <div className="pt-4 flex items-center justify-between">
          <button 
            onClick={() => onView?.(project.id)}
            className="flex items-center gap-2 text-blue-600 dark:text-blue-400 text-sm font-semibold hover:underline"
          >
            Ver detalhes
          </button>
          
          <div className="flex items-center gap-3">
            {project.github_url && (
              <a href={project.github_url} target="_blank" rel="noopener noreferrer" className="text-slate-500 hover:text-slate-900 dark:hover:text-white transition-colors">
                <Github size={18} />
              </a>
            )}
            {project.live_url && (
              <a href={project.live_url} target="_blank" rel="noopener noreferrer" className="text-slate-500 hover:text-slate-900 dark:hover:text-white transition-colors">
                <ExternalLink size={18} />
              </a>
            )}
          </div>
        </div>
      </div>
    </div>
  );
};

export default ProjectCard;
