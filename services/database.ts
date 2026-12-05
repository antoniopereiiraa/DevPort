
import { supabase, isSupabaseConfigured } from '../lib/supabase';
import { Project, Certificate, Profile, Experience, Message } from '../types';

const handleSchemaError = (error: any) => {
  if (error.code === 'PGRST204' || (error.message && error.message.includes('column') && error.message.includes('not found'))) {
    if (error.message && error.message.includes('translations')) {
      throw new Error('A coluna "translations" não foi encontrada no banco. Execute o SQL de criação da coluna jsonb "translations" no Supabase.');
    }
    throw new Error('A coluna "screenshots" não foi encontrada no banco. Execute no SQL Editor do Supabase: ALTER TABLE projects ADD COLUMN screenshots text[] DEFAULT \'{}\'; e depois NOTIFY pgrst, \'reload schema\';');
  }
  throw new Error(error.message || 'Erro inesperado no banco de dados');
};

export const db = {
  // --- Profile ---
  async getProfile() {
    if (!isSupabaseConfigured) return null;
    try {
      const { data, error } = await supabase
        .from('profile')
        .select('*')
        .maybeSingle();
      
      if (error) {
        console.error('Erro ao buscar perfil:', error.message);
        return null;
      }
      return data as Profile | null;
    } catch (err) {
      return null;
    }
  },

  async updateProfile(id: string, updates: Partial<Profile>) {
    const { created_at, ...allowedUpdates } = updates as any;
    
    const cleanUpdates = Object.fromEntries(
      Object.entries(allowedUpdates).filter(([key, v]) => v !== undefined && key !== 'id')
    );

    const { data, error } = await supabase
      .from('profile')
      .upsert({ id, ...cleanUpdates })
      .select()
      .single();
    
    if (error) {
      handleSchemaError(error);
    }
    return data as Profile;
  },

  // --- Projects ---
  async getProjects() {
    if (!isSupabaseConfigured) return [];
    const { data, error } = await supabase
      .from('projects')
      .select('*')
      .order('created_at', { ascending: false });
    return (data || []) as Project[];
  },

  async getFeaturedProjects() {
    if (!isSupabaseConfigured) return [];
    const { data, error } = await supabase
      .from('projects')
      .select('*')
      .eq('featured', true)
      .limit(3);
    return (data || []) as Project[];
  },

  async getStats() {
    if (!isSupabaseConfigured) return { projects: 0, certs: 0 };
    
    const [projectsRes, certsRes] = await Promise.all([
      supabase.from('projects').select('*', { count: 'exact', head: true }),
      supabase.from('certificates').select('*', { count: 'exact', head: true })
    ]);

    return {
      projects: projectsRes.count || 0,
      certs: certsRes.count || 0
    };
  },

  async createProject(project: any) {
    const { data, error } = await supabase.from('projects').insert(project).select().single();
    if (error) handleSchemaError(error);
    return data;
  },

  async updateProject(id: string, updates: any) {
    const { data, error } = await supabase.from('projects').update(updates).eq('id', id).select().single();
    if (error) handleSchemaError(error);
    return data;
  },

  async deleteProject(id: string) {
    const { error } = await supabase.from('projects').delete().eq('id', id);
    if (error) throw new Error(error.message);
  },

  async incrementProjectViews(id: string) {
    const { data } = await supabase.from('projects').select('views_count').eq('id', id).single();
    if (data) {
      await supabase.from('projects').update({ views_count: (data.views_count || 0) + 1 }).eq('id', id);
    }
  },

  // --- Experiences ---
  async getExperiences() {
    const { data, error } = await supabase.from('experiences').select('*').order('created_at', { ascending: false });
    return (data || []) as Experience[];
  },

  async createExperience(exp: any) {
    const { data, error } = await supabase.from('experiences').insert(exp).select().single();
    if (error) throw new Error(error.message);
    return data;
  },

  async deleteExperience(id: string) {
    const { error } = await supabase.from('experiences').delete().eq('id', id);
    if (error) throw new Error(error.message);
  },

  // --- Messages ---
  async getMessages() {
    const { data, error } = await supabase.from('messages').select('*').order('created_at', { ascending: false });
    return (data || []) as Message[];
  },

  async sendMessage(msg: Omit<Message, 'id' | 'read' | 'created_at'>) {
    const { error } = await supabase.from('messages').insert(msg);
    if (error) throw new Error(error.message);
  },

  async markMessageAsRead(id: string) {
    await supabase.from('messages').update({ read: true }).eq('id', id);
  },

  async deleteMessage(id: string) {
    const { error } = await supabase.from('messages').delete().eq('id', id);
    if (error) throw new Error(error.message);
  },

  // --- Certificates ---
  async getCertificates() {
    const { data } = await supabase.from('certificates').select('*').order('year', { ascending: false });
    return (data || []) as Certificate[];
  },

  async createCertificate(cert: any) {
    const { data, error } = await supabase.from('certificates').insert(cert).select().single();
    if (error) throw new Error(error.message);
    return data;
  },

  async deleteCertificate(id: string) {
    const { error } = await supabase.from('certificates').delete().eq('id', id);
    if (error) throw new Error(error.message);
  },

  // --- Storage ---
  async uploadFile(bucket: string, file: File) {
    if (file.size > 1024 * 1024) {
      throw new Error("A imagem deve ter no máximo 1MB. Por favor, comprima a imagem usando sites como TinyPNG antes de enviar.");
    }

    const { data: { session } } = await supabase.auth.getSession();
    if (!session) throw new Error("Sessão expirada. Faça login novamente.");

    const fileExt = file.name.split('.').pop();
    const fileName = `${Math.random().toString(36).substring(2)}-${Date.now()}.${fileExt}`;
    const filePath = `${fileName}`;

    const { error } = await supabase.storage
      .from(bucket)
      .upload(filePath, file, { cacheControl: '3600', upsert: false });

    if (error) throw new Error(error.message);

    const { data: urlData } = supabase.storage.from(bucket).getPublicUrl(filePath);
    return urlData.publicUrl;
  }
};
