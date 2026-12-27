"use client";

import { useState } from "react";

const projects = [
  {
    name: "DocuForge — Generator Dokumen",
    desc: "Aplikasi web modern untuk membuat, mengelola, dan menempa dokumen digital secara instan dengan efisiensi tinggi.",
    url: "https://vercel.app",
    status: "live",
    category: "Tools",
    emoji: "🛠️",
    color: "linear-gradient(135deg, #1e293b, #0f172a)",
    tags: ["Next.js", "TypeScript", "Document Engine"],
    imageUrl: "/docuforge.png",
  },
  {
    name: "CV Builder Modern — Contoh CV",
    desc: "Platform pembuatan Curriculum Vitae (CV) online cepat dan responsif. Template modern standar HRD untuk lamaran kerja.",
    url: "https://vercel.app",
    status: "live",
    category: "Portfolio",
    emoji: "📄",
    color: "linear-gradient(135deg, #311042, #180521)",
    tags: ["React", "CV Generator", "Responsive UI"],
    imageUrl: "/contohcv.png",
  },
  {
    name: "UMKMku — Platform UMKM",
    desc: "Platform pemesanan mandiri multi-tenant untuk gerobak & warung UMKM Indonesia. Sistem otomasi dapur real-time.",
    url: "https://vercel.app",
    status: "wip",
    category: "Marketing",
    emoji: "🍜",
    color: "linear-gradient(135deg, #0a1628, #1a3a6e)",
    tags: ["HTML", "Marketing", "UMKM", "Multi-tenant"],
    imageUrl: "/umkm.png",
  },
  {
    name: "PesanDulu — SaaS Kuliner",
    desc: "Platform pemesanan mandiri multi-tenant untuk gerobak & warung UMKM Indonesia. Sistem otomasi dapur real-time.",
    url: "https://vercel.app",
    status: "wip",
    category: "SaaS",
    emoji: "🍜",
    color: "linear-gradient(135deg, #0a1628, #1a3a6e)",
    tags: ["Next.js", "SaaS", "Multi-tenant", "UMKM"],
    imageUrl: "/pesandulu.png",
  },
  {
    name: "Aksesoris Diklatma",
    desc: "Toko online supplier aksesoris instansi & diklat: badge holder, lanyard, pakaian dinas. 26+ produk aktif, filter & sortir.",
    url: "https://vercel.app",
    status: "live",
    category: "E-Commerce",
    emoji: "🏅",
    color: "linear-gradient(135deg, #1a0a28, #4a1a6e)",
    tags: ["Next.js", "E-Commerce", "WhatsApp", "Filter Produk"],
    imageUrl: "/aksesorisma.png",
  },
  {
    name: "CoolCare AC — Jasa Service",
    desc: "Website booking service AC dengan tracking order real-time, integrasi WhatsApp, dan halaman login teknisi. SEO lengkap.",
    url: "https://vercel.app",
    status: "live",
    category: "Booking",
    emoji: "❄️",
    color: "linear-gradient(135deg, #1e1a0a, #5a4a10)",
    tags: ["Next.js", "Booking", "Tracking", "SEO"],
    imageUrl: "/coolcareac.png",
  },
  {
    name: "OmniAC Power — Marketplace",
    desc: "Platform marketplace teknisi AC: customer order, teknisi terima pekerjaan, sistem komisi. Model bisnis marketplace.",
    url: "https://vercel.app",
    status: "live",
    category: "Booking",
    emoji: "⚡",
    color: "linear-gradient(135deg, #0a1e28, #0a3d5c)",
    tags: ["Next.js", "Marketplace", "Teknisi", "B2B"],
    imageUrl: "/omniac.png",
  },
  {
    name: "CV Builder — Pembuat CV Online",
    desc: "Aplikasi React untuk membuat CV profesional secara online. Template modern, export siap kirim lamaran kerja.",
    url: "https://vercel.app",
    status: "wip",
    category: "Tools",
    emoji: "📄",
    color: "linear-gradient(135deg, #1e0a0a, #5c1a1a)",
    tags: ["React", "CV Builder", "Export PDF", "Tools"],
    imageUrl: "/buildercv.png",
  },
  {
    name: "NaikKelas UMKM",
    desc: "Landing page & strategi WhatsApp marketing untuk UMKM. Funnel: konten → landing page → closing. Fokus konversi.",
    url: "https://netlify.app",
    status: "live",
    category: "Marketing",
    emoji: "📈",
    color: "linear-gradient(135deg, #0a1414, #1a4040)",
    tags: ["HTML", "Marketing", "UMKM", "WhatsApp Funnel"],
    imageUrl: "/naikkelasumkm.png",
  },
  {
    name: "CuanRepur — Portfolio & Jasa",
    desc: "Website portfolio & jasa web developer. Menampilkan project, layanan, dan penawaran harga mulai Rp 300rb.",
    url: "https://netlify.app",
    status: "live",
    category: "Portfolio",
    emoji: "💼",
    color: "linear-gradient(135deg, #0f0f0f, #2a2a2a)",
    tags: ["HTML/CSS", "Portfolio", "Jasa Web", "SEO"],
    imageUrl: "/cuanrepur.png",
  },
  {
    name: "Belajar Ceria — Edukasi Anak",
    desc: "Platform belajar online anak-anak dengan konten ceria dan interaktif. Desain ramah anak, navigasi sederhana.",
    url: "https://vercel.app",
    status: "wip",
    category: "Edukasi",
    emoji: "📚",
    color: "linear-gradient(135deg, #0a1e14, #0f4d30)",
    tags: ["Next.js", "Edukasi", "Kids Platform", "Interactive"],
    imageUrl: "/belajar-ceria.png",
  },
];

const categories = ["Semua", "SaaS", "E-Commerce", "Booking", "Marketplace", "Tools", "Marketing", "Portfolio", "Edukasi"];

export default function Portfolio() {
  const [activeFilter, setActiveFilter] = useState("Semua");

  const filtered = activeFilter === "Semua"
    ? projects
    : projects.filter((p) => p.category === activeFilter);

  return (
    <section id="portfolio" style={{ padding: "6rem 2rem", background: "var(--bg)" }}>
      <div style={{ maxWidth: 1100, margin: "0 auto" }}>
        
        {/* Header */}
        <div style={{ marginBottom: "3rem" }}>
          <div style={{
            display: "inline-flex", alignItems: "center", gap: "0.5rem",
            fontSize: "0.72rem", fontWeight: 700,
            textTransform: "uppercase", letterSpacing: "0.1em",
            color: "#00D4FF", marginBottom: "0.75rem",
          }}>
            <span style={{ width: 20, height: 1, background: "#00D4FF", display: "inline-block" }} />
            Portfolio
          </div>
          <h2 style={{
            fontFamily: "var(--font-syne)",
            fontSize: "clamp(1.8rem, 3.5vw, 2.6rem)",
            fontWeight: 800, letterSpacing: "-0.02em",
            lineHeight: 1.2, marginBottom: "0.75rem",
          }}>
            11 Project <span className="gradient-text">Real yang Sudah Live</span>
          </h2>
          <p style={{ color: "#94A3B8", fontSize: "1rem", maxWidth: 520, lineHeight: 1.7 }}>
            Semua project nyata — dari SaaS, e-commerce, marketplace teknisi, hingga platform UMKM. Klik kartu untuk melihat langsung.
          </p>
        </div>

        {/* Filter chips */}
        <div style={{ display: "flex", gap: "0.5rem", flexWrap: "wrap", marginBottom: "2.5rem" }}>
          {categories.map((cat) => (
            <button
              key={cat}
              onClick={() => setActiveFilter(cat)}
              style={{
                padding: "0.35rem 1rem",
                borderRadius: "100px",
                fontSize: "0.8rem",
                fontWeight: 600,
                cursor: "pointer",
                transition: "all 0.2s",
                border: activeFilter === cat ? "1px solid #00D4FF" : "1px solid rgba(255,255,255,0.08)",
                background: activeFilter === cat ? "rgba(0,212,255,0.15)" : "rgba(255,255,255,0.04)",
                color: activeFilter === cat ? "#00D4FF" : "#94A3B8",
              }}
            >
              {cat}
            </button>
          ))}
        </div>

        {/* Grid Card Project */}
        <div style={{
          display: "grid",
          gridTemplateColumns: "repeat(auto-fill, minmax(320px, 1fr))",
          gap: "1.25rem",
        }}>
          {filtered.map((p) => (
            <a
              key={p.name}
              href={p.url}
              target="_blank"
              rel="noopener noreferrer"
              className="card-hover"
              style={{
                background: "var(--bg3)",
                border: "1px solid rgba(255,255,255,0.08)",
                borderRadius: "16px",
                overflow: "hidden",
                textDecoration: "none",
                color: "inherit",
                display: "block",
              }}
            >
              {/* Thumbnail Area */}
              <div style={{ height: 180, position: "relative", overflow: "hidden", background: p.color }}>
                <img 
                  src={p.imageUrl} 
                  alt={p.name}
                  style={{
                    width: "100%",
                    height: "100%",
                    objectFit: "cover",
                    display: "block",
                    opacity: 0.85
                  }}
                />
                
                {/* Status badge */}
                <span style={{
                  position: "absolute", top: 12, right: 12,
                  fontSize: "0.65rem", fontWeight: 700,
                  padding: "0.22rem 0.6rem",
                  borderRadius: "100px",
                  backdropFilter: "blur(8px)",
                  background: p.status === "live" ? "rgba(52,211,153,0.85)" : "rgba(251,191,36,0.85)",
                  color: "#000",
                }}>
                  {p.status === "live" ? "✅ Live" : "🔧 Progress"}
                </span>

                               {/* Tags Area */}
                <div style={{ display: "flex", flexWrap: "wrap", gap: "0.4rem" }}>
                  {p.tags.map((tag) => (
                    <span key={tag} style={{
                      fontSize: "0.68rem", fontWeight: 600,
                      background: "rgba(255,255,255,0.03)",
                      border: "1px solid rgba(255,255,255,0.08)",
                      color: "#94A3B8", padding: "0.15rem 0.5rem", borderRadius: "4px"
                    }}>
                      {tag}
                    </span>
                  ))}
                </div>
              </div>
            </a>
          ))}
        </div>

      </div>
    </section>
  );
}
 