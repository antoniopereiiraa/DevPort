
import React, { useState, useEffect } from 'react';
import { Mail, Send, CheckCircle, AlertCircle, MessageSquare, Linkedin, Github } from 'lucide-react';
import { db } from '../services/database';

const Contact: React.FC = () => {
  const [formData, setFormData] = useState({ name: '', email: '', subject: '', content: '' });
  const [honeypot, setHoneypot] = useState(''); // Campo oculto para pegar bots
  const [loading, setLoading] = useState(false);
  const [status, setStatus] = useState<'idle' | 'success' | 'error' | 'spam'>('idle');
  const [emailError, setEmailError] = useState('');
  const [startTime, setStartTime] = useState<number>(0);

  useEffect(() => {
    setStartTime(Date.now());
  }, []);

  const validateEmail = (email: string) => {
    const re = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
    if (!email) return 'O email é obrigatório';
    if (!re.test(email)) return 'Por favor, insira um email válido';
    return '';
  };

  const isSpam = (data: typeof formData) => {
    // 1. Check submission time (if less than 3 seconds, likely a bot)
    const timeTaken = (Date.now() - startTime) / 1000;
    if (timeTaken < 3) return true;

    // 2. Honeypot check
    if (honeypot.length > 0) return true;

    // 3. Keyword check (Common spam patterns)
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
    
    // Validação de email
    const error = validateEmail(formData.email);
    if (error) {
      setEmailError(error);
      return;
    }

    setLoading(true);
    setStatus('idle');

    // Filtro de Spam
    if (isSpam(formData)) {
      // Fingimos que enviou com sucesso para não dar feedback ao bot/spammer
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
    <div className="py-12 md:py-16 max-w-5xl mx-auto px-4 animate-fadeIn">
      <div className="text-center mb-10 md:mb-16 px-2">
        <h2 className="text-3xl md:text-4xl font-extrabold text-slate-900 dark:text-white mb-4">Entre em Contato</h2>
        <p className="text-sm md:text-base text-slate-600 dark:text-slate-400 max-w-2xl mx-auto">
          Tem algum projeto em mente, uma dúvida ou quer apenas trocar uma ideia? Mande uma mensagem!
        </p>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 md:gap-12">
        {/* Info lateral */}
        <div className="lg:col-span-4 order-2 lg:order-1 space-y-6 md:space-y-8">
          <div className="bg-blue-600 rounded-2xl md:rounded-3xl p-6 md:p-8 text-white shadow-xl shadow-blue-100 dark:shadow-none">
            <h3 className="text-lg md:text-xl font-bold mb-6">Contatos Diretos</h3>
            <div className="space-y-4 md:space-y-6">
              <div className="flex items-center gap-4">
                <div className="p-2.5 bg-white/20 rounded-xl flex-shrink-0"><Mail size={18}/></div>
                <div className="overflow-hidden">
                   <p className="text-[10px] uppercase font-black opacity-60">E-mail</p>
                   <p className="text-sm font-bold truncate">antonio@exemplo.com</p>
                </div>
              </div>
              <div className="flex items-center gap-4">
                <div className="p-2.5 bg-white/20 rounded-xl flex-shrink-0"><MessageSquare size={18}/></div>
                <div className="overflow-hidden">
                   <p className="text-[10px] uppercase font-black opacity-60">Status</p>
                   <p className="text-sm font-bold">Disponível para Projetos</p>
                </div>
              </div>
            </div>
            <div className="flex gap-4 mt-8 pt-8 border-t border-white/20">
              <a href="#" className="p-2 hover:bg-white/10 rounded-lg transition-all"><Github size={24}/></a>
              <a href="#" className="p-2 hover:bg-white/10 rounded-lg transition-all"><Linkedin size={24}/></a>
            </div>
          </div>

          <div className="p-5 md:p-6 bg-slate-50 dark:bg-slate-800/50 rounded-2xl border border-slate-200 dark:border-slate-700">
            <p className="text-xs md:text-sm text-slate-600 dark:text-slate-400 font-medium leading-relaxed">
              Costumo responder em até 24 horas úteis. Para urgências, prefira as redes sociais.
            </p>
          </div>
        </div>

        {/* Formulário */}
        <div className="lg:col-span-8 order-1 lg:order-2">
          <form onSubmit={handleSubmit} className="bg-white dark:bg-slate-900 p-6 md:p-8 rounded-2xl md:rounded-3xl border border-slate-200 dark:border-slate-700 shadow-sm space-y-5 md:space-y-6">
            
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

            <div className="grid grid-cols-1 sm:grid-cols-2 gap-5">
              <div className="space-y-2">
                <label className="text-[10px] font-black text-slate-500 uppercase tracking-wider ml-1">Seu Nome</label>
                <input 
                  required 
                  className="w-full p-4 bg-slate-50 dark:bg-slate-800 border border-slate-200 dark:border-slate-700 rounded-xl outline-none focus:ring-2 focus:ring-blue-500 transition-all text-slate-900 dark:text-white text-sm"
                  value={formData.name}
                  onChange={e => setFormData({...formData, name: e.target.value})}
                  placeholder="Ex: João Silva"
                />
              </div>
              <div className="space-y-2">
                <label className="text-[10px] font-black text-slate-500 uppercase tracking-wider ml-1">E-mail</label>
                <input 
                  type="email" 
                  required 
                  className={`w-full p-4 bg-slate-50 dark:bg-slate-800 border ${emailError ? 'border-red-500 ring-1 ring-red-500' : 'border-slate-200 dark:border-slate-700'} rounded-xl outline-none focus:ring-2 focus:ring-blue-500 transition-all text-slate-900 dark:text-white text-sm`}
                  value={formData.email}
                  onChange={handleEmailChange}
                  onBlur={() => setEmailError(validateEmail(formData.email))}
                  placeholder="joao@email.com"
                />
                {emailError && <p className="text-[10px] text-red-500 font-bold ml-1 animate-fadeIn">{emailError}</p>}
              </div>
            </div>
            <div className="space-y-2">
              <label className="text-[10px] font-black text-slate-500 uppercase tracking-wider ml-1">Assunto</label>
              <input 
                required 
                className="w-full p-4 bg-slate-50 dark:bg-slate-800 border border-slate-200 dark:border-slate-700 rounded-xl outline-none focus:ring-2 focus:ring-blue-500 transition-all text-slate-900 dark:text-white text-sm"
                value={formData.subject}
                onChange={e => setFormData({...formData, subject: e.target.value})}
                placeholder="Ex: Proposta de Freelance"
              />
            </div>
            <div className="space-y-2">
              <label className="text-[10px] font-black text-slate-500 uppercase tracking-wider ml-1">Sua Mensagem</label>
              <textarea 
                required 
                rows={5}
                className="w-full p-4 bg-slate-50 dark:bg-slate-800 border border-slate-200 dark:border-slate-700 rounded-xl outline-none focus:ring-2 focus:ring-blue-500 transition-all text-slate-900 dark:text-white resize-none text-sm"
                value={formData.content}
                onChange={e => setFormData({...formData, content: e.target.value})}
                placeholder="Como posso te ajudar?"
              />
            </div>

            <button 
              type="submit" 
              disabled={loading}
              className="w-full py-4 md:py-5 bg-blue-600 hover:bg-blue-700 disabled:opacity-50 text-white rounded-xl font-black text-sm md:text-base flex items-center justify-center gap-3 transition-all shadow-lg shadow-blue-50 dark:shadow-none uppercase tracking-widest active:scale-95"
            >
              {loading ? (
                <div className="w-5 h-5 border-2 border-white border-t-transparent rounded-full animate-spin"></div>
              ) : (
                <>
                  <Send size={18} />
                  Enviar agora
                </>
              )}
            </button>

            {status === 'success' && (
              <div className="p-4 bg-green-50 dark:bg-green-900/20 text-green-700 dark:text-green-400 rounded-xl flex items-center gap-3 text-xs md:text-sm font-bold animate-fadeIn border border-green-100 dark:border-green-900/30">
                <CheckCircle size={18} />
                Enviado com sucesso!
              </div>
            )}
            {status === 'error' && (
              <div className="p-4 bg-red-50 dark:bg-red-900/20 text-red-700 dark:text-red-400 rounded-xl flex items-center gap-3 text-xs md:text-sm font-bold animate-fadeIn border border-red-100 dark:border-red-900/30">
                <AlertCircle size={18} />
                Erro ao enviar. Tente novamente.
              </div>
            )}
          </form>
        </div>
      </div>
    </div>
  );
};

export default Contact;
