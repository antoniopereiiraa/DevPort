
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
    <div className="py-16 max-w-7xl mx-auto px-4 overflow-x-hidden">
      <div className="mb-12 text-center md:text-left animate-slideUp">
        <h2 className="text-4xl font-extrabold text-slate-900 dark:text-white mb-4">Meus Projetos</h2>
        <p className="text-slate-600 dark:text-slate-400 max-w-2xl">
          Exploração de tecnologias, desafios acadêmicos e projetos pessoais desenvolvidos ao longo da minha jornada em Sistemas de Informação.
        </p>
      </div>

      <div className="flex flex-col md:flex-row gap-6 mb-12 animate-fadeIn delay-200">
        <div className="relative flex-grow">
          <Search className="absolute left-4 top-1/2 -translate-y-1/2 text-slate-400" size={20} />
          <input 
            type="text" 
            placeholder="Pesquisar projetos..."
            value={search}
            onChange={(e) => setSearch(e.target.value)}
            className="w-full pl-12 pr-4 py-4 bg-white dark:bg-slate-800 border border-slate-200 dark:border-slate-700 rounded-xl focus:ring-2 focus:ring-blue-500 outline-none transition-all shadow-sm hover:border-blue-300 dark:hover:border-blue-700"
          />
        </div>
        
        <div className="flex items-center gap-3 overflow-x-auto pb-2 md:pb-0 scrollbar-hide">
          <Filter size={20} className="text-slate-400 hidden md:block" />
          {allTechs.slice(0, 10).map((tech, idx) => (
            <button
              key={tech}
              onClick={() => setSelectedTech(tech)}
              className={`px-4 py-2 rounded-full text-sm font-semibold whitespace-nowrap transition-all hover:scale-105 active:scale-95 ${
                selectedTech === tech
                  ? 'bg-blue-600 text-white shadow-md'
                  : 'bg-white dark:bg-slate-800 text-slate-600 dark:text-slate-400 border border-slate-200 dark:border-slate-700 hover:bg-slate-50 dark:hover:bg-slate-700'
              }`}
              style={{ animation: 'scaleIn 0.4s ease-out forwards', animationDelay: `${idx * 50}ms` }}
            >
              {tech === 'All' ? 'Todos' : tech}
            </button>
          ))}
        </div>
      </div>

      {loading ? (
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
          {[1, 2, 3, 4, 5, 6].map(i => (
            <div key={i} className="bg-slate-100 dark:bg-slate-800 animate-pulse rounded-xl h-80"></div>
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
        <div className="text-center py-20 animate-fadeIn">
          <Layers size={64} className="mx-auto text-slate-200 dark:text-slate-700 mb-6" />
          <p className="text-xl font-medium text-slate-500">Nenhum projeto encontrado com esses filtros.</p>
          <button 
            onClick={() => {setSearch(''); setSelectedTech('All');}}
            className="mt-4 text-blue-600 font-bold hover:underline"
          >
            Limpar todos os filtros
          </button>
        </div>
      )}
    </div>
  );
};

export default Projects;
