import type { Metadata } from "next";
import Script from "next/script";
import { LanguageProvider } from "@/lib/i18n";
import "./globals.css";

export const metadata: Metadata = {
  title: "VentureProof AI",
  description: "Kanıt odaklı AI girişim doğrulama, pazar araştırması ve lansman planlama platformu."
};

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="tr" data-scroll-behavior="smooth">
      <body>
        <LanguageProvider>{children}</LanguageProvider>
        <link rel="stylesheet" href="/site-visit-preference-v1.css" />
        <Script src="/site-visit-preference-v1.js" strategy="afterInteractive" referrerPolicy="no-referrer"
          data-site-origin="https://ventureproof.seymata.com" data-auth-probe="ventureproof" />
      </body>
    </html>
  );
}
