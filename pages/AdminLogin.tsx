
import React, { useState } from 'react';
import { LogIn, Lock, Mail, AlertCircle } from 'lucide-react';
import { supabase } from '../lib/supabase';

interface AdminLoginProps {
  onLoginSuccess: () => void;
}

const AdminLogin: React.FC<AdminLoginProps> = ({ onLoginSuccess }) => {
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState<string | null>(null);

  const handleLogin = async (e: React.FormEvent) => {
    e.preventDefault();
    setLoading(true);
    setError(null);

    try {
      const { error: signInError } = await supabase.auth.signInWithPassword({
        email,
        password,
      });

      if (signInError) throw signInError;
      onLoginSuccess();
    } catch (err: any) {
      setError(err.message || 'Erro ao realizar login');
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="min-h-[80vh] flex items-center justify-center px-4 relative">
      {/* Decorative HTML Tags */}
      <div className="absolute inset-0 pointer-events-none opacity-10 font-mono text-2xl font-bold select-none text-slate-800 dark:text-slate-300">
        <div className="absolute top-10 left-[15%]">&lt;section id="admin-auth"&gt;</div>
        <div className="absolute bottom-10 right-[15%]">&lt;/section&gt;</div>
      </div>

      <div className="max-w-md w-full glass-card border border-[var(--window-border)] bg-[var(--glass-bg)] p-8 rounded-3xl shadow-[0_0_50px_var(--accent-from)]/10 relative overflow-hidden z-10 animate-scaleIn">
        {/* Neon top border */}
        <div className="absolute top-0 left-0 w-full h-1 bg-[var(--accent-from)] shadow-[0_0_15px_var(--accent-from)]"></div>
        <div className="absolute top-0 left-1/2 -translate-x-1/2 w-32 h-32 bg-[var(--accent-from)]/20 blur-[50px] rounded-full pointer-events-none"></div>

        <div className="text-center mb-10 relative z-10">
          <div className="w-20 h-20 bg-[var(--glass-bg)] border border-[var(--window-border)] text-[var(--accent-from)] rounded-2xl flex items-center justify-center mx-auto mb-6 shadow-[0_0_20px_var(--accent-from)]/20">
            <Lock size={40} />
          </div>
          <h2 className="text-3xl font-sans font-bold text-slate-800 dark:text-white tracking-tight">Admin <span className="text-[var(--accent-from)]">Access</span></h2>
          <p className="text-slate-500 mt-2 font-mono text-xs tracking-widest uppercase">&lt;Área_Restrita/&gt;</p>
        </div>

        {error && (
          <div className="mb-6 p-4 bg-red-500/10 text-red-500 rounded-xl flex items-center gap-3 text-xs font-mono font-bold border border-red-500/30 animate-fadeIn">
            <AlertCircle size={18} />
            {error}
          </div>
        )}

        <form onSubmit={handleLogin} className="space-y-6 relative z-10">
          <div className="space-y-2">
            <label className="text-[10px] font-mono font-bold text-slate-500 uppercase tracking-widest ml-1">E-mail</label>
            <div className="relative">
              <Mail className="absolute left-4 top-1/2 -translate-y-1/2 text-slate-400" size={18} />
              <input
                type="email"
                required
                value={email}
                onChange={(e) => setEmail(e.target.value)}
                className="w-full pl-12 pr-4 py-4 bg-[var(--glass-bg)] border border-[var(--window-border)] rounded-2xl focus:ring-2 focus:ring-[var(--accent-from)]/50 focus:border-[var(--accent-from)] outline-none transition-all text-slate-800 dark:text-white text-sm font-mono shadow-sm"
                placeholder="admin@exemplo.com"
              />
            </div>
          </div>

          <div className="space-y-2">
            <label className="text-[10px] font-mono font-bold text-slate-500 uppercase tracking-widest ml-1">Senha</label>
            <div className="relative">
              <Lock className="absolute left-4 top-1/2 -translate-y-1/2 text-slate-400" size={18} />
              <input
                type="password"
                required
                value={password}
                onChange={(e) => setPassword(e.target.value)}
                className="w-full pl-12 pr-4 py-4 bg-[var(--glass-bg)] border border-[var(--window-border)] rounded-2xl focus:ring-2 focus:ring-[var(--accent-from)]/50 focus:border-[var(--accent-from)] outline-none transition-all text-slate-800 dark:text-white text-sm font-mono shadow-sm"
                placeholder="••••••••"
              />
            </div>
          </div>

          <button
            type="submit"
            disabled={loading}
            className="w-full py-4 btn-primary rounded-xl font-mono font-bold text-sm flex items-center justify-center gap-2 hover:opacity-90 transition-all disabled:opacity-50 uppercase tracking-widest shadow-[0_4px_15px_var(--accent-from)]/30"
          >
            {loading ? (
              <div className="w-5 h-5 border-2 border-white border-t-transparent rounded-full animate-spin"></div>
            ) : (
              <>
                <LogIn size={18} />
                Authenticate()
              </>
            )}
          </button>
        </form>
        
        <p className="mt-8 text-center font-mono text-[10px] text-slate-400 uppercase tracking-widest opacity-60">
          /* Uso restrito ao proprietário */
        </p>
      </div>
    </div>
  );
};

export default AdminLogin;
