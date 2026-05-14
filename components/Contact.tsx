"use client";
import { useEffect, useRef, useState } from "react";
import { gsap } from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";

gsap.registerPlugin(ScrollTrigger);

const contactItems = [
  { label: "Phone", value: "+91 7660085111", href: "tel:+917660085111" },
  { label: "Email", value: "krishaai2026@gmail.com", href: "mailto:krishaai2026@gmail.com" },
  { label: "Location", value: "Visakhapatnam, India", href: "#" },
  { label: "Instagram", value: "@krisha.ai_", href: "https://instagram.com/krisha.ai_" },
];

export default function Contact() {
  const sectionRef = useRef<HTMLElement>(null);
  const headRef = useRef<HTMLDivElement>(null);
  const formRef = useRef<HTMLDivElement>(null);
  const [submitted, setSubmitted] = useState(false);
  const [form, setForm] = useState({ name: "", email: "", brand: "", message: "" });

  useEffect(() => {
    const ctx = gsap.context(() => {
      gsap.fromTo(
        headRef.current?.querySelectorAll(".ct-line") ?? [],
        { y: "110%", opacity: 0 },
        {
          y: "0%",
          opacity: 1,
          stagger: 0.1,
          duration: 1.1,
          ease: "expo.out",
          scrollTrigger: { trigger: headRef.current, start: "top 82%" },
        }
      );

      gsap.fromTo(
        formRef.current,
        { x: 40, opacity: 0 },
        {
          x: 0,
          opacity: 1,
          duration: 1,
          ease: "power3.out",
          scrollTrigger: { trigger: formRef.current, start: "top 80%" },
        }
      );

      gsap.fromTo(
        sectionRef.current?.querySelectorAll(".contact-item") ?? [],
        { x: -30, opacity: 0 },
        {
          x: 0,
          opacity: 1,
          stagger: 0.1,
          duration: 0.8,
          ease: "power3.out",
          scrollTrigger: { trigger: sectionRef.current?.querySelector(".contact-list"), start: "top 82%" },
        }
      );
    }, sectionRef);

    return () => ctx.revert();
  }, []);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    setSubmitted(true);
  };

  const inputStyle: React.CSSProperties = {
    width: "100%",
    background: "rgba(255,255,255,0.03)",
    border: "1px solid rgba(255,255,255,0.08)",
    borderRadius: 0,
    color: "var(--white)",
    fontFamily: "var(--font-body)",
    fontSize: "0.95rem",
    fontWeight: 300,
    padding: "16px 20px",
    outline: "none",
    transition: "border-color 0.3s",
    letterSpacing: "0.02em",
  };

  return (
    <section
      ref={sectionRef}
      id="contact"
      style={{
        background: "var(--black)",
        padding: "10rem 3rem",
        position: "relative",
        overflow: "hidden",
      }}
    >
      {/* Large bg text */}
      <div style={{
        position: "absolute",
        bottom: "-5%", left: "-2%",
        fontFamily: "var(--font-display)",
        fontSize: "clamp(8rem, 18vw, 20rem)",
        fontWeight: 800,
        color: "rgba(255,255,255,0.015)",
        letterSpacing: "-0.05em",
        lineHeight: 1,
        userSelect: "none",
        pointerEvents: "none",
        whiteSpace: "nowrap",
      }}>
        CONTACT
      </div>

      <div style={{ maxWidth: "1400px", margin: "0 auto" }}>

        <div style={{
          display: "grid",
          gridTemplateColumns: "1fr 1fr",
          gap: "8rem",
          alignItems: "start",
        }}>

          {/* Left */}
          <div>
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
              Get In Touch
            </div>

            <div ref={headRef}>
              {["Let's Build", "Something", "Powerful."].map((line, i) => (
                <div key={i} style={{ overflow: "hidden" }}>
                  <div className="ct-line" style={{
                    fontFamily: "var(--font-display)",
                    fontSize: "clamp(2.5rem, 5vw, 5.5rem)",
                    fontWeight: i < 2 ? 400 : 800,
                    letterSpacing: "-0.03em",
                    lineHeight: 1.05,
                    opacity: 0,
                    color: i === 2 ? "var(--gold)" : i === 1 ? "rgba(245,242,236,0.8)" : "rgba(245,242,236,0.5)",
                    fontStyle: i === 1 ? "italic" : "normal",
                  }}>
                    {line}
                  </div>
                </div>
              ))}
            </div>

            <p style={{
              fontFamily: "var(--font-body)",
              fontSize: "1rem",
              color: "rgba(245,242,236,0.45)",
              lineHeight: 1.8,
              maxWidth: "420px",
              marginTop: "2rem",
              marginBottom: "3.5rem",
              fontWeight: 300,
            }}>
              Ready to transform your brand presence with intelligence, strategy, and measurable results? One conversation is all it takes.
            </p>

            {/* Contact info */}
            <div className="contact-list" style={{ display: "flex", flexDirection: "column", gap: "0.5rem" }}>
              {contactItems.map(({ label, value, href }) => (
                <a
                  key={label}
                  href={href}
                  className="contact-item"
                  style={{
                    display: "flex",
                    alignItems: "center",
                    gap: "1.5rem",
                    padding: "1rem 0",
                    borderBottom: "1px solid rgba(255,255,255,0.05)",
                    textDecoration: "none",
                    opacity: 0,
                    transition: "background 0.2s",
                    cursor: "none",
                  }}
                  onMouseEnter={(e) => {
                    (e.currentTarget.querySelector(".contact-val") as HTMLElement).style.color = "var(--acid)";
                  }}
                  onMouseLeave={(e) => {
                    (e.currentTarget.querySelector(".contact-val") as HTMLElement).style.color = "var(--white)";
                  }}
                >
                  <span style={{
                    fontFamily: "var(--font-mono)",
                    fontSize: "0.62rem",
                    color: "rgba(245,242,236,0.3)",
                    letterSpacing: "0.12em",
                    textTransform: "uppercase",
                    width: "70px",
                    flexShrink: 0,
                  }}>
                    {label}
                  </span>
                  <span className="contact-val" style={{
                    fontFamily: "var(--font-body)",
                    fontSize: "0.95rem",
                    color: "var(--white)",
                    fontWeight: 300,
                    transition: "color 0.3s",
                  }}>
                    {value}
                  </span>
                </a>
              ))}
            </div>
          </div>

          {/* Right — form */}
          <div ref={formRef} style={{ opacity: 0 }}>
            {submitted ? (
              <div style={{
                padding: "4rem",
                border: "1px solid rgba(212,245,66,0.2)",
                background: "rgba(212,245,66,0.03)",
                textAlign: "center",
              }}>
                <div style={{
                  fontFamily: "var(--font-display)",
                  fontSize: "2rem",
                  fontWeight: 700,
                  color: "var(--acid)",
                  marginBottom: "1rem",
                }}>
                  Message Received.
                </div>
                <p style={{
                  fontFamily: "var(--font-body)",
                  fontSize: "0.95rem",
                  color: "rgba(245,242,236,0.5)",
                  lineHeight: 1.7,
                  fontWeight: 300,
                }}>
                  Your growth journey begins now. The Krisha.AI team will reach out within 24 hours.
                </p>
              </div>
            ) : (
              <form onSubmit={handleSubmit} style={{ display: "flex", flexDirection: "column", gap: "2px" }}>
                <div style={{ display: "grid", gridTemplateColumns: "1fr 1fr", gap: "2px" }}>
                  <div>
                    <label style={{
                      fontFamily: "var(--font-mono)",
                      fontSize: "0.62rem",
                      color: "rgba(245,242,236,0.35)",
                      letterSpacing: "0.12em",
                      textTransform: "uppercase",
                      display: "block",
                      marginBottom: "8px",
                    }}>
                      Your Name
                    </label>
                    <input
                      type="text"
                      required
                      value={form.name}
                      onChange={(e) => setForm({ ...form, name: e.target.value })}
                      style={inputStyle}
                      onFocus={(e) => { (e.target as HTMLElement).style.borderColor = "var(--acid)"; }}
                      onBlur={(e) => { (e.target as HTMLElement).style.borderColor = "rgba(255,255,255,0.08)"; }}
                    />
                  </div>
                  <div>
                    <label style={{
                      fontFamily: "var(--font-mono)",
                      fontSize: "0.62rem",
                      color: "rgba(245,242,236,0.35)",
                      letterSpacing: "0.12em",
                      textTransform: "uppercase",
                      display: "block",
                      marginBottom: "8px",
                    }}>
                      Email Address
                    </label>
                    <input
                      type="email"
                      required
                      value={form.email}
                      onChange={(e) => setForm({ ...form, email: e.target.value })}
                      style={inputStyle}
                      onFocus={(e) => { (e.target as HTMLElement).style.borderColor = "var(--acid)"; }}
                      onBlur={(e) => { (e.target as HTMLElement).style.borderColor = "rgba(255,255,255,0.08)"; }}
                    />
                  </div>
                </div>

                <div style={{ marginTop: "2px" }}>
                  <label style={{
                    fontFamily: "var(--font-mono)",
                    fontSize: "0.62rem",
                    color: "rgba(245,242,236,0.35)",
                    letterSpacing: "0.12em",
                    textTransform: "uppercase",
                    display: "block",
                    marginBottom: "8px",
                  }}>
                    Brand / Business Name
                  </label>
                  <input
                    type="text"
                    value={form.brand}
                    onChange={(e) => setForm({ ...form, brand: e.target.value })}
                    style={inputStyle}
                    onFocus={(e) => { (e.target as HTMLElement).style.borderColor = "var(--acid)"; }}
                    onBlur={(e) => { (e.target as HTMLElement).style.borderColor = "rgba(255,255,255,0.08)"; }}
                  />
                </div>

                <div style={{ marginTop: "2px" }}>
                  <label style={{
                    fontFamily: "var(--font-mono)",
                    fontSize: "0.62rem",
                    color: "rgba(245,242,236,0.35)",
                    letterSpacing: "0.12em",
                    textTransform: "uppercase",
                    display: "block",
                    marginBottom: "8px",
                  }}>
                    What Are You Looking to Achieve?
                  </label>
                  <textarea
                    required
                    rows={5}
                    value={form.message}
                    onChange={(e) => setForm({ ...form, message: e.target.value })}
                    style={{ ...inputStyle, resize: "none" }}
                    onFocus={(e) => { (e.target as HTMLElement).style.borderColor = "var(--acid)"; }}
                    onBlur={(e) => { (e.target as HTMLElement).style.borderColor = "rgba(255,255,255,0.08)"; }}
                  />
                </div>

                <button
                  type="submit"
                  style={{
                    marginTop: "2px",
                    background: "var(--acid)",
                    color: "var(--black)",
                    border: "none",
                    padding: "18px",
                    fontFamily: "var(--font-sub)",
                    fontSize: "0.82rem",
                    fontWeight: 600,
                    letterSpacing: "0.12em",
                    textTransform: "uppercase",
                    cursor: "none",
                    transition: "background 0.3s, transform 0.2s",
                  }}
                  onMouseEnter={(e) => {
                    (e.currentTarget as HTMLElement).style.background = "var(--acid-dark)";
                    (e.currentTarget as HTMLElement).style.transform = "translateY(-2px)";
                  }}
                  onMouseLeave={(e) => {
                    (e.currentTarget as HTMLElement).style.background = "var(--acid)";
                    (e.currentTarget as HTMLElement).style.transform = "translateY(0)";
                  }}
                >
                  Send — Begin the Growth
                </button>

                <p style={{
                  fontFamily: "var(--font-mono)",
                  fontSize: "0.62rem",
                  color: "rgba(245,242,236,0.25)",
                  letterSpacing: "0.08em",
                  marginTop: "1rem",
                  textAlign: "center",
                }}>
                  We respond within 24 hours. Your information is strictly confidential.
                </p>
              </form>
            )}
          </div>

        </div>
      </div>
    </section>
  );
}
