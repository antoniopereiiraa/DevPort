import React, { useEffect, useMemo, useState } from 'react';
import {
  ArrowRight,
  Braces,
  Code2,
  Download,
  Github,
  GraduationCap,
  Layers,
  Linkedin,
  Mail,
  MessageCircle,
  User,
} from 'lucide-react';
import { db } from '../services/database';
import { Profile, Project } from '../types';
import { getOptimizedUrl } from '../lib/imageUtils';
import ProjectCard from '../components/ProjectCard';
import { getLocalizedText, useLanguage } from '../lib/i18n';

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
  tailwind: { label: 'TW', className: 'bg-[#0f172a] text-[#38bdf8]' },
  tailwindcss: { label: 'TW', className: 'bg-[#0f172a] text-[#38bdf8]' },
  typescript: { label: 'TS', className: 'bg-[#3178c6] text-white' },
  ts: { label: 'TS', className: 'bg-[#3178c6] text-white' },
  vue: { label: 'V', className: 'bg-[#35495e] text-[#42b883]' },
  vuejs: { label: 'V', className: 'bg-[#35495e] text-[#42b883]' },
};

const FRONTEND_KEYS = new Set([
  'html', 'html5', 'css', 'css3', 'javascript', 'js', 'typescript', 'ts',
  'react', 'reactjs', 'next', 'nextjs', 'vue', 'vuejs', 'tailwind', 'tailwindcss',
  'sass', 'scss', 'vite', 'redux', 'framer', 'framermotion',
]);

const BACKEND_KEYS = new Set([
  'node', 'nodejs', 'express', 'python', 'django', 'flask', 'fastapi',
  'java', 'spring', 'php', 'laravel', 'go', 'golang', 'csharp', 'dotnet',
  'graphql', 'rest', 'api', 'prisma',
]);

const DATA_TOOLS_KEYS = new Set([
  'postgresql', 'postgres', 'mysql', 'mongodb', 'sqlite', 'redis', 'supabase',
  'firebase', 'git', 'github', 'docker', 'linux', 'aws', 'vercel', 'netlify',
  'figma', 'jest', 'vitest', 'cypress',
]);

function normalizeTechKey(tech: string): string {
  return tech
    .toLowerCase()
    .normalize('NFD')
    .replace(/[\u0300-\u036f]/g, '')
    .replace(/[^a-z0-9]/g, '');
}

const TechnologyMark: React.FC<{ technology: string }> = ({ technology }) => {
  const key = normalizeTechKey(technology);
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
      className={`flex h-9 w-9 shrink-0 items-center justify-center rounded-lg text-[10px] font-bold ${
        mark?.className || 'bg-violet-500/15 text-violet-700 dark:text-violet-300'
      }`}
    >
      {key === 'react' || key === 'reactjs' ? (
        <svg viewBox="0 0 32 32" className="h-5 w-5 fill-none stroke-current" strokeWidth="1.5">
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
  const { language, t } = useLanguage();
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
  const aboutText = getLocalizedText(profile, 'about_text', language, t.home.defaultAbout);
  const courseText = getLocalizedText(profile, 'course', language, t.home.statsCourseFallback);
  const semesterText = getLocalizedText(profile, 'semester', language, t.home.statsEducationFallback);

  const groupedTechnologies = useMemo(() => {
    const groups: { title: string; items: string[] }[] = [
      { title: t.home.skillCategories.frontend, items: [] },
      { title: t.home.skillCategories.backend, items: [] },
      { title: t.home.skillCategories.dataTools, items: [] },
      { title: t.home.skillCategories.other, items: [] },
    ];

    technologies.forEach((tech) => {
      const key = normalizeTechKey(tech);
      if (FRONTEND_KEYS.has(key)) {
        groups[0].items.push(tech);
      } else if (BACKEND_KEYS.has(key)) {
        groups[1].items.push(tech);
      } else if (DATA_TOOLS_KEYS.has(key)) {
        groups[2].items.push(tech);
      } else {
        groups[3].items.push(tech);
      }
    });

    return groups.filter((group) => group.items.length > 0);
  }, [technologies, t]);

  return (
    <div className="overflow-hidden">
      {/* Hero */}
      <section className="relative mx-auto grid max-w-7xl items-center gap-10 px-6 py-10 sm:gap-12 sm:px-10 sm:py-16 lg:min-h-[600px] lg:grid-cols-[1.15fr_0.85fr] lg:px-12 lg:py-20">
        <div className="relative z-10 min-w-0 animate-slideInRight">
          <span className="mb-5 inline-flex max-w-full items-center gap-2 rounded-full border border-emerald-500/25 bg-emerald-500/10 px-3.5 py-1.5 text-[11px] font-medium text-emerald-700 dark:text-emerald-300 sm:mb-6">
            <span className="h-2 w-2 shrink-0 rounded-full bg-emerald-500" />
            {t.home.availability}
          </span>

          {loading ? (
            <div className="space-y-4">
              <div className="h-12 w-3/4 animate-pulse rounded-lg bg-slate-200 dark:bg-slate-800" />
              <div className="h-7 w-full max-w-lg animate-pulse rounded-lg bg-slate-200 dark:bg-slate-800" />
              <div className="h-16 w-full max-w-md animate-pulse rounded-lg bg-slate-200 dark:bg-slate-800" />
            </div>
          ) : (
            <>
              <h1 className="max-w-2xl text-[2rem] font-bold leading-[1.12] tracking-tight text-slate-900 dark:text-white sm:text-5xl lg:text-6xl">
                {t.home.greeting}{' '}
                <span className="bg-gradient-to-r from-violet-600 via-violet-500 to-indigo-500 bg-clip-text text-transparent dark:from-violet-300 dark:via-violet-400 dark:to-indigo-400">
                  {firstName}
                </span>
              </h1>
              <h2 className="mt-3 max-w-xl text-xl font-semibold leading-snug text-slate-800 dark:text-slate-100 sm:mt-4 sm:text-2xl lg:text-[1.75rem]">
                {t.home.headline}
              </h2>
              <p className="mt-4 max-w-lg text-sm leading-relaxed text-slate-600 dark:text-slate-400 sm:mt-5 sm:text-base sm:leading-7">
                {t.home.heroSubcopy}
              </p>
            </>
          )}

          <div className="mt-7 flex flex-col gap-3 sm:mt-8 sm:flex-row sm:items-center">
            <button onClick={() => setActiveTab('projects')} className="btn-primary">
              {t.home.exploreProjects} <ArrowRight size={16} />
            </button>
            {profile?.resume_url ? (
              <a
                href={profile.resume_url}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center justify-center gap-2 rounded-lg border border-slate-300 bg-white px-5 py-3 text-sm font-semibold text-slate-700 transition hover:border-violet-400 hover:text-violet-700 dark:border-slate-700 dark:bg-slate-900/60 dark:text-slate-200 dark:hover:text-violet-300"
              >
                {t.home.downloadResume} <Download size={16} />
              </a>
            ) : (
              <button
                onClick={() => setActiveTab('contact')}
                className="inline-flex items-center justify-center gap-2 rounded-lg border border-slate-300 bg-white px-5 py-3 text-sm font-semibold text-slate-700 transition hover:border-violet-400 hover:text-violet-700 dark:border-slate-700 dark:bg-slate-900/60 dark:text-slate-200 dark:hover:text-violet-300"
              >
                {t.home.getInTouch} <Mail size={16} />
              </button>
            )}
          </div>

          {(profile?.github || profile?.linkedin || profile?.email) && (
            <div className="mt-7 flex flex-wrap items-center gap-3 pt-1">
              <span className="text-xs font-medium text-slate-500 dark:text-slate-400">{t.home.connect}</span>
              {profile?.github && (
                <a
                  href={profile.github}
                  target="_blank"
                  rel="noopener noreferrer"
                  aria-label="GitHub"
                  className="inline-flex items-center gap-1.5 rounded-lg border border-slate-200 bg-white/80 px-3 py-1.5 text-xs font-medium text-slate-600 transition hover:border-violet-400 hover:text-violet-700 dark:border-slate-800 dark:bg-slate-900/70 dark:text-slate-300 dark:hover:text-violet-300"
                >
                  <Github size={14} /> GitHub
                </a>
              )}
              {profile?.linkedin && (
                <a
                  href={profile.linkedin}
                  target="_blank"
                  rel="noopener noreferrer"
                  aria-label="LinkedIn"
                  className="inline-flex items-center gap-1.5 rounded-lg border border-slate-200 bg-white/80 px-3 py-1.5 text-xs font-medium text-slate-600 transition hover:border-violet-400 hover:text-violet-700 dark:border-slate-800 dark:bg-slate-900/70 dark:text-slate-300 dark:hover:text-violet-300"
                >
                  <Linkedin size={14} /> LinkedIn
                </a>
              )}
              {profile?.email && (
                <a
                  href={`mailto:${profile.email}`}
                  aria-label="E-mail"
                  className="inline-flex items-center gap-1.5 rounded-lg border border-slate-200 bg-white/80 px-3 py-1.5 text-xs font-medium text-slate-600 transition hover:border-violet-400 hover:text-violet-700 dark:border-slate-800 dark:bg-slate-900/70 dark:text-slate-300 dark:hover:text-violet-300"
                >
                  <Mail size={14} /> E-mail
                </a>
              )}
            </div>
          )}
        </div>

        {/* Avatar */}
        <div className="relative mx-auto flex min-h-[260px] w-full min-w-0 max-w-[420px] items-center justify-center sm:min-h-[360px]">
          <div className="absolute left-1/2 top-1/2 h-[220px] w-[220px] -translate-x-1/2 -translate-y-1/2 rounded-full bg-violet-600/20 blur-[80px] sm:h-[340px] sm:w-[340px]" />
          <div className="relative z-10 flex h-[220px] w-[220px] items-center justify-center rounded-full bg-gradient-to-br from-violet-500/30 via-indigo-500/20 to-transparent p-1.5 shadow-2xl shadow-violet-950/20 sm:h-[320px] sm:w-[320px]">
            {profile?.avatar_url ? (
              <img
                src={getOptimizedUrl(profile.avatar_url, { width: 640, quality: 90 })}
                className="h-full w-full rounded-full border-2 border-white/80 object-cover object-center dark:border-slate-800"
                alt={profile.full_name || 'Foto de perfil'}
              />
            ) : (
              <div className="flex h-full w-full items-center justify-center rounded-full border-2 border-white/80 bg-slate-100 dark:border-slate-800 dark:bg-slate-900">
                <User size={88} strokeWidth={1.2} className="text-slate-400 dark:text-slate-600 sm:h-[120px] sm:w-[120px]" />
              </div>
            )}
          </div>
        </div>
      </section>

      {/* Sobre mim */}
      <section className="border-y border-slate-200 bg-slate-100/80 dark:border-slate-800/80 dark:bg-[#080e1d]/80">
        <div className="mx-auto grid max-w-7xl gap-8 px-6 py-10 sm:gap-10 sm:px-10 sm:py-14 md:grid-cols-[0.9fr_1.1fr] md:items-center lg:px-12 lg:py-16">
          <div className="min-w-0 max-w-lg">
            <p className="mb-2.5 font-mono text-[10px] uppercase tracking-[0.2em] text-violet-700 dark:text-violet-300">
              {t.home.aboutEyebrow}
            </p>
            <h2 className="text-xl font-bold leading-snug text-slate-900 dark:text-white sm:text-3xl">
              {t.home.aboutTitle}
            </h2>
            <p className="mt-4 text-sm leading-relaxed text-slate-600 dark:text-slate-400 sm:text-base sm:leading-7">
              {aboutText}
            </p>
            <button
              onClick={() => setActiveTab('about')}
              className="mt-6 inline-flex items-center gap-2 rounded-lg border border-slate-300 bg-white px-4 py-2.5 text-sm font-medium text-slate-700 transition hover:border-violet-400 hover:text-violet-700 dark:border-slate-700 dark:bg-slate-900/60 dark:text-slate-200 dark:hover:text-violet-300"
            >
              {t.home.aboutCta} <ArrowRight size={15} />
            </button>
          </div>

          <div className="grid min-w-0 grid-cols-2 gap-3 sm:gap-4">
            <div className="min-w-0 rounded-xl border border-slate-200 bg-white p-4 dark:border-slate-800 dark:bg-[#0b1120] sm:p-5">
              <div className="mb-2.5 flex h-9 w-9 items-center justify-center rounded-lg bg-violet-600 text-white">
                <Code2 size={18} />
              </div>
              <p className="text-xl font-bold text-slate-900 dark:text-white sm:text-2xl">
                {loading ? '—' : projects.length}
              </p>
              <p className="mt-1 text-xs text-slate-600 dark:text-slate-400">{t.home.statsProjects}</p>
            </div>
            <div className="min-w-0 rounded-xl border border-slate-200 bg-white p-4 dark:border-slate-800 dark:bg-[#0b1120] sm:p-5">
              <div className="mb-2.5 flex h-9 w-9 items-center justify-center rounded-lg border border-violet-400/30 bg-violet-500/10 text-violet-700 dark:text-violet-300">
                <Braces size={18} />
              </div>
              <p className="text-xl font-bold text-slate-900 dark:text-white sm:text-2xl">
                {loading ? '—' : technologies.length}
              </p>
              <p className="mt-1 text-xs text-slate-600 dark:text-slate-400">{t.home.statsStack}</p>
            </div>
            <div className="min-w-0 rounded-xl border border-slate-200 bg-white p-4 dark:border-slate-800 dark:bg-[#0b1120] sm:p-5">
              <div className="mb-2.5 flex h-9 w-9 items-center justify-center rounded-lg border border-violet-400/30 bg-violet-500/10 text-violet-700 dark:text-violet-300">
                <Layers size={18} />
              </div>
              <p className="text-xs font-semibold text-slate-900 dark:text-white sm:text-sm">{t.home.statsSpecialtyValue}</p>
              <p className="mt-1 text-xs text-slate-600 dark:text-slate-400">{t.home.statsSpecialtyLabel}</p>
            </div>
            <div className="min-w-0 rounded-xl border border-slate-200 bg-white p-4 dark:border-slate-800 dark:bg-[#0b1120] sm:p-5">
              <div className="mb-2.5 flex h-9 w-9 items-center justify-center rounded-lg border border-violet-400/30 bg-violet-500/10 text-violet-700 dark:text-violet-300">
                <GraduationCap size={18} />
              </div>
              <p className="line-clamp-2 text-xs font-semibold text-slate-900 dark:text-white sm:text-sm">
                {courseText}
              </p>
              <p className="mt-1 text-xs text-slate-600 dark:text-slate-400">
                {semesterText}
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* Skills agrupadas por categoria */}
      <section id="skills" className="mx-auto max-w-7xl scroll-mt-24 px-6 py-10 sm:px-10 sm:py-16 lg:px-12 lg:py-20">
        <div className="mb-8 max-w-xl sm:mb-10">
          <p className="mb-2 font-mono text-[10px] uppercase tracking-[0.2em] text-violet-700 dark:text-violet-300">
            {t.home.skillsEyebrow}
          </p>
          <h2 className="text-2xl font-bold text-slate-900 dark:text-white sm:text-3xl">
            {t.home.skillsTitle}
          </h2>
          <p className="mt-2 text-sm text-slate-600 dark:text-slate-400">
            {t.home.skillsSubtitle}
          </p>
        </div>

        {groupedTechnologies.length > 0 ? (
          <div className="space-y-8">
            {groupedTechnologies.map((group) => (
              <div key={group.title}>
                <h3 className="mb-3.5 text-xs font-semibold uppercase tracking-wider text-slate-500 dark:text-slate-400">
                  {group.title}
                </h3>
                <div className="grid gap-3 sm:grid-cols-2 lg:grid-cols-3">
                  {group.items.map((technology) => (
                    <div
                      key={`${group.title}-${technology}`}
                      className="flex min-w-0 items-center gap-3 rounded-xl border border-slate-200 bg-white/85 p-3.5 transition hover:border-violet-400/60 dark:border-slate-800 dark:bg-[#0b1120]/85 dark:hover:border-violet-500/40"
                    >
                      <TechnologyMark technology={technology} />
                      <span className="min-w-0 flex-1 truncate text-sm font-semibold text-slate-800 dark:text-slate-100">
                        {technology}
                      </span>
                    </div>
                  ))}
                </div>
              </div>
            ))}
          </div>
        ) : (
          <p className="text-sm text-slate-500">
            {t.home.skillsEmpty}
          </p>
        )}
      </section>

      {/* Projetos em destaque */}
      <section className="border-y border-slate-200 bg-slate-100/80 dark:border-slate-800/80 dark:bg-[#080e1d]/80">
        <div className="mx-auto max-w-7xl px-6 py-10 sm:px-10 sm:py-16 lg:px-12 lg:py-20">
          <div className="mb-8 flex flex-col gap-4 sm:mb-10 sm:flex-row sm:items-end sm:justify-between">
            <div>
              <p className="mb-2 font-mono text-[10px] uppercase tracking-[0.2em] text-violet-700 dark:text-violet-300">
                {t.home.projectsEyebrow}
              </p>
              <h2 className="text-2xl font-bold text-slate-900 dark:text-white sm:text-3xl">
                {t.home.projectsTitle}
              </h2>
            </div>
            <button
              onClick={() => setActiveTab('projects')}
              className="inline-flex items-center gap-2 self-start text-sm font-semibold text-violet-700 transition hover:text-violet-600 dark:text-violet-300 dark:hover:text-violet-200 sm:self-auto"
            >
              {t.home.viewAllProjects} <ArrowRight size={16} />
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
              <p className="text-sm text-slate-600 dark:text-slate-400">{t.home.projectsEmpty}</p>
            </div>
          )}
        </div>
      </section>

      {/* Contato CTA */}
      <section className="border-t border-slate-200 bg-white/70 dark:border-slate-800 dark:bg-[#080e1d]/70">
        <div className="mx-auto grid max-w-7xl gap-6 px-6 py-10 sm:gap-8 sm:px-10 sm:py-14 md:grid-cols-[1.1fr_1fr_0.7fr] lg:px-12 lg:py-16">
          <div className="min-w-0">
            <p className="mb-2 font-mono text-[10px] uppercase tracking-[0.2em] text-violet-700 dark:text-violet-300">
              {t.home.ctaEyebrow}
            </p>
            <h2 className="text-xl font-bold text-slate-900 dark:text-white sm:text-2xl">
              {t.home.ctaTitle}
            </h2>
            <p className="mt-2 max-w-sm text-sm leading-6 text-slate-600 dark:text-slate-400">
              {t.home.ctaText}
            </p>
            <button onClick={() => setActiveTab('contact')} className="btn-primary mt-5">
              {t.home.ctaButton} <ArrowRight size={16} />
            </button>
          </div>

          <div className="min-w-0 rounded-xl border border-slate-200 bg-white p-4 shadow-sm dark:border-slate-800 dark:bg-[#0b1120] sm:p-5">
            <p className="mb-4 font-mono text-[10px] uppercase tracking-[0.18em] text-violet-700 dark:text-violet-300">
              {t.home.directContact}
            </p>
            {profile?.email ? (
              <a
                href={`mailto:${profile.email}`}
                className="flex min-w-0 items-center gap-3 text-sm text-slate-700 transition hover:text-violet-700 dark:text-slate-300 dark:hover:text-violet-300"
              >
                <span className="flex h-8 w-8 shrink-0 items-center justify-center rounded-lg bg-violet-500/10 text-violet-700 dark:text-violet-300 sm:h-9 sm:w-9">
                  <Mail size={16} />
                </span>
                <span className="min-w-0 truncate">{profile.email}</span>
              </a>
            ) : (
              <button
                onClick={() => setActiveTab('contact')}
                className="flex items-center gap-3 text-left text-sm text-slate-600 dark:text-slate-300"
              >
                <span className="flex h-8 w-8 shrink-0 items-center justify-center rounded-lg bg-violet-500/10 text-violet-700 dark:text-violet-300 sm:h-9 sm:w-9">
                  <Mail size={16} />
                </span>
                <span>{t.home.sendViaForm}</span>
              </button>
            )}
            {profile?.whatsapp && (
              <a
                href={`https://wa.me/${profile.whatsapp.replace(/\D/g, '')}`}
                target="_blank"
                rel="noopener noreferrer"
                className="mt-3 flex items-center gap-3 text-sm text-slate-700 transition hover:text-violet-700 dark:text-slate-300 dark:hover:text-violet-300"
              >
                <span className="flex h-8 w-8 shrink-0 items-center justify-center rounded-lg bg-violet-500/10 text-violet-700 dark:text-violet-300 sm:h-9 sm:w-9">
                  <MessageCircle size={16} />
                </span>
                WhatsApp
              </a>
            )}
          </div>

          <div className="min-w-0">
            <p className="mb-4 font-mono text-[10px] uppercase tracking-[0.18em] text-violet-700 dark:text-violet-300">
              {t.home.socialLabel}
            </p>
            <div className="flex items-center gap-2">
              {profile?.github && (
                <a
                  href={profile.github}
                  target="_blank"
                  rel="noopener noreferrer"
                  aria-label="GitHub"
                  className="rounded-lg border border-slate-200 bg-white p-3 text-slate-600 transition hover:border-violet-400 hover:text-violet-700 dark:border-slate-700 dark:bg-[#0b1120] dark:text-slate-300 dark:hover:text-violet-300"
                >
                  <Github size={18} />
                </a>
              )}
              {profile?.linkedin && (
                <a
                  href={profile.linkedin}
                  target="_blank"
                  rel="noopener noreferrer"
                  aria-label="LinkedIn"
                  className="rounded-lg border border-slate-200 bg-white p-3 text-slate-600 transition hover:border-violet-400 hover:text-violet-700 dark:border-slate-700 dark:bg-[#0b1120] dark:text-slate-300 dark:hover:text-violet-300"
                >
                  <Linkedin size={18} />
                </a>
              )}
              {!profile?.github && !profile?.linkedin && (
                <span className="text-xs text-slate-500">{t.home.socialSoon}</span>
              )}
            </div>
          </div>
        </div>
      </section>
    </div>
  );
};

export default Home;
