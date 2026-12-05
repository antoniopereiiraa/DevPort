
import React, { useState, useEffect } from 'react';
import { ExternalLink, Github, Image as ImageIcon, Info, ArrowRight } from 'lucide-react';
import { Project } from '../types';
import { getOptimizedUrl } from '../lib/imageUtils';
import { getLocalizedText, useLanguage } from '../lib/i18n';

interface ProjectCardProps {
  project: Project;
  onView?: (id: string) => void;
  displayIndex?: string;
}

const ProjectCard: React.FC<ProjectCardProps> = ({ project, onView, displayIndex }) => {
  const { language, t } = useLanguage();
  const title = getLocalizedText(project, 'title', language, project.title);
  const description = getLocalizedText(project, 'description', language, project.description);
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
    <article className="group flex h-full flex-col overflow-hidden rounded-xl border border-slate-200 bg-white transition hover:-translate-y-1 hover:border-violet-400/60 hover:shadow-xl hover:shadow-violet-950/10 dark:border-slate-800 dark:bg-[#0b1120] dark:hover:border-violet-500/40">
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
            <span className="font-mono text-xs opacity-60 uppercase tracking-widest">{t.projectCard.noPreview}</span>
          </div>
        )}

        {displayIndex && (
          <div className="absolute left-3 top-3 z-10 rounded-md border border-white/20 bg-slate-950/75 px-2 py-1 font-mono text-[10px] text-white backdrop-blur">
            {displayIndex}
          </div>
        )}

        {project.featured && (
          <div className={`absolute top-3 z-10 ${displayIndex ? 'right-3' : 'left-3'}`}>
            <span className="rounded-md bg-violet-600 px-2.5 py-1 text-[10px] font-semibold text-white shadow-lg">
              {t.projectCard.featured}
            </span>
          </div>
        )}

        <div className="absolute inset-0 bg-gradient-to-t from-[var(--accent-from)]/30 to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-500 flex items-center justify-center pointer-events-none">
          <div className="p-4 bg-[var(--glass-bg)] rounded-full text-[var(--accent-from)] transform translate-y-4 group-hover:translate-y-0 transition-transform duration-300 shadow-xl border border-[var(--window-border)]">
            <ArrowRight size={22} />
          </div>
        </div>
      </div>

      <div className="flex flex-grow flex-col space-y-4 p-5">
        <div className="flex-grow">
          <h3 className="mb-2 line-clamp-1 font-sans text-lg font-semibold text-slate-900 transition-colors group-hover:text-violet-700 dark:text-white dark:group-hover:text-violet-300">
            {title}
          </h3>
          <p className="line-clamp-2 h-[40px] text-sm leading-relaxed text-slate-600 dark:text-slate-400">
            {description}
          </p>
        </div>

        <div className="flex flex-wrap gap-2 pt-2">
          {project.technologies.slice(0, 3).map((tech) => (
            <span key={tech} className="rounded-md border border-violet-200 bg-violet-50 px-2.5 py-1 text-[10px] font-medium text-violet-700 dark:border-violet-500/20 dark:bg-violet-500/10 dark:text-violet-300">
              {tech}
            </span>
          ))}
          {project.technologies.length > 3 && (
            <span className="rounded-md border border-slate-200 bg-slate-50 px-2.5 py-1 text-[10px] font-medium text-slate-500 dark:border-slate-700 dark:bg-slate-900 dark:text-slate-400">
              +{project.technologies.length - 3}
            </span>
          )}
        </div>

        <div className="mt-auto flex items-center gap-2 border-t border-slate-200 pt-4 dark:border-slate-800">
          <button
            onClick={handleOpenDetails}
            className="flex flex-grow items-center justify-center gap-2 rounded-lg border border-slate-200 bg-white px-3 py-2.5 text-xs font-semibold text-slate-700 transition hover:border-violet-400 hover:bg-violet-50 hover:text-violet-700 dark:border-slate-700 dark:bg-slate-900 dark:text-slate-300 dark:hover:bg-violet-500/10 dark:hover:text-violet-300"
          >
            <Info size={14} />
            {t.projectCard.caseStudy}
          </button>

          {project.live_url && (
            <button
              onClick={handleOpenDemo}
              className="btn-primary flex-grow !px-3 !py-2.5 !text-xs"
            >
              <ExternalLink size={14} />
              {t.projectCard.demo}
            </button>
          )}

          {project.github_url && (
            <a
              href={project.github_url}
              target="_blank"
              rel="noopener noreferrer"
              onClick={(e) => e.stopPropagation()}
              className="inline-flex items-center justify-center rounded-lg border border-slate-200 bg-white p-2.5 text-slate-500 transition hover:border-violet-400 hover:bg-violet-50 hover:text-violet-700 dark:border-slate-700 dark:bg-slate-900 dark:hover:bg-violet-500/10 dark:hover:text-violet-300"
              title={t.projectCard.githubTitle}
              aria-label={t.projectCard.githubTitle}
            >
              <Github size={16} />
            </a>
          )}
        </div>
      </div>
    </article>
  );
};

export default ProjectCard;
