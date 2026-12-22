"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { Moon, Sun, FileText } from "lucide-react";
import { useTheme } from "./ThemeProvider";
import { useLanguage } from "./LanguageProvider";
import { perfil } from "@/data/perfil";
import { en } from "@/data/en";

export function Header() {
  const pathname = usePathname();
  const { theme, toggleTheme } = useTheme();
  const { lang, setLang } = useLanguage();

  const navItems = [
    { href: "/projetos/", label: lang === "en" ? en.nav.projetos : "Projetos" },
    { href: "/stack/", label: lang === "en" ? en.nav.stack : "Stack" },
    {
      href: "/contribuicoes/",
      label: lang === "en" ? en.nav.contribuicoes : "Contribuições",
    },
  ];

  const isHome = pathname === "/" || pathname === "";

  return (
    <header
      className="sticky top-0 z-40 border-b backdrop-blur-md"
      style={{
        borderColor: "var(--border)",
        backgroundColor: "color-mix(in srgb, var(--bg) 88%, transparent)",
      }}
    >
      <div className="mx-auto flex max-w-5xl flex-wrap items-center justify-between gap-3 px-4 py-3.5 sm:px-6">
        {isHome ? (
          <a
            href={perfil.github}
            target="_blank"
            rel="noopener noreferrer"
            className="text-sm font-bold tracking-tight transition-opacity hover:opacity-80"
          >
            {perfil.nomeCurto}
            <span
              className="ml-1.5 font-mono text-xs font-normal"
              style={{ color: "var(--accent-text)" }}
            >
              /dev
            </span>
          </a>
        ) : (
          <Link
            href="/"
            className="text-sm font-bold tracking-tight transition-opacity hover:opacity-80"
          >
            {perfil.nomeCurto}
            <span
              className="ml-1.5 font-mono text-xs font-normal"
              style={{ color: "var(--accent-text)" }}
            >
              /dev
            </span>
          </Link>
        )}

        <nav
          aria-label="Navegação principal"
          className="flex items-center gap-4 text-sm sm:gap-6"
        >
          {navItems.map((item) => {
            const active = pathname.startsWith(item.href.replace(/\/$/, ""));
            return (
              <Link
                key={item.href}
                href={item.href}
                className="transition-colors"
                style={{
                  color: active ? "var(--accent-text)" : "var(--text-muted)",
                  fontWeight: active ? 600 : 500,
                }}
              >
                {item.label}
              </Link>
            );
          })}
        </nav>

        <div className="flex items-center gap-2">
          <a
            href={lang === "en" ? perfil.cvEn : perfil.cvPt}
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex items-center gap-1.5 rounded-md border px-2.5 py-1.5 text-xs font-medium transition-colors hover:opacity-85"
            style={{
              borderColor: "var(--border)",
              backgroundColor: "var(--surface)",
              color: "var(--text)",
            }}
          >
            <FileText className="h-3.5 w-3.5" />
            <span>{lang === "en" ? "Resume" : "Currículo"}</span>
          </a>

          <div
            className="inline-flex rounded-md border p-0.5 text-xs font-mono"
            style={{
              borderColor: "var(--border)",
              backgroundColor: "var(--surface)",
            }}
          >
            <button
              type="button"
              onClick={() => setLang("pt")}
              aria-label="Português"
              className="rounded px-2 py-1 transition-colors cursor-pointer"
              style={{
                backgroundColor:
                  lang === "pt" ? "var(--accent-soft)" : "transparent",
                color: lang === "pt" ? "var(--accent-text)" : "var(--text-muted)",
                fontWeight: lang === "pt" ? 600 : 400,
              }}
            >
              PT
            </button>
            <button
              type="button"
              onClick={() => setLang("en")}
              aria-label="English"
              className="rounded px-2 py-1 transition-colors cursor-pointer"
              style={{
                backgroundColor:
                  lang === "en" ? "var(--accent-soft)" : "transparent",
                color: lang === "en" ? "var(--accent-text)" : "var(--text-muted)",
                fontWeight: lang === "en" ? 600 : 400,
              }}
            >
              EN
            </button>
          </div>

          <button
            type="button"
            onClick={toggleTheme}
            aria-label={
              theme === "dark" ? "Ativar modo claro" : "Ativar modo escuro"
            }
            className="inline-flex h-8 w-8 items-center justify-center rounded-md border transition-colors cursor-pointer hover:opacity-80"
            style={{
              borderColor: "var(--border)",
              backgroundColor: "var(--surface)",
              color: "var(--text)",
            }}
          >
            {theme === "dark" ? (
              <Sun className="h-4 w-4" />
            ) : (
              <Moon className="h-4 w-4" />
            )}
          </button>
        </div>
      </div>
    </header>
  );
}
