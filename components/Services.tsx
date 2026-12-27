const services = [
  {
    icon: "🌐",
    name: "Website profil dan landing page",
    desc: "Kenalkan usaha, layanan, atau produk dalam halaman yang rapi dan mudah dibuka dari ponsel maupun laptop.",
  },
  {
    icon: "🧰",
    name: "Fitur yang membantu pekerjaan",
    desc: "Formulir, perkiraan biaya, katalog, atau alur sederhana lain yang memudahkan pelanggan mendapatkan informasi.",
  },
  {
    icon: "📱",
    name: "Aplikasi web dan PWA",
    desc: "Buat alat kerja yang dapat dibuka lewat browser, termasuk PWA yang bisa ditambahkan ke layar utama tanpa Play Store.",
  },
];

export default function Services() {
  return (
    <section id="services" className="services-section">
      <div className="services-container">
        <header className="services-header">
          <span className="pricing-eyebrow"><span aria-hidden="true" />Yang bisa kita kerjakan</span>
          <h2>Solusi sederhana untuk <span className="gradient-text">kebutuhan sehari-hari</span></h2>
          <p>Mulai dari halaman informasi sampai fitur khusus. Kita pilih bersama apa yang benar-benar dibutuhkan.</p>
        </header>
        <div className="services-grid">
          {services.map((service) => (
            <article className="service-card card-hover" key={service.name}>
              <span className="service-icon" aria-hidden="true">{service.icon}</span>
              <h3>{service.name}</h3>
              <p>{service.desc}</p>
            </article>
          ))}
        </div>
        <p className="services-note">Belum tahu jenis yang cocok? <a href="#pricing">Lihat pilihan harga</a> atau mulai konsultasi gratis.</p>
      </div>
    </section>
  );
}
