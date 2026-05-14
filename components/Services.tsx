"use client";
import { useEffect, useRef, useState } from "react";
import { gsap } from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";

gsap.registerPlugin(ScrollTrigger);

const services = [
  {
    id: "01",
    title: "Social Media Marketing",
    tagline: "Presence that commands.",
    desc: "Strategic content and community management across all major platforms. We craft narratives that resonate — turning passive scrollers into loyal advocates.",
    tags: ["Content Strategy", "Community", "Analytics"],
    accent: "var(--acid)",
  },
  {
    id: "02",
    title: "Performance Marketing",
    tagline: "Every rupee works harder.",
    desc: "ROI-first paid campaigns on Meta, Google, and beyond. AI-based targeting, multi-platform architecture, and real-time analytics to maximise every investment.",
    tags: ["Meta Ads", "Google Ads", "Retargeting"],
    accent: "var(--gold)",
  },
  {
    id: "03",
    title: "AI Automation",
    tagline: "Systems that never sleep.",
    desc: "Intelligent systems that automate engagement, follow-ups, and funnels. WhatsApp, Instagram, and email — unified into one seamless conversion engine.",
    tags: ["WhatsApp Flows", "CRM", "Lead Nurture"],
    accent: "var(--acid)",
  },
  {
    id: "04",
    title: "Lead Generation",
    tagline: "Intent converted to action.",
    desc: "Precision-targeted campaigns engineered to convert. From high-converting landing pages to full funnel creation with CRM integration and tracking.",
    tags: ["Landing Pages", "Full Funnel", "CRM"],
    accent: "var(--gold)",
  },
  {
    id: "05",
    title: "Website Development",
    tagline: "Digital homes worth living in.",
    desc: "High-performance, SEO-ready websites built for modern business. Premium UI/UX, full responsiveness, micro-animations, and a business-focused user journey.",
    tags: ["UI/UX", "SEO", "Development"],
    accent: "var(--acid)",
  },
  {
    id: "06",
    title: "Branding & Design",
    tagline: "Identity that endures.",
    desc: "Visual identities that command attention and build lasting recognition. Logos, brand systems, digital assets — every pixel intentional.",
    tags: ["Logo", "Brand Identity", "Visual Systems"],
    accent: "var(--gold)",
  },
  {
    id: "07",
    title: "Content Production",
    tagline: "Stories that sell.",
    desc: "Premium reels, commercial ads, and cinematic brand narratives crafted to captivate, convert, and command attention across every platform and format.",
    tags: ["Reels", "Commercials", "Event Coverage"],
    accent: "var(--acid)",
  },
  {
    id: "08",
    title: "WhatsApp & SMS Marketing",
    tagline: "Reach them where they are.",
    desc: "Direct, automated outreach that cuts through the noise. Lead capture sequences, instant engagement workflows, and cross-platform reply automation.",
    tags: ["Automation", "Broadcast", "Sequences"],
    accent: "var(--gold)",
  },
];

export default function Services() {
  const sectionRef = useRef<HTMLElement>(null);
  const headRef = useRef<HTMLDivElement>(null);
  const [activeIdx, setActiveIdx] = useState<number | null>(null);

  useEffect(() => {
    const ctx = gsap.context(() => {
      gsap.fromTo(
        headRef.current?.querySelectorAll(".svc-line") ?? [],
        { y: "110%", opacity: 0 },
        {
          y: "0%",
          opacity: 1,
          stagger: 0.1,
          duration: 1,
          ease: "expo.out",
          scrollTrigger: {
            trigger: headRef.current,
            start: "top 80%",
          },
        }
      );

      gsap.fromTo(
        sectionRef.current?.querySelectorAll(".svc-row") ?? [],
        { x: -30, opacity: 0 },
        {
          x: 0,
          opacity: 1,
          stagger: 0.06,
          duration: 0.7,
          ease: "power3.out",
          scrollTrigger: {
            trigger: sectionRef.current?.querySelector(".svc-list"),
            start: "top 78%",
          },
        }
      );
    }, sectionRef);

    return () => ctx.revert();
  }, []);

  return (
    <section
      ref={sectionRef}
      id="services"
      style={{
        position: "relative",
        background: "var(--charcoal)",
        padding: "10rem 3rem",
        overflow: "hidden",
      }}
    >
      {/* Subtle bg detail */}
      <div style={{
        position: "absolute",
        top: 0, right: 0,
        width: "40vw",
        height: "40vw",
        borderRadius: "50%",
        background: "radial-gradient(circle, rgba(201,168,76,0.04) 0%, transparent 70%)",
        pointerEvents: "none",
      }} />

      <div style={{ maxWidth: "1400px", margin: "0 auto" }}>

        {/* Header */}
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
            Our Services
          </div>

          <div style={{ overflow: "hidden" }}>
            <div className="svc-line" style={{
              fontFamily: "var(--font-display)",
              fontSize: "clamp(2.5rem, 5vw, 5.5rem)",
              fontWeight: 800,
              letterSpacing: "-0.03em",
              lineHeight: 1,
              opacity: 0,
            }}>
              A Full-Spectrum
            </div>
          </div>
          <div style={{ overflow: "hidden" }}>
            <div className="svc-line" style={{
              fontFamily: "var(--font-display)",
              fontSize: "clamp(2.5rem, 5vw, 5.5rem)",
              fontWeight: 400,
              letterSpacing: "-0.03em",
              lineHeight: 1,
              opacity: 0,
              WebkitTextStroke: "1px rgba(245,242,236,0.25)",
              color: "transparent",
              fontStyle: "italic",
            }}>
              Intelligence Engine
            </div>
          </div>

          <p style={{
            fontFamily: "var(--font-sub)",
            fontSize: "1rem",
            color: "rgba(245,242,236,0.45)",
            maxWidth: "500px",
            marginTop: "1.5rem",
            lineHeight: 1.75,
            fontWeight: 300,
          }}>
            From social media to AI automation — each service is a precision instrument designed for your growth.
          </p>
        </div>

        {/* Service rows */}
        <div className="svc-list">
          {services.map((svc, i) => (
            <div
              key={svc.id}
              className="svc-row"
              onMouseEnter={() => setActiveIdx(i)}
              onMouseLeave={() => setActiveIdx(null)}
              style={{
                display: "grid",
                gridTemplateColumns: "80px 1fr 1fr auto",
                alignItems: "center",
                gap: "2rem",
                padding: "2rem 0",
                borderBottom: "1px solid rgba(255,255,255,0.06)",
                opacity: 0,
                transition: "background 0.3s",
                background: activeIdx === i ? "rgba(255,255,255,0.02)" : "transparent",
                cursor: "none",
                position: "relative",
              }}
            >
              {/* Number */}
              <div style={{
                fontFamily: "var(--font-mono)",
                fontSize: "0.68rem",
                color: activeIdx === i ? svc.accent : "rgba(245,242,236,0.25)",
                letterSpacing: "0.1em",
                transition: "color 0.3s",
              }}>
                {svc.id}
              </div>

              {/* Title + tagline */}
              <div>
                <div style={{
                  fontFamily: "var(--font-display)",
                  fontSize: "clamp(1.1rem, 1.8vw, 1.5rem)",
                  fontWeight: 700,
                  letterSpacing: "-0.01em",
                  color: "var(--white)",
                  marginBottom: "0.3rem",
                  transition: "color 0.3s",
                }}>
                  {svc.title}
                </div>
                <div style={{
                  fontFamily: "var(--font-body)",
                  fontSize: "0.82rem",
                  color: activeIdx === i ? svc.accent : "rgba(245,242,236,0.3)",
                  fontStyle: "italic",
                  transition: "color 0.3s",
                }}>
                  {svc.tagline}
                </div>
              </div>

              {/* Description — visible on hover */}
              <div style={{
                fontFamily: "var(--font-body)",
                fontSize: "0.88rem",
                color: "rgba(245,242,236,0.5)",
                lineHeight: 1.7,
                fontWeight: 300,
                opacity: activeIdx === i ? 1 : 0,
                transform: activeIdx === i ? "translateY(0)" : "translateY(8px)",
                transition: "opacity 0.4s, transform 0.4s",
              }}>
                {svc.desc}
              </div>

              {/* Tags */}
              <div style={{
                display: "flex",
                gap: "0.5rem",
                flexWrap: "wrap",
                justifyContent: "flex-end",
              }}>
                {svc.tags.map((tag) => (
                  <span key={tag} style={{
                    fontFamily: "var(--font-mono)",
                    fontSize: "0.62rem",
                    color: activeIdx === i ? svc.accent : "rgba(245,242,236,0.3)",
                    border: `1px solid ${activeIdx === i ? svc.accent : "rgba(255,255,255,0.1)"}`,
                    padding: "4px 10px",
                    letterSpacing: "0.08em",
                    textTransform: "uppercase",
                    transition: "color 0.3s, border-color 0.3s",
                    whiteSpace: "nowrap",
                  }}>
                    {tag}
                  </span>
                ))}
              </div>

              {/* Left accent bar */}
              <div style={{
                position: "absolute",
                left: 0, top: 0, bottom: 0,
                width: activeIdx === i ? "2px" : "0px",
                background: svc.accent,
                transition: "width 0.3s ease",
              }} />
            </div>
          ))}
        </div>

      </div>
    </section>
  );
}
