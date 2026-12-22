"use client";

import { Github, Linkedin, Mail } from "lucide-react";
import { perfil } from "@/data/perfil";
import { useLanguage } from "./LanguageProvider";

export function Footer() {
  const { lang } = useLanguage();

  return (
    <footer
      className="mt-24 border-t"
      style={{
        borderColor: "var(--border)",
        backgroundColor: "var(--bg)",
      }}
    >
      <div className="mx-auto flex max-w-6xl flex-col items-start justify-between gap-6 px-4 py-10 text-sm sm:flex-row sm:items-center sm:px-6">
        <div>
          <p className="font-display text-lg tracking-wider">THIAGO SILVA</p>
          <p className="text-xs" style={{ color: "var(--text-muted)" }}>
            {lang === "en"
              ? "Full Stack Developer · Curitiba, PR · React / Next.js · C# / .NET"
              : "Desenvolvedor Full Stack · Curitiba – PR · React / Next.js · C# / .NET"}
          </p>
        </div>
        <div
          className="flex flex-wrap items-center gap-5 text-xs font-medium"
          style={{ color: "var(--text-muted)" }}
        >
          <a
            href={perfil.github}
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex items-center gap-1.5 transition-colors hover:text-[var(--text)]"
          >
            <Github className="h-4 w-4" />
            <span>GitHub</span>
          </a>
          <a
            href={perfil.linkedin}
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex items-center gap-1.5 transition-colors hover:text-[var(--text)]"
          >
            <Linkedin className="h-4 w-4" />
            <span>LinkedIn</span>
          </a>
          <a
            href={`mailto:${perfil.email}`}
            className="inline-flex items-center gap-1.5 transition-colors hover:text-[var(--text)]"
          >
            <Mail className="h-4 w-4" />
            <span>{perfil.email}</span>
          </a>
        </div>
      </div>
    </footer>
  );
}
