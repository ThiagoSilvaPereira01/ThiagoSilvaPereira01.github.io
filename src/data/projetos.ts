export interface Projeto {
  slug: string;
  nome: string;
  visibilidade: "Interno (BNE)" | "Público" | "Acadêmico (Equipe)";
  tipo: string;
  periodo: string;
  destaque: boolean;
  resumo: string;
  problema: string;
  solucao: string[];
  destaquesTecnicos: string[];
  stackSlugs: string[];
  stackNomes: string[];
  repoUrl?: string;
  nota?: string;
}

export const projetos: Projeto[] = [
  {
    slug: "delfos",
    nome: "Delfos — Inteligência Comercial e Atendimento",
    visibilidade: "Interno (BNE)",
    tipo: "Sistema Corporativo Full Stack",
    periodo: "11/2026 – atual",
    destaque: true,
    resumo:
      "Sistema interno de atendimento e inteligência comercial do BNE em .NET 10 e Next.js, com módulos em tempo real, relatórios SQL otimizados e endurecimento de segurança.",
    problema:
      "Modernizar a operação comercial, gestão de carteiras e atendimento em uma plataforma única, com desempenho consistente em relatórios pesados e padrões rigorosos de segurança.",
    solucao: [
      "Evolução full stack da API em .NET 10 (Clean Architecture) e interface em Next.js/React/TypeScript.",
      "Integração de módulos de atendimento em tempo real via SignalR e proxy reverso.",
      "Construção de módulos administrativos de parâmetros e gestão de registros restritos por perfil (RBAC).",
      "Otimização de consultas SQL em relatórios comerciais e correção de erros 500/503 em produção.",
      "Endurecimento de segurança: sessões com cookies HttpOnly, CSP com nonce dinâmico, pinagem de imagens Docker por SHA-256 e ajustes de NetworkPolicy no AKS.",
    ],
    destaquesTecnicos: [
      ".NET 10 em Clean Architecture (Domain, Application, Infrastructure, API e Tests)",
      "65 endpoints ASP.NET Core e suíte com 109 testes xUnit no back-end + 26 testes no front-end",
      "Dapper + Entity Framework Core sobre SQL Server, SignalR, Docker e Kubernetes (AKS)",
    ],
    stackSlugs: [
      "csharp-dotnet",
      "ef-core-dapper",
      "signalr",
      "xunit",
      "react-nextjs",
      "typescript",
      "tailwind-zod",
      "sql-server-postgresql",
      "docker-aks",
      "git-azure-devops",
    ],
    stackNomes: [".NET 10", "C#", "Next.js", "TypeScript", "SQL Server", "SignalR", "xUnit", "Docker"],
    nota: "Repositório interno da empresa (Azure DevOps). Código-fonte e telas internas não são públicos por confidencialidade.",
  },
  {
    slug: "snackpay",
    nome: "SnackPay — Autoatendimento com Biometria Facial",
    visibilidade: "Interno (BNE)",
    tipo: "Sistema Corporativo Full Stack",
    periodo: "07/2026 – 11/2026",
    destaque: true,
    resumo:
      "Sistema de autoatendimento (honest market) para cantina corporativa, onde implementei do zero o reconhecimento facial com detecção de vivacidade (anti-spoofing).",
    problema:
      "Agilizar a identificação de colaboradores no totem/tablet de autoatendimento sem depender de digitação manual, mantendo proteção contra fraudes por foto ou tela de celular.",
    solucao: [
      "Implementação completa do fluxo de reconhecimento facial integrando front-end Next.js/React e API .NET 8.",
      "Desenvolvimento de motor de liveness passivo e calibração de anti-spoofing (incluindo detecção de moldura de tela via FaceMesh e trava de distância).",
      "Criação do painel administrativo de gestão biométrica e fluxo de modo visitante.",
      "Integração de autenticação com Google OAuth e ajustes de responsividade para uso em tablet.",
    ],
    destaquesTecnicos: [
      "API em .NET 8 (54 rotas ASP.NET Core) com Entity Framework Core, PostgreSQL e SQL Server",
      "Front-end em Next.js, React, TypeScript, Tailwind CSS, Radix UI, React Query e Zod",
      "Autenticação JWT/Google OAuth e empacotamento em Docker",
    ],
    stackSlugs: [
      "csharp-dotnet",
      "ef-core-dapper",
      "react-nextjs",
      "typescript",
      "tailwind-zod",
      "sql-server-postgresql",
      "docker-aks",
      "git-azure-devops",
    ],
    stackNomes: [".NET 8", "C#", "Next.js", "TypeScript", "EF Core", "PostgreSQL", "React Query", "Docker"],
    nota: "Repositório interno da empresa (Azure DevOps). Descrição em alto nível autorizada, sem exposição de código ou prints internos.",
  },
  {
    slug: "accessmanager",
    nome: "AccessManager — Autenticação Centralizada e RBAC",
    visibilidade: "Interno (BNE)",
    tipo: "Sistema Corporativo Full Stack",
    periodo: "08/2026 – 11/2026",
    destaque: true,
    resumo:
      "Plataforma centralizada de autenticação, SSO com Google e controle de acesso por perfis e permissões consumida por outros sistemas internos do BNE.",
    problema:
      "Unificar login, perfis de acesso e permissões em um serviço central, evitando duplicação de lógica de segurança entre os sistemas internos.",
    solucao: [
      "Desenvolvimento de módulos de perfis, permissões e integração de Google SSO/OAuth no back-end (.NET 8) e painel administrativo (Next.js).",
      "Evolução da biblioteca client (.NET) e documentação para integração com sistemas consumidores como o SnackPay.",
      "Ajustes de pipeline e manifestos de deploy no AKS.",
    ],
    destaquesTecnicos: [
      "30 rotas ASP.NET Core em .NET 8 com PostgreSQL, JWT e Swagger/OpenAPI",
      "Pacote client reutilizável para outros projetos .NET da empresa",
      "Containerização com Docker e deploy em AKS",
    ],
    stackSlugs: [
      "csharp-dotnet",
      "react-nextjs",
      "typescript",
      "tailwind-zod",
      "sql-server-postgresql",
      "docker-aks",
      "git-azure-devops",
    ],
    stackNomes: [".NET 8", "C#", "Next.js", "TypeScript", "PostgreSQL", "JWT / OAuth", "Docker"],
    nota: "Repositório interno da empresa (Azure DevOps).",
  },
  {
    slug: "acesso-unico",
    nome: "Acesso Único — Autenticação RBAC e 2FA",
    visibilidade: "Público",
    tipo: "Projeto Pessoal Full Stack",
    periodo: "12/2026",
    destaque: true,
    resumo:
      "Sistema completo de autenticação única e controle de acesso baseado em papéis (RBAC em 3 níveis) com Next.js, TypeScript, Prisma, PostgreSQL e 2FA.",
    problema:
      "Construir uma base pública de autenticação segura sem depender de serviços fechados, aplicando boas práticas reais de criptografia de senha, gestão de sessão e controle de papéis.",
    solucao: [
      "Hierarquia RBAC com 3 níveis (Super Admin, Admin e Usuário) e validação de dados com Zod.",
      "Hash de senhas com scrypt + salt aleatório e comparação em tempo constante (timingSafeEqual).",
      "Sessões com tokens opacos armazenados como hash SHA-256 no banco e cookies HttpOnly/SameSite=Lax, com revogação por dispositivo ou global.",
      "Autenticação em dois fatores (2FA) com geração de QR Code e persistência via Prisma + PostgreSQL.",
    ],
    destaquesTecnicos: [
      "Next.js + TypeScript + Prisma ORM + PostgreSQL + Zod",
      "Criptografia nativa (scrypt / SHA-256) e 2FA com QR Code",
      "Arquitetura pronta para deploy em Vercel + Supabase",
    ],
    stackSlugs: ["react-nextjs", "typescript", "tailwind-zod", "sql-server-postgresql", "git-azure-devops"],
    stackNomes: ["Next.js", "TypeScript", "Prisma", "PostgreSQL", "Zod", "2FA / RBAC"],
    repoUrl: "https://github.com/ThiagoSilvaPereira01/acess",
  },
  {
    slug: "atelier",
    nome: "Atelier — Aplicativo Multiplataforma de Rotina",
    visibilidade: "Público",
    tipo: "Projeto Pessoal Multiplataforma",
    periodo: "11/2026",
    destaque: true,
    resumo:
      "Aplicativo de organização de rotina empacotado para Web, Desktop Windows (Electron) e Mobile Android (Capacitor), com sincronização em nuvem no Firebase.",
    problema:
      "Manter uma única base de código React/TypeScript capaz de rodar no navegador, como instalador nativo Windows (.exe) e como aplicativo Android, sincronizando dados em tempo real.",
    solucao: [
      "Interface construída em React, TypeScript e Vite com foco em simplicidade de uso diário.",
      "Autenticação com conta Google e e-mail/senha + sincronização em nuvem via Firebase.",
      "Empacotamento desktop Windows (.exe) com Electron e build mobile Android com Capacitor.",
    ],
    destaquesTecnicos: [
      "Base única React + TypeScript + Vite para 3 plataformas (Web, Windows e Android)",
      "Electron + Capacitor + Firebase Auth e Firestore",
    ],
    stackSlugs: ["react-nextjs", "typescript", "firebase-mysql", "git-azure-devops"],
    stackNomes: ["React", "TypeScript", "Vite", "Firebase", "Electron", "Capacitor"],
    repoUrl: "https://github.com/ThiagoSilvaPereira01/Atelier",
  },
  {
    slug: "lotus",
    nome: "Lotus — Controle Financeiro Pessoal",
    visibilidade: "Público",
    tipo: "Projeto Pessoal Mobile",
    periodo: "12/2026",
    destaque: false,
    resumo:
      "Aplicativo mobile em Flutter e Dark Mode para controle financeiro pessoal 100% manual e privado, sem integração bancária ou leitura de SMS.",
    problema:
      "Oferecer controle rápido de receitas e despesas com privacidade total, sem exigir acesso a contas bancárias.",
    solucao: [
      "Desenvolvimento completo em Flutter/Dart com identidade visual própria em Dark Mode.",
      "Integração com Firebase e regras de segurança no Firestore.",
    ],
    destaquesTecnicos: [
      "Flutter / Dart multiplataforma",
      "Firebase Functions e Firestore Rules",
    ],
    stackSlugs: ["flutter-dart", "firebase-mysql", "git-azure-devops"],
    stackNomes: ["Flutter", "Dart", "Firebase"],
    repoUrl: "https://github.com/ThiagoSilvaPereira01/LOTUS",
  },
  {
    slug: "techstore-admin",
    nome: "TechStore Admin — Gestão de Loja Virtual",
    visibilidade: "Acadêmico (Equipe)",
    tipo: "Projeto Acadêmico (ADS)",
    periodo: "11/2026",
    destaque: false,
    resumo:
      "Painel administrativo CRUD desenvolvido em equipe na disciplina de Linguagem e Técnicas de Programação (ADS), usando PHP, MySQL e arquitetura MVC.",
    problema:
      "Praticar arquitetura MVC pura sem framework e persistência relacional em um sistema completo de gestão de produtos, departamentos e estoque.",
    solucao: [
      "Desenvolvido em equipe (5 integrantes de ADS) com separação clara entre Models, Views e Controllers em PHP.",
      "Modelagem relacional em MySQL com script SQL versionado no repositório.",
    ],
    destaquesTecnicos: [
      "PHP puro em arquitetura MVC + MySQL + HTML5/CSS3",
      "Trabalho colaborativo em equipe acadêmica",
    ],
    stackSlugs: ["firebase-mysql", "git-azure-devops"],
    stackNomes: ["PHP", "MySQL", "MVC", "HTML5", "CSS3"],
    repoUrl: "https://github.com/ThiagoSilvaPereira01/trabalho-flores-Desenvolvimento-de-um-Sistema-CRUD",
  },
];
