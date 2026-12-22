"use client";

import { useEffect, useRef, useState } from "react";
import { Reveal } from "./Reveal";

interface Milestone {
  ano: string;
  titulo: string;
  descricao: string;
  lado: "left" | "right";
}

const marcosPt: Milestone[] = [
  {
    ano: "2018 – 2022",
    titulo: "Base Técnica — IFPR",
    descricao:
      "Formação no Ensino Médio Técnico pelo Instituto Federal do Paraná, consolidando disciplina de estudo e resolução prática de problemas.",
    lado: "left",
  },
  {
    ano: "11/2023 – 03/2024",
    titulo: "Liderança Criativa — T-SB SPORTS",
    descricao:
      "Coordenação de equipe de artistas digitais em Curitiba, organizando prazos, orçamentos, padrões visuais e controle de qualidade.",
    lado: "right",
  },
  {
    ano: "01/2025",
    titulo: "ADS (UniCesumar) & UX/UI (EBAC)",
    descricao:
      "Início da graduação em Análise e Desenvolvimento de Sistemas (previsão 01/2028) e formação em UX/UI Design pela EBAC.",
    lado: "left",
  },
  {
    ano: "06/2026 – atual",
    titulo: "Estágio Full Stack — BNE",
    descricao:
      "Desenvolvimento ponta a ponta de Delfos, SnackPay e AccessManager com C#/.NET, Next.js, TypeScript, SQL, SignalR, Docker e AKS.",
    lado: "right",
  },
  {
    ano: "Agora",
    titulo: "Projetos Públicos & Trilha DevOps",
    descricao:
      "Consolidação de projetos open-source no GitHub (Acesso Único, Atelier, Lotus) e estudos práticos em Linux, Docker, CI/CD e Cloud.",
    lado: "left",
  },
];

const marcosEn: Milestone[] = [
  {
    ano: "2018 – 2022",
    titulo: "Technical Foundation — IFPR",
    descricao:
      "Technical High School at Instituto Federal do Paraná, building study discipline and structured problem-solving.",
    lado: "left",
  },
  {
    ano: "11/2023 – 03/2024",
    titulo: "Creative Lead — T-SB SPORTS",
    descricao:
      "Led a team of digital artists in Curitiba, managing visual standards, project estimates, schedules, and quality assurance.",
    lado: "right",
  },
  {
    ano: "01/2025",
    titulo: "ADS Degree & UX/UI (EBAC)",
    descricao:
      "Started Systems Analysis and Development at UniCesumar (expected 01/2028) alongside UX/UI Design training at EBAC.",
    lado: "left",
  },
  {
    ano: "06/2026 – Present",
    titulo: "Full Stack Internship — BNE",
    descricao:
      "End-to-end engineering across Delfos, SnackPay, and AccessManager using C#/.NET, Next.js, TypeScript, SQL, SignalR, Docker, and AKS.",
    lado: "right",
  },
  {
    ano: "Now",
    titulo: "Open Source & DevOps Track",
    descricao:
      "Growing public GitHub work (Acesso Único, Atelier, Lotus) while studying Linux, Docker, CI/CD, and Cloud.",
    lado: "left",
  },
];

export function ScrollTimeline({ isEn }: { isEn: boolean }) {
  const sectionRef = useRef<HTMLDivElement>(null);
  const pathRef = useRef<SVGPathElement>(null);
  const [drawPct, setDrawPct] = useState(0);
  const [pathLen, setPathLen] = useState(1200);

  const marcos = isEn ? marcosEn : marcosPt;

  useEffect(() => {
    if (pathRef.current) {
      setPathLen(pathRef.current.getTotalLength());
    }

    const onScroll = () => {
      const el = sectionRef.current;
      if (!el) return;
      const rect = el.getBoundingClientRect();
      const vh = window.innerHeight;
      const raw = (vh * 0.72 - rect.top) / (rect.height + vh * 0.2);
      setDrawPct(Math.min(1, Math.max(0, raw)));
    };

    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  const nodeY = [80, 260, 440, 620, 800];
  const nodeX = [100, 142, 58, 142, 100];

  return (
    <section id="trajetoria" ref={sectionRef} className="scroll-mt-24 space-y-14">
      <Reveal className="text-center space-y-2">
        <p
          className="font-mono text-[11px] uppercase tracking-[0.28em]"
          style={{ color: "var(--text-muted)" }}
        >
          {isEn ? "ABOUT" : "SOBRE"}
        </p>
        <h2 className="font-serif-editorial text-4xl font-semibold tracking-tight sm:text-5xl">
          {isEn ? "Journey" : "Trajetória"}
        </h2>
      </Reveal>

      <div className="relative mx-auto max-w-4xl py-4">
        {/* Winding S-curve SVG (desktop) */}
        <svg
          aria-hidden="true"
          viewBox="0 0 200 880"
          fill="none"
          preserveAspectRatio="none"
          className="pointer-events-none hidden md:block absolute top-0 left-1/2 h-full w-48 -translate-x-1/2"
        >
          {/* Base faint track */}
          <path
            d="M 100 20 C 100 120, 160 170, 142 260 C 124 350, 40 350, 58 440 C 76 530, 160 530, 142 620 C 124 710, 100 740, 100 860"
            stroke="var(--border)"
            strokeWidth="1.5"
          />
          {/* Scroll-drawn active white curve */}
          <path
            ref={pathRef}
            d="M 100 20 C 100 120, 160 170, 142 260 C 124 350, 40 350, 58 440 C 76 530, 160 530, 142 620 C 124 710, 100 740, 100 860"
            stroke="var(--accent)"
            strokeWidth="2"
            strokeLinecap="round"
            strokeDasharray={pathLen}
            strokeDashoffset={pathLen * (1 - drawPct)}
          />
          {nodeY.map((cy, idx) => {
            const threshold = (idx + 0.3) / marcos.length;
            const active = drawPct >= threshold * 0.85;
            return (
              <g key={cy}>
                <circle
                  cx={nodeX[idx]}
                  cy={cy}
                  r={active ? 6 : 4}
                  fill={active ? "var(--accent)" : "var(--border)"}
                  style={{ transition: "all 300ms ease" }}
                />
                {active && (
                  <circle
                    cx={nodeX[idx]}
                    cy={cy}
                    r="11"
                    fill="none"
                    stroke="var(--accent)"
                    strokeOpacity="0.28"
                    strokeWidth="1.5"
                  />
                )}
              </g>
            );
          })}
        </svg>

        {/* Alternating Left / Right Milestones */}
        <div className="space-y-12 md:space-y-16">
          {marcos.map((item, idx) => {
            const isLeft = item.lado === "left";
            return (
              <Reveal key={item.titulo} delay={idx * 70}>
                <div className="grid items-center gap-4 md:grid-cols-12">
                  <div
                    className={`md:col-span-5 ${
                      isLeft
                        ? "md:col-start-1 md:text-right"
                        : "md:col-start-8 md:text-left"
                    }`}
                  >
                    <span
                      className="font-mono text-xs tracking-[0.18em]"
                      style={{ color: "var(--text-muted)" }}
                    >
                      {item.ano}
                    </span>
                    <h3 className="mt-1 font-serif-editorial text-xl font-semibold sm:text-2xl">
                      {item.titulo}
                    </h3>
                    <p
                      className="mt-2 text-sm leading-relaxed"
                      style={{ color: "var(--text-muted)" }}
                    >
                      {item.descricao}
                    </p>
                  </div>
                </div>
              </Reveal>
            );
          })}
        </div>
      </div>
    </section>
  );
}
