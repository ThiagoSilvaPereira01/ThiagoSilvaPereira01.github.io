import type { MetadataRoute } from "next";
import { perfil } from "@/data/perfil";
import { projetos } from "@/data/projetos";
import { stack } from "@/data/stack";

export const dynamic = "force-static";

export default function sitemap(): MetadataRoute.Sitemap {
  const base = perfil.site;
  const now = new Date();

  return [
    { url: `${base}/`, lastModified: now },
    { url: `${base}/projetos/`, lastModified: now },
    { url: `${base}/stack/`, lastModified: now },
    { url: `${base}/contribuicoes/`, lastModified: now },
    ...projetos.map((p) => ({
      url: `${base}/projetos/${p.slug}/`,
      lastModified: now,
    })),
    ...stack.map((t) => ({
      url: `${base}/stack/${t.slug}/`,
      lastModified: now,
    })),
  ];
}
