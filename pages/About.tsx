import React, { useEffect, useState } from 'react';
import { User, Cpu, Mail, MapPin, Globe, Linkedin, Github } from 'lucide-react';
import { db } from '../services/database';
import { Profile } from '../types';
import { getOptimizedUrl } from '../lib/imageUtils';

const About: React.FC = () => {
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

  const defaultAbout = 'Estudante apaixonado por tecnologia no 4º período de Sistemas de Informação. Busco constantemente aprender novas ferramentas e metodologias para desenvolver aplicações web modernas e eficientes. Tenho interesse em desenvolvimento Full Stack, arquitetura de software e experiência do usuário.';
  const technologies = profile?.technologies || [
    'JavaScript',
    'TypeScript',
    'React',
    'Next.js',
    'Node.js',
    'PostgreSQL',
    'Tailwind',
    'Git',
  ];

  return (
    <div className="mx-auto min-h-[75vh] max-w-7xl px-4 py-8 sm:px-10 sm:py-12 lg:px-12 lg:py-16">
      <header className="mb-10 animate-slideUp">
        <p className="mb-3 font-mono text-[10px] uppercase tracking-[0.2em] text-violet-700 dark:text-violet-300">
          Perfil
        </p>
        <h1 className="text-3xl font-bold tracking-tight text-slate-900 dark:text-white sm:text-5xl">
          Sobre <span className="text-violet-600 dark:text-violet-400">mim</span>
        </h1>
      </header>

      <div className="grid gap-6 lg:grid-cols-[0.8fr_1.2fr]">
        <aside className="h-fit rounded-xl border border-slate-200 bg-white p-6 shadow-sm dark:border-slate-800 dark:bg-[#0b1120] sm:p-8">
          <div className="mx-auto mb-5 flex h-32 w-32 items-center justify-center overflow-hidden rounded-full border border-violet-300/50 bg-violet-100 dark:border-violet-400/40 dark:bg-violet-500/10">
            {profile?.avatar_url ? (
              <img
                src={getOptimizedUrl(profile.avatar_url, { width: 300, quality: 80 })}
                alt={profile.full_name || 'Foto de perfil'}
                className="h-full w-full object-cover"
              />
            ) : (
              <User size={54} className="text-violet-500 dark:text-violet-300" />
            )}
          </div>

          <div className="text-center">
            <h2 className="text-2xl font-bold text-slate-900 dark:text-white">
              {profile?.full_name || 'Seu Nome'}
            </h2>
            <p className="mt-2 text-sm font-medium text-violet-700 dark:text-violet-300">
              {profile?.course || 'Sistemas de Informação'}
            </p>
            <p className="mt-1 text-xs text-slate-500 dark:text-slate-400">
              {profile?.semester || '4º Período'}
            </p>
          </div>

          <div className="my-6 h-px bg-slate-200 dark:bg-slate-800" />
          <div className="space-y-4">
            <div className="flex items-center gap-3 text-sm text-slate-600 dark:text-slate-300">
              <Mail size={16} className="shrink-0 text-violet-500 dark:text-violet-300" />
              <span className="truncate">{profile?.email || 'email@exemplo.com'}</span>
            </div>
            <div className="flex items-center gap-3 text-sm text-slate-600 dark:text-slate-300">
              <MapPin size={16} className="shrink-0 text-violet-500 dark:text-violet-300" />
              <span>Brasil</span>
            </div>
            <div className="flex items-center gap-3 text-sm text-slate-600 dark:text-slate-300">
              <Globe size={16} className="shrink-0 text-violet-500 dark:text-violet-300" />
              <span>Disponível para Projetos</span>
            </div>
          </div>

          <div className="mt-6 flex gap-3 border-t border-slate-200 pt-5 dark:border-slate-800">
            <a
              href={profile?.github || '#'}
              target="_blank"
              rel="noreferrer"
              aria-label="GitHub"
              className="rounded-md border border-slate-200 p-2.5 text-slate-600 transition hover:border-violet-400 hover:text-violet-600 dark:border-slate-700 dark:text-slate-300 dark:hover:text-violet-300"
            >
              <Github size={18} />
            </a>
            <a
              href={profile?.linkedin || '#'}
              target="_blank"
              rel="noreferrer"
              aria-label="LinkedIn"
              className="rounded-md border border-slate-200 p-2.5 text-slate-600 transition hover:border-violet-400 hover:text-violet-600 dark:border-slate-700 dark:text-slate-300 dark:hover:text-violet-300"
            >
              <Linkedin size={18} />
            </a>
          </div>
        </aside>

        <div className="space-y-6">
          {loading ? (
            <>
              <div className="h-52 animate-pulse rounded-xl border border-slate-200 bg-white dark:border-slate-800 dark:bg-slate-900" />
              <div className="h-48 animate-pulse rounded-xl border border-slate-200 bg-white dark:border-slate-800 dark:bg-slate-900" />
            </>
          ) : (
            <>
              <section className="rounded-xl border border-slate-200 bg-white p-6 dark:border-slate-800 dark:bg-[#0b1120] sm:p-8">
                <p className="mb-3 font-mono text-[10px] uppercase tracking-[0.18em] text-violet-700 dark:text-violet-300">
                  Minha trajetória
                </p>
                <p className="whitespace-pre-wrap text-sm leading-7 text-slate-600 dark:text-slate-300 sm:text-base">
                  {profile?.about_text || defaultAbout}
                </p>
              </section>

              <section className="rounded-xl border border-slate-200 bg-white p-6 dark:border-slate-800 dark:bg-[#0b1120] sm:p-8">
                <div className="mb-5">
                  <p className="mb-2 font-mono text-[10px] uppercase tracking-[0.18em] text-violet-700 dark:text-violet-300">
                    Conhecimentos
                  </p>
                  <h2 className="text-xl font-bold text-slate-900 dark:text-white">
                    Tecnologias e skills
                  </h2>
                </div>
                <div className="grid grid-cols-2 gap-3 sm:grid-cols-3">
                  {technologies.map((technology) => (
                    <div
                      key={technology}
                      className="flex items-center gap-2.5 rounded-lg border border-slate-200 bg-slate-50 p-3 transition hover:border-violet-400/60 dark:border-slate-800 dark:bg-slate-900/60"
                    >
                      <Cpu size={16} className="shrink-0 text-violet-500 dark:text-violet-300" />
                      <span className="text-xs font-medium text-slate-700 dark:text-slate-200 sm:text-sm">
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
