
export interface Project {
  id: string;
  title: string;
  description: string;
  technologies: string[];
  github_url: string | null;
  live_url: string | null;
  image_url: string | null;
  screenshots?: string[]; // Array de URLs das capturas de tela
  featured: boolean;
  created_at: string;
  views_count?: number;
}

export interface Certificate {
  id: string;
  name: string;
  institution: string;
  year: number;
  file_url: string | null;
  created_at: string;
}

export interface Experience {
  id: string;
  title: string;
  company: string;
  description: string;
  start_date: string;
  end_date: string;
  type: 'trabalho' | 'academico';
  created_at: string;
}

export interface Message {
  id: string;
  name: string;
  email: string;
  subject: string;
  content: string;
  read: boolean;
  created_at: string;
}

export interface Profile {
  id: string;
  about_text: string;
  technologies: string[];
  full_name?: string;
  course?: string;
  semester?: string;
  email?: string;
  resume_url?: string | null;
  github?: string;
  linkedin?: string;
  whatsapp?: string;
  avatar_url?: string | null;
}

export type AuthUser = {
  id: string;
  email: string;
} | null;
