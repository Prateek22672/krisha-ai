"use client";

export default function Footer() {
  const currentYear = new Date().getFullYear();

  return (
    <footer style={{
      background: "var(--charcoal)",
      borderTop: "1px solid rgba(255,255,255,0.05)",
      padding: "3rem",
    }}>
      <div style={{
        maxWidth: "1400px",
        margin: "0 auto",
        display: "flex",
        alignItems: "center",
        justifyContent: "space-between",
        flexWrap: "wrap",
        gap: "1.5rem",
      }}>
        {/* Logo */}
        <div style={{
          fontFamily: "var(--font-display)",
          fontSize: "1.2rem",
          fontWeight: 800,
          letterSpacing: "-0.02em",
        }}>
          Krisha<span style={{ color: "var(--acid)" }}>.</span><span style={{ color: "var(--gold)" }}>AI</span>
        </div>

        {/* Tagline */}
        <div style={{
          fontFamily: "var(--font-mono)",
          fontSize: "0.65rem",
          color: "rgba(245,242,236,0.3)",
          letterSpacing: "0.12em",
          textTransform: "uppercase",
        }}>
          Intelligence Driven Marketing
        </div>

        {/* Copyright */}
        <div style={{
          fontFamily: "var(--font-mono)",
          fontSize: "0.62rem",
          color: "rgba(245,242,236,0.25)",
          letterSpacing: "0.08em",
        }}>
          © {currentYear} Krisha.AI. All rights reserved.
        </div>
      </div>
    </footer>
  );
}
