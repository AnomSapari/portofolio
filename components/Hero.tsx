"use client";
import { useEffect, useRef } from "react";
import { whatsappHref } from "@/lib/whatsapp";

const stats = [
  { num: "8", label: "Proyek Live" },
  { num: "4", label: "Sedang Dikembangkan" },
  { num: "12", label: "Karya Portofolio" },
];

export default function Hero() {
  const canvasRef = useRef<HTMLCanvasElement>(null);

  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;
    const ctx = canvas.getContext("2d");
    if (!ctx) return;

    canvas.width = window.innerWidth;
    canvas.height = window.innerHeight;

    const particles: { x: number; y: number; vx: number; vy: number; size: number; opacity: number }[] = [];
    for (let i = 0; i < 60; i++) {
      particles.push({
        x: Math.random() * canvas.width,
        y: Math.random() * canvas.height,
        vx: (Math.random() - 0.5) * 0.4,
        vy: (Math.random() - 0.5) * 0.4,
        size: Math.random() * 1.5 + 0.5,
        opacity: Math.random() * 0.5 + 0.1,
      });
    }

    let animId: number;
    const animate = () => {
      ctx.clearRect(0, 0, canvas.width, canvas.height);
      particles.forEach((p) => {
        p.x += p.vx;
        p.y += p.vy;
        if (p.x < 0 || p.x > canvas.width) p.vx *= -1;
        if (p.y < 0 || p.y > canvas.height) p.vy *= -1;
        ctx.beginPath();
        ctx.arc(p.x, p.y, p.size, 0, Math.PI * 2);
        ctx.fillStyle = `rgba(0,212,255,${p.opacity})`;
        ctx.fill();
      });
      // draw connecting lines
      particles.forEach((a, i) => {
        particles.slice(i + 1).forEach((b) => {
          const dx = a.x - b.x;
          const dy = a.y - b.y;
          const dist = Math.sqrt(dx * dx + dy * dy);
          if (dist < 120) {
            ctx.beginPath();
            ctx.moveTo(a.x, a.y);
            ctx.lineTo(b.x, b.y);
            ctx.strokeStyle = `rgba(0,212,255,${0.08 * (1 - dist / 120)})`;
            ctx.lineWidth = 0.5;
            ctx.stroke();
          }
        });
      });
      animId = requestAnimationFrame(animate);
    };
    animate();

    const handleResize = () => {
      canvas.width = window.innerWidth;
      canvas.height = window.innerHeight;
    };
    window.addEventListener("resize", handleResize);
    return () => {
      cancelAnimationFrame(animId);
      window.removeEventListener("resize", handleResize);
    };
  }, []);
  

  return (
    <section
      id="home"
      style={{
        minHeight: "100vh",
        display: "flex",
        alignItems: "center",
        padding: "6rem 2rem 4rem",
        position: "relative",
        overflow: "hidden",
        background: "var(--bg)",
      }}
    >
      {/* Particle canvas */}
      <canvas
        ref={canvasRef}
        style={{ position: "absolute", inset: 0, pointerEvents: "none" }}
      />

      {/* Gradient glow */}
      <div style={{
        position: "absolute", inset: 0,
        background: "radial-gradient(ellipse 70% 55% at 55% 45%, rgba(0,212,255,0.08) 0%, transparent 60%), radial-gradient(ellipse 45% 40% at 85% 75%, rgba(124,58,237,0.1) 0%, transparent 50%)",
        pointerEvents: "none",
      }} />

      {/* Grid overlay */}
      <div style={{
        position: "absolute", inset: 0,
        backgroundImage: "linear-gradient(rgba(255,255,255,0.03) 1px, transparent 1px), linear-gradient(90deg, rgba(255,255,255,0.03) 1px, transparent 1px)",
        backgroundSize: "60px 60px",
        pointerEvents: "none",
      }} />

      <div style={{ position: "relative", maxWidth: "680px", zIndex: 1 }}>
        {/* Badge */}
        <div style={{
          display: "inline-flex", alignItems: "center", gap: "0.5rem",
          background: "rgba(0,212,255,0.1)",
          border: "1px solid rgba(0,212,255,0.25)",
          color: "#00D4FF",
          padding: "0.35rem 1rem",
          borderRadius: "100px",
          fontSize: "0.78rem",
          fontWeight: 600,
          marginBottom: "1.5rem",
        }}>
          <span style={{
            width: 7, height: 7,
            background: "#00D4FF",
            borderRadius: "50%",
            display: "inline-block",
          }} className="pulse-dot" />
          ✅ Available for new projects
        </div>

        {/* Heading */}
        <h1 style={{
          fontFamily: "var(--font-syne)",
          fontSize: "clamp(2.4rem, 6vw, 4rem)",
          fontWeight: 800,
          lineHeight: 1.05,
          letterSpacing: "-0.03em",
          marginBottom: "1.25rem",
        }}>
          <span style={{ display: "block", color: "#F1F5F9" }}>Membangun Website</span>
          <span style={{ display: "block" }} className="gradient-text">yang Menghasilkan</span>
        </h1>

        {/* Description */}
        <p style={{
          fontSize: "1.05rem",
          color: "#94A3B8",
          maxWidth: "500px",
          marginBottom: "2rem",
          lineHeight: 1.8,
        }}>
          Halo, saya <strong style={{ color: "#F1F5F9" }}>Sapari Anom</strong> — Freelance Web Developer.
          Sudah membangun <strong style={{ color: "#00D4FF" }}>11 project nyata</strong> mulai dari
          SaaS kuliner, marketplace teknisi, e-commerce, hingga platform digital marketing.
        </p>

        {/* CTAs */}
        <div style={{ display: "flex", gap: "1rem", flexWrap: "wrap" }}>
          <a
            href="#portfolio"
            style={{
              background: "#00D4FF", color: "#000",
              padding: "0.8rem 1.75rem",
              borderRadius: "8px", fontWeight: 700,
              textDecoration: "none", fontSize: "0.95rem",
              transition: "opacity 0.2s, transform 0.2s",
              display: "inline-flex", alignItems: "center", gap: "0.5rem",
            }}
            onMouseEnter={(e) => { (e.currentTarget as HTMLAnchorElement).style.opacity = "0.88"; (e.currentTarget as HTMLAnchorElement).style.transform = "translateY(-2px)"; }}
            onMouseLeave={(e) => { (e.currentTarget as HTMLAnchorElement).style.opacity = "1"; (e.currentTarget as HTMLAnchorElement).style.transform = "translateY(0)"; }}
          >
            Lihat 11 Project Saya →
          </a>
          <a
            href={whatsappHref("Halo Kak, saya baru saja melihat portofolio website Anda. Saya tertarik untuk konsultasi / tanya-tanya mengenai pembuatan website sesuai kebutuhan saya.")}
            target="_blank" rel="noopener noreferrer"
            style={{
              background: "transparent", color: "#F1F5F9",
              padding: "0.8rem 1.75rem",
              borderRadius: "8px", fontWeight: 500,
              textDecoration: "none", fontSize: "0.95rem",
              border: "1px solid rgba(255,255,255,0.12)",
              transition: "border-color 0.2s, background 0.2s",
            }}
            onMouseEnter={(e) => { (e.currentTarget as HTMLAnchorElement).style.borderColor = "rgba(255,255,255,0.25)"; (e.currentTarget as HTMLAnchorElement).style.background = "rgba(255,255,255,0.05)"; }}
            onMouseLeave={(e) => { (e.currentTarget as HTMLAnchorElement).style.borderColor = "rgba(255,255,255,0.12)"; (e.currentTarget as HTMLAnchorElement).style.background = "transparent"; }}
          >
            💬 Diskusi Gratis
          </a>
        </div>

        {/* Stats */}
        <div style={{
          display: "flex", gap: "2.5rem", flexWrap: "wrap",
          marginTop: "3rem", paddingTop: "2rem",
          borderTop: "1px solid rgba(255,255,255,0.08)",
        }}>
          {stats.map((s) => (
            <div key={s.label}>
              <div style={{
                fontFamily: "var(--font-syne)",
                fontSize: "1.85rem", fontWeight: 800, color: "#F1F5F9",
              }}>
                {s.num.replace(/\d+/, (n) => `${n}`)
                  .split(/([\d]+)/)
                  .map((part, i) =>
                    /\d/.test(part)
                      ? <span key={i}>{part}</span>
                      : <span key={i} style={{ color: "#00D4FF" }}>{part}</span>
                  )}
              </div>
              <div style={{ fontSize: "0.78rem", color: "#94A3B8", marginTop: "0.15rem" }}>{s.label}</div>
            </div>
          ))}
        </div>
      </div>

      {/* Floating badges right side */}
      <div style={{
        position: "absolute", right: "5%", top: "50%",
        transform: "translateY(-50%)",
        display: "flex", flexDirection: "column", gap: "1rem",
        opacity: 0.6,
      }} className="float">
        {["Next.js", "React", "TypeScript", "Tailwind", "Node.js"].map((tech) => (
          <div key={tech} style={{
            background: "rgba(255,255,255,0.04)",
            border: "1px solid rgba(255,255,255,0.08)",
            borderRadius: "8px",
            padding: "0.4rem 0.85rem",
            fontSize: "0.75rem",
            fontWeight: 500,
            color: "#94A3B8",
            backdropFilter: "blur(8px)",
          }}>{tech}</div>
        ))}
      </div>

      <style>{`
        @media(max-width: 768px) {
          .float-tech { display: none; }
        }
      `}</style>
    </section>
  );
}
