"use client";

import Link from "next/link";
import { categoriasOrdem, stack } from "@/data/stack";
import { useLanguage } from "@/components/LanguageProvider";

export function StackContent() {
  const { lang } = useLanguage();
  const isEn = lang === "en";

  return (
    <div className="space-y-12">
      <div className="space-y-2">
        <h1 className="text-3xl font-extrabold tracking-tight">Stack</h1>
        <p className="max-w-2xl text-sm leading-relaxed sm:text-base" style={{ color: "var(--text-muted)" }}>
          {isEn
            ? "Technologies I actively use across corporate systems and personal projects. Click any item to see where it was applied."
            : "Tecnologias que uso na prática em sistemas corporativos e projetos pessoais. Clique em cada item para ver onde apliquei."}
        </p>
      </div>

      {categoriasOrdem.map((cat) => {
        const items = stack.filter((t) => t.categoria === cat.nome);
        return (
          <section key={cat.id} id={cat.id} className="space-y-4 scroll-mt-24">
            <h2 className="text-lg font-bold tracking-tight">{cat.nome}</h2>
            <div className="grid gap-3 sm:grid-cols-2">
              {items.map((tec) => (
                <Link
                  key={tec.slug}
                  href={`/stack/${tec.slug}/`}
                  className="rounded-xl border p-5 transition-colors hover:border-neutral-400 dark:hover:border-neutral-600"
                  style={{
                    borderColor: "var(--border)",
                    backgroundColor: "var(--surface)",
                  }}
                >
                  <h3 className="text-base font-bold">{tec.nome}</h3>
                  <p className="mt-1.5 text-sm leading-relaxed" style={{ color: "var(--text-muted)" }}>
                    {tec.resumo}
                  </p>
                </Link>
              ))}
            </div>
          </section>
        );
      })}
    </div>
  );
}
