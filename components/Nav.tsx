"use client";

import { useEffect, useRef, useState } from "react";
import { gsap } from "gsap";

const navLinks = ["About", "Services", "Work", "Process", "Contact"];

export default function Nav() {
  const navRef = useRef<HTMLElement>(null);
  const [scrolled, setScrolled] = useState(false);

  useEffect(() => {
    gsap.fromTo(
      navRef.current,
      { y: -80, opacity: 0 },
      {
        y: 0,
        opacity: 1,
        duration: 1,
        delay: 1.8,
        ease: "power3.out",
      }
    );

    const handleScroll = () => {
      setScrolled(window.scrollY > 40);
    };

    window.addEventListener("scroll", handleScroll);

    return () =>
      window.removeEventListener("scroll", handleScroll);
  }, []);

  const scrollTo = (id: string) => {
    const el = document.getElementById(id.toLowerCase());

    if (el) {
      (window as any).lenis?.scrollTo(el, {
        offset: -80,
        duration: 1.6,
      });
    }
  };

  return (
    <nav
      ref={navRef}
      style={{
        position: "fixed",
        top: 0,
        left: 0,
        right: 0,
        zIndex: 100,
        height: "78px",

        display: "flex",
        alignItems: "center",
        justifyContent: "space-between",

        padding: "0 3rem",

        background: scrolled
          ? "rgba(255,255,255,0.88)"
          : "transparent",

        backdropFilter: scrolled
          ? "blur(20px)"
          : "none",

        borderBottom: scrolled
          ? "1px solid rgba(0,0,0,0.06)"
          : "1px solid transparent",

        transition:
          "background 0.4s ease, border 0.4s ease, backdrop-filter 0.4s ease",

        opacity: 0,
      }}
    >
      {/* LEFT */}
      <div
        onClick={() =>
          (window as any).lenis?.scrollTo(0)
        }
        style={{
          display: "flex",
          alignItems: "center",
          gap: "0.15rem",

          fontFamily: "var(--font-display)",
          fontSize: "2rem",
          fontWeight: 800,
          letterSpacing: "-0.06em",

          color: "#111111",
          cursor: "pointer",
          userSelect: "none",
        }}
      >
        <span>Krisha</span>

        <span
          style={{
            color: "#111111",
          }}
        >
          .
        </span>

        <span
          style={{
            color: "#111111",
          }}
        >
          AI
        </span>
      </div>

      {/* CENTER */}
      <ul
        style={{
          display: "flex",
          alignItems: "center",
          gap: "2.8rem",

          listStyle: "none",
        }}
      >
        {navLinks.map((link) => (
          <li key={link}>
            <button
              onClick={() => scrollTo(link)}
              style={{
                background: "none",
                border: "none",

                color: "rgba(17,17,17,0.68)",

                fontFamily: "var(--font-sub)",
                fontSize: "0.78rem",
                fontWeight: 500,

                letterSpacing: "0.14em",
                textTransform: "uppercase",

                cursor: "pointer",

                transition:
                  "color 0.3s ease, transform 0.3s ease",

                position: "relative",
              }}
              onMouseEnter={(e) => {
                e.currentTarget.style.color =
                  "#111111";

                e.currentTarget.style.transform =
                  "translateY(-1px)";
              }}
              onMouseLeave={(e) => {
                e.currentTarget.style.color =
                  "rgba(17,17,17,0.68)";

                e.currentTarget.style.transform =
                  "translateY(0)";
              }}
            >
              {link}
            </button>
          </li>
        ))}
      </ul>

      {/* RIGHT */}
      <button
        onClick={() => scrollTo("Contact")}
        style={{
          height: "54px",
          padding: "0 30px",

          borderRadius: "14px",
          border: "none",

          background: "#111111",
          color: "#ffffff",

          fontFamily: "var(--font-sub)",
          fontSize: "0.76rem",
          fontWeight: 600,

          letterSpacing: "0.12em",
          textTransform: "uppercase",

          cursor: "pointer",

          transition:
            "transform 0.3s ease, background 0.3s ease",
        }}
        onMouseEnter={(e) => {
          e.currentTarget.style.transform =
            "translateY(-2px)";

          e.currentTarget.style.background =
            "#222222";
        }}
        onMouseLeave={(e) => {
          e.currentTarget.style.transform =
            "translateY(0)";

          e.currentTarget.style.background =
            "#111111";
        }}
      >
        Get Started
      </button>
    </nav>
  );
}