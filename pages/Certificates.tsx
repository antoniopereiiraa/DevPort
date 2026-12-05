import React, { useEffect, useMemo, useState } from 'react';
import { Award, Building, Calendar, ExternalLink } from 'lucide-react';
import { db } from '../services/database';
import { Certificate } from '../types';
import { getLocalizedText, useLanguage } from '../lib/i18n';

const Certificates: React.FC = () => {
  const { language, t } = useLanguage();
  const [certs, setCerts] = useState<Certificate[]>([]);
  const [loading, setLoading] = useState(true);
  const [selectedYear, setSelectedYear] = useState<string>('All');

  useEffect(() => {
    async function loadCerts() {
      try {
        const data = await db.getCertificates();
        const sorted = [...(data || [])].sort((a, b) => Number(b.year) - Number(a.year));
        setCerts(sorted);
      } catch (err: any) {
        console.error('Error loading certificates:', err?.message || err);
      } finally {
        setLoading(false);
      }
    }
    loadCerts();
  }, []);

  const years = useMemo(() => {
    const unique = Array.from(new Set(certs.map((c) => String(c.year)).filter(Boolean)));
    return unique.sort((a, b) => Number(b) - Number(a));
  }, [certs]);

  const visibleCerts = useMemo(() => {
    if (selectedYear === 'All') return certs;
    return certs.filter((c) => String(c.year) === selectedYear);
  }, [certs, selectedYear]);

  return (
    <div className="mx-auto min-h-[75vh] max-w-7xl px-6 py-8 sm:px-10 sm:py-12 lg:px-12 lg:py-16">
      <header className="mb-8 animate-slideUp sm:mb-9">
        <p className="mb-3 font-mono text-[10px] uppercase tracking-[0.2em] text-violet-700 dark:text-violet-300">
          {t.certificates.eyebrow}
        </p>
        <div className="flex flex-col gap-3 sm:flex-row sm:items-end sm:justify-between">
          <div>
            <h1 className="mb-3 text-3xl font-bold tracking-tight text-slate-900 dark:text-white sm:text-5xl">
              {t.certificates.titleStart} <span className="text-violet-600 dark:text-violet-400">{t.certificates.titleHighlight}</span>
            </h1>
            <p className="max-w-2xl text-sm leading-6 text-slate-600 dark:text-slate-400">
              {t.certificates.subtitle}
            </p>
          </div>
          {!loading && certs.length > 0 && (
            <span className="self-start rounded-lg border border-slate-200 bg-white px-3 py-1.5 font-mono text-xs text-slate-600 dark:border-slate-800 dark:bg-[#0b1120] dark:text-slate-300 sm:self-auto">
              {visibleCerts.length} {visibleCerts.length === 1 ? t.certificates.singular : t.certificates.plural}
            </span>
          )}
        </div>
      </header>

      {!loading && years.length > 1 && (
        <div className="mb-6 flex flex-wrap items-center gap-2">
          <button
            type="button"
            onClick={() => setSelectedYear('All')}
            className={`rounded-lg border px-3 py-1.5 text-xs font-medium transition ${
              selectedYear === 'All'
                ? 'border-violet-500 bg-violet-600 text-white'
                : 'border-slate-200 bg-white text-slate-600 hover:border-violet-400 hover:text-violet-700 dark:border-slate-800 dark:bg-[#0b1120] dark:text-slate-300'
            }`}
          >
            {t.certificates.allYears}
          </button>
          {years.map((year) => (
            <button
              key={year}
              type="button"
              onClick={() => setSelectedYear(year)}
              className={`rounded-lg border px-3 py-1.5 text-xs font-medium transition ${
                selectedYear === year
                  ? 'border-violet-500 bg-violet-600 text-white'
                  : 'border-slate-200 bg-white text-slate-600 hover:border-violet-400 hover:text-violet-700 dark:border-slate-800 dark:bg-[#0b1120] dark:text-slate-300'
              }`}
            >
              {year}
            </button>
          ))}
        </div>
      )}

      {loading ? (
        <div className="space-y-3">
          {[1, 2, 3, 4].map((i) => (
            <div key={i} className="h-24 w-full animate-pulse rounded-xl border border-slate-200 bg-white dark:border-slate-800 dark:bg-slate-900"></div>
          ))}
        </div>
      ) : visibleCerts.length > 0 ? (
        <div className="grid gap-4">
          {visibleCerts.map((cert, idx) => (
            <div
              key={cert.id}
              className="group flex flex-col justify-between gap-5 rounded-xl border border-slate-200 bg-white p-5 transition hover:border-violet-400/60 dark:border-slate-800 dark:bg-[#0b1120] md:flex-row md:items-center md:p-6"
              style={{ animationDelay: `${idx * 80}ms` }}
            >
              <div className="flex min-w-0 items-start gap-3.5 sm:gap-4">
                <div className="shrink-0 rounded-lg bg-violet-100 p-2.5 text-violet-700 transition group-hover:bg-violet-600 group-hover:text-white dark:bg-violet-500/15 dark:text-violet-300 sm:p-3">
                  <Award size={20} className="sm:h-[22px] sm:w-[22px]" />
                </div>
                <div className="min-w-0">
                  <h2 className="text-base font-semibold leading-snug text-slate-900 transition-colors group-hover:text-violet-700 dark:text-white dark:group-hover:text-violet-300 sm:text-lg">
                    {getLocalizedText(cert, 'name', language, cert.name)}
                  </h2>
                  <div className="mt-2 flex flex-wrap items-center gap-x-5 gap-y-2 text-xs text-slate-500 dark:text-slate-400 sm:text-sm">
                    <span className="flex items-center gap-2">
                      <Building size={14} className="text-violet-500 dark:text-violet-300" />
                      {getLocalizedText(cert, 'institution', language, cert.institution)}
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
                  className="btn-primary shrink-0 !px-4 !py-2.5 !text-xs"
                >
                  {t.certificates.viewCredential}
                  <ExternalLink size={15} />
                </a>
              )}
            </div>
          ))}
        </div>
      ) : (
        <div className="rounded-xl border border-slate-200 bg-white py-16 text-center text-sm text-slate-600 dark:border-slate-800 dark:bg-[#0b1120] dark:text-slate-300">
          {t.certificates.empty}
        </div>
      )}
    </div>
  );
};

export default Certificates;
