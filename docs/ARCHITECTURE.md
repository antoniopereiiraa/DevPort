# Arquitetura do Projeto

Este documento descreve a estrutura técnica e as decisões de design do **DevPort**.

## Visão Geral

O DevPort é uma aplicação full-stack moderna construída com **React 19** e **Vite**. Ele utiliza o **Supabase** como uma solução de Backend-as-a-Service (BaaS) para gerenciar o banco de dados, autenticação e armazenamento de arquivos.

## Stack Tecnológica

- **Frontend**: React 19, TypeScript, Tailwind CSS (se aplicável), Lucide React (ícones).
- **Build Tool**: Vite.
- **Backend/Database**: Supabase (PostgreSQL).
- **Autenticação**: Supabase Auth.
- **Storage**: Supabase Storage (para imagens de projetos e certificados).

## Estrutura de Diretórios

```text
/
├── components/          # Componentes React reutilizáveis (Navbar, Cards, Modais)
├── docs/               # Documentação técnica do projeto
├── lib/                # Configurações de bibliotecas externas (Supabase client)
├── pages/              # Componentes de página (Home, About, Admin, etc.)
├── services/           # Lógica de comunicação com a API/Banco de Dados
├── types.ts            # Definições de interfaces TypeScript
├── App.tsx             # Componente raiz e roteamento
└── index.tsx           # Ponto de entrada da aplicação
```

## Fluxo de Dados

1.  **Serviços**: O arquivo `services/database.ts` centraliza todas as chamadas ao Supabase.
2.  **Estado**: A aplicação utiliza hooks nativos do React para gerenciamento de estado local.
3.  **Admin**: A área administrativa permite CRUD completo de projetos, experiências e certificados, protegida por autenticação do Supabase.

## Decisões de Design

-   **Modularidade**: Componentes são separados de páginas para facilitar a manutenção.
-   **Segurança**: O uso de Row Level Security (RLS) no Supabase garante que apenas administradores autenticados possam modificar dados sensíveis.
-   **Performance**: Vite é utilizado para garantir tempos de carregamento rápidos e uma experiência de desenvolvimento fluida.
