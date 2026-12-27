import { whatsappHref } from "@/lib/whatsapp";

export default function AboutAndFooter() {
  return (
    <>
      {/* SECTION ABOUT / STORY */}
      <section id="about" style={{ padding: "6rem 2rem", background: "var(--bg2)", borderTop: "1px solid rgba(255,255,255,0.05)" }}>
        <div style={{ maxWidth: 800, margin: "0 auto" }}>
          
          <div style={{ textAlign: "center", marginBottom: "2.5rem" }}>
            <div style={{
              display: "inline-flex", alignItems: "center", gap: "0.5rem",
              fontSize: "0.72rem", fontWeight: 700, textTransform: "uppercase", letterSpacing: "0.1em", color: "#00D4FF", marginBottom: "1rem"
            }}>
              <span style={{ width: 15, height: 1, background: "#00D4FF", display: "inline-block" }} />
              Tentang Saya
            </div>
            
            <h2 style={{ fontFamily: "var(--font-syne)", fontSize: "clamp(1.8rem, 3vw, 2.3rem)", fontWeight: 800, marginBottom: "1.5rem" }}>
              Terus belajar, terus <span className="gradient-text">membuat sesuatu</span>
            </h2>
          </div>
          
          <div style={{ color: "#94A3B8", fontSize: "1.05rem", lineHeight: 1.8, display: "flex", flexDirection: "column", gap: "1.25rem", textAlign: "justify" }}>
            <p>
              Saya Sapari Anom. Saya senang belajar sambil membuat website dan aplikasi yang bisa dipakai untuk kebutuhan nyata. Karya di halaman ini mencakup proyek yang sudah bisa dikunjungi dan beberapa yang masih saya kembangkan.
            </p>
            
            <p>
              Saya bukan agensi besar. Saya bekerja langsung dengan Anda untuk memahami kebutuhan, menyusun isi dan fitur yang diperlukan, lalu mengerjakannya bertahap. Website sederhana pun bisa sangat membantu ketika memudahkan pelanggan menemukan informasi atau menghubungi usaha Anda.
            </p>
            
            <p>
              Kalau Anda punya ide, kita bisa mulai dari obrolan santai tanpa biaya. Saya akan jelaskan pilihan yang masuk akal dan menyesuaikan lingkup pekerjaan dengan kebutuhan serta anggaran yang tersedia.
            </p>
          </div>

          <div style={{ textAlign: "center", marginTop: "2rem" }}>
            <a className="about-contact-link" href={whatsappHref("Halo Kak, saya baru saja melihat portofolio website Anda. Saya tertarik untuk konsultasi / tanya-tanya mengenai pembuatan website sesuai kebutuhan saya.")} target="_blank" rel="noopener noreferrer">Mulai obrolan lewat WhatsApp →</a>
          </div>

        </div>
      </section>

      {/* SECTION FOOTER */}
      <footer style={{ padding: "3rem 2rem", background: "var(--bg)", borderTop: "1px solid rgba(255,255,255,0.05)", textAlign: "center" }}>
        <div style={{ maxWidth: 1100, margin: "0 auto", display: "flex", justifyContent: "space-between", alignItems: "center", flexWrap: "wrap", gap: "1rem" }} className="about-footer-inner">
          <p style={{ fontSize: "0.85rem", color: "#64748B" }}>
            © {new Date().getFullYear()} anomsapari.dev. Dikembangkan secara mandiri dengan Next.js.
          </p>
          <div style={{ display: "flex", gap: "1.5rem" }} className="about-footer-links">
            <a href="https://github.com/AnomSapari" target="_blank" rel="noopener noreferrer" className="nav-link-item" style={{ fontSize: "0.85rem", textDecoration: "none" }}>GitHub</a>
            <a href={whatsappHref("Halo Kak, saya baru saja melihat portofolio website Anda. Saya tertarik untuk konsultasi / tanya-tanya mengenai pembuatan website sesuai kebutuhan saya.")} target="_blank" rel="noopener noreferrer" className="nav-link-item" style={{ fontSize: "0.85rem", textDecoration: "none" }}>WhatsApp</a>
          </div>
        </div>
      </footer>
    </>
  );
}
