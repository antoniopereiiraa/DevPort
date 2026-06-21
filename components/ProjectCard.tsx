
import React, { useState, useEffect } from 'react';
import { ExternalLink, Github, Image as ImageIcon, Info, ArrowRight } from 'lucide-react';
import { Project } from '../types';
import { getOptimizedUrl } from '../lib/imageUtils';

interface ProjectCardProps {
  project: Project;
  onView?: (id: string) => void;
}

const ProjectCard: React.FC<ProjectCardProps> = ({ project, onView }) => {
  const [imageLoaded, setImageLoaded] = useState(false);
  const [error, setError] = useState(false);

  useEffect(() => {
    setImageLoaded(false);
    setError(false);
  }, [project.image_url]);

  const handleOpenDetails = () => {
    if (onView) onView(project.id);
    window.location.hash = `#/project/${project.id}`;
  };

  const handleOpenDemo = (e: React.MouseEvent) => {
    e.stopPropagation();
    if (onView) onView(project.id);
    if (project.live_url) {
      window.open(project.live_url, '_blank', 'noopener,noreferrer');
    }
  };

  return (
    <div className="group glass-card rounded-3xl overflow-hidden flex flex-col h-full border border-[var(--window-border)] bg-[var(--glass-bg)] hover:shadow-[0_0_30px_var(--accent-from)]/20">
      <div className="relative aspect-[16/10] overflow-hidden bg-slate-200/50 dark:bg-slate-900/50 cursor-pointer" onClick={handleOpenDetails}>
        {!imageLoaded && !error && (
          <div className="absolute inset-0 shimmer z-0 flex items-center justify-center">
            <div className="w-16 h-16 rounded-full bg-[var(--glass-bg)] flex items-center justify-center animate-pulse border border-[var(--window-border)]">
              <ImageIcon className="text-slate-400 dark:text-slate-600" size={32} />
            </div>
          </div>
        )}

        {project.image_url && !error ? (
          <img
            src={getOptimizedUrl(project.image_url, { width: 600, quality: 75 })}
            alt={project.title}
            loading="lazy"
            onLoad={() => setImageLoaded(true)}
            onError={() => setError(true)}
            className={`w-full h-full object-cover group-hover:scale-110 transition-transform duration-700 ease-out ${
              imageLoaded ? 'opacity-100' : 'opacity-0'
            }`}
          />
        ) : (
          <div className="flex flex-col items-center justify-center h-full text-slate-400">
            <ImageIcon size={40} className="mb-2 opacity-30" />
            <span className="font-mono text-xs opacity-60 uppercase tracking-widest">&lt;Sem_Preview/&gt;</span>
          </div>
        )}

        {project.featured && (
          <div className="absolute top-4 left-4 z-10">
            <span className="px-3 py-1 rounded-full text-[10px] font-bold uppercase tracking-wider bg-[var(--accent-from)] text-white shadow-[0_0_10px_var(--accent-from)]/50 backdrop-blur-md">
              Destaque
            </span>
          </div>
        )}

        <div className="absolute inset-0 bg-gradient-to-t from-[var(--accent-from)]/30 to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-500 flex items-center justify-center pointer-events-none">
          <div className="p-4 bg-[var(--glass-bg)] rounded-full text-[var(--accent-from)] transform translate-y-4 group-hover:translate-y-0 transition-transform duration-300 shadow-xl border border-[var(--window-border)]">
            <ArrowRight size={22} />
          </div>
        </div>
      </div>

      <div className="p-6 space-y-4 flex flex-col flex-grow">
        <div className="flex-grow">
          <h3 className="text-xl font-sans font-bold text-slate-800 dark:text-white line-clamp-1 group-hover:text-[var(--accent-from)] transition-colors duration-300 mb-2">
            {project.title}
          </h3>
          <p className="text-sm font-mono text-slate-600 dark:text-slate-400 line-clamp-2 leading-relaxed h-[40px] tracking-wide">
            {project.description}
          </p>
        </div>

        <div className="flex flex-wrap gap-2 pt-2">
          {project.technologies.slice(0, 3).map((tech) => (
            <span key={tech} className="px-2.5 py-1 rounded-md text-[10px] font-mono font-bold uppercase tracking-widest bg-[var(--glass-bg)] border border-[var(--window-border)] text-[var(--accent-from)]">
              {tech}
            </span>
          ))}
          {project.technologies.length > 3 && (
            <span className="px-2.5 py-1 rounded-md text-[10px] font-mono font-bold uppercase tracking-widest bg-[var(--glass-bg)] border border-[var(--window-border)] text-slate-500">
              +{project.technologies.length - 3}
            </span>
          )}
        </div>

        <div className="pt-5 flex items-center gap-3 border-t border-[var(--window-border)] mt-auto">
          <button
            onClick={handleOpenDetails}
            className="flex-grow flex items-center justify-center gap-2 py-2.5 bg-[var(--glass-bg)] border border-[var(--window-border)] rounded-full text-xs font-mono font-bold uppercase tracking-wider hover:bg-[var(--accent-from)]/10 hover:text-[var(--accent-from)] hover:border-[var(--accent-from)] transition-all duration-300 text-slate-600 dark:text-slate-300"
          >
            <Info size={14} />
            Detalhes
          </button>

          {project.live_url && (
            <button
              onClick={handleOpenDemo}
              className="flex-grow flex items-center justify-center gap-2 py-2.5 btn-primary !py-2.5 !px-4 !text-xs font-mono shadow-[0_4px_15px_var(--accent-from)]/30"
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
              className="p-2.5 bg-[var(--glass-bg)] border border-[var(--window-border)] rounded-full text-slate-500 hover:text-[var(--accent-from)] hover:border-[var(--accent-from)] hover:bg-[var(--accent-from)]/10 hover:scale-110 transition-all duration-300"
              title="GitHub"
            >
              <Github size={18} />
            </a>
          )}
        </div>
      </div>
    </div>
  );
};

export default ProjectCard;
