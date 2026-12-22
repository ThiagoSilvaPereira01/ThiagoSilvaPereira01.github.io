/* eslint-disable @next/next/no-page-custom-font */
import type { Metadata } from "next";
import "./globals.css";
import { ThemeProvider } from "@/components/ThemeProvider";
import { LanguageProvider } from "@/components/LanguageProvider";
import { Header } from "@/components/Header";
import { Footer } from "@/components/Footer";
import { AmbientBackground } from "@/components/AmbientBackground";
import { ScrollProgress } from "@/components/ScrollProgress";
import { Preloader } from "@/components/Preloader";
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
    <html lang="pt-BR" className="dark" suppressHydrationWarning>
      <head>
        <link rel="preconnect" href="https://fonts.googleapis.com" />
        <link
          rel="preconnect"
          href="https://fonts.gstatic.com"
          crossOrigin="anonymous"
        />
        <link
          href="https://fonts.googleapis.com/css2?family=Bebas+Neue&family=Inter:wght@400;500;600&family=JetBrains+Mono:wght@400;500&family=Playfair+Display:ital,wght@0,500;0,600;0,700;1,400;1,500&family=Plus+Jakarta+Sans:wght@600;700;800&display=swap"
          rel="stylesheet"
        />
      </head>
      <body className="min-h-screen antialiased">
        <ThemeProvider>
          <LanguageProvider>
            <Preloader />
            <ScrollProgress />
            <AmbientBackground />
            <Header />
            <main className="mx-auto max-w-6xl px-4 py-8 sm:px-6 sm:py-12">
              {children}
            </main>
            <Footer />
          </LanguageProvider>
        </ThemeProvider>
      </body>
    </html>
  );
}
