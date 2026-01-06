
import { createClient } from '@supabase/supabase-js';

// Credenciais reais fornecidas pelo usuário
const supabaseUrl = 'https://wwelkcehcwnudfaznntq.supabase.co';
const supabaseAnonKey = 'sb_publishable_Du6L9vMwXAlJ8NnthdCKjw_VrYpJYQi';

// Agora que temos as chaves, o sistema está configurado
export const isSupabaseConfigured = true;

export const supabase = createClient(supabaseUrl, supabaseAnonKey);
