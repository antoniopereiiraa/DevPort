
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
        <div className="mb-8 flex items-center gap-3 rounded-xl border border-slate-200 bg-slate-50 p-3 shadow-sm dark:border-slate-800 dark:bg-slate-900/70">
        <div className="flex h-10 w-10 flex-shrink-0 items-center justify-center overflow-hidden rounded-lg border border-violet-200 bg-violet-100 text-violet-600 dark:border-violet-500/30 dark:bg-violet-500/10 dark:text-violet-300">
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
              className={`flex w-full items-center justify-between rounded-lg border px-3.5 py-2.5 text-sm font-medium transition-all ${
                activeMenu === item.id 
                  ? 'border-violet-200 bg-violet-50 text-violet-700 dark:border-violet-500/20 dark:bg-violet-500/10 dark:text-violet-300'
                  : 'border-transparent text-slate-600 hover:bg-slate-100 hover:text-violet-700 dark:text-slate-400 dark:hover:bg-slate-800 dark:hover:text-violet-300'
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
      <div className="space-y-2 border-t border-slate-200 p-5 dark:border-slate-800">
        <button onClick={() => window.location.hash = '#/home'} className="flex w-full items-center gap-3 rounded-lg px-3.5 py-2.5 text-sm font-medium text-slate-600 transition-all hover:bg-slate-100 dark:text-slate-400 dark:hover:bg-slate-800">
          <HomeIcon size={18} /> Ver Site
        </button>
        <button onClick={() => setLogoutModalOpen(true)} className="flex w-full items-center gap-3 rounded-lg px-3.5 py-2.5 text-sm font-medium text-red-600 transition-all hover:bg-red-50 dark:text-red-400 dark:hover:bg-red-900/20">
          <LogOut size={18} /> Sair
        </button>
      </div>
    </>
  );

  return (
    <div className="relative flex min-h-screen bg-slate-50 text-slate-900 transition-colors duration-300 dark:bg-[#050816] dark:text-slate-100">
      <ConfirmationModal
        isOpen={deleteModal.isOpen}
        title="Confirmar Exclusão"
        message={`Tem certeza que deseja excluir este item?`}
        onConfirm={confirmDeletion}
        onCancel={() => setDeleteModal({ ...deleteModal, isOpen: false })}
      />

      <ConfirmationModal
        isOpen={logoutModalOpen}
        title="Sair do painel"
        message="Tem certeza de que deseja encerrar sua sessão?"
        confirmText="Sair"
        onConfirm={handleLogout}
        onCancel={() => setLogoutModalOpen(false)}
        isDanger={true}
      />

      {/* Mobile Top Bar */}
      <div className="fixed left-0 right-0 top-0 z-40 flex h-16 items-center justify-between border-b border-slate-200 bg-white px-4 dark:border-slate-800 dark:bg-[#080d1a] md:hidden">
        <div className="flex items-center gap-2">
           <div className="flex h-8 w-8 items-center justify-center rounded-lg bg-violet-600 text-xs font-bold text-white">A</div>
           <span className="text-sm font-semibold text-slate-900 dark:text-white">Painel administrativo</span>
        </div>
        <button 
          onClick={() => setIsMobileMenuOpen(!isMobileMenuOpen)}
          className="p-2 text-slate-600 dark:text-slate-300 hover:bg-slate-100 dark:hover:bg-slate-800 rounded-lg transition-all"
        >
          {isMobileMenuOpen ? <X size={24} /> : <Menu size={24} />}
        </button>
      </div>

      {/* Sidebar Desktop */}
      <aside className="sticky top-0 z-10 hidden h-screen w-64 flex-col border-r border-slate-200 bg-white dark:border-slate-800 dark:bg-[#080d1a] md:flex">
        <SidebarContent />
      </aside>

      {/* Sidebar Mobile Overlay */}
      {isMobileMenuOpen && (
        <div className="fixed inset-0 z-50 md:hidden animate-fadeIn">
           <div className="absolute inset-0 bg-slate-900/60 backdrop-blur-sm" onClick={() => setIsMobileMenuOpen(false)}></div>
           <aside className="absolute bottom-0 left-0 top-0 flex w-72 animate-slideInRight flex-col bg-white shadow-2xl dark:bg-[#080d1a]">
              <SidebarContent />
           </aside>
        </div>
      )}

      {/* Main Content */}
      <main className="relative z-10 max-w-none flex-grow overflow-x-hidden px-4 pb-8 pt-20 sm:px-6 md:p-8 lg:p-10">
        {loading ? (
          <div className="flex items-center justify-center h-64">
             <div className="animate-spin rounded-full h-8 w-8 border-b-2 border-[var(--accent-from)] shadow-[0_0_15px_var(--accent-from)]/50"></div>
          </div>
        ) : (
          <div className="mx-auto w-full max-w-6xl">
            {activeMenu === 'overview' && (
              <div className="animate-fadeIn">
                <div className="mb-8">
                  <p className="mb-2 text-xs font-medium uppercase tracking-[0.18em] text-violet-700 dark:text-violet-300">Painel</p>
                  <h2 className="text-2xl font-bold text-slate-900 dark:text-white md:text-3xl">Visão geral</h2>
                </div>
                <div className="grid grid-cols-2 md:grid-cols-4 gap-4 md:gap-6 mb-8 md:mb-12">
                  <StatsCard label="Projetos" value={projects.length} icon={FileCode} color="blue" />
                  <StatsCard label="Certs" value={certs.length} icon={Award} color="indigo" />
                  <StatsCard label="Msgs" value={msgs.length} icon={MessageSquare} color="green" />
                  <StatsCard label="Views" value={projects.reduce((acc, p) => acc + (p.views_count || 0), 0)} icon={Eye} color="orange" />
                </div>

                <div className="rounded-xl border border-slate-200 bg-white p-5 shadow-sm dark:border-slate-800 dark:bg-[#0b1120] md:p-7">
                  <div className="flex justify-between items-center mb-6">
                    <h3 className="text-lg md:text-xl font-bold text-slate-900 dark:text-white">Mensagens Recentes</h3>
                    <button 
                      onClick={() => setActiveMenu('messages')}
                      className="text-xs font-semibold text-violet-700 hover:underline dark:text-violet-300"
                    >
                      Ver todas
                    </button>
                  </div>
                  <div className="space-y-4">
                    {msgs.length > 0 ? msgs.slice(0, 3).map(m => (
                      <div key={m.id} className={`rounded-lg border p-4 transition-all ${m.read ? 'border-slate-100 bg-slate-50/50 dark:border-slate-800 dark:bg-slate-800/30' : 'border-violet-200 bg-violet-50/60 shadow-sm dark:border-violet-900/30 dark:bg-violet-900/10'}`}>
                          <div className="flex justify-between items-start mb-1">
                            <span className={`font-black text-xs ${m.read ? 'text-slate-600 dark:text-slate-400' : 'text-slate-900 dark:text-white'}`}>{m.name}</span>
                            <span className="text-[10px] text-slate-400 font-bold">{new Date(m.created_at).toLocaleDateString()}</span>
                          </div>
                          <p className={`mb-1 text-[11px] font-semibold ${m.read ? 'text-slate-500' : 'text-violet-700 dark:text-violet-300'}`}>{m.subject}</p>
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

const inputBaseClass = "w-full rounded-xl border border-slate-200 bg-white px-3.5 py-3 text-base text-slate-800 shadow-sm outline-none transition placeholder:text-slate-400 focus:border-violet-500 focus:ring-2 focus:ring-violet-500/20 dark:border-slate-700 dark:bg-[#080e1d] dark:text-white sm:rounded-lg sm:py-3 sm:text-sm";

type AdminEditLang = 'pt' | 'en' | 'es';

const AdminLangTabs = ({ value, onChange }: { value: AdminEditLang; onChange: (lang: AdminEditLang) => void }) => (
  <div className="inline-flex items-center gap-1 rounded-lg border border-slate-200 bg-slate-50 p-1 dark:border-slate-700 dark:bg-slate-900">
    {(['pt', 'en', 'es'] as const).map((lang) => (
      <button
        key={lang}
        type="button"
        onClick={() => onChange(lang)}
        className={`rounded-md px-2.5 py-1 font-mono text-[11px] font-semibold uppercase transition ${
          value === lang
            ? 'bg-violet-600 text-white'
            : 'text-slate-500 hover:text-slate-900 dark:text-slate-400 dark:hover:text-white'
        }`}
      >
        {lang === 'pt' ? 'PT (Padrão)' : lang.toUpperCase()}
      </button>
    ))}
  </div>
);

function cleanTranslations(translations?: Record<string, Record<string, string | undefined>>) {
  if (!translations) return undefined;
  const cleaned: Record<string, Record<string, string>> = {};
  for (const lang of ['en', 'es'] as const) {
    const entries = Object.entries(translations[lang] || {}).filter(
      ([, v]) => typeof v === 'string' && v.trim() !== ''
    ) as [string, string][];
    if (entries.length > 0) {
      cleaned[lang] = Object.fromEntries(entries);
    }
  }
  return Object.keys(cleaned).length > 0 ? cleaned : undefined;
}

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
          <h3 className="text-2xl font-bold text-slate-900 dark:text-white">Meus projetos</h3>
              <p className="text-sm text-slate-500">Gerencie seu portfólio de projetos</p>
        </div>
        <button onClick={onAdd} className="flex w-full items-center justify-center gap-2 rounded-lg bg-violet-600 px-5 py-3 text-sm font-semibold text-white transition hover:bg-violet-500 sm:w-auto">
          <Plus size={18} /> Novo Projeto
        </button>
      </div>

      <div className="relative">
        <Search className="absolute left-4 top-1/2 -translate-y-1/2 text-slate-400" size={18} />
        <input 
          type="text"
          placeholder="Pesquisar por título ou tecnologia..."
          className="w-full rounded-lg border border-slate-200 bg-white py-3 pl-11 pr-4 text-sm outline-none transition focus:border-violet-500 focus:ring-2 focus:ring-violet-500/20 dark:border-slate-700 dark:bg-[#0b1120]"
          value={searchQuery}
          onChange={(e) => setSearchQuery(e.target.value)}
        />
      </div>

      <div className="grid gap-4">
        {filteredProjects.length > 0 ? filteredProjects.map((p: Project) => (
          <div key={p.id} className="group flex flex-col items-center justify-between rounded-xl border border-slate-200 bg-white p-4 shadow-sm transition hover:border-violet-300 hover:shadow-md dark:border-slate-800 dark:bg-[#0b1120] dark:hover:border-violet-500/40 sm:flex-row">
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
                    <span className="rounded bg-violet-100 px-2 py-0.5 text-[9px] font-semibold uppercase tracking-wide text-violet-700 dark:bg-violet-500/15 dark:text-violet-300">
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
                className="flex flex-1 items-center justify-center gap-2 rounded-lg border border-transparent px-3.5 py-2 text-xs font-medium text-slate-600 transition-all hover:border-slate-200 hover:bg-slate-50 dark:text-slate-300 dark:hover:border-slate-700 dark:hover:bg-slate-800 sm:flex-none"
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
          <div className="flex flex-col items-center justify-center rounded-xl border border-dashed border-slate-200 bg-white py-16 dark:border-slate-800 dark:bg-[#0b1120]">
            <div className="mb-4 flex h-14 w-14 items-center justify-center rounded-xl bg-slate-100 text-slate-300 dark:bg-slate-800 dark:text-slate-600">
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
  const [editLang, setEditLang] = useState<AdminEditLang>('pt');
  const [formData, setFormData] = useState<Partial<Project>>(item || {
    title: '',
    description: '',
    technologies: [],
    github_url: '',
    live_url: '',
    featured: false,
    image_url: '',
    screenshots: [],
    translations: {}
  });
  const [techInput, setTechInput] = useState(item?.technologies?.join(', ') || '');

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setLoading(true);
    try {
      const translations = cleanTranslations(formData.translations as any);
      const dataToSave: any = {
        ...formData,
        technologies: techInput.split(',').map(t => t.trim()).filter(t => t !== '')
      };
      if (translations) dataToSave.translations = translations;
      else delete dataToSave.translations;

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
    <form onSubmit={handleSubmit} className="animate-fadeIn space-y-6 rounded-xl border border-slate-200 bg-white p-5 dark:border-slate-800 dark:bg-[#0b1120] sm:p-7">
      <div className="flex items-center justify-between mb-2">
        <h3 className="text-lg md:text-xl font-bold text-slate-900 dark:text-white">{item ? 'Editar Projeto' : 'Novo Projeto'}</h3>
        <button type="button" onClick={onCancel} className="text-slate-400 hover:text-slate-600"><X size={20} /></button>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
        <div className="space-y-4">
           <div className="flex flex-wrap items-center justify-between gap-2">
             <span className="text-[11px] font-medium text-slate-500">Idioma dos textos</span>
             <AdminLangTabs value={editLang} onChange={setEditLang} />
           </div>
           <div className="space-y-2">
              <label className="text-xs font-bold text-slate-500 uppercase ml-1">
                Título do Projeto {editLang !== 'pt' ? `(${editLang.toUpperCase()})` : ''}
              </label>
              <input
                required={editLang === 'pt'}
                className={inputBaseClass}
                placeholder={editLang === 'pt' ? '' : formData.title || 'Tradução opcional...'}
                value={editLang === 'pt' ? (formData.title || '') : (formData.translations?.[editLang]?.title || '')}
                onChange={e => {
                  if (editLang === 'pt') {
                    setFormData({ ...formData, title: e.target.value });
                  } else {
                    setFormData({
                      ...formData,
                      translations: {
                        ...(formData.translations || {}),
                        [editLang]: { ...(formData.translations?.[editLang] || {}), title: e.target.value }
                      }
                    });
                  }
                }}
              />
           </div>
           <div className="space-y-2">
              <label className="text-xs font-bold text-slate-500 uppercase ml-1">Tecnologias (vírgula)</label>
              <input className={inputBaseClass} value={techInput} onChange={e => setTechInput(e.target.value)} placeholder="React, Tailwind, Supabase..." />
           </div>
           <div className="space-y-2">
              <label className="text-xs font-bold text-slate-500 uppercase ml-1">
                Descrição Detalhada {editLang !== 'pt' ? `(${editLang.toUpperCase()})` : ''}
              </label>
              <textarea
                rows={6}
                required={editLang === 'pt'}
                className={`${inputBaseClass} resize-none`}
                placeholder={editLang === 'pt' ? '' : 'Tradução opcional (se vazio, usa o texto em PT)...'}
                value={editLang === 'pt' ? (formData.description || '') : (formData.translations?.[editLang]?.description || '')}
                onChange={e => {
                  if (editLang === 'pt') {
                    setFormData({ ...formData, description: e.target.value });
                  } else {
                    setFormData({
                      ...formData,
                      translations: {
                        ...(formData.translations || {}),
                        [editLang]: { ...(formData.translations?.[editLang] || {}), description: e.target.value }
                      }
                    });
                  }
                }}
              />
           </div>
        </div>

        <div className="space-y-4">
           <div className="space-y-2">
              <label className="text-xs font-bold text-slate-500 uppercase ml-1">Banner Principal (Thumbnail)</label>
              <div className="group relative flex h-36 cursor-pointer flex-col items-center justify-center overflow-hidden rounded-lg border border-dashed border-slate-300 bg-slate-50 transition-all hover:border-violet-500 dark:border-slate-700 dark:bg-slate-900/70">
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
                <div className="relative flex aspect-square cursor-pointer items-center justify-center rounded-lg border border-dashed border-slate-300 bg-slate-50 text-slate-400 transition-all hover:border-violet-500 hover:text-violet-600 dark:border-slate-700 dark:bg-slate-900/70 dark:hover:text-violet-300">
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
              <input type="checkbox" className="h-4 w-4 rounded border-slate-300 text-violet-600 focus:ring-violet-500" checked={formData.featured} onChange={e => setFormData({...formData, featured: e.target.checked})} />
              <span className="text-xs font-bold text-slate-700 dark:text-slate-300">Marcar como Destaque</span>
           </label>
        </div>
      </div>

      <div className="flex flex-col sm:flex-row gap-3 pt-4">
        <button type="button" onClick={onCancel} className="w-full rounded-lg border border-slate-200 py-3.5 text-sm font-medium text-slate-600 transition-all hover:bg-slate-50 dark:border-slate-700 dark:text-slate-300 dark:hover:bg-slate-800 sm:flex-1">Cancelar</button>
        <button type="submit" disabled={loading} className="flex w-full items-center justify-center gap-2 rounded-lg bg-violet-600 py-3.5 text-sm font-semibold text-white transition hover:bg-violet-500 disabled:opacity-50 sm:flex-1">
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
      <button onClick={onAdd} className="flex w-full items-center justify-center gap-2 rounded-lg bg-violet-600 px-4 py-3 text-sm font-semibold text-white transition hover:bg-violet-500 sm:w-auto">
        <Plus size={18} /> Adicionar
      </button>
    </div>
    <div className="grid gap-3">
      {certs.length > 0 ? certs.map((c: Certificate) => (
        <div key={c.id} className="group flex items-center justify-between rounded-xl border border-slate-200 bg-white p-4 dark:border-slate-800 dark:bg-[#0b1120]">
          <div className="flex items-center gap-3 overflow-hidden">
            <div className="flex-shrink-0 rounded-lg bg-violet-100 p-2.5 text-violet-700 dark:bg-violet-500/10 dark:text-violet-300">
              <Award size={18} />
            </div>
            <div className="overflow-hidden">
              <p className="font-bold text-slate-900 dark:text-white truncate text-sm">{c.name}</p>
              <p className="text-[10px] text-slate-500 truncate">{c.institution} • {c.year}</p>
            </div>
          </div>
          <button onClick={() => onDelete(c.id)} className="p-2 text-slate-400 hover:text-red-600 transition-colors ml-2"><Trash2 size={16} /></button>
        </div>
      )) : (
        <div className="flex flex-col items-center justify-center rounded-xl border border-dashed border-slate-200 bg-white py-12 text-center dark:border-slate-800 dark:bg-[#0b1120]">
          <Award size={28} className="mb-3 text-violet-400" />
          <p className="text-sm font-semibold text-slate-700 dark:text-slate-200">Nenhum certificado cadastrado</p>
          <p className="mt-1 text-xs text-slate-500">Adicione certificados para exibi-los no portfólio.</p>
        </div>
      )}
    </div>
  </div>
);

const CertificateForm = ({ item, onCancel, onSave }: any) => {
  const [loading, setLoading] = useState(false);
  const [editLang, setEditLang] = useState<AdminEditLang>('pt');
  const [formData, setFormData] = useState<Partial<Certificate>>(item || {
    name: '',
    institution: '',
    year: new Date().getFullYear(),
    file_url: '',
    translations: {}
  });

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setLoading(true);
    try {
      const translations = cleanTranslations(formData.translations as any);
      const dataToSave: any = { ...formData };
      if (translations) dataToSave.translations = translations;
      else delete dataToSave.translations;

      await db.createCertificate(dataToSave);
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
    <form onSubmit={handleSubmit} className="mx-auto max-w-lg animate-fadeIn space-y-6 rounded-xl border border-slate-200 bg-white p-5 dark:border-slate-800 dark:bg-[#0b1120] sm:p-7">
      <div className="flex flex-wrap items-center justify-between gap-2">
        <h3 className="text-lg md:text-xl font-bold text-slate-900 dark:text-white">Adicionar Certificado</h3>
        <AdminLangTabs value={editLang} onChange={setEditLang} />
      </div>
      
      <div className="space-y-4">
        <div className="space-y-2">
          <label className="text-xs font-bold text-slate-500 uppercase ml-1">
            Nome do Certificado {editLang !== 'pt' ? `(${editLang.toUpperCase()})` : ''}
          </label>
          <input
            required={editLang === 'pt'}
            className={inputBaseClass}
            placeholder={editLang === 'pt' ? '' : formData.name || 'Tradução opcional...'}
            value={editLang === 'pt' ? (formData.name || '') : (formData.translations?.[editLang]?.name || '')}
            onChange={e => {
              if (editLang === 'pt') {
                setFormData({ ...formData, name: e.target.value });
              } else {
                setFormData({
                  ...formData,
                  translations: {
                    ...(formData.translations || {}),
                    [editLang]: { ...(formData.translations?.[editLang] || {}), name: e.target.value }
                  }
                });
              }
            }}
          />
        </div>
        <div className="space-y-2">
          <label className="text-xs font-bold text-slate-500 uppercase ml-1">
            Instituição {editLang !== 'pt' ? `(${editLang.toUpperCase()})` : ''}
          </label>
          <input
            required={editLang === 'pt'}
            className={inputBaseClass}
            placeholder={editLang === 'pt' ? '' : formData.institution || 'Tradução opcional...'}
            value={editLang === 'pt' ? (formData.institution || '') : (formData.translations?.[editLang]?.institution || '')}
            onChange={e => {
              if (editLang === 'pt') {
                setFormData({ ...formData, institution: e.target.value });
              } else {
                setFormData({
                  ...formData,
                  translations: {
                    ...(formData.translations || {}),
                    [editLang]: { ...(formData.translations?.[editLang] || {}), institution: e.target.value }
                  }
                });
              }
            }}
          />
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
            <Upload size={16} className="text-violet-600 dark:text-violet-300" />
          </div>
        </div>
      </div>

      <div className="flex gap-3 pt-4">
        <button type="button" onClick={onCancel} className="flex-1 rounded-lg border border-slate-200 py-3 text-sm font-medium text-slate-600 dark:border-slate-700 dark:text-slate-300">Cancelar</button>
        <button type="submit" disabled={loading} className="flex-1 rounded-lg bg-violet-600 py-3 text-sm font-semibold text-white transition hover:bg-violet-500 disabled:opacity-50">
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
      <button onClick={onAdd} className="flex w-full items-center justify-center gap-2 rounded-lg bg-violet-600 px-4 py-3 text-sm font-semibold text-white transition hover:bg-violet-500 sm:w-auto">
        <Plus size={18} /> Adicionar
      </button>
    </div>
    <div className="grid gap-3">
      {exps.length > 0 ? exps.map((e: Experience) => (
        <div key={e.id} className="group flex items-center justify-between rounded-xl border border-slate-200 bg-white p-4 dark:border-slate-800 dark:bg-[#0b1120]">
          <div className="flex items-center gap-3 overflow-hidden">
            <div className={`flex-shrink-0 rounded-lg p-2.5 ${e.type === 'trabalho' ? 'bg-violet-100 text-violet-700 dark:bg-violet-500/10 dark:text-violet-300' : 'bg-green-50 text-green-600 dark:bg-green-900/20'}`}>
              <Briefcase size={18} />
            </div>
            <div className="overflow-hidden">
              <p className="font-bold text-slate-900 dark:text-white truncate text-sm">{e.title}</p>
              <p className="text-[10px] text-slate-500 truncate">{e.company} • {e.start_date}</p>
            </div>
          </div>
          <button onClick={() => onDelete(e.id)} className="p-2 text-slate-400 hover:text-red-600 transition-colors ml-2"><Trash2 size={16} /></button>
        </div>
      )) : (
        <div className="flex flex-col items-center justify-center rounded-xl border border-dashed border-slate-200 bg-white py-12 text-center dark:border-slate-800 dark:bg-[#0b1120]">
          <Briefcase size={28} className="mb-3 text-violet-400" />
          <p className="text-sm font-semibold text-slate-700 dark:text-slate-200">Nenhuma experiência cadastrada</p>
          <p className="mt-1 text-xs text-slate-500">Adicione experiências profissionais ou acadêmicas.</p>
        </div>
      )}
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
    <form onSubmit={handleSubmit} className="animate-fadeIn space-y-6 rounded-xl border border-slate-200 bg-white p-5 dark:border-slate-800 dark:bg-[#0b1120] sm:p-7">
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
        <button type="button" onClick={onCancel} className="flex-1 rounded-lg border border-slate-200 py-3.5 text-sm font-medium text-slate-600 dark:border-slate-700 dark:text-slate-300">Cancelar</button>
        <button type="submit" disabled={loading} className="flex-1 rounded-lg bg-violet-600 py-3.5 text-sm font-semibold text-white transition hover:bg-violet-500 disabled:opacity-50">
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
              <span className="rounded-full bg-violet-600 px-2 py-0.5 text-[10px] font-semibold text-white">
                {unreadCount} novas
              </span>
            )}
          </h3>
          <p className="text-xs text-slate-500 font-medium">Gerencie o contato dos seus visitantes</p>
        </div>

        <div className="flex bg-slate-100 dark:bg-slate-800/50 p-1 rounded-xl border border-slate-200 dark:border-slate-700 w-fit">
          <button 
            onClick={() => setFilter('all')}
            className={`rounded-md px-3 py-1.5 text-xs font-semibold transition-all ${filter === 'all' ? 'bg-white text-violet-700 shadow-sm dark:bg-slate-700 dark:text-violet-300' : 'text-slate-500 hover:text-slate-700 dark:hover:text-slate-300'}`}
          >
            Todas
          </button>
          <button 
            onClick={() => setFilter('unread')}
            className={`rounded-md px-3 py-1.5 text-xs font-semibold transition-all ${filter === 'unread' ? 'bg-white text-violet-700 shadow-sm dark:bg-slate-700 dark:text-violet-300' : 'text-slate-500 hover:text-slate-700 dark:hover:text-slate-300'}`}
          >
            Não Lidas
          </button>
          <button 
            onClick={() => setFilter('read')}
            className={`rounded-md px-3 py-1.5 text-xs font-semibold transition-all ${filter === 'read' ? 'bg-white text-violet-700 shadow-sm dark:bg-slate-700 dark:text-violet-300' : 'text-slate-500 hover:text-slate-700 dark:hover:text-slate-300'}`}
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
          className="w-full rounded-lg border border-slate-200 bg-white py-3 pl-11 pr-4 text-sm outline-none transition focus:border-violet-500 focus:ring-2 focus:ring-violet-500/20 dark:border-slate-700 dark:bg-[#0b1120]"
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
                : 'bg-white dark:bg-slate-900 border-violet-200 dark:border-violet-900/30 ring-1 ring-violet-50 dark:ring-violet-900/10 shadow-md shadow-violet-500/5'
            }`}
          >
            {!m.read && <div className="absolute bottom-0 left-0 top-0 w-1 bg-violet-600" />}
            
            <div className="flex items-center gap-4">
              <div className={`flex h-10 w-10 flex-shrink-0 items-center justify-center rounded-lg ${m.read ? 'bg-slate-50 text-slate-400 dark:bg-slate-800' : 'bg-violet-50 text-violet-700 dark:bg-violet-900/20 dark:text-violet-300'}`}>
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
                  <p className={`max-w-[200px] truncate text-xs font-semibold ${m.read ? 'text-slate-500' : 'text-violet-700 dark:text-violet-300'}`}>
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
          <div className="relative w-full max-w-2xl animate-scaleIn overflow-hidden rounded-xl border border-slate-200 bg-white shadow-2xl dark:border-slate-800 dark:bg-[#0b1120]">
            {/* Header do Modal */}
            <div className="px-6 py-4 border-b border-slate-100 dark:border-slate-800 flex items-center justify-between bg-slate-50/50 dark:bg-slate-800/50">
              <div className="flex items-center gap-3">
                <div className="rounded-lg bg-violet-600 p-2 text-white">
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
                    <p className="text-xs font-semibold text-violet-700 dark:text-violet-300">{selectedMsg.email}</p>
                  </div>
                </div>
                <div className="flex gap-2">
                  <a 
                    href={`mailto:${selectedMsg.email}?subject=Re: ${selectedMsg.subject}`}
                    className="flex items-center gap-2 rounded-lg bg-violet-600 px-4 py-2 text-xs font-semibold text-white transition hover:bg-violet-500"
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
  const [techInput, setTechInput] = useState('');
  const [editLang, setEditLang] = useState<AdminEditLang>('pt');
  const [loading, setLoading] = useState(false);

  useEffect(() => {
    if (!profile) return;
    setFormData(profile);
    setTechInput((profile.technologies || []).join(', '));
  }, [profile]);

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setLoading(true);
    try {
      const technologies = techInput.split(',').map(technology => technology.trim()).filter(Boolean);
      const translations = cleanTranslations(formData.translations as any);
      const payload: any = { ...formData, technologies };
      if (translations) payload.translations = translations;
      else delete payload.translations;

      await db.updateProfile(userId, payload);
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
      <div className="mb-6 flex flex-col items-start justify-between gap-4 sm:flex-row sm:items-center">
        <div>
          <p className="mb-1 text-[10px] font-semibold uppercase tracking-[0.18em] text-violet-700 dark:text-violet-300">Perfil público</p>
          <h3 className="text-xl font-bold text-slate-900 dark:text-white">Configurações do perfil</h3>
        </div>
        <div className="flex w-full flex-col gap-2 sm:w-auto sm:flex-row sm:items-center">
          <AdminLangTabs value={editLang} onChange={setEditLang} />
          <button type="submit" disabled={loading} className="w-full rounded-lg bg-violet-600 px-5 py-3 text-sm font-semibold text-white transition hover:bg-violet-500 disabled:opacity-50 sm:w-auto">
            {loading ? 'Salvando...' : 'Salvar Alterações'}
          </button>
        </div>
      </div>

      <div className="flex flex-col items-center gap-6 rounded-xl border border-slate-200 bg-white p-5 shadow-sm dark:border-slate-800 dark:bg-[#0b1120] md:flex-row md:items-start md:p-6">
        <div className="relative group">
          <div className="h-28 w-28 overflow-hidden rounded-xl border border-slate-200 bg-slate-100 dark:border-slate-700 dark:bg-slate-800 md:h-32 md:w-32">
             {formData.avatar_url ? (
               <img src={getOptimizedUrl(formData.avatar_url, { width: 300, quality: 80 })} className="w-full h-full object-cover" alt="Avatar" />
             ) : (
               <div className="w-full h-full flex items-center justify-center text-slate-300"><UserCircle size={48}/></div>
             )}
          </div>
          <label className="absolute inset-0 flex cursor-pointer items-center justify-center rounded-xl bg-black/50 text-xs font-medium text-white opacity-0 transition-opacity group-hover:opacity-100">
             <Camera className="text-white" size={20} />
             <span className="sr-only">Alterar foto de perfil</span>
             <input type="file" accept="image/*" onChange={handleAvatarUpload} className="hidden" />
          </label>
        </div>

        <div className="grid w-full flex-grow grid-cols-1 gap-4 sm:grid-cols-2">
           <div className="space-y-1.5">
              <label className="ml-1 text-xs font-medium text-slate-600 dark:text-slate-300">Nome completo</label>
              <input className={inputBaseClass} value={formData.full_name || ''} onChange={e => setFormData({...formData, full_name: e.target.value})} />
           </div>
           <div className="space-y-1.5">
              <label className="ml-1 text-xs font-medium text-slate-600 dark:text-slate-300">E-mail público</label>
              <input className={inputBaseClass} value={formData.email || ''} onChange={e => setFormData({...formData, email: e.target.value})} />
           </div>
           <div className="space-y-1.5">
              <label className="ml-1 text-xs font-medium text-slate-600 dark:text-slate-300">
                Curso {editLang !== 'pt' ? `(${editLang.toUpperCase()})` : ''}
              </label>
              <input
                className={inputBaseClass}
                placeholder={editLang === 'pt' ? '' : formData.course || 'Tradução opcional...'}
                value={editLang === 'pt' ? (formData.course || '') : (formData.translations?.[editLang]?.course || '')}
                onChange={e => {
                  if (editLang === 'pt') {
                    setFormData({ ...formData, course: e.target.value });
                  } else {
                    setFormData({
                      ...formData,
                      translations: {
                        ...(formData.translations || {}),
                        [editLang]: { ...(formData.translations?.[editLang] || {}), course: e.target.value }
                      }
                    });
                  }
                }}
              />
           </div>
           <div className="space-y-1.5">
              <label className="ml-1 text-xs font-medium text-slate-600 dark:text-slate-300">
                Semestre {editLang !== 'pt' ? `(${editLang.toUpperCase()})` : ''}
              </label>
              <input
                className={inputBaseClass}
                placeholder={editLang === 'pt' ? '' : formData.semester || 'Tradução opcional...'}
                value={editLang === 'pt' ? (formData.semester || '') : (formData.translations?.[editLang]?.semester || '')}
                onChange={e => {
                  if (editLang === 'pt') {
                    setFormData({ ...formData, semester: e.target.value });
                  } else {
                    setFormData({
                      ...formData,
                      translations: {
                        ...(formData.translations || {}),
                        [editLang]: { ...(formData.translations?.[editLang] || {}), semester: e.target.value }
                      }
                    });
                  }
                }}
              />
           </div>
        </div>
      </div>

      <div className="space-y-2 rounded-xl border border-slate-200 bg-white p-5 shadow-sm dark:border-slate-800 dark:bg-[#0b1120]">
        <label className="ml-1 text-xs font-medium text-slate-600 dark:text-slate-300">
          Sobre mim {editLang !== 'pt' ? `(${editLang.toUpperCase()})` : ''}
        </label>
        <textarea 
          className={`${inputBaseClass} min-h-[120px] resize-none leading-relaxed`} 
          placeholder={editLang === 'pt' ? '' : 'Tradução opcional do Sobre mim...'}
          value={editLang === 'pt' ? (formData.about_text || '') : (formData.translations?.[editLang]?.about_text || '')} 
          onChange={e => {
            if (editLang === 'pt') {
              setFormData({ ...formData, about_text: e.target.value });
            } else {
              setFormData({
                ...formData,
                translations: {
                  ...(formData.translations || {}),
                  [editLang]: { ...(formData.translations?.[editLang] || {}), about_text: e.target.value }
                }
              });
            }
          }}
        />
      </div>

      <div className="space-y-2 rounded-xl border border-slate-200 bg-white p-5 shadow-sm dark:border-slate-800 dark:bg-[#0b1120]">
        <label className="ml-1 text-xs font-medium text-slate-600 dark:text-slate-300">Tecnologias e skills</label>
        <textarea
          className={`${inputBaseClass} min-h-[88px] resize-y leading-relaxed`}
          value={techInput}
          onChange={e => setTechInput(e.target.value)}
          placeholder="React, TypeScript, Node.js, Tailwind CSS"
        />
        <p className="ml-1 text-xs text-slate-500">
          Separe cada tecnologia por vírgula. Elas serão exibidas na página inicial.
        </p>
      </div>

      <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
         <div className="space-y-1.5 rounded-xl border border-slate-200 bg-white p-4 shadow-sm dark:border-slate-800 dark:bg-[#0b1120]">
            <label className="flex items-center gap-2 text-xs font-medium text-slate-600 dark:text-slate-300"><GithubIcon size={14}/> GitHub</label>
            <input className={inputBaseClass} value={formData.github || ''} onChange={e => setFormData({...formData, github: e.target.value})} placeholder="URL" />
         </div>
         <div className="space-y-1.5 rounded-xl border border-slate-200 bg-white p-4 shadow-sm dark:border-slate-800 dark:bg-[#0b1120]">
            <label className="flex items-center gap-2 text-xs font-medium text-slate-600 dark:text-slate-300"><Globe size={14}/> LinkedIn</label>
            <input className={inputBaseClass} value={formData.linkedin || ''} onChange={e => setFormData({...formData, linkedin: e.target.value})} placeholder="URL" />
         </div>
         <div className="space-y-1.5 rounded-xl border border-slate-200 bg-white p-4 shadow-sm dark:border-slate-800 dark:bg-[#0b1120]">
            <label className="flex items-center gap-2 text-xs font-medium text-slate-600 dark:text-slate-300"><LinkIcon size={14}/> WhatsApp</label>
            <input className={inputBaseClass} value={formData.whatsapp || ''} onChange={e => setFormData({...formData, whatsapp: e.target.value})} placeholder="+55..." />
         </div>
         <div className="space-y-1.5 rounded-xl border border-slate-200 bg-white p-4 shadow-sm dark:border-slate-800 dark:bg-[#0b1120]">
            <label className="flex items-center gap-2 text-xs font-medium text-slate-600 dark:text-slate-300"><ExternalLink size={14}/> Currículo</label>
            <input className={inputBaseClass} value={formData.resume_url || ''} onChange={e => setFormData({...formData, resume_url: e.target.value})} placeholder="URL do currículo" />
         </div>
      </div>
    </form>
  );
};

const StatsCard = ({ label, value, icon: Icon, color }: any) => {
  const colors: any = {
    blue: 'bg-violet-50 text-violet-700 border-violet-100 dark:bg-violet-900/10 dark:text-violet-300 dark:border-violet-900/20',
    indigo: 'bg-indigo-50 text-indigo-600 border-indigo-100 dark:bg-indigo-900/10 dark:text-indigo-400 dark:border-indigo-900/20',
    green: 'bg-green-50 text-green-600 border-green-100 dark:bg-green-900/10 dark:text-green-400 dark:border-green-900/20',
    orange: 'bg-orange-50 text-orange-600 border-orange-100 dark:bg-orange-900/10 dark:text-orange-400 dark:border-orange-900/20',
  };
  return (
    <div className={`flex flex-col items-center rounded-xl border p-4 text-center shadow-sm transition-colors sm:items-start sm:text-left md:p-5 ${colors[color]}`}>
      <Icon size={20} className="mb-2 md:mb-4" />
      <p className="text-xl md:text-3xl font-black truncate w-full">{value}</p>
      <p className="text-[10px] font-bold uppercase tracking-widest opacity-70 truncate w-full">{label}</p>
    </div>
  );
};

export default AdminDashboard;
