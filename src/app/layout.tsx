import type { Metadata } from "next";
import "./globals.css";
import { ThemeProvider } from "@/components/ThemeProvider";
import { LanguageProvider } from "@/components/LanguageProvider";
import { Header } from "@/components/Header";
import { Footer } from "@/components/Footer";
import { perfil } from "@/data/perfil";

export const metadata: Metadata = {
  metadataBase: new URL(perfil.site),
  title: {
    default: `${perfil.nome} — ${perfil.cargo}`,
    template: `%s · ${perfil.nomeCurto}`,
  },
  description: perfil.resumo,
  openGraph: {
    title: `${perfil.nome} — ${perfil.cargo}`,
    description: `${perfil.subcargo} · ${perfil.local}`,
    url: perfil.site,
    siteName: perfil.nome,
    locale: "pt_BR",
    type: "website",
    images: [
      {
        url: "/og-image.png",
        width: 1200,
        height: 630,
        alt: `${perfil.nome} — ${perfil.cargo}`,
      },
    ],
  },
  twitter: {
    card: "summary_large_image",
    title: `${perfil.nome} — ${perfil.cargo}`,
    description: perfil.subcargo,
    images: ["/og-image.png"],
  },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="pt-BR" suppressHydrationWarning>
      <head>
        <link rel="preconnect" href="https://fonts.googleapis.com" />
        <link rel="preconnect" href="https://fonts.gstatic.com" crossOrigin="anonymous" />
        <link
          href="https://fonts.googleapis.com/css2?family=Inter:wght@400;500;600&family=JetBrains+Mono:wght@400;500&family=Plus+Jakarta+Sans:wght@600;700;800&display=swap"
          rel="stylesheet"
        />
      </head>
      <body className="min-h-screen antialiased">
        <ThemeProvider>
          <LanguageProvider>
            <Header />
            <main className="mx-auto max-w-5xl px-4 py-10 sm:px-6 sm:py-14">
              {children}
            </main>
            <Footer />
          </LanguageProvider>
        </ThemeProvider>
      </body>
    </html>
  );
}
