"use client";

import { useState } from "react";
import Link from "next/link";
import {
  ArrowDown,
  ArrowRight,
  ArrowUpRight,
  Download,
  Github,
  Linkedin,
  Mail,
} from "lucide-react";
import { perfil } from "@/data/perfil";
import { projetos } from "@/data/projetos";
import { stack } from "@/data/stack";
import { contribuicoesResumo } from "@/data/contribuicoes";
import { en } from "@/data/en";
import { useLanguage } from "@/components/LanguageProvider";
import { Reveal } from "@/components/Reveal";
import { CountUp } from "@/components/CountUp";
import { SpotlightCard } from "@/components/SpotlightCard";
import { ScrollTimeline } from "@/components/ScrollTimeline";
import { SerifMarquee } from "@/components/SerifMarquee";

export function HomeContent() {
  const { lang } = useLanguage();
  const isEn = lang === "en";

  const [lens, setLens] = useState({ x: 50, y: 50, active: false });
  const [parallax, setParallax] = useState({ x: 0, y: 0 });

  const destaques = projetos.filter((p) => p.destaque);

  const handleHeroMove = (e: React.MouseEvent<HTMLElement>) => {
    const rect = e.currentTarget.getBoundingClientRect();
    const nx = (e.clientX - rect.left) / rect.width - 0.5;
    const ny = (e.clientY - rect.top) / rect.height - 0.5;
    setParallax({ x: nx, y: ny });
  };

  const handlePortraitMove = (e: React.MouseEvent<HTMLDivElement>) => {
    const rect = e.currentTarget.getBoundingClientRect();
    setLens({
      x: e.clientX - rect.left,
      y: e.clientY - rect.top,
      active: true,
    });
  };

  return (
    <div className="space-y-28 sm:space-y-32">
      {/* STAGE 1 — FULL-VIEWPORT EDITORIAL HERO + CURSOR RADIAL MASK REVEAL */}
      <section
        onMouseMove={handleHeroMove}
        onMouseLeave={() => setParallax({ x: 0, y: 0 })}
        className="relative flex min-h-[82vh] flex-col justify-between overflow-hidden rounded-2xl border bg-black px-6 pt-8 pb-6 text-white sm:px-10 sm:pt-10"
        style={{ borderColor: "#222222" }}
      >
        {/* Top Row: Stacked Editorial Serif Left + PORTFOLIO label Right */}
        <div className="relative z-20 flex flex-wrap items-start justify-between gap-6">
          <div className="space-y-3">
            <h1 className="font-serif-editorial text-5xl font-semibold tracking-tight leading-[0.88] sm:text-7xl md:text-8xl">
              <span className="block">THIAGO</span>
              <span className="block italic font-normal text-neutral-300">
                SILVA
              </span>
            </h1>
            <p className="max-w-md text-xs tracking-wide text-neutral-400 sm:text-sm">
              {isEn
                ? "Full Stack Developer · React / Next.js · C# / .NET · Studying DevOps"
                : "Desenvolvedor Full Stack · React / Next.js · C# / .NET · Estudando DevOps"}
            </p>
          </div>

          <div className="flex flex-col items-end gap-3">
            <span className="font-mono text-[11px] uppercase tracking-[0.28em] text-neutral-400">
              PORTFOLIO
            </span>
            <div
              className="inline-flex items-center gap-2 rounded-full border px-3 py-1 text-[11px] font-mono text-neutral-300"
              style={{ borderColor: "#262626", backgroundColor: "#0a0a0a" }}
            >
              <span className="relative flex h-2 w-2">
                <span className="animate-pulse-ring absolute inline-flex h-full w-full rounded-full bg-white" />
                <span className="relative inline-flex h-2 w-2 rounded-full bg-white" />
              </span>
              <span>
                {isEn ? "Curitiba, PR · BNE Intern" : "Curitiba – PR · Estágio BNE"}
              </span>
            </div>
          </div>
        </div>

        {/* Center Portrait with Signature Cursor-Tracking Radial Lens Reveal */}
        <div className="relative z-10 my-4 flex items-end justify-center sm:-mt-10 md:-mt-16">
          {/* Subtle ambient radial glow behind silhouette so dark blazer separates from pure black */}
          <div
            aria-hidden="true"
            className="pointer-events-none absolute bottom-6 h-72 w-72 rounded-full opacity-25 blur-3xl sm:h-96 sm:w-96"
            style={{
              background:
                "radial-gradient(circle, rgba(255,255,255,0.45) 0%, transparent 70%)",
            }}
          />

          <div
            onMouseMove={handlePortraitMove}
            onMouseLeave={() => setLens((l) => ({ ...l, active: false }))}
            className="relative w-72 cursor-crosshair select-none sm:w-88 md:w-[410px] transition-transform duration-300 ease-out"
            style={{
              transform: `translate3d(${parallax.x * 12}px, ${parallax.y * 6}px, 0)`,
            }}
          >
            {/* Base studio B&W portrait */}
            {/* eslint-disable-next-line @next/next/no-img-element */}
            <img
              src="/thiago-portrait.png"
              alt="Thiago Pereira da Silva — Desenvolvedor Full Stack"
              className="block w-full object-contain"
            />

            {/* Alternate inverted/editorial reveal layer clipped by cursor-tracking radial lens */}
            <div
              aria-hidden="true"
              className="pointer-events-none absolute inset-0 transition-opacity duration-200"
              style={{
                opacity: lens.active ? 1 : 0,
                WebkitMaskImage: `radial-gradient(circle 115px at ${lens.x}px ${lens.y}px, black 50%, transparent 100%)`,
                maskImage: `radial-gradient(circle 115px at ${lens.x}px ${lens.y}px, black 50%, transparent 100%)`,
              }}
            >
              {/* eslint-disable-next-line @next/next/no-img-element */}
              <img
                src="/thiago-portrait.png"
                alt=""
                className="block w-full object-contain invert contrast-125"
              />
            </div>

            {/* Bottom seamless black fade */}
            <div
              aria-hidden="true"
              className="pointer-events-none absolute inset-x-0 bottom-0 h-28"
              style={{
                background:
                  "linear-gradient(to top, #000000 10%, rgba(0,0,0,0.75) 55%, transparent 100%)",
              }}
            />

            {/* Subtle hover hint badge */}
            <div
              aria-hidden="true"
              className="pointer-events-none hidden md:flex items-center gap-1.5 absolute bottom-6 left-1/2 -translate-x-1/2 rounded-full border px-3 py-1 font-mono text-[10px] uppercase tracking-[0.2em] text-neutral-400 transition-opacity duration-300"
              style={{
                borderColor: "#262626",
                backgroundColor: "rgba(0,0,0,0.8)",
                opacity: lens.active ? 0 : 0.75,
              }}
            >
              <span>{isEn ? "Move cursor over portrait" : "Passe o mouse no retrato"}</span>
            </div>
          </div>

          {/* Floating developer.ts card on desktop right */}
          <div
            className="animate-float-slow hidden lg:block absolute right-0 bottom-12 w-68 rounded-xl border p-4 text-left shadow-2xl"
            style={{
              borderColor: "#262626",
              backgroundColor: "rgba(10, 10, 10, 0.9)",
              backdropFilter: "blur(8px)",
            }}
          >
            <div
              className="mb-2 flex items-center justify-between border-b pb-2"
              style={{ borderColor: "#1f1f1f" }}
            >
              <span className="font-mono text-[10.5px] text-neutral-400">
                &lt;/&gt; developer.ts
              </span>
              <span className="flex gap-1.5">
                <span className="h-2 w-2 rounded-full bg-neutral-700" />
                <span className="h-2 w-2 rounded-full bg-neutral-500" />
                <span className="h-2 w-2 rounded-full bg-white" />
              </span>
            </div>
            <pre className="font-mono text-[11px] leading-relaxed text-neutral-300">
{`const thiago = {
  role: "Full Stack",
  stack: [".NET", "Next.js", "SQL"],
  work: "BNE (Estágio)",
  studying: "DevOps"
};`}
            </pre>
          </div>
        </div>

        {/* Bottom Row: CTAs Left + Scroll Cue Center + Minimal Social Icons Right */}
        <div className="relative z-20 flex flex-wrap items-center justify-between gap-4 border-t pt-5" style={{ borderColor: "#1a1a1a" }}>
          <div className="flex flex-wrap items-center gap-3">
            <Link
              href="/projetos/"
              className="inline-flex items-center gap-2 rounded-full bg-white px-5 py-2.5 text-xs font-bold uppercase tracking-wider text-black transition-transform duration-200 hover:scale-[1.03]"
            >
              <span>{isEn ? "View Projects" : "Ver Projetos"}</span>
              <ArrowUpRight className="h-4 w-4" />
            </Link>
            <a
              href={isEn ? perfil.cvEn : perfil.cvPt}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-2 rounded-full border px-5 py-2.5 text-xs font-semibold uppercase tracking-wider text-white transition-colors hover:bg-neutral-900"
              style={{ borderColor: "#333333" }}
            >
              <Download className="h-3.5 w-3.5" />
              <span>{isEn ? "Resume PDF" : "Currículo PDF"}</span>
            </a>
          </div>

          <a
            href="#trajetoria"
            aria-label="Rolar para trajetória"
            className="hidden md:inline-flex items-center gap-1.5 font-mono text-[10px] uppercase tracking-[0.25em] text-neutral-500 transition-colors hover:text-white"
          >
            <span>{isEn ? "Scroll" : "Explorar"}</span>
            <ArrowDown className="h-3.5 w-3.5 animate-bounce" />
          </a>

          <div className="flex items-center gap-2.5">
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
      </section>

      {/* STAGE 2 — "SOBRE / TRAJETÓRIA" WINDING S-CURVE SCROLL TIMELINE */}
      <ScrollTimeline isEn={isEn} />

      {/* STAGE 3 — "TECNOLOGIAS" CLEAN MONOCHROME STRIP */}
      <section className="space-y-8 text-center">
        <Reveal>
          <p
            className="font-mono text-[11px] uppercase tracking-[0.28em]"
            style={{ color: "var(--text-muted)" }}
          >
            {isEn ? "TECHNOLOGIES" : "TECNOLOGIAS"}
          </p>
        </Reveal>
        <Reveal delay={80}>
          <div className="mx-auto flex max-w-4xl flex-wrap items-center justify-center gap-3 sm:gap-4">
            {stack.map((tec) => (
              <Link
                key={tec.slug}
                href={`/stack/${tec.slug}/`}
                className="rounded-full border px-4 py-2 font-mono text-xs transition-all duration-200 hover:-translate-y-0.5 hover:border-neutral-400 dark:hover:border-white"
                style={{
                  borderColor: "var(--border)",
                  backgroundColor: "var(--surface)",
                  color: "var(--text)",
                }}
              >
                {tec.nome}
              </Link>
            ))}
          </div>
        </Reveal>
      </section>

      {/* STAGE 4 — OVERSIZED KINETIC SERIF MARQUEE WITH GHOST-ECHO */}
      <SerifMarquee isEn={isEn} />

      {/* STAGE 5 — "PROJETOS RECENTES" 50/50 ASYMMETRIC SPLIT SHOWCASE */}
      <section className="space-y-16">
        <Reveal className="text-center space-y-2">
          <p
            className="font-mono text-[11px] uppercase tracking-[0.28em]"
            style={{ color: "var(--text-muted)" }}
          >
            {isEn ? "SELECTED WORK" : "TRABALHOS SELECIONADOS"}
          </p>
          <h2 className="font-serif-editorial text-4xl font-semibold tracking-tight sm:text-5xl">
            {isEn ? "Recent Projects" : "Projetos recentes"}
          </h2>
        </Reveal>

        <div className="space-y-20">
          {destaques.map((proj, idx) => {
            const tr = isEn ? en.projetos[proj.slug] : null;
            const num = String(idx + 1).padStart(2, "0");
            const shortTitle = proj.nome.split("—")[0].trim();
            return (
              <Reveal key={proj.slug} delay={60}>
                <div className="grid items-center gap-8 lg:grid-cols-12 lg:gap-12">
                  {/* Left Column: Index + Serif Title + Description + Stack + Link */}
                  <div className="space-y-4 lg:col-span-5">
                    <div className="flex items-center gap-3">
                      <span
                        className="font-mono text-xs tracking-[0.2em]"
                        style={{ color: "var(--text-muted)" }}
                      >
                        {num}
                      </span>
                      <span
                        className="h-[1px] w-8"
                        style={{ backgroundColor: "var(--border)" }}
                      />
                      <span
                        className="font-mono text-[11px] uppercase tracking-[0.18em]"
                        style={{ color: "var(--text-muted)" }}
                      >
                        {proj.periodo}
                      </span>
                    </div>

                    <div className="relative">
                      <h3 className="font-serif-editorial text-3xl font-semibold tracking-tight sm:text-4xl">
                        {shortTitle}
                      </h3>
                      <p
                        className="mt-1 text-xs font-medium"
                        style={{ color: "var(--text-muted)" }}
                      >
                        {tr ? tr.tipo : proj.tipo}
                      </p>
                    </div>

                    <p
                      className="text-sm leading-relaxed sm:text-base"
                      style={{ color: "var(--text-muted)" }}
                    >
                      {tr ? tr.resumo : proj.resumo}
                    </p>

                    <p
                      className="font-mono text-[11px] uppercase tracking-[0.16em]"
                      style={{ color: "var(--text-muted)" }}
                    >
                      {proj.stackNomes.slice(0, 5).join(" · ")}
                    </p>

                    <div className="pt-2">
                      <Link
                        href={`/projetos/${proj.slug}/`}
                        className="group inline-flex items-center gap-2 text-sm font-semibold underline-offset-4 hover:underline"
                      >
                        <span>
                          {isEn ? "Explore case study" : "Ver detalhes do projeto"}
                        </span>
                        <ArrowUpRight className="h-4 w-4 transition-transform duration-200 group-hover:translate-x-0.5 group-hover:-translate-y-0.5" />
                      </Link>
                    </div>
                  </div>

                  {/* Right Column: Elevated Monochrome Editorial Preview Card */}
                  <div className="lg:col-span-7">
                    <Link href={`/projetos/${proj.slug}/`} className="block group">
                      <SpotlightCard className="rounded-2xl border p-7 sm:p-9">
                        <div className="flex min-h-[240px] flex-col justify-between gap-6">
                          <div className="flex items-center justify-between gap-4">
                            <span
                              className="rounded-full border px-3 py-1 font-mono text-[10.5px] uppercase tracking-[0.18em]"
                              style={{
                                borderColor: "var(--border)",
                                color: "var(--text-muted)",
                              }}
                            >
                              {proj.visibilidade}
                            </span>
                            <span
                              className="font-mono text-xs"
                              style={{ color: "var(--text-muted)" }}
                            >
                              /{proj.slug}
                            </span>
                          </div>

                          <div className="space-y-3">
                            <p className="font-serif-editorial italic text-3xl tracking-tight transition-transform duration-300 group-hover:translate-x-1.5 sm:text-4xl">
                              {tr ? tr.nome : proj.nome}
                            </p>
                            <ul
                              className="space-y-1.5 text-xs leading-relaxed"
                              style={{ color: "var(--text-muted)" }}
                            >
                              {proj.destaquesTecnicos.slice(0, 2).map((d) => (
                                <li key={d} className="flex gap-2">
                                  <span>—</span>
                                  <span>{d}</span>
                                </li>
                              ))}
                            </ul>
                          </div>

                          <div
                            className="flex items-center justify-between border-t pt-4 text-xs font-mono"
                            style={{
                              borderColor: "var(--border)",
                              color: "var(--text-muted)",
                            }}
                          >
                            <span>
                              {isEn ? "Open project page" : "Abrir página do projeto"}
                            </span>
                            <ArrowRight className="h-4 w-4 transition-transform duration-200 group-hover:translate-x-1.5" />
                          </div>
                        </div>
                      </SpotlightCard>
                    </Link>
                  </div>
                </div>
              </Reveal>
            );
          })}
        </div>

        <Reveal className="flex justify-center pt-4">
          <Link
            href="/projetos/"
            className="inline-flex items-center gap-2 rounded-full border px-6 py-3 text-xs font-semibold uppercase tracking-wider transition-all duration-200 hover:-translate-y-0.5 hover:opacity-85"
            style={{
              borderColor: "var(--border)",
              backgroundColor: "var(--surface)",
              color: "var(--text)",
            }}
          >
            <span>
              {isEn
                ? `View all ${projetos.length} projects`
                : `Ver todos os ${projetos.length} projetos`}
            </span>
            <ArrowRight className="h-3.5 w-3.5" />
          </Link>
        </Reveal>
      </section>

      {/* STAGE 6 — "VAMOS TRABALHAR JUNTOS." ASYMMETRIC CONTACT + STACKED COUNT-UP METRICS */}
      <section
        className="border-t pt-16 sm:pt-20"
        style={{ borderColor: "var(--border)" }}
      >
        <div className="grid gap-12 lg:grid-cols-12 lg:items-center">
          {/* Left Column */}
          <Reveal className="space-y-6 lg:col-span-7">
            <h2 className="font-serif-editorial text-5xl font-semibold tracking-tight leading-[0.95] sm:text-6xl">
              <span className="block">
                {isEn ? "Let’s work" : "Vamos trabalhar"}
              </span>
              <span className="block italic font-normal text-neutral-400">
                {isEn ? "together." : "juntos."}
              </span>
            </h2>

            <p
              className="max-w-md text-sm leading-relaxed sm:text-base"
              style={{ color: "var(--text-muted)" }}
            >
              {isEn
                ? "Available for Junior Full Stack opportunities in Curitiba (on-site/hybrid) and DevOps initiatives."
                : "Disponível para oportunidades Full Stack Júnior em Curitiba (presencial ou híbrido) e desafios em DevOps."}
            </p>

            <div className="pt-1">
              <a
                href={`mailto:${perfil.email}`}
                className="inline-flex items-center gap-2 rounded-full px-7 py-3.5 text-xs font-bold uppercase tracking-wider transition-transform duration-200 hover:scale-[1.03]"
                style={{
                  backgroundColor: "var(--accent)",
                  color: "var(--accent-fg)",
                }}
              >
                <Mail className="h-4 w-4" />
                <span>{isEn ? "Send me an email" : "Escrever um e-mail"}</span>
              </a>
            </div>

            <div
              className="flex flex-wrap items-center gap-6 pt-2 text-xs font-mono"
              style={{ color: "var(--text-muted)" }}
            >
              <a
                href={perfil.linkedin}
                target="_blank"
                rel="noopener noreferrer"
                className="hover:underline"
              >
                LinkedIn ↗
              </a>
              <a
                href={perfil.github}
                target="_blank"
                rel="noopener noreferrer"
                className="hover:underline"
              >
                GitHub ↗
              </a>
              <a
                href={isEn ? perfil.cvEn : perfil.cvPt}
                target="_blank"
                rel="noopener noreferrer"
                className="hover:underline"
              >
                {isEn ? "Resume PDF ↗" : "Currículo PDF ↗"}
              </a>
            </div>
          </Reveal>

          {/* Right Column: 3 Stacked Animated Count-Up Verified Metrics */}
          <div className="space-y-8 lg:col-span-5 lg:border-l lg:pl-12" style={{ borderColor: "var(--border)" }}>
            <Reveal delay={60}>
              <p className="font-serif-editorial text-5xl font-semibold tracking-tight sm:text-6xl">
                +<CountUp target={contribuicoesResumo.totalCommitsEmpresa} />
              </p>
              <p
                className="mt-1 font-mono text-[11px] uppercase tracking-[0.22em]"
                style={{ color: "var(--text-muted)" }}
              >
                {isEn
                  ? "VERIFIED COMMITS — BNE INTERNSHIP"
                  : "COMMITS VERIFICADOS — ESTÁGIO BNE"}
              </p>
            </Reveal>

            <Reveal delay={140}>
              <p className="font-serif-editorial text-5xl font-semibold tracking-tight sm:text-6xl">
                +<CountUp target={149} />
              </p>
              <p
                className="mt-1 font-mono text-[11px] uppercase tracking-[0.22em]"
                style={{ color: "var(--text-muted)" }}
              >
                {isEn
                  ? "ASP.NET CORE ROUTES — 3 SYSTEMS"
                  : "ROTAS ASP.NET CORE — 3 SISTEMAS"}
              </p>
            </Reveal>

            <Reveal delay={220}>
              <p className="font-serif-editorial text-5xl font-semibold tracking-tight sm:text-6xl">
                <CountUp target={contribuicoesResumo.reposPublicosGithub} />
              </p>
              <p
                className="mt-1 font-mono text-[11px] uppercase tracking-[0.22em]"
                style={{ color: "var(--text-muted)" }}
              >
                {isEn
                  ? "PUBLIC REPOSITORIES — GITHUB"
                  : "REPOSITÓRIOS PÚBLICOS — GITHUB"}
              </p>
            </Reveal>
          </div>
        </div>
      </section>
    </div>
  );
}
