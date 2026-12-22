"use client";

import Link from "next/link";
import { ArrowLeft, ExternalLink, Lock } from "lucide-react";
import type { Projeto } from "@/data/projetos";
import { stack } from "@/data/stack";
import { en } from "@/data/en";
import { useLanguage } from "@/components/LanguageProvider";

export function ProjetoDetalheContent({ projeto }: { projeto: Projeto }) {
  const { lang } = useLanguage();
  const isEn = lang === "en";
  const tr = isEn ? en.projetos[projeto.slug] : null;

  const tecnologias = stack.filter((t) => projeto.stackSlugs.includes(t.slug));

  return (
    <div className="space-y-10">
      <Link
        href="/projetos/"
        className="inline-flex items-center gap-1.5 text-sm font-medium hover:underline"
        style={{ color: "var(--accent-text)" }}
      >
        <ArrowLeft className="h-4 w-4" />
        <span>{isEn ? en.labels.voltarProjetos : "Voltar para projetos"}</span>
      </Link>

      <header className="space-y-4">
        <div className="flex flex-wrap items-center gap-2">
          <span
            className="rounded-full px-2.5 py-0.5 font-mono text-xs font-medium"
            style={{
              backgroundColor: "var(--accent-soft)",
              color: "var(--accent-text)",
            }}
          >
            {projeto.visibilidade}
          </span>
          <span className="font-mono text-xs" style={{ color: "var(--text-muted)" }}>
            {tr ? tr.tipo : projeto.tipo} · {projeto.periodo}
          </span>
        </div>

        <h1 className="text-3xl font-extrabold tracking-tight sm:text-4xl">
          {tr ? tr.nome : projeto.nome}
        </h1>
        <p className="max-w-3xl text-base leading-relaxed" style={{ color: "var(--text-muted)" }}>
          {tr ? tr.resumo : projeto.resumo}
        </p>

        {projeto.repoUrl && (
          <div className="pt-1">
            <a
              href={projeto.repoUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-2 rounded-lg px-4 py-2 text-sm font-semibold text-white transition-opacity hover:opacity-90"
              style={{ backgroundColor: "var(--accent)" }}
            >
              <span className="dark:text-slate-950">
                {isEn ? en.labels.verCodigo : "Ver repositório no GitHub"}
              </span>
              <ExternalLink className="h-4 w-4 dark:text-slate-950" />
            </a>
          </div>
        )}
      </header>

      <div className="grid gap-8 lg:grid-cols-3">
        <div className="space-y-8 lg:col-span-2">
          <section className="space-y-2">
            <h2 className="text-lg font-bold">
              {isEn ? en.labels.problema : "Problema"}
            </h2>
            <p className="text-sm leading-relaxed sm:text-base" style={{ color: "var(--text-muted)" }}>
              {tr ? tr.problema : projeto.problema}
            </p>
          </section>

          <section className="space-y-3">
            <h2 className="text-lg font-bold">
              {isEn ? en.labels.oQueConstrui : "O que eu construí"}
            </h2>
            <ul className="space-y-2 text-sm leading-relaxed sm:text-base" style={{ color: "var(--text-muted)" }}>
              {(tr ? tr.solucao : projeto.solucao).map((item) => (
                <li key={item} className="flex gap-2.5">
                  <span style={{ color: "var(--accent-text)" }}>•</span>
                  <span>{item}</span>
                </li>
              ))}
            </ul>
          </section>

          <section className="space-y-3">
            <h2 className="text-lg font-bold">
              {isEn ? en.labels.decisoesTecnicas : "Destaques técnicos"}
            </h2>
            <ul className="space-y-2 text-sm leading-relaxed" style={{ color: "var(--text-muted)" }}>
              {projeto.destaquesTecnicos.map((item) => (
                <li
                  key={item}
                  className="rounded-lg border px-4 py-3"
                  style={{
                    borderColor: "var(--border)",
                    backgroundColor: "var(--surface)",
                  }}
                >
                  {item}
                </li>
              ))}
            </ul>
          </section>
        </div>

        <aside className="space-y-6">
          <div
            className="rounded-xl border p-5 space-y-3"
            style={{
              borderColor: "var(--border)",
              backgroundColor: "var(--surface)",
            }}
          >
            <h3 className="text-sm font-bold">
              {isEn ? en.labels.feitoCom : "Feito com"}
            </h3>
            <div className="flex flex-wrap gap-2">
              {tecnologias.map((t) => (
                <Link
                  key={t.slug}
                  href={`/stack/${t.slug}/`}
                  className="rounded-md border px-2.5 py-1 font-mono text-xs transition-colors hover:border-teal-600 dark:hover:border-teal-400"
                  style={{
                    borderColor: "var(--border)",
                    color: "var(--text)",
                  }}
                >
                  {t.nome}
                </Link>
              ))}
            </div>
          </div>

          {projeto.nota && (
            <div
              className="rounded-xl border p-5 text-xs leading-relaxed space-y-2"
              style={{
                borderColor: "var(--border)",
                backgroundColor: "var(--surface-muted)",
                color: "var(--text-muted)",
              }}
            >
              <div className="flex items-center gap-1.5 font-semibold" style={{ color: "var(--text)" }}>
                <Lock className="h-3.5 w-3.5" />
                <span>{isEn ? "Confidentiality note" : "Nota de confidencialidade"}</span>
              </div>
              <p>{projeto.nota}</p>
            </div>
          )}
        </aside>
      </div>
    </div>
  );
}
