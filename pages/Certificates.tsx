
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
    <div className="py-16 max-w-5xl mx-auto px-4 animate-fadeIn">
      <div className="text-center mb-16 animate-slideUp">
        <h2 className="section-title mb-4 flex items-center justify-center">
          <span className="section-dot" />
          Certificações e Cursos
        </h2>
        <p className="text-slate-600 dark:text-slate-400 max-w-2xl mx-auto">
          Ao longo da graduação, busco constantemente expandir meus horizontes através de cursos complementares e especializações.
        </p>
      </div>

      {loading ? (
        <div className="space-y-4">
          {[1, 2, 3, 4].map(i => (
            <div key={i} className="bg-slate-100 dark:bg-slate-800 animate-pulse rounded-xl h-24 w-full"></div>
          ))}
        </div>
      ) : certs.length > 0 ? (
        <div className="grid gap-6">
          {certs.map(cert => (
            <div key={cert.id} className="glass-card p-6 flex flex-col md:flex-row md:items-center justify-between gap-6 animate-scaleIn">
              <div className="flex items-start gap-5">
                <div className="p-3 bg-blue-50 dark:bg-blue-900/30 text-blue-600 dark:text-blue-400 rounded-xl">
                  <Award size={32} />
                </div>
                <div>
                  <h3 className="text-xl font-bold text-slate-900 dark:text-white leading-tight">{cert.name}</h3>
                  <div className="flex flex-wrap items-center gap-4 mt-2 text-sm text-slate-500 dark:text-slate-400 font-medium">
                    <span className="flex items-center gap-1.5">
                      <Building size={16} className="text-slate-400" />
                      {cert.institution}
                    </span>
                    <span className="flex items-center gap-1.5">
                      <Calendar size={16} className="text-slate-400" />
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
                  className="flex items-center justify-center gap-2 px-6 py-3 btn-primary !text-sm whitespace-nowrap"
                >
                  Visualizar
                  <ExternalLink size={16} />
                </a>
              )}
            </div>
          ))}
        </div>
      ) : (
        <div className="text-center py-20 text-slate-500">
           Nenhum certificado cadastrado ainda.
        </div>
      )}
    </div>
  );
};

export default Certificates;
