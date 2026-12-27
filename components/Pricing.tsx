"use client";

const plans = [
  {
    name: "Landing Page Bisnis",
    price: "Rp 1.500.000",
    desc: "Cocok untuk UMKM, produk tunggal, atau company profile awal yang butuh presence online cepat.",
    features: [
      "1 Halaman Panjang (Scroll)",
      "Desain Kustom Modern",
      "Optimasi SEO Google",
      "Integrasi Tombol WhatsApp",
      "Selesai dalam 5-7 Hari"
    ],
    popular: false,
    ctaText: "Pesan Landing Page 🚀"
  },
  {
    name: "E-Commerce & Katalog",
    price: "Rp 3.000.000",
    desc: "Solusi lengkap untuk toko online dengan manajemen produk, keranjang belanja, dan integrasi WhatsApp.",
    features: [
      "Halaman Multi-Page",
      "Sistem Manajemen Produk",
      "Fitur Filter & Kategori",
      "Integrasi Chat Order WA",
      "Selesai dalam 10-14 Hari"
    ],
    popular: true, // Kartu ini akan diberi tanda khusus
    ctaText: "Mulai Toko Online 🔥"
  },
  {
    name: "Sistem & SaaS Kustom",
    price: "Custom",
    desc: "Untuk bisnis yang membutuhkan sistem booking, multi-tenant SaaS, atau platform marketplace khusus.",
    features: [
      "Arsitektur Next.js / React",
      "Database & Backend Handal",
      "Dashboard Admin Khusus",
      "Fitur Real-time Tracking",
      "Waktu Pengerjaan Fleksibel"
    ],
    popular: false,
    ctaText: "Konsultasi Sistem 💬"
  }
];

export default function Pricing() {
  return (
    <section id="pricing" style={{ padding: "6rem 2rem", background: "var(--bg2)", borderTop: "1px solid rgba(255,255,255,0.05)" }}>
      <div style={{ maxWidth: 1100, margin: "0 auto" }}>
        
        {/* Header */}
        <div style={{ marginBottom: "4rem", textAlign: "center" }}>
          <div style={{
            display: "inline-flex", alignItems: "center", gap: "0.5rem",
            fontSize: "0.72rem", fontWeight: 700, textTransform: "uppercase", letterSpacing: "0.1em", color: "#00D4FF", marginBottom: "0.75rem"
          }}>
            <span style={{ width: 20, height: 1, background: "#00D4FF", display: "inline-block" }} />
            Investasi Bisnis
          </div>
          <h2 style={{ fontFamily: "var(--font-syne)", fontSize: "clamp(1.8rem, 3.5vw, 2.6rem)", fontWeight: 800, letterSpacing: "-0.02em", marginBottom: "0.75rem" }}>
            Pilihan Paket Harga <span className="gradient-text">Transparan</span>
          </h2>
          <p style={{ color: "#94A3B8", fontSize: "1rem", maxWidth: 520, margin: "0 auto", lineHeight: 1.7 }}>
            Tanpa biaya tersembunyi. Pilih investasi terbaik yang sesuai dengan skala dan kebutuhan digitalisasi bisnis Anda saat ini.
          </p>
        </div>

        {/* Grid Cards */}
        <div style={{ display: "grid", gridTemplateColumns: "repeat(auto-fill, minmax(320px, 1fr))", gap: "2rem" }}>
          {plans.map((plan) => (
            <div
              key={plan.name}
              className="card-hover"
              style={{
                background: plan.popular ? "rgba(0,212,255,0.02)" : "var(--bg3)",
                border: plan.popular ? "2px solid #00D4FF" : "1px solid rgba(255,255,255,0.08)",
                borderRadius: "20px",
                padding: "2.5rem 2rem",
                display: "flex",
                flexDirection: "column",
                justifyContent: "space-between",
                position: "relative"
              }}
            >
              {plan.popular && (
                <span style={{
                  position: "absolute", top: -14, left: "50%", transform: "translateX(-50%)",
                  background: "#00D4FF", color: "#000", fontSize: "0.7rem", fontWeight: 800,
                  padding: "0.3rem 1rem", borderRadius: "100px", textTransform: "uppercase", letterSpacing: "0.05em"
                }}>
                  Paling Direkomendasikan
                </span>
              )}

              <div>
                <h3 style={{ fontFamily: "var(--font-syne)", fontSize: "1.3rem", fontWeight: 700, color: "#FFF", marginBottom: "0.5rem" }}>
                  {plan.name}
                </h3>
                <p style={{ fontSize: "0.85rem", color: "#94A3B8", lineHeight: 1.5, marginBottom: "1.5rem" }}>
                  {plan.desc}
                </p>
                <div style={{ fontSize: "2rem", fontWeight: 800, color: plan.popular ? "#00D4FF" : "#FFF", marginBottom: "2rem", fontFamily: "var(--font-syne)" }}>
                  {plan.price}
                </div>

                {/* Features List */}
                <ul style={{ listStyle: "none", padding: 0, margin: "0 0 2.5rem 0", display: "flex", flexDirection: "column", gap: "0.8rem" }}>
                  {plan.features.map((feat) => (
                    <li key={feat} style={{ fontSize: "0.88rem", color: "#F1F5F9", display: "flex", alignItems: "center", gap: "0.5rem" }}>
                      <span style={{ color: "#00D4FF", fontWeight: "bold" }}>✓</span> {feat}
                    </li>
                  ))}
                </ul>
              </div>

              <a
                href="https://wa.me/6283194549588?text=Halo%20Sapari%2C%20saya%20mau%20konsultasi%20gratis!"
                target="_blank"
                rel="noopener noreferrer"
                className="services-cta-btn"
                style={{
                  background: plan.popular ? "#00D4FF" : "transparent",
                  color: plan.popular ? "#000" : "#FFF",
                  border: plan.popular ? "none" : "1px solid rgba(255,255,255,0.2)",
                  textAlign: "center", padding: "0.85rem", borderRadius: "10px",
                  fontSize: "0.9rem", fontWeight: 700, textDecoration: "none",
                  display: "block", transition: "all 0.2s"
                }}
              >
                {plan.ctaText}
              </a>
            </div>
          ))}
        </div>

      </div>
    </section>
  );
}
