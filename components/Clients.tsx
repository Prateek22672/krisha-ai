"use client";
import { useEffect, useRef } from "react";
import { gsap } from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";

gsap.registerPlugin(ScrollTrigger);

const clients = [
  { name: "Sun International Institute", sub: "of Tourism & Management", country: "India" },
  { name: "Veecos Canteen Equipment", sub: "", country: "India" },
  { name: "J.D Legends Bar & Grill", sub: "", country: "USA" },
  { name: "AHA Indian Food Paradise", sub: "", country: "Canada" },
  { name: "Sandman Hotel Group", sub: "", country: "Canada" },
  { name: "Plumtree Real Estate Marketing", sub: "", country: "USA" },
];

const stats = [
  { n: "3+", label: "Years of Intelligence" },
  { n: "50+", label: "Brands Transformed" },
  { n: "6", label: "Countries Reached" },
  { n: "10x", label: "Average Growth" },
];

export default function Clients() {
  const sectionRef = useRef<HTMLElement>(null);
  const headRef = useRef<HTMLDivElement>(null);
  const statsRef = useRef<HTMLDivElement>(null);
  const gridRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const ctx = gsap.context(() => {
      gsap.fromTo(
        headRef.current?.querySelectorAll(".cl-line") ?? [],
        { y: "110%", opacity: 0 },
        {
          y: "0%",
          opacity: 1,
          stagger: 0.1,
          duration: 1,
          ease: "expo.out",
          scrollTrigger: { trigger: headRef.current, start: "top 82%" },
        }
      );

      gsap.fromTo(
        statsRef.current?.querySelectorAll(".stat-item") ?? [],
        { y: 40, opacity: 0 },
        {
          y: 0,
          opacity: 1,
          stagger: 0.1,
          duration: 0.8,
          ease: "power3.out",
          scrollTrigger: { trigger: statsRef.current, start: "top 82%" },
        }
      );

      gsap.fromTo(
        gridRef.current?.querySelectorAll(".client-card") ?? [],
        { scale: 0.95, opacity: 0 },
        {
          scale: 1,
          opacity: 1,
          stagger: 0.08,
          duration: 0.7,
          ease: "power3.out",
          scrollTrigger: { trigger: gridRef.current, start: "top 80%" },
        }
      );
    }, sectionRef);

    return () => ctx.revert();
  }, []);

  return (
    <section
      ref={sectionRef}
      id="clients"
      style={{
        background: "var(--charcoal)",
        padding: "10rem 3rem",
        position: "relative",
        overflow: "hidden",
      }}
    >
      {/* Decorative gradient */}
      <div style={{
        position: "absolute",
        bottom: 0, left: 0,
        width: "50vw", height: "50vw",
        borderRadius: "50%",
        background: "radial-gradient(circle, rgba(212,245,66,0.03) 0%, transparent 70%)",
        pointerEvents: "none",
      }} />

      <div style={{ maxWidth: "1400px", margin: "0 auto" }}>

        <div ref={headRef} style={{ marginBottom: "5rem" }}>
          <div style={{
            fontFamily: "var(--font-mono)",
            fontSize: "0.7rem",
            letterSpacing: "0.2em",
            color: "var(--gold)",
            textTransform: "uppercase",
            marginBottom: "2rem",
            display: "flex",
            alignItems: "center",
            gap: "1rem",
          }}>
            <span style={{ width: "40px", height: "1px", background: "var(--gold)", display: "inline-block" }} />
            Trusted By
          </div>

          {["Brands That", "Demand Results"].map((line, i) => (
            <div key={i} style={{ overflow: "hidden" }}>
              <div className="cl-line" style={{
                fontFamily: "var(--font-display)",
                fontSize: "clamp(2.5rem, 5vw, 5.5rem)",
                fontWeight: i === 0 ? 400 : 800,
                letterSpacing: "-0.03em",
                lineHeight: 1.05,
                opacity: 0,
                color: i === 0 ? "rgba(245,242,236,0.55)" : "var(--white)",
              }}>
                {line}
              </div>
            </div>
          ))}
        </div>

        {/* Stats row */}
        <div ref={statsRef} style={{
          display: "grid",
          gridTemplateColumns: "repeat(4, 1fr)",
          gap: "1px",
          background: "rgba(255,255,255,0.05)",
          marginBottom: "5rem",
        }}>
          {stats.map(({ n, label }, i) => (
            <div key={label} className="stat-item" style={{
              opacity: 0,
              padding: "2.5rem 2rem",
              background: "var(--charcoal)",
              borderRight: i < 3 ? "1px solid rgba(255,255,255,0.05)" : "none",
            }}>
              <div style={{
                fontFamily: "var(--font-display)",
                fontSize: "clamp(2.5rem, 4vw, 4rem)",
                fontWeight: 800,
                color: i % 2 === 0 ? "var(--acid)" : "var(--gold)",
                letterSpacing: "-0.03em",
                lineHeight: 1,
                marginBottom: "0.5rem",
              }}>{n}</div>
              <div style={{
                fontFamily: "var(--font-mono)",
                fontSize: "0.65rem",
                color: "rgba(245,242,236,0.35)",
                letterSpacing: "0.1em",
                textTransform: "uppercase",
              }}>{label}</div>
            </div>
          ))}
        </div>

        {/* Client cards */}
        <div ref={gridRef} style={{
          display: "grid",
          gridTemplateColumns: "repeat(3, 1fr)",
          gap: "2px",
          background: "rgba(255,255,255,0.04)",
        }}>
          {clients.map((client, i) => (
            <div
              key={client.name}
              className="client-card"
              style={{
                opacity: 0,
                background: "var(--black)",
                padding: "2.5rem 2rem",
                borderRight: (i + 1) % 3 !== 0 ? "1px solid rgba(255,255,255,0.05)" : "none",
                borderBottom: i < 3 ? "1px solid rgba(255,255,255,0.05)" : "none",
                transition: "background 0.3s",
                position: "relative",
                overflow: "hidden",
              }}
              onMouseEnter={(e) => {
                (e.currentTarget as HTMLElement).style.background = "rgba(212,245,66,0.02)";
              }}
              onMouseLeave={(e) => {
                (e.currentTarget as HTMLElement).style.background = "var(--black)";
              }}
            >
              <div style={{
                fontFamily: "var(--font-display)",
                fontSize: "1.05rem",
                fontWeight: 700,
                color: "var(--white)",
                marginBottom: "0.3rem",
                letterSpacing: "-0.01em",
              }}>
                {client.name}
              </div>
              {client.sub && (
                <div style={{
                  fontFamily: "var(--font-body)",
                  fontSize: "0.82rem",
                  color: "rgba(245,242,236,0.35)",
                  marginBottom: "0.8rem",
                  fontWeight: 300,
                }}>
                  {client.sub}
                </div>
              )}
              <div style={{
                fontFamily: "var(--font-mono)",
                fontSize: "0.62rem",
                color: "var(--gold)",
                letterSpacing: "0.12em",
                textTransform: "uppercase",
              }}>
                {client.country}
              </div>

              {/* Hover bar */}
              <div style={{
                position: "absolute",
                bottom: 0, left: 0,
                width: "100%", height: "1px",
                background: "linear-gradient(90deg, var(--acid), transparent)",
                opacity: 0,
                transition: "opacity 0.3s",
              }} className="hover-bar" />
            </div>
          ))}
        </div>

        {/* Bottom quote */}
        <div style={{
          marginTop: "6rem",
          textAlign: "center",
          padding: "4rem 0",
          borderTop: "1px solid rgba(255,255,255,0.06)",
        }}>
          <p style={{
            fontFamily: "var(--font-display)",
            fontSize: "clamp(1.3rem, 3vw, 2.5rem)",
            fontWeight: 400,
            fontStyle: "italic",
            color: "rgba(245,242,236,0.5)",
            maxWidth: "800px",
            margin: "0 auto 1.5rem",
            lineHeight: 1.5,
            letterSpacing: "-0.01em",
          }}>
            "Proud to partner with brands that value creativity, strategy, and measurable growth."
          </p>
          <div style={{
            fontFamily: "var(--font-mono)",
            fontSize: "0.7rem",
            color: "var(--acid)",
            letterSpacing: "0.15em",
            textTransform: "uppercase",
          }}>
            — Krisha.AI
          </div>
        </div>

      </div>
    </section>
  );
}
