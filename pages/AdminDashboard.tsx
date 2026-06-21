
import React, { useState, useEffect } from 'react';
import { 
  LayoutDashboard, FileCode, Award, UserCircle, LogOut, 
  Plus, Edit2, Trash2, Check, X, Upload, Home as HomeIcon, 
  AlertCircle, Mail, Briefcase, MessageSquare, Eye, ExternalLink, Globe,
  Info, Github as GithubIcon, Link as LinkIcon, Image as ImageIcon,
  Cpu, Camera, Save, ArrowLeft, Menu, Images, Filter, Search,
  Calendar, ArrowUpRight, MessageCircle, Clock, Trash
} from 'lucide-react';
import { supabase } from '../lib/supabase';
import { db } from '../services/database';
import { Project, Certificate, Profile, AuthUser, Experience, Message } from '../types';
import ConfirmationModal from '../components/ConfirmationModal';
import { getOptimizedUrl } from '../lib/imageUtils';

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
      <div className="p-6 flex-grow overflow-y-auto z-10 relative">
        <div className="flex items-center gap-3 mb-8 p-3 bg-[var(--glass-bg)] rounded-2xl border border-[var(--window-border)] shadow-sm">
          <div className="w-10 h-10 rounded-xl overflow-hidden bg-[var(--glass-bg)] text-[var(--accent-from)] flex-shrink-0 shadow-[0_0_10px_var(--accent-from)]/20 border border-[var(--accent-from)]/30">
             {profile?.avatar_url ? (
               <img src={getOptimizedUrl(profile.avatar_url, { width: 100, quality: 70 })} className="w-full h-full object-cover" alt="Avatar" />
             ) : (
               <div className="w-full h-full flex items-center justify-center text-[var(--accent-from)]"><UserCircle size={24}/></div>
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
              className={`w-full flex items-center justify-between px-4 py-3 rounded-xl text-sm font-mono tracking-wide font-bold transition-all ${
                activeMenu === item.id 
                  ? 'bg-[var(--glass-bg)] border border-[var(--accent-from)] text-[var(--accent-from)] shadow-[0_0_15px_var(--accent-from)]/20' 
                  : 'text-slate-500 hover:text-[var(--accent-from)] hover:bg-[var(--glass-bg)] border border-transparent'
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
    <div className="flex min-h-screen transition-colors duration-300 relative">
      {/* Decorative HTML Tags */}
      <div className="absolute inset-0 pointer-events-none opacity-5 font-mono text-4xl font-bold select-none text-slate-800 dark:text-slate-300 z-0 overflow-hidden">
        <div className="absolute top-20 left-[20%]">&lt;admin_panel&gt;</div>
        <div className="absolute bottom-20 right-[10%]">&lt;/admin_panel&gt;</div>
      </div>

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
      <aside className="w-64 glass-card border-r border-[var(--window-border)] bg-[var(--glass-bg)]/80 hidden md:flex flex-col sticky top-0 h-screen z-10 backdrop-blur-md">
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
      <main className="flex-grow p-4 md:p-10 pt-20 md:pt-10 max-w-6xl overflow-x-hidden relative z-10">
        {loading ? (
          <div className="flex items-center justify-center h-64">
             <div className="animate-spin rounded-full h-8 w-8 border-b-2 border-[var(--accent-from)] shadow-[0_0_15px_var(--accent-from)]/50"></div>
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
                  <div className="flex justify-between items-center mb-6">
                    <h3 className="text-lg md:text-xl font-bold text-slate-900 dark:text-white">Mensagens Recentes</h3>
                    <button 
                      onClick={() => setActiveMenu('messages')}
                      className="text-xs font-bold text-blue-600 hover:underline"
                    >
                      Ver todas
                    </button>
                  </div>
                  <div className="space-y-4">
                    {msgs.length > 0 ? msgs.slice(0, 3).map(m => (
                      <div key={m.id} className={`p-4 rounded-2xl border transition-all ${m.read ? 'border-slate-100 dark:border-slate-800 bg-slate-50/50 dark:bg-slate-800/30' : 'border-blue-100 dark:border-blue-900/30 bg-blue-50/30 dark:bg-blue-900/10 shadow-sm'}`}>
                          <div className="flex justify-between items-start mb-1">
                            <span className={`font-black text-xs ${m.read ? 'text-slate-600 dark:text-slate-400' : 'text-slate-900 dark:text-white'}`}>{m.name}</span>
                            <span className="text-[10px] text-slate-400 font-bold">{new Date(m.created_at).toLocaleDateString()}</span>
                          </div>
                          <p className={`text-[11px] font-bold mb-1 ${m.read ? 'text-slate-500' : 'text-blue-600'}`}>{m.subject}</p>
                          <p className="text-[11px] text-slate-500 dark:text-slate-400 line-clamp-1">{m.content}</p>
                      </div>
                    )) : (
                      <div className="text-center py-6">
                        <p className="text-slate-400 text-sm font-bold">Nenhuma mensagem recebida.</p>
                      </div>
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

const inputBaseClass = "w-full p-3.5 bg-[var(--glass-bg)] border border-[var(--window-border)] rounded-2xl text-slate-800 dark:text-white placeholder-slate-400 focus:ring-2 focus:ring-[var(--accent-from)]/50 focus:border-[var(--accent-from)] outline-none transition-all text-sm font-mono shadow-sm";

// --- PROJETOS ---

// --- PROJETOS ---

const ProjectsManagement = ({ projects, onDelete, onEdit, onAdd }: any) => {
  const [searchQuery, setSearchQuery] = useState('');

  const filteredProjects = projects.filter((p: Project) => 
    p.title.toLowerCase().includes(searchQuery.toLowerCase()) ||
    p.technologies.some(t => t.toLowerCase().includes(searchQuery.toLowerCase()))
  );

  return (
    <div className="animate-fadeIn space-y-6">
      <div className="flex flex-col md:flex-row justify-between items-start md:items-center gap-4">
        <div>
          <h3 className="text-2xl font-black text-slate-900 dark:text-white">Meus Projetos</h3>
          <p className="text-xs text-slate-500 font-medium">Gerencie seu portfólio de projetos</p>
        </div>
        <button onClick={onAdd} className="w-full sm:w-auto flex items-center justify-center gap-2 px-6 py-3 bg-blue-600 text-white rounded-xl text-sm font-bold hover:bg-blue-700 transition-all shadow-lg shadow-blue-100 dark:shadow-none hover:scale-105 active:scale-95">
          <Plus size={18} /> Novo Projeto
        </button>
      </div>

      <div className="relative">
        <Search className="absolute left-4 top-1/2 -translate-y-1/2 text-slate-400" size={18} />
        <input 
          type="text"
          placeholder="Pesquisar por título ou tecnologia..."
          className="w-full pl-11 pr-4 py-3 bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 rounded-2xl text-sm outline-none focus:ring-2 focus:ring-blue-500/20 transition-all shadow-sm"
          value={searchQuery}
          onChange={(e) => setSearchQuery(e.target.value)}
        />
      </div>

      <div className="grid gap-4">
        {filteredProjects.length > 0 ? filteredProjects.map((p: Project) => (
          <div key={p.id} className="bg-white dark:bg-slate-900 p-4 rounded-3xl border border-slate-200 dark:border-slate-800 flex flex-col sm:flex-row items-center justify-between group hover:border-blue-200 dark:hover:border-blue-900/30 transition-all shadow-sm hover:shadow-md">
            <div className="flex items-center gap-4 w-full overflow-hidden">
              <div className="w-16 h-16 rounded-2xl bg-slate-100 dark:bg-slate-800 flex items-center justify-center text-slate-400 flex-shrink-0 overflow-hidden border border-slate-100 dark:border-slate-700">
                {p.image_url ? (
                  <img 
                    src={getOptimizedUrl(p.image_url, { width: 200, quality: 70 })} 
                    className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-500" 
                    alt="" 
                  />
                ) : <ImageIcon size={24} />}
              </div>
              <div className="overflow-hidden flex-grow">
                <div className="flex items-center gap-2 mb-1">
                  <p className="font-black text-slate-900 dark:text-white truncate text-base">{p.title}</p>
                  {p.featured && (
                    <span className="bg-blue-50 dark:bg-blue-900/30 text-blue-600 dark:text-blue-400 text-[8px] font-black px-2 py-0.5 rounded uppercase tracking-tighter">
                      Destaque
                    </span>
                  )}
                </div>
                <div className="flex flex-wrap gap-1.5 mb-1">
                  {p.technologies.slice(0, 4).map(tech => (
                    <span key={tech} className="text-[9px] font-bold text-slate-400 bg-slate-50 dark:bg-slate-800 px-1.5 py-0.5 rounded border border-slate-100 dark:border-slate-700">
                      {tech}
                    </span>
                  ))}
                  {p.technologies.length > 4 && <span className="text-[9px] text-slate-300">+{p.technologies.length - 4}</span>}
                </div>
                <p className="text-[10px] text-slate-400 flex items-center gap-1 font-bold">
                  <Eye size={10} />
                  {p.views_count || 0} visualizações
                </p>
              </div>
            </div>
            <div className="flex items-center gap-2 mt-4 sm:mt-0 w-full sm:w-auto pt-4 sm:pt-0 border-t sm:border-t-0 border-slate-100 dark:border-slate-800">
              <button 
                onClick={() => onEdit(p)} 
                className="flex-1 sm:flex-none flex items-center justify-center gap-2 px-4 py-2 text-slate-600 dark:text-slate-400 hover:bg-slate-100 dark:hover:bg-slate-800 rounded-xl text-xs font-bold transition-all border border-transparent hover:border-slate-200 dark:hover:border-slate-700"
              >
                <Edit2 size={14} /> Editar
              </button>
              <button 
                onClick={() => onDelete(p.id)} 
                className="p-2 text-slate-400 hover:text-red-600 hover:bg-red-50 dark:hover:bg-red-900/20 rounded-xl transition-all"
              >
                <Trash2 size={16} />
              </button>
            </div>
          </div>
        )) : (
          <div className="flex flex-col items-center justify-center py-16 bg-slate-50/50 dark:bg-slate-900/50 rounded-3xl border-2 border-dashed border-slate-200 dark:border-slate-800">
            <div className="w-16 h-16 bg-slate-100 dark:bg-slate-800 rounded-full flex items-center justify-center text-slate-300 dark:text-slate-600 mb-4">
              <FileCode size={32} />
            </div>
            <p className="text-slate-500 dark:text-slate-400 font-bold text-sm">Nenhum projeto encontrado</p>
          </div>
        )}
      </div>
    </div>
  );
};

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
  const [filter, setFilter] = useState<'all' | 'unread' | 'read'>('all');
  const [selectedMsg, setSelectedMsg] = useState<Message | null>(null);
  const [searchQuery, setSearchQuery] = useState('');

  const handleToggleRead = async (id: string, currentRead: boolean) => {
    if (!currentRead) {
      await db.markMessageAsRead(id);
      await refresh();
      // Atualiza a mensagem selecionada se estiver aberta
      if (selectedMsg && selectedMsg.id === id) {
        setSelectedMsg({ ...selectedMsg, read: true });
      }
    }
  };

  const filteredMsgs = msgs.filter(m => {
    const matchesFilter = filter === 'all' ? true : filter === 'unread' ? !m.read : m.read;
    const matchesSearch = searchQuery === '' ? true : 
      m.name.toLowerCase().includes(searchQuery.toLowerCase()) || 
      m.subject.toLowerCase().includes(searchQuery.toLowerCase()) ||
      m.content.toLowerCase().includes(searchQuery.toLowerCase());
    return matchesFilter && matchesSearch;
  });

  const formatDate = (dateString: string) => {
    const date = new Date(dateString);
    const now = new Date();
    const diffInMs = now.getTime() - date.getTime();
    const diffInDays = Math.floor(diffInMs / (1000 * 60 * 60 * 24));

    if (diffInDays === 0) {
      return date.toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' });
    } else if (diffInDays === 1) {
      return 'Ontem';
    } else if (diffInDays < 7) {
      return date.toLocaleDateString([], { weekday: 'short' });
    }
    return date.toLocaleDateString([], { day: '2-digit', month: '2-digit' });
  };

  const unreadCount = msgs.filter(m => !m.read).length;

  return (
    <div className="animate-fadeIn space-y-6">
      <div className="flex flex-col md:flex-row md:items-center justify-between gap-4">
        <div>
          <h3 className="text-2xl font-black text-slate-900 dark:text-white flex items-center gap-3">
            Inbox
            {unreadCount > 0 && (
              <span className="text-[10px] bg-blue-600 text-white px-2 py-0.5 rounded-full font-bold">
                {unreadCount} novas
              </span>
            )}
          </h3>
          <p className="text-xs text-slate-500 font-medium">Gerencie o contato dos seus visitantes</p>
        </div>

        <div className="flex bg-slate-100 dark:bg-slate-800/50 p-1 rounded-xl border border-slate-200 dark:border-slate-700 w-fit">
          <button 
            onClick={() => setFilter('all')}
            className={`px-4 py-1.5 rounded-lg text-xs font-bold transition-all ${filter === 'all' ? 'bg-white dark:bg-slate-700 text-blue-600 shadow-sm' : 'text-slate-500 hover:text-slate-700 dark:hover:text-slate-300'}`}
          >
            Todas
          </button>
          <button 
            onClick={() => setFilter('unread')}
            className={`px-4 py-1.5 rounded-lg text-xs font-bold transition-all ${filter === 'unread' ? 'bg-white dark:bg-slate-700 text-blue-600 shadow-sm' : 'text-slate-500 hover:text-slate-700 dark:hover:text-slate-300'}`}
          >
            Não Lidas
          </button>
          <button 
            onClick={() => setFilter('read')}
            className={`px-4 py-1.5 rounded-lg text-xs font-bold transition-all ${filter === 'read' ? 'bg-white dark:bg-slate-700 text-blue-600 shadow-sm' : 'text-slate-500 hover:text-slate-700 dark:hover:text-slate-300'}`}
          >
            Lidas
          </button>
        </div>
      </div>

      <div className="relative">
        <Search className="absolute left-4 top-1/2 -translate-y-1/2 text-slate-400" size={18} />
        <input 
          type="text"
          placeholder="Pesquisar por nome, assunto ou mensagem..."
          className="w-full pl-11 pr-4 py-3 bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 rounded-2xl text-sm outline-none focus:ring-2 focus:ring-blue-500/20 transition-all shadow-sm"
          value={searchQuery}
          onChange={(e) => setSearchQuery(e.target.value)}
        />
      </div>

      <div className="grid gap-3">
        {filteredMsgs.length > 0 ? filteredMsgs.map(m => (
          <div 
            key={m.id} 
            onClick={() => {
              setSelectedMsg(m);
              handleToggleRead(m.id, m.read);
            }}
            className={`group p-4 rounded-2xl border transition-all cursor-pointer relative overflow-hidden ${
              m.read 
                ? 'bg-white dark:bg-slate-900 border-slate-100 dark:border-slate-800 hover:border-slate-200 dark:hover:border-slate-700' 
                : 'bg-white dark:bg-slate-900 border-blue-200 dark:border-blue-900/30 ring-1 ring-blue-50 dark:ring-blue-900/10 shadow-md shadow-blue-500/5'
            }`}
          >
            {!m.read && <div className="absolute left-0 top-0 bottom-0 w-1 bg-blue-600" />}
            
            <div className="flex items-center gap-4">
              <div className={`w-10 h-10 rounded-xl flex items-center justify-center flex-shrink-0 ${m.read ? 'bg-slate-50 dark:bg-slate-800 text-slate-400' : 'bg-blue-50 dark:bg-blue-900/20 text-blue-600'}`}>
                <UserCircle size={20} />
              </div>
              
              <div className="flex-grow min-w-0">
                <div className="flex justify-between items-center mb-0.5">
                  <h4 className={`text-sm font-black truncate ${m.read ? 'text-slate-700 dark:text-slate-300' : 'text-slate-900 dark:text-white'}`}>
                    {m.name}
                  </h4>
                  <span className="text-[10px] font-bold text-slate-400 flex items-center gap-1">
                    <Clock size={10} />
                    {formatDate(m.created_at)}
                  </span>
                </div>
                <div className="flex items-center gap-2">
                  <p className={`text-xs font-bold truncate max-w-[200px] ${m.read ? 'text-slate-500' : 'text-blue-600'}`}>
                    {m.subject}
                  </p>
                  <span className="text-slate-300 dark:text-slate-700">•</span>
                  <p className="text-xs text-slate-400 dark:text-slate-500 truncate">
                    {m.content}
                  </p>
                </div>
              </div>

              <div className="flex items-center gap-1 opacity-0 group-hover:opacity-100 transition-opacity">
                <button 
                  onClick={(e) => {
                    e.stopPropagation();
                    onDelete(m.id);
                  }}
                  className="p-2 text-slate-400 hover:text-red-600 hover:bg-red-50 dark:hover:bg-red-900/20 rounded-lg transition-all"
                >
                  <Trash size={16} />
                </button>
              </div>
            </div>
          </div>
        )) : (
          <div className="flex flex-col items-center justify-center py-20 bg-slate-50/50 dark:bg-slate-900/50 rounded-3xl border-2 border-dashed border-slate-200 dark:border-slate-800">
            <div className="w-16 h-16 bg-slate-100 dark:bg-slate-800 rounded-full flex items-center justify-center text-slate-300 dark:text-slate-600 mb-4">
              <Mail size={32} />
            </div>
            <p className="text-slate-500 dark:text-slate-400 font-bold text-sm">Nenhuma mensagem encontrada</p>
            <p className="text-[10px] text-slate-400 mt-1 uppercase tracking-widest font-bold">Inbox vazia</p>
          </div>
        )}
      </div>

      {/* Modal de Visualização da Mensagem */}
      {selectedMsg && (
        <div className="fixed inset-0 z-50 flex items-center justify-center p-4 animate-fadeIn">
          <div className="absolute inset-0 bg-slate-900/60 backdrop-blur-sm" onClick={() => setSelectedMsg(null)}></div>
          <div className="relative w-full max-w-2xl bg-white dark:bg-slate-900 rounded-3xl shadow-2xl border border-slate-200 dark:border-slate-800 overflow-hidden animate-scaleIn">
            {/* Header do Modal */}
            <div className="px-6 py-4 border-b border-slate-100 dark:border-slate-800 flex items-center justify-between bg-slate-50/50 dark:bg-slate-800/50">
              <div className="flex items-center gap-3">
                <div className="p-2 bg-blue-600 rounded-xl text-white">
                  <Mail size={18} />
                </div>
                <div>
                  <h3 className="text-sm font-black text-slate-900 dark:text-white">Detalhes da Mensagem</h3>
                  <p className="text-[10px] text-slate-500 font-bold uppercase tracking-wider">Recebida em {new Date(selectedMsg.created_at).toLocaleDateString()}</p>
                </div>
              </div>
              <button onClick={() => setSelectedMsg(null)} className="p-2 text-slate-400 hover:text-slate-600 dark:hover:text-slate-200 transition-colors">
                <X size={20} />
              </button>
            </div>

            {/* Conteúdo do Modal */}
            <div className="p-8 max-h-[70vh] overflow-y-auto">
              <div className="flex flex-col md:flex-row md:items-center justify-between gap-4 mb-8">
                <div className="flex items-center gap-4">
                  <div className="w-12 h-12 rounded-2xl bg-slate-100 dark:bg-slate-800 flex items-center justify-center text-slate-400 text-xl font-bold">
                    {selectedMsg.name.charAt(0)}
                  </div>
                  <div>
                    <h4 className="font-black text-slate-900 dark:text-white">{selectedMsg.name}</h4>
                    <p className="text-xs text-blue-600 font-bold">{selectedMsg.email}</p>
                  </div>
                </div>
                <div className="flex gap-2">
                  <a 
                    href={`mailto:${selectedMsg.email}?subject=Re: ${selectedMsg.subject}`}
                    className="flex items-center gap-2 px-4 py-2 bg-blue-600 text-white rounded-xl text-xs font-bold hover:bg-blue-700 transition-all shadow-lg shadow-blue-100 dark:shadow-none"
                  >
                    <ArrowUpRight size={14} />
                    Responder
                  </a>
                  <button 
                    onClick={() => {
                      onDelete(selectedMsg.id);
                      setSelectedMsg(null);
                    }}
                    className="p-2 text-red-500 hover:bg-red-50 dark:hover:bg-red-900/20 rounded-xl transition-all"
                    title="Excluir"
                  >
                    <Trash size={18} />
                  </button>
                </div>
              </div>

              <div className="space-y-6">
                <div>
                  <label className="text-[10px] font-black text-slate-400 uppercase tracking-widest block mb-2">Assunto</label>
                  <p className="text-lg font-bold text-slate-900 dark:text-white leading-tight">
                    {selectedMsg.subject}
                  </p>
                </div>

                <div>
                  <label className="text-[10px] font-black text-slate-400 uppercase tracking-widest block mb-2">Mensagem</label>
                  <div className="p-6 bg-slate-50 dark:bg-slate-800/50 rounded-2xl border border-slate-100 dark:border-slate-800 text-sm text-slate-600 dark:text-slate-300 whitespace-pre-wrap leading-relaxed italic">
                    "{selectedMsg.content}"
                  </div>
                </div>
              </div>
            </div>

            {/* Footer do Modal */}
            <div className="px-8 py-6 bg-slate-50 dark:bg-slate-800/50 border-t border-slate-100 dark:border-slate-800 flex justify-end">
              <button 
                onClick={() => setSelectedMsg(null)}
                className="px-6 py-2.5 text-slate-600 dark:text-slate-400 font-bold text-xs hover:bg-white dark:hover:bg-slate-700 rounded-xl transition-all"
              >
                Fechar Visualização
              </button>
            </div>
          </div>
        </div>
      )}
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
               <img src={getOptimizedUrl(formData.avatar_url, { width: 300, quality: 80 })} className="w-full h-full object-cover" alt="Avatar" />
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
