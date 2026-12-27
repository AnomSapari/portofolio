import type { Metadata } from "next";
import { DM_Sans, Syne } from "next/font/google";
import "./globals.css";

const dmSans = DM_Sans({
  subsets: ["latin"],
  variable: "--font-dm",
  weight: ["300", "400", "500", "600"],
  display: "swap",
});

const syne = Syne({
  subsets: ["latin"],
  variable: "--font-syne",
  weight: ["400", "600", "700", "800"],
  display: "swap",
});

export const metadata: Metadata = {
  title: "Sapari Anom | Freelance Web Developer Indonesia",
  description: "Freelance web developer spesialis Next.js, React & Node.js. Membangun website modern, cepat, dan profesional untuk bisnis Indonesia.",
  keywords: ["web developer", "freelance", "Next.js", "React", "Indonesia", "Sapari Anom"],
  authors: [{ name: "Sapari Anom" }],
  openGraph: {
    title: "Sapari Anom | Freelance Web Developer",
    description: "Membangun website modern yang menghasilkan untuk bisnis Indonesia.",
    url: "https://saparianom.dev",
    siteName: "Sapari Anom Portfolio",
    locale: "id_ID",
    type: "website",
  },
  twitter: {
    card: "summary_large_image",
    title: "Sapari Anom | Web Developer",
    description: "Freelance web developer — Next.js, React, Node.js",
  },
};

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html lang="id" className={`${dmSans.variable} ${syne.variable}`} style={{ scrollBehavior: "smooth" }}>
      <head>
        {/* Schema Markup JSON-LD - Membantu Google mengindeks profil bisnis kamu secara profesional */}
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{
            __html: JSON.stringify({
              "@context": "https://schema.org",
              "@type": "Person",
              "name": "Sapari Anom",
              "jobTitle": "Web Developer",
              "description": "Freelance web developer spesialis Next.js, React & Node.js.",
              "url": "https://saparianom.dev",
              "telephone": "+6283194549588",
              "address": {
                "@type": "PostalAddress",
                "addressCountry": "ID"
              },
              "knowsAbout": ["HTML", "CSS", "JavaScript", "Web Development", "Next.js", "React"]
            }),
          }}
        />
      </head>
      <body className={dmSans.className}>
        {children}
      </body>
    </html>
  );
}
