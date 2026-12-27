import Services from "@/components/Services";
import Pricing from "@/components/Pricing"; 
import Portfolio from "@/components/Portfolio";
import AboutAndFooter from "@/components/AboutAndFooter";

export default function Home() {
  return (
    <main>
      {/* =============================================
           NAVIGASI (NAVBAR)
           ============================================= */}
      <nav style={{
        position: "sticky", 
        top: 0, 
        zIndex: 100, 
        backdropFilter: "blur(24px)", 
        WebkitBackdropFilter: "blur(24px)",
        background: "rgba(10,10,15,0.85)",
        borderBottom: "1px solid var(--border)"
      }}>
        <div style={{
          display: "flex", 
          alignItems: "center", 
          maxWidth: "960px", 
          margin: "0 auto", 
          padding: "18px 24px",
          justifyContent: "space-between"
        }}>
          <a href="#" style={{
            fontFamily: "var(--font-syne, sans-serif)", 
            fontWeight: 800, 
            fontSize: "18px",
            letterSpacing: "-0.5px", 
            textDecoration: "none", 
            color: "var(--text)"
          }}>
            anomsapari<span style={{ color: "var(--accent)" }}>.dev</span>
          </a>
          
          <div style={{ display: "flex", alignItems: "center", gap: "28px" }}>
            <ul style={{ display: "flex", gap: "28px", listStyle: "none" }} className="nav-links-desktop">
              <li><a href="#" className="nav-link-item">Home</a></li>
              <li><a href="#services" className="nav-link-item">Layanan</a></li>
            </ul>
            <a 
              href="https://wa.me/6283194549588?text=Halo%20Sapari%2C%20saya%20mau%20konsultasi%20gratis!"
              target="_blank"
              rel="noopener noreferrer"
              className="btn-hire"
              style={{
                background: "var(--accent)", 
                color: "#000", 
                border: "none",
                padding: "9px 20px", 
                borderRadius: "9px", 
                fontSize: "13px",
                fontWeight: 700, 
                textDecoration: "none"
              }}
            >
              Hubungi Saya
            </a>
          </div>
        </div>
      </nav>

      {/* =============================================
           HERO SECTION
           ============================================= */}
      <section className="hero" style={{ padding: "90px 0 70px" }}>
        <div style={{ maxWidth: "960px", margin: "0 auto", padding: "0 24px" }}>
          
          <div className="badge">
            <span className="badge-dot" />
            Tersedia untuk Project Baru
          </div>
          
          <h1 style={{
            fontFamily: "var(--font-syne, sans-serif)",
            fontSize: "clamp(34px, 7vw, 64px)",
            fontWeight: 800, lineHeight: 1.1,
            letterSpacing: "-2px", marginBottom: "22px"
          }}>
            Jasa Pembuatan Website <br />
            <span className="hero-outline-text">Profesional & Berkelas</span>
          </h1>
          
          <p className="hero-desc">
            Saya membantu mentransformasi bisnis Anda ke ranah digital lewat landing page cepat, 
            e-commerce handal, dan sistem kustom yang fokus pada konversi penjualan.
          </p>
          
          <div style={{ display: "flex", gap: "12px", flexWrap: "wrap" }}>
            <a href="#services" className="btn-primary">
              Lihat Layanan Website
            </a>
            <a 
             href="https://wa.me/6283194549588?text=Halo%20Sapari%2C%20saya%20mau%20diskusi%20project!"
              target="_blank"
              rel="noopener noreferrer"
              className="btn-secondary"
            >
              Konsultasi Gratis (WA)
            </a>
          </div>

        </div>
      </section>

      {/* =============================================
          COMPONENTS SERVICES
           ============================================= */}
      <Services />

      {/* =============================================
          COMPONENTS PRICING
           ============================================= */}
      <Pricing />

       {/* =============================================
          COMPONENTS PORTFOLIO
           ============================================= */}
      <Portfolio />

      <AboutAndFooter />
    </main>
  );
}
