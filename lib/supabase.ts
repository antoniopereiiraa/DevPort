
import { createClient } from '@supabase/supabase-js';

const supabaseUrl = 'https://wwelkcehcwnudfaznntq.supabase.co';
const supabaseAnonKey = 'sb_publishable_Du6L9vMwXAlJ8NnthdCKjw_VrYpJYQi';

let supabaseInstance;
let isConfigured = false;

try {
  // Nota: Se a chave começar com 'sb_publishable', verifique se é realmente a 'anon/public' key.
  // Chaves do Supabase geralmente são strings JWT longas.
  supabaseInstance = createClient(supabaseUrl, supabaseAnonKey);
  isConfigured = !!supabaseUrl && !!supabaseAnonKey;
} catch (error) {
  console.error("Erro crítico ao inicializar Supabase:", error);
}

export const isSupabaseConfigured = isConfigured;
export const supabase = supabaseInstance;
