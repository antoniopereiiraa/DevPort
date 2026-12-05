import React, { createContext, useContext, useEffect, useState } from 'react';

export type Language = 'pt' | 'en' | 'es';

const HTML_LANG_MAP: Record<Language, string> = {
  pt: 'pt-BR',
  en: 'en',
  es: 'es',
};

function detectInitialLanguage(): Language {
  if (typeof window === 'undefined') return 'pt';

  const saved = window.localStorage.getItem('lang');
  if (saved === 'pt' || saved === 'en' || saved === 'es') {
    return saved;
  }

  const candidates = navigator.languages?.length ? navigator.languages : [navigator.language];
  for (const locale of candidates) {
    const base = locale?.toLowerCase().split('-')[0];
    if (base === 'pt' || base === 'en' || base === 'es') {
      return base;
    }
  }

  return 'pt';
}

export const translations = {
  pt: {
    nav: {
      home: 'Início',
      about: 'Sobre',
      projects: 'Projetos',
      certificates: 'Certificados',
      certificatesShort: 'Cert.',
      contact: 'Contato',
      talkToMe: 'Fale comigo',
      backHome: 'Voltar ao início',
      mainNav: 'Navegação principal',
      footerLinks: 'Links do rodapé',
      lightMode: 'Ativar tema claro',
      darkMode: 'Ativar tema escuro',
      languageLabel: 'Idioma',
    },
    app: {
      validatingAccess: 'Validando acesso...',
      footerTagline: 'Desenvolvedor Web Full Stack · Interfaces modernas e código limpo.',
      rightsReserved: 'Todos os direitos reservados.',
      titles: {
        home: 'Antônio Pereira | Desenvolvedor Web Full Stack',
        about: 'Sobre | Antônio Pereira',
        projects: 'Projetos | Antônio Pereira',
        certificates: 'Certificados | Antônio Pereira',
        contact: 'Contato | Antônio Pereira',
        admin: 'Admin | Antônio Pereira',
        projectDetails: 'Case Study | Antônio Pereira',
      },
    },
    home: {
      availability: 'Disponível para projetos e oportunidades',
      greeting: 'Olá, eu sou',
      headline: 'Desenvolvedor Web Full Stack focado em interfaces rápidas, código limpo e produtos reais.',
      heroSubcopy:
        'Projeto e construo aplicações web completas do layout ao banco de dados, priorizando clareza visual, performance e manutenibilidade.',
      exploreProjects: 'Explorar projetos',
      downloadResume: 'Baixar currículo',
      getInTouch: 'Entrar em contato',
      connect: 'Conecte-se:',
      aboutEyebrow: 'Sobre mim',
      aboutTitle: 'Construindo software com foco em qualidade e entrega',
      defaultAbout:
        'Desenvolvedor focado em construir aplicações web modernas, acessíveis e orientadas a resultado, unindo boa arquitetura de software e experiência do usuário.',
      aboutCta: 'Conheça minha trajetória',
      statsProjects: 'Projetos publicados',
      statsStack: 'Tecnologias na stack',
      statsSpecialtyValue: 'Full Stack Web',
      statsSpecialtyLabel: 'Especialidade principal',
      statsCourseFallback: 'Sistemas de Informação',
      statsEducationFallback: 'Formação acadêmica',
      skillsEyebrow: 'Stack técnica',
      skillsTitle: 'Tecnologias e ferramentas',
      skillsSubtitle: 'Organizadas por camada de atuação nos projetos que desenvolvo.',
      skillsEmpty: 'As tecnologias cadastradas no perfil aparecerão aqui.',
      skillCategories: {
        frontend: 'Frontend & UI',
        backend: 'Backend & APIs',
        dataTools: 'Banco de Dados & Ferramentas',
        other: 'Outras Tecnologias',
      },
      projectsEyebrow: 'Portfólio',
      projectsTitle: 'Projetos em destaque',
      viewAllProjects: 'Ver todos os projetos',
      projectsEmpty: 'Os projetos cadastrados aparecerão aqui.',
      ctaEyebrow: 'Vamos trabalhar juntos',
      ctaTitle: 'Tem um projeto em mente?',
      ctaText: 'Estou aberto a conversar sobre ideias, freelas e oportunidades como desenvolvedor.',
      ctaButton: 'Fale comigo',
      directContact: 'Contato direto',
      sendViaForm: 'Envie uma mensagem pelo formulário',
      socialLabel: 'Redes',
      socialSoon: 'Redes sociais em breve',
    },
    about: {
      eyebrow: 'Perfil profissional',
      titleStart: 'Sobre',
      titleHighlight: 'mim',
      role: 'Desenvolvedor Web Full Stack',
      courseFallback: 'Sistemas de Informação',
      location: 'Remoto · Brasil',
      availability: 'Aberto a freelas e oportunidades',
      downloadResume: 'Baixar currículo',
      trajectoryEyebrow: 'Trajetória',
      pillarsEyebrow: 'Como atuo',
      pillarsTitle: 'Pilares de entrega',
      pillars: [
        {
          title: 'Frontend moderno & responsivo',
          description: 'Interfaces rápidas com React, TypeScript e Tailwind CSS pensadas para mobile e desktop.',
        },
        {
          title: 'APIs & Banco de Dados',
          description: 'Integração completa com backends REST/GraphQL, autenticação e modelagem relacional.',
        },
        {
          title: 'Código limpo & manutenível',
          description: 'Componentização clara, tipagem estática e foco em performance e acessibilidade.',
        },
      ],
      skillsEyebrow: 'Conhecimentos',
      skillsTitle: 'Tecnologias e ferramentas',
    },
    projects: {
      eyebrow: 'Portfólio',
      titleStart: 'Meus',
      titleHighlight: 'projetos',
      subtitle: 'Aplicações web, estudos técnicos e soluções desenvolvidas com foco em código limpo e experiência do usuário.',
      countOf: 'de',
      countSuffix: 'projetos',
      searchPlaceholder: 'Pesquisar por título, descrição ou tecnologia...',
      featuredOnly: 'Destaques',
      clear: 'Limpar',
      all: 'Todos',
      empty: 'Nenhum projeto encontrado',
      clearFilters: 'Limpar filtros',
    },
    certificates: {
      eyebrow: 'Formação contínua',
      titleStart: 'Meus',
      titleHighlight: 'certificados',
      subtitle: 'Cursos complementares, especializações e formações técnicas que reforçam minha base em engenharia de software.',
      singular: 'certificado',
      plural: 'certificados',
      allYears: 'Todos os anos',
      viewCredential: 'Visualizar credencial',
      empty: 'Nenhum certificado encontrado',
    },
    contact: {
      eyebrow: 'Vamos conversar',
      titleStart: 'Entre em',
      titleHighlight: 'contato',
      subtitle: 'Tem algum projeto em mente, uma dúvida ou quer apenas trocar uma ideia? Mande uma mensagem!',
      infoEyebrow: 'Informações',
      infoTitle: 'Contatos diretos',
      emailLabel: 'E-mail',
      copyEmail: 'Copiar e-mail',
      statusLabel: 'Status',
      statusValue: 'Disponível para Projetos',
      linksMissing: 'Links não configurados',
      responseTime: 'Costumo responder em até 24 horas úteis. Para urgências, prefira as redes sociais.',
      nameLabel: 'Seu nome',
      namePlaceholder: 'Ex: João Silva',
      emailPlaceholder: 'joao@email.com',
      emailRequired: 'O email é obrigatório',
      emailInvalid: 'Por favor, insira um email válido',
      subjectLabel: 'Assunto',
      subjectPlaceholder: 'Ex: Proposta de Freelance',
      messageLabel: 'Sua mensagem',
      messagePlaceholder: 'Como posso te ajudar?',
      submit: 'Enviar mensagem',
      success: 'Mensagem enviada com sucesso!',
      error: 'Erro ao enviar. Tente novamente.',
    },
    projectCard: {
      noPreview: '<Sem_Preview/>',
      featured: 'Destaque',
      caseStudy: 'Case Study',
      demo: 'Demo',
      githubTitle: 'Ver código no GitHub',
    },
    projectDetail: {
      loading: 'Carregando projeto...',
      notFound: 'Projeto não encontrado',
      backToProjects: 'Voltar para projetos',
      featuredBadge: 'Case em destaque',
      caseBadge: 'Case Study',
      views: 'visualizações',
      viewDemo: 'Ver Demo',
      sourceCode: 'Código-fonte',
      overviewTitle: 'Visão geral & Contexto',
      architectureTitle: 'Arquitetura & Stack aplicada',
      architecturePrefix: 'Este projeto foi estruturado utilizando',
      architectureSuffix: ', priorizando organização modular, responsividade e experiência de uso consistente.',
      galleryTitle: 'Interface e detalhes',
      imagesLabel: 'imagens',
      zoomCapture: 'Ampliar captura',
      stackTitle: 'Stack tecnológica',
      releasedLabel: 'Lançado em',
      platformLabel: 'Plataforma',
      viewOnline: 'Ver Projeto Online',
      demoUnavailable: 'Demonstração online indisponível',
      checkScreenshots: 'Confira as capturas de tela ao lado',
      githubRepo: 'Repositório no GitHub',
      detailedPreviewAlt: 'Preview detalhado',
    },
  },
  en: {
    nav: {
      home: 'Home',
      about: 'About',
      projects: 'Projects',
      certificates: 'Certificates',
      certificatesShort: 'Certs',
      contact: 'Contact',
      talkToMe: 'Contact me',
      backHome: 'Back to home',
      mainNav: 'Main navigation',
      footerLinks: 'Footer links',
      lightMode: 'Switch to light theme',
      darkMode: 'Switch to dark theme',
      languageLabel: 'Language',
    },
    app: {
      validatingAccess: 'Validating access...',
      footerTagline: 'Full Stack Web Developer · Modern interfaces and clean code.',
      rightsReserved: 'All rights reserved.',
      titles: {
        home: 'Antônio Pereira | Full Stack Web Developer',
        about: 'About | Antônio Pereira',
        projects: 'Projects | Antônio Pereira',
        certificates: 'Certificates | Antônio Pereira',
        contact: 'Contact | Antônio Pereira',
        admin: 'Admin | Antônio Pereira',
        projectDetails: 'Case Study | Antônio Pereira',
      },
    },
    home: {
      availability: 'Available for projects & opportunities',
      greeting: "Hi, I'm",
      headline: 'Full Stack Web Developer focused on fast interfaces, clean code, and real products.',
      heroSubcopy:
        'I design and build end-to-end web applications from UI to database, prioritizing visual clarity, performance, and maintainability.',
      exploreProjects: 'Explore projects',
      downloadResume: 'Download resume',
      getInTouch: 'Get in touch',
      connect: 'Connect:',
      aboutEyebrow: 'About me',
      aboutTitle: 'Building software focused on quality and delivery',
      defaultAbout:
        'Developer focused on building modern, accessible, and results-driven web applications, combining solid software architecture with great user experience.',
      aboutCta: 'Read more about me',
      statsProjects: 'Published projects',
      statsStack: 'Technologies in stack',
      statsSpecialtyValue: 'Full Stack Web',
      statsSpecialtyLabel: 'Core specialty',
      statsCourseFallback: 'Information Systems',
      statsEducationFallback: 'Academic background',
      skillsEyebrow: 'Tech stack',
      skillsTitle: 'Technologies & tools',
      skillsSubtitle: 'Organized by layer across the projects I build.',
      skillsEmpty: 'Technologies added to your profile will appear here.',
      skillCategories: {
        frontend: 'Frontend & UI',
        backend: 'Backend & APIs',
        dataTools: 'Databases & Tools',
        other: 'Other Technologies',
      },
      projectsEyebrow: 'Portfolio',
      projectsTitle: 'Featured projects',
      viewAllProjects: 'View all projects',
      projectsEmpty: 'Published projects will appear here.',
      ctaEyebrow: "Let's work together",
      ctaTitle: 'Have a project in mind?',
      ctaText: "I'm open to discussing ideas, freelance work, and developer opportunities.",
      ctaButton: 'Contact me',
      directContact: 'Direct contact',
      sendViaForm: 'Send a message via form',
      socialLabel: 'Socials',
      socialSoon: 'Social links coming soon',
    },
    about: {
      eyebrow: 'Professional profile',
      titleStart: 'About',
      titleHighlight: 'me',
      role: 'Full Stack Web Developer',
      courseFallback: 'Information Systems',
      location: 'Remote · Brazil',
      availability: 'Open to freelance & full-time roles',
      downloadResume: 'Download resume',
      trajectoryEyebrow: 'Background',
      pillarsEyebrow: 'How I work',
      pillarsTitle: 'Core delivery pillars',
      pillars: [
        {
          title: 'Modern & responsive frontend',
          description: 'Fast interfaces with React, TypeScript, and Tailwind CSS crafted for mobile and desktop.',
        },
        {
          title: 'APIs & Databases',
          description: 'End-to-end integration with REST/GraphQL backends, authentication, and relational modeling.',
        },
        {
          title: 'Clean & maintainable code',
          description: 'Clear component architecture, static typing, and focus on performance and accessibility.',
        },
      ],
      skillsEyebrow: 'Skills',
      skillsTitle: 'Technologies & tools',
    },
    projects: {
      eyebrow: 'Portfolio',
      titleStart: 'My',
      titleHighlight: 'projects',
      subtitle: 'Web applications, technical case studies, and solutions built with clean code and user experience in mind.',
      countOf: 'of',
      countSuffix: 'projects',
      searchPlaceholder: 'Search by title, description, or technology...',
      featuredOnly: 'Featured',
      clear: 'Clear',
      all: 'All',
      empty: 'No projects found',
      clearFilters: 'Clear filters',
    },
    certificates: {
      eyebrow: 'Continuous learning',
      titleStart: 'My',
      titleHighlight: 'certificates',
      subtitle: 'Complementary courses, specializations, and technical training reinforcing my software engineering foundation.',
      singular: 'certificate',
      plural: 'certificates',
      allYears: 'All years',
      viewCredential: 'View credential',
      empty: 'No certificates found',
    },
    contact: {
      eyebrow: "Let's talk",
      titleStart: 'Get in',
      titleHighlight: 'touch',
      subtitle: 'Have a project in mind, a question, or just want to connect? Send me a message!',
      infoEyebrow: 'Information',
      infoTitle: 'Direct contacts',
      emailLabel: 'Email',
      copyEmail: 'Copy email',
      statusLabel: 'Status',
      statusValue: 'Available for Projects',
      linksMissing: 'Links not configured',
      responseTime: 'I usually reply within 24 business hours. For urgent matters, reach out via social links.',
      nameLabel: 'Your name',
      namePlaceholder: 'e.g. John Doe',
      emailPlaceholder: 'john@email.com',
      emailRequired: 'Email is required',
      emailInvalid: 'Please enter a valid email address',
      subjectLabel: 'Subject',
      subjectPlaceholder: 'e.g. Freelance Proposal',
      messageLabel: 'Your message',
      messagePlaceholder: 'How can I help you?',
      submit: 'Send message',
      success: 'Message sent successfully!',
      error: 'Error sending message. Please try again.',
    },
    projectCard: {
      noPreview: '<No_Preview/>',
      featured: 'Featured',
      caseStudy: 'Case Study',
      demo: 'Live Demo',
      githubTitle: 'View code on GitHub',
    },
    projectDetail: {
      loading: 'Loading project...',
      notFound: 'Project not found',
      backToProjects: 'Back to projects',
      featuredBadge: 'Featured Case',
      caseBadge: 'Case Study',
      views: 'views',
      viewDemo: 'Live Demo',
      sourceCode: 'Source Code',
      overviewTitle: 'Overview & Context',
      architectureTitle: 'Architecture & Stack',
      architecturePrefix: 'This project was built with',
      architectureSuffix: ', prioritizing modular architecture, responsiveness, and consistent user experience.',
      galleryTitle: 'Interface & screenshots',
      imagesLabel: 'images',
      zoomCapture: 'Zoom screenshot',
      stackTitle: 'Tech stack',
      releasedLabel: 'Released',
      platformLabel: 'Platform',
      viewOnline: 'View Live Project',
      demoUnavailable: 'Live demo unavailable',
      checkScreenshots: 'Check the screenshots on the left',
      githubRepo: 'GitHub Repository',
      detailedPreviewAlt: 'Detailed preview',
    },
  },
  es: {
    nav: {
      home: 'Inicio',
      about: 'Sobre mí',
      projects: 'Proyectos',
      certificates: 'Certificados',
      certificatesShort: 'Cert.',
      contact: 'Contacto',
      talkToMe: 'Hablemos',
      backHome: 'Volver al inicio',
      mainNav: 'Navegación principal',
      footerLinks: 'Enlaces del pie de página',
      lightMode: 'Activar tema claro',
      darkMode: 'Activar tema oscuro',
      languageLabel: 'Idioma',
    },
    app: {
      validatingAccess: 'Validando acceso...',
      footerTagline: 'Desarrollador Web Full Stack · Interfaces modernas y código limpio.',
      rightsReserved: 'Todos los derechos reservados.',
      titles: {
        home: 'Antônio Pereira | Desarrollador Web Full Stack',
        about: 'Sobre mí | Antônio Pereira',
        projects: 'Proyectos | Antônio Pereira',
        certificates: 'Certificados | Antônio Pereira',
        contact: 'Contacto | Antônio Pereira',
        admin: 'Admin | Antônio Pereira',
        projectDetails: 'Case Study | Antônio Pereira',
      },
    },
    home: {
      availability: 'Disponible para proyectos y oportunidades',
      greeting: 'Hola, soy',
      headline: 'Desarrollador Web Full Stack enfocado en interfaces rápidas, código limpio y productos reales.',
      heroSubcopy:
        'Diseño y construyo aplicaciones web completas del layout a la base de datos, priorizando claridad visual, rendimiento y mantenibilidad.',
      exploreProjects: 'Explorar proyectos',
      downloadResume: 'Descargar currículum',
      getInTouch: 'Ponerse en contacto',
      connect: 'Conecta:',
      aboutEyebrow: 'Sobre mí',
      aboutTitle: 'Construyendo software con enfoque en calidad y entrega',
      defaultAbout:
        'Desarrollador enfocado en crear aplicaciones web modernas, accesibles y orientadas a resultados, uniendo buena arquitectura de software y experiencia de usuario.',
      aboutCta: 'Conoce mi trayectoria',
      statsProjects: 'Proyectos publicados',
      statsStack: 'Tecnologías en el stack',
      statsSpecialtyValue: 'Full Stack Web',
      statsSpecialtyLabel: 'Especialidad principal',
      statsCourseFallback: 'Sistemas de Información',
      statsEducationFallback: 'Formación académica',
      skillsEyebrow: 'Stack técnico',
      skillsTitle: 'Tecnologías y herramientas',
      skillsSubtitle: 'Organizadas por capa de actuación en los proyectos que desarrollo.',
      skillsEmpty: 'Las tecnologías registradas en el perfil aparecerán aquí.',
      skillCategories: {
        frontend: 'Frontend & UI',
        backend: 'Backend & APIs',
        dataTools: 'Bases de Datos & Herramientas',
        other: 'Otras Tecnologías',
      },
      projectsEyebrow: 'Portafolio',
      projectsTitle: 'Proyectos destacados',
      viewAllProjects: 'Ver todos los proyectos',
      projectsEmpty: 'Los proyectos publicados aparecerán aquí.',
      ctaEyebrow: 'Trabajemos juntos',
      ctaTitle: '¿Tienes un proyecto en mente?',
      ctaText: 'Estoy abierto a conversar sobre ideas, trabajos freelance y oportunidades como desarrollador.',
      ctaButton: 'Hablemos',
      directContact: 'Contacto directo',
      sendViaForm: 'Envía un mensaje por el formulario',
      socialLabel: 'Redes',
      socialSoon: 'Redes sociales próximamente',
    },
    about: {
      eyebrow: 'Perfil profesional',
      titleStart: 'Sobre',
      titleHighlight: 'mí',
      role: 'Desarrollador Web Full Stack',
      courseFallback: 'Sistemas de Información',
      location: 'Remoto · Brasil',
      availability: 'Abierto a freelance y oportunidades',
      downloadResume: 'Descargar currículum',
      trajectoryEyebrow: 'Trayectoria',
      pillarsEyebrow: 'Cómo trabajo',
      pillarsTitle: 'Pilares de entrega',
      pillars: [
        {
          title: 'Frontend moderno y responsivo',
          description: 'Interfaces rápidas con React, TypeScript y Tailwind CSS pensadas para móvil y escritorio.',
        },
        {
          title: 'APIs y Bases de Datos',
          description: 'Integración completa con backends REST/GraphQL, autenticación y modelado relacional.',
        },
        {
          title: 'Código limpio y mantenible',
          description: 'Componentización clara, tipado estático y enfoque en rendimiento y accesibilidad.',
        },
      ],
      skillsEyebrow: 'Conocimientos',
      skillsTitle: 'Tecnologías y herramientas',
    },
    projects: {
      eyebrow: 'Portafolio',
      titleStart: 'Mis',
      titleHighlight: 'proyectos',
      subtitle: 'Aplicaciones web, estudios técnicos y soluciones desarrolladas con enfoque en código limpio y experiencia de usuario.',
      countOf: 'de',
      countSuffix: 'proyectos',
      searchPlaceholder: 'Buscar por título, descripción o tecnología...',
      featuredOnly: 'Destacados',
      clear: 'Limpiar',
      all: 'Todos',
      empty: 'No se encontraron proyectos',
      clearFilters: 'Limpiar filtros',
    },
    certificates: {
      eyebrow: 'Formación continua',
      titleStart: 'Mis',
      titleHighlight: 'certificados',
      subtitle: 'Cursos complementarios, especializaciones y formación técnica que refuerzan mi base en ingeniería de software.',
      singular: 'certificado',
      plural: 'certificados',
      allYears: 'Todos los años',
      viewCredential: 'Ver credencial',
      empty: 'No se encontraron certificados',
    },
    contact: {
      eyebrow: 'Conversemos',
      titleStart: 'Ponte en',
      titleHighlight: 'contacto',
      subtitle: '¿Tienes algún proyecto en mente, una duda o simplemente quieres saludar? ¡Envíame un mensaje!',
      infoEyebrow: 'Información',
      infoTitle: 'Contactos directos',
      emailLabel: 'Correo',
      copyEmail: 'Copiar correo',
      statusLabel: 'Estado',
      statusValue: 'Disponible para Proyectos',
      linksMissing: 'Enlaces no configurados',
      responseTime: 'Suelo responder en hasta 24 horas hábiles. Para urgencias, usa las redes sociales.',
      nameLabel: 'Tu nombre',
      namePlaceholder: 'Ej: Juan Pérez',
      emailPlaceholder: 'juan@email.com',
      emailRequired: 'El correo es obligatorio',
      emailInvalid: 'Por favor, ingresa un correo válido',
      subjectLabel: 'Asunto',
      subjectPlaceholder: 'Ej: Propuesta Freelance',
      messageLabel: 'Tu mensaje',
      messagePlaceholder: '¿Cómo puedo ayudarte?',
      submit: 'Enviar mensaje',
      success: '¡Mensaje enviado con éxito!',
      error: 'Error al enviar. Inténtalo de nuevo.',
    },
    projectCard: {
      noPreview: '<Sin_Preview/>',
      featured: 'Destacado',
      caseStudy: 'Case Study',
      demo: 'Demo',
      githubTitle: 'Ver código en GitHub',
    },
    projectDetail: {
      loading: 'Cargando proyecto...',
      notFound: 'Proyecto no encontrado',
      backToProjects: 'Volver a proyectos',
      featuredBadge: 'Caso destacado',
      caseBadge: 'Case Study',
      views: 'visualizaciones',
      viewDemo: 'Ver Demo',
      sourceCode: 'Código fuente',
      overviewTitle: 'Visión general y Contexto',
      architectureTitle: 'Arquitectura y Stack aplicado',
      architecturePrefix: 'Este proyecto fue estructurado utilizando',
      architectureSuffix: ', priorizando organización modular, responsividad y experiencia de uso consistente.',
      galleryTitle: 'Interfaz y detalles',
      imagesLabel: 'imágenes',
      zoomCapture: 'Ampliar captura',
      stackTitle: 'Stack tecnológico',
      releasedLabel: 'Lanzado en',
      platformLabel: 'Plataforma',
      viewOnline: 'Ver Proyecto Online',
      demoUnavailable: 'Demo en línea no disponible',
      checkScreenshots: 'Revisa las capturas de pantalla',
      githubRepo: 'Repositorio en GitHub',
      detailedPreviewAlt: 'Vista previa detallada',
    },
  },
} as const;

type TranslationDictionary = (typeof translations)['pt'];

interface LanguageContextValue {
  language: Language;
  setLanguage: (lang: Language) => void;
  t: TranslationDictionary;
}

const LanguageContext = createContext<LanguageContextValue | null>(null);

export const LanguageProvider: React.FC<{ children: React.ReactNode }> = ({ children }) => {
  const [language, setLanguageState] = useState<Language>(detectInitialLanguage);

  useEffect(() => {
    document.documentElement.lang = HTML_LANG_MAP[language];
  }, [language]);

  const setLanguage = (nextLang: Language) => {
    setLanguageState(nextLang);
    window.localStorage.setItem('lang', nextLang);
  };

  return (
    <LanguageContext.Provider value={{ language, setLanguage, t: translations[language] as TranslationDictionary }}>
      {children}
    </LanguageContext.Provider>
  );
};

export function useLanguage(): LanguageContextValue {
  const context = useContext(LanguageContext);
  if (!context) {
    throw new Error('useLanguage must be used within LanguageProvider');
  }
  return context;
}

export function getLocalizedText<T extends { translations?: Record<string, any> | null }>(
  item: T | null | undefined,
  field: keyof T & string,
  language: Language,
  fallback = ''
): string {
  if (!item) return fallback;
  if (language !== 'pt') {
    const translated = item.translations?.[language]?.[field];
    if (typeof translated === 'string' && translated.trim()) {
      return translated;
    }
  }
  const base = item[field];
  return typeof base === 'string' && base.trim() ? base : fallback;
}
