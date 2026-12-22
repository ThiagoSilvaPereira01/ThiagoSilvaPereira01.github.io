import type { Metadata } from "next";
import { StackContent } from "./StackContent";

export const metadata: Metadata = {
  title: "Stack",
  description:
    "Tecnologias que utilizo no dia a dia em Back-end (.NET), Front-end (React/Next.js), Bancos de Dados e DevOps.",
};

export default function StackPage() {
  return <StackContent />;
}
