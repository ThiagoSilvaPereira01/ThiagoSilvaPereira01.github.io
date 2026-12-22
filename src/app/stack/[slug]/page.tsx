import type { Metadata } from "next";
import { notFound } from "next/navigation";
import { stack } from "@/data/stack";
import { StackDetalheContent } from "./StackDetalheContent";

export function generateStaticParams() {
  return stack.map((t) => ({ slug: t.slug }));
}

export async function generateMetadata({
  params,
}: {
  params: Promise<{ slug: string }>;
}): Promise<Metadata> {
  const { slug } = await params;
  const tec = stack.find((t) => t.slug === slug);
  if (!tec) return { title: "Stack" };
  return {
    title: tec.nome,
    description: tec.resumo,
  };
}

export default async function StackDetalhePage({
  params,
}: {
  params: Promise<{ slug: string }>;
}) {
  const { slug } = await params;
  const tec = stack.find((t) => t.slug === slug);
  if (!tec) notFound();
  return <StackDetalheContent tecnologia={tec} />;
}
