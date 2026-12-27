"use client";

const services = [
  {
    icon: "🌐",
    name: "Landing Page & Company Profile",
    desc: "Website satu-multihalaman yang dioptimalkan untuk konversi, SEO-friendly, dan loading super cepat. Cocok untuk bisnis yang butuh presence online.",
    price: "Mulai Rp 1,5 jt",
    time: "5–7 hari",
    badge: "Paling Populer",
    badgeColor: "#00D4FF",
  },
  {
    icon: "🛒",
    name: "E-Commerce & Katalog Online",
    desc: "Toko online lengkap dengan manajemen produk, filter kategori, keranjang belanja, dan integrasi WhatsApp atau payment gateway Midtrans.",
    price: "Mulai Rp 3 jt",
    time: "10–14 hari",
    badge: "Butuh Backend",
    badgeColor: "#7C3AED",
  },
  {
    icon: "📅",
    name: "Booking & Jasa Service",
    desc: "Website booking dengan tracking order real-time, notifikasi WhatsApp otomatis, dashboard admin, dan login area teknisi/operator.",
    price: "Mulai Rp 4 jt",
    time: "14–21 hari",
    badge: "Full Feature",
    badgeColor: "#F59E0B",
  },
  {
    icon: "🍜",
    name: "SaaS & Platform UMKM",
    desc: "Platform multi-tenant, sistem POS, manajemen pesanan, dan laporan penjualan. Cocok untuk bisnis kuliner, retail, atau jasa yang butuh platform sendiri.",
    price: "Mulai Rp 8 jt",
    time: "30–45 hari",
    badge: "Premium",
    badgeColor: "#34D399",
  },
  {
    icon: "⚡",
    name: "Marketplace & Platform",
    desc: "Platform two-sided marketplace seperti OmniAC Power — menghubungkan customer dengan penyedia jasa, sistem komisi, dan manajemen order.",
    price: "Custom",
    time: "45+ hari",
    badge: "Enterprise",
    badgeColor: "#F87171",
  },
  {
    icon: "📈",
    name: "WhatsApp Marketing Funnel",
    desc: "Landing page + alur WhatsApp marketing terintegrasi. Dari konten media sosial → landing page → pesan WhatsApp → closing. Fokus konversi.",
    price: "Mulai Rp 2 jt",
    time: "7–10 hari",
    badge: "High ROI",
    badgeColor: "#A78BFA",
  },
];

export default function Services() {
  return (
    <section
      id="services"
      style={{
        padding: "6rem 2rem",
        background: "var(--bg2)",
      }}
    >
      <div style={{ maxWidth: 1100, margin: "0 auto" }}>
        <div style={{ marginBottom: "3rem" }}>
          <div style={{
            display: "inline-flex", alignItems: "center", gap: "0.5rem",
            fontSize: "0.72rem", fontWeight: 700,
            textTransform: "uppercase", letterSpacing: "0.1em",
            color: "#00D4FF", marginBottom: "0.75rem",
          }}>
            <span style={{ width: 20, height: 1, background: "#00D4FF", display: "inline-block" }} />
            Layanan
          </div>
          <h2 style={{
            fontFamily: "var(--font-syne)",
            fontSize: "clamp(1.8rem, 3.5vw, 2.6rem)",
            fontWeight: 800, letterSpacing: "-0.02em",
            lineHeight: 1.2, marginBottom: "0.75rem",
          }}>
            Apa yang bisa saya{" "}
            <span className="gradient-text">kerjakan</span>
          </h2>
          <p style={{ color: "#94A3B8", fontSize: "1rem", maxWidth: 520, lineHeight: 1.7 }}>
            Berdasarkan 8 project nyata — saya spesialis di 6 jenis website ini untuk kebutuhan bisnis Indonesia.
          </p>
        </div>

        <div style={{
          display: "grid",
          gridTemplateColumns: "repeat(auto-fill, minmax(300px, 1fr))",
          gap: "1.25rem",
        }}>
          {services.map((s) => (
            <div
              key={s.name}
              className="card-hover"
              style={{
                background: "rgba(255,255,255,0.03)",
                border: "1px solid rgba(255,255,255,0.07)",
                borderRadius: "16px",
                padding: "1.75rem",
                position: "relative",
                overflow: "hidden",
              }}
            >
              {/* Top accent line */}
              <div style={{
                position: "absolute", top: 0, left: 0, right: 0,
                height: 2,
                background: `linear-gradient(90deg, ${s.badgeColor}55, transparent)`,
              }} />

              <div style={{
                display: "flex", justifyContent: "space-between",
                alignItems: "flex-start", marginBottom: "1rem",
              }}>
                <span style={{ fontSize: "1.75rem" }}>{s.icon}</span>
                <span style={{
                  fontSize: "0.66rem", fontWeight: 700,
                  padding: "0.22rem 0.65rem",
                  borderRadius: "100px",
                  background: `${s.badgeColor}20`,
                  color: s.badgeColor,
                  border: `1px solid ${s.badgeColor}40`,
                }}>
                  {s.badge}
                </span>
              </div>

              <h3 style={{
                fontFamily: "var(--font-syne)",
                fontSize: "1rem", fontWeight: 700,
                marginBottom: "0.6rem",
              }}>
                {s.name}
              </h3>
              <p style={{
                fontSize: "0.84rem", color: "#94A3B8",
                lineHeight: 1.7, marginBottom: "1.25rem",
              }}>
                {s.desc}
              </p>

              <div style={{
                display: "flex", justifyContent: "space-between",
                alignItems: "center",
                paddingTop: "1rem",
                borderTop: "1px solid rgba(255,255,255,0.06)",
              }}>
                <span style={{ fontSize: "0.9rem", fontWeight: 700, color: "#00D4FF" }}>{s.price}</span>
                <span style={{ fontSize: "0.75rem", color: "#94A3B8" }}>⏱ {s.time}</span>
              </div>
            </div>
          ))}
        </div>

        {/* CTA bar */}
        <div style={{
          marginTop: "3rem",
          background: "linear-gradient(135deg, rgba(0,212,255,0.08), rgba(124,58,237,0.08))",
          border: "1px solid rgba(0,212,255,0.2)",
          borderRadius: "16px",
          padding: "2rem",
          display: "flex",
          justifyContent: "space-between",
          alignItems: "center",
          flexWrap: "wrap",
          gap: "1rem",
        }}>
          <div>
            <div style={{ fontFamily: "var(--font-syne)", fontSize: "1.1rem", fontWeight: 700, marginBottom: "0.35rem" }}>
              Tidak yakin butuh yang mana?
            </div>
            <div style={{ fontSize: "0.88rem", color: "#94A3B8" }}>
              Konsultasi gratis 30 menit — saya bantu tentukan solusi terbaik untuk bisnis Anda.
            </div>
          </div>
          <a
            href="https://wa.me/6283194549588?text=Halo%20Sapari%2C%20saya%20mau%20konsultasi%20gratis!"
            target="_blank" rel="noopener noreferrer"
            style={{
              background: "#00D4FF", color: "#000",
              padding: "0.75rem 1.75rem",
              borderRadius: "8px", fontWeight: 700,
              textDecoration: "none", fontSize: "0.9rem",
              whiteSpace: "nowrap",
              transition: "opacity 0.2s",
            }}
            onMouseEnter={(e) => ((e.currentTarget as HTMLAnchorElement).style.opacity = "0.85")}
            onMouseLeave={(e) => ((e.currentTarget as HTMLAnchorElement).style.opacity = "1")}
          >
            💬 Konsultasi Gratis →
          </a>
        </div>
      </div>
    </section>
  );
}