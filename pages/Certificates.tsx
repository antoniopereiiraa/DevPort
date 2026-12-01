
import React, { useEffect, useState } from 'react';
import { Award, ExternalLink, Calendar, Building } from 'lucide-react';
import { db } from '../services/database';
import { Certificate } from '../types';

const Certificates: React.FC = () => {
  const [certs, setCerts] = useState<Certificate[]>([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    async function loadCerts() {
      try {
        const data = await db.getCertificates();
        setCerts(data || []);
      } catch (err: any) {
        console.error("Error loading certificates:", err?.message || err);
      } finally {
        setLoading(false);
      }
    }
    loadCerts();
  }, []);

  return (
    <div className="mx-auto min-h-[75vh] max-w-7xl px-4 py-8 sm:px-10 sm:py-12 lg:px-12 lg:py-16">
      <header className="mb-9 animate-slideUp">
        <p className="mb-3 font-mono text-[10px] uppercase tracking-[0.2em] text-violet-700 dark:text-violet-300">
          Formação
        </p>
        <h1 className="mb-3 text-3xl font-bold tracking-tight text-slate-900 dark:text-white sm:text-5xl">
          Meus <span className="text-violet-600 dark:text-violet-400">certificados</span>
        </h1>
        <p className="max-w-2xl text-sm leading-6 text-slate-600 dark:text-slate-400">
          Ao longo da graduação, busco constantemente expandir meus horizontes através de cursos complementares e especializações.
        </p>
      </header>

        {loading ? (
          <div className="space-y-3">
            {[1, 2, 3, 4].map(i => (
              <div key={i} className="h-24 w-full animate-pulse rounded-xl border border-slate-200 bg-white dark:border-slate-800 dark:bg-slate-900"></div>
            ))}
          </div>
        ) : certs.length > 0 ? (
          <div className="grid gap-4">
            {certs.map((cert, idx) => (
              <div 
                key={cert.id} 
                className="group flex flex-col justify-between gap-5 rounded-xl border border-slate-200 bg-white p-5 transition hover:border-violet-400/60 dark:border-slate-800 dark:bg-[#0b1120] md:flex-row md:items-center md:p-6"
                style={{ animationDelay: `${idx * 100}ms` }}
              >
                <div className="flex items-start gap-4">
                  <div className="rounded-lg bg-violet-100 p-3 text-violet-700 transition group-hover:bg-violet-600 group-hover:text-white dark:bg-violet-500/15 dark:text-violet-300">
                    <Award size={22} />
                  </div>
                  <div>
                    <h2 className="text-base font-semibold leading-snug text-slate-900 transition-colors group-hover:text-violet-700 dark:text-white dark:group-hover:text-violet-300 sm:text-lg">
                      {cert.name}
                    </h2>
                    <div className="mt-2 flex flex-wrap items-center gap-x-5 gap-y-2 text-xs text-slate-500 dark:text-slate-400 sm:text-sm">
                      <span className="flex items-center gap-2">
                        <Building size={14} className="text-violet-500 dark:text-violet-300" />
                        {cert.institution}
                      </span>
                      <span className="flex items-center gap-2">
                        <Calendar size={14} className="text-violet-500 dark:text-violet-300" />
                        {cert.year}
                      </span>
                    </div>
                  </div>
                </div>

                {cert.file_url && (
                  <a 
                    href={cert.file_url} 
                    target="_blank" 
                    rel="noopener noreferrer"
                    className="inline-flex items-center justify-center gap-2 rounded-md bg-violet-600 px-4 py-2.5 text-sm font-semibold text-white transition hover:bg-violet-500"
                  >
                    Visualizar
                    <ExternalLink size={16} />
                  </a>
                )}
              </div>
            ))}
          </div>
        ) : (
          <div className="rounded-xl border border-slate-200 bg-white py-16 text-center text-sm text-slate-600 dark:border-slate-800 dark:bg-[#0b1120] dark:text-slate-300">
             Nenhum certificado encontrado
          </div>
        )}
    </div>
  );
};

export default Certificates;
