
import React, { useState, useEffect } from 'react';
import { Mail, Send, CheckCircle, AlertCircle, MessageSquare, Linkedin, Github, MessageCircle, Copy, Check } from 'lucide-react';
import { db } from '../services/database';
import { Profile } from '../types';
import { useLanguage } from '../lib/i18n';

const Contact: React.FC = () => {
  const { t } = useLanguage();
  const [formData, setFormData] = useState({ name: '', email: '', subject: '', content: '' });
  const [honeypot, setHoneypot] = useState(''); // Campo oculto para pegar bots
  const [loading, setLoading] = useState(false);
  const [status, setStatus] = useState<'idle' | 'success' | 'error' | 'spam'>('idle');
  const [emailError, setEmailError] = useState('');
  const [startTime, setStartTime] = useState<number>(0);
  const [profile, setProfile] = useState<Profile | null>(null);
  const [copiedEmail, setCopiedEmail] = useState(false);

  const handleCopyEmail = async () => {
    const emailToCopy = profile?.email || 'antonio@exemplo.com';
    try {
      await navigator.clipboard.writeText(emailToCopy);
      setCopiedEmail(true);
      setTimeout(() => setCopiedEmail(false), 2000);
    } catch {
      // Fallback silencioso se clipboard não estiver disponível
    }
  };

  useEffect(() => {
    setStartTime(Date.now());
    db.getProfile().then(setProfile);
  }, []);

  const validateEmail = (email: string) => {
    const re = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
    if (!email) return t.contact.emailRequired;
    if (!re.test(email)) return t.contact.emailInvalid;
    return '';
  };

  const isSpam = (data: typeof formData) => {
    const timeTaken = (Date.now() - startTime) / 1000;
    if (timeTaken < 3) return true;
    if (honeypot.length > 0) return true;
    const spamKeywords = ['crypto', 'bitcoin', 'poker', 'casino', 'viagra', 'earn money', 'free prize', 'lottery'];
    const lowerContent = data.content.toLowerCase();
    const lowerSubject = data.subject.toLowerCase();
    return spamKeywords.some(keyword => lowerContent.includes(keyword) || lowerSubject.includes(keyword));
  };

  const handleEmailChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const value = e.target.value;
    setFormData({ ...formData, email: value });
    if (emailError) setEmailError(validateEmail(value));
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    const error = validateEmail(formData.email);
    if (error) {
      setEmailError(error);
      return;
    }
    setLoading(true);
    setStatus('idle');
    if (isSpam(formData)) {
      setTimeout(() => {
        setLoading(false);
        setStatus('success');
        setFormData({ name: '', email: '', subject: '', content: '' });
      }, 1000);
      return;
    }
    try {
      await db.sendMessage(formData);
      setStatus('success');
      setFormData({ name: '', email: '', subject: '', content: '' });
    } catch (err) {
      console.error(err);
      setStatus('error');
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="mx-auto min-h-[75vh] max-w-7xl px-6 py-8 sm:px-10 sm:py-12 lg:px-12 lg:py-16">
      <div>
        <div className="mb-9 animate-slideUp">
          <p className="mb-3 font-mono text-[10px] uppercase tracking-[0.2em] text-violet-700 dark:text-violet-300">
            {t.contact.eyebrow}
          </p>
          <h1 className="mb-3 text-3xl font-bold tracking-tight text-slate-900 dark:text-white sm:text-5xl">
            {t.contact.titleStart} <span className="text-violet-600 dark:text-violet-400">{t.contact.titleHighlight}</span>
          </h1>
          <p className="max-w-2xl text-sm leading-6 text-slate-600 dark:text-slate-400">
            {t.contact.subtitle}
          </p>
        </div>

        <div className="grid grid-cols-1 gap-6 lg:grid-cols-12 lg:gap-8">
          {/* Info lateral */}
          <div className="order-2 min-w-0 space-y-6 md:space-y-8 lg:order-1 lg:col-span-4">
            <div className="relative animate-scaleIn overflow-hidden rounded-2xl border border-slate-200 bg-white p-5 dark:border-slate-800 dark:bg-[#0b1120] sm:rounded-xl sm:p-6 md:p-7">
              <p className="mb-2 font-mono text-[10px] uppercase tracking-[0.18em] text-violet-700 dark:text-violet-300">
                {t.contact.infoEyebrow}
              </p>
              <h2 className="mb-6 text-xl font-bold text-slate-900 dark:text-white">{t.contact.infoTitle}</h2>
              
              <div className="relative z-10 space-y-5">
                <div className="flex min-w-0 items-center justify-between gap-3 group/item">
                  <div className="flex min-w-0 items-center gap-3.5 sm:gap-4">
                    <div className="flex-shrink-0 rounded-lg bg-violet-100 p-2.5 text-violet-700 transition-colors group-hover/item:bg-violet-600 group-hover/item:text-white dark:bg-violet-500/15 dark:text-violet-300 sm:p-3"><Mail size={18}/></div>
                    <div className="min-w-0 flex-1 overflow-hidden">
                       <p className="text-[10px] uppercase font-mono font-bold tracking-widest text-slate-500">{t.contact.emailLabel}</p>
                       <p className="text-sm font-sans font-bold text-slate-700 dark:text-slate-200 truncate group-hover/item:text-[var(--accent-from)] transition-colors">
                         {profile?.email || 'antonio@exemplo.com'}
                       </p>
                    </div>
                  </div>
                  <button
                    type="button"
                    onClick={handleCopyEmail}
                    aria-label={t.contact.copyEmail}
                    title={t.contact.copyEmail}
                    className="shrink-0 rounded-lg border border-slate-200 p-2 text-slate-500 transition hover:border-violet-400 hover:text-violet-600 dark:border-slate-700 dark:text-slate-400 dark:hover:text-violet-300"
                  >
                    {copiedEmail ? <Check size={15} className="text-emerald-500" /> : <Copy size={15} />}
                  </button>
                </div>
                <div className="flex min-w-0 items-center gap-3.5 group/item sm:gap-4">
                  <div className="flex-shrink-0 rounded-lg bg-violet-100 p-2.5 text-violet-700 transition-colors group-hover/item:bg-violet-600 group-hover/item:text-white dark:bg-violet-500/15 dark:text-violet-300 sm:p-3"><MessageSquare size={18}/></div>
                  <div className="min-w-0 flex-1 overflow-hidden">
                     <p className="text-[10px] uppercase font-mono font-bold tracking-widest text-slate-500">{t.contact.statusLabel}</p>
                     <p className="text-sm font-sans font-bold text-slate-700 dark:text-slate-200 group-hover/item:text-[var(--accent-from)] transition-colors">{t.contact.statusValue}</p>
                  </div>
                </div>
              </div>
              
              <div className="relative z-10 mt-7 flex flex-wrap gap-3 border-t border-slate-200 pt-5 dark:border-slate-800">
                {profile?.github && (
                  <a href={profile.github} target="_blank" rel="noopener noreferrer" aria-label="GitHub" className="rounded-md border border-slate-200 p-2.5 text-slate-600 transition hover:border-violet-400 hover:text-violet-700 dark:border-slate-700 dark:text-slate-300 dark:hover:text-violet-300"><Github size={18}/></a>
                )}
                {profile?.linkedin && (
                  <a href={profile.linkedin} target="_blank" rel="noopener noreferrer" aria-label="LinkedIn" className="rounded-md border border-slate-200 p-2.5 text-slate-600 transition hover:border-violet-400 hover:text-violet-700 dark:border-slate-700 dark:text-slate-300 dark:hover:text-violet-300"><Linkedin size={18}/></a>
                )}
                {profile?.whatsapp && (
                  <a href={`https://wa.me/${profile.whatsapp.replace(/\D/g, '')}`} target="_blank" rel="noopener noreferrer" aria-label="WhatsApp" className="rounded-md border border-slate-200 p-2.5 text-slate-600 transition hover:border-violet-400 hover:text-violet-700 dark:border-slate-700 dark:text-slate-300 dark:hover:text-violet-300"><MessageCircle size={18}/></a>
                )}
                {(!profile?.github && !profile?.linkedin && !profile?.whatsapp) && (
                  <p className="text-xs text-slate-500 font-mono">{t.contact.linksMissing}</p>
                )}
              </div>
            </div>

            <div className="rounded-xl border border-slate-200 bg-slate-50 p-5 dark:border-slate-800 dark:bg-[#0b1120] md:p-6">
              <p className="text-sm leading-6 text-slate-600 dark:text-slate-400">
                {t.contact.responseTime}
              </p>
            </div>
          </div>

          {/* Formulário */}
          <div className="order-1 min-w-0 lg:order-2 lg:col-span-8">
            <form onSubmit={handleSubmit} className="animate-scaleIn space-y-4 rounded-2xl border border-slate-200 bg-white p-5 shadow-sm dark:border-slate-800 dark:bg-[#0b1120] sm:space-y-5 sm:rounded-xl sm:p-6 md:p-8">
              
              {/* Honeypot Field (Hidden from humans) */}
              <div className="hidden" aria-hidden="true">
                <input 
                  type="text" 
                  name="b_name" 
                  tabIndex={-1} 
                  value={honeypot} 
                  onChange={e => setHoneypot(e.target.value)} 
                  autoComplete="off"
                />
              </div>

              <div className="grid grid-cols-1 gap-4 sm:grid-cols-2 sm:gap-5">
                <div className="space-y-2">
                  <label className="ml-1 text-xs font-medium text-slate-600 dark:text-slate-300">{t.contact.nameLabel}</label>
                  <input 
                    required 
                    className="w-full rounded-xl border border-slate-200 bg-slate-50 p-3.5 text-base text-slate-900 outline-none transition focus:border-violet-500 focus:ring-2 focus:ring-violet-500/20 dark:border-slate-700 dark:bg-slate-900 dark:text-white sm:rounded-lg sm:text-sm"
                    value={formData.name}
                    onChange={e => setFormData({...formData, name: e.target.value})}
                    placeholder={t.contact.namePlaceholder}
                  />
                </div>
                <div className="space-y-2">
                  <label className="ml-1 text-xs font-medium text-slate-600 dark:text-slate-300">{t.contact.emailLabel}</label>
                  <input 
                    type="email" 
                    required 
                    className={`w-full rounded-xl border border-slate-200 bg-slate-50 p-3.5 text-base text-slate-900 outline-none transition focus:border-violet-500 focus:ring-2 focus:ring-violet-500/20 dark:border-slate-700 dark:bg-slate-900 dark:text-white sm:rounded-lg sm:text-sm ${emailError ? '!border-red-500 ring-2 ring-red-500/50' : ''}`}
                    value={formData.email}
                    onChange={handleEmailChange}
                    onBlur={() => setEmailError(validateEmail(formData.email))}
                    placeholder={t.contact.emailPlaceholder}
                  />
                  {emailError && <p className="ml-1 animate-fadeIn text-xs font-medium text-red-500">{emailError}</p>}
                </div>
              </div>
              <div className="space-y-2">
                <label className="ml-1 text-xs font-medium text-slate-600 dark:text-slate-300">{t.contact.subjectLabel}</label>
                <input 
                  required 
                  className="w-full rounded-xl border border-slate-200 bg-slate-50 p-3.5 text-base text-slate-900 outline-none transition focus:border-violet-500 focus:ring-2 focus:ring-violet-500/20 dark:border-slate-700 dark:bg-slate-900 dark:text-white sm:rounded-lg sm:text-sm"
                  value={formData.subject}
                  onChange={e => setFormData({...formData, subject: e.target.value})}
                  placeholder={t.contact.subjectPlaceholder}
                />
              </div>
              <div className="space-y-2">
                <label className="ml-1 text-xs font-medium text-slate-600 dark:text-slate-300">{t.contact.messageLabel}</label>
                <textarea 
                  required 
                  rows={5}
                  className="min-h-36 w-full resize-y rounded-xl border border-slate-200 bg-slate-50 p-3.5 text-base text-slate-900 outline-none transition focus:border-violet-500 focus:ring-2 focus:ring-violet-500/20 dark:border-slate-700 dark:bg-slate-900 dark:text-white sm:min-h-0 sm:resize-none sm:rounded-lg sm:text-sm"
                  value={formData.content}
                  onChange={e => setFormData({...formData, content: e.target.value})}
                  placeholder={t.contact.messagePlaceholder}
                />
              </div>

              <button 
                type="submit" 
                disabled={loading}
                className="btn-primary !w-full !py-3.5 text-sm disabled:opacity-50"
              >
                {loading ? (
                  <div className="w-5 h-5 border-2 border-white border-t-transparent rounded-full animate-spin"></div>
                ) : (
                  <>
                    <Send size={18} />
                    {t.contact.submit}
                  </>
                )}
              </button>

              {status === 'success' && (
                <div className="flex animate-fadeIn items-center gap-3 rounded-lg border border-emerald-500/30 bg-emerald-500/10 p-4 text-sm font-medium text-emerald-700 dark:text-emerald-300">
                  <CheckCircle size={18} />
                  {t.contact.success}
                </div>
              )}
              {status === 'error' && (
                <div className="flex animate-fadeIn items-center gap-3 rounded-lg border border-red-500/30 bg-red-500/10 p-4 text-sm font-medium text-red-600 dark:text-red-400">
                  <AlertCircle size={18} />
                  {t.contact.error}
                </div>
              )}
            </form>
          </div>
        </div>
      </div>
    </div>
  );
};

export default Contact;
