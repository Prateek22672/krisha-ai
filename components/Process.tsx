"use client";
import { useEffect, useRef } from "react";
import { gsap } from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";

gsap.registerPlugin(ScrollTrigger);

const steps = [
  {
    n: "01",
    title: "Research",
    desc: "We begin with deep intelligence — market analysis, audience profiling, and competitor mapping.",
    detail: "No guesswork. Every insight is data-verified before a single word of strategy is written.",
  },
  {
    n: "02",
    title: "Strategy",
    desc: "We architect a growth blueprint tailored to your brand objectives and market position.",
    detail: "AI-assisted planning ensures every channel, every campaign, every touchpoint is purposeful.",
  },
  {
    n: "03",
    title: "Creative Execution",
    desc: "Cinematic content, precision copy, and visual systems that capture and hold attention.",
    detail: "Every design decision is intentional. Every word is crafted to convert.",
  },
  {
    n: "04",
    title: "Automation",
    desc: "We deploy intelligent systems — WhatsApp flows, CRM integrations, and lead nurture sequences.",
    detail: "Your brand continues working while you sleep. 24/7 engagement. Zero gaps.",
  },
  {
    n: "05",
    title: "Performance Tracking",
    desc: "Real-time analytics and weekly reporting keep you fully informed on every metric.",
    detail: "Transparency is not optional for us. You'll always know exactly where your investment goes.",
  },
  {
    n: "06",
    title: "Growth Optimization",
    desc: "Continuous iteration based on data — testing, refining, and compounding results over time.",
    detail: "This is where brands don't just grow — they dominate.",
  },
];

export default function Process() {
  const sectionRef = useRef<HTMLElement>(null);
  const headRef = useRef<HTMLDivElement>(null);
  const horizontalRef = useRef<HTMLDivElement>(null);
  const trackRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const ctx = gsap.context(() => {
      // Head reveal
      gsap.fromTo(
        headRef.current?.querySelectorAll(".proc-line") ?? [],
        { y: "110%", opacity: 0 },
        {
          y: "0%",
          opacity: 1,
          stagger: 0.1,
          duration: 1,
          ease: "expo.out",
          scrollTrigger: {
            trigger: headRef.current,
            start: "top 82%",
          },
        }
      );

      // Horizontal scroll
      const track = trackRef.current;
      const wrapper = horizontalRef.current;
      if (!track || !wrapper) return;

      const totalWidth = track.scrollWidth - wrapper.offsetWidth;

      gsap.to(track, {
        x: -totalWidth,
        ease: "none",
        scrollTrigger: {
          trigger: wrapper,
          start: "top top",
          end: () => `+=${totalWidth}`,
          pin: true,
          scrub: 1,
          anticipatePin: 1,
        },
      });

      // Individual card reveals
      gsap.fromTo(
        track.querySelectorAll(".proc-card") ?? [],
        { opacity: 0, y: 30 },
        {
          opacity: 1,
          y: 0,
          stagger: 0.1,
          duration: 0.8,
          ease: "power3.out",
          scrollTrigger: {
            trigger: wrapper,
            start: "top 90%",
          },
        }
      );

    }, sectionRef);

    return () => ctx.revert();
  }, []);

  return (
    <section
      ref={sectionRef}
      id="process"
      style={{
        background: "var(--black)",
        position: "relative",
        overflow: "hidden",
      }}
    >
      {/* Static header */}
      <div style={{ padding: "10rem 3rem 4rem", maxWidth: "1400px", margin: "0 auto" }}>
        <div ref={headRef}>
          <div style={{
            fontFamily: "var(--font-mono)",
            fontSize: "0.7rem",
            letterSpacing: "0.2em",
            color: "var(--acid)",
            textTransform: "uppercase",
            marginBottom: "2rem",
            display: "flex",
            alignItems: "center",
            gap: "1rem",
          }}>
            <span style={{ width: "40px", height: "1px", background: "var(--acid)", display: "inline-block" }} />
            How We Work
          </div>

          {["How Intelligence", "Becomes Impact"].map((line, i) => (
            <div key={i} style={{ overflow: "hidden" }}>
              <div className="proc-line" style={{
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
      </div>

      {/* Horizontal scroll section */}
      <div
        ref={horizontalRef}
        style={{
          overflow: "hidden",
          position: "relative",
          height: "100vh",
          display: "flex",
          alignItems: "center",
        }}
      >
        <div
          ref={trackRef}
          style={{
            display: "flex",
            gap: "2px",
            paddingLeft: "3rem",
            paddingRight: "3rem",
            width: "max-content",
            background: "rgba(255,255,255,0.02)",
          }}
        >
          {steps.map((step, i) => (
            <div
              key={step.n}
              className="proc-card"
              style={{
                width: "380px",
                padding: "3rem 2.5rem",
                background: i % 2 === 0 ? "var(--charcoal)" : "rgba(212,245,66,0.02)",
                border: "1px solid rgba(255,255,255,0.05)",
                borderLeft: i % 2 === 1 ? "1px solid rgba(212,245,66,0.1)" : "1px solid rgba(255,255,255,0.05)",
                position: "relative",
                flexShrink: 0,
                opacity: 0,
                transition: "transform 0.3s",
              }}
              onMouseEnter={(e) => {
                (e.currentTarget as HTMLElement).style.transform = "translateY(-6px)";
              }}
              onMouseLeave={(e) => {
                (e.currentTarget as HTMLElement).style.transform = "translateY(0)";
              }}
            >
              {/* Number */}
              <div style={{
                fontFamily: "var(--font-display)",
                fontSize: "5rem",
                fontWeight: 800,
                color: "rgba(255,255,255,0.04)",
                lineHeight: 1,
                position: "absolute",
                top: "1rem",
                right: "1.5rem",
                letterSpacing: "-0.04em",
              }}>
                {step.n}
              </div>

              {/* Active number */}
              <div style={{
                fontFamily: "var(--font-mono)",
                fontSize: "0.68rem",
                color: "var(--acid)",
                letterSpacing: "0.15em",
                marginBottom: "2rem",
              }}>
                {step.n}
              </div>

              <h3 style={{
                fontFamily: "var(--font-display)",
                fontSize: "1.6rem",
                fontWeight: 800,
                color: "var(--white)",
                letterSpacing: "-0.02em",
                marginBottom: "1.2rem",
                lineHeight: 1.1,
              }}>
                {step.title}
              </h3>

              <p style={{
                fontFamily: "var(--font-body)",
                fontSize: "0.92rem",
                color: "rgba(245,242,236,0.55)",
                lineHeight: 1.75,
                marginBottom: "1.5rem",
                fontWeight: 300,
              }}>
                {step.desc}
              </p>

              <div style={{
                borderTop: "1px solid rgba(255,255,255,0.06)",
                paddingTop: "1.2rem",
              }}>
                <p style={{
                  fontFamily: "var(--font-body)",
                  fontSize: "0.82rem",
                  color: "rgba(245,242,236,0.3)",
                  lineHeight: 1.7,
                  fontStyle: "italic",
                  fontWeight: 300,
                }}>
                  {step.detail}
                </p>
              </div>

              {/* Bottom line */}
              <div style={{
                position: "absolute",
                bottom: 0, left: 0, right: 0,
                height: "2px",
                background: i % 2 === 0
                  ? "linear-gradient(90deg, var(--acid), transparent)"
                  : "linear-gradient(90deg, var(--gold), transparent)",
                opacity: 0.4,
              }} />
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
