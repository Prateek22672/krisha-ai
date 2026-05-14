'use client';
import { useEffect, useRef } from 'react';
import { gsap } from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';

gsap.registerPlugin(ScrollTrigger);

const pillars = [
  { n: '01', label: 'AI Driven',       desc: 'Every strategy is built on intelligent systems and predictive insights.' },
  { n: '02', label: 'Data Focused',    desc: 'Decisions anchored in real-time data and performance metrics.' },
  { n: '03', label: 'Result Oriented', desc: 'We measure success by the growth and ROI we deliver to clients.' },
  { n: '04', label: 'Client Centric',  desc: 'Your vision is our north star — every solution is crafted around you.' },
];

const MARQUEE_ITEMS = [
  'AI-Powered Strategy', 'Data-Driven Growth', 'Measurable Results',
  'Intelligence Marketing', 'Brand Elevation', 'Precision Campaigns',
  'Creative Systems', 'Scale Without Limits',
];

export default function AboutContent() {
  const ref        = useRef<HTMLDivElement>(null);
  const charRef    = useRef<HTMLDivElement>(null);
  const mq1Ref     = useRef<HTMLDivElement>(null);
  const mq2Ref     = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const ctx = gsap.context(() => {

      // ── Headline lines ────────────────────────────────────────────────
      gsap.fromTo(
        ref.current?.querySelectorAll('.a-line') ?? [],
        { y: '110%', opacity: 0 },
        {
          y: '0%', opacity: 1,
          stagger: 0.09, duration: 1.15, ease: 'expo.out',
          scrollTrigger: { trigger: ref.current, start: 'top 78%' },
        }
      );

      // ── Fade-up items ─────────────────────────────────────────────────
      gsap.fromTo(
        ref.current?.querySelectorAll('.a-fade') ?? [],
        { opacity: 0, y: 22 },
        {
          opacity: 1, y: 0,
          stagger: 0.07, duration: 0.85, ease: 'power3.out',
          scrollTrigger: { trigger: ref.current, start: 'top 72%' },
        }
      );

      // ── Scroll-driven character highlight ─────────────────────────────
      const charEl = charRef.current;
      if (charEl) {
        const raw = charEl.dataset.text || '';
        charEl.innerHTML = raw
          .split('')
          .map(c => c === ' ' ? ' ' : `<span class="char">${c}</span>`)
          .join('');

        const chars = charEl.querySelectorAll('.char');
        ScrollTrigger.create({
          trigger: charEl,
          start: 'top 80%',
          end: 'bottom 30%',
          scrub: 0.6,
          onUpdate: self => {
            const active = Math.floor(self.progress * chars.length);
            chars.forEach((c, i) => c.classList.toggle('active', i <= active));
          },
        });
      }

      // ── Marquee scroll-speed modulation ───────────────────────────────
      // slow → speed up as page scrolls
      [mq1Ref, mq2Ref].forEach((mq, idx) => {
        const track = mq.current?.querySelector<HTMLElement>('.mq-track');
        if (!track) return;
        ScrollTrigger.create({
          trigger: ref.current,
          start: 'top bottom',
          end: 'bottom top',
          onUpdate: self => {
            const speed = 0.6 + self.getVelocity() * 0.0004 * (idx === 1 ? -1 : 1);
            const dur   = Math.max(12, 35 / Math.abs(speed || 1));
            track.style.animationDuration     = `${dur}s`;
            track.style.animationDirection    = idx === 1 ? 'reverse' : 'normal';
          },
        });
      });

    }, ref);

    return () => ctx.revert();
  }, []);

  const doubled = [...MARQUEE_ITEMS, ...MARQUEE_ITEMS];

  return (
    <div ref={ref} style={{ display: 'contents' }}>

      {/* ── Section label ────────────────────────────────────────────────── */}
      <div className="a-fade" style={{
        fontFamily: 'var(--font-mono)', fontSize: '0.7rem',
        letterSpacing: '0.2em', color: 'var(--acid)', textTransform: 'uppercase',
        display: 'flex', alignItems: 'center', gap: '1rem',
        paddingTop: '0.5rem',
      }}>
        <span style={{ width: 40, height: 1, background: 'var(--acid)', display: 'inline-block' }} />
        02 — Who We Are
      </div>

      <hr style={{ border: 'none', borderTop: '1px solid rgba(245,242,236,0.07)', margin: '0' }} />

      {/* ── Headline ─────────────────────────────────────────────────────── */}
      <div style={{ paddingTop: '1rem', paddingBottom: '0.5rem' }}>
        {[
          { text: 'A modern, intelligence-driven', w: 400, c: 'rgba(245,242,236,0.32)', style: 'normal'  },
          { text: 'marketing agency engineered',   w: 400, c: 'rgba(245,242,236,0.68)', style: 'italic'  },
          { text: 'for the brands of tomorrow.',   w: 900, c: 'var(--white)',            style: 'normal'  },
        ].map(({ text, w, c, style }, i) => (
          <div key={i} style={{ overflow: 'hidden', lineHeight: 0.94 }}>
            <div className="a-line" style={{
              fontFamily: 'var(--font-display)',
              fontWeight: w,
              fontSize: 'clamp(2.2rem, 5.5vw, 6.5rem)',
              letterSpacing: '-0.04em',
              color: c,
              fontStyle: style,
              textTransform: i === 2 ? 'uppercase' : 'none',
              paddingBottom: '0.05em',
            }}>
              {text}
            </div>
          </div>
        ))}
      </div>

      <hr style={{ border: 'none', borderTop: '1px solid rgba(245,242,236,0.07)', margin: '0' }} />

      {/* ── First marquee band ───────────────────────────────────────────── */}
      <div
        ref={mq1Ref}
        style={{
          overflow: 'hidden',
          background: 'rgba(245,242,236,0.025)',
          borderTop: '1px solid rgba(245,242,236,0.06)',
          borderBottom: '1px solid rgba(245,242,236,0.06)',
          padding: '1rem 0',
          margin: '0 -3rem',          // bleed to section edges
        }}
      >
        <div className="mq-track marquee-track" style={{ display: 'flex', whiteSpace: 'nowrap', animationDuration: '28s' }}>
          {doubled.map((item, i) => (
            <span key={i} style={{
              fontFamily: 'var(--font-display)', fontSize: '0.75rem',
              fontWeight: 700, letterSpacing: '0.16em', textTransform: 'uppercase',
              color: 'rgba(245,242,236,0.38)', paddingRight: '3rem',
              display: 'inline-flex', alignItems: 'center', gap: '3rem',
            }}>
              {item}
              <span style={{ width: 4, height: 4, borderRadius: '50%', background: 'var(--gold)', opacity: 0.55, display: 'inline-block' }} />
            </span>
          ))}
        </div>
      </div>

      {/* ── Two-column body ──────────────────────────────────────────────── */}
      <div className="a-fade" style={{
        display: 'grid',
        gridTemplateColumns: '1fr 1fr',
        gap: '5rem',
        alignItems: 'start',
        padding: '1rem 0',
      }}>

        {/* Left — mission + approach */}
        <div>
          <h3 style={{
            fontFamily: 'var(--font-display)', fontSize: '0.9rem', fontWeight: 700,
            color: 'var(--gold)', letterSpacing: '0.1em', textTransform: 'uppercase',
            marginBottom: '1rem',
          }}>Our Mission</h3>

          <p style={{
            fontFamily: 'var(--font-body)', fontSize: '1rem', fontWeight: 300,
            lineHeight: 1.9, color: 'rgba(245,242,236,0.55)', marginBottom: '2.5rem',
          }}>
            To become a trusted intelligence-driven growth partner for brands — by combining creativity, technology, and data-backed strategy that delivers outcomes, not just aesthetics.
          </p>

          <h3 style={{
            fontFamily: 'var(--font-display)', fontSize: '0.9rem', fontWeight: 700,
            color: 'var(--gold)', letterSpacing: '0.1em', textTransform: 'uppercase',
            marginBottom: '1.2rem',
          }}>Our Approach</h3>

          <div style={{ display: 'flex', flexDirection: 'column' }}>
            {['Research', 'Strategy', 'Creative Execution', 'Automation', 'Performance Tracking', 'Growth Optimization'].map((step, i) => (
              <div key={step} style={{
                display: 'flex', alignItems: 'center', gap: '1.2rem',
                padding: '0.6rem 0',
                borderBottom: '1px solid rgba(245,242,236,0.05)',
              }}>
                <span style={{
                  fontFamily: 'var(--font-mono)', fontSize: '0.58rem',
                  color: 'var(--acid)', opacity: 0.65, width: '22px', flexShrink: 0,
                }}>0{i + 1}</span>
                <span style={{
                  fontFamily: 'var(--font-sub)', fontSize: '0.88rem',
                  color: 'rgba(245,242,236,0.65)', letterSpacing: '0.02em',
                }}>{step}</span>
              </div>
            ))}
          </div>
        </div>

        {/* Right — scroll-highlight paragraph */}
        <div>
          <div
            ref={charRef}
            data-text="We don't create random campaigns. Every idea, design, video, website, and strategy is built with a clear purpose — to improve brand visibility, customer trust, and business growth that stands the test of time."
            style={{
              fontFamily: 'var(--font-display)',
              fontSize: 'clamp(1.15rem, 1.8vw, 1.55rem)',
              fontWeight: 400, lineHeight: 1.75, letterSpacing: '0.005em',
            }}
          >
            We don't create random campaigns. Every idea, design, video, website, and strategy is built with a clear purpose — to improve brand visibility, customer trust, and business growth that stands the test of time.
          </div>
        </div>
      </div>

      <hr style={{ border: 'none', borderTop: '1px solid rgba(245,242,236,0.07)', margin: '0' }} />

      {/* ── Second marquee band (reversed, accent bg) ────────────────────── */}
      <div
        ref={mq2Ref}
        style={{
          overflow: 'hidden',
          background: 'var(--acid)',
          padding: '1rem 0',
          margin: '0 -3rem',
        }}
      >
        <div className="mq-track marquee-track" style={{
          display: 'flex', whiteSpace: 'nowrap',
          animationDuration: '22s', animationDirection: 'reverse',
        }}>
          {doubled.map((item, i) => (
            <span key={i} style={{
              fontFamily: 'var(--font-display)', fontSize: '0.75rem',
              fontWeight: 700, letterSpacing: '0.16em', textTransform: 'uppercase',
              color: 'rgba(0,0,0,0.75)', paddingRight: '3rem',
              display: 'inline-flex', alignItems: 'center', gap: '3rem',
            }}>
              {item}
              <span style={{ width: 4, height: 4, borderRadius: '50%', background: '#000', opacity: 0.35, display: 'inline-block' }} />
            </span>
          ))}
        </div>
      </div>

      <hr style={{ border: 'none', borderTop: '1px solid rgba(245,242,236,0.07)', margin: '0' }} />

      {/* ── Pillars ──────────────────────────────────────────────────────── */}
      <div className="a-fade" style={{
        display: 'grid',
        gridTemplateColumns: 'repeat(4, 1fr)',
        background: 'rgba(245,242,236,0.04)',
        border: '1px solid rgba(245,242,236,0.06)',
      }}>
        {pillars.map(({ n, label, desc }, i) => (
          <div
            key={label}
            style={{
              padding: '2.5rem 2rem',
              background: 'var(--black)',
              borderRight: i < 3 ? '1px solid rgba(245,242,236,0.06)' : 'none',
              transition: 'background 0.4s',
              position: 'relative', overflow: 'hidden',
            }}
            onMouseEnter={e => (e.currentTarget.style.background = 'rgba(238,116,53,0.05)')}
            onMouseLeave={e => (e.currentTarget.style.background = 'var(--black)')}
          >
            <div style={{
              fontFamily: 'var(--font-mono)', fontSize: '0.58rem',
              color: 'var(--acid)', letterSpacing: '0.15em', marginBottom: '1.2rem',
            }}>{n}</div>

            <div style={{
              fontFamily: 'var(--font-display)', fontWeight: 700,
              fontSize: '1.05rem', color: 'var(--white)',
              marginBottom: '0.75rem', letterSpacing: '-0.01em',
            }}>{label}</div>

            <div style={{
              fontFamily: 'var(--font-body)', fontSize: '0.82rem',
              color: 'rgba(245,242,236,0.38)', lineHeight: 1.75, fontWeight: 300,
            }}>{desc}</div>

            {/* hover accent bar */}
            <div className="pillar-bar" style={{
              position: 'absolute', bottom: 0, left: 0,
              width: 0, height: '2px', background: 'var(--acid)',
              transition: 'width 0.4s ease',
            }} />
          </div>
        ))}
      </div>

    </div>
  );
}