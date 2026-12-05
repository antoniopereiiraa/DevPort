import React, { useEffect, useState } from 'react';
import {
  Code2,
  Cpu,
  Download,
  Github,
  Globe,
  Layers,
  Linkedin,
  Mail,
  MapPin,
  ShieldCheck,
  User,
} from 'lucide-react';
import { db } from '../services/database';
import { Profile } from '../types';
import { getOptimizedUrl } from '../lib/imageUtils';
import { getLocalizedText, useLanguage } from '../lib/i18n';

const PILLAR_ICONS = [Code2, Layers, ShieldCheck];

const About: React.FC = () => {
  const { language, t } = useLanguage();
  const [profile, setProfile] = useState<Profile | null>(null);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    async function loadProfile() {
      try {
        const data = await db.getProfile();
        setProfile(data || null);
      } catch (err: unknown) {
        console.error('Error loading profile:', err);
      } finally {
        setLoading(false);
      }
    }

    loadProfile();
  }, []);

  const defaultAbout = t.about.defaultAbout;
  const technologies = profile?.technologies || [
    'JavaScript',
    'TypeScript',
    'React',
    'Next.js',
    'Node.js',
    'PostgreSQL',
    'Tailwind CSS',
    'Git',
  ];

  return (
    <div className="mx-auto min-h-[75vh] max-w-7xl px-6 py-8 sm:px-10 sm:py-12 lg:px-12 lg:py-16">
      <header className="mb-8 animate-slideUp sm:mb-10">
        <p className="mb-3 font-mono text-[10px] uppercase tracking-[0.2em] text-violet-700 dark:text-violet-300">
          {t.about.eyebrow}
        </p>
        <h1 className="text-3xl font-bold tracking-tight text-slate-900 dark:text-white sm:text-5xl">
          {t.about.titleStart} <span className="text-violet-600 dark:text-violet-400">{t.about.titleHighlight}</span>
        </h1>
      </header>

      <div className="grid gap-6 lg:grid-cols-[0.8fr_1.2fr]">
        <aside className="h-fit min-w-0 rounded-xl border border-slate-200 bg-white p-5 shadow-sm dark:border-slate-800 dark:bg-[#0b1120] sm:p-8">
          <div className="mx-auto mb-5 flex h-28 w-28 items-center justify-center overflow-hidden rounded-full border-2 border-violet-300/60 bg-violet-100 dark:border-violet-400/30 dark:bg-violet-500/10 sm:h-32 sm:w-32">
            {profile?.avatar_url ? (
              <img
                src={getOptimizedUrl(profile.avatar_url, { width: 320, quality: 85 })}
                alt={profile.full_name || 'Foto de perfil'}
                className="h-full w-full object-cover"
              />
            ) : (
              <User size={48} className="text-violet-500 dark:text-violet-300" />
            )}
          </div>

          <div className="text-center">
            <h2 className="text-xl font-bold text-slate-900 dark:text-white sm:text-2xl">
              {profile?.full_name || 'Antônio Pereira'}
            </h2>
            <p className="mt-1.5 text-sm font-medium text-violet-700 dark:text-violet-300">
              {t.about.role}
            </p>
            <p className="mt-1 text-xs text-slate-500 dark:text-slate-400">
              {getLocalizedText(profile, 'course', language, t.about.courseFallback)}
              {getLocalizedText(profile, 'semester', language) ? ` · ${getLocalizedText(profile, 'semester', language)}` : ''}
            </p>
          </div>

          <div className="my-6 h-px bg-slate-200 dark:bg-slate-800" />

          <div className="space-y-3.5">
            {profile?.email && (
              <a
                href={`mailto:${profile.email}`}
                className="flex min-w-0 items-center gap-3 text-sm text-slate-600 transition hover:text-violet-600 dark:text-slate-300 dark:hover:text-violet-300"
              >
                <Mail size={16} className="shrink-0 text-violet-500 dark:text-violet-300" />
                <span className="truncate">{profile.email}</span>
              </a>
            )}
            <div className="flex items-center gap-3 text-sm text-slate-600 dark:text-slate-300">
              <MapPin size={16} className="shrink-0 text-violet-500 dark:text-violet-300" />
              <span>{t.about.location}</span>
            </div>
            <div className="flex items-center gap-3 text-sm text-slate-600 dark:text-slate-300">
              <Globe size={16} className="shrink-0 text-violet-500 dark:text-violet-300" />
              <span>{t.about.availability}</span>
            </div>
          </div>

          {(profile?.github || profile?.linkedin || profile?.resume_url) && (
            <div className="mt-6 space-y-3 border-t border-slate-200 pt-5 dark:border-slate-800">
              {profile?.resume_url && (
                <a
                  href={profile.resume_url}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="btn-primary w-full !py-2.5 !text-xs"
                >
                  <Download size={15} />
                  {t.about.downloadResume}
                </a>
              )}
              {(profile?.github || profile?.linkedin) && (
                <div className="flex gap-2.5">
                  {profile?.github && (
                    <a
                      href={profile.github}
                      target="_blank"
                      rel="noreferrer"
                      aria-label="GitHub"
                      className="flex flex-1 items-center justify-center gap-2 rounded-lg border border-slate-200 px-3 py-2 text-xs font-medium text-slate-600 transition hover:border-violet-400 hover:text-violet-600 dark:border-slate-700 dark:text-slate-300 dark:hover:text-violet-300"
                    >
                      <Github size={15} /> GitHub
                    </a>
                  )}
                  {profile?.linkedin && (
                    <a
                      href={profile.linkedin}
                      target="_blank"
                      rel="noreferrer"
                      aria-label="LinkedIn"
                      className="flex flex-1 items-center justify-center gap-2 rounded-lg border border-slate-200 px-3 py-2 text-xs font-medium text-slate-600 transition hover:border-violet-400 hover:text-violet-600 dark:border-slate-700 dark:text-slate-300 dark:hover:text-violet-300"
                    >
                      <Linkedin size={15} /> LinkedIn
                    </a>
                  )}
                </div>
              )}
            </div>
          )}
        </aside>

        <div className="min-w-0 space-y-6">
          {loading ? (
            <>
              <div className="h-44 animate-pulse rounded-xl border border-slate-200 bg-white dark:border-slate-800 dark:bg-slate-900" />
              <div className="h-44 animate-pulse rounded-xl border border-slate-200 bg-white dark:border-slate-800 dark:bg-slate-900" />
              <div className="h-48 animate-pulse rounded-xl border border-slate-200 bg-white dark:border-slate-800 dark:bg-slate-900" />
            </>
          ) : (
            <>
              <section className="rounded-xl border border-slate-200 bg-white p-5 dark:border-slate-800 dark:bg-[#0b1120] sm:p-8">
                <p className="mb-3 font-mono text-[10px] uppercase tracking-[0.18em] text-violet-700 dark:text-violet-300">
                  {t.about.trajectoryEyebrow}
                </p>
                <p className="whitespace-pre-wrap text-sm leading-7 text-slate-600 dark:text-slate-300 sm:text-base">
                  {getLocalizedText(profile, 'about_text', language, defaultAbout)}
                </p>
              </section>

              <section className="rounded-xl border border-slate-200 bg-white p-5 dark:border-slate-800 dark:bg-[#0b1120] sm:p-8">
                <div className="mb-5">
                  <p className="mb-2 font-mono text-[10px] uppercase tracking-[0.18em] text-violet-700 dark:text-violet-300">
                    {t.about.pillarsEyebrow}
                  </p>
                  <h2 className="text-xl font-bold text-slate-900 dark:text-white">
                    {t.about.pillarsTitle}
                  </h2>
                </div>
                <div className="grid gap-3.5 sm:grid-cols-3">
                  {t.about.pillars.map(({ title, description }, index) => {
                    const Icon = PILLAR_ICONS[index] || Code2;
                    return (
                      <div
                        key={title}
                        className="rounded-lg border border-slate-200 bg-slate-50 p-4 dark:border-slate-800 dark:bg-slate-900/60"
                      >
                        <div className="mb-3 flex h-8 w-8 items-center justify-center rounded-lg bg-violet-500/10 text-violet-600 dark:text-violet-300">
                          <Icon size={16} />
                        </div>
                        <h3 className="text-sm font-semibold text-slate-900 dark:text-white">{title}</h3>
                        <p className="mt-1.5 text-xs leading-relaxed text-slate-600 dark:text-slate-400">
                          {description}
                        </p>
                      </div>
                    );
                  })}
                </div>
              </section>

              <section className="rounded-xl border border-slate-200 bg-white p-5 dark:border-slate-800 dark:bg-[#0b1120] sm:p-8">
                <div className="mb-5">
                  <p className="mb-2 font-mono text-[10px] uppercase tracking-[0.18em] text-violet-700 dark:text-violet-300">
                    {t.about.skillsEyebrow}
                  </p>
                  <h2 className="text-xl font-bold text-slate-900 dark:text-white">
                    {t.about.skillsTitle}
                  </h2>
                </div>
                <div className="grid grid-cols-2 gap-2.5 sm:grid-cols-3 sm:gap-3">
                  {technologies.map((technology) => (
                    <div
                      key={technology}
                      className="flex min-w-0 items-center gap-2 rounded-lg border border-slate-200 bg-slate-50 p-2.5 transition hover:border-violet-400/60 dark:border-slate-800 dark:bg-slate-900/60 sm:gap-2.5 sm:p-3"
                    >
                      <Cpu size={15} className="shrink-0 text-violet-500 dark:text-violet-300 sm:h-4 sm:w-4" />
                      <span className="truncate text-xs font-medium text-slate-700 dark:text-slate-200 sm:text-sm">
                        {technology}
                      </span>
                    </div>
                  ))}
                </div>
              </section>
            </>
          )}
        </div>
      </div>
    </div>
  );
};

export default About;
