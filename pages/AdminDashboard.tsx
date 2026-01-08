
import React, { useState, useEffect } from 'react';
import { 
  LayoutDashboard, FileCode, Award, UserCircle, LogOut, 
  Plus, Edit2, Trash2, Check, X, Upload, Home as HomeIcon, 
  AlertCircle, Mail, Briefcase, MessageSquare, Eye, ExternalLink, Globe,
  Info, Github as GithubIcon, Link as LinkIcon, Image as ImageIcon,
  Cpu, Camera, Save, ArrowLeft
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
  const [logoutModalOpen, setLogoutModalOpen] = useState(false);

  // Estados para Controle de Formulários
  const [isFormOpen, setIsFormOpen] = useState(false);
  const [editingItem, setEditingItem] = useState<any>(null);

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
    window.location.hash = '#/home';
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

  const handleOpenForm = (item?: any) => {
    setEditingItem(item || null);
    setIsFormOpen(true);
  };

  const handleCloseForm = () => {
    setIsFormOpen(false);
    setEditingItem(null);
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
        message={`Tem certeza que deseja excluir este item?`}
        onConfirm={confirmDeletion}
        onCancel={() => setDeleteModal({ ...deleteModal, isOpen: false })}
      />

      <ConfirmationModal
        isOpen={logoutModalOpen}
        title="Confirm Logout"
        message="Are you sure you want to log out?"
        confirmText="Log Out"
        onConfirm={handleLogout}
        onCancel={() => setLogoutModalOpen(false)}
        isDanger={true}
      />

      {/* Sidebar */}
      <aside className="w-64 bg-white dark:bg-slate-900 border-r border-slate-200 dark:border-slate-800 hidden md:flex flex-col sticky top-0 h-screen">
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
                onClick={() => {
                  setActiveMenu(item.id as any);
                  handleCloseForm();
                }}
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
          <button onClick={() => window.location.hash = '#/home'} className="w-full flex items-center gap-3 px-4 py-3 text-slate-600 dark:text-slate-400 hover:bg-slate-100 dark:hover:bg-slate-800 rounded-xl text-sm font-bold transition-all">
            <HomeIcon size={18} /> Ver Site
          </button>
          <button onClick={() => setLogoutModalOpen(true)} className="w-full flex items-center gap-3 px-4 py-3 text-red-600 hover:bg-red-50 dark:hover:bg-red-900/20 rounded-xl text-sm font-bold transition-all">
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
                <h2 className="text-3xl font-extrabold mb-8 text-slate-900 dark:text-white">Geral</h2>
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
                  </div>
                </div>
              </div>
            )}

            {activeMenu === 'projects' && (
              isFormOpen ? (
                <ProjectForm item={editingItem} onCancel={handleCloseForm} onSave={loadData} />
              ) : (
                <ProjectsManagement projects={projects} onDelete={(id) => setDeleteModal({ isOpen: true, id, type: 'project' })} onEdit={handleOpenForm} onAdd={() => handleOpenForm()} />
              )
            )}

            {activeMenu === 'certificates' && (
              isFormOpen ? (
                <CertificateForm item={editingItem} onCancel={handleCloseForm} onSave={loadData} />
              ) : (
                <CertificatesManagement certs={certs} onDelete={(id) => setDeleteModal({ isOpen: true, id, type: 'certificate' })} onAdd={() => handleOpenForm()} />
              )
            )}

            {activeMenu === 'messages' && <MessagesManager msgs={msgs} refresh={loadData} onDelete={(id) => setDeleteModal({ isOpen: true, id, type: 'message' })} />}
            
            {activeMenu === 'experiences' && (
              isFormOpen ? (
                <ExperienceForm item={editingItem} onCancel={handleCloseForm} onSave={loadData} />
              ) : (
                <ExperiencesManager exps={exps} onDelete={(id) => setDeleteModal({ isOpen: true, id, type: 'experience' })} onAdd={() => handleOpenForm()} />
              )
            )}

            {activeMenu === 'profile' && <ProfileManagement profile={profile} userId={user?.id || ''} refresh={loadData} />}
          </div>
        )}
      </main>
    </div>
  );
};

// --- COMPONENTES AUXILIARES ---

const inputBaseClass = "w-full p-3.5 bg-white dark:bg-slate-800 border border-slate-200 dark:border-slate-700 rounded-xl text-slate-900 dark:text-white placeholder-slate-400 focus:ring-2 focus:ring-blue-500 outline-none transition-all";

// --- PROJETOS ---

const ProjectsManagement = ({ projects, onDelete, onEdit, onAdd }: any) => (
  <div className="animate-fadeIn">
    <div className="flex justify-between items-center mb-6">
      <h3 className="text-xl font-bold text-slate-900 dark:text-white">Meus Projetos</h3>
      <button onClick={onAdd} className="flex items-center gap-2 px-4 py-2 bg-blue-600 text-white rounded-xl text-sm font-bold hover:bg-blue-700 transition-all">
        <Plus size={18} /> Novo Projeto
      </button>
    </div>
    <div className="grid gap-4">
      {projects.map((p: Project) => (
        <div key={p.id} className="bg-white dark:bg-slate-900 p-5 rounded-3xl border border-slate-200 dark:border-slate-800 flex items-center justify-between group">
          <div className="flex items-center gap-4">
            <div className="w-12 h-12 rounded-xl bg-slate-100 dark:bg-slate-800 flex items-center justify-center text-slate-400 overflow-hidden">
              {p.image_url ? <img src={p.image_url} className="w-full h-full object-cover" alt="" /> : <ImageIcon size={20} />}
            </div>
            <div>
              <p className="font-bold text-slate-900 dark:text-white">{p.title}</p>
              <p className="text-xs text-slate-500 flex items-center gap-1">
                {p.featured && <span className="text-blue-600 font-bold mr-1">• Destaque</span>}
                {p.views_count || 0} views
              </p>
            </div>
          </div>
          <div className="flex items-center gap-2 opacity-0 group-hover:opacity-100 transition-opacity">
            <button onClick={() => onEdit(p)} className="p-2 text-slate-400 hover:text-blue-600 transition-colors"><Edit2 size={18} /></button>
            <button onClick={() => onDelete(p.id)} className="p-2 text-slate-400 hover:text-red-600 transition-colors"><Trash2 size={18} /></button>
          </div>
        </div>
      ))}
    </div>
  </div>
);

const ProjectForm = ({ item, onCancel, onSave }: any) => {
  const [loading, setLoading] = useState(false);
  const [formData, setFormData] = useState<Partial<Project>>(item || {
    title: '',
    description: '',
    technologies: [],
    github_url: '',
    live_url: '',
    featured: false,
    image_url: ''
  });
  const [techInput, setTechInput] = useState(item?.technologies?.join(', ') || '');

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setLoading(true);
    try {
      const dataToSave = {
        ...formData,
        technologies: techInput.split(',').map(t => t.trim()).filter(t => t !== '')
      };

      if (item?.id) {
        await db.updateProject(item.id, dataToSave);
      } else {
        await db.createProject(dataToSave);
      }
      await onSave();
      onCancel();
    } catch (err: any) {
      alert(err.message);
    } finally {
      setLoading(false);
    }
  };

  const handleFileUpload = async (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (!file) return;
    try {
      setLoading(true);
      const url = await db.uploadFile('projects', file);
      setFormData({ ...formData, image_url: url });
    } catch (err: any) {
      alert(err.message);
    } finally {
      setLoading(false);
    }
  };

  return (
    <form onSubmit={handleSubmit} className="animate-fadeIn space-y-6 bg-white dark:bg-slate-900 p-8 rounded-3xl border border-slate-200 dark:border-slate-800">
      <div className="flex items-center justify-between mb-2">
        <h3 className="text-xl font-bold text-slate-900 dark:text-white">{item ? 'Editar Projeto' : 'Novo Projeto'}</h3>
        <button type="button" onClick={onCancel} className="text-slate-400 hover:text-slate-600"><X size={20} /></button>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
        <div className="space-y-4">
           <div className="space-y-2">
              <label className="text-xs font-bold text-slate-500 uppercase ml-1">Título do Projeto</label>
              <input required className={inputBaseClass} value={formData.title} onChange={e => setFormData({...formData, title: e.target.value})} />
           </div>
           <div className="space-y-2">
              <label className="text-xs font-bold text-slate-500 uppercase ml-1">Tecnologias (separadas por vírgula)</label>
              <input className={inputBaseClass} value={techInput} onChange={e => setTechInput(e.target.value)} placeholder="React, Tailwind, Supabase..." />
           </div>
           <div className="space-y-2">
              <label className="text-xs font-bold text-slate-500 uppercase ml-1">Descrição Curta</label>
              <textarea rows={4} required className={`${inputBaseClass} resize-none`} value={formData.description} onChange={e => setFormData({...formData, description: e.target.value})} />
           </div>
        </div>

        <div className="space-y-4">
           <div className="space-y-2">
              <label className="text-xs font-bold text-slate-500 uppercase ml-1">Banner do Projeto</label>
              <div className="relative group cursor-pointer border-2 border-dashed border-slate-200 dark:border-slate-700 rounded-2xl h-32 flex flex-col items-center justify-center overflow-hidden hover:border-blue-500 transition-all">
                {formData.image_url ? (
                  <img src={formData.image_url} className="w-full h-full object-cover" alt="" />
                ) : (
                  <>
                    <Camera size={24} className="text-slate-400 mb-2" />
                    <span className="text-xs text-slate-400">Clique para enviar foto</span>
                  </>
                )}
                <input type="file" accept="image/*" onChange={handleFileUpload} className="absolute inset-0 opacity-0 cursor-pointer" />
              </div>
           </div>
           <div className="grid grid-cols-2 gap-4">
              <div className="space-y-2">
                <label className="text-xs font-bold text-slate-500 uppercase ml-1">GitHub URL</label>
                <input className={inputBaseClass} value={formData.github_url || ''} onChange={e => setFormData({...formData, github_url: e.target.value})} />
              </div>
              <div className="space-y-2">
                <label className="text-xs font-bold text-slate-500 uppercase ml-1">Live Demo URL</label>
                <input className={inputBaseClass} value={formData.live_url || ''} onChange={e => setFormData({...formData, live_url: e.target.value})} />
              </div>
           </div>
           <label className="flex items-center gap-3 p-4 bg-slate-50 dark:bg-slate-800 rounded-xl cursor-pointer">
              <input type="checkbox" className="w-5 h-5 rounded border-slate-300 text-blue-600 focus:ring-blue-500" checked={formData.featured} onChange={e => setFormData({...formData, featured: e.target.checked})} />
              <span className="text-sm font-bold text-slate-700 dark:text-slate-300">Marcar como Projeto em Destaque</span>
           </label>
        </div>
      </div>

      <div className="flex gap-4 pt-4">
        <button type="button" onClick={onCancel} className="flex-1 py-3 text-slate-600 dark:text-slate-400 font-bold border border-slate-200 dark:border-slate-700 rounded-xl hover:bg-slate-50 transition-all">Cancelar</button>
        <button type="submit" disabled={loading} className="flex-1 py-3 bg-blue-600 text-white font-bold rounded-xl hover:bg-blue-700 disabled:opacity-50 flex items-center justify-center gap-2">
          {loading ? <div className="w-5 h-5 border-2 border-white border-t-transparent rounded-full animate-spin"></div> : <><Save size={18}/> Salvar Projeto</>}
        </button>
      </div>
    </form>
  );
};

// --- CERTIFICADOS ---

const CertificatesManagement = ({ certs, onDelete, onAdd }: any) => (
  <div className="animate-fadeIn">
    <div className="flex justify-between items-center mb-6">
      <h3 className="text-xl font-bold text-slate-900 dark:text-white">Certificações</h3>
      <button onClick={onAdd} className="flex items-center gap-2 px-4 py-2 bg-blue-600 text-white rounded-xl text-sm font-bold hover:bg-blue-700 transition-all">
        <Plus size={18} /> Adicionar
      </button>
    </div>
    <div className="grid gap-4">
      {certs.map((c: Certificate) => (
        <div key={c.id} className="bg-white dark:bg-slate-900 p-5 rounded-3xl border border-slate-200 dark:border-slate-800 flex items-center justify-between group">
          <div className="flex items-center gap-4">
            <div className="p-3 bg-indigo-50 dark:bg-indigo-900/20 text-indigo-600 rounded-xl">
              <Award size={20} />
            </div>
            <div>
              <p className="font-bold text-slate-900 dark:text-white">{c.name}</p>
              <p className="text-xs text-slate-500">{c.institution} • {c.year}</p>
            </div>
          </div>
          <button onClick={() => onDelete(c.id)} className="p-2 text-slate-400 hover:text-red-600 transition-colors opacity-0 group-hover:opacity-100"><Trash2 size={18} /></button>
        </div>
      ))}
    </div>
  </div>
);

const CertificateForm = ({ item, onCancel, onSave }: any) => {
  const [loading, setLoading] = useState(false);
  const [formData, setFormData] = useState<Partial<Certificate>>(item || {
    name: '',
    institution: '',
    year: new Date().getFullYear(),
    file_url: ''
  });

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setLoading(true);
    try {
      await db.createCertificate(formData);
      await onSave();
      onCancel();
    } catch (err: any) {
      alert(err.message);
    } finally {
      setLoading(false);
    }
  };

  const handleFileUpload = async (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (!file) return;
    try {
      setLoading(true);
      const url = await db.uploadFile('certificates', file);
      setFormData({ ...formData, file_url: url });
    } catch (err: any) {
      alert(err.message);
    } finally {
      setLoading(false);
    }
  };

  return (
    <form onSubmit={handleSubmit} className="animate-fadeIn space-y-6 bg-white dark:bg-slate-900 p-8 rounded-3xl border border-slate-200 dark:border-slate-800 max-w-lg mx-auto">
      <h3 className="text-xl font-bold text-slate-900 dark:text-white">Adicionar Certificado</h3>
      
      <div className="space-y-4">
        <div className="space-y-2">
          <label className="text-xs font-bold text-slate-500 uppercase ml-1">Nome do Curso/Certificado</label>
          <input required className={inputBaseClass} value={formData.name} onChange={e => setFormData({...formData, name: e.target.value})} />
        </div>
        <div className="space-y-2">
          <label className="text-xs font-bold text-slate-500 uppercase ml-1">Instituição</label>
          <input required className={inputBaseClass} value={formData.institution} onChange={e => setFormData({...formData, institution: e.target.value})} />
        </div>
        <div className="space-y-2">
          <label className="text-xs font-bold text-slate-500 uppercase ml-1">Ano de Conclusão</label>
          <input type="number" required className={inputBaseClass} value={formData.year} onChange={e => setFormData({...formData, year: parseInt(e.target.value)})} />
        </div>
        <div className="space-y-2">
          <label className="text-xs font-bold text-slate-500 uppercase ml-1">Arquivo PDF/Imagem</label>
          <div className="relative p-4 border-2 border-dashed border-slate-200 dark:border-slate-700 rounded-xl flex items-center justify-between">
            <span className="text-xs text-slate-500 truncate max-w-[200px]">{formData.file_url ? 'Arquivo enviado!' : 'Selecione o arquivo'}</span>
            <input type="file" onChange={handleFileUpload} className="absolute inset-0 opacity-0 cursor-pointer" />
            <Upload size={18} className="text-blue-600" />
          </div>
        </div>
      </div>

      <div className="flex gap-4 pt-4">
        <button type="button" onClick={onCancel} className="flex-1 py-3 text-slate-600 font-bold border border-slate-200 rounded-xl">Cancelar</button>
        <button type="submit" disabled={loading} className="flex-1 py-3 bg-blue-600 text-white font-bold rounded-xl hover:bg-blue-700 disabled:opacity-50">
          {loading ? 'Salvando...' : 'Adicionar'}
        </button>
      </div>
    </form>
  );
};

// --- EXPERIÊNCIAS ---

const ExperiencesManager = ({ exps, onDelete, onAdd }: any) => (
  <div className="animate-fadeIn">
     <div className="flex justify-between items-center mb-6">
      <h3 className="text-xl font-bold text-slate-900 dark:text-white">Experiência</h3>
      <button onClick={onAdd} className="flex items-center gap-2 px-4 py-2 bg-blue-600 text-white rounded-xl text-sm font-bold hover:bg-blue-700 transition-all">
        <Plus size={18} /> Adicionar
      </button>
    </div>
    <div className="grid gap-4">
      {exps.map((e: Experience) => (
        <div key={e.id} className="bg-white dark:bg-slate-900 p-5 rounded-3xl border border-slate-200 dark:border-slate-800 flex items-center justify-between group">
          <div className="flex items-center gap-4">
            <div className={`p-3 rounded-xl ${e.type === 'trabalho' ? 'bg-blue-50 text-blue-600' : 'bg-green-50 text-green-600'}`}>
              <Briefcase size={20} />
            </div>
            <div>
              <p className="font-bold text-slate-900 dark:text-white">{e.title}</p>
              <p className="text-xs text-slate-500">{e.company} • {e.start_date} - {e.end_date || 'Atual'}</p>
            </div>
          </div>
          <button onClick={() => onDelete(e.id)} className="p-2 text-slate-400 hover:text-red-600 transition-colors opacity-0 group-hover:opacity-100"><Trash2 size={18} /></button>
        </div>
      ))}
    </div>
  </div>
);

const ExperienceForm = ({ item, onCancel, onSave }: any) => {
  const [loading, setLoading] = useState(false);
  const [formData, setFormData] = useState<Partial<Experience>>(item || {
    title: '',
    company: '',
    description: '',
    start_date: '',
    end_date: '',
    type: 'trabalho'
  });

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setLoading(true);
    try {
      await db.createExperience(formData);
      await onSave();
      onCancel();
    } catch (err: any) {
      alert(err.message);
    } finally {
      setLoading(false);
    }
  };

  return (
    <form onSubmit={handleSubmit} className="animate-fadeIn space-y-6 bg-white dark:bg-slate-900 p-8 rounded-3xl border border-slate-200 dark:border-slate-800">
      <h3 className="text-xl font-bold text-slate-900 dark:text-white">Nova Experiência</h3>
      
      <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
        <div className="space-y-4">
          <div className="space-y-2">
            <label className="text-xs font-bold text-slate-500 uppercase ml-1">Cargo / Título</label>
            <input required className={inputBaseClass} value={formData.title} onChange={e => setFormData({...formData, title: e.target.value})} />
          </div>
          <div className="space-y-2">
            <label className="text-xs font-bold text-slate-500 uppercase ml-1">Empresa / Instituição</label>
            <input required className={inputBaseClass} value={formData.company} onChange={e => setFormData({...formData, company: e.target.value})} />
          </div>
          <div className="space-y-2">
            <label className="text-xs font-bold text-slate-500 uppercase ml-1">Tipo</label>
            <select className={inputBaseClass} value={formData.type} onChange={e => setFormData({...formData, type: e.target.value as any})}>
              <option value="trabalho">Trabalho</option>
              <option value="academico">Acadêmico</option>
            </select>
          </div>
        </div>

        <div className="space-y-4">
          <div className="grid grid-cols-2 gap-4">
            <div className="space-y-2">
              <label className="text-xs font-bold text-slate-500 uppercase ml-1">Início</label>
              <input type="month" required className={inputBaseClass} value={formData.start_date} onChange={e => setFormData({...formData, start_date: e.target.value})} />
            </div>
            <div className="space-y-2">
              <label className="text-xs font-bold text-slate-500 uppercase ml-1">Fim (Vazio se atual)</label>
              <input type="month" className={inputBaseClass} value={formData.end_date} onChange={e => setFormData({...formData, end_date: e.target.value})} />
            </div>
          </div>
          <div className="space-y-2">
            <label className="text-xs font-bold text-slate-500 uppercase ml-1">Descrição das Atividades</label>
            <textarea rows={4} className={`${inputBaseClass} resize-none`} value={formData.description} onChange={e => setFormData({...formData, description: e.target.value})} />
          </div>
        </div>
      </div>

      <div className="flex gap-4 pt-4">
        <button type="button" onClick={onCancel} className="flex-1 py-3 text-slate-600 font-bold border border-slate-200 rounded-xl">Cancelar</button>
        <button type="submit" disabled={loading} className="flex-1 py-3 bg-blue-600 text-white font-bold rounded-xl hover:bg-blue-700 disabled:opacity-50">
          {loading ? 'Salvando...' : 'Salvar Experiência'}
        </button>
      </div>
    </form>
  );
};

// --- MENSAGENS E PERFIL (MANTIDOS COM PEQUENOS AJUSTES) ---

const MessagesManager = ({ msgs, refresh, onDelete }: { msgs: Message[], refresh: () => Promise<void>, onDelete: (id: string) => void }) => {
  const handleToggleRead = async (id: string, currentRead: boolean) => {
    if (!currentRead) {
      await db.markMessageAsRead(id);
      await refresh();
    }
  };

  return (
    <div className="animate-fadeIn">
      <h3 className="text-xl font-bold text-slate-900 dark:text-white mb-6">Mensagens Recebidas</h3>
      <div className="space-y-4">
        {msgs.length > 0 ? msgs.map(m => (
          <div key={m.id} className={`p-6 rounded-3xl border transition-all ${m.read ? 'bg-white dark:bg-slate-900 border-slate-100 dark:border-slate-800' : 'bg-blue-50/30 dark:bg-blue-900/10 border-blue-100 dark:border-blue-900/30 ring-1 ring-blue-100 dark:ring-blue-900/20'}`}>
            <div className="flex justify-between items-start mb-4">
              <div className="flex items-center gap-3">
                <div className={`p-2 rounded-xl ${m.read ? 'bg-slate-100 text-slate-400' : 'bg-blue-100 text-blue-600'}`}>
                  <Mail size={18} />
                </div>
                <div>
                  <p className="font-bold text-slate-900 dark:text-white">{m.name}</p>
                  <p className="text-xs text-slate-500">{m.email}</p>
                </div>
              </div>
              <div className="flex gap-2">
                {!m.read && <button onClick={() => handleToggleRead(m.id, m.read)} className="p-2 text-blue-600 hover:bg-blue-100 rounded-lg transition-colors" title="Marcar como lida"><Check size={18} /></button>}
                <button onClick={() => onDelete(m.id)} className="p-2 text-slate-400 hover:text-red-600 rounded-lg transition-colors"><Trash2 size={18} /></button>
              </div>
            </div>
            <p className="text-sm font-bold text-slate-700 dark:text-slate-300 mb-2">{m.subject}</p>
            <p className="text-sm text-slate-600 dark:text-slate-400 whitespace-pre-wrap">{m.content}</p>
          </div>
        )) : (
          <div className="text-center py-20 bg-slate-50 dark:bg-slate-800/30 rounded-3xl border-2 border-dashed border-slate-200 dark:border-slate-700 text-slate-400">
            Nenhuma mensagem recebida ainda.
          </div>
        )}
      </div>
    </div>
  );
};

const ProfileManagement = ({ profile, userId, refresh }: { profile: Profile | null, userId: string, refresh: () => Promise<void> }) => {
  const [formData, setFormData] = useState<Partial<Profile>>({});
  const [loading, setLoading] = useState(false);

  useEffect(() => { if (profile) setFormData(profile); }, [profile]);

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setLoading(true);
    try {
      await db.updateProfile(userId, formData);
      await refresh();
      alert('Perfil atualizado com sucesso!');
    } catch (err: any) {
      alert(err.message);
    } finally {
      setLoading(false);
    }
  };

  const handleAvatarUpload = async (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (!file) return;
    try {
      setLoading(true);
      const url = await db.uploadFile('assets', file);
      setFormData({ ...formData, avatar_url: url });
    } catch (err: any) {
      alert(err.message);
    } finally {
      setLoading(false);
    }
  };

  return (
    <form onSubmit={handleSubmit} className="animate-fadeIn space-y-8 pb-12">
      <div className="flex justify-between items-center mb-6">
        <h3 className="text-xl font-bold text-slate-900 dark:text-white">Configurações do Perfil</h3>
        <button type="submit" disabled={loading} className="px-6 py-2 bg-blue-600 text-white rounded-xl font-bold hover:bg-blue-700 disabled:opacity-50 shadow-lg shadow-blue-100 dark:shadow-none">
          {loading ? 'Salvando...' : 'Salvar Alterações'}
        </button>
      </div>

      <div className="flex flex-col md:flex-row gap-8 items-start">
        <div className="relative group mx-auto md:mx-0">
          <div className="w-32 h-32 rounded-3xl overflow-hidden bg-slate-100 dark:bg-slate-800 border-4 border-white dark:border-slate-800 shadow-xl">
             {formData.avatar_url ? (
               <img src={formData.avatar_url} className="w-full h-full object-cover" alt="Avatar" />
             ) : (
               <div className="w-full h-full flex items-center justify-center text-slate-300"><UserCircle size={64}/></div>
             )}
          </div>
          <label className="absolute inset-0 flex items-center justify-center bg-black/40 opacity-0 group-hover:opacity-100 transition-opacity rounded-3xl cursor-pointer">
             <Camera className="text-white" size={24} />
             <input type="file" accept="image/*" onChange={handleAvatarUpload} className="hidden" />
          </label>
          <p className="text-[10px] text-center text-slate-400 mt-2">Clique na foto para trocar</p>
        </div>

        <div className="flex-grow grid grid-cols-1 md:grid-cols-2 gap-6 w-full">
           <div className="space-y-2">
              <LabelWithInfo label="Nome Completo" info="Como seu nome aparecerá no site" />
              <input className={inputBaseClass} value={formData.full_name || ''} onChange={e => setFormData({...formData, full_name: e.target.value})} />
           </div>
           <div className="space-y-2">
              <LabelWithInfo label="Email de Contato" info="Email visível para visitantes" />
              <input className={inputBaseClass} value={formData.email || ''} onChange={e => setFormData({...formData, email: e.target.value})} />
           </div>
           <div className="space-y-2">
              <LabelWithInfo label="Curso" info="Seu curso de graduação" />
              <input className={inputBaseClass} value={formData.course || ''} onChange={e => setFormData({...formData, course: e.target.value})} />
           </div>
           <div className="space-y-2">
              <LabelWithInfo label="Período" info="Semestre atual" />
              <input className={inputBaseClass} value={formData.semester || ''} onChange={e => setFormData({...formData, semester: e.target.value})} />
           </div>
        </div>
      </div>

      <div className="space-y-2">
        <LabelWithInfo label="Sobre Mim" info="Texto principal da seção 'Sobre'" />
        <textarea 
          className={`${inputBaseClass} min-h-[160px] resize-none`} 
          value={formData.about_text || ''} 
          onChange={e => setFormData({...formData, about_text: e.target.value})}
        />
      </div>

      <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
         <div className="space-y-2">
            <label className="text-sm font-bold text-slate-700 dark:text-slate-300 ml-1 flex items-center gap-2"><GithubIcon size={14}/> GitHub</label>
            <input className={inputBaseClass} value={formData.github || ''} onChange={e => setFormData({...formData, github: e.target.value})} placeholder="https://github.com/..." />
         </div>
         <div className="space-y-2">
            <label className="text-sm font-bold text-slate-700 dark:text-slate-300 ml-1 flex items-center gap-2"><Globe size={14}/> LinkedIn</label>
            <input className={inputBaseClass} value={formData.linkedin || ''} onChange={e => setFormData({...formData, linkedin: e.target.value})} placeholder="https://linkedin.com/in/..." />
         </div>
         <div className="space-y-2">
            <label className="text-sm font-bold text-slate-700 dark:text-slate-300 ml-1 flex items-center gap-2"><LinkIcon size={14}/> WhatsApp</label>
            <input className={inputBaseClass} value={formData.whatsapp || ''} onChange={e => setFormData({...formData, whatsapp: e.target.value})} placeholder="+55..." />
         </div>
      </div>
    </form>
  );
};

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

const LabelWithInfo = ({ label, info }: { label: string, info: string }) => (
  <div className="flex items-center gap-2 mb-1.5 ml-1">
    <label className="text-sm font-bold text-slate-700 dark:text-slate-300">{label}</label>
    <div className="group relative">
      <Info size={14} className="text-slate-400 cursor-help" />
      <div className="absolute bottom-full left-1/2 -translate-x-1/2 mb-2 w-48 p-2 bg-slate-900 text-white text-[10px] rounded shadow-xl opacity-0 group-hover:opacity-100 transition-opacity pointer-events-none z-50">
        {info}
      </div>
    </div>
  </div>
);

export default AdminDashboard;
