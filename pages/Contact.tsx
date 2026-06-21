
import React, { useState, useEffect } from 'react';
import { Mail, Send, CheckCircle, AlertCircle, MessageSquare, Linkedin, Github, MessageCircle } from 'lucide-react';
import { db } from '../services/database';
import { Profile } from '../types';

const Contact: React.FC = () => {
  const [formData, setFormData] = useState({ name: '', email: '', subject: '', content: '' });
  const [honeypot, setHoneypot] = useState(''); // Campo oculto para pegar bots
  const [loading, setLoading] = useState(false);
  const [status, setStatus] = useState<'idle' | 'success' | 'error' | 'spam'>('idle');
  const [emailError, setEmailError] = useState('');
  const [startTime, setStartTime] = useState<number>(0);
  const [profile, setProfile] = useState<Profile | null>(null);

  useEffect(() => {
    setStartTime(Date.now());
    db.getProfile().then(setProfile);
  }, []);

  const validateEmail = (email: string) => {
    const re = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
    if (!email) return 'O email é obrigatório';
    if (!re.test(email)) return 'Por favor, insira um email válido';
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
    <div className="relative py-12 md:py-16 max-w-5xl mx-auto px-4 sm:px-8 overflow-hidden min-h-[75vh]">
      {/* Decorative HTML Tags */}
      <div className="absolute inset-0 pointer-events-none opacity-10 font-mono text-2xl font-bold select-none text-slate-800 dark:text-slate-300">
        <div className="absolute top-10 left-[5%]">&lt;section id="contact"&gt;</div>
        <div className="absolute bottom-10 right-[10%]">&lt;/section&gt;</div>
      </div>

      <div className="relative z-10">
        <div className="text-center mb-10 md:mb-16 px-2 animate-slideUp">
          <div className="font-mono text-slate-400 dark:text-slate-500 mb-2 text-sm">&lt;header&gt;</div>
          <h2 className="text-4xl md:text-5xl font-sans font-bold text-slate-800 dark:text-white mb-4">
            Entre em <span className="text-[var(--accent-from)]">Contato</span>
          </h2>
          <p className="text-sm md:text-base text-slate-600 dark:text-slate-400 max-w-2xl mx-auto font-mono tracking-wide">
            Tem algum projeto em mente, uma dúvida ou quer apenas trocar uma ideia? Mande uma mensagem!
          </p>
          <div className="font-mono text-slate-400 dark:text-slate-500 mt-4 text-sm">&lt;/header&gt;</div>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 md:gap-12">
          {/* Info lateral */}
          <div className="lg:col-span-4 order-2 lg:order-1 space-y-6 md:space-y-8">
            <div className="glass-card rounded-3xl p-6 md:p-8 border border-[var(--window-border)] bg-[var(--glass-bg)] relative animate-scaleIn overflow-hidden group">
              <div className="absolute top-0 left-0 w-full h-1 bg-[var(--accent-from)] shadow-[0_0_15px_var(--accent-from)]"></div>
              <div className="absolute -right-10 -top-10 w-40 h-40 bg-[var(--accent-from)]/10 rounded-full blur-3xl group-hover:bg-[var(--accent-from)]/20 transition-all duration-500"></div>
              
              <div className="font-mono text-slate-400 dark:text-slate-500 mb-4 text-xs">&lt;div class="info"&gt;</div>
              <h3 className="text-xl font-sans font-bold mb-6 text-slate-800 dark:text-white">Contatos Diretos</h3>
              
              <div className="space-y-6 relative z-10">
                <div className="flex items-center gap-4 group/item">
                  <div className="p-3 bg-[var(--glass-bg)] border border-[var(--window-border)] text-[var(--accent-from)] rounded-xl flex-shrink-0 group-hover/item:bg-[var(--accent-from)] group-hover/item:text-white transition-colors duration-300 shadow-sm"><Mail size={18}/></div>
                  <div className="overflow-hidden">
                     <p className="text-[10px] uppercase font-mono font-bold text-slate-500 tracking-widest">E-mail</p>
                     <p className="text-sm font-sans font-bold text-slate-700 dark:text-slate-200 truncate group-hover/item:text-[var(--accent-from)] transition-colors">
                       {profile?.email || 'antonio@exemplo.com'}
                     </p>
                  </div>
                </div>
                <div className="flex items-center gap-4 group/item">
                  <div className="p-3 bg-[var(--glass-bg)] border border-[var(--window-border)] text-[var(--accent-from)] rounded-xl flex-shrink-0 group-hover/item:bg-[var(--accent-from)] group-hover/item:text-white transition-colors duration-300 shadow-sm"><MessageSquare size={18}/></div>
                  <div className="overflow-hidden">
                     <p className="text-[10px] uppercase font-mono font-bold text-slate-500 tracking-widest">Status</p>
                     <p className="text-sm font-sans font-bold text-slate-700 dark:text-slate-200 group-hover/item:text-[var(--accent-from)] transition-colors">Disponível para Projetos</p>
                  </div>
                </div>
              </div>
              
              <div className="flex flex-wrap gap-4 mt-8 pt-8 border-t border-[var(--window-border)] relative z-10">
                {profile?.github && (
                  <a href={profile.github} target="_blank" rel="noopener noreferrer" className="p-2.5 glass-strong border border-[var(--window-border)] text-slate-500 rounded-full hover:text-[var(--accent-from)] hover:border-[var(--accent-from)] hover:bg-[var(--accent-from)]/10 hover:scale-110 transition-all duration-300"><Github size={20}/></a>
                )}
                {profile?.linkedin && (
                  <a href={profile.linkedin} target="_blank" rel="noopener noreferrer" className="p-2.5 glass-strong border border-[var(--window-border)] text-slate-500 rounded-full hover:text-[var(--accent-from)] hover:border-[var(--accent-from)] hover:bg-[var(--accent-from)]/10 hover:scale-110 transition-all duration-300"><Linkedin size={20}/></a>
                )}
                {profile?.whatsapp && (
                  <a href={`https://wa.me/${profile.whatsapp.replace(/\D/g, '')}`} target="_blank" rel="noopener noreferrer" className="p-2.5 glass-strong border border-[var(--window-border)] text-slate-500 rounded-full hover:text-[var(--accent-from)] hover:border-[var(--accent-from)] hover:bg-[var(--accent-from)]/10 hover:scale-110 transition-all duration-300"><MessageCircle size={20}/></a>
                )}
                {(!profile?.github && !profile?.linkedin && !profile?.whatsapp) && (
                  <p className="text-xs text-slate-500 font-mono">Links não configurados</p>
                )}
              </div>
              <div className="font-mono text-slate-400 dark:text-slate-500 mt-6 text-xs">&lt;/div&gt;</div>
            </div>

            <div className="p-5 md:p-6 glass-card rounded-3xl border border-[var(--window-border)] bg-[var(--glass-bg)]/50 relative">
              <p className="text-xs md:text-sm text-slate-600 dark:text-slate-400 font-mono leading-relaxed">
                /* Costumo responder em até 24 horas úteis. Para urgências, prefira as redes sociais. */
              </p>
            </div>
          </div>

          {/* Formulário */}
          <div className="lg:col-span-8 order-1 lg:order-2">
            <form onSubmit={handleSubmit} className="glass-card p-6 md:p-8 space-y-5 md:space-y-6 animate-scaleIn delay-200 border border-[var(--window-border)] bg-[var(--glass-bg)] relative">
              <div className="font-mono text-slate-400 dark:text-slate-500 mb-2 text-xs absolute top-4 right-6">&lt;form&gt;</div>
              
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

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-5 pt-4">
                <div className="space-y-2">
                  <label className="text-[10px] font-mono font-bold text-slate-500 uppercase tracking-widest ml-1">Seu Nome</label>
                  <input 
                    required 
                    className="w-full p-4 bg-[var(--glass-bg)] border border-[var(--window-border)] rounded-2xl outline-none focus:ring-2 focus:ring-[var(--accent-from)]/50 focus:border-[var(--accent-from)] transition-all text-slate-900 dark:text-white text-sm font-mono shadow-sm"
                    value={formData.name}
                    onChange={e => setFormData({...formData, name: e.target.value})}
                    placeholder="Ex: João Silva"
                  />
                </div>
                <div className="space-y-2">
                  <label className="text-[10px] font-mono font-bold text-slate-500 uppercase tracking-widest ml-1">E-mail</label>
                  <input 
                    type="email" 
                    required 
                    className={`w-full p-4 bg-[var(--glass-bg)] border border-[var(--window-border)] rounded-2xl outline-none focus:ring-2 focus:ring-[var(--accent-from)]/50 focus:border-[var(--accent-from)] transition-all text-slate-900 dark:text-white text-sm font-mono shadow-sm ${emailError ? '!border-red-500 ring-2 ring-red-500/50' : ''}`}
                    value={formData.email}
                    onChange={handleEmailChange}
                    onBlur={() => setEmailError(validateEmail(formData.email))}
                    placeholder="joao@email.com"
                  />
                  {emailError && <p className="text-[10px] font-mono text-red-500 font-bold ml-1 animate-fadeIn">{emailError}</p>}
                </div>
              </div>
              <div className="space-y-2">
                <label className="text-[10px] font-mono font-bold text-slate-500 uppercase tracking-widest ml-1">Assunto</label>
                <input 
                  required 
                  className="w-full p-4 bg-[var(--glass-bg)] border border-[var(--window-border)] rounded-2xl outline-none focus:ring-2 focus:ring-[var(--accent-from)]/50 focus:border-[var(--accent-from)] transition-all text-slate-900 dark:text-white text-sm font-mono shadow-sm"
                  value={formData.subject}
                  onChange={e => setFormData({...formData, subject: e.target.value})}
                  placeholder="Ex: Proposta de Freelance"
                />
              </div>
              <div className="space-y-2">
                <label className="text-[10px] font-mono font-bold text-slate-500 uppercase tracking-widest ml-1">Sua Mensagem</label>
                <textarea 
                  required 
                  rows={5}
                  className="w-full p-4 bg-[var(--glass-bg)] border border-[var(--window-border)] rounded-2xl outline-none focus:ring-2 focus:ring-[var(--accent-from)]/50 focus:border-[var(--accent-from)] transition-all text-slate-900 dark:text-white resize-none text-sm font-mono shadow-sm"
                  value={formData.content}
                  onChange={e => setFormData({...formData, content: e.target.value})}
                  placeholder="Como posso te ajudar?"
                />
              </div>

              <button 
                type="submit" 
                disabled={loading}
                className="w-full btn-primary disabled:opacity-50 !py-4 md:!py-5 uppercase tracking-widest font-mono font-bold shadow-[0_4px_15px_var(--accent-from)]/30"
              >
                {loading ? (
                  <div className="w-5 h-5 border-2 border-white border-t-transparent rounded-full animate-spin"></div>
                ) : (
                  <>
                    <Send size={18} />
                    Enviar_Mensagem()
                  </>
                )}
              </button>

              {status === 'success' && (
                <div className="p-4 bg-[var(--accent-from)]/10 text-[var(--accent-from)] rounded-xl flex items-center gap-3 text-xs md:text-sm font-mono font-bold animate-fadeIn border border-[var(--accent-from)]/30">
                  <CheckCircle size={18} />
                  Mensagem enviada com sucesso!
                </div>
              )}
              {status === 'error' && (
                <div className="p-4 bg-red-500/10 text-red-500 rounded-xl flex items-center gap-3 text-xs md:text-sm font-mono font-bold animate-fadeIn border border-red-500/30">
                  <AlertCircle size={18} />
                  Erro ao enviar. Tente novamente.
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
