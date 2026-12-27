"use client";

const skills = [
  "Next.js", "React", "TypeScript", "JavaScript",
  "Node.js", "Tailwind CSS", "Prisma", "MongoDB",
  "PostgreSQL", "Supabase", "Vercel", "Netlify",
  "Figma", "Git/GitHub", "SEO", "WhatsApp API",
];

const experience = [
  {
    year: "2024 — Sekarang",
    title: "Senior Freelance Web Developer",
    desc: "Membangun SaaS, marketplace, e-commerce, dan landing page untuk UMKM & klien bisnis Indonesia.",
  },
  {
    year: "Project Unggulan",
    title: "PesanDulu — SaaS Kuliner",
    desc: "Multi-tenant platform untuk otomasi pemesanan gerobak & warung UMKM. Stack: Next.js + Supabase.",
  },
  {
    year: "Project Unggulan",
    title: "OmniAC Power — Marketplace",
    desc: "Platform marketplace teknisi AC dengan sistem order dua arah, komisi otomatis, dan manajemen customer.",
  },
  {
    year: "Project Unggulan",
    title: "Aksesoris Diklatma — E-Commerce",
    desc: "Toko online supplier instansi dengan 26+ produk, filter kategori, dan checkout via WhatsApp.",
  },
];

export default function About() {
  return (
    <section
      id="about"
      style={{
        padding: "6rem 2rem",
        background: "var(--bg2)",
      }}
    >
      <div style={{ maxWidth: 1100, margin: "0 auto" }}>
        <div style={{
          display: "grid",
          gridTemplateColumns: "1fr 1fr",
          gap: "4rem",
          alignItems: "start",
        }}
          className="about-grid"
        >
          {/* Left */}
          <div>
            <div style={{
              display: "inline-flex", alignItems: "center", gap: "0.5rem",
              fontSize: "0.72rem", fontWeight: 700,
              textTransform: "uppercase", letterSpacing: "0.1em",
              color: "#00D4FF", marginBottom: "0.75rem",
            }}>
              <span style={{ width: 20, height: 1, background: "#00D4FF", display: "inline-block" }} />
              Tentang Saya
            </div>
            <h2 style={{
              fontFamily: "var(--font-syne)",
              fontSize: "clamp(1.8rem, 3.5vw, 2.4rem)",
              fontWeight: 800, letterSpacing: "-0.02em",
              lineHeight: 1.2, marginBottom: "1.5rem",
            }}>
              Developer yang hasil<br />
              <span className="gradient-text">karyanya nyata</span>
            </h2>

            {/* Avatar */}
            <div style={{
              width: 100, height: 100,
              borderRadius: "50%",
              background: "linear-gradient(135deg, #00D4FF, #7C3AED)",
              display: "flex",
              alignItems: "center",
              justifyContent: "center",
              fontFamily: "var(--font-syne)",
              fontSize: "2.2rem", fontWeight: 800,
              color: "#000",
              marginBottom: "1.5rem",
              boxShadow: "0 0 40px rgba(0,212,255,0.2)",
            }}>
              SA
            </div>

            <p style={{ color: "#94A3B8", fontSize: "0.92rem", lineHeight: 1.8, marginBottom: "0.85rem" }}>
              Halo! Saya <strong style={{ color: "#F1F5F9" }}>Sapari Anom</strong>, freelance web developer
              yang sudah membangun <strong style={{ color: "#00D4FF" }}>8+ project nyata</strong> —
              mulai dari SaaS kuliner multi-tenant, marketplace teknisi AC, e-commerce produk instansi,
              hingga platform digital marketing UMKM.
            </p>
            <p style={{ color: "#94A3B8", fontSize: "0.92rem", lineHeight: 1.8, marginBottom: "1.5rem" }}>
              Saya tidak hanya membangun website yang tampak bagus, tapi yang{" "}
              <em style={{ color: "#F1F5F9" }}>berfungsi sebagai mesin bisnis</em>:
              booking system, katalog produk, funnel WhatsApp, dan tracking order real-time.
            </p>

            {/* Skills */}
            <div style={{ display: "flex", flexWrap: "wrap", gap: "0.5rem" }}>
              {skills.map((skill) => (
                <span
                  key={skill}
                  style={{
                    background: "rgba(255,255,255,0.04)",
                    border: "1px solid rgba(255,255,255,0.08)",
                    padding: "0.3rem 0.8rem",
                    borderRadius: "100px",
                    fontSize: "0.76rem",
                    color: "#94A3B8",
                    cursor: "default",
                    transition: "border-color 0.2s, color 0.2s",
                  }}
                  onMouseEnter={(e) => {
                    (e.currentTarget as HTMLSpanElement).style.borderColor = "rgba(0,212,255,0.4)";
                    (e.currentTarget as HTMLSpanElement).style.color = "#00D4FF";
                  }}
                  onMouseLeave={(e) => {
                    (e.currentTarget as HTMLSpanElement).style.borderColor = "rgba(255,255,255,0.08)";
                    (e.currentTarget as HTMLSpanElement).style.color = "#94A3B8";
                  }}
                >
                  {skill}
                </span>
              ))}
            </div>
          </div>

          {/* Right */}
          <div style={{ display: "flex", flexDirection: "column", gap: "1rem" }}>
            {experience.map((e, i) => (
              <div
                key={i}
                style={{
                  background: "rgba(255,255,255,0.03)",
                  border: "1px solid rgba(255,255,255,0.07)",
                  borderRadius: "12px",
                  padding: "1.25rem",
                  borderLeft: "3px solid rgba(0,212,255,0.4)",
                  transition: "border-color 0.2s",
                }}
                onMouseEnter={(e) => (e.currentTarget.style.borderLeftColor = "#00D4FF")}
                onMouseLeave={(e) => (e.currentTarget.style.borderLeftColor = "rgba(0,212,255,0.4)")}
              >
                <div style={{ fontSize: "0.7rem", color: "#00D4FF", fontWeight: 600, marginBottom: "0.25rem" }}>
                  {e.year}
                </div>
                <div style={{
                  fontFamily: "var(--font-syne)",
                  fontSize: "0.92rem", fontWeight: 700,
                  marginBottom: "0.3rem",
                }}>
                  {e.title}
                </div>
                <div style={{ fontSize: "0.8rem", color: "#94A3B8", lineHeight: 1.65 }}>
                  {e.desc}
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>

      <style>{`
        @media(max-width: 768px) {
          .about-grid { grid-template-columns: 1fr !important; gap: 2.5rem !important; }
        }
      `}</style>
    </section>
  );
}