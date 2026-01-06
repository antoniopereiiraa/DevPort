
import React, { useState, useEffect } from 'react';
import { 
  LayoutDashboard, FileCode, Award, UserCircle, LogOut, 
  Plus, Edit2, Trash2, Check, X, Upload, Home as HomeIcon, 
  AlertCircle, Mail, Briefcase, MessageSquare, Eye, ExternalLink, Globe,
  Info, Github as GithubIcon, Link as LinkIcon, Image as ImageIcon,
  Cpu, Camera
} from 'lucide-react';
import { supabase } from '../lib/supabase';
import { db } from '../services/database';
import { Project, Certificate, Profile, AuthUser, Experience, Message } from '../types';
import ConfirmationModal from '../components/ConfirmationModal';

interface AdminDashboardProps {
  user: AuthUser;
  setActiveTab: (tab: string) => void;
}

const AdminDashboard: React.FC<AdminDashboardProps> = ({ user, setActiveTab }) => {
  const [activeMenu, setActiveMenu] = useState<'overview' | 'projects' | 'certificates' | 'profile' | 'experiences' | 'messages'>('overview');
  const [projects, setProjects] = useState<Project[]>([]);
  const [certs, setCerts] = useState<Certificate[]>([]);
  const [exps, setExps] = useState<Experience[]>([]);
  const [msgs, setMsgs] = useState<Message[]>([]);
  const [profile, setProfile] = useState<Profile | null>(null);
  const [loading, setLoading] = useState(true);

  // Modal State
  const [deleteModal, setDeleteModal] = useState<{ isOpen: boolean; id: string; type: 'project' | 'certificate' | 'experience' | 'message' }>({
    isOpen: false,
    id: '',
    type: 'project'
  });

  const loadData = async () => {
    setLoading(true);
    try {
      const [p, c, pr, e, m] = await Promise.all([
        db.getProjects(),
        db.getCertificates(),
        db.getProfile(),
        db.getExperiences(),
        db.getMessages()
      ]);
      setProjects(p || []);
      setCerts(c || []);
      setProfile(pr);
      setExps(e || []);
      setMsgs(m || []);
    } catch (err) {
      console.error('Erro ao carregar admin:', err);
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => { loadData(); }, []);

  const handleLogout = async () => {
    await supabase.auth.signOut();
    setActiveTab('home');
  };

  const confirmDeletion = async () => {
    try {
      if (deleteModal.type === 'project') await db.deleteProject(deleteModal.id);
      else if (deleteModal.type === 'certificate') await db.deleteCertificate(deleteModal.id);
      else if (deleteModal.type === 'experience') await db.deleteExperience(deleteModal.id);
      else if (deleteModal.type === 'message') await db.deleteMessage(deleteModal.id);
      
      await loadData();
      setDeleteModal({ ...deleteModal, isOpen: false });
    } catch (err: any) {
      alert(`Erro ao excluir: ${err.message || "Erro desconhecido"}`);
    }
  };

  const menuItems = [
    { id: 'overview', icon: LayoutDashboard, label: 'Geral' },
    { id: 'projects', icon: FileCode, label: 'Projetos' },
    { id: 'certificates', icon: Award, label: 'Certificados' },
    { id: 'experiences', icon: Briefcase, label: 'Experiência' },
    { id: 'messages', icon: MessageSquare, label: 'Mensagens', badge: msgs.filter(m => !m.read).length },
    { id: 'profile', icon: UserCircle, label: 'Meu Perfil' },
  ];

  return (
    <div className="flex min-h-screen bg-slate-50 dark:bg-slate-950 transition-colors duration-300">
      <ConfirmationModal
        isOpen={deleteModal.isOpen}
        title="Confirmar Exclusão"
        message={`Tem certeza que deseja excluir este ${deleteModal.type === 'project' ? 'projeto' : deleteModal.type === 'certificate' ? 'certificado' : 'item'}? Esta ação não pode ser desfeita.`}
        onConfirm={confirmDeletion}
        onCancel={() => setDeleteModal({ ...deleteModal, isOpen: false })}
      />

      {/* Sidebar */}
      <aside className="w-64 bg-white dark:bg-slate-900 border-r border-slate-200 dark:border-slate-800 hidden md:flex flex-col">
        <div className="p-6 flex-grow">
          <div className="flex items-center gap-3 mb-8 p-2 bg-slate-50 dark:bg-slate-800/50 rounded-2xl border border-slate-100 dark:border-slate-800">
            <div className="w-10 h-10 rounded-xl overflow-hidden bg-blue-600 flex-shrink-0 shadow-sm border border-white/20">
               {profile?.avatar_url ? (
                 <img src={profile.avatar_url} className="w-full h-full object-cover" alt="Avatar" />
               ) : (
                 <div className="w-full h-full flex items-center justify-center text-white"><UserCircle size={24}/></div>
               )}
            </div>
            <div className="overflow-hidden">
               <p className="text-xs font-black text-slate-900 dark:text-white truncate">{profile?.full_name || 'Administrador'}</p>
               <p className="text-[10px] text-slate-500 truncate">{user?.email}</p>
            </div>
          </div>

          <p className="text-xs font-bold text-slate-400 uppercase tracking-widest mb-4 ml-1">Menu</p>
          <nav className="space-y-1">
            {menuItems.map(item => (
              <button
                key={item.id}
                onClick={() => setActiveMenu(item.id as any)}
                className={`w-full flex items-center justify-between px-4 py-3 rounded-xl text-sm font-bold transition-all ${
                  activeMenu === item.id 
                    ? 'bg-blue-600 text-white shadow-lg shadow-blue-200 dark:shadow-none' 
                    : 'text-slate-600 dark:text-slate-400 hover:bg-slate-100 dark:hover:bg-slate-800'
                }`}
              >
                <div className="flex items-center gap-3">
                  <item.icon size={18} />
                  {item.label}
                </div>
                {item.badge ? (
                  <span className="bg-red-500 text-white text-[10px] px-1.5 py-0.5 rounded-full">{item.badge}</span>
                ) : null}
              </button>
            ))}
          </nav>
        </div>
        <div className="p-6 border-t border-slate-100 dark:border-slate-800 space-y-2">
          <button onClick={() => setActiveTab('home')} className="w-full flex items-center gap-3 px-4 py-3 text-slate-600 dark:text-slate-400 hover:bg-slate-100 dark:hover:bg-slate-800 rounded-xl text-sm font-bold transition-all">
            <HomeIcon size={18} /> Ver Site
          </button>
          <button onClick={handleLogout} className="w-full flex items-center gap-3 px-4 py-3 text-red-600 hover:bg-red-50 dark:hover:bg-red-900/20 rounded-xl text-sm font-bold transition-all">
            <LogOut size={18} /> Sair
          </button>
        </div>
      </aside>

      {/* Main Content */}
      <main className="flex-grow p-4 md:p-10 max-w-6xl overflow-y-auto h-screen scrollbar-hide">
        {loading ? (
          <div className="flex items-center justify-center h-64">
             <div className="animate-spin rounded-full h-8 w-8 border-b-2 border-blue-600"></div>
          </div>
        ) : (
          <div className="max-w-4xl mx-auto">
            {activeMenu === 'overview' && (
              <div className="animate-fadeIn">
                <h2 className="text-3xl font-extrabold mb-8 text-slate-900 dark:text-white">Olá, {profile?.full_name?.split(' ')[0] || 'Admin'}</h2>
                <div className="grid grid-cols-1 md:grid-cols-4 gap-6 mb-12">
                  <StatsCard label="Projetos" value={projects.length} icon={FileCode} color="blue" />
                  <StatsCard label="Certificados" value={certs.length} icon={Award} color="indigo" />
                  <StatsCard label="Mensagens" value={msgs.length} icon={MessageSquare} color="green" />
                  <StatsCard label="Visualizações" value={projects.reduce((acc, p) => acc + (p.views_count || 0), 0)} icon={Eye} color="orange" />
                </div>

                <div className="bg-white dark:bg-slate-900 p-8 rounded-3xl border border-slate-200 dark:border-slate-800">
                  <h3 className="text-xl font-bold mb-6 text-slate-900 dark:text-white">Mensagens Recentes</h3>
                  <div className="space-y-4">
                    {msgs.length > 0 ? msgs.slice(0, 3).map(m => (
                      <div key={m.id} className={`p-4 rounded-2xl border ${m.read ? 'border-slate-100 dark:border-slate-800 opacity-60' : 'border-blue-100 dark:border-blue-900/30 bg-blue-50/30 dark:bg-blue-900/10'}`}>
                          <div className="flex justify-between items-start">
                            <span className="font-bold text-sm text-slate-900 dark:text-white">{m.name}</span>
                            <span className="text-[10px] text-slate-400">{new Date(m.created_at).toLocaleDateString()}</span>
                          </div>
                          <p className="text-xs text-slate-500 dark:text-slate-400 mt-1 line-clamp-1">{m.content}</p>
                      </div>
                    )) : (
                      <p className="text-slate-400 text-sm">Nenhuma mensagem recebida.</p>
                    )}
                    {msgs.length > 0 && (
                      <button onClick={() => setActiveMenu('messages')} className="text-blue-600 dark:text-blue-400 font-bold text-sm hover:underline">Ver todas as mensagens</button>
                    )}
                  </div>
                </div>
              </div>
            )}

            {activeMenu === 'projects' && <ProjectsManagement projects={projects} refresh={loadData} onDelete={(id) => setDeleteModal({ isOpen: true, id, type: 'project' })} />}
            {activeMenu === 'certificates' && <CertificatesManagement certs={certs} refresh={loadData} onDelete={(id) => setDeleteModal({ isOpen: true, id, type: 'certificate' })} />}
            {activeMenu === 'messages' && <MessagesManager msgs={msgs} refresh={loadData} onDelete={(id) => setDeleteModal({ isOpen: true, id, type: 'message' })} />}
            {activeMenu === 'experiences' && <ExperiencesManager exps={exps} refresh={loadData} onDelete={(id) => setDeleteModal({ isOpen: true, id, type: 'experience' })} />}
            {activeMenu === 'profile' && <ProfileManagement profile={profile} userId={user?.id || ''} refresh={loadData} />}
          </div>
        )}
      </main>
    </div>
  );
};

// Tooltip/Label Helper Component
const LabelWithInfo = ({ label, info }: { label: string, info: string }) => (
  <div className="flex items-center gap-2 mb-1.5 ml-1">
    <label className="text-sm font-bold text-slate-700 dark:text-slate-300">{label}</label>
    <div className="group relative">
      <Info size={14} className="text-slate-400 cursor-help" />
      <div className="absolute left-full ml-2 bottom-0 w-48 p-2 bg-slate-900 text-white text-[10px] rounded-lg opacity-0 invisible group-hover:opacity-100 group-hover:visible transition-all z-20">
        {info}
      </div>
    </div>
  </div>
);

const StatsCard = ({ label, value, icon: Icon, color }: any) => {
  const colors: any = {
    blue: 'bg-blue-50 text-blue-600 border-blue-100 dark:bg-blue-900/10 dark:text-blue-400 dark:border-blue-900/20',
    indigo: 'bg-indigo-50 text-indigo-600 border-indigo-100 dark:bg-indigo-900/10 dark:text-indigo-400 dark:border-indigo-900/20',
    green: 'bg-green-50 text-green-600 border-green-100 dark:bg-green-900/10 dark:text-green-400 dark:border-green-900/20',
    orange: 'bg-orange-50 text-orange-600 border-orange-100 dark:bg-orange-900/10 dark:text-orange-400 dark:border-orange-900/20',
  };
  return (
    <div className={`p-6 rounded-3xl border shadow-sm ${colors[color]} transition-colors`}>
      <Icon size={24} className="mb-4" />
      <p className="text-3xl font-black">{value}</p>
      <p className="text-xs font-bold uppercase tracking-widest opacity-70">{label}</p>
    </div>
  );
};

const inputBaseClass = "w-full p-3.5 bg-white dark:bg-slate-800 border border-slate-200 dark:border-slate-700 rounded-xl text-slate-900 dark:text-white placeholder-slate-400 focus:ring-2 focus:ring-blue-500 outline-none transition-all";

const isValidUrl = (url: string) => {
  if (!url) return true;
  const pattern = new RegExp('^(https?:\\/\\/)?'+ 
    '((([a-z\\d]([a-z\\d-]*[a-z\\d])*)\\.)+[a-z]{2,}|'+ 
    '((\\d{1,3}\\.){3}\\d{1,3}))'+ 
    '(\\:\\d+)?(\\/[-a-z\\d%_.~+]*)*'+ 
    '(\\?[;&a-z\\d%_.~+=-]*)?'+ 
    '(\\#[-a-z\\d_]*)?$','i'); 
  return !!pattern.test(url);
};

/* --- ProjectsManagement Refactored --- */
const ProjectsManagement = ({ projects, refresh, onDelete }: { projects: Project[], refresh: any, onDelete: (id: string) => void }) => {
  const [isAdding, setIsAdding] = useState(false);
  const [editingId, setEditingId] = useState<string | null>(null);
  const [formData, setFormData] = useState<Partial<Project>>({ title: '', description: '', technologies: [], featured: false });
  const [techInput, setTechInput] = useState('');
  const [file, setFile] = useState<File | null>(null);
  const [loading, setLoading] = useState(false);

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!formData.title?.trim()) return alert("O título é obrigatório.");
    if (!formData.technologies || formData.technologies.length === 0) return alert("Adicione ao menos uma tecnologia.");
    if (formData.github_url && !isValidUrl(formData.github_url)) return alert("URL do GitHub inválida.");

    setLoading(true);
    try {
      let image_url = formData.image_url || null;
      if (file) image_url = await db.uploadFile('projects', file);
      
      const payload = { ...formData, image_url };
      if (editingId) await db.updateProject(editingId, payload);
      else await db.createProject(payload);
      
      setIsAdding(false);
      setEditingId(null);
      await refresh();
    } catch (err: any) { alert(err.message || "Erro ao salvar projeto."); } finally { setLoading(false); }
  };

  const startEdit = (p: Project) => {
    setFormData(p);
    setEditingId(p.id);
    setIsAdding(true);
  };

  return (
    <div className="animate-fadeIn">
      <div className="flex justify-between items-center mb-8">
        <h2 className="text-2xl font-bold text-slate-900 dark:text-white">Gerenciar Projetos</h2>
        {!isAdding && (
          <button onClick={() => {setIsAdding(true); setEditingId(null); setFormData({title: '', description: '', technologies: [], featured: false});}} className="flex items-center gap-2 px-6 py-3 bg-blue-600 text-white rounded-xl font-bold shadow-lg shadow-blue-200">
            <Plus size={20} /> Novo Projeto
          </button>
        )}
      </div>

      {isAdding ? (
        <form onSubmit={handleSubmit} className="space-y-8 animate-fadeIn">
          {/* Seção 1: Básicos */}
          <div className="bg-white dark:bg-slate-900 p-8 rounded-3xl border border-slate-200 dark:border-slate-800 shadow-sm space-y-6">
            <h3 className="text-sm font-bold text-blue-600 dark:text-blue-400 uppercase tracking-widest flex items-center gap-2">
              <Info size={16} /> Informações Básicas
            </h3>
            <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
              <div className="space-y-1">
                <LabelWithInfo label="Título do Projeto" info="Nome claro e objetivo do seu trabalho." />
                <input required className={inputBaseClass} value={formData.title} onChange={e => setFormData({...formData, title: e.target.value})} placeholder="Ex: E-commerce com React" />
              </div>
              <div className="space-y-1">
                <label className="text-sm font-bold text-slate-700 dark:text-slate-300 ml-1 mb-1.5 block">Destaque</label>
                <label className="flex items-center gap-3 p-3.5 bg-slate-50 dark:bg-slate-800/50 rounded-xl border border-slate-200 dark:border-slate-700 cursor-pointer hover:border-blue-300 transition-all">
                  <input type="checkbox" checked={formData.featured} onChange={e => setFormData({...formData, featured: e.target.checked})} className="w-5 h-5 text-blue-600 rounded-lg border-slate-300" />
                  <span className="text-sm font-medium text-slate-600 dark:text-slate-300">Exibir em destaque na Home</span>
                </label>
              </div>
            </div>
            <div className="space-y-1">
              <LabelWithInfo label="Descrição curta" info="Explique brevemente o que o projeto faz e seu papel nele." />
              <textarea required rows={3} className={inputBaseClass} value={formData.description} onChange={e => setFormData({...formData, description: e.target.value})} placeholder="Descreva os principais desafios e soluções..." />
            </div>
          </div>

          {/* Seção 2: Links */}
          <div className="bg-white dark:bg-slate-900 p-8 rounded-3xl border border-slate-200 dark:border-slate-800 shadow-sm space-y-6">
            <h3 className="text-sm font-bold text-indigo-600 dark:text-indigo-400 uppercase tracking-widest flex items-center gap-2">
              <Globe size={16} /> Links e Acesso
            </h3>
            <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
              <div className="space-y-1">
                <LabelWithInfo label="Repositório GitHub" info="Link para o código fonte do projeto." />
                <div className="relative">
                  <GithubIcon className="absolute left-4 top-1/2 -translate-y-1/2 text-slate-400" size={18} />
                  <input placeholder="https://github.com/usuario/projeto" className={`${inputBaseClass} pl-12`} value={formData.github_url || ''} onChange={e => setFormData({...formData, github_url: e.target.value})} />
                </div>
              </div>
              <div className="space-y-1">
                <LabelWithInfo label="Link de Demonstração" info="Link para o site publicado (Vercel, Netlify, etc)." />
                <div className="relative">
                  <LinkIcon className="absolute left-4 top-1/2 -translate-y-1/2 text-slate-400" size={18} />
                  <input placeholder="https://projeto.vercel.app" className={`${inputBaseClass} pl-12`} value={formData.live_url || ''} onChange={e => setFormData({...formData, live_url: e.target.value})} />
                </div>
              </div>
            </div>
          </div>

          {/* Seção 3: Tecnologias e Mídia */}
          <div className="bg-white dark:bg-slate-900 p-8 rounded-3xl border border-slate-200 dark:border-slate-800 shadow-sm space-y-6">
            <h3 className="text-sm font-bold text-emerald-600 dark:text-emerald-400 uppercase tracking-widest flex items-center gap-2">
              <Cpu size={16} /> Tecnologias e Mídia
            </h3>
            <div className="space-y-1">
              <LabelWithInfo label="Tecnologias Utilizadas" info="Pressione ENTER para adicionar cada tecnologia." />
              <input className={inputBaseClass} value={techInput} onChange={e => setTechInput(e.target.value)} onKeyDown={e => {
                if (e.key === 'Enter') { e.preventDefault(); if(techInput.trim()) { setFormData({...formData, technologies: [...(formData.technologies || []), techInput.trim()]}); setTechInput(''); } }
              }} placeholder="React, Node.js, Supabase..." />
              <div className="flex flex-wrap gap-2 mt-3">
                {formData.technologies?.map(t => (
                  <span key={t} className="px-3 py-1.5 bg-slate-100 dark:bg-slate-800 text-slate-700 dark:text-slate-300 border border-slate-200 dark:border-slate-700 rounded-full text-xs font-bold flex items-center gap-2">
                    {t} <button type="button" onClick={() => setFormData({...formData, technologies: formData.technologies?.filter(te => te !== t)})}><X size={12}/></button>
                  </span>
                ))}
              </div>
            </div>
            <div className="space-y-1">
              <LabelWithInfo label="Capa do Projeto" info="Recomendado: 1200x630px. Formatos: JPG, PNG ou WEBP." />
              <div className="flex items-center gap-4 p-4 border-2 border-dashed border-slate-200 dark:border-slate-800 rounded-2xl bg-slate-50 dark:bg-slate-950/50">
                <div className="p-3 bg-white dark:bg-slate-800 rounded-xl shadow-sm"><ImageIcon className="text-slate-400" /></div>
                <input type="file" className="text-sm text-slate-500 file:mr-4 file:py-2 file:px-4 file:rounded-xl file:border-0 file:text-xs file:font-bold file:bg-blue-600 file:text-white hover:file:bg-blue-700 transition-all" onChange={e => setFile(e.target.files?.[0] || null)} />
              </div>
            </div>
          </div>

          <div className="flex gap-4 pt-4">
            <button type="submit" disabled={loading} className="flex-grow px-8 py-4 bg-blue-600 text-white rounded-2xl font-bold flex items-center justify-center gap-2 shadow-xl shadow-blue-200 dark:shadow-none hover:scale-[1.02] active:scale-95 transition-all">
              {loading ? <div className="w-5 h-5 border-2 border-white border-t-transparent rounded-full animate-spin"></div> : editingId ? 'Salvar Alterações' : 'Publicar Projeto'}
            </button>
            <button type="button" onClick={() => setIsAdding(false)} className="px-8 py-4 bg-white dark:bg-slate-800 text-slate-700 dark:text-slate-300 border border-slate-200 dark:border-slate-700 rounded-2xl font-bold hover:bg-slate-50 transition-all">Cancelar</button>
          </div>
        </form>
      ) : (
        <div className="grid grid-cols-1 gap-4">
          {projects.length > 0 ? projects.map(p => (
            <div key={p.id} className="bg-white dark:bg-slate-900 p-5 rounded-2xl border border-slate-200 dark:border-slate-800 flex justify-between items-center transition-all hover:shadow-md">
              <div className="flex items-center gap-4">
                <div className="w-14 h-14 rounded-xl overflow-hidden bg-slate-100 dark:bg-slate-800 border border-slate-200 dark:border-slate-700">
                  <img src={p.image_url || ''} className="w-full h-full object-cover" />
                </div>
                <div>
                  <h4 className="font-bold text-slate-900 dark:text-white">{p.title}</h4>
                  <div className="flex gap-1.5 mt-1">
                    {p.technologies.slice(0, 3).map(t => <span key={t} className="text-[10px] bg-slate-100 dark:bg-slate-800 px-1.5 py-0.5 rounded uppercase font-bold text-slate-500">{t}</span>)}
                  </div>
                </div>
              </div>
              <div className="flex gap-2">
                <button onClick={() => startEdit(p)} className="p-2.5 text-blue-600 hover:bg-blue-50 dark:hover:bg-blue-900/20 rounded-xl transition-colors"><Edit2 size={20} /></button>
                <button onClick={() => onDelete(p.id)} className="p-2.5 text-red-600 hover:bg-red-50 dark:hover:bg-red-900/20 rounded-xl transition-colors"><Trash2 size={20} /></button>
              </div>
            </div>
          )) : (
            <div className="text-center py-24 border-2 border-dashed border-slate-200 dark:border-slate-800 rounded-3xl text-slate-400">
              <ImageIcon size={48} className="mx-auto mb-4 opacity-20" />
              <p className="font-medium">Nenhum projeto cadastrado ainda.</p>
            </div>
          )}
        </div>
      )}
    </div>
  );
};

/* --- CertificatesManagement Refactored --- */
const CertificatesManagement = ({ certs, refresh, onDelete }: { certs: Certificate[], refresh: any, onDelete: (id: string) => void }) => {
  const [isAdding, setIsAdding] = useState(false);
  const [formData, setFormData] = useState<Partial<Certificate>>({ name: '', institution: '', year: new Date().getFullYear() });
  const [file, setFile] = useState<File | null>(null);
  const [loading, setLoading] = useState(false);

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!formData.name?.trim()) return alert("Nome é obrigatório.");
    if (!file) return alert("Selecione o arquivo do certificado.");

    setLoading(true);
    try {
      const file_url = await db.uploadFile('certificates', file);
      await db.createCertificate({ ...formData, file_url });
      setIsAdding(false);
      setFile(null);
      await refresh();
    } catch (err: any) { alert(err.message || "Erro ao salvar certificado."); } finally { setLoading(false); }
  };

  return (
    <div className="animate-fadeIn">
      <div className="flex justify-between items-center mb-8">
        <h2 className="text-2xl font-bold text-slate-900 dark:text-white">Meus Certificados</h2>
        {!isAdding && (
          <button onClick={() => setIsAdding(true)} className="flex items-center gap-2 px-6 py-3 bg-blue-600 text-white rounded-xl font-bold shadow-lg shadow-blue-100">
            <Plus size={20} /> Adicionar Certificado
          </button>
        )}
      </div>

      {isAdding && (
        <form onSubmit={handleSubmit} className="bg-white dark:bg-slate-900 p-8 rounded-3xl border border-slate-200 dark:border-slate-800 space-y-6 mb-10 shadow-sm">
          <div className="space-y-1">
            <LabelWithInfo label="Nome do Curso/Certificação" info="Ex: Desenvolvedor Web Full Stack" />
            <input required className={inputBaseClass} value={formData.name} onChange={e => setFormData({...formData, name: e.target.value})} />
          </div>
          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            <div className="space-y-1">
              <LabelWithInfo label="Instituição" info="Ex: Udemy, Alura, Rocketseat..." />
              <input required className={inputBaseClass} value={formData.institution} onChange={e => setFormData({...formData, institution: e.target.value})} />
            </div>
            <div className="space-y-1">
              <LabelWithInfo label="Ano de Conclusão" info="Ano em que o certificado foi emitido." />
              <input type="number" required className={inputBaseClass} value={formData.year} onChange={e => setFormData({...formData, year: parseInt(e.target.value)})} />
            </div>
          </div>
          <div className="space-y-1">
            <LabelWithInfo label="Arquivo (PDF ou Imagem)" info="Envie o comprovante para que os visitantes possam validar." />
            <div className="p-4 border-2 border-dashed border-slate-200 dark:border-slate-800 rounded-2xl bg-slate-50 dark:bg-slate-950/50">
              <input type="file" required className="text-sm text-slate-500 file:mr-4 file:py-2 file:px-4 file:rounded-xl file:border-0 file:text-xs file:font-bold file:bg-blue-600 file:text-white hover:file:bg-blue-700" onChange={e => setFile(e.target.files?.[0] || null)} />
            </div>
          </div>
          <div className="flex gap-2 pt-4">
            <button type="submit" disabled={loading} className="flex-grow px-8 py-4 bg-blue-600 text-white rounded-2xl font-bold shadow-xl shadow-blue-200">
              {loading ? 'Salvando...' : 'Salvar Certificado'}
            </button>
            <button type="button" onClick={() => setIsAdding(false)} className="px-8 py-4 bg-slate-100 dark:bg-slate-800 text-slate-700 rounded-2xl font-bold">Cancelar</button>
          </div>
        </form>
      )}

      <div className="space-y-3">
        {certs.map(c => (
          <div key={c.id} className="p-5 bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 rounded-2xl flex justify-between items-center hover:shadow-md transition-all">
            <div className="flex items-center gap-4">
              <div className="p-3 bg-blue-50 dark:bg-blue-900/20 text-blue-600 dark:text-blue-400 rounded-xl"><Award size={24}/></div>
              <div>
                <h4 className="font-bold text-slate-900 dark:text-white">{c.name}</h4>
                <p className="text-xs text-slate-500 font-medium uppercase tracking-wider">{c.institution} • {c.year}</p>
              </div>
            </div>
            <div className="flex gap-2">
              <a href={c.file_url || ''} target="_blank" rel="noreferrer" className="p-2.5 text-blue-600 hover:bg-blue-50 rounded-xl"><ExternalLink size={20} /></a>
              <button onClick={() => onDelete(c.id)} className="p-2.5 text-red-600 hover:bg-red-50 rounded-xl"><Trash2 size={20}/></button>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
};

/* --- ProfileManagement --- */
const ProfileManagement = ({ profile, userId, refresh }: { profile: Profile | null, userId: string, refresh: any }) => {
  const [formData, setFormData] = useState<Partial<Profile>>({});
  const [techInput, setTechInput] = useState('');
  const [loading, setLoading] = useState(false);
  const [avatarFile, setAvatarFile] = useState<File | null>(null);
  const [avatarPreview, setAvatarPreview] = useState<string | null>(null);

  useEffect(() => { 
    if (profile) {
      setFormData(profile);
      setAvatarPreview(profile.avatar_url || null);
    } 
  }, [profile]);

  const handleAvatarChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (file) {
      setAvatarFile(file);
      const reader = new FileReader();
      reader.onloadend = () => setAvatarPreview(reader.result as string);
      reader.readAsDataURL(file);
    }
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setLoading(true);
    try {
      let avatar_url = formData.avatar_url || null;
      if (avatarFile) {
        avatar_url = await db.uploadFile('avatars', avatarFile);
      }
      
      const updatedProfile = await db.updateProfile(userId, { ...formData, avatar_url });
      
      setFormData(updatedProfile);
      setAvatarPreview(updatedProfile.avatar_url || null);
      setAvatarFile(null);
      
      alert('Perfil atualizado com sucesso!');
      await refresh();
    } catch (err: any) { 
      // Garante que o alerta mostre a mensagem de texto do erro, não o objeto
      const errorMessage = err.message || JSON.stringify(err);
      console.error("Erro no update de perfil:", err);
      alert(`Erro ao atualizar: ${errorMessage}`); 
    } finally { 
      setLoading(false); 
    }
  };

  const addSkill = () => {
    if (techInput.trim()) {
      setFormData({ ...formData, technologies: [...(formData.technologies || []), techInput.trim()] });
      setTechInput('');
    }
  };

  const removeSkill = (skill: string) => {
    setFormData({ ...formData, technologies: formData.technologies?.filter(s => s !== skill) });
  };

  return (
    <div className="animate-fadeIn space-y-10 pb-20">
      <h2 className="text-2xl font-bold text-slate-900 dark:text-white mb-8">Gerenciar Meu Perfil</h2>
      
      <form onSubmit={handleSubmit} className="space-y-8">
        {/* Foto de Perfil */}
        <div className="bg-white dark:bg-slate-900 p-8 rounded-3xl border border-slate-200 dark:border-slate-800 shadow-sm">
           <div className="flex flex-col md:flex-row items-center gap-8">
             <div className="relative group">
                <div className="w-32 h-32 rounded-3xl overflow-hidden bg-slate-100 dark:bg-slate-800 border-4 border-white dark:border-slate-800 shadow-xl">
                  {avatarPreview ? (
                    <img src={avatarPreview} className="w-full h-full object-cover" alt="Avatar Preview" />
                  ) : (
                    <div className="w-full h-full flex items-center justify-center text-slate-300"><UserCircle size={64}/></div>
                  )}
                </div>
                <label className="absolute -bottom-2 -right-2 p-2 bg-blue-600 text-white rounded-xl cursor-pointer shadow-lg hover:bg-blue-700 transition-all">
                  <Camera size={18} />
                  <input type="file" className="hidden" accept="image/*" onChange={handleAvatarChange} />
                </label>
             </div>
             <div className="text-center md:text-left">
               <h3 className="text-xl font-bold text-slate-900 dark:text-white">Foto de Perfil</h3>
               <p className="text-sm text-slate-500 max-w-xs mt-1">Clique no ícone da câmera para enviar uma nova foto. Recomendado imagem quadrada.</p>
             </div>
           </div>
        </div>

        {/* Dados Básicos */}
        <div className="bg-white dark:bg-slate-900 p-8 rounded-3xl border border-slate-200 dark:border-slate-800 shadow-sm space-y-6">
          <h3 className="text-sm font-bold text-blue-600 uppercase tracking-widest flex items-center gap-2">
             <UserCircle size={16} /> Identificação e Curso
          </h3>
          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            <div className="space-y-1">
              <LabelWithInfo label="Nome Completo" info="Como você quer ser chamado no site." />
              <input className={inputBaseClass} value={formData.full_name || ''} onChange={e => setFormData({...formData, full_name: e.target.value})} />
            </div>
            <div className="space-y-1">
              <LabelWithInfo label="E-mail Público" info="E-mail que aparecerá na página Sobre e Contato." />
              <input className={inputBaseClass} value={formData.email || ''} onChange={e => setFormData({...formData, email: e.target.value})} />
            </div>
            <div className="space-y-1">
              <LabelWithInfo label="Nome do Curso" info="Ex: Bacharelado em Sistemas de Informação." />
              <input className={inputBaseClass} value={formData.course || ''} onChange={e => setFormData({...formData, course: e.target.value})} />
            </div>
            <div className="space-y-1">
              <LabelWithInfo label="Período Atual" info="Ex: 4º Período." />
              <input className={inputBaseClass} value={formData.semester || ''} onChange={e => setFormData({...formData, semester: e.target.value})} />
            </div>
          </div>
        </div>

        {/* Biografia */}
        <div className="bg-white dark:bg-slate-900 p-8 rounded-3xl border border-slate-200 dark:border-slate-800 shadow-sm space-y-6">
          <h3 className="text-sm font-bold text-indigo-600 uppercase tracking-widest flex items-center gap-2">
             <FileCode size={16} /> Sobre Mim
          </h3>
          <div className="space-y-1">
            <LabelWithInfo label="Texto da Bio" info="Escreva sobre sua jornada, objetivos e paixões na tecnologia." />
            <textarea rows={6} className={inputBaseClass} value={formData.about_text || ''} onChange={e => setFormData({...formData, about_text: e.target.value})} placeholder="Inicie com algo impactante..." />
          </div>
        </div>

        {/* Skills */}
        <div className="bg-white dark:bg-slate-900 p-8 rounded-3xl border border-slate-200 dark:border-slate-800 shadow-sm space-y-6">
          <h3 className="text-sm font-bold text-emerald-600 uppercase tracking-widest flex items-center gap-2">
             <Cpu size={16} /> Minhas Skills
          </h3>
          <div className="flex flex-col sm:flex-row gap-3">
             <div className="flex-grow">
               <input 
                 className={inputBaseClass} 
                 placeholder="Digite uma tecnologia..." 
                 value={techInput} 
                 onChange={e => setTechInput(e.target.value)}
                 onKeyDown={e => e.key === 'Enter' && (e.preventDefault(), addSkill())}
               />
             </div>
             <button type="button" onClick={addSkill} className="px-6 py-3 bg-emerald-600 text-white rounded-xl font-bold flex items-center justify-center gap-2 hover:bg-emerald-700">
               <Plus size={18} /> Adicionar
             </button>
          </div>
          <div className="flex flex-wrap gap-3 pt-4">
             {formData.technologies?.map(skill => (
               <div key={skill} className="group p-3 bg-slate-50 dark:bg-slate-800 border border-slate-200 dark:border-slate-700 rounded-2xl relative hover:border-emerald-500">
                  <span className="text-xs font-bold text-slate-700 dark:text-slate-200 px-2">{skill}</span>
                  <button type="button" onClick={() => removeSkill(skill)} className="absolute -top-2 -right-2 w-6 h-6 bg-red-500 text-white rounded-full flex items-center justify-center opacity-0 group-hover:opacity-100 transition-all">
                    <X size={14} />
                  </button>
               </div>
             ))}
          </div>
        </div>

        {/* Redes Sociais */}
        <div className="bg-white dark:bg-slate-900 p-8 rounded-3xl border border-slate-200 dark:border-slate-800 shadow-sm space-y-6">
          <h3 className="text-sm font-bold text-slate-600 uppercase tracking-widest flex items-center gap-2">
             <Globe size={16} /> Presença Online
          </h3>
          <div className="grid grid-cols-1 sm:grid-cols-3 gap-6">
            <div className="space-y-1">
              <label className="text-xs font-bold text-slate-500 uppercase">LinkedIn</label>
              <input className={inputBaseClass} value={formData.linkedin || ''} onChange={e => setFormData({...formData, linkedin: e.target.value})} />
            </div>
            <div className="space-y-1">
              <label className="text-xs font-bold text-slate-500 uppercase">GitHub</label>
              <input className={inputBaseClass} value={formData.github || ''} onChange={e => setFormData({...formData, github: e.target.value})} />
            </div>
            <div className="space-y-1">
              <label className="text-xs font-bold text-slate-500 uppercase">WhatsApp</label>
              <input className={inputBaseClass} value={formData.whatsapp || ''} onChange={e => setFormData({...formData, whatsapp: e.target.value})} />
            </div>
          </div>
        </div>

        <button type="submit" disabled={loading} className="w-full py-5 bg-slate-900 dark:bg-slate-100 text-white dark:text-slate-900 rounded-2xl font-black text-xl hover:opacity-90 flex items-center justify-center gap-3 shadow-2xl">
          {loading ? 'Salvando...' : (
            <>
              <Check size={24} /> Atualizar Perfil Completo
            </>
          )}
        </button>
      </form>
    </div>
  );
};

/* --- Outros componentes de gerenciamento omitidos para brevidade mas mantidos iguais --- */
const MessagesManager = ({ msgs, refresh, onDelete }: { msgs: Message[], refresh: any, onDelete: (id: string) => void }) => {
  const [selected, setSelected] = useState<Message | null>(null);
  const handleRead = async (m: Message) => {
    setSelected(m);
    if (!m.read) {
      await db.markMessageAsRead(m.id);
      refresh();
    }
  };
  return (
    <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 h-full animate-fadeIn">
      <div className="lg:col-span-5 space-y-4">
        <h2 className="text-2xl font-bold text-slate-900 dark:text-white mb-6">Mensagens</h2>
        <div className="space-y-2 max-h-[70vh] overflow-y-auto pr-2 scrollbar-hide">
          {msgs.length > 0 ? msgs.map(m => (
            <button key={m.id} onClick={() => handleRead(m)} className={`w-full text-left p-4 rounded-2xl border transition-all ${selected?.id === m.id ? 'border-blue-600 ring-4 ring-blue-100 dark:ring-blue-900/20 bg-white dark:bg-slate-900' : 'border-slate-200 dark:border-slate-800 bg-white dark:bg-slate-900 hover:bg-slate-50 dark:hover:bg-slate-800'} ${!m.read && 'bg-blue-50/50 dark:bg-blue-900/10'}`}>
              <div className="flex justify-between items-center mb-1">
                <span className={`text-sm font-bold ${!m.read ? 'text-blue-700 dark:text-blue-400' : 'text-slate-700 dark:text-slate-300'}`}>{m.name}</span>
                {!m.read && <div className="w-2 h-2 bg-blue-600 rounded-full"></div>}
              </div>
              <p className="text-xs text-slate-500 dark:text-slate-400 line-clamp-1">{m.subject || 'Sem assunto'}</p>
            </button>
          )) : <p className="text-slate-400 text-center py-10">Nenhuma mensagem recebida.</p>}
        </div>
      </div>
      <div className="lg:col-span-7">
         {selected ? (
           <div className="bg-white dark:bg-slate-900 p-8 rounded-3xl border border-slate-200 dark:border-slate-800 h-full shadow-sm">
             <div className="flex justify-between items-start mb-6">
                <div><h3 className="text-xl font-bold text-slate-900 dark:text-white">{selected.name}</h3><p className="text-sm text-slate-500">{selected.email}</p></div>
                <button onClick={() => onDelete(selected.id)} className="p-3 text-red-500 hover:bg-red-50 rounded-xl"><Trash2 size={24}/></button>
             </div>
             <div className="mb-6 pb-6 border-b border-slate-100 dark:border-slate-800"><span className="text-xs font-bold text-slate-400 uppercase tracking-widest block mb-2">Assunto</span><p className="text-lg font-bold text-slate-900 dark:text-white">{selected.subject || 'Nenhum'}</p></div>
             <div className="space-y-3"><span className="text-xs font-bold text-slate-400 uppercase tracking-widest block">Mensagem</span><p className="text-slate-700 dark:text-slate-300 whitespace-pre-wrap leading-relaxed text-base">{selected.content}</p></div>
           </div>
         ) : (
           <div className="flex flex-col items-center justify-center h-full border-2 border-dashed border-slate-200 rounded-3xl text-slate-400"><MessageSquare size={48} className="mb-4 opacity-10" /><p className="font-medium">Selecione uma mensagem</p></div>
         )}
      </div>
    </div>
  );
};

const ExperiencesManager = ({ exps, refresh, onDelete }: { exps: Experience[], refresh: any, onDelete: (id: string) => void }) => {
  const [isAdding, setIsAdding] = useState(false);
  const [formData, setFormData] = useState<Partial<Experience>>({ type: 'trabalho' });
  const [loading, setLoading] = useState(false);
  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setLoading(true);
    try { await db.createExperience(formData); setIsAdding(false); setFormData({ type: 'trabalho' }); await refresh(); } catch (err: any) { alert(err.message); } finally { setLoading(false); }
  };
  return (
    <div className="animate-fadeIn">
      <div className="flex justify-between items-center mb-8"><h2 className="text-2xl font-bold text-slate-900 dark:text-white">Gerenciar Experiências</h2>{!isAdding && <button onClick={() => setIsAdding(true)} className="flex items-center gap-2 px-6 py-3 bg-blue-600 text-white rounded-xl font-bold shadow-lg"><Plus size={20} /> Nova Experiência</button>}</div>
      {isAdding && (
        <form onSubmit={handleSubmit} className="mb-10 p-8 bg-white dark:bg-slate-900 border border-slate-200 rounded-3xl space-y-6 shadow-sm">
           <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
             <div className="space-y-1"><LabelWithInfo label="Cargo" info="..." /><input required className={inputBaseClass} value={formData.title || ''} onChange={e => setFormData({...formData, title: e.target.value})} /></div>
             <div className="space-y-1"><LabelWithInfo label="Empresa" info="..." /><input required className={inputBaseClass} value={formData.company || ''} onChange={e => setFormData({...formData, company: e.target.value})} /></div>
             <div className="space-y-1"><LabelWithInfo label="Início" info="..." /><input className={inputBaseClass} value={formData.start_date || ''} onChange={e => setFormData({...formData, start_date: e.target.value})} /></div>
             <div className="space-y-1"><LabelWithInfo label="Fim" info="..." /><input className={inputBaseClass} value={formData.end_date || ''} onChange={e => setFormData({...formData, end_date: e.target.value})} /></div>
             <div className="md:col-span-2 space-y-1"><LabelWithInfo label="Tipo" info="..." /><select className={inputBaseClass} value={formData.type} onChange={e => setFormData({...formData, type: e.target.value as any})}><option value="trabalho">Trabalho</option><option value="academico">Acadêmico</option></select></div>
           </div>
           <div className="space-y-1"><LabelWithInfo label="Descrição" info="..." /><textarea className={inputBaseClass} rows={4} value={formData.description || ''} onChange={e => setFormData({...formData, description: e.target.value})} /></div>
           <div className="flex gap-4 pt-4 border-t"><button type="submit" disabled={loading} className="flex-grow px-8 py-4 bg-blue-600 text-white rounded-2xl font-bold">{loading ? 'Salvando...' : 'Salvar Experiência'}</button><button type="button" onClick={() => setIsAdding(false)} className="px-8 py-4 bg-slate-100 text-slate-700 rounded-2xl font-bold">Cancelar</button></div>
        </form>
      )}
      <div className="space-y-4">
        {exps.map(e => (
          <div key={e.id} className="p-6 bg-white dark:bg-slate-900 border border-slate-200 rounded-2xl flex justify-between items-center transition-all hover:shadow-md">
            <div className="flex items-center gap-4"><div className={`p-4 rounded-2xl ${e.type === 'academico' ? 'bg-indigo-50 text-indigo-600' : 'bg-emerald-50 text-emerald-600'}`}><Briefcase size={28} /></div><div><h4 className="font-bold text-slate-900 dark:text-white leading-tight">{e.title}</h4><p className="text-xs text-slate-500 font-bold uppercase tracking-widest mt-1">{e.company} • {e.start_date} - {e.end_date}</p></div></div>
            <button onClick={() => onDelete(e.id)} className="p-3 text-red-600 hover:bg-red-50 rounded-xl transition-colors"><Trash2 size={20}/></button>
          </div>
        ))}
      </div>
    </div>
  );
};

export default AdminDashboard;
