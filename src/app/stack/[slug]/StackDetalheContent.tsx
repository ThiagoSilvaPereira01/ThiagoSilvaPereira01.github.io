"use client";

import Link from "next/link";
import { ArrowLeft, ArrowRight } from "lucide-react";
import type { Tecnologia } from "@/data/stack";
import { projetos } from "@/data/projetos";
import { en } from "@/data/en";
import { useLanguage } from "@/components/LanguageProvider";

export function StackDetalheContent({ tecnologia }: { tecnologia: Tecnologia }) {
  const { lang } = useLanguage();
  const isEn = lang === "en";

  const relacionados = projetos.filter((p) =>
    tecnologia.projetos.includes(p.slug)
  );

  return (
    <div className="space-y-10">
      <Link
        href="/stack/"
        className="inline-flex items-center gap-1.5 text-sm font-medium hover:underline"
        style={{ color: "var(--accent-text)" }}
      >
        <ArrowLeft className="h-4 w-4" />
        <span>{isEn ? en.labels.voltarStack : "Voltar para stack"}</span>
      </Link>

      <header className="space-y-3">
        <span
          className="inline-block rounded-full px-2.5 py-0.5 font-mono text-xs font-medium"
          style={{
            backgroundColor: "var(--accent-soft)",
            color: "var(--accent-text)",
          }}
        >
          {tecnologia.categoria}
        </span>
        <h1 className="text-3xl font-extrabold tracking-tight">{tecnologia.nome}</h1>
        <p className="max-w-3xl text-base leading-relaxed" style={{ color: "var(--text-muted)" }}>
          {tecnologia.comoUso}
        </p>
      </header>

      <section className="space-y-4">
        <h2 className="text-lg font-bold">
          {isEn ? en.labels.ondeUsei : "Onde eu usei"}
        </h2>
        <div className="grid gap-3">
          {relacionados.map((proj) => {
            const tr = isEn ? en.projetos[proj.slug] : null;
            return (
              <Link
                key={proj.slug}
                href={`/projetos/${proj.slug}/`}
                className="group flex items-center justify-between gap-4 rounded-xl border p-5 transition-colors hover:border-neutral-400 dark:hover:border-neutral-600"
                style={{
                  borderColor: "var(--border)",
                  backgroundColor: "var(--surface)",
                }}
              >
                <div className="space-y-1">
                  <h3 className="text-base font-bold group-hover:underline">
                    {tr ? tr.nome : proj.nome}
                  </h3>
                  <p className="text-sm" style={{ color: "var(--text-muted)" }}>
                    {tr ? tr.resumo : proj.resumo}
                  </p>
                </div>
                <ArrowRight
                  className="h-4 w-4 shrink-0 transition-transform group-hover:translate-x-1"
                  style={{ color: "var(--accent-text)" }}
                />
              </Link>
            );
          })}
        </div>
      </section>
    </div>
  );
}
