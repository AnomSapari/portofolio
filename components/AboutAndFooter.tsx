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
              Catatan dari Balik Layar
            </div>
            
            <h2 style={{ fontFamily: "var(--font-syne)", fontSize: "clamp(1.8rem, 3vw, 2.3rem)", fontWeight: 800, marginBottom: "1.5rem" }}>
              Bukan Tentang Ambisi, <br />Tetapi Tentang <span className="gradient-text">Proses Belajar</span>
            </h2>
          </div>
          
          <div style={{ color: "#94A3B8", fontSize: "1.05rem", lineHeight: 1.8, display: "flex", flexDirection: "column", gap: "1.25rem", textAlign: "justify" }}>
            <p>
              Halaman ini bukanlah tempat untuk membanggakan keahlian. Saya sadar, jika diukur dari latar belakang pendidikan IT formal, saya masih memiliki banyak keterbatasan. Proyek-proyek sederhana yang ditampilkan di sini adalah hasil eksperimen mandiri, sebuah cara bagi saya untuk mengukur sejauh mana kemampuan teknis ini bisa diwujudkan menjadi sesuatu yang fungsional.
            </p>
            
            <p>
              Secara usia, mungkin sebagian orang menganggap sudah terlambat bagi saya untuk memulai atau berambisi di dunia web development. Namun, fokus saya bukan lagi tentang mengejar karier korporat, melainkan tentang menjaga daya pikir agar tetap relevan dan bermanfaat, setidaknya untuk mendukung digitalisasi usaha rekan-rekan terdekat tanpa memikirkan pamrih.
            </p>
            
            <p>
              Di era kecerdasan buatan (AI) yang berkembang sangat cepat ini, tantangan sekaligus kemudahan belajar terbuka lebar bagi siapa saja. Jika saya yang memulai di usia yang tidak lagi muda mampu merakit baris-baris kode ini hingga menjadi halaman yang berfungsi, maka seharusnya generasi muda memiliki gairah dan pencapaian yang jauh lebih besar dari ini. Website ini adalah pembuktian kecil bahwa teknologi bisa dipelajari oleh siapa pun, selama ada kemauan untuk mencoba.
            </p>
          </div>

          {/* KALIMAT TAMBAHAN UNTUK GENERASI MUDA */}
          <div style={{ textAlign: "center", marginTop: "3rem" }}>
            <div style={{ 
              display: "inline-block", 
              padding: "1.25rem 2rem", 
              background: "rgba(0,212,255,0.02)", 
              border: "1px dashed rgba(0,212,255,0.2)", 
              borderRadius: "12px", 
              color: "#00D4FF", 
              fontSize: "0.95rem", 
              fontWeight: 600, 
              fontStyle: "italic",
              lineHeight: 1.6,
              maxWidth: "650px"
            }}>
              "Jika generasi sebelum Anda masih terus berjalan membuka jalan di tengah segala keterbatasan, maka tugas Anda yang muda di era kecerdasan buatan ini adalah berlari dan melompat jauh lebih tinggi."
            </div>
          </div>

        </div>
      </section>

      {/* SECTION FOOTER */}
      <footer style={{ padding: "3rem 2rem", background: "var(--bg)", borderTop: "1px solid rgba(255,255,255,0.05)", textAlign: "center" }}>
        <div style={{ maxWidth: 1100, margin: "0 auto", display: "flex", justifyContent: "space-between", alignItems: "center", flexWrap: "wrap", gap: "1rem" }}>
          <p style={{ fontSize: "0.85rem", color: "#64748B" }}>
            © {new Date().getFullYear()} anomsapari.dev. Dikembangkan secara mandiri dengan Next.js.
          </p>
          <div style={{ display: "flex", gap: "1.5rem" }}>
            <a href="https://github.com" target="_blank" rel="noopener noreferrer" className="nav-link-item" style={{ fontSize: "0.85rem", textDecoration: "none" }}>GitHub</a>
            <a href="https://instagram.com" target="_blank" rel="noopener noreferrer" className="nav-link-item" style={{ fontSize: "0.85rem", textDecoration: "none" }}>Instagram</a>
            <a href="https://wa.me" className="nav-link-item" style={{ fontSize: "0.85rem", textDecoration: "none" }}>WhatsApp</a>
          </div>
        </div>
      </footer>
    </>
  );
}
