import { whatsappHref } from "@/lib/whatsapp";

const plans = [
  {
    name: "Web Profil / Landing Page",
    price: "Mulai Rp 350.000",
    desc: "Untuk mengenalkan usaha, layanan, atau produk dengan informasi yang mudah ditemukan pelanggan.",
    features: [
      "1 halaman, nyaman dibuka di HP dan laptop",
      "Tombol langsung untuk menghubungi via WhatsApp",
      "Domain bawaan Vercel gratis, atau dibantu pasang domain sendiri",
    ],
    message: "Halo Kak, saya baru saja melihat portofolio website Anda. Saya tertarik dengan paket Web Profil / Landing Page mulai Rp 350.000. Boleh diskusi kebutuhan saya?",
  },
  {
    name: "Web Aplikasi & Fitur Khusus",
    price: "Mulai Rp 750.000",
    desc: "Untuk kebutuhan yang perlu alur interaktif dan fitur sesuai cara kerja usaha Anda.",
    features: [
      "Contoh fitur: estimasi harga, katalog, atau formulir",
      "Bisa dibuat sebagai PWA yang dapat dibuka dari layar utama tanpa Play Store",
      "Ruang lingkup dan biaya mengikuti fitur yang disepakati",
    ],
    message: "Halo Kak, saya baru saja melihat portofolio website Anda. Saya tertarik dengan paket Web Aplikasi & Fitur Khusus mulai Rp 750.000. Kebutuhan saya adalah ...",
  },
  {
    name: "Diskusi & Penyesuaian Budget",
    price: "Konsultasi gratis",
    desc: "Belum yakin mulai dari mana? Kita bisa membahas konsep dan memilih langkah yang sesuai kebutuhan serta anggaran.",
    features: [
      "Ceritakan ide dan masalah yang ingin dibantu",
      "Bahas fitur yang penting untuk didahulukan",
      "Biaya disesuaikan dengan kerumitan pekerjaan",
    ],
    message: "Halo Kak, saya baru saja melihat portofolio website Anda. Saya ingin konsultasi gratis mengenai ide website/aplikasi dan budget yang tersedia.",
  },
];

export default function Pricing() {
  return (
    <section id="pricing" className="pricing-section">
      <div className="pricing-container">
        <header className="pricing-header">
          <span className="pricing-eyebrow"><span aria-hidden="true" />Harga awal yang jelas</span>
          <h2>Mulai dari kebutuhan <span className="gradient-text">yang paling penting</span></h2>
          <p>Harga di bawah adalah harga mulai. Biaya akhir dibicarakan lebih dulu berdasarkan isi, fitur, dan kebutuhan proyek Anda.</p>
        </header>
        <div className="pricing-grid">
          {plans.map((plan) => (
            <article className="pricing-card" key={plan.name}>
              <div>
                <h3>{plan.name}</h3>
                <p className="pricing-description">{plan.desc}</p>
                <p className="pricing-price">{plan.price}</p>
                <ul className="pricing-features">
                  {plan.features.map((feature) => <li key={feature}><span aria-hidden="true">✓</span>{feature}</li>)}
                </ul>
              </div>
              <a className="pricing-cta" href={whatsappHref(plan.message)} target="_blank" rel="noopener noreferrer">Tanya lewat WhatsApp <span aria-hidden="true">↗</span></a>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}
