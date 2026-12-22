export const en = {
  nav: {
    inicio: "Home",
    projetos: "Projects",
    stack: "Stack",
    contribuicoes: "Contributions",
    curriculo: "Resume (PDF)",
  },
  hero: {
    badge: "Software Development Intern @ BNE · Curitiba, PR",
    cargo: "Full Stack Developer",
    subcargo: "React / Next.js / TypeScript · C# / .NET · Studying DevOps",
    resumo:
      "Software Development Intern at BNE and Systems Analysis and Development student (UniCesumar). I build end-to-end corporate web systems with C#/.NET, Next.js, React, TypeScript, and SQL, with hands-on experience maintaining Dockerfiles and AKS manifests while growing into DevOps.",
    ctaProjetos: "View projects",
    ctaCv: "Download Resume",
  },
  secoes: {
    oQueFaco: "What I do",
    projetosDestaque: "Featured projects",
    verTodosProjetos: "View all projects",
    stackPrincipal: "Core stack",
    verStackCompleta: "Explore full stack",
    experiencia: "Experience & Education",
    contribuicoes: "Verified activity",
    verContribuicoes: "View details",
    contato: "Get in touch",
    contatoTexto:
      "Open to conversations about Junior Full Stack roles in Curitiba (on-site/hybrid) and DevOps initiatives.",
  },
  pilares: [
    {
      titulo: "Back-end & APIs (.NET)",
      descricao:
        "Design and maintenance of REST APIs in C# and ASP.NET Core (.NET 8 and .NET 10), Clean Architecture, Entity Framework Core, Dapper, JWT/OAuth authentication, and real-time communication with SignalR.",
    },
    {
      titulo: "Front-end & Product (React / Next.js)",
      descricao:
        "Modern web interfaces in Next.js, React, and TypeScript using Tailwind CSS, Zod validation, React Query, and prior UX/UI Design background.",
    },
    {
      titulo: "Security, Containers & DevOps Track",
      descricao:
        "Application hardening (HttpOnly cookies, CSP, RBAC, facial anti-spoofing), hands-on maintenance of Dockerfiles and Kubernetes (AKS) manifests at work, plus ongoing studies in Linux, Docker, CI/CD, and Cloud.",
    },
  ],
  projetos: {
    delfos: {
      nome: "Delfos — Commercial Intelligence & Support",
      tipo: "Corporate Full Stack System",
      resumo:
        "Internal commercial intelligence and customer support platform at BNE built with .NET 10 and Next.js, featuring real-time SignalR modules, optimized SQL reports, and security hardening.",
      problema:
        "Modernize sales operations, portfolio management, and support in a unified platform while keeping heavy reporting fast and enforcing strict security controls.",
      solucao: [
        "End-to-end development across the .NET 10 API (Clean Architecture) and Next.js/React/TypeScript interface.",
        "Real-time support integration using SignalR and reverse proxy routing.",
        "Role-based (RBAC) administrative parameter and record management modules.",
        "SQL query optimization on commercial reports and resolution of production 500/503 errors.",
        "Security hardening: HttpOnly session cookies, dynamic nonce CSP, SHA-256 Docker image pinning, and AKS NetworkPolicy updates.",
      ],
    },
    snackpay: {
      nome: "SnackPay — Self-Checkout with Facial Biometrics",
      tipo: "Corporate Full Stack System",
      resumo:
        "Corporate honest-market self-checkout system where I implemented facial recognition with passive liveness detection (anti-spoofing) from scratch.",
      problema:
        "Speed up employee identification on self-checkout tablets without manual typing while blocking photo or phone-screen spoofing attempts.",
      solucao: [
        "End-to-end facial recognition workflow across Next.js/React and .NET 8 API.",
        "Passive liveness engine and anti-spoofing calibration (FaceMesh phone-frame detection and distance lock).",
        "Admin biometric management panel and visitor mode workflow.",
        "Google OAuth integration and tablet layout calibration.",
      ],
    },
    accessmanager: {
      nome: "AccessManager — Centralized Auth & RBAC",
      tipo: "Corporate Full Stack System",
      resumo:
        "Centralized authentication, Google SSO, and role/permission management platform consumed by internal BNE systems.",
      problema:
        "Unify login, user roles, and permissions in a single service to avoid duplicating security logic across internal applications.",
      solucao: [
        "Role/permission modules and Google SSO/OAuth integration across .NET 8 and Next.js.",
        "Evolution of the reusable .NET client library for downstream systems such as SnackPay.",
        "Pipeline and AKS deployment manifest adjustments.",
      ],
    },
    "acesso-unico": {
      nome: "Acesso Único — RBAC Auth & 2FA",
      tipo: "Personal Full Stack Project",
      resumo:
        "Complete single-auth and 3-tier RBAC system built with Next.js, TypeScript, Prisma, PostgreSQL, Zod, and 2FA.",
      problema:
        "Build a public, production-minded authentication foundation applying real password hashing, opaque session management, and role controls.",
      solucao: [
        "3-tier RBAC hierarchy (Super Admin, Admin, User) with Zod schema validation.",
        "Password hashing using scrypt with random salt and constant-time comparison (timingSafeEqual).",
        "Opaque session tokens stored as SHA-256 hashes in PostgreSQL with HttpOnly/SameSite=Lax cookies and per-device revocation.",
        "Two-factor authentication (2FA) with QR Code generation.",
      ],
    },
    atelier: {
      nome: "Atelier — Cross-Platform Routine App",
      tipo: "Personal Cross-Platform Project",
      resumo:
        "Routine management application packaged for Web, Windows Desktop (Electron), and Android (Capacitor) with Firebase cloud sync.",
      problema:
        "Maintain a single React/TypeScript codebase running in the browser, as a Windows installer (.exe), and on Android with real-time cloud synchronization.",
      solucao: [
        "React, TypeScript, and Vite interface focused on daily usability.",
        "Google and email/password authentication plus cloud sync via Firebase.",
        "Desktop packaging with Electron and Android builds via Capacitor.",
      ],
    },
    lotus: {
      nome: "Lotus — Personal Finance Tracker",
      tipo: "Personal Mobile Project",
      resumo:
        "100% manual, privacy-first personal finance mobile app built with Flutter in Dark Mode.",
      problema:
        "Track income and expenses quickly without linking bank accounts or reading SMS.",
      solucao: [
        "Built in Flutter/Dart with a custom Dark Mode interface.",
        "Integrated with Firebase and Firestore security rules.",
      ],
    },
    "techstore-admin": {
      nome: "TechStore Admin — E-commerce Management Panel",
      tipo: "Academic Team Project (ADS)",
      resumo:
        "MVC CRUD admin panel developed in a 5-student university team using PHP and MySQL.",
      problema:
        "Practice framework-free MVC architecture and relational database modeling for product, department, and inventory management.",
      solucao: [
        "Built collaboratively by a 5-student team separating Models, Views, and Controllers in PHP.",
        "Relational MySQL schema versioned alongside the application.",
      ],
    },
  } as Record<
    string,
    { nome: string; tipo: string; resumo: string; problema: string; solucao: string[] }
  >,
  labels: {
    voltarProjetos: "Back to projects",
    problema: "Problem",
    oQueConstrui: "What I built",
    decisoesTecnicas: "Technical highlights",
    feitoCom: "Built with",
    verCodigo: "View repository on GitHub",
    ondeUsei: "Where I used it",
    voltarStack: "Back to stack",
    tipo: "Type",
    periodo: "Period",
    visibilidade: "Visibility",
  },
};
