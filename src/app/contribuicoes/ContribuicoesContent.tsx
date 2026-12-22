"use client";

import Link from "next/link";
import { ArrowRight, GitCommitHorizontal } from "lucide-react";
import { contribuicoesResumo } from "@/data/contribuicoes";
import { useLanguage } from "@/components/LanguageProvider";

export function ContribuicoesContent() {
  const { lang } = useLanguage();
  const isEn = lang === "en";

  const maxCommits = Math.max(
    ...contribuicoesResumo.projetos.map((p) => p.commits)
  );

  return (
    <div className="space-y-10">
      <div className="space-y-2">
        <h1 className="text-3xl font-extrabold tracking-tight">
          {isEn ? "Contributions" : "Contribuições"}
        </h1>
        <p className="max-w-2xl text-sm leading-relaxed sm:text-base" style={{ color: "var(--text-muted)" }}>
          {isEn
            ? `Verified commit counts across corporate repositories at BNE (Azure DevOps) and public GitHub repositories. Only aggregate counts are shared — no internal commit titles or code. Last checked: ${contribuicoesResumo.atualizadoEm}.`
            : `Contagens verificadas diretamente no histórico Git dos sistemas do BNE (Azure DevOps) e no GitHub público. Apenas contagens agregadas são exibidas — sem código ou mensagens internas. Conferido em ${contribuicoesResumo.atualizadoEm}.`}
        </p>
      </div>

      <div className="grid gap-4 sm:grid-cols-3">
        <div
          className="rounded-xl border p-5"
          style={{ borderColor: "var(--border)", backgroundColor: "var(--surface)" }}
        >
          <p className="font-mono text-xs" style={{ color: "var(--text-muted)" }}>
            {isEn ? "Corporate commits (BNE)" : "Commits no estágio (BNE)"}
          </p>
          <p className="mt-2 text-3xl font-extrabold" style={{ color: "var(--accent-text)" }}>
            {contribuicoesResumo.totalCommitsEmpresa}
          </p>
        </div>

        <div
          className="rounded-xl border p-5"
          style={{ borderColor: "var(--border)", backgroundColor: "var(--surface)" }}
        >
          <p className="font-mono text-xs" style={{ color: "var(--text-muted)" }}>
            {isEn ? "Corporate systems" : "Sistemas corporativos"}
          </p>
          <p className="mt-2 text-3xl font-extrabold">3</p>
        </div>

        <div
          className="rounded-xl border p-5"
          style={{ borderColor: "var(--border)", backgroundColor: "var(--surface)" }}
        >
          <p className="font-mono text-xs" style={{ color: "var(--text-muted)" }}>
            {isEn ? "Public GitHub repos" : "Repositórios públicos (GitHub)"}
          </p>
          <p className="mt-2 text-3xl font-extrabold">
            {contribuicoesResumo.reposPublicosGithub}
          </p>
        </div>
      </div>

      <section className="space-y-4">
        <h2 className="text-lg font-bold">
          {isEn ? "Breakdown by corporate system" : "Distribuição por sistema corporativo"}
        </h2>
        <div className="space-y-3">
          {contribuicoesResumo.projetos.map((item) => {
            const pct = Math.round((item.commits / maxCommits) * 100);
            return (
              <Link
                key={item.slug}
                href={`/projetos/${item.slug}/`}
                className="block rounded-xl border p-5 transition-colors hover:border-neutral-400 dark:hover:border-neutral-600"
                style={{
                  borderColor: "var(--border)",
                  backgroundColor: "var(--surface)",
                }}
              >
                <div className="flex flex-wrap items-center justify-between gap-2">
                  <div className="flex items-center gap-2">
                    <GitCommitHorizontal className="h-4 w-4" style={{ color: "var(--accent-text)" }} />
                    <span className="font-bold">{item.nome}</span>
                    <span className="font-mono text-xs" style={{ color: "var(--text-muted)" }}>
                      {item.periodo}
                    </span>
                  </div>
                  <div className="flex items-center gap-2 font-mono text-sm font-semibold">
                    <span>{item.commits} commits</span>
                    <ArrowRight className="h-4 w-4" style={{ color: "var(--accent-text)" }} />
                  </div>
                </div>
                <p className="mt-1 font-mono text-xs" style={{ color: "var(--text-muted)" }}>
                  {item.stack}
                </p>
                <div
                  className="mt-3 h-2 w-full overflow-hidden rounded-full"
                  style={{ backgroundColor: "var(--surface-muted)" }}
                >
                  <div
                    className="h-full rounded-full"
                    style={{
                      width: `${pct}%`,
                      backgroundColor: "var(--accent)",
                    }}
                  />
                </div>
              </Link>
            );
          })}
        </div>
      </section>
    </div>
  );
}
