
import React, { useState } from 'react';
import { Mail, Send, CheckCircle, AlertCircle, MessageSquare, Linkedin, Github } from 'lucide-react';
import { db } from '../services/database';

const Contact: React.FC = () => {
  const [formData, setFormData] = useState({ name: '', email: '', subject: '', content: '' });
  const [loading, setLoading] = useState(false);
  const [status, setStatus] = useState<'idle' | 'success' | 'error'>('idle');

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setLoading(true);
    setStatus('idle');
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
    <div className="py-16 max-w-5xl mx-auto px-4 animate-fadeIn">
      <div className="text-center mb-16">
        <h2 className="text-4xl font-extrabold text-slate-900 dark:text-white mb-4">Entre em Contato</h2>
        <p className="text-slate-600 dark:text-slate-400 max-w-2xl mx-auto">
          Tem algum projeto em mente, uma dúvida ou quer apenas dizer um "oi"? Sinta-se à vontade para me enviar uma mensagem!
        </p>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-12 gap-12">
        {/* Info lateral */}
        <div className="md:col-span-4 space-y-8">
          <div className="bg-blue-600 rounded-3xl p-8 text-white shadow-xl shadow-blue-200 dark:shadow-none">
            <h3 className="text-xl font-bold mb-4">Informações</h3>
            <div className="space-y-4">
              <div className="flex items-center gap-3">
                <div className="p-2 bg-white/20 rounded-lg"><Mail size={20}/></div>
                <span className="text-sm">contato@exemplo.com</span>
              </div>
              <div className="flex items-center gap-3">
                <div className="p-2 bg-white/20 rounded-lg"><MessageSquare size={20}/></div>
                <span className="text-sm">Disponível para freelance</span>
              </div>
            </div>
            <div className="flex gap-4 mt-8 pt-8 border-t border-white/20">
              <a href="#" className="hover:scale-110 transition-transform"><Github size={24}/></a>
              <a href="#" className="hover:scale-110 transition-transform"><Linkedin size={24}/></a>
            </div>
          </div>

          <div className="p-6 bg-slate-100 dark:bg-slate-800 rounded-3xl border border-slate-200 dark:border-slate-700">
            <p className="text-sm text-slate-600 dark:text-slate-400 font-medium">
              Responderei sua mensagem o mais rápido possível, geralmente em menos de 24 horas.
            </p>
          </div>
        </div>

        {/* Formulário */}
        <div className="md:col-span-8">
          <form onSubmit={handleSubmit} className="bg-white dark:bg-slate-900 p-8 rounded-3xl border border-slate-200 dark:border-slate-700 shadow-sm space-y-5">
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-5">
              <div className="space-y-2">
                <label className="text-xs font-bold text-slate-500 uppercase tracking-wider ml-1">Seu Nome</label>
                <input 
                  required 
                  className="w-full p-4 bg-slate-50 dark:bg-slate-800 border border-slate-200 dark:border-slate-700 rounded-xl outline-none focus:ring-2 focus:ring-blue-500 transition-all text-slate-900 dark:text-white"
                  value={formData.name}
                  onChange={e => setFormData({...formData, name: e.target.value})}
                />
              </div>
              <div className="space-y-2">
                <label className="text-xs font-bold text-slate-500 uppercase tracking-wider ml-1">E-mail</label>
                <input 
                  type="email" 
                  required 
                  className="w-full p-4 bg-slate-50 dark:bg-slate-800 border border-slate-200 dark:border-slate-700 rounded-xl outline-none focus:ring-2 focus:ring-blue-500 transition-all text-slate-900 dark:text-white"
                  value={formData.email}
                  onChange={e => setFormData({...formData, email: e.target.value})}
                />
              </div>
            </div>
            <div className="space-y-2">
              <label className="text-xs font-bold text-slate-500 uppercase tracking-wider ml-1">Assunto</label>
              <input 
                required 
                className="w-full p-4 bg-slate-50 dark:bg-slate-800 border border-slate-200 dark:border-slate-700 rounded-xl outline-none focus:ring-2 focus:ring-blue-500 transition-all text-slate-900 dark:text-white"
                value={formData.subject}
                onChange={e => setFormData({...formData, subject: e.target.value})}
              />
            </div>
            <div className="space-y-2">
              <label className="text-xs font-bold text-slate-500 uppercase tracking-wider ml-1">Mensagem</label>
              <textarea 
                required 
                rows={5}
                className="w-full p-4 bg-slate-50 dark:bg-slate-800 border border-slate-200 dark:border-slate-700 rounded-xl outline-none focus:ring-2 focus:ring-blue-500 transition-all text-slate-900 dark:text-white resize-none"
                value={formData.content}
                onChange={e => setFormData({...formData, content: e.target.value})}
              />
            </div>

            <button 
              type="submit" 
              disabled={loading}
              className="w-full py-4 bg-blue-600 hover:bg-blue-700 disabled:opacity-50 text-white rounded-xl font-bold flex items-center justify-center gap-3 transition-all shadow-lg shadow-blue-100 dark:shadow-none"
            >
              {loading ? (
                <div className="w-5 h-5 border-2 border-white border-t-transparent rounded-full animate-spin"></div>
              ) : (
                <>
                  <Send size={18} />
                  Enviar Mensagem
                </>
              )}
            </button>

            {status === 'success' && (
              <div className="p-4 bg-green-50 dark:bg-green-900/20 text-green-700 dark:text-green-400 rounded-xl flex items-center gap-3 font-medium animate-fadeIn">
                <CheckCircle size={20} />
                Mensagem enviada com sucesso! Obrigado pelo contato.
              </div>
            )}
            {status === 'error' && (
              <div className="p-4 bg-red-50 dark:bg-red-900/20 text-red-700 dark:text-red-400 rounded-xl flex items-center gap-3 font-medium animate-fadeIn">
                <AlertCircle size={20} />
                Ocorreu um erro ao enviar. Tente novamente ou use as redes sociais.
              </div>
            )}
          </form>
        </div>
      </div>
    </div>
  );
};

export default Contact;
