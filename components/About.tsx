"use client";
import { useEffect, useRef } from "react";
import { gsap } from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";

gsap.registerPlugin(ScrollTrigger);

const pillars = [
  { label: "AI Driven", desc: "Every strategy is built on intelligent systems and predictive insights." },
  { label: "Data Focused", desc: "Decisions anchored in real-time data and performance metrics." },
  { label: "Result Oriented", desc: "We measure success by the growth and ROI we deliver to clients." },
  { label: "Client Centric", desc: "Your vision is our north star — every solution is crafted around you." },
];

export default function About() {
  const sectionRef = useRef<HTMLElement>(null);
  const bigTextRef = useRef<HTMLDivElement>(null);
  const pillarsRef = useRef<HTMLDivElement>(null);
  const charTextRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const ctx = gsap.context(() => {

      // Heading reveal
      gsap.fromTo(
        bigTextRef.current?.querySelectorAll(".about-line") ?? [],
        { y: "110%", opacity: 0 },
        {
          y: "0%",
          opacity: 1,
          duration: 1.1,
          stagger: 0.12,
          ease: "expo.out",
          scrollTrigger: {
            trigger: bigTextRef.current,
            start: "top 80%",
          },
        }
      );

      // Pillar cards stagger
      gsap.fromTo(
        pillarsRef.current?.querySelectorAll(".pillar") ?? [],
        { y: 50, opacity: 0 },
        {
          y: 0,
          opacity: 1,
          stagger: 0.12,
          duration: 0.85,
          ease: "power3.out",
          scrollTrigger: {
            trigger: pillarsRef.current,
            start: "top 78%",
          },
        }
      );

      // Char highlight
      const charEl = charTextRef.current;
      if (charEl) {
        const text = charEl.dataset.text || charEl.textContent || "";
        charEl.innerHTML = text
          .split("")
          .map((char) =>
            char === " "
              ? " "
              : `<span class="char">${char}</span>`
          )
          .join("");

        const chars = charEl.querySelectorAll(".char") ?? [];
        ScrollTrigger.create({
          trigger: charEl,
          start: "top 80%",
          end: "bottom 20%",
          scrub: true,
          onUpdate: (self) => {
            const progress = self.progress;
            const total = chars.length;
            const active = Math.floor(progress * total);
            chars.forEach((c, i) => {
              if (i <= active) c.classList.add("active");
              else c.classList.remove("active");
            });
          },
        });
      }

    }, sectionRef);

    return () => ctx.revert();
  }, []);

  return (
    <section
      ref={sectionRef}
      id="about"
      style={{
        position: "relative",
        background: "var(--black)",
        padding: "10rem 3rem",
        overflow: "hidden",
      }}
    >
      {/* Accent line left */}
      <div style={{
        position: "absolute",
        left: 0, top: 0, bottom: 0,
        width: "1px",
        background: "linear-gradient(to bottom, transparent, var(--gold) 30%, var(--acid) 70%, transparent)",
        opacity: 0.25,
      }} />

      <div style={{ maxWidth: "1400px", margin: "0 auto" }}>

        {/* Label */}
        <div style={{
          fontFamily: "var(--font-mono)",
          fontSize: "0.7rem",
          letterSpacing: "0.2em",
          color: "var(--acid)",
          textTransform: "uppercase",
          marginBottom: "3rem",
          display: "flex",
          alignItems: "center",
          gap: "1rem",
        }}>
          <span style={{ width: "40px", height: "1px", background: "var(--acid)", display: "inline-block" }} />
          Who We Are
        </div>

        {/* Big headline */}
        <div ref={bigTextRef} style={{ marginBottom: "5rem" }}>
          {[
            "A modern, intelligence-driven",
            "marketing agency engineered",
            "for the brands of tomorrow.",
          ].map((line, i) => (
            <div key={i} style={{ overflow: "hidden" }}>
              <div
                className="about-line"
                style={{
                  fontFamily: "var(--font-display)",
                  fontSize: "clamp(2rem, 4.5vw, 5rem)",
                  fontWeight: i === 2 ? 800 : 400,
                  letterSpacing: "-0.02em",
                  lineHeight: 1.1,
                  opacity: 0,
                  color: i === 0 ? "rgba(245,242,236,0.5)" : i === 1 ? "rgba(245,242,236,0.8)" : "var(--white)",
                  fontStyle: i === 1 ? "italic" : "normal",
                  paddingBottom: "0.05em",
                }}
              >
                {line}
              </div>
            </div>
          ))}
        </div>

        {/* Two columns */}
        <div style={{
          display: "grid",
          gridTemplateColumns: "1fr 1fr",
          gap: "6rem",
          alignItems: "start",
          marginBottom: "6rem",
        }}>
          {/* Mission + approach */}
          <div>
            <h3 style={{
              fontFamily: "var(--font-display)",
              fontSize: "1.1rem",
              fontWeight: 600,
              color: "var(--gold)",
              letterSpacing: "0.05em",
              marginBottom: "1.2rem",
              textTransform: "uppercase",
            }}>Our Mission</h3>
            <p style={{
              fontFamily: "var(--font-body)",
              fontSize: "1.05rem",
              fontWeight: 300,
              lineHeight: 1.85,
              color: "rgba(245,242,236,0.6)",
              marginBottom: "2rem",
            }}>
              To become a trusted intelligence-driven growth partner for brands — by combining creativity, technology, and data-backed strategy that delivers outcomes, not just aesthetics.
            </p>

            <h3 style={{
              fontFamily: "var(--font-display)",
              fontSize: "1.1rem",
              fontWeight: 600,
              color: "var(--gold)",
              letterSpacing: "0.05em",
              marginBottom: "1rem",
              textTransform: "uppercase",
            }}>Our Approach</h3>
            <div style={{ display: "flex", flexDirection: "column", gap: "0.6rem" }}>
              {["Research", "Strategy", "Creative Execution", "Automation", "Performance Tracking", "Growth Optimization"].map((step, i) => (
                <div key={step} style={{ display: "flex", alignItems: "center", gap: "1rem" }}>
                  <span style={{
                    fontFamily: "var(--font-mono)",
                    fontSize: "0.65rem",
                    color: "var(--acid)",
                    width: "24px",
                    opacity: 0.7,
                  }}>0{i + 1}</span>
                  <span style={{
                    fontFamily: "var(--font-sub)",
                    fontSize: "0.9rem",
                    color: "rgba(245,242,236,0.7)",
                    letterSpacing: "0.03em",
                  }}>{step}</span>
                </div>
              ))}
            </div>
          </div>

          {/* Scroll highlight paragraph */}
          <div>
            <div style={{
              fontFamily: "var(--font-display)",
              fontSize: "clamp(1.1rem, 2vw, 1.5rem)",
              fontWeight: 400,
              lineHeight: 1.8,
              letterSpacing: "0.01em",
            }}>
              <div
                ref={charTextRef}
                data-text="We don't create random campaigns. Every idea, design, video, website, and strategy is built with a clear purpose — to improve brand visibility, customer trust, and business growth that stands the test of time."
              >
                We don't create random campaigns. Every idea, design, video, website, and strategy is built with a clear purpose — to improve brand visibility, customer trust, and business growth that stands the test of time.
              </div>
            </div>
          </div>
        </div>

        {/* Pillars */}
        <div
          ref={pillarsRef}
          style={{
            display: "grid",
            gridTemplateColumns: "repeat(4, 1fr)",
            gap: "1px",
            background: "rgba(255,255,255,0.05)",
            border: "1px solid rgba(255,255,255,0.05)",
          }}
        >
          {pillars.map(({ label, desc }, i) => (
            <div
              key={label}
              className="pillar"
              style={{
                padding: "2.5rem 2rem",
                background: "var(--black)",
                opacity: 0,
                borderRight: i < 3 ? "1px solid rgba(255,255,255,0.05)" : "none",
                transition: "background 0.4s",
                position: "relative",
                overflow: "hidden",
              }}
              onMouseEnter={(e) => {
                (e.currentTarget as HTMLElement).style.background = "rgba(212,245,66,0.03)";
              }}
              onMouseLeave={(e) => {
                (e.currentTarget as HTMLElement).style.background = "var(--black)";
              }}
            >
              <div style={{
                fontFamily: "var(--font-mono)",
                fontSize: "0.62rem",
                color: "var(--acid)",
                letterSpacing: "0.15em",
                textTransform: "uppercase",
                marginBottom: "1rem",
              }}>0{i + 1}</div>
              <div style={{
                fontFamily: "var(--font-display)",
                fontSize: "1.1rem",
                fontWeight: 700,
                color: "var(--white)",
                marginBottom: "0.8rem",
                letterSpacing: "-0.01em",
              }}>{label}</div>
              <div style={{
                fontFamily: "var(--font-body)",
                fontSize: "0.85rem",
                color: "rgba(245,242,236,0.45)",
                lineHeight: 1.7,
                fontWeight: 300,
              }}>{desc}</div>
              {/* Bottom accent */}
              <div style={{
                position: "absolute",
                bottom: 0, left: 0,
                width: "0%",
                height: "2px",
                background: "var(--acid)",
                transition: "width 0.4s ease",
              }} className="pillar-line" />
            </div>
          ))}
        </div>

      </div>
    </section>
  );
}
