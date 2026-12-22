export interface ContribuicaoProjeto {
  nome: string;
  ambiente: "Azure DevOps (BNE)" | "GitHub (Público)";
  periodo: string;
  commits: number;
  stack: string;
  slug: string;
}

export const contribuicoesResumo = {
  atualizadoEm: "22/12/2026",
  totalCommitsEmpresa: 251,
  reposPublicosGithub: 25,
  projetos: [
    {
      nome: "SnackPay (API + UI)",
      ambiente: "Azure DevOps (BNE)",
      periodo: "07/2026 – 11/2026",
      commits: 124,
      stack: ".NET 8 · Next.js · TypeScript · EF Core",
      slug: "snackpay",
    },
    {
      nome: "Delfos (API + UI)",
      ambiente: "Azure DevOps (BNE)",
      periodo: "11/2026 – atual",
      commits: 99,
      stack: ".NET 10 · Next.js · SQL Server · SignalR · xUnit",
      slug: "delfos",
    },
    {
      nome: "AccessManager (API + UI)",
      ambiente: "Azure DevOps (BNE)",
      periodo: "08/2026 – 11/2026",
      commits: 28,
      stack: ".NET 8 · Next.js · PostgreSQL · JWT / OAuth",
      slug: "accessmanager",
    },
  ] as ContribuicaoProjeto[],
};
