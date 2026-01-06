
import { supabase, isSupabaseConfigured } from '../lib/supabase';
import { Project, Certificate, Profile, Experience, Message } from '../types';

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
    // Removemos campos undefined e o próprio ID para evitar conflitos no upsert
    const cleanUpdates = Object.fromEntries(
      Object.entries(updates).filter(([key, v]) => v !== undefined && key !== 'id')
    );

    const { data, error } = await supabase
      .from('profile')
      .upsert({ id, ...cleanUpdates })
      .select()
      .single();
    
    if (error) {
      console.error('Erro detalhado do Supabase:', error);
      // Lançamos um erro com a mensagem amigável vinda do Supabase
      throw new Error(error.message || 'Erro desconhecido ao atualizar perfil');
    }
    return data as Profile;
  },

  // --- Projects ---
  async getProjects() {
    if (!isSupabaseConfigured) return [];
    const { data, error } = await supabase.from('projects').select('*').order('created_at', { ascending: false });
    return (data || []) as Project[];
  },

  async getFeaturedProjects() {
    const { data, error } = await supabase.from('projects').select('*').eq('featured', true).limit(3);
    return (data || []) as Project[];
  },

  async createProject(project: any) {
    const { data, error } = await supabase.from('projects').insert(project).select().single();
    if (error) throw new Error(error.message);
    return data;
  },

  async updateProject(id: string, updates: any) {
    const { data, error } = await supabase.from('projects').update(updates).eq('id', id).select().single();
    if (error) throw new Error(error.message);
    return data;
  },

  async deleteProject(id: string) {
    await supabase.from('projects').delete().eq('id', id);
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
    await supabase.from('experiences').delete().eq('id', id);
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
    await supabase.from('messages').delete().eq('id', id);
  },

  // --- Certificates ---
  async getCertificates() {
    const { data } = await supabase.from('certificates').select('*').order('year', { ascending: false });
    return (data || []) as Certificate[];
  },

  async createCertificate(cert: any) {
    const { data, error } = await supabase.from('certificates').insert(cert).select().single();
    if (error) {
      throw new Error(error.message);
    }
    return data;
  },

  async deleteCertificate(id: string) {
    await supabase.from('certificates').delete().eq('id', id);
  },

  // --- Storage ---
  async uploadFile(bucket: string, file: File) {
    const { data: { session } } = await supabase.auth.getSession();
    if (!session) {
      throw new Error("Sessão expirada. Por favor, faça login novamente.");
    }

    const fileExt = file.name.split('.').pop();
    const fileName = `${Math.random().toString(36).substring(2)}-${Date.now()}.${fileExt}`;
    const filePath = `${fileName}`;

    const { data, error } = await supabase.storage
      .from(bucket)
      .upload(filePath, file, {
        cacheControl: '3600',
        upsert: false
      });

    if (error) {
      throw new Error(error.message);
    }

    const { data: urlData } = supabase.storage.from(bucket).getPublicUrl(filePath);
    return urlData.publicUrl;
  }
};
