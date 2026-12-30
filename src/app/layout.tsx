import type { Metadata } from "next";
import "./globals.css";
import { SmoothScroll } from "@/components/SmoothScroll";

export const metadata: Metadata = {
  title: "Meysa Salon Cikarang — Hair, Facial, Massage & Makeup | 4.9★ (3,154 Reviews)",
  description:
    "Meysa Salon di Jl. Kedasih Raya No. 110, Mekarmukti, Cikarang Utara. Salon terpercaya dengan 3.154 ulasan Google (4.9★) untuk Hair, Facial, Body Spa, Nails & Makeup.",
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="id" className="no-scrollbar">
      <head>
        <link rel="preconnect" href="https://fonts.googleapis.com" />
        <link rel="preconnect" href="https://fonts.gstatic.com" crossOrigin="anonymous" />
        <link
          href="https://fonts.googleapis.com/css2?family=Bricolage+Grotesque:opsz,wght@12..96,500;12..96,600;12..96,700;12..96,800&family=DM+Sans:wght@400;500;600;700&family=JetBrains+Mono:wght@400;500;600&display=swap"
          rel="stylesheet"
        />
      </head>
      <body className="bg-stone-warm text-forest antialiased">
        <SmoothScroll>{children}</SmoothScroll>
      </body>
    </html>
  );
}
