import type { Metadata } from "next";
import { notFound } from "next/navigation";
import { projetos } from "@/data/projetos";
import { ProjetoDetalheContent } from "./ProjetoDetalheContent";

export function generateStaticParams() {
  return projetos.map((p) => ({ slug: p.slug }));
}

export async function generateMetadata({
  params,
}: {
  params: Promise<{ slug: string }>;
}): Promise<Metadata> {
  const { slug } = await params;
  const proj = projetos.find((p) => p.slug === slug);
  if (!proj) return { title: "Projeto" };
  return {
    title: proj.nome,
    description: proj.resumo,
  };
}

export default async function ProjetoDetalhePage({
  params,
}: {
  params: Promise<{ slug: string }>;
}) {
  const { slug } = await params;
  const proj = projetos.find((p) => p.slug === slug);
  if (!proj) notFound();
  return <ProjetoDetalheContent projeto={proj} />;
}
