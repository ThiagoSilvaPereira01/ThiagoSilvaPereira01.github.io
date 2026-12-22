"use client";

import Link from "next/link";
import { ArrowRight } from "lucide-react";
import { projetos } from "@/data/projetos";
import { en } from "@/data/en";
import { useLanguage } from "@/components/LanguageProvider";

export function ProjetosContent() {
  const { lang } = useLanguage();
  const isEn = lang === "en";

  return (
    <div className="space-y-8">
      <div className="space-y-2">
        <h1 className="text-3xl font-extrabold tracking-tight">
          {isEn ? "Projects" : "Projetos"}
        </h1>
        <p className="max-w-2xl text-sm leading-relaxed sm:text-base" style={{ color: "var(--text-muted)" }}>
          {isEn
            ? "Corporate systems built during my internship at BNE (high-level architectural overview) alongside public personal and academic repositories."
            : "Sistemas corporativos desenvolvidos no estágio no BNE (descrição de alto nível autorizada, sem código interno) e projetos públicos no GitHub."}
        </p>
      </div>

      <div className="grid gap-4">
        {projetos.map((proj) => {
          const tr = isEn ? en.projetos[proj.slug] : null;
          return (
            <Link
              key={proj.slug}
              href={`/projetos/${proj.slug}/`}
              className="group flex flex-col justify-between gap-4 rounded-xl border p-6 transition-colors hover:border-neutral-400 dark:hover:border-neutral-600 sm:flex-row sm:items-center"
              style={{
                borderColor: "var(--border)",
                backgroundColor: "var(--surface)",
              }}
            >
              <div className="space-y-2">
                <div className="flex flex-wrap items-center gap-2">
                  <h2 className="text-lg font-bold group-hover:underline">
                    {tr ? tr.nome : proj.nome}
                  </h2>
                  <span
                    className="rounded-full px-2.5 py-0.5 font-mono text-[11px] font-medium"
                    style={{
                      backgroundColor: "var(--accent-soft)",
                      color: "var(--accent-text)",
                    }}
                  >
                    {proj.visibilidade}
                  </span>
                  <span className="font-mono text-xs" style={{ color: "var(--text-muted)" }}>
                    {proj.periodo}
                  </span>
                </div>
                <p className="max-w-3xl text-sm leading-relaxed" style={{ color: "var(--text-muted)" }}>
                  {tr ? tr.resumo : proj.resumo}
                </p>
                <div className="flex flex-wrap gap-1.5 pt-1">
                  {proj.stackNomes.map((tech) => (
                    <span
                      key={tech}
                      className="rounded border px-2 py-0.5 font-mono text-[11px]"
                      style={{
                        borderColor: "var(--border)",
                        color: "var(--text-muted)",
                      }}
                    >
                      {tech}
                    </span>
                  ))}
                </div>
              </div>
              <ArrowRight
                className="h-5 w-5 shrink-0 transition-transform group-hover:translate-x-1"
                style={{ color: "var(--accent-text)" }}
              />
            </Link>
          );
        })}
      </div>
    </div>
  );
}
