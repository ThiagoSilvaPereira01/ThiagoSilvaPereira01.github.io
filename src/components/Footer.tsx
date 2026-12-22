"use client";

import { perfil } from "@/data/perfil";
import { useLanguage } from "./LanguageProvider";

export function Footer() {
  const { lang } = useLanguage();

  return (
    <footer
      className="mt-20 border-t"
      style={{
        borderColor: "var(--border)",
        backgroundColor: "var(--surface)",
      }}
    >
      <div className="mx-auto flex max-w-5xl flex-col items-start justify-between gap-4 px-4 py-8 text-sm sm:flex-row sm:items-center sm:px-6">
        <div>
          <p className="font-semibold">{perfil.nome}</p>
          <p className="text-xs" style={{ color: "var(--text-muted)" }}>
            {lang === "en"
              ? "Full Stack Developer · Curitiba, PR · React / Next.js · C# / .NET"
              : "Desenvolvedor Full Stack · Curitiba – PR · React / Next.js · C# / .NET"}
          </p>
        </div>
        <div
          className="flex flex-wrap items-center gap-4 text-xs font-medium"
          style={{ color: "var(--text-muted)" }}
        >
          <a
            href={perfil.github}
            target="_blank"
            rel="noopener noreferrer"
            className="hover:underline"
          >
            GitHub
          </a>
          <a
            href={perfil.linkedin}
            target="_blank"
            rel="noopener noreferrer"
            className="hover:underline"
          >
            LinkedIn
          </a>
          <a href={`mailto:${perfil.email}`} className="hover:underline">
            {perfil.email}
          </a>
        </div>
      </div>
    </footer>
  );
}
