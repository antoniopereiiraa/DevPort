import React, { useEffect, useState } from 'react';
import {
  ArrowDownRight,
  ArrowRight,
  Braces,
  CalendarDays,
  Code2,
  Download,
  Github,
  GraduationCap,
  Linkedin,
  Mail,
  MessageCircle,
  User,
} from 'lucide-react';
import { db } from '../services/database';
import { Profile, Project } from '../types';
import { getOptimizedUrl } from '../lib/imageUtils';
import ProjectCard from '../components/ProjectCard';

interface HomeProps {
  setActiveTab: (tab: string) => void;
}

const technologyMarks: Record<string, { label: string; className: string }> = {
  css: { label: 'CSS', className: 'bg-[#1572b6] text-white' },
  css3: { label: 'CSS', className: 'bg-[#1572b6] text-white' },
  html: { label: 'HTML', className: 'bg-[#e34f26] text-white' },
  html5: { label: 'HTML', className: 'bg-[#e34f26] text-white' },
  javascript: { label: 'JS', className: 'bg-[#f7df1e] text-slate-900' },
  js: { label: 'JS', className: 'bg-[#f7df1e] text-slate-900' },
  next: { label: 'N', className: 'bg-slate-950 text-white dark:bg-white dark:text-slate-950' },
  nextjs: { label: 'N', className: 'bg-slate-950 text-white dark:bg-white dark:text-slate-950' },
  node: { label: 'Node', className: 'bg-[#5fa04e] text-white' },
  nodejs: { label: 'Node', className: 'bg-[#5fa04e] text-white' },
  python: { label: 'Py', className: 'bg-[#3776ab] text-white' },
  react: { label: 'React', className: 'bg-[#0b172a] text-[#61dafb]' },
  reactjs: { label: 'React', className: 'bg-[#0b172a] text-[#61dafb]' },
  tailwind: { label: 'T', className: 'bg-[#0f172a] text-[#38bdf8]' },
  tailwindcss: { label: 'T', className: 'bg-[#0f172a] text-[#38bdf8]' },
  typescript: { label: 'TS', className: 'bg-[#3178c6] text-white' },
  ts: { label: 'TS', className: 'bg-[#3178c6] text-white' },
  vue: { label: 'V', className: 'bg-[#35495e] text-[#42b883]' },
  vuejs: { label: 'V', className: 'bg-[#35495e] text-[#42b883]' },
};

const TechnologyMark: React.FC<{ technology: string; compact?: boolean }> = ({ technology, compact = false }) => {
  const key = technology.toLowerCase().normalize('NFD').replace(/[\u0300-\u036f]/g, '').replace(/[^a-z0-9]/g, '');
  const mark = technologyMarks[key];
  const fallbackLabel = technology
    .trim()
    .split(/[\s.+#-]+/)
    .filter(Boolean)
    .map((part) => part[0])
    .join('')
    .slice(0, 2)
    .toUpperCase();

  return (
    <span
      aria-hidden="true"
      className={`flex shrink-0 items-center justify-center font-extrabold ${compact ? 'h-8 w-8 rounded-md text-[9px]' : 'h-11 w-11 rounded-lg text-xs'} ${mark?.className || 'bg-violet-500/15 text-violet-700 dark:text-violet-300'}`}
    >
      {key === 'react' || key === 'reactjs' ? (
        <svg viewBox="0 0 32 32" className={`${compact ? 'h-5 w-5' : 'h-7 w-7'} fill-none stroke-current`} strokeWidth="1.5">
          <ellipse cx="16" cy="16" rx="13" ry="5" />
          <ellipse cx="16" cy="16" rx="13" ry="5" transform="rotate(60 16 16)" />
          <ellipse cx="16" cy="16" rx="13" ry="5" transform="rotate(120 16 16)" />
          <circle cx="16" cy="16" r="2" className="fill-current" />
        </svg>
      ) : (
        mark?.label || fallbackLabel || '⌘'
      )}
    </span>
  );
};

const Home: React.FC<HomeProps> = ({ setActiveTab }) => {
  const [profile, setProfile] = useState<Profile | null>(null);
  const [projects, setProjects] = useState<Project[]>([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    async function loadHomeData() {
      const [profileResult, projectsResult] = await Promise.allSettled([
        db.getProfile(),
        db.getProjects(),
      ]);

      if (profileResult.status === 'fulfilled') {
        setProfile(profileResult.value);
      } else {
        console.error('Error loading profile:', profileResult.reason);
      }

      if (projectsResult.status === 'fulfilled') {
        setProjects(projectsResult.value);
      } else {
        console.error('Error loading projects:', projectsResult.reason);
      }

      setLoading(false);
    }

    loadHomeData();
  }, []);

  const technologies = profile?.technologies || [];
  const featuredProjects = projects.filter((project) => project.featured);
  const visibleProjects = (featuredProjects.length ? featuredProjects : projects).slice(0, 3);
  const firstName = profile?.full_name?.trim().split(/\s+/)[0] || 'Antônio';
  const aboutText = profile?.about_text?.trim()
    || 'Estudante apaixonado por tecnologia e desenvolvimento de aplicações web.';

  return (
    <div className="overflow-hidden">
      <section className="relative mx-auto grid min-h-[620px] max-w-7xl items-center gap-8 px-4 py-12 sm:gap-12 sm:px-10 sm:py-16 lg:min-h-[650px] lg:grid-cols-[1.05fr_.95fr] lg:px-12 lg:py-20">
        <div aria-hidden="true" className="pointer-events-none absolute right-10 top-8 hidden grid-cols-4 gap-2 opacity-50 lg:grid">
          {Array.from({ length: 24 }, (_, index) => (
            <span key={index} className="h-1 w-1 rounded-full bg-violet-400/70" />
          ))}
        </div>
        <div className="relative z-10 animate-slideInRight">
          <span className="mb-6 inline-flex items-center gap-2 rounded border border-violet-200 bg-violet-100/80 px-3 py-1.5 font-mono text-[10px] font-semibold uppercase tracking-[0.2em] text-violet-700 dark:border-violet-400/20 dark:bg-violet-500/10 dark:text-violet-300">
            <span className="h-1.5 w-1.5 rounded-full bg-violet-400 shadow-[0_0_10px_#a78bfa]" />
            Portfólio · Desenvolvedor Web
          </span>

          <h1 className="max-w-2xl text-4xl font-bold leading-[1.08] tracking-tight text-slate-900 dark:text-white sm:text-6xl lg:text-[4.5rem]">
            Olá, eu sou{' '}
            <span className="bg-gradient-to-r from-violet-300 via-violet-400 to-indigo-400 bg-clip-text text-transparent">
              {firstName}
            </span>
          </h1>
          <h2 className="mt-4 max-w-xl text-2xl font-semibold leading-snug text-slate-800 dark:text-slate-100 sm:text-3xl">
            Construo experiências digitais para a web.
          </h2>
          <p className="mt-5 max-w-lg text-sm leading-7 text-slate-600 dark:text-slate-400 sm:text-base">
            {aboutText}
          </p>

          <div className="mt-8 flex flex-col gap-3 sm:flex-row">
            <button
              onClick={() => setActiveTab('projects')}
              className="inline-flex items-center justify-center gap-2 rounded-md bg-gradient-to-r from-violet-600 to-indigo-500 px-5 py-3 text-sm font-semibold text-white shadow-lg shadow-violet-950/40 transition hover:-translate-y-0.5 hover:shadow-violet-500/25"
            >
              Ver projetos <ArrowRight size={16} />
            </button>
            {profile?.resume_url ? (
              <a
                href={profile.resume_url}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center justify-center gap-2 rounded-md border border-slate-300 px-5 py-3 text-sm font-semibold text-slate-700 transition hover:border-violet-400 hover:text-violet-700 dark:border-slate-600 dark:text-slate-200 dark:hover:text-violet-300"
              >
                Baixar currículo <Download size={16} />
              </a>
            ) : (
              <button
                onClick={() => setActiveTab('contact')}
                className="inline-flex items-center justify-center gap-2 rounded-md border border-slate-300 px-5 py-3 text-sm font-semibold text-slate-700 transition hover:border-violet-400 hover:text-violet-700 dark:border-slate-600 dark:text-slate-200 dark:hover:text-violet-300"
              >
                Vamos conversar <Mail size={16} />
              </button>
            )}
          </div>

          {technologies.length > 0 && (
            <div className="mt-10 max-w-md">
              <p className="mb-4 font-mono text-[10px] uppercase tracking-[0.18em] text-slate-500 dark:text-slate-500">
                Tecnologias que utilizo
              </p>
              <div className="skill-marquee">
                <div className="skill-marquee__viewport">
                  <div className="skill-marquee__track">
                    {[0, 1].map((copy) => (
                      <div key={copy} className="flex shrink-0 items-center gap-5 pr-5" aria-hidden={copy === 1}>
                        {technologies.slice(0, 8).map((technology, index) => (
                          <div key={`${copy}-${index}-${technology}`} className="flex h-10 w-10 items-center justify-center rounded-md border border-slate-200 bg-white shadow-sm dark:border-slate-800 dark:bg-[#0b1120]">
                            <TechnologyMark technology={technology} compact />
                          </div>
                        ))}
                      </div>
                    ))}
                  </div>
                </div>
              </div>
            </div>
          )}
        </div>

        <div className="relative mx-auto flex min-h-[400px] w-full max-w-[500px] items-center justify-center lg:min-h-[500px]">
          <div className="absolute left-1/2 top-1/2 h-[300px] w-[300px] -translate-x-1/2 -translate-y-1/2 rounded-full bg-violet-600/25 blur-[95px] sm:h-[410px] sm:w-[410px]" />
          <div className="absolute left-1/2 top-[47%] h-[280px] w-[280px] -translate-x-1/2 -translate-y-1/2 rounded-full bg-gradient-to-br from-violet-600 via-violet-700 to-indigo-950 shadow-[0_0_90px_rgba(124,58,237,0.35)] sm:h-[360px] sm:w-[360px]" />

          <div className="relative z-10 flex h-[290px] w-[290px] items-center justify-center sm:h-[370px] sm:w-[370px]">
            {profile?.avatar_url ? (
              <img
                src={getOptimizedUrl(profile.avatar_url, { width: 600, quality: 90 })}
                className="h-full w-full rounded-full border-[5px] border-white/70 object-cover object-center shadow-[0_24px_70px_rgba(0,0,0,0.4)] dark:border-violet-200/30"
                alt={profile.full_name || 'Foto de perfil'}
              />
            ) : (
              <div className="flex h-full w-full items-center justify-center rounded-full border-[5px] border-white/70 bg-violet-950/70 dark:border-violet-200/30">
                <User size={120} strokeWidth={1} className="text-violet-200/50 sm:h-[150px] sm:w-[150px]" />
              </div>
            )}
          </div>

          <div className="absolute bottom-8 right-0 z-20 hidden w-[220px] rounded-xl border border-slate-700/80 bg-[#090d1a]/95 p-4 shadow-2xl shadow-black/30 backdrop-blur-xl sm:block lg:right-[-12px]">
            <div className="mb-3 flex items-center justify-between border-b border-slate-800 pb-2">
              <span className="flex items-center gap-2 font-mono text-[10px] text-slate-300">
                <Braces size={13} className="text-violet-400" /> developer.ts
              </span>
              <span className="h-1.5 w-1.5 rounded-full bg-emerald-400" />
            </div>
            <p className="font-mono text-[9px] leading-[1.8] text-slate-400">
              <span className="text-violet-300">const</span> dev = {'{'}<br />
              &nbsp; nome: <span className="text-emerald-300">"{profile?.full_name || 'Antônio Pereira'}"</span>,<br />
              &nbsp; foco: <span className="text-emerald-300">"Desenvolvimento Web"</span>,<br />
              &nbsp; skills: <span className="text-amber-200">[{technologies.slice(0, 2).map((technology) => `"${technology}"`).join(', ')}]</span><br />
              {'}'}
            </p>
          </div>
          <div className="absolute right-6 top-10 z-20 hidden rounded-xl border border-slate-700/80 bg-[#0b1020]/90 p-3 text-violet-300 shadow-xl backdrop-blur sm:block">
            <Code2 size={22} />
          </div>
          <div className="absolute bottom-16 left-2 z-20 hidden rounded-full border border-violet-400/30 bg-[#0b1020]/90 p-3 text-violet-300 shadow-xl sm:block">
            <ArrowDownRight size={22} />
          </div>
        </div>
      </section>

      <section className="border-y border-slate-200 bg-slate-100/80 dark:border-slate-800/80 dark:bg-[#080e1d]/80">
        <div className="mx-auto grid max-w-7xl gap-8 px-4 py-10 sm:gap-10 sm:px-10 sm:py-14 md:grid-cols-[0.85fr_1.15fr] md:items-center lg:px-12 lg:py-16">
          <div className="max-w-lg">
            <p className="mb-3 font-mono text-[10px] uppercase tracking-[0.2em] text-violet-700 dark:text-violet-300">Sobre mim</p>
            <h2 className="max-w-lg text-2xl font-bold leading-snug text-slate-900 dark:text-white sm:text-3xl">
              {profile?.course || 'Minha jornada em tecnologia'}
            </h2>
            <p className="mt-4 max-w-xl text-sm leading-7 text-slate-600 dark:text-slate-400">{aboutText}</p>
            <button
              onClick={() => setActiveTab('about')}
              className="mt-6 inline-flex items-center gap-2 rounded-md border border-slate-300 px-4 py-2.5 text-sm font-medium text-slate-700 transition hover:border-violet-400 hover:text-violet-700 dark:border-slate-600 dark:text-slate-200 dark:hover:text-violet-300"
            >
              Conheça mais sobre mim <ArrowRight size={15} />
            </button>
          </div>

          <div className="grid grid-cols-2 border-y border-slate-200 dark:border-slate-800">
            <div className="border-b border-r border-slate-200 p-4 dark:border-slate-800 sm:p-6">
              <div className="mb-3 flex h-10 w-10 items-center justify-center rounded-lg bg-violet-600 text-white shadow-lg shadow-violet-950/20">
                <Code2 size={19} />
              </div>
              <p className="text-2xl font-bold text-slate-900 dark:text-white">{loading ? '—' : projects.length}</p>
              <p className="mt-1 text-xs text-slate-600 dark:text-slate-400">Projetos no portfólio</p>
            </div>
            <div className="border-b border-slate-200 p-4 dark:border-slate-800 sm:p-6">
              <div className="mb-3 flex h-10 w-10 items-center justify-center rounded-lg border border-violet-400/30 bg-violet-500/10 text-violet-700 dark:text-violet-300">
                <Braces size={19} />
              </div>
              <p className="text-2xl font-bold text-slate-900 dark:text-white">{loading ? '—' : technologies.length}</p>
              <p className="mt-1 text-xs text-slate-600 dark:text-slate-400">Tecnologias no perfil</p>
            </div>
            <div className="border-r border-slate-200 p-4 dark:border-slate-800 sm:p-6">
              <div className="mb-3 flex h-10 w-10 items-center justify-center rounded-lg border border-violet-400/30 bg-violet-500/10 text-violet-700 dark:text-violet-300">
                <GraduationCap size={19} />
              </div>
              <p className="line-clamp-2 text-sm font-semibold text-slate-900 dark:text-white">{profile?.course || 'Não informado'}</p>
              <p className="mt-1 text-xs text-slate-600 dark:text-slate-400">Formação</p>
            </div>
            <div className="p-4 sm:p-6">
              <div className="mb-3 flex h-10 w-10 items-center justify-center rounded-lg border border-violet-400/30 bg-violet-500/10 text-violet-700 dark:text-violet-300">
                <CalendarDays size={19} />
              </div>
              <p className="line-clamp-2 text-sm font-semibold text-slate-900 dark:text-white">{profile?.semester || 'Não informado'}</p>
              <p className="mt-1 text-xs text-slate-600 dark:text-slate-400">Período acadêmico</p>
            </div>
          </div>
        </div>
      </section>

      <section id="skills" className="mx-auto scroll-mt-24 max-w-7xl px-4 py-12 sm:px-10 sm:py-16 lg:px-12 lg:py-20">
        <div className="mb-9 text-center">
          <p className="mb-2 font-mono text-[10px] uppercase tracking-[0.2em] text-violet-700 dark:text-violet-300">Minhas skills</p>
          <h2 className="text-3xl font-bold text-slate-900 dark:text-white">Tecnologias que utilizo</h2>
        </div>
        {technologies.length > 0 ? (
          <div className="grid gap-x-8 gap-y-5 sm:grid-cols-2 lg:grid-cols-3">
            {technologies.map((technology, index) => (
              <div
                key={`${index}-${technology}`}
                className="group rounded-lg border border-slate-200 bg-white/80 p-4 transition duration-300 hover:-translate-y-1 hover:border-violet-400/70 hover:shadow-xl hover:shadow-violet-950/10 dark:border-slate-800 dark:bg-[#0b1120]/80 dark:hover:border-violet-500/50"
              >
                <div className="mb-4 flex items-center gap-3">
                  <TechnologyMark technology={technology} compact />
                  <span className="flex-1 text-sm font-semibold text-slate-700 dark:text-slate-200">{technology}</span>
                  <span className="font-mono text-[10px] text-slate-400">{String(index + 1).padStart(2, '0')}</span>
                </div>
                <div className="skill-card__trace" aria-hidden="true" />
              </div>
            ))}
          </div>
        ) : (
          <p className="text-center text-sm text-slate-500">
            As tecnologias cadastradas no perfil aparecerão aqui.
          </p>
        )}
      </section>

      <section className="border-y border-slate-200 bg-slate-100/80 dark:border-slate-800/80 dark:bg-[#080e1d]/80">
        <div className="mx-auto max-w-7xl px-4 py-12 sm:px-10 sm:py-16 lg:px-12 lg:py-20">
          <div className="mb-10 text-center">
            <p className="mb-2 font-mono text-[10px] uppercase tracking-[0.2em] text-violet-700 dark:text-violet-300">Projetos em destaque</p>
            <h2 className="text-3xl font-bold text-slate-900 dark:text-white">Trabalhos recentes</h2>
            <div className="mx-auto mt-4 h-0.5 w-16 rounded-full bg-gradient-to-r from-violet-500 to-indigo-500" />
            <button
              onClick={() => setActiveTab('projects')}
              className="mt-4 inline-flex items-center gap-2 text-sm font-semibold text-violet-700 transition hover:text-violet-600 dark:text-violet-300 dark:hover:text-violet-200"
            >
              Ver todos os projetos <ArrowRight size={16} />
            </button>
          </div>

          {loading ? (
            <div className="grid gap-6 md:grid-cols-2 lg:grid-cols-3">
              {[1, 2, 3].map((item) => (
                <div key={item} className="h-80 animate-pulse rounded-xl border border-slate-200 bg-white/70 dark:border-slate-800 dark:bg-slate-900/70" />
              ))}
            </div>
          ) : visibleProjects.length > 0 ? (
            <div className="grid gap-6 md:grid-cols-2 lg:grid-cols-3">
              {visibleProjects.map((project, index) => (
                <ProjectCard
                  key={project.id}
                  project={project}
                  displayIndex={String(index + 1).padStart(2, '0')}
                  onView={(id) => db.incrementProjectViews(id)}
                />
              ))}
            </div>
          ) : (
            <div className="rounded-xl border border-slate-200 bg-white px-4 py-10 text-center dark:border-slate-800 dark:bg-[#0b1120] sm:px-6 sm:py-12">
              <p className="text-sm text-slate-600 dark:text-slate-400">Os projetos cadastrados aparecerão aqui.</p>
            </div>
          )}
        </div>
      </section>

      <section className="border-t border-slate-200 bg-white/70 dark:border-slate-800 dark:bg-[#080e1d]/70">
        <div className="mx-auto grid max-w-7xl gap-6 px-4 py-10 sm:gap-8 sm:px-10 sm:py-14 md:grid-cols-[1.1fr_1fr_0.7fr] lg:px-12 lg:py-16">
          <div>
            <p className="mb-2 font-mono text-[10px] uppercase tracking-[0.2em] text-violet-700 dark:text-violet-300">Vamos trabalhar juntos</p>
            <h2 className="text-2xl font-bold text-slate-900 dark:text-white">Tem um projeto em mente?</h2>
            <p className="mt-2 max-w-sm text-sm leading-6 text-slate-600 dark:text-slate-400">Estou aberto a conversar sobre ideias, projetos e novas oportunidades.</p>
            <button
              onClick={() => setActiveTab('contact')}
              className="mt-5 inline-flex items-center gap-2 rounded-md bg-gradient-to-r from-violet-600 to-indigo-500 px-5 py-3 text-sm font-semibold text-white shadow-lg shadow-violet-950/20 transition hover:-translate-y-0.5"
            >
              Fale comigo <ArrowRight size={16} />
            </button>
          </div>

          <div className="rounded-xl border border-slate-200 bg-white p-5 shadow-sm dark:border-slate-800 dark:bg-[#0b1120]">
            <p className="mb-4 font-mono text-[10px] uppercase tracking-[0.18em] text-violet-700 dark:text-violet-300">Contato</p>
            {profile?.email ? (
              <a href={`mailto:${profile.email}`} className="flex items-center gap-3 text-sm text-slate-700 transition hover:text-violet-700 dark:text-slate-300 dark:hover:text-violet-300">
                <span className="flex h-9 w-9 items-center justify-center rounded-lg bg-violet-500/10 text-violet-700 dark:text-violet-300"><Mail size={16} /></span>
                <span className="truncate">{profile.email}</span>
              </a>
            ) : (
              <button onClick={() => setActiveTab('contact')} className="flex items-center gap-3 text-sm text-slate-600 dark:text-slate-300">
                <span className="flex h-9 w-9 items-center justify-center rounded-lg bg-violet-500/10 text-violet-700 dark:text-violet-300"><Mail size={16} /></span>
                Envie uma mensagem pelo formulário
              </button>
            )}
            {profile?.whatsapp && (
              <a
                href={`https://wa.me/${profile.whatsapp.replace(/\D/g, '')}`}
                target="_blank"
                rel="noopener noreferrer"
                className="mt-3 flex items-center gap-3 text-sm text-slate-700 transition hover:text-violet-700 dark:text-slate-300 dark:hover:text-violet-300"
              >
                <span className="flex h-9 w-9 items-center justify-center rounded-lg bg-violet-500/10 text-violet-700 dark:text-violet-300"><MessageCircle size={16} /></span>
                WhatsApp
              </a>
            )}
          </div>

          <div>
            <p className="mb-4 font-mono text-[10px] uppercase tracking-[0.18em] text-violet-700 dark:text-violet-300">Me acompanhe</p>
            <div className="flex items-center gap-2">
              {profile?.github && (
                <a href={profile.github} target="_blank" rel="noopener noreferrer" aria-label="GitHub" className="rounded-lg border border-slate-200 bg-white p-3 text-slate-600 transition hover:border-violet-400 hover:text-violet-700 dark:border-slate-700 dark:bg-[#0b1120] dark:text-slate-300 dark:hover:text-violet-300">
                  <Github size={18} />
                </a>
              )}
              {profile?.linkedin && (
                <a href={profile.linkedin} target="_blank" rel="noopener noreferrer" aria-label="LinkedIn" className="rounded-lg border border-slate-200 bg-white p-3 text-slate-600 transition hover:border-violet-400 hover:text-violet-700 dark:border-slate-700 dark:bg-[#0b1120] dark:text-slate-300 dark:hover:text-violet-300">
                  <Linkedin size={18} />
                </a>
              )}
              {!profile?.github && !profile?.linkedin && (
                <span className="text-xs text-slate-500">Redes sociais em breve</span>
              )}
            </div>
          </div>
        </div>
      </section>
    </div>
  );
};

export default Home;
