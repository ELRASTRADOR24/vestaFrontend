import "./globals.css";
import type { Metadata } from "next";
import { ThemeProvider } from "@/components/theme-provider";
import Link from "next/link";
import { Header } from "@/components/header";
import { FavoritesProvider } from "@/app/context/FavoritesContext";
import { LangProvider } from "@/app/context/language";
import { AuthProvider } from "@/app/context/AuthContext";

export const metadata: Metadata = {
  title: "VESTA | Premium Sports Data",
  description:
    "VESTA - Live football scores, transfers, stats and match details. The ultimate sports platform.",
  keywords: ["football", "live scores", "transfers", "stats", "sports"],
  authors: [{ name: "VESTA Team" }],
  openGraph: {
    title: "VESTA",
    description: "Live sports scores & stats platform",
    url: "https://vesta.com",
    siteName: "VESTA",
    images: [{ url: "/og-image.png", width: 1200, height: 630 }],
    locale: "en_US",
    type: "website",
  },
  twitter: {
    card: "summary_large_image",
    title: "VESTA",
    description: "Live sports scores & stats platform",
  },
  icons: { icon: "/favicon.ico", apple: "/apple-touch-icon.png" },
};

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html lang="en" suppressHydrationWarning>
      <body className="antialiased" suppressHydrationWarning>
        <ThemeProvider
          attribute="class"
          defaultTheme="system"
          enableSystem
          disableTransitionOnChange
        >
          <LangProvider>
            <AuthProvider>
              <FavoritesProvider>
                <Header />

                <main className="container mx-auto px-4 py-8 min-h-[calc(100vh-200px)] selection:bg-primary selection:text-white">
                  {children}
                </main>

                <footer className="mt-16 p-8 text-center border-t border-border bg-black/20">
                  <div className="flex flex-col items-center gap-4">
                    <Link href="/about" className="text-sm font-bold uppercase tracking-widest text-muted-foreground hover:text-primary transition-colors">
                      About Project
                    </Link>
                    <p className="text-xs text-muted-foreground/50">
                      © 2026 VESTA. All rights reserved.
                    </p>
                  </div>
                </footer>
              </FavoritesProvider>
            </AuthProvider>
          </LangProvider>
        </ThemeProvider>
      </body>
    </html>
  );
}
