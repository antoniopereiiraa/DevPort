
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
    <div className="relative py-16 max-w-5xl mx-auto px-4 sm:px-8 overflow-hidden min-h-[75vh]">
      {/* Decorative HTML Tags */}
      <div className="absolute inset-0 pointer-events-none opacity-10 font-mono text-2xl font-bold select-none text-slate-800 dark:text-slate-300">
        <div className="absolute top-10 left-[5%]">&lt;section id="certificates"&gt;</div>
        <div className="absolute bottom-10 right-[10%]">&lt;/section&gt;</div>
      </div>

      <div className="relative z-10">
        <div className="text-center mb-16 animate-slideUp">
          <div className="font-mono text-slate-400 dark:text-slate-500 mb-2 text-sm">&lt;header&gt;</div>
          <h2 className="text-4xl md:text-5xl font-sans font-bold text-slate-800 dark:text-white mb-4">
            Meus <span className="text-[var(--accent-from)]">Certificados</span>
          </h2>
          <p className="text-slate-600 dark:text-slate-400 max-w-2xl mx-auto font-mono text-sm tracking-wide">
            Ao longo da graduação, busco constantemente expandir meus horizontes através de cursos complementares e especializações.
          </p>
          <div className="font-mono text-slate-400 dark:text-slate-500 mt-4 text-sm">&lt;/header&gt;</div>
        </div>

        {loading ? (
          <div className="space-y-4">
            {[1, 2, 3, 4].map(i => (
              <div key={i} className="bg-slate-200 dark:bg-slate-800 animate-pulse rounded-2xl h-24 w-full border border-[var(--window-border)]"></div>
            ))}
          </div>
        ) : certs.length > 0 ? (
          <div className="grid gap-6">
            {certs.map((cert, idx) => (
              <div 
                key={cert.id} 
                className="glass-card p-6 md:p-8 flex flex-col md:flex-row md:items-center justify-between gap-6 animate-scaleIn border-[var(--window-border)] bg-[var(--glass-bg)] hover:bg-[var(--accent-from)]/5 hover:border-[var(--accent-from)]/50 transition-all duration-300 group"
                style={{ animationDelay: `${idx * 100}ms` }}
              >
                <div className="flex items-start gap-5">
                  <div className="p-4 bg-[var(--glass-bg)] border border-[var(--window-border)] text-[var(--accent-from)] rounded-2xl group-hover:bg-[var(--accent-from)] group-hover:text-white transition-colors duration-300 shadow-sm">
                    <Award size={32} />
                  </div>
                  <div>
                    <h3 className="text-xl font-sans font-bold text-slate-800 dark:text-white leading-tight group-hover:text-[var(--accent-from)] transition-colors duration-300">
                      {cert.name}
                    </h3>
                    <div className="flex flex-wrap items-center gap-4 mt-3 text-sm text-slate-500 dark:text-slate-400 font-mono font-medium tracking-wide">
                      <span className="flex items-center gap-2">
                        <Building size={16} className="text-slate-400 group-hover:text-[var(--accent-from)]/70 transition-colors" />
                        {cert.institution}
                      </span>
                      <span className="flex items-center gap-2">
                        <Calendar size={16} className="text-slate-400 group-hover:text-[var(--accent-from)]/70 transition-colors" />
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
                    className="flex items-center justify-center gap-2 px-6 py-3 bg-[var(--glass-bg)] border border-[var(--accent-from)] text-[var(--accent-from)] hover:bg-[var(--accent-from)] hover:text-white rounded-full font-mono text-sm font-bold uppercase tracking-widest transition-all duration-300 whitespace-nowrap shadow-[0_0_15px_var(--accent-from)]/20 hover:shadow-[0_0_20px_var(--accent-from)]/40"
                  >
                    Visualizar
                    <ExternalLink size={16} />
                  </a>
                )}
              </div>
            ))}
          </div>
        ) : (
          <div className="text-center py-20 text-slate-500 font-mono border-[var(--window-border)] border rounded-3xl bg-[var(--glass-bg)]">
             &lt;Nenhum_certificado_encontrado/&gt;
          </div>
        )}
      </div>
    </div>
  );
};

export default Certificates;
