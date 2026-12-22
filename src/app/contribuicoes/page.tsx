import type { Metadata } from "next";
import { ContribuicoesContent } from "./ContribuicoesContent";

export const metadata: Metadata = {
  title: "Contribuições",
  description:
    "Contagens verificadas de entregas em repositórios corporativos (Azure DevOps) e GitHub público.",
};

export default function ContribuicoesPage() {
  return <ContribuicoesContent />;
}
