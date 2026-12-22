"use client";

import Link from "next/link";
import {
  ArrowRight,
  FileText,
  Github,
  Linkedin,
  Mail,
  MapPin,
  Terminal,
} from "lucide-react";
import { perfil } from "@/data/perfil";
import { projetos } from "@/data/projetos";
import { stack } from "@/data/stack";
import { contribuicoesResumo } from "@/data/contribuicoes";
import { en } from "@/data/en";
import { useLanguage } from "@/components/LanguageProvider";

export function HomeContent() {
  const { lang } = useLanguage();
  const isEn = lang === "en";

  const destaques = projetos.filter((p) => p.destaque);
  const pilares = isEn ? en.pilares : perfil.pilares;

  return (
    <div className="space-y-20">
      {/* Hero — Teste dos 10 segundos */}
      <section className="space-y-6">
        <div
          className="inline-flex items-center gap-2 rounded-full border px-3 py-1 text-xs font-medium"
          style={{
            borderColor: "var(--border)",
            backgroundColor: "var(--surface)",
            color: "var(--text-muted)",
          }}
        >
          <MapPin className="h-3.5 w-3.5" style={{ color: "var(--accent-text)" }} />
          <span>{isEn ? en.hero.badge : `${perfil.local} · Estagiário no BNE`}</span>
        </div>

        <div className="space-y-3">
          <h1 className="text-3xl font-extrabold tracking-tight sm:text-5xl">
            {perfil.nome}
          </h1>
          <p
            className="text-lg font-semibold sm:text-2xl"
            style={{ color: "var(--accent-text)" }}
          >
            {isEn ? en.hero.cargo : perfil.cargo}
          </p>
          <p
            className="font-mono text-xs sm:text-sm"
            style={{ color: "var(--text-muted)" }}
          >
            {isEn ? en.hero.subcargo : perfil.subcargo}
          </p>
        </div>

        <p
          className="max-w-3xl text-base leading-relaxed sm:text-lg"
          style={{ color: "var(--text-muted)" }}
        >
          {isEn ? en.hero.resumo : perfil.resumo}
        </p>

        <div className="flex flex-wrap items-center gap-3 pt-1">
          <Link
            href="/projetos/"
            className="inline-flex items-center gap-2 rounded-lg px-4 py-2.5 text-sm font-semibold text-white transition-opacity hover:opacity-90"
            style={{ backgroundColor: "var(--accent)" }}
          >
            <span className="dark:text-slate-950">
              {isEn ? en.hero.ctaProjetos : "Ver projetos"}
            </span>
            <ArrowRight className="h-4 w-4 dark:text-slate-950" />
          </Link>

          <a
            href={isEn ? perfil.cvEn : perfil.cvPt}
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex items-center gap-2 rounded-lg border px-4 py-2.5 text-sm font-semibold transition-colors hover:opacity-85"
            style={{
              borderColor: "var(--border)",
              backgroundColor: "var(--surface)",
              color: "var(--text)",
            }}
          >
            <FileText className="h-4 w-4" />
            <span>{isEn ? en.hero.ctaCv : "Baixar Currículo (PDF)"}</span>
          </a>

          <a
            href={perfil.github}
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex items-center gap-2 rounded-lg border px-3.5 py-2.5 text-sm font-medium transition-colors hover:opacity-85"
            style={{
              borderColor: "var(--border)",
              backgroundColor: "var(--surface)",
              color: "var(--text-muted)",
            }}
          >
            <Github className="h-4 w-4" />
            <span>GitHub</span>
          </a>

          <a
            href={perfil.linkedin}
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex items-center gap-2 rounded-lg border px-3.5 py-2.5 text-sm font-medium transition-colors hover:opacity-85"
            style={{
              borderColor: "var(--border)",
              backgroundColor: "var(--surface)",
              color: "var(--text-muted)",
            }}
          >
            <Linkedin className="h-4 w-4" />
            <span>LinkedIn</span>
          </a>
        </div>
      </section>

      {/* O que eu faço */}
      <section className="space-y-6">
        <h2 className="text-xl font-bold tracking-tight sm:text-2xl">
          {isEn ? en.secoes.oQueFaco : "O que eu faço"}
        </h2>
        <div className="grid gap-4 md:grid-cols-3">
          {pilares.map((pilar) => (
            <div
              key={pilar.titulo}
              className="rounded-xl border p-5"
              style={{
                borderColor: "var(--border)",
                backgroundColor: "var(--surface)",
              }}
            >
              <h3 className="text-base font-bold">{pilar.titulo}</h3>
              <p
                className="mt-2 text-sm leading-relaxed"
                style={{ color: "var(--text-muted)" }}
              >
                {pilar.descricao}
              </p>
            </div>
          ))}
        </div>
      </section>

      {/* Projetos em destaque */}
      <section className="space-y-6">
        <div className="flex items-center justify-between gap-4">
          <h2 className="text-xl font-bold tracking-tight sm:text-2xl">
            {isEn ? en.secoes.projetosDestaque : "Projetos em destaque"}
          </h2>
          <Link
            href="/projetos/"
            className="inline-flex items-center gap-1 text-sm font-medium hover:underline"
            style={{ color: "var(--accent-text)" }}
          >
            <span>{isEn ? en.secoes.verTodosProjetos : "Ver todos"}</span>
            <ArrowRight className="h-3.5 w-3.5" />
          </Link>
        </div>

        <div className="divide-y rounded-xl border" style={{ borderColor: "var(--border)", backgroundColor: "var(--surface)" }}>
          {destaques.map((proj) => {
            const tr = isEn ? en.projetos[proj.slug] : null;
            return (
              <Link
                key={proj.slug}
                href={`/projetos/${proj.slug}/`}
                className="group flex flex-col justify-between gap-4 p-5 transition-colors hover:bg-slate-50 dark:hover:bg-slate-800/40 sm:flex-row sm:items-center"
                style={{ borderColor: "var(--border)" }}
              >
                <div className="space-y-1.5">
                  <div className="flex flex-wrap items-center gap-2">
                    <h3 className="text-base font-bold group-hover:underline">
                      {tr ? tr.nome : proj.nome}
                    </h3>
                    <span
                      className="rounded-full px-2 py-0.5 font-mono text-[11px] font-medium"
                      style={{
                        backgroundColor: "var(--accent-soft)",
                        color: "var(--accent-text)",
                      }}
                    >
                      {proj.visibilidade}
                    </span>
                  </div>
                  <p
                    className="max-w-2xl text-sm leading-relaxed"
                    style={{ color: "var(--text-muted)" }}
                  >
                    {tr ? tr.resumo : proj.resumo}
                  </p>
                  <div className="flex flex-wrap gap-1.5 pt-1">
                    {proj.stackNomes.slice(0, 6).map((tech) => (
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
                  className="h-4 w-4 shrink-0 transition-transform group-hover:translate-x-1"
                  style={{ color: "var(--accent-text)" }}
                />
              </Link>
            );
          })}
        </div>
      </section>

      {/* Stack principal */}
      <section className="space-y-6">
        <div className="flex items-center justify-between gap-4">
          <h2 className="text-xl font-bold tracking-tight sm:text-2xl">
            {isEn ? en.secoes.stackPrincipal : "Stack principal"}
          </h2>
          <Link
            href="/stack/"
            className="inline-flex items-center gap-1 text-sm font-medium hover:underline"
            style={{ color: "var(--accent-text)" }}
          >
            <span>{isEn ? en.secoes.verStackCompleta : "Ver stack completa"}</span>
            <ArrowRight className="h-3.5 w-3.5" />
          </Link>
        </div>

        <div className="grid gap-3 sm:grid-cols-2 lg:grid-cols-3">
          {stack.slice(0, 6).map((tec) => (
            <Link
              key={tec.slug}
              href={`/stack/${tec.slug}/`}
              className="rounded-xl border p-4 transition-colors hover:border-teal-600 dark:hover:border-teal-400"
              style={{
                borderColor: "var(--border)",
                backgroundColor: "var(--surface)",
              }}
            >
              <div className="flex items-center justify-between">
                <h3 className="text-sm font-bold">{tec.nome}</h3>
                <span
                  className="font-mono text-[11px]"
                  style={{ color: "var(--text-muted)" }}
                >
                  {tec.categoria}
                </span>
              </div>
              <p
                className="mt-1.5 text-xs leading-relaxed"
                style={{ color: "var(--text-muted)" }}
              >
                {tec.resumo}
              </p>
            </Link>
          ))}
        </div>
      </section>

      {/* Experiência e Formação */}
      <section className="grid gap-8 md:grid-cols-2">
        <div className="space-y-4">
          <h2 className="text-xl font-bold tracking-tight">
            {isEn ? "Experience" : "Experiência"}
          </h2>
          <div className="space-y-4">
            {perfil.experiencia.map((exp) => (
              <div
                key={exp.empresa}
                className="rounded-xl border p-5"
                style={{
                  borderColor: "var(--border)",
                  backgroundColor: "var(--surface)",
                }}
              >
                <div className="flex flex-wrap items-baseline justify-between gap-2">
                  <h3 className="text-sm font-bold">{exp.cargo}</h3>
                  <span
                    className="font-mono text-xs"
                    style={{ color: "var(--accent-text)" }}
                  >
                    {exp.periodo}
                  </span>
                </div>
                <p className="mt-0.5 text-xs font-medium" style={{ color: "var(--text-muted)" }}>
                  {exp.empresa} · {exp.local}
                </p>
                <p className="mt-2 text-sm leading-relaxed" style={{ color: "var(--text-muted)" }}>
                  {exp.resumo}
                </p>
              </div>
            ))}
          </div>
        </div>

        <div className="space-y-4">
          <h2 className="text-xl font-bold tracking-tight">
            {isEn ? "Education & Activity" : "Formação e Entregas"}
          </h2>
          <div className="space-y-4">
            {perfil.formacao.map((f) => (
              <div
                key={f.curso}
                className="rounded-xl border p-5"
                style={{
                  borderColor: "var(--border)",
                  backgroundColor: "var(--surface)",
                }}
              >
                <div className="flex flex-wrap items-baseline justify-between gap-2">
                  <h3 className="text-sm font-bold">{f.curso}</h3>
                  <span
                    className="font-mono text-xs"
                    style={{ color: "var(--accent-text)" }}
                  >
                    {f.periodo}
                  </span>
                </div>
                <p className="mt-1 text-xs" style={{ color: "var(--text-muted)" }}>
                  {f.instituicao}
                </p>
              </div>
            ))}

            <Link
              href="/contribuicoes/"
              className="flex items-center justify-between rounded-xl border p-5 transition-colors hover:border-teal-600 dark:hover:border-teal-400"
              style={{
                borderColor: "var(--border)",
                backgroundColor: "var(--surface)",
              }}
            >
              <div className="flex items-center gap-3">
                <Terminal className="h-5 w-5" style={{ color: "var(--accent-text)" }} />
                <div>
                  <p className="text-sm font-bold">
                    {contribuicoesResumo.totalCommitsEmpresa}{" "}
                    {isEn ? "verified corporate commits" : "commits verificados no estágio"}
                  </p>
                  <p className="text-xs" style={{ color: "var(--text-muted)" }}>
                    {isEn
                      ? `Across 3 BNE systems + ${contribuicoesResumo.reposPublicosGithub} public GitHub repos`
                      : `Em 3 sistemas no BNE + ${contribuicoesResumo.reposPublicosGithub} repositórios públicos no GitHub`}
                  </p>
                </div>
              </div>
              <ArrowRight className="h-4 w-4" style={{ color: "var(--accent-text)" }} />
            </Link>
          </div>
        </div>
      </section>

      {/* Contato */}
      <section
        className="rounded-xl border p-6 sm:p-8"
        style={{
          borderColor: "var(--border)",
          backgroundColor: "var(--surface)",
        }}
      >
        <div className="flex flex-col justify-between gap-4 sm:flex-row sm:items-center">
          <div className="space-y-1">
            <h2 className="text-lg font-bold">
              {isEn ? en.secoes.contato : "Vamos conversar"}
            </h2>
            <p className="text-sm" style={{ color: "var(--text-muted)" }}>
              {isEn
                ? en.secoes.contatoTexto
                : "Aberto a conversas sobre desenvolvimento Full Stack Júnior em Curitiba (presencial/híbrido) e projetos em DevOps."}
            </p>
          </div>
          <a
            href={`mailto:${perfil.email}`}
            className="inline-flex items-center gap-2 self-start rounded-lg px-4 py-2.5 text-sm font-semibold text-white transition-opacity hover:opacity-90 sm:self-auto"
            style={{ backgroundColor: "var(--accent)" }}
          >
            <Mail className="h-4 w-4 dark:text-slate-950" />
            <span className="dark:text-slate-950">{perfil.email}</span>
          </a>
        </div>
      </section>
    </div>
  );
}
