import React, { useEffect, useState } from 'react';
import { Filter, Layers, Search, Sparkles, X } from 'lucide-react';
import { db } from '../services/database';
import { Project } from '../types';
import ProjectCard from '../components/ProjectCard';
import { getLocalizedText, useLanguage } from '../lib/i18n';

const Projects: React.FC = () => {
  const { language, t } = useLanguage();
  const [projects, setProjects] = useState<Project[]>([]);
  const [filteredProjects, setFilteredProjects] = useState<Project[]>([]);
  const [loading, setLoading] = useState(true);
  const [search, setSearch] = useState('');
  const [selectedTech, setSelectedTech] = useState<string>('All');
  const [onlyFeatured, setOnlyFeatured] = useState(false);
  const [allTechs, setAllTechs] = useState<string[]>([]);

  useEffect(() => {
    async function loadProjects() {
      try {
        const data = await db.getProjects();
        setProjects(data || []);
        setFilteredProjects(data || []);

        const techs = new Set<string>();
        if (data) {
          data.forEach((p) => p.technologies?.forEach((t) => techs.add(t)));
        }
        setAllTechs(['All', ...Array.from(techs).sort()]);
      } catch (err: any) {
        console.error('Error loading projects:', err?.message || err);
      } finally {
        setLoading(false);
      }
    }
    loadProjects();
  }, []);

  useEffect(() => {
    let result = projects;

    if (onlyFeatured) {
      result = result.filter((p) => p.featured);
    }

    if (search) {
      const query = search.toLowerCase();
      result = result.filter(
        (p) =>
          getLocalizedText(p, 'title', language, p.title).toLowerCase().includes(query) ||
          getLocalizedText(p, 'description', language, p.description).toLowerCase().includes(query) ||
          p.title.toLowerCase().includes(query) ||
          p.technologies?.some((t) => t.toLowerCase().includes(query))
      );
    }

    if (selectedTech !== 'All') {
      result = result.filter((p) => p.technologies?.includes(selectedTech));
    }

    setFilteredProjects(result);
  }, [search, selectedTech, onlyFeatured, projects]);

  const hasActiveFilters = Boolean(search || selectedTech !== 'All' || onlyFeatured);

  const clearFilters = () => {
    setSearch('');
    setSelectedTech('All');
    setOnlyFeatured(false);
  };

  return (
    <div className="mx-auto min-h-[75vh] max-w-7xl px-6 py-8 sm:px-10 sm:py-12 lg:px-12 lg:py-16">
      <header className="mb-8 animate-slideUp sm:mb-9">
        <p className="mb-3 font-mono text-[10px] uppercase tracking-[0.2em] text-violet-700 dark:text-violet-300">
          {t.projects.eyebrow}
        </p>
        <div className="flex flex-col gap-3 sm:flex-row sm:items-end sm:justify-between">
          <div>
            <h1 className="mb-3 text-3xl font-bold tracking-tight text-slate-900 dark:text-white sm:text-5xl">
              {t.projects.titleStart} <span className="text-violet-600 dark:text-violet-400">{t.projects.titleHighlight}</span>
            </h1>
            <p className="max-w-2xl text-sm leading-6 text-slate-600 dark:text-slate-400">
              {t.projects.subtitle}
            </p>
          </div>
          {!loading && (
            <span className="self-start rounded-lg border border-slate-200 bg-white px-3 py-1.5 font-mono text-xs text-slate-600 dark:border-slate-800 dark:bg-[#0b1120] dark:text-slate-300 sm:self-auto">
              {filteredProjects.length} {t.projects.countOf} {projects.length} {t.projects.countSuffix}
            </span>
          )}
        </div>
      </header>

      <div className="mb-8 flex flex-col gap-4 rounded-xl border border-slate-200 bg-white p-4 dark:border-slate-800 dark:bg-[#0b1120]">
        <div className="flex flex-col gap-3 sm:flex-row sm:items-center">
          <div className="relative flex-grow">
            <Search className="absolute left-3.5 top-1/2 -translate-y-1/2 text-slate-400" size={18} />
            <input
              type="text"
              placeholder={t.projects.searchPlaceholder}
              value={search}
              onChange={(e) => setSearch(e.target.value)}
              className="w-full rounded-lg border border-slate-200 bg-slate-50 py-2.5 pl-10 pr-4 text-base text-slate-800 outline-none transition focus:border-violet-500 focus:ring-2 focus:ring-violet-500/20 dark:border-slate-700 dark:bg-slate-900 dark:text-slate-200 sm:text-sm"
            />
          </div>

          <div className="flex items-center gap-2">
            <button
              type="button"
              onClick={() => setOnlyFeatured((prev) => !prev)}
              className={`inline-flex items-center gap-1.5 rounded-lg border px-3.5 py-2.5 text-xs font-semibold transition ${
                onlyFeatured
                  ? 'border-violet-500 bg-violet-600 text-white'
                  : 'border-slate-200 bg-slate-50 text-slate-600 hover:border-violet-400 hover:text-violet-700 dark:border-slate-700 dark:bg-slate-900 dark:text-slate-300 dark:hover:text-violet-300'
              }`}
            >
              <Sparkles size={14} />
              {t.projects.featuredOnly}
            </button>
            {hasActiveFilters && (
              <button
                type="button"
                onClick={clearFilters}
                className="inline-flex items-center gap-1 rounded-lg border border-slate-200 px-3 py-2.5 text-xs font-medium text-slate-600 transition hover:border-slate-300 hover:text-slate-900 dark:border-slate-700 dark:text-slate-300 dark:hover:text-white"
                aria-label={t.projects.clearFilters}
              >
                <X size={14} />
                {t.projects.clear}
              </button>
            )}
          </div>
        </div>

        <div className="scrollbar-hide flex items-center gap-2 overflow-x-auto pb-1">
          <Filter size={16} className="hidden shrink-0 text-slate-400 md:block" />
          {allTechs.slice(0, 12).map((tech) => (
            <button
              key={tech}
              onClick={() => setSelectedTech(tech)}
              className={`whitespace-nowrap rounded-lg border px-3 py-1.5 text-xs font-medium transition ${
                selectedTech === tech
                  ? 'border-violet-500 bg-violet-600 text-white'
                  : 'border-slate-200 bg-white text-slate-600 hover:border-violet-400 hover:text-violet-700 dark:border-slate-700 dark:bg-slate-900 dark:text-slate-300 dark:hover:text-violet-300'
              }`}
            >
              {tech === 'All' ? t.projects.all : tech}
            </button>
          ))}
        </div>
      </div>

      {loading ? (
        <div className="grid grid-cols-1 gap-6 md:grid-cols-2 lg:grid-cols-3">
          {[1, 2, 3, 4, 5, 6].map((i) => (
            <div key={i} className="h-80 animate-pulse rounded-xl border border-slate-200 bg-white dark:border-slate-800 dark:bg-slate-900"></div>
          ))}
        </div>
      ) : filteredProjects.length > 0 ? (
        <div className="grid grid-cols-1 gap-6 md:grid-cols-2 lg:grid-cols-3">
          {filteredProjects.map((project, idx) => (
            <div key={project.id} className="animate-scaleIn" style={{ animationDelay: `${(idx % 6) * 80}ms` }}>
              <ProjectCard
                project={project}
                displayIndex={String(idx + 1).padStart(2, '0')}
                onView={(id) => db.incrementProjectViews(id)}
              />
            </div>
          ))}
        </div>
      ) : (
        <div className="animate-fadeIn rounded-xl border border-slate-200 bg-white py-16 text-center dark:border-slate-800 dark:bg-[#0b1120]">
          <Layers size={44} className="mx-auto mb-4 text-slate-300 dark:text-slate-600" />
          <p className="text-base font-medium text-slate-600 dark:text-slate-300">{t.projects.empty}</p>
          <button
            onClick={clearFilters}
            className="mt-4 text-sm font-semibold text-violet-700 hover:underline dark:text-violet-300"
          >
            {t.projects.clearFilters}
          </button>
        </div>
      )}
    </div>
  );
};

export default Projects;
