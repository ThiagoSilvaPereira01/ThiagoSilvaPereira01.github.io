export type CategoriaStack =
  | "Back-end"
  | "Front-end"
  | "Banco de Dados"
  | "DevOps & Ferramentas";

export interface Tecnologia {
  slug: string;
  nome: string;
  categoria: CategoriaStack;
  resumo: string;
  comoUso: string;
  projetos: string[];
}

export const categoriasOrdem: { id: string; nome: CategoriaStack }[] = [
  { id: "back-end", nome: "Back-end" },
  { id: "front-end", nome: "Front-end" },
  { id: "banco-de-dados", nome: "Banco de Dados" },
  { id: "devops-ferramentas", nome: "DevOps & Ferramentas" },
];

export const stack: Tecnologia[] = [
  {
    slug: "csharp-dotnet",
    nome: "C# / .NET",
    categoria: "Back-end",
    resumo: "APIs REST em ASP.NET Core (.NET 8 e .NET 10) e Clean Architecture.",
    comoUso:
      "Uso diariamente no estágio no BNE para criar e manter APIs corporativas (Delfos, SnackPay e AccessManager), estruturando camadas Domain, Application, Infrastructure e API com injeção de dependência, JWT, OAuth e SignalR.",
    projetos: ["delfos", "snackpay", "accessmanager"],
  },
  {
    slug: "ef-core-dapper",
    nome: "EF Core & Dapper",
    categoria: "Back-end",
    resumo: "Acesso a dados tipado e consultas SQL otimizadas.",
    comoUso:
      "Uso Entity Framework Core em fluxos transacionais e Dapper em consultas analíticas e relatórios comerciais onde performance e controle fino de SQL são prioritários.",
    projetos: ["delfos", "snackpay"],
  },
  {
    slug: "signalr",
    nome: "SignalR",
    categoria: "Back-end",
    resumo: "Comunicação em tempo real entre back-end .NET e front-end React.",
    comoUso:
      "Utilizado na integração de atendimento em tempo real do Delfos, conectando hubs ASP.NET Core ao cliente Next.js via proxy reverso.",
    projetos: ["delfos"],
  },
  {
    slug: "xunit",
    nome: "xUnit",
    categoria: "Back-end",
    resumo: "Testes automatizados em .NET.",
    comoUso:
      "Utilizado na suíte de testes do Delfos para validar regras de negócio, fluxos de relatórios e segurança de endpoints.",
    projetos: ["delfos"],
  },
  {
    slug: "react-nextjs",
    nome: "React & Next.js",
    categoria: "Front-end",
    resumo: "Aplicações web modernas com App Router, SSR e exportação estática.",
    comoUso:
      "Base das interfaces do Delfos, SnackPay, AccessManager, Acesso Único e deste portfólio. Estruturo componentes reutilizáveis, consumo de APIs, autenticação por cookie HttpOnly e interfaces responsivas.",
    projetos: ["delfos", "snackpay", "accessmanager", "acesso-unico", "atelier"],
  },
  {
    slug: "typescript",
    nome: "TypeScript",
    categoria: "Front-end",
    resumo: "Tipagem estática no front-end e em projetos full stack.",
    comoUso:
      "Padrão em todos os projetos web recentes (Next.js, Vite/React e Expo), integrado com Zod e Prisma para contratos seguros entre API e interface.",
    projetos: ["delfos", "snackpay", "accessmanager", "acesso-unico", "atelier"],
  },
  {
    slug: "tailwind-zod",
    nome: "Tailwind CSS & Zod",
    categoria: "Front-end",
    resumo: "Estilização consistente e validação de formulários/contratos.",
    comoUso:
      "Uso Tailwind CSS (junto a Radix UI) para interfaces sóbrias e responsivas, e Zod + React Hook Form para validação de dados em tempo de execução.",
    projetos: ["delfos", "snackpay", "accessmanager", "acesso-unico"],
  },
  {
    slug: "flutter-dart",
    nome: "Flutter / Dart",
    categoria: "Front-end",
    resumo: "Desenvolvimento mobile multiplataforma.",
    comoUso:
      "Utilizado no aplicativo pessoal Lotus de controle financeiro pessoal em Dark Mode, integrado com Firebase.",
    projetos: ["lotus"],
  },
  {
    slug: "sql-server-postgresql",
    nome: "SQL Server & PostgreSQL",
    categoria: "Banco de Dados",
    resumo: "Modelagem relacional, consultas otimizadas e manutenção de dados.",
    comoUso:
      "SQL Server nos relatórios comerciais do Delfos e PostgreSQL no AccessManager, SnackPay e Acesso Único (com Prisma ORM).",
    projetos: ["delfos", "snackpay", "accessmanager", "acesso-unico"],
  },
  {
    slug: "firebase-mysql",
    nome: "Firebase & MySQL",
    categoria: "Banco de Dados",
    resumo: "Sincronização em nuvem, autenticação e bancos relacionais.",
    comoUso:
      "Firebase (Auth, Firestore e Hosting) no Atelier e no Lotus; MySQL com PHP/MVC no projeto acadêmico TechStore Admin.",
    projetos: ["atelier", "lotus", "techstore-admin"],
  },
  {
    slug: "docker-aks",
    nome: "Docker & AKS (Kubernetes)",
    categoria: "DevOps & Ferramentas",
    resumo: "Empacotamento em containers e contato prático com deploys em AKS.",
    comoUso:
      "No estágio atuo na manutenção de Dockerfiles (incluindo pinagem de imagens por SHA-256) e ajustes de manifestos/NetworkPolicies no Azure Kubernetes Service (AKS). Em paralelo, sigo trilha de estudos focada em DevOps.",
    projetos: ["delfos", "snackpay", "accessmanager"],
  },
  {
    slug: "git-azure-devops",
    nome: "Git, GitHub & Azure DevOps",
    categoria: "DevOps & Ferramentas",
    resumo: "Versionamento, code review, Scrum e automação com GitHub Actions.",
    comoUso:
      "Fluxo diário com branches, pull requests e Scrum no Azure DevOps (BNE), além de GitHub Actions para publicação automática deste portfólio no GitHub Pages.",
    projetos: ["delfos", "snackpay", "accessmanager", "acesso-unico", "atelier"],
  },
];
