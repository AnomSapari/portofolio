"use client";

import { useState, useEffect } from "react";
import Link from "next/link";
import { whatsappHref } from "@/lib/whatsapp";

const links = [
  { href: "#portfolio", label: "Portfolio" },
  { href: "#services", label: "Layanan" },
  { href: "#about", label: "Tentang" },
  { href: "#pricing", label: "Harga" },
  { href: "#contact", label: "Kontak" },
];

export default function Navbar() {
  const [scrolled, setScrolled] = useState(false);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 20);
    window.addEventListener("scroll", onScroll);
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  return (
    <nav
      style={{
        position: "fixed",
        top: 0,
        left: 0,
        right: 0,
        zIndex: 100,
        transition: "all 0.3s ease",
        background: scrolled ? "rgba(7,11,20,0.92)" : "transparent",
        backdropFilter: scrolled ? "blur(20px)" : "none",
        borderBottom: scrolled ? "1px solid rgba(255,255,255,0.07)" : "1px solid transparent",
        padding: "1rem 2rem",
        display: "flex",
        justifyContent: "space-between",
        alignItems: "center",
      }}
    >
      <Link href="/" style={{ textDecoration: "none" }}>
        <span style={{
          fontFamily: "var(--font-syne)",
          fontWeight: 800,
          fontSize: "1.2rem",
          color: "#F1F5F9",
          letterSpacing: "-0.02em",
        }}>
          Sapari<span style={{ color: "#00D4FF" }}>.</span>dev
        </span>
      </Link>

      {/* Desktop Nav */}
      <ul style={{ display: "flex", gap: "2rem", listStyle: "none", margin: 0 }}>
        {links.map((l) => (
          <li key={l.href} style={{ display: "none" }} className="desktop-nav-item">
            <a
              href={l.href}
              className="navbar-link-anchor"
              style={{
                color: "#94A3B8",
                textDecoration: "none",
                fontSize: "0.88rem",
                fontWeight: 500,
                transition: "color 0.2s",
              }}
            >
              {l.label}
            </a>
          </li>
        ))}
      </ul>

      {/* Tombol Hubungi WhatsApp (Diperbaiki Menggunakan CSS Class) */}
      <a
       href={whatsappHref("Halo Kak, saya baru saja melihat portofolio website Anda. Saya tertarik untuk konsultasi / tanya-tanya mengenai pembuatan website sesuai kebutuhan saya.")}
// PERBAIKAN 1: Disamakan dengan tombol konsultasi yang normal
  target="_blank"
  rel="noopener noreferrer"
  className="navbar-hire-btn"
  style={{
    background: "#00D4FF",
    color: "#000",
    padding: "0.5rem 1.25rem",
    borderRadius: "8px",
    fontSize: "0.85rem",
    fontWeight: 700,
    textDecoration: "none",
    transition: "all 0.2s ease-in-out",
    whiteSpace: "nowrap",
    display: "inline-block",
    cursor: "pointer", // PERBAIKAN 2: Memaksa browser mengaktifkan mode klik
    transformOrigin: "center",
  }}
>
  Hubungi Saya
</a>

      {/* CSS internal untuk handle hover responsif & fungsionalitas klik */}
      <style>{`
        @media(min-width: 768px) {
          .desktop-nav-item { display: list-item !important; }
        }
        
        /* Efek Hover Link Menu */
        .navbar-link-anchor:hover {
          color: #F1F5F9 !important;
        }

        /* Efek Hover Tombol Hire Me Tanpa Gangguan JavaScript */
        .navbar-hire-btn:hover {
          opacity: 0.85 !important;
          transform: translateY(-2px) !important;
        }
        
        .navbar-hire-btn:active {
          transform: translateY(0px) !important;
        }
      `}</style>
    </nav>
  );
}
