import Services from "@/components/Services";
import Pricing from "@/components/Pricing"; 
import Portfolio from "@/components/Portfolio";
import AboutAndFooter from "@/components/AboutAndFooter";
import { getProjects } from "@/lib/project-data";
import { whatsappHref } from "@/lib/whatsapp";

export const dynamic = "force-dynamic";

export default async function Home() {
  const projects = await getProjects();
  return (
    <main>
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
        }} className="home-nav-inner">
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
          
          <div style={{ display: "flex", alignItems: "center", gap: "28px" }} className="home-nav-actions">
            <ul style={{ display: "flex", gap: "28px", listStyle: "none" }} className="nav-links-desktop">
              <li><a href="#portfolio" className="nav-link-item">Karya</a></li>
              <li><a href="#services" className="nav-link-item">Layanan</a></li>
              <li><a href="#about" className="nav-link-item">Tentang</a></li>
            </ul>
            <a 
              href={whatsappHref("Halo Kak, saya baru saja melihat portofolio website Anda. Saya tertarik untuk konsultasi / tanya-tanya mengenai pembuatan website sesuai kebutuhan saya.")}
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
              Ngobrol dulu
            </a>
          </div>
        </div>
      </nav>

      <section className="hero" style={{ padding: "90px 0 70px" }}>
        <div style={{ maxWidth: "960px", margin: "0 auto", padding: "0 24px" }} className="hero-content">
          
          <div className="badge">
            <span className="badge-dot" />
            Terbuka untuk obrolan dan proyek baru
          </div>
          
          <h1 style={{
            fontFamily: "var(--font-syne, sans-serif)",
            fontSize: "clamp(34px, 7vw, 64px)",
            fontWeight: 800, lineHeight: 1.1,
            letterSpacing: "-2px", marginBottom: "22px"
          }}>
            Saya bantu bikin web <br />
            <span className="hero-outline-text">yang memang dibutuhkan</span>
          </h1>
          
          <p className="hero-desc">
            Saya membuat website dan aplikasi praktis untuk usaha maupun kebutuhan sehari-hari.
            Ceritakan kebutuhan Anda; kita bisa bahas idenya dan cari bentuk yang pas bersama.
          </p>
          
          <div style={{ display: "flex", gap: "12px", flexWrap: "wrap" }} className="hero-actions">
            <a href="#portfolio" className="btn-primary">
              Lihat karya saya
            </a>
            <a 
             href={whatsappHref("Halo Kak, saya baru saja melihat portofolio website Anda. Saya tertarik untuk konsultasi / tanya-tanya mengenai pembuatan website sesuai kebutuhan saya.")}
              target="_blank"
              rel="noopener noreferrer"
              className="btn-secondary"
            >
              Ceritakan kebutuhan Anda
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
      <Portfolio initialProjects={projects} />

      <a className="whatsapp-float" href={whatsappHref("Halo Kak, saya baru saja melihat portofolio website Anda. Saya tertarik untuk konsultasi / tanya-tanya mengenai pembuatan website sesuai kebutuhan saya.")} target="_blank" rel="noopener noreferrer" aria-label="Konsultasi lewat WhatsApp">WhatsApp</a>

      <AboutAndFooter />
    </main>
  );
}
