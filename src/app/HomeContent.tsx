"use client";

import { useState } from "react";
import Link from "next/link";
import {
  ArrowDown,
  ArrowRight,
  ArrowUpRight,
  Code2,
  Download,
  GitCommitHorizontal,
  Github,
  Layers,
  Linkedin,
  Mail,
  Server,
  Terminal,
} from "lucide-react";
import { perfil } from "@/data/perfil";
import { projetos } from "@/data/projetos";
import { categoriasOrdem, stack } from "@/data/stack";
import { contribuicoesResumo } from "@/data/contribuicoes";
import { en } from "@/data/en";
import { useLanguage } from "@/components/LanguageProvider";
import { Reveal } from "@/components/Reveal";
import { CountUp } from "@/components/CountUp";
import { SpotlightCard } from "@/components/SpotlightCard";
import { TechMarquee } from "@/components/TechMarquee";

export function HomeContent() {
  const { lang } = useLanguage();
  const isEn = lang === "en";
  const [parallax, setParallax] = useState({ x: 0, y: 0 });

  const destaques = projetos.filter((p) => p.destaque);

  const metricas = [
    {
      valor: contribuicoesResumo.totalCommitsEmpresa,
      label: isEn ? "Verified BNE commits" : "Commits verificados no BNE",
      icon: GitCommitHorizontal,
    },
    {
      valor: 3,
      label: isEn ? "Corporate systems" : "Sistemas corporativos",
      icon: Server,
    },
    {
      valor: 149,
      label: isEn ? "ASP.NET Core routes" : "Rotas ASP.NET Core",
      icon: Code2,
    },
    {
      valor: contribuicoesResumo.reposPublicosGithub,
      label: isEn ? "Public GitHub repos" : "Repositórios no GitHub",
      icon: Layers,
    },
  ];

  const handleHeroMove = (e: React.MouseEvent<HTMLElement>) => {
    const rect = e.currentTarget.getBoundingClientRect();
    const nx = (e.clientX - rect.left) / rect.width - 0.5;
    const ny = (e.clientY - rect.top) / rect.height - 0.5;
    setParallax({ x: nx, y: ny });
  };

  return (
    <div className="space-y-24">
      {/* HERO — Pure black editorial with mouse parallax, giant display type, B&W portrait & floating code card */}
      <section
        onMouseMove={handleHeroMove}
        onMouseLeave={() => setParallax({ x: 0, y: 0 })}
        className="relative overflow-hidden rounded-2xl border bg-black text-white"
        style={{ borderColor: "#222222" }}
      >
        {/* Top subtle editorial status row */}
        <div className="relative z-10 flex items-center justify-between px-6 pt-5 sm:px-8">
          <div className="inline-flex items-center gap-2.5 rounded-full border px-3 py-1 text-[11px] font-mono text-neutral-300" style={{ borderColor: "#262626", backgroundColor: "#0a0a0a" }}>
            <span className="relative flex h-2 w-2">
              <span className="animate-pulse-ring absolute inline-flex h-full w-full rounded-full bg-white" />
              <span className="relative inline-flex h-2 w-2 rounded-full bg-white" />
            </span>
            <span>{isEn ? "INTERN @ BNE · CURITIBA, PR" : "ESTAGIÁRIO NO BNE · CURITIBA – PR"}</span>
          </div>
          <span className="hidden sm:inline-block font-mono text-[11px] uppercase tracking-[0.22em] text-neutral-500">
            PORTFOLIO · 2026
          </span>
        </div>

        {/* Giant background display typography with subtle inverse parallax */}
        <div
          aria-hidden="true"
          className="pointer-events-none select-none flex flex-col items-center justify-center pt-6 sm:pt-8 transition-transform duration-300 ease-out"
          style={{
            transform: `translate3d(${parallax.x * -18}px, ${parallax.y * -10}px, 0)`,
          }}
        >
          <span className="font-display text-[19vw] leading-[0.84] tracking-tight text-white sm:text-[132px] md:text-[168px] lg:text-[196px]">
            THIAGO SILVA
          </span>
        </div>

        {/* Center Portrait overlapping giant typography with gentle forward parallax */}
        <div className="relative -mt-12 flex justify-center sm:-mt-24 md:-mt-32">
          <div
            className="relative w-64 sm:w-80 md:w-[370px] transition-transform duration-300 ease-out"
            style={{
              transform: `translate3d(${parallax.x * 14}px, ${parallax.y * 8}px, 0)`,
            }}
          >
            {/* eslint-disable-next-line @next/next/no-img-element */}
            <img
              src="/thiago-portrait.png"
              alt="Thiago Pereira da Silva — Desenvolvedor Full Stack"
              className="mx-auto block w-full object-contain select-none"
            />
            <div
              aria-hidden="true"
              className="pointer-events-none absolute inset-x-0 bottom-0 h-28"
              style={{
                background:
                  "linear-gradient(to top, #000000 12%, rgba(0,0,0,0.75) 55%, transparent 100%)",
              }}
            />
          </div>

          {/* Left floating stack pill — desktop */}
          <div
            className="animate-float-slow hidden lg:flex flex-col gap-2 absolute left-8 bottom-12 rounded-xl border p-4 text-left shadow-2xl"
            style={{
              borderColor: "#262626",
              backgroundColor: "rgba(10, 10, 10, 0.9)",
              backdropFilter: "blur(8px)",
            }}
          >
            <span className="font-mono text-[10px] uppercase tracking-[0.2em] text-neutral-500">
              {isEn ? "CORE FOCUS" : "FOCO ATUAL"}
            </span>
            <p className="text-xs font-semibold text-white">
              Full Stack · .NET + Next.js
            </p>
            <p className="font-mono text-[11px] text-neutral-400">
              + {isEn ? "Studying DevOps" : "Estudando DevOps"}
            </p>
          </div>

          {/* Right floating Code Card — desktop */}
          <div
            className="animate-float-slow hidden lg:block absolute right-8 bottom-10 w-72 rounded-xl border p-4 text-left shadow-2xl transition-transform duration-300 hover:scale-[1.02]"
            style={{
              borderColor: "#262626",
              backgroundColor: "rgba(10, 10, 10, 0.92)",
              backdropFilter: "blur(8px)",
              animationDelay: "1.2s",
            }}
          >
            <div className="mb-2.5 flex items-center justify-between border-b pb-2" style={{ borderColor: "#1f1f1f" }}>
              <span className="font-mono text-[11px] text-neutral-400">
                &lt;/&gt; developer.ts
              </span>
              <span className="flex gap-1.5">
                <span className="h-2 w-2 rounded-full bg-neutral-700" />
                <span className="h-2 w-2 rounded-full bg-neutral-600" />
                <span className="h-2 w-2 rounded-full bg-white" />
              </span>
            </div>
            <pre className="font-mono text-[11.5px] leading-relaxed text-neutral-300">
{`const thiago = {
  role: "Full Stack Dev",
  work: "BNE (Estágio)",
  stack: [
    "C#", ".NET", "SQL",
    "React", "Next.js", "TS"
  ],
  studying: "DevOps"
};`}
            </pre>
          </div>
        </div>

        {/* Bottom editorial bar */}
        <div
          className="relative z-10 border-t px-6 py-6 sm:px-8"
          style={{ borderColor: "#1a1a1a", backgroundColor: "#000000" }}
        >
          <div className="flex flex-col justify-between gap-6 md:flex-row md:items-center">
            <div className="space-y-1">
              <p className="font-mono text-xs uppercase tracking-[0.2em] text-neutral-400">
                {isEn ? "FULL STACK DEVELOPER · CURITIBA, PR" : "DESENVOLVEDOR FULL STACK · CURITIBA – PR"}
              </p>
              <p className="text-sm text-neutral-300">
                {isEn
                  ? "React / Next.js / TypeScript · C# / .NET · Studying DevOps"
                  : "React / Next.js / TypeScript · C# / .NET · Estudando DevOps"}
              </p>
            </div>

            <div className="flex flex-wrap items-center gap-3">
              <Link
                href="/projetos/"
                className="inline-flex items-center gap-2 rounded-full bg-white px-5 py-2.5 text-xs font-bold uppercase tracking-wider text-black transition-all duration-200 hover:scale-[1.03] hover:opacity-90"
              >
                <span>{isEn ? "View Projects" : "Ver Projetos"}</span>
                <ArrowUpRight className="h-4 w-4" />
              </Link>

              <a
                href={isEn ? perfil.cvEn : perfil.cvPt}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-2 rounded-full border px-5 py-2.5 text-xs font-semibold uppercase tracking-wider text-white transition-all duration-200 hover:scale-[1.03] hover:bg-neutral-900"
                style={{ borderColor: "#333333" }}
              >
                <Download className="h-3.5 w-3.5" />
                <span>{isEn ? "Download CV" : "Baixar CV"}</span>
              </a>

              <div className="flex items-center gap-2 pl-1">
                <a
                  href={perfil.github}
                  target="_blank"
                  rel="noopener noreferrer"
                  aria-label="GitHub"
                  className="inline-flex h-9 w-9 items-center justify-center rounded-full border text-neutral-300 transition-all duration-200 hover:-translate-y-0.5 hover:border-white hover:text-white"
                  style={{ borderColor: "#262626" }}
                >
                  <Github className="h-4 w-4" />
                </a>
                <a
                  href={perfil.linkedin}
                  target="_blank"
                  rel="noopener noreferrer"
                  aria-label="LinkedIn"
                  className="inline-flex h-9 w-9 items-center justify-center rounded-full border text-neutral-300 transition-all duration-200 hover:-translate-y-0.5 hover:border-white hover:text-white"
                  style={{ borderColor: "#262626" }}
                >
                  <Linkedin className="h-4 w-4" />
                </a>
                <a
                  href={`mailto:${perfil.email}`}
                  aria-label="E-mail"
                  className="inline-flex h-9 w-9 items-center justify-center rounded-full border text-neutral-300 transition-all duration-200 hover:-translate-y-0.5 hover:border-white hover:text-white"
                  style={{ borderColor: "#262626" }}
                >
                  <Mail className="h-4 w-4" />
                </a>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* INFINITE TECH MARQUEE */}
      <Reveal>
        <div className="space-y-3">
          <TechMarquee />
          <div className="flex justify-center pt-1">
            <a
              href="#sobre"
              aria-label="Rolar para sobre"
              className="inline-flex items-center gap-1.5 font-mono text-[11px] uppercase tracking-[0.2em] transition-opacity hover:opacity-100 opacity-60"
              style={{ color: "var(--text-muted)" }}
            >
              <span>{isEn ? "Scroll" : "Explorar"}</span>
              <ArrowDown className="h-3.5 w-3.5 animate-bounce" />
            </a>
          </div>
        </div>
      </Reveal>

      {/* ABOUT + 2x2 ANIMATED VERIFIED METRICS GRID */}
      <section id="sobre" className="grid gap-10 scroll-mt-24 lg:grid-cols-12 lg:items-center">
        <Reveal className="space-y-4 lg:col-span-6">
          <p className="font-mono text-xs uppercase tracking-[0.2em]" style={{ color: "var(--text-muted)" }}>
            {isEn ? "ABOUT ME" : "SOBRE MIM"}
          </p>
          <h2 className="text-2xl font-extrabold tracking-tight sm:text-3xl">
            {isEn
              ? "End-to-end software with product focus and solid engineering."
              : "Sistemas de ponta a ponta com foco em produto e engenharia."}
          </h2>
          <p className="text-sm leading-relaxed sm:text-base" style={{ color: "var(--text-muted)" }}>
            {isEn ? en.hero.resumo : perfil.resumo}
          </p>
          <div className="pt-2">
            <Link
              href="/contribuicoes/"
              className="inline-flex items-center gap-2 rounded-full border px-4 py-2 text-xs font-semibold transition-all duration-200 hover:-translate-y-0.5 hover:opacity-90"
              style={{
                borderColor: "var(--border)",
                backgroundColor: "var(--surface)",
                color: "var(--text)",
              }}
            >
              <Terminal className="h-3.5 w-3.5" />
              <span>{isEn ? "See verified activity" : "Ver atividade verificada"}</span>
              <ArrowRight className="h-3.5 w-3.5" />
            </Link>
          </div>
        </Reveal>

        <div className="grid grid-cols-2 gap-4 lg:col-span-6">
          {metricas.map((m, idx) => {
            const Icon = m.icon;
            return (
              <Reveal key={m.label} delay={idx * 90}>
                <SpotlightCard
                  className="rounded-xl border p-5"
                >
                  <div
                    className="rounded-xl"
                    style={{
                      borderColor: "var(--border)",
                      backgroundColor: "var(--surface)",
                    }}
                  >
                    <div
                      className="mb-3 inline-flex h-9 w-9 items-center justify-center rounded-lg border"
                      style={{
                        borderColor: "var(--border)",
                        backgroundColor: "var(--surface-muted)",
                      }}
                    >
                      <Icon className="h-4 w-4" />
                    </div>
                    <p className="font-display text-4xl tracking-wide">
                      <CountUp target={m.valor} />
                    </p>
                    <p className="mt-1 text-xs" style={{ color: "var(--text-muted)" }}>
                      {m.label}
                    </p>
                  </div>
                </SpotlightCard>
              </Reveal>
            );
          })}
        </div>
      </section>

      {/* SKILLS / STACK */}
      <section className="space-y-8">
        <Reveal>
          <div className="flex flex-wrap items-end justify-between gap-4">
            <div className="space-y-1">
              <p className="font-mono text-xs uppercase tracking-[0.2em]" style={{ color: "var(--text-muted)" }}>
                {isEn ? "MY STACK" : "MINHA STACK"}
              </p>
              <h2 className="text-2xl font-extrabold tracking-tight sm:text-3xl">
                {isEn ? "Technologies I Work With" : "Tecnologias do Dia a Dia"}
              </h2>
            </div>
            <Link
              href="/stack/"
              className="inline-flex items-center gap-1 text-xs font-semibold uppercase tracking-wider hover:underline"
            >
              <span>{isEn ? "Full stack" : "Ver stack completa"}</span>
              <ArrowRight className="h-3.5 w-3.5" />
            </Link>
          </div>
        </Reveal>

        <div className="grid gap-4 md:grid-cols-2">
          {categoriasOrdem.map((cat, idx) => {
            const items = stack.filter((t) => t.categoria === cat.nome);
            return (
              <Reveal key={cat.id} delay={idx * 90}>
                <div
                  className="h-full rounded-xl border p-6 space-y-4"
                  style={{
                    borderColor: "var(--border)",
                    backgroundColor: "var(--surface)",
                  }}
                >
                  <h3 className="font-mono text-xs uppercase tracking-[0.18em]" style={{ color: "var(--text-muted)" }}>
                    {cat.nome}
                  </h3>
                  <div className="space-y-2.5">
                    {items.map((tec) => (
                      <Link
                        key={tec.slug}
                        href={`/stack/${tec.slug}/`}
                        className="group flex items-center justify-between gap-3 rounded-lg border px-3.5 py-2.5 transition-all duration-200 hover:-translate-y-0.5 hover:border-neutral-400 dark:hover:border-neutral-600"
                        style={{
                          borderColor: "var(--border)",
                          backgroundColor: "var(--bg)",
                        }}
                      >
                        <div>
                          <p className="text-sm font-semibold group-hover:underline">
                            {tec.nome}
                          </p>
                          <p className="text-xs" style={{ color: "var(--text-muted)" }}>
                            {tec.resumo}
                          </p>
                        </div>
                        <ArrowUpRight className="h-4 w-4 shrink-0 opacity-60 transition-transform duration-200 group-hover:translate-x-0.5 group-hover:-translate-y-0.5 group-hover:opacity-100" />
                      </Link>
                    ))}
                  </div>
                </div>
              </Reveal>
            );
          })}
        </div>
      </section>

      {/* FEATURED PROJECTS — 3-column numbered interactive spotlight cards */}
      <section className="space-y-8">
        <Reveal>
          <div className="flex flex-wrap items-end justify-between gap-4">
            <div className="space-y-1">
              <p className="font-mono text-xs uppercase tracking-[0.2em]" style={{ color: "var(--text-muted)" }}>
                {isEn ? "FEATURED PROJECTS" : "PROJETOS EM DESTAQUE"}
              </p>
              <h2 className="text-2xl font-extrabold tracking-tight sm:text-3xl">
                {isEn ? "Selected Work" : "Trabalhos Selecionados"}
              </h2>
            </div>
            <Link
              href="/projetos/"
              className="inline-flex items-center gap-1 text-xs font-semibold uppercase tracking-wider hover:underline"
            >
              <span>{isEn ? "All projects" : "Ver todos os projetos"}</span>
              <ArrowRight className="h-3.5 w-3.5" />
            </Link>
          </div>
        </Reveal>

        <div className="grid gap-5 md:grid-cols-2 lg:grid-cols-3">
          {destaques.map((proj, idx) => {
            const tr = isEn ? en.projetos[proj.slug] : null;
            const num = String(idx + 1).padStart(2, "0");
            return (
              <Reveal key={proj.slug} delay={idx * 90}>
                <SpotlightCard className="h-full rounded-xl border" >
                  <Link
                    href={`/projetos/${proj.slug}/`}
                    className="group flex h-full flex-col justify-between transition-colors"
                    style={{
                      backgroundColor: "var(--surface)",
                    }}
                  >
                    <div>
                      <div
                        className="flex h-32 flex-col justify-between border-b p-5"
                        style={{
                          borderColor: "var(--border)",
                          background:
                            "linear-gradient(135deg, var(--surface-muted) 0%, var(--bg) 100%)",
                        }}
                      >
                        <div className="flex items-center justify-between">
                          <span className="font-mono text-xs font-semibold" style={{ color: "var(--text-muted)" }}>
                            {num}
                          </span>
                          <span
                            className="rounded-full border px-2.5 py-0.5 font-mono text-[10px] uppercase tracking-wider"
                            style={{
                              borderColor: "var(--border)",
                              color: "var(--text-muted)",
                            }}
                          >
                            {proj.visibilidade}
                          </span>
                        </div>
                        <p className="font-display text-2xl tracking-wide leading-none transition-transform duration-300 group-hover:translate-x-1">
                          {proj.nome.split("—")[0].trim()}
                        </p>
                      </div>

                      <div className="p-5 space-y-3">
                        <h3 className="text-base font-bold group-hover:underline">
                          {tr ? tr.nome : proj.nome}
                        </h3>
                        <p className="text-xs leading-relaxed" style={{ color: "var(--text-muted)" }}>
                          {tr ? tr.resumo : proj.resumo}
                        </p>
                      </div>
                    </div>

                    <div className="px-5 pb-5 space-y-4">
                      <div className="flex flex-wrap gap-1.5">
                        {proj.stackNomes.slice(0, 4).map((tech) => (
                          <span
                            key={tech}
                            className="rounded border px-2 py-0.5 font-mono text-[10.5px]"
                            style={{
                              borderColor: "var(--border)",
                              color: "var(--text-muted)",
                            }}
                          >
                            {tech}
                          </span>
                        ))}
                      </div>
                      <div className="flex items-center justify-between border-t pt-3 text-xs font-semibold" style={{ borderColor: "var(--border)" }}>
                        <span>{isEn ? "View Project" : "Ver Projeto"}</span>
                        <ArrowRight className="h-3.5 w-3.5 transition-transform duration-200 group-hover:translate-x-1.5" />
                      </div>
                    </div>
                  </Link>
                </SpotlightCard>
              </Reveal>
            );
          })}
        </div>
      </section>

      {/* EXPERIENCE & EDUCATION */}
      <section className="grid gap-8 md:grid-cols-2">
        <Reveal className="space-y-4">
          <p className="font-mono text-xs uppercase tracking-[0.2em]" style={{ color: "var(--text-muted)" }}>
            {isEn ? "EXPERIENCE" : "EXPERIÊNCIA"}
          </p>
          <div className="space-y-4">
            {perfil.experiencia.map((exp) => (
              <div
                key={exp.empresa}
                className="rounded-xl border p-5 transition-colors hover:border-neutral-400 dark:hover:border-neutral-700"
                style={{
                  borderColor: "var(--border)",
                  backgroundColor: "var(--surface)",
                }}
              >
                <div className="flex flex-wrap items-baseline justify-between gap-2">
                  <h3 className="text-sm font-bold">{exp.cargo}</h3>
                  <span className="font-mono text-xs" style={{ color: "var(--text-muted)" }}>
                    {exp.periodo}
                  </span>
                </div>
                <p className="mt-1 text-xs font-medium" style={{ color: "var(--text-muted)" }}>
                  {exp.empresa} · {exp.local}
                </p>
                <p className="mt-2.5 text-sm leading-relaxed" style={{ color: "var(--text-muted)" }}>
                  {exp.resumo}
                </p>
              </div>
            ))}
          </div>
        </Reveal>

        <Reveal delay={120} className="space-y-4">
          <p className="font-mono text-xs uppercase tracking-[0.2em]" style={{ color: "var(--text-muted)" }}>
            {isEn ? "EDUCATION" : "FORMAÇÃO"}
          </p>
          <div className="space-y-4">
            {perfil.formacao.map((f) => (
              <div
                key={f.curso}
                className="rounded-xl border p-5 transition-colors hover:border-neutral-400 dark:hover:border-neutral-700"
                style={{
                  borderColor: "var(--border)",
                  backgroundColor: "var(--surface)",
                }}
              >
                <div className="flex flex-wrap items-baseline justify-between gap-2">
                  <h3 className="text-sm font-bold">{f.curso}</h3>
                  <span className="font-mono text-xs" style={{ color: "var(--text-muted)" }}>
                    {f.periodo}
                  </span>
                </div>
                <p className="mt-1 text-xs" style={{ color: "var(--text-muted)" }}>
                  {f.instituicao}
                </p>
              </div>
            ))}
          </div>
        </Reveal>
      </section>

      {/* CONTACT CTA */}
      <Reveal>
        <SpotlightCard className="rounded-2xl border">
          <section
            className="p-8 sm:p-10"
            style={{
              backgroundColor: "var(--surface)",
            }}
          >
            <div className="flex flex-col justify-between gap-6 md:flex-row md:items-center">
              <div className="space-y-2">
                <p className="font-mono text-xs uppercase tracking-[0.2em]" style={{ color: "var(--text-muted)" }}>
                  {isEn ? "LET'S WORK TOGETHER" : "VAMOS CONVERSAR"}
                </p>
                <h2 className="text-2xl font-extrabold tracking-tight sm:text-3xl">
                  {isEn ? "Open for Full Stack & DevOps talks." : "Tem uma vaga ou projeto em mente?"}
                </h2>
                <p className="max-w-xl text-sm" style={{ color: "var(--text-muted)" }}>
                  {isEn
                    ? en.secoes.contatoTexto
                    : "Disponível para conversar sobre oportunidades Full Stack Júnior em Curitiba (presencial ou híbrido) e desafios em DevOps."}
                </p>
              </div>
              <a
                href={`mailto:${perfil.email}`}
                className="inline-flex items-center gap-2 self-start rounded-full px-6 py-3 text-xs font-bold uppercase tracking-wider transition-transform duration-200 hover:scale-[1.03] hover:opacity-90 md:self-auto"
                style={{
                  backgroundColor: "var(--accent)",
                  color: "var(--accent-fg)",
                }}
              >
                <Mail className="h-4 w-4" />
                <span>{isEn ? "Get In Touch" : "Entrar em Contato"}</span>
              </a>
            </div>
          </section>
        </SpotlightCard>
      </Reveal>
    </div>
  );
}
