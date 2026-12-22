import type { Metadata } from "next";
import { ProjetosContent } from "./ProjetosContent";

export const metadata: Metadata = {
  title: "Projetos",
  description:
    "Sistemas corporativos em .NET e Next.js no BNE e projetos públicos de código aberto.",
};

export default function ProjetosPage() {
  return <ProjetosContent />;
}
