
import React, { useState, useEffect } from 'react';
import { 
  LayoutDashboard, FileCode, Award, UserCircle, LogOut, 
  Plus, Edit2, Trash2, Check, X, Upload, Home as HomeIcon, 
  AlertCircle, Mail, Briefcase, MessageSquare, Eye, ExternalLink, Globe,
  Info, Github as GithubIcon, Link as LinkIcon, Image as ImageIcon,
  Cpu, Camera, Save, ArrowLeft, Menu, Images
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
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false);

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
    setIsMobileMenuOpen(false);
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

  const SidebarContent = () => (
    <>
      <div className="p-6 flex-grow overflow-y-auto">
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
                setIsMobileMenuOpen(false);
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
    </>
  );

  return (
    <div className="flex min-h-screen bg-slate-50 dark:bg-slate-950 transition-colors duration-300 relative">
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

      {/* Mobile Top Bar */}
      <div className="md:hidden fixed top-0 left-0 right-0 h-16 bg-white dark:bg-slate-900 border-b border-slate-200 dark:border-slate-800 flex items-center justify-between px-4 z-40">
        <div className="flex items-center gap-2">
           <div className="w-8 h-8 rounded-lg bg-blue-600 flex items-center justify-center text-white font-bold text-xs">A</div>
           <span className="font-bold text-sm text-slate-900 dark:text-white">Painel Admin</span>
        </div>
        <button 
          onClick={() => setIsMobileMenuOpen(!isMobileMenuOpen)}
          className="p-2 text-slate-600 dark:text-slate-300 hover:bg-slate-100 dark:hover:bg-slate-800 rounded-lg transition-all"
        >
          {isMobileMenuOpen ? <X size={24} /> : <Menu size={24} />}
        </button>
      </div>

      {/* Sidebar Desktop */}
      <aside className="w-64 bg-white dark:bg-slate-900 border-r border-slate-200 dark:border-slate-800 hidden md:flex flex-col sticky top-0 h-screen">
        <SidebarContent />
      </aside>

      {/* Sidebar Mobile Overlay */}
      {isMobileMenuOpen && (
        <div className="fixed inset-0 z-50 md:hidden animate-fadeIn">
           <div className="absolute inset-0 bg-slate-900/60 backdrop-blur-sm" onClick={() => setIsMobileMenuOpen(false)}></div>
           <aside className="absolute top-0 left-0 bottom-0 w-72 bg-white dark:bg-slate-900 flex flex-col animate-slideInRight shadow-2xl">
              <SidebarContent />
           </aside>
        </div>
      )}

      {/* Main Content */}
      <main className="flex-grow p-4 md:p-10 pt-20 md:pt-10 max-w-6xl overflow-x-hidden">
        {loading ? (
          <div className="flex items-center justify-center h-64">
             <div className="animate-spin rounded-full h-8 w-8 border-b-2 border-blue-600"></div>
          </div>
        ) : (
          <div className="max-w-4xl mx-auto w-full">
            {activeMenu === 'overview' && (
              <div className="animate-fadeIn">
                <h2 className="text-2xl md:text-3xl font-extrabold mb-8 text-slate-900 dark:text-white">Geral</h2>
                <div className="grid grid-cols-2 md:grid-cols-4 gap-4 md:gap-6 mb-8 md:mb-12">
                  <StatsCard label="Projetos" value={projects.length} icon={FileCode} color="blue" />
                  <StatsCard label="Certs" value={certs.length} icon={Award} color="indigo" />
                  <StatsCard label="Msgs" value={msgs.length} icon={MessageSquare} color="green" />
                  <StatsCard label="Views" value={projects.reduce((acc, p) => acc + (p.views_count || 0), 0)} icon={Eye} color="orange" />
                </div>

                <div className="bg-white dark:bg-slate-900 p-6 md:p-8 rounded-2xl md:rounded-3xl border border-slate-200 dark:border-slate-800 shadow-sm">
                  <h3 className="text-lg md:text-xl font-bold mb-6 text-slate-900 dark:text-white">Mensagens Recentes</h3>
                  <div className="space-y-4">
                    {msgs.length > 0 ? msgs.slice(0, 3).map(m => (
                      <div key={m.id} className={`p-4 rounded-2xl border ${m.read ? 'border-slate-100 dark:border-slate-800 opacity-60' : 'border-blue-100 dark:border-blue-900/30 bg-blue-50/30 dark:bg-blue-900/10'}`}>
                          <div className="flex justify-between items-start">
                            <span className="font-bold text-sm text-slate-900 dark:text-white truncate max-w-[150px]">{m.name}</span>
                            <span className="text-[10px] text-slate-400 whitespace-nowrap ml-2">{new Date(m.created_at).toLocaleDateString()}</span>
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

const inputBaseClass = "w-full p-3.5 bg-white dark:bg-slate-800 border border-slate-200 dark:border-slate-700 rounded-xl text-slate-900 dark:text-white placeholder-slate-400 focus:ring-2 focus:ring-blue-500 outline-none transition-all text-sm";

// --- PROJETOS ---

const ProjectsManagement = ({ projects, onDelete, onEdit, onAdd }: any) => (
  <div className="animate-fadeIn">
    <div className="flex flex-col sm:flex-row justify-between items-start sm:items-center gap-4 mb-6">
      <h3 className="text-xl font-bold text-slate-900 dark:text-white">Meus Projetos</h3>
      <button onClick={onAdd} className="w-full sm:w-auto flex items-center justify-center gap-2 px-4 py-3 bg-blue-600 text-white rounded-xl text-sm font-bold hover:bg-blue-700 transition-all shadow-lg shadow-blue-100 dark:shadow-none">
        <Plus size={18} /> Novo Projeto
      </button>
    </div>
    <div className="grid gap-3">
      {projects.map((p: Project) => (
        <div key={p.id} className="bg-white dark:bg-slate-900 p-4 rounded-2xl border border-slate-200 dark:border-slate-800 flex items-center justify-between group">
          <div className="flex items-center gap-3 md:gap-4 overflow-hidden">
            <div className="w-10 h-10 md:w-12 md:h-12 rounded-lg md:rounded-xl bg-slate-100 dark:bg-slate-800 flex items-center justify-center text-slate-400 flex-shrink-0 overflow-hidden">
              {p.image_url ? <img src={p.image_url} className="w-full h-full object-cover" alt="" /> : <ImageIcon size={18} />}
            </div>
            <div className="overflow-hidden">
              <p className="font-bold text-slate-900 dark:text-white truncate text-sm md:text-base">{p.title}</p>
              <p className="text-[10px] md:text-xs text-slate-500 flex items-center gap-1">
                {p.featured && <span className="text-blue-600 font-bold mr-1">• Destaque</span>}
                {p.views_count || 0} views
              </p>
            </div>
          </div>
          <div className="flex items-center gap-1 md:opacity-0 group-hover:opacity-100 transition-opacity ml-2">
            <button onClick={() => onEdit(p)} className="p-2 text-slate-400 hover:text-blue-600 transition-colors"><Edit2 size={16} /></button>
            <button onClick={() => onDelete(p.id)} className="p-2 text-slate-400 hover:text-red-600 transition-colors"><Trash2 size={16} /></button>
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
    image_url: '',
    screenshots: []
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

  const handleFileUpload = async (e: React.ChangeEvent<HTMLInputElement>, isGallery = false) => {
    const files = e.target.files;
    if (!files || files.length === 0) return;
    
    try {
      setLoading(true);
      if (isGallery) {
        // Fix: Explicitly cast file to any/File to avoid "unknown" type error during mapping FileList elements
        const uploadPromises = Array.from(files).map((file: any) => db.uploadFile('projects', file as File));
        const urls = await Promise.all(uploadPromises);
        setFormData({ 
          ...formData, 
          screenshots: [...(formData.screenshots || []), ...urls] 
        });
      } else {
        // Fix: Explicitly cast files[0] to File to satisfy the db.uploadFile signature
        const url = await db.uploadFile('projects', files[0] as File);
        setFormData({ ...formData, image_url: url });
      }
    } catch (err: any) {
      alert(err.message);
    } finally {
      setLoading(false);
    }
  };

  const removeScreenshot = (index: number) => {
    const updated = [...(formData.screenshots || [])];
    updated.splice(index, 1);
    setFormData({ ...formData, screenshots: updated });
  };

  return (
    <form onSubmit={handleSubmit} className="animate-fadeIn space-y-6 bg-white dark:bg-slate-900 p-6 md:p-8 rounded-2xl md:rounded-3xl border border-slate-200 dark:border-slate-800">
      <div className="flex items-center justify-between mb-2">
        <h3 className="text-lg md:text-xl font-bold text-slate-900 dark:text-white">{item ? 'Editar Projeto' : 'Novo Projeto'}</h3>
        <button type="button" onClick={onCancel} className="text-slate-400 hover:text-slate-600"><X size={20} /></button>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
        <div className="space-y-4">
           <div className="space-y-2">
              <label className="text-xs font-bold text-slate-500 uppercase ml-1">Título do Projeto</label>
              <input required className={inputBaseClass} value={formData.title} onChange={e => setFormData({...formData, title: e.target.value})} />
           </div>
           <div className="space-y-2">
              <label className="text-xs font-bold text-slate-500 uppercase ml-1">Tecnologias (vírgula)</label>
              <input className={inputBaseClass} value={techInput} onChange={e => setTechInput(e.target.value)} placeholder="React, Tailwind, Supabase..." />
           </div>
           <div className="space-y-2">
              <label className="text-xs font-bold text-slate-500 uppercase ml-1">Descrição Detalhada</label>
              <textarea rows={6} required className={`${inputBaseClass} resize-none`} value={formData.description} onChange={e => setFormData({...formData, description: e.target.value})} />
           </div>
        </div>

        <div className="space-y-4">
           <div className="space-y-2">
              <label className="text-xs font-bold text-slate-500 uppercase ml-1">Banner Principal (Thumbnail)</label>
              <div className="relative group cursor-pointer border-2 border-dashed border-slate-200 dark:border-slate-700 rounded-2xl h-36 flex flex-col items-center justify-center overflow-hidden hover:border-blue-500 transition-all bg-slate-50 dark:bg-slate-800/50">
                {formData.image_url ? (
                  <img src={formData.image_url} className="w-full h-full object-cover" alt="" />
                ) : (
                  <>
                    <Camera size={24} className="text-slate-400 mb-2" />
                    <span className="text-xs text-slate-400">Banner principal</span>
                  </>
                )}
                <input type="file" accept="image/*" onChange={(e) => handleFileUpload(e, false)} className="absolute inset-0 opacity-0 cursor-pointer" />
              </div>
           </div>

           {/* Screenshots Management */}
           <div className="space-y-2">
              <label className="text-xs font-bold text-slate-500 uppercase ml-1">Capturas de Tela (Galeria)</label>
              <div className="grid grid-cols-4 gap-2 mb-2">
                {formData.screenshots?.map((url, idx) => (
                  <div key={idx} className="relative aspect-square rounded-lg overflow-hidden border border-slate-200 dark:border-slate-700">
                    <img src={url} className="w-full h-full object-cover" alt="" />
                    <button 
                      type="button" 
                      onClick={() => removeScreenshot(idx)}
                      className="absolute top-1 right-1 p-1 bg-red-600 text-white rounded-md opacity-0 group-hover:opacity-100 transition-opacity"
                    >
                      <X size={10} />
                    </button>
                    <div className="absolute inset-0 bg-black/40 flex items-center justify-center opacity-0 hover:opacity-100 transition-opacity">
                       <button type="button" onClick={() => removeScreenshot(idx)} className="text-white"><Trash2 size={14}/></button>
                    </div>
                  </div>
                ))}
                <div className="relative aspect-square border-2 border-dashed border-slate-200 dark:border-slate-700 rounded-lg flex items-center justify-center text-slate-400 hover:border-blue-500 hover:text-blue-500 transition-all cursor-pointer bg-slate-50 dark:bg-slate-800/50">
                   <Plus size={20} />
                   <input type="file" multiple accept="image/*" onChange={(e) => handleFileUpload(e, true)} className="absolute inset-0 opacity-0 cursor-pointer" />
                </div>
              </div>
              <p className="text-[10px] text-slate-400 ml-1 italic">Para projetos privados, adicione telas de dashboard, login, etc.</p>
           </div>

           <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
              <div className="space-y-2">
                <label className="text-xs font-bold text-slate-500 uppercase ml-1">GitHub URL</label>
                <input className={inputBaseClass} value={formData.github_url || ''} onChange={e => setFormData({...formData, github_url: e.target.value})} placeholder="https://github.com/..." />
              </div>
              <div className="space-y-2">
                <label className="text-xs font-bold text-slate-500 uppercase ml-1">Live Demo URL</label>
                <input className={inputBaseClass} value={formData.live_url || ''} onChange={e => setFormData({...formData, live_url: e.target.value})} placeholder="Opcional se for privado" />
              </div>
           </div>
           <label className="flex items-center gap-3 p-4 bg-slate-50 dark:bg-slate-800/50 rounded-xl cursor-pointer border border-slate-100 dark:border-slate-700">
              <input type="checkbox" className="w-5 h-5 rounded border-slate-300 text-blue-600 focus:ring-blue-500" checked={formData.featured} onChange={e => setFormData({...formData, featured: e.target.checked})} />
              <span className="text-xs font-bold text-slate-700 dark:text-slate-300">Marcar como Destaque</span>
           </label>
        </div>
      </div>

      <div className="flex flex-col sm:flex-row gap-3 pt-4">
        <button type="button" onClick={onCancel} className="w-full sm:flex-1 py-3.5 text-slate-600 dark:text-slate-400 font-bold border border-slate-200 dark:border-slate-700 rounded-xl hover:bg-slate-50 dark:hover:bg-slate-800 transition-all text-sm">Cancelar</button>
        <button type="submit" disabled={loading} className="w-full sm:flex-1 py-3.5 bg-blue-600 text-white font-bold rounded-xl hover:bg-blue-700 disabled:opacity-50 flex items-center justify-center gap-2 text-sm shadow-lg shadow-blue-100 dark:shadow-none">
          {loading ? <div className="w-5 h-5 border-2 border-white border-t-transparent rounded-full animate-spin"></div> : <><Save size={18}/> Salvar Projeto</>}
        </button>
      </div>
    </form>
  );
};

// --- CERTIFICADOS ---

const CertificatesManagement = ({ certs, onDelete, onAdd }: any) => (
  <div className="animate-fadeIn">
    <div className="flex flex-col sm:flex-row justify-between items-start sm:items-center gap-4 mb-6">
      <h3 className="text-xl font-bold text-slate-900 dark:text-white">Certificações</h3>
      <button onClick={onAdd} className="w-full sm:w-auto flex items-center justify-center gap-2 px-4 py-3 bg-blue-600 text-white rounded-xl text-sm font-bold hover:bg-blue-700 transition-all">
        <Plus size={18} /> Adicionar
      </button>
    </div>
    <div className="grid gap-3">
      {certs.map((c: Certificate) => (
        <div key={c.id} className="bg-white dark:bg-slate-900 p-4 rounded-2xl border border-slate-200 dark:border-slate-800 flex items-center justify-between group">
          <div className="flex items-center gap-3 overflow-hidden">
            <div className="p-2.5 bg-indigo-50 dark:bg-indigo-900/20 text-indigo-600 rounded-lg flex-shrink-0">
              <Award size={18} />
            </div>
            <div className="overflow-hidden">
              <p className="font-bold text-slate-900 dark:text-white truncate text-sm">{c.name}</p>
              <p className="text-[10px] text-slate-500 truncate">{c.institution} • {c.year}</p>
            </div>
          </div>
          <button onClick={() => onDelete(c.id)} className="p-2 text-slate-400 hover:text-red-600 transition-colors ml-2"><Trash2 size={16} /></button>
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
    <form onSubmit={handleSubmit} className="animate-fadeIn space-y-6 bg-white dark:bg-slate-900 p-6 md:p-8 rounded-2xl md:rounded-3xl border border-slate-200 dark:border-slate-800 max-w-lg mx-auto">
      <h3 className="text-lg md:text-xl font-bold text-slate-900 dark:text-white">Adicionar Certificado</h3>
      
      <div className="space-y-4">
        <div className="space-y-2">
          <label className="text-xs font-bold text-slate-500 uppercase ml-1">Nome do Certificado</label>
          <input required className={inputBaseClass} value={formData.name} onChange={e => setFormData({...formData, name: e.target.value})} />
        </div>
        <div className="space-y-2">
          <label className="text-xs font-bold text-slate-500 uppercase ml-1">Instituição</label>
          <input required className={inputBaseClass} value={formData.institution} onChange={e => setFormData({...formData, institution: e.target.value})} />
        </div>
        <div className="space-y-2">
          <label className="text-xs font-bold text-slate-500 uppercase ml-1">Ano</label>
          <input type="number" required className={inputBaseClass} value={formData.year} onChange={e => setFormData({...formData, year: parseInt(e.target.value)})} />
        </div>
        <div className="space-y-2">
          <label className="text-xs font-bold text-slate-500 uppercase ml-1">Arquivo</label>
          <div className="relative p-4 border-2 border-dashed border-slate-200 dark:border-slate-700 rounded-xl flex items-center justify-between bg-slate-50 dark:bg-slate-800/50">
            <span className="text-[10px] text-slate-500 truncate max-w-[150px]">{formData.file_url ? 'Arquivo OK!' : 'PDF ou Imagem'}</span>
            <input type="file" onChange={handleFileUpload} className="absolute inset-0 opacity-0 cursor-pointer" />
            <Upload size={16} className="text-blue-600" />
          </div>
        </div>
      </div>

      <div className="flex gap-3 pt-4">
        <button type="button" onClick={onCancel} className="flex-1 py-3 text-slate-600 dark:text-slate-400 font-bold border border-slate-200 dark:border-slate-700 rounded-xl text-sm">Cancelar</button>
        <button type="submit" disabled={loading} className="flex-1 py-3 bg-blue-600 text-white font-bold rounded-xl hover:bg-blue-700 disabled:opacity-50 text-sm">
          {loading ? '...' : 'Adicionar'}
        </button>
      </div>
    </form>
  );
};

// --- EXPERIÊNCIAS ---

const ExperiencesManager = ({ exps, onDelete, onAdd }: any) => (
  <div className="animate-fadeIn">
     <div className="flex flex-col sm:flex-row justify-between items-start sm:items-center gap-4 mb-6">
      <h3 className="text-xl font-bold text-slate-900 dark:text-white">Experiência</h3>
      <button onClick={onAdd} className="w-full sm:w-auto flex items-center justify-center gap-2 px-4 py-3 bg-blue-600 text-white rounded-xl text-sm font-bold hover:bg-blue-700 transition-all">
        <Plus size={18} /> Adicionar
      </button>
    </div>
    <div className="grid gap-3">
      {exps.map((e: Experience) => (
        <div key={e.id} className="bg-white dark:bg-slate-900 p-4 rounded-2xl border border-slate-200 dark:border-slate-800 flex items-center justify-between group">
          <div className="flex items-center gap-3 overflow-hidden">
            <div className={`p-2.5 rounded-lg flex-shrink-0 ${e.type === 'trabalho' ? 'bg-blue-50 text-blue-600 dark:bg-blue-900/20' : 'bg-green-50 text-green-600 dark:bg-green-900/20'}`}>
              <Briefcase size={18} />
            </div>
            <div className="overflow-hidden">
              <p className="font-bold text-slate-900 dark:text-white truncate text-sm">{e.title}</p>
              <p className="text-[10px] text-slate-500 truncate">{e.company} • {e.start_date}</p>
            </div>
          </div>
          <button onClick={() => onDelete(e.id)} className="p-2 text-slate-400 hover:text-red-600 transition-colors ml-2"><Trash2 size={16} /></button>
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
    <form onSubmit={handleSubmit} className="animate-fadeIn space-y-6 bg-white dark:bg-slate-900 p-6 md:p-8 rounded-2xl md:rounded-3xl border border-slate-200 dark:border-slate-700">
      <h3 className="text-lg md:text-xl font-bold text-slate-900 dark:text-white">Nova Experiência</h3>
      
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
        <div className="space-y-4">
          <div className="space-y-2">
            <label className="text-xs font-bold text-slate-500 uppercase ml-1">Cargo / Título</label>
            <input required className={inputBaseClass} value={formData.title} onChange={e => setFormData({...formData, title: e.target.value})} />
          </div>
          <div className="space-y-2">
            <label className="text-xs font-bold text-slate-500 uppercase ml-1">Empresa</label>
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
              <label className="text-xs font-bold text-slate-500 uppercase ml-1">Fim</label>
              <input type="month" className={inputBaseClass} value={formData.end_date} onChange={e => setFormData({...formData, end_date: e.target.value})} />
            </div>
          </div>
          <div className="space-y-2">
            <label className="text-xs font-bold text-slate-500 uppercase ml-1">Descrição</label>
            <textarea rows={4} className={`${inputBaseClass} resize-none`} value={formData.description} onChange={e => setFormData({...formData, description: e.target.value})} />
          </div>
        </div>
      </div>

      <div className="flex flex-col sm:flex-row gap-3 pt-4">
        <button type="button" onClick={onCancel} className="flex-1 py-3.5 text-slate-600 dark:text-slate-400 font-bold border border-slate-200 dark:border-slate-700 rounded-xl text-sm">Cancelar</button>
        <button type="submit" disabled={loading} className="flex-1 py-3.5 bg-blue-600 text-white font-bold rounded-xl hover:bg-blue-700 disabled:opacity-50 text-sm">
          {loading ? '...' : 'Salvar Experiência'}
        </button>
      </div>
    </form>
  );
};

// --- MENSAGENS ---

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
          <div key={m.id} className={`p-4 md:p-6 rounded-2xl md:rounded-3xl border transition-all ${m.read ? 'bg-white dark:bg-slate-900 border-slate-100 dark:border-slate-800' : 'bg-blue-50/30 dark:bg-blue-900/10 border-blue-100 dark:border-blue-900/30 ring-1 ring-blue-100 dark:ring-blue-900/20 shadow-sm'}`}>
            <div className="flex justify-between items-start mb-4 overflow-hidden">
              <div className="flex items-center gap-3 overflow-hidden">
                <div className={`p-2 rounded-lg flex-shrink-0 ${m.read ? 'bg-slate-100 text-slate-400' : 'bg-blue-100 text-blue-600'}`}>
                  <Mail size={16} />
                </div>
                <div className="overflow-hidden">
                  <p className="font-bold text-slate-900 dark:text-white truncate text-sm">{m.name}</p>
                  <p className="text-[10px] text-slate-500 truncate">{m.email}</p>
                </div>
              </div>
              <div className="flex gap-1 ml-2">
                {!m.read && <button onClick={() => handleToggleRead(m.id, m.read)} className="p-1.5 text-blue-600 hover:bg-blue-100 rounded-lg transition-colors" title="Lida"><Check size={16} /></button>}
                <button onClick={() => onDelete(m.id)} className="p-1.5 text-slate-400 hover:text-red-600 rounded-lg transition-colors"><Trash2 size={16} /></button>
              </div>
            </div>
            <p className="text-xs font-bold text-slate-700 dark:text-slate-300 mb-2 truncate">{m.subject}</p>
            <p className="text-xs text-slate-600 dark:text-slate-400 whitespace-pre-wrap leading-relaxed">{m.content}</p>
          </div>
        )) : (
          <div className="text-center py-16 bg-slate-50 dark:bg-slate-800/30 rounded-2xl border-2 border-dashed border-slate-200 dark:border-slate-700 text-slate-400 text-sm">
            Nenhuma mensagem recebida ainda.
          </div>
        )}
      </div>
    </div>
  );
};

// --- PERFIL ---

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
      const url = await db.uploadFile('avatars', file);
      setFormData({ ...formData, avatar_url: url });
    } catch (err: any) {
      alert(err.message);
    } finally {
      setLoading(false);
    }
  };

  return (
    <form onSubmit={handleSubmit} className="animate-fadeIn space-y-6 md:space-y-8 pb-12">
      <div className="flex flex-col sm:flex-row justify-between items-start sm:items-center gap-4 mb-6">
        <h3 className="text-xl font-bold text-slate-900 dark:text-white">Configurações do Perfil</h3>
        <button type="submit" disabled={loading} className="w-full sm:w-auto px-6 py-3 bg-blue-600 text-white rounded-xl font-bold hover:bg-blue-700 disabled:opacity-50 shadow-lg shadow-blue-100 dark:shadow-none text-sm transition-all">
          {loading ? 'Salvando...' : 'Salvar Alterações'}
        </button>
      </div>

      <div className="flex flex-col md:flex-row gap-6 md:gap-8 items-center md:items-start bg-white dark:bg-slate-900 p-6 rounded-2xl md:rounded-3xl border border-slate-200 dark:border-slate-800 shadow-sm">
        <div className="relative group">
          <div className="w-28 h-28 md:w-32 md:h-32 rounded-2xl md:rounded-3xl overflow-hidden bg-slate-100 dark:bg-slate-800 border-4 border-white dark:border-slate-800 shadow-lg">
             {formData.avatar_url ? (
               <img src={formData.avatar_url} className="w-full h-full object-cover" alt="Avatar" />
             ) : (
               <div className="w-full h-full flex items-center justify-center text-slate-300"><UserCircle size={48}/></div>
             )}
          </div>
          <label className="absolute inset-0 flex items-center justify-center bg-black/40 opacity-0 group-hover:opacity-100 transition-opacity rounded-2xl md:rounded-3xl cursor-pointer">
             <Camera className="text-white" size={20} />
             <input type="file" accept="image/*" onChange={handleAvatarUpload} className="hidden" />
          </label>
        </div>

        <div className="flex-grow grid grid-cols-1 sm:grid-cols-2 gap-4 w-full">
           <div className="space-y-1.5">
              <label className="text-[10px] font-black text-slate-400 uppercase ml-1">Nome Completo</label>
              <input className={inputBaseClass} value={formData.full_name || ''} onChange={e => setFormData({...formData, full_name: e.target.value})} />
           </div>
           <div className="space-y-1.5">
              <label className="text-[10px] font-black text-slate-400 uppercase ml-1">Email Público</label>
              <input className={inputBaseClass} value={formData.email || ''} onChange={e => setFormData({...formData, email: e.target.value})} />
           </div>
           <div className="space-y-1.5">
              <label className="text-[10px] font-black text-slate-400 uppercase ml-1">Curso</label>
              <input className={inputBaseClass} value={formData.course || ''} onChange={e => setFormData({...formData, course: e.target.value})} />
           </div>
           <div className="space-y-1.5">
              <label className="text-[10px] font-black text-slate-400 uppercase ml-1">Semestre</label>
              <input className={inputBaseClass} value={formData.semester || ''} onChange={e => setFormData({...formData, semester: e.target.value})} />
           </div>
        </div>
      </div>

      <div className="space-y-2 bg-white dark:bg-slate-900 p-6 rounded-2xl border border-slate-200 dark:border-slate-800 shadow-sm">
        <label className="text-[10px] font-black text-slate-400 uppercase ml-1">Sobre Mim</label>
        <textarea 
          className={`${inputBaseClass} min-h-[120px] resize-none leading-relaxed`} 
          value={formData.about_text || ''} 
          onChange={e => setFormData({...formData, about_text: e.target.value})}
        />
      </div>

      <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
         <div className="space-y-1.5 bg-white dark:bg-slate-900 p-4 rounded-2xl border border-slate-200 dark:border-slate-800 shadow-sm">
            <label className="text-[10px] font-black text-slate-400 uppercase flex items-center gap-2"><GithubIcon size={12}/> GitHub</label>
            <input className={inputBaseClass} value={formData.github || ''} onChange={e => setFormData({...formData, github: e.target.value})} placeholder="URL" />
         </div>
         <div className="space-y-1.5 bg-white dark:bg-slate-900 p-4 rounded-2xl border border-slate-200 dark:border-slate-800 shadow-sm">
            <label className="text-[10px] font-black text-slate-400 uppercase flex items-center gap-2"><Globe size={12}/> LinkedIn</label>
            <input className={inputBaseClass} value={formData.linkedin || ''} onChange={e => setFormData({...formData, linkedin: e.target.value})} placeholder="URL" />
         </div>
         <div className="space-y-1.5 bg-white dark:bg-slate-900 p-4 rounded-2xl border border-slate-200 dark:border-slate-800 shadow-sm">
            <label className="text-[10px] font-black text-slate-400 uppercase flex items-center gap-2"><LinkIcon size={12}/> WhatsApp</label>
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
    <div className={`p-4 md:p-6 rounded-2xl md:rounded-3xl border shadow-sm ${colors[color]} transition-colors flex flex-col items-center text-center sm:items-start sm:text-left`}>
      <Icon size={20} className="mb-2 md:mb-4" />
      <p className="text-xl md:text-3xl font-black truncate w-full">{value}</p>
      <p className="text-[10px] font-bold uppercase tracking-widest opacity-70 truncate w-full">{label}</p>
    </div>
  );
};

export default AdminDashboard;
