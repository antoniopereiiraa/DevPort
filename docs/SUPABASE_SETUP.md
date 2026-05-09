# Configuração do Supabase

Este guia fornece os comandos SQL necessários para configurar o banco de dados no Supabase para o projeto DevPort.

## Tabelas

Execute o seguinte SQL no **SQL Editor** do seu projeto Supabase:

```sql
-- Habilitar extensões necessárias
CREATE EXTENSION IF NOT EXISTS "uuid-ossp";

-- Tabela de Perfil
CREATE TABLE profile (
    id UUID PRIMARY KEY DEFAULT uuid_generate_v4(),
    full_name TEXT,
    about_text TEXT,
    technologies TEXT[],
    course TEXT,
    semester TEXT,
    email TEXT,
    github TEXT,
    linkedin TEXT,
    whatsapp TEXT,
    avatar_url TEXT,
    created_at TIMESTAMP WITH TIME ZONE DEFAULT NOW()
);

-- Tabela de Projetos
CREATE TABLE projects (
    id UUID PRIMARY KEY DEFAULT uuid_generate_v4(),
    title TEXT NOT NULL,
    description TEXT,
    technologies TEXT[],
    github_url TEXT,
    live_url TEXT,
    image_url TEXT,
    screenshots TEXT[] DEFAULT '{}',
    featured BOOLEAN DEFAULT FALSE,
    views_count INTEGER DEFAULT 0,
    created_at TIMESTAMP WITH TIME ZONE DEFAULT NOW()
);

-- Tabela de Experiências
CREATE TABLE experiences (
    id UUID PRIMARY KEY DEFAULT uuid_generate_v4(),
    title TEXT NOT NULL,
    company TEXT NOT NULL,
    description TEXT,
    start_date TEXT,
    end_date TEXT,
    type TEXT CHECK (type IN ('trabalho', 'academico')),
    created_at TIMESTAMP WITH TIME ZONE DEFAULT NOW()
);

-- Tabela de Certificados
CREATE TABLE certificates (
    id UUID PRIMARY KEY DEFAULT uuid_generate_v4(),
    name TEXT NOT NULL,
    institution TEXT NOT NULL,
    year INTEGER,
    file_url TEXT,
    created_at TIMESTAMP WITH TIME ZONE DEFAULT NOW()
);

-- Tabela de Mensagens de Contato
CREATE TABLE messages (
    id UUID PRIMARY KEY DEFAULT uuid_generate_v4(),
    name TEXT NOT NULL,
    email TEXT NOT NULL,
    subject TEXT,
    content TEXT NOT NULL,
    read BOOLEAN DEFAULT FALSE,
    created_at TIMESTAMP WITH TIME ZONE DEFAULT NOW()
);
```

## Row Level Security (RLS)

Recomenda-se configurar políticas de RLS para proteger seus dados:

-   **Leitura pública**: Permita acesso `SELECT` para todos nas tabelas `profile`, `projects`, `experiences` e `certificates`.
-   **Escrita protegida**: Permita `INSERT`, `UPDATE` e `DELETE` apenas para usuários autenticados (Admin).
-   **Mensagens**: Permita `INSERT` público em `messages`, mas `SELECT` apenas para usuários autenticados.

### Exemplo de Política para Projetos:

```sql
-- Habilitar RLS
ALTER TABLE projects ENABLE ROW LEVEL SECURITY;

-- Política de Leitura Pública
CREATE POLICY "Allow public select" ON projects FOR SELECT USING (true);

-- Política de Escrita para Admin
CREATE POLICY "Allow admin all" ON projects FOR ALL TO authenticated USING (true);
```

## Storage

Crie os seguintes buckets no Supabase Storage e defina-os como **Públicos**:

1.  `projects` - Para armazenar capas e screenshots dos projetos.
2.  `certificates` - Para armazenar os arquivos de certificado.
3.  `avatars` - Para a imagem de perfil.
