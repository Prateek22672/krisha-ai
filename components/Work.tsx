"use client";
import { useEffect, useRef, useState } from "react";
import { gsap } from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";

gsap.registerPlugin(ScrollTrigger);

const packages = [
  {
    name: "Starter Pack",
    tagline: "Your digital launchpad.",
    desc: "The perfect entry point for brands ready to establish a compelling social presence with premium content and consistent strategy.",
    features: [
      "15 Posts / Reels / Festival Posts per month",
      "Full Social Media Handling",
      "Professional Posting & Captions",
      "Strategic Hashtag Research",
      "Trend Research & Content Adaptation",
      "Monthly Content Planning Calendar",
      "Monthly Reporting & Analytics",
    ],
    for: "Startups, solopreneurs, and emerging brands.",
    accent: "var(--acid)",
    featured: false,
  },
  {
    name: "Growth Pack",
    tagline: "Scale without compromise.",
    desc: "Everything in Starter, amplified with deeper strategy, active community management, and dedicated business growth consultation.",
    features: [
      "20–25 Premium Reels & Festival Posts",
      "Structured Monthly Content Calendar",
      "Strategic Campaign Planning",
      "Personalised Business Growth Sessions",
      "Active DM Handling & Inbox Management",
      "Comment Handling & Community Engagement",
      "Weekly Performance Reporting",
      "Monthly Strategy Review Calls",
    ],
    for: "Scaling businesses and established brands.",
    accent: "var(--gold)",
    featured: true,
  },
];

const performanceTiers = [
  {
    name: "Basic Campaign Setup",
    features: [
      "Meta Ads Setup & Configuration",
      "Google Ads Setup & Configuration",
      "2 Structured Campaign Architectures",
      "In-depth Audience Research",
      "Conversion Tracking & Pixel Integration",
    ],
    note: "Ideal for brands launching their first paid campaigns.",
  },
  {
    name: "Advanced Campaigns",
    features: [
      "Multi-layer Campaign Funnel Architecture",
      "AI-Based ROI Optimisation Engine",
      "Advanced Analytics & Attribution",
      "Intelligent Retargeting Strategy",
      "Comprehensive Competitor Analysis",
      "Data-Oriented Market Research",
    ],
    note: "For brands ready to dominate at scale.",
  },
];

export default function Work() {
  const sectionRef = useRef<HTMLElement>(null);
  const headRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const ctx = gsap.context(() => {
      gsap.fromTo(
        headRef.current?.querySelectorAll(".pkg-line") ?? [],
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

      gsap.fromTo(
        sectionRef.current?.querySelectorAll(".pkg-card") ?? [],
        { y: 60, opacity: 0 },
        {
          y: 0,
          opacity: 1,
          stagger: 0.15,
          duration: 0.9,
          ease: "power3.out",
          scrollTrigger: {
            trigger: sectionRef.current?.querySelector(".pkg-grid"),
            start: "top 78%",
          },
        }
      );

      gsap.fromTo(
        sectionRef.current?.querySelectorAll(".perf-card") ?? [],
        { x: -40, opacity: 0 },
        {
          x: 0,
          opacity: 1,
          stagger: 0.15,
          duration: 0.9,
          ease: "power3.out",
          scrollTrigger: {
            trigger: sectionRef.current?.querySelector(".perf-grid"),
            start: "top 80%",
          },
        }
      );
    }, sectionRef);

    return () => ctx.revert();
  }, []);

  return (
    <section
      ref={sectionRef}
      id="work"
      style={{
        position: "relative",
        background: "var(--black)",
        padding: "10rem 3rem",
        overflow: "hidden",
      }}
    >
      <div style={{ maxWidth: "1400px", margin: "0 auto" }}>

        {/* Header */}
        <div ref={headRef} style={{ marginBottom: "5rem" }}>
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
            Packages & Pricing
          </div>

          {["Choose Your", "Growth Trajectory"].map((line, i) => (
            <div key={i} style={{ overflow: "hidden" }}>
              <div className="pkg-line" style={{
                fontFamily: "var(--font-display)",
                fontSize: "clamp(2.5rem, 5vw, 5.5rem)",
                fontWeight: i === 0 ? 400 : 800,
                letterSpacing: "-0.03em",
                lineHeight: 1.05,
                opacity: 0,
                color: i === 0 ? "rgba(245,242,236,0.6)" : "var(--white)",
              }}>
                {line}
              </div>
            </div>
          ))}
        </div>

        {/* Social Media Packs */}
        <div className="pkg-grid" style={{
          display: "grid",
          gridTemplateColumns: "1fr 1fr",
          gap: "2px",
          marginBottom: "6rem",
          background: "rgba(255,255,255,0.04)",
        }}>
          {packages.map((pkg, i) => (
            <div
              key={pkg.name}
              className="pkg-card"
              style={{
                opacity: 0,
                background: pkg.featured ? "rgba(201,168,76,0.05)" : "var(--charcoal)",
                padding: "3.5rem",
                position: "relative",
                border: pkg.featured ? "1px solid rgba(201,168,76,0.2)" : "none",
                transition: "transform 0.3s",
              }}
              onMouseEnter={(e) => {
                (e.currentTarget as HTMLElement).style.transform = "translateY(-4px)";
              }}
              onMouseLeave={(e) => {
                (e.currentTarget as HTMLElement).style.transform = "translateY(0)";
              }}
            >
              {pkg.featured && (
                <div style={{
                  position: "absolute",
                  top: "1.5rem",
                  right: "1.5rem",
                  background: "var(--gold)",
                  color: "var(--black)",
                  fontFamily: "var(--font-mono)",
                  fontSize: "0.62rem",
                  letterSpacing: "0.15em",
                  textTransform: "uppercase",
                  padding: "5px 12px",
                  fontWeight: 600,
                }}>
                  Most Popular
                </div>
              )}

              <div style={{
                fontFamily: "var(--font-mono)",
                fontSize: "0.65rem",
                color: pkg.accent,
                letterSpacing: "0.15em",
                textTransform: "uppercase",
                marginBottom: "1rem",
              }}>
                Social Media Pack
              </div>

              <h3 style={{
                fontFamily: "var(--font-display)",
                fontSize: "clamp(1.6rem, 2.5vw, 2.2rem)",
                fontWeight: 800,
                letterSpacing: "-0.02em",
                color: "var(--white)",
                marginBottom: "0.5rem",
              }}>
                {pkg.name}
              </h3>

              <p style={{
                fontFamily: "var(--font-body)",
                fontSize: "0.9rem",
                color: pkg.accent,
                fontStyle: "italic",
                marginBottom: "1.5rem",
              }}>
                {pkg.tagline}
              </p>

              <p style={{
                fontFamily: "var(--font-body)",
                fontSize: "0.9rem",
                color: "rgba(245,242,236,0.45)",
                lineHeight: 1.75,
                marginBottom: "2.5rem",
                fontWeight: 300,
              }}>
                {pkg.desc}
              </p>

              <div style={{ marginBottom: "2rem" }}>
                {pkg.features.map((f) => (
                  <div key={f} style={{
                    display: "flex",
                    alignItems: "flex-start",
                    gap: "12px",
                    padding: "0.6rem 0",
                    borderBottom: "1px solid rgba(255,255,255,0.05)",
                  }}>
                    <span style={{
                      width: "5px", height: "5px",
                      borderRadius: "50%",
                      background: pkg.accent,
                      marginTop: "7px",
                      flexShrink: 0,
                    }} />
                    <span style={{
                      fontFamily: "var(--font-body)",
                      fontSize: "0.88rem",
                      color: "rgba(245,242,236,0.65)",
                      fontWeight: 300,
                      lineHeight: 1.5,
                    }}>
                      {f}
                    </span>
                  </div>
                ))}
              </div>

              <div style={{
                fontFamily: "var(--font-mono)",
                fontSize: "0.7rem",
                color: "rgba(245,242,236,0.35)",
                letterSpacing: "0.08em",
                marginBottom: "2rem",
                fontStyle: "italic",
              }}>
                {pkg.for}
              </div>

              <button
                style={{
                  width: "100%",
                  background: pkg.featured ? "var(--gold)" : "transparent",
                  color: pkg.featured ? "var(--black)" : pkg.accent,
                  border: `1px solid ${pkg.featured ? "var(--gold)" : pkg.accent}`,
                  padding: "14px",
                  fontFamily: "var(--font-sub)",
                  fontSize: "0.78rem",
                  fontWeight: 600,
                  letterSpacing: "0.12em",
                  textTransform: "uppercase",
                  cursor: "none",
                  transition: "background 0.3s, color 0.3s",
                }}
                onMouseEnter={(e) => {
                  if (!pkg.featured) {
                    (e.currentTarget as HTMLElement).style.background = pkg.accent;
                    (e.currentTarget as HTMLElement).style.color = "var(--black)";
                  }
                }}
                onMouseLeave={(e) => {
                  if (!pkg.featured) {
                    (e.currentTarget as HTMLElement).style.background = "transparent";
                    (e.currentTarget as HTMLElement).style.color = pkg.accent;
                  }
                }}
              >
                Get Started
              </button>
            </div>
          ))}
        </div>

        {/* Performance Marketing tiers */}
        <div style={{ marginBottom: "2rem" }}>
          <div style={{
            fontFamily: "var(--font-display)",
            fontSize: "clamp(1.5rem, 3vw, 2.5rem)",
            fontWeight: 700,
            letterSpacing: "-0.02em",
            marginBottom: "0.5rem",
          }}>
            Performance Marketing
          </div>
          <p style={{
            fontFamily: "var(--font-body)",
            fontSize: "0.9rem",
            color: "rgba(245,242,236,0.4)",
            maxWidth: "500px",
            lineHeight: 1.7,
            fontWeight: 300,
          }}>
            Campaigns Optimised for Measurable ROI — AI-based targeting ensures every rupee works smarter.
          </p>
        </div>

        <div className="perf-grid" style={{
          display: "grid",
          gridTemplateColumns: "1fr 1fr",
          gap: "2px",
          background: "rgba(255,255,255,0.04)",
        }}>
          {performanceTiers.map((tier, i) => (
            <div
              key={tier.name}
              className="perf-card"
              style={{
                opacity: 0,
                background: i === 1 ? "rgba(212,245,66,0.03)" : "var(--charcoal)",
                padding: "3rem",
                border: i === 1 ? "1px solid rgba(212,245,66,0.15)" : "none",
              }}
            >
              <h4 style={{
                fontFamily: "var(--font-display)",
                fontSize: "1.3rem",
                fontWeight: 700,
                color: i === 1 ? "var(--acid)" : "var(--white)",
                marginBottom: "1.5rem",
                letterSpacing: "-0.01em",
              }}>
                {tier.name}
              </h4>
              {tier.features.map((f) => (
                <div key={f} style={{
                  display: "flex",
                  gap: "12px",
                  padding: "0.55rem 0",
                  borderBottom: "1px solid rgba(255,255,255,0.04)",
                }}>
                  <span style={{
                    fontFamily: "var(--font-mono)",
                    fontSize: "0.65rem",
                    color: i === 1 ? "var(--acid)" : "var(--gold)",
                    marginTop: "3px",
                  }}>—</span>
                  <span style={{
                    fontFamily: "var(--font-body)",
                    fontSize: "0.88rem",
                    color: "rgba(245,242,236,0.6)",
                    fontWeight: 300,
                  }}>{f}</span>
                </div>
              ))}
              <p style={{
                fontFamily: "var(--font-mono)",
                fontSize: "0.7rem",
                color: "rgba(245,242,236,0.3)",
                marginTop: "1.5rem",
                fontStyle: "italic",
                letterSpacing: "0.05em",
              }}>
                {tier.note}
              </p>
            </div>
          ))}
        </div>

      </div>
    </section>
  );
}
