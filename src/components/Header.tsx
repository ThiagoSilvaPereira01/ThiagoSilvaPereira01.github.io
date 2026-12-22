"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { ArrowUpRight, Moon, Sun } from "lucide-react";
import { useTheme } from "./ThemeProvider";
import { useLanguage } from "./LanguageProvider";
import { perfil } from "@/data/perfil";
import { en } from "@/data/en";

export function Header() {
  const pathname = usePathname();
  const { theme, toggleTheme } = useTheme();
  const { lang, setLang } = useLanguage();

  const navItems = [
    { href: "/", label: lang === "en" ? en.nav.inicio : "Início", exact: true },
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
      <div className="mx-auto flex max-w-6xl flex-wrap items-center justify-between gap-3 px-4 py-4 sm:px-6">
        {isHome ? (
          <a
            href={perfil.github}
            target="_blank"
            rel="noopener noreferrer"
            className="font-display text-xl tracking-wider transition-opacity hover:opacity-80"
          >
            THIAGO SILVA
          </a>
        ) : (
          <Link
            href="/"
            className="font-display text-xl tracking-wider transition-opacity hover:opacity-80"
          >
            THIAGO SILVA
          </Link>
        )}

        <nav
          aria-label="Navegação principal"
          className="flex items-center gap-5 text-sm sm:gap-8"
        >
          {navItems.map((item) => {
            const active = item.exact
              ? isHome
              : pathname.startsWith(item.href.replace(/\/$/, ""));
            return (
              <Link
                key={item.href}
                href={item.href}
                className="transition-colors"
                style={{
                  color: active ? "var(--text)" : "var(--text-muted)",
                  fontWeight: active ? 600 : 400,
                }}
              >
                {item.label}
              </Link>
            );
          })}
        </nav>

        <div className="flex items-center gap-2">
          <div
            className="inline-flex rounded-full border p-0.5 text-[11px] font-mono"
            style={{
              borderColor: "var(--border)",
              backgroundColor: "var(--surface)",
            }}
          >
            <button
              type="button"
              onClick={() => setLang("pt")}
              aria-label="Português"
              className="rounded-full px-2 py-1 transition-colors cursor-pointer"
              style={{
                backgroundColor: lang === "pt" ? "var(--accent)" : "transparent",
                color: lang === "pt" ? "var(--accent-fg)" : "var(--text-muted)",
                fontWeight: lang === "pt" ? 600 : 400,
              }}
            >
              PT
            </button>
            <button
              type="button"
              onClick={() => setLang("en")}
              aria-label="English"
              className="rounded-full px-2 py-1 transition-colors cursor-pointer"
              style={{
                backgroundColor: lang === "en" ? "var(--accent)" : "transparent",
                color: lang === "en" ? "var(--accent-fg)" : "var(--text-muted)",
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
            className="inline-flex h-8 w-8 items-center justify-center rounded-full border transition-colors cursor-pointer hover:opacity-80"
            style={{
              borderColor: "var(--border)",
              backgroundColor: "var(--surface)",
              color: "var(--text)",
            }}
          >
            {theme === "dark" ? (
              <Sun className="h-3.5 w-3.5" />
            ) : (
              <Moon className="h-3.5 w-3.5" />
            )}
          </button>

          <a
            href={lang === "en" ? perfil.cvEn : perfil.cvPt}
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex items-center gap-1 rounded-full px-3.5 py-1.5 text-xs font-semibold transition-opacity hover:opacity-85"
            style={{
              backgroundColor: "var(--accent)",
              color: "var(--accent-fg)",
            }}
          >
            <span>{lang === "en" ? "Resume" : "Currículo"}</span>
            <ArrowUpRight className="h-3.5 w-3.5" />
          </a>
        </div>
      </div>
    </header>
  );
}
