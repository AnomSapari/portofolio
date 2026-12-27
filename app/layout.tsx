import type { Metadata, Viewport } from "next";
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
  title: "Sapari Anom | Website dan Aplikasi Praktis",
  description: "Saya Sapari Anom, pembuat website dan aplikasi praktis. Terbuka untuk membantu usaha dan perorangan membuat solusi web sesuai kebutuhan dan anggaran.",
  keywords: ["web developer", "freelance", "Next.js", "React", "Indonesia", "Sapari Anom"],
  authors: [{ name: "Sapari Anom" }],
  openGraph: {
    title: "Sapari Anom | Website dan Aplikasi Praktis",
    description: "Karya web nyata, layanan yang jelas, dan obrolan awal tanpa biaya.",
    url: "https://saparianom.dev",
    siteName: "Sapari Anom Portfolio",
    locale: "id_ID",
    type: "website",
  },
  twitter: {
    card: "summary_large_image",
    title: "Sapari Anom | Website dan Aplikasi Praktis",
    description: "Membuat website dan aplikasi sesuai kebutuhan usaha maupun perorangan.",
  },
};

export const viewport: Viewport = {
  width: "device-width",
  initialScale: 1,
};

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html lang="id" className={`${dmSans.variable} ${syne.variable} overflow-x-hidden`} style={{ scrollBehavior: "smooth" }}>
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
              "telephone": process.env.NEXT_PUBLIC_WA_NUMBER ? `+${process.env.NEXT_PUBLIC_WA_NUMBER}` : undefined,
              "address": {
                "@type": "PostalAddress",
                "addressCountry": "ID"
              },
              "knowsAbout": ["HTML", "CSS", "JavaScript", "Web Development", "Next.js", "React"]
            }),
          }}
        />
      </head>
      <body className={`${dmSans.className} overflow-x-hidden`}>
        {children}
      </body>
    </html>
  );
}
