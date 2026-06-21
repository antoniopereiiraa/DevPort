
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
    <div className="relative py-16 max-w-7xl mx-auto px-4 sm:px-8 overflow-hidden min-h-[75vh]">
      {/* Decorative HTML Tags */}
      <div className="absolute inset-0 pointer-events-none opacity-10 font-mono text-2xl font-bold select-none text-slate-800 dark:text-slate-300">
        <div className="absolute top-10 left-[10%]">&lt;section id="projects"&gt;</div>
        <div className="absolute bottom-10 right-[5%]">&lt;/section&gt;</div>
      </div>

      <div className="relative z-10">
        <div className="mb-12 text-center md:text-left animate-slideUp">
          <div className="font-mono text-slate-400 dark:text-slate-500 mb-2 text-sm md:ml-4">&lt;header&gt;</div>
          <h2 className="text-4xl md:text-5xl font-sans font-bold text-slate-800 dark:text-white mb-4 md:ml-8">
            Meus <span className="text-[var(--accent-from)]">Projetos</span>
          </h2>
          <p className="text-slate-600 dark:text-slate-400 max-w-2xl font-mono text-sm md:ml-8 tracking-wide">
            Exploração de tecnologias, desafios acadêmicos e projetos pessoais desenvolvidos ao longo da minha jornada em Sistemas de Informação.
          </p>
          <div className="font-mono text-slate-400 dark:text-slate-500 mt-4 text-sm md:ml-4">&lt;/header&gt;</div>
        </div>

        <div className="flex flex-col md:flex-row gap-6 mb-12 animate-fadeIn delay-200">
          <div className="relative flex-grow">
            <Search className="absolute left-4 top-1/2 -translate-y-1/2 text-slate-400" size={20} />
            <input 
              type="text" 
              placeholder="Pesquisar projetos..."
              value={search}
              onChange={(e) => setSearch(e.target.value)}
              className="w-full pl-12 pr-4 py-4 bg-[var(--glass-bg)] border border-[var(--window-border)] rounded-full focus:ring-2 focus:ring-[var(--accent-from)]/50 focus:border-[var(--accent-from)] outline-none transition-all duration-300 text-slate-800 dark:text-slate-200 shadow-sm font-mono text-sm"
            />
          </div>
          
          <div className="flex items-center gap-3 overflow-x-auto pb-2 md:pb-0 scrollbar-hide">
            <Filter size={20} className="text-slate-400 hidden md:block" />
            {allTechs.slice(0, 10).map((tech, idx) => (
              <button
                key={tech}
                onClick={() => setSelectedTech(tech)}
                className={`px-4 py-2.5 rounded-full font-mono text-xs font-bold whitespace-nowrap transition-all duration-300 hover:scale-105 active:scale-95 border ${
                  selectedTech === tech
                    ? 'bg-[var(--accent-from)] text-white border-[var(--accent-from)] shadow-[0_0_15px_var(--accent-from)]/40'
                    : 'bg-[var(--glass-bg)] text-slate-600 dark:text-slate-400 border-[var(--window-border)] hover:text-[var(--accent-from)] hover:border-[var(--accent-from)]'
                }`}
                style={{ animation: 'scaleIn 0.4s ease-out forwards', animationDelay: `${idx * 50}ms` }}
              >
                {tech === 'All' ? '<Todos/>' : `<${tech}/>`}
              </button>
            ))}
          </div>
        </div>

        {loading ? (
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
            {[1, 2, 3, 4, 5, 6].map(i => (
              <div key={i} className="bg-slate-200 dark:bg-slate-800 animate-pulse rounded-3xl h-80 border border-[var(--window-border)]"></div>
            ))}
          </div>
        ) : filteredProjects.length > 0 ? (
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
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
          <div className="text-center py-20 animate-fadeIn glass-card border-[var(--window-border)] bg-[var(--glass-bg)]">
            <Layers size={64} className="mx-auto text-slate-300 dark:text-slate-600 mb-6" />
            <p className="text-xl font-mono text-slate-500">&lt;Nenhum_projeto_encontrado/&gt;</p>
            <button 
              onClick={() => {setSearch(''); setSelectedTech('All');}}
              className="mt-6 text-[var(--accent-from)] font-bold font-mono hover:underline decoration-[var(--accent-from)] underline-offset-4"
            >
              &gt; Limpar filtros
            </button>
          </div>
        )}
      </div>
    </div>
  );
};

export default Projects;
