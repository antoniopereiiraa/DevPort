
import { createClient } from '@supabase/supabase-js';

const supabaseUrl = import.meta.env.VITE_SUPABASE_URL;
const supabaseAnonKey = import.meta.env.VITE_SUPABASE_ANON_KEY;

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
