
import React, { useEffect, useState } from 'react';
import { Search, Filter, Layers } from 'lucide-react';
import { db } from '../services/database';
import { Project } from '../types';
import ProjectCard from '../components/ProjectCard';

const Projects: React.FC = () => {
  const [projects, setProjects] = useState<Project[]>([]);
  const [filteredProjects, setFilteredProjects] = useState<Project[]>([]);
  const [loading, setLoading] = useState(true);
  const [search, setSearch] = useState('');
  const [selectedTech, setSelectedTech] = useState<string>('All');
  const [allTechs, setAllTechs] = useState<string[]>([]);

  useEffect(() => {
    async function loadProjects() {
      try {
        const data = await db.getProjects();
        setProjects(data || []);
        setFilteredProjects(data || []);
        
        // Extract unique technologies
        const techs = new Set<string>();
        if (data) {
          data.forEach(p => p.technologies?.forEach(t => techs.add(t)));
        }
        setAllTechs(['All', ...Array.from(techs).sort()]);
      } catch (err: any) {
        console.error("Error loading projects:", err?.message || err);
      } finally {
        setLoading(false);
      }
    }
    loadProjects();
  }, []);

  useEffect(() => {
    let result = projects;
    
    if (search) {
      result = result.filter(p => 
        p.title.toLowerCase().includes(search.toLowerCase()) || 
        p.description.toLowerCase().includes(search.toLowerCase())
      );
    }
    
    if (selectedTech !== 'All') {
      result = result.filter(p => p.technologies?.includes(selectedTech));
    }
    
    setFilteredProjects(result);
  }, [search, selectedTech, projects]);

  return (
    <div className="mx-auto min-h-[75vh] max-w-7xl px-4 py-8 sm:px-10 sm:py-12 lg:px-12 lg:py-16">
      <header className="mb-9 animate-slideUp">
        <p className="mb-3 font-mono text-[10px] uppercase tracking-[0.2em] text-violet-700 dark:text-violet-300">
          Portfólio
        </p>
        <h1 className="mb-3 text-3xl font-bold tracking-tight text-slate-900 dark:text-white sm:text-5xl">
          Meus <span className="text-violet-600 dark:text-violet-400">projetos</span>
        </h1>
        <p className="max-w-2xl text-sm leading-6 text-slate-600 dark:text-slate-400">
          Exploração de tecnologias, desafios acadêmicos e projetos pessoais desenvolvidos ao longo da minha jornada em Sistemas de Informação.
        </p>
      </header>

      <div className="mb-8 flex flex-col gap-4 rounded-xl border border-slate-200 bg-white p-4 dark:border-slate-800 dark:bg-[#0b1120] md:flex-row md:items-center">
          <div className="relative flex-grow">
            <Search className="absolute left-3.5 top-1/2 -translate-y-1/2 text-slate-400" size={18} />
            <input 
              type="text" 
              placeholder="Pesquisar projetos..."
              value={search}
              onChange={(e) => setSearch(e.target.value)}
              className="w-full rounded-xl border border-slate-200 bg-slate-50 py-3 pl-10 pr-4 text-base text-slate-800 outline-none transition focus:border-violet-500 focus:ring-2 focus:ring-violet-500/20 dark:border-slate-700 dark:bg-slate-900 dark:text-slate-200 sm:rounded-lg sm:text-sm"
            />
          </div>
          
          <div className="scrollbar-hide flex items-center gap-2 overflow-x-auto pb-1 md:pb-0">
            <Filter size={17} className="hidden shrink-0 text-slate-400 md:block" />
            {allTechs.slice(0, 10).map((tech, idx) => (
              <button
                key={tech}
                onClick={() => setSelectedTech(tech)}
                className={`whitespace-nowrap rounded-md border px-3 py-2 text-xs font-medium transition ${
                  selectedTech === tech
                    ? 'border-violet-500 bg-violet-600 text-white'
                    : 'border-slate-200 bg-white text-slate-600 hover:border-violet-400 hover:text-violet-700 dark:border-slate-700 dark:bg-slate-900 dark:text-slate-300 dark:hover:text-violet-300'
                }`}
                style={{ animation: 'scaleIn 0.4s ease-out forwards', animationDelay: `${idx * 50}ms` }}
              >
                {tech === 'All' ? 'Todos' : tech}
              </button>
            ))}
          </div>
      </div>

        {loading ? (
          <div className="grid grid-cols-1 gap-6 md:grid-cols-2 lg:grid-cols-3">
            {[1, 2, 3, 4, 5, 6].map(i => (
              <div key={i} className="h-80 animate-pulse rounded-xl border border-slate-200 bg-white dark:border-slate-800 dark:bg-slate-900"></div>
            ))}
          </div>
        ) : filteredProjects.length > 0 ? (
          <div className="grid grid-cols-1 gap-6 md:grid-cols-2 lg:grid-cols-3">
            {filteredProjects.map((project, idx) => (
              <div key={project.id} className="animate-scaleIn" style={{ animationDelay: `${(idx % 6) * 100}ms` }}>
                <ProjectCard 
                  project={project} 
                  onView={(id) => db.incrementProjectViews(id)} 
                />
              </div>
            ))}
          </div>
        ) : (
          <div className="animate-fadeIn rounded-xl border border-slate-200 bg-white py-16 text-center dark:border-slate-800 dark:bg-[#0b1120]">
            <Layers size={48} className="mx-auto mb-4 text-slate-300 dark:text-slate-600" />
            <p className="text-base font-medium text-slate-600 dark:text-slate-300">Nenhum projeto encontrado</p>
            <button 
              onClick={() => {setSearch(''); setSelectedTech('All');}}
              className="mt-4 text-sm font-semibold text-violet-700 hover:underline dark:text-violet-300"
            >
              Limpar filtros
            </button>
          </div>
        )}
    </div>
  );
};

export default Projects;
