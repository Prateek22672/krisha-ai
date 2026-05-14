'use client';
import { useEffect, useRef } from 'react';
import { gsap } from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';

gsap.registerPlugin(ScrollTrigger);

const steps = [
  { n: '01', title: 'Research', desc: 'Deep intelligence — market analysis, audience profiling, and competitor mapping. No guesswork.' },
  { n: '02', title: 'Strategy', desc: 'We architect a precision growth blueprint tailored to your brand objectives and market position.' },
  { n: '03', title: 'Creative Execution', desc: 'Cinematic content, precision copy, and visual systems that capture and hold attention.' },
  { n: '04', title: 'Automation', desc: 'WhatsApp flows, CRM integrations, lead nurture sequences. Your brand never sleeps.' },
  { n: '05', title: 'Performance Tracking', desc: 'Real-time analytics and weekly reporting. You always know exactly where your investment goes.' },
  { n: '06', title: 'Growth Optimization', desc: 'Continuous iteration — testing, refining, compounding. This is where brands dominate.' },
];

export default function ProcessContent() {
  const ref = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const ctx = gsap.context(() => {
      gsap.fromTo(
        ref.current?.querySelectorAll('.p-line') ?? [],
        { y: '110%', opacity: 0 },
        { y: '0%', opacity: 1, stagger: 0.08, duration: 1.1, ease: 'expo.out', scrollTrigger: { trigger: ref.current, start: 'top 80%' } }
      );
      gsap.fromTo(
        ref.current?.querySelectorAll('.p-step') ?? [],
        { y: 30, opacity: 0 },
        { y: 0, opacity: 1, stagger: 0.07, duration: 0.75, ease: 'power3.out', scrollTrigger: { trigger: ref.current, start: 'top 72%' } }
      );
    }, ref);
    return () => ctx.revert();
  }, []);

  return (
    <div ref={ref} style={{ display: 'contents' }}>
      <div style={{ fontFamily: 'var(--font-mono)', fontSize: '0.7rem', letterSpacing: '0.2em', color: 'var(--acid)', textTransform: 'uppercase', display: 'flex', alignItems: 'center', gap: '1rem' }}>
        <span style={{ width: 40, height: 1, background: 'var(--acid)', display: 'inline-block' }} />
        05 — How We Work
      </div>

      <hr style={{ border: 'none', borderTop: '1px solid rgba(245,242,236,0.06)' }} />

      <div>
        {['How Intelligence', 'Becomes Impact'].map((line, i) => (
          <div key={i} style={{ overflow: 'hidden', lineHeight: 0.9 }}>
            <div className="p-line" style={{
              fontFamily: 'var(--font-display)',
              fontWeight: i === 1 ? 900 : 400,
              fontSize: 'clamp(2.5rem, 6vw, 7rem)',
              letterSpacing: '-0.04em',
              color: i === 1 ? 'var(--white)' : 'rgba(245,242,236,0.35)',
              fontStyle: i === 0 ? 'italic' : 'normal',
              textTransform: 'uppercase',
              paddingBottom: '0.04em',
            }}>
              {line}
            </div>
          </div>
        ))}
      </div>

      <hr style={{ border: 'none', borderTop: '1px solid rgba(245,242,236,0.06)' }} />

      <div style={{ display: 'grid', gridTemplateColumns: 'repeat(3,1fr)', gap: '2px', background: 'rgba(245,242,236,0.04)' }}>
        {steps.map((step, i) => (
          <div key={step.n} className="p-step" style={{
            padding: '2rem 1.8rem',
            background: i % 2 === 0 ? 'var(--charcoal)' : 'rgba(212,245,66,0.02)',
            borderRight: (i + 1) % 3 !== 0 ? '1px solid rgba(245,242,236,0.05)' : 'none',
            borderBottom: i < 3 ? '1px solid rgba(245,242,236,0.05)' : 'none',
            position: 'relative',
          }}>
            {/* Ghost number */}
            <div style={{
              position: 'absolute', top: '0.8rem', right: '1rem',
              fontFamily: 'var(--font-display)', fontWeight: 900,
              fontSize: '4rem', color: 'rgba(255,255,255,0.03)',
              letterSpacing: '-0.05em', lineHeight: 1, userSelect: 'none',
            }}>{step.n}</div>
            <div style={{ fontFamily: 'var(--font-mono)', fontSize: '0.6rem', color: 'var(--acid)', letterSpacing: '0.15em', marginBottom: '1rem' }}>{step.n}</div>
            <h4 style={{ fontFamily: 'var(--font-display)', fontWeight: 800, fontSize: '1.2rem', color: 'var(--white)', letterSpacing: '-0.02em', marginBottom: '0.6rem' }}>{step.title}</h4>
            <p style={{ fontFamily: 'var(--font-body)', fontSize: '0.82rem', color: 'rgba(245,242,236,0.45)', lineHeight: 1.7, fontWeight: 300 }}>{step.desc}</p>
            <div style={{ position: 'absolute', bottom: 0, left: 0, right: 0, height: '1px', background: i % 2 === 0 ? 'linear-gradient(90deg,var(--acid),transparent)' : 'linear-gradient(90deg,var(--gold),transparent)', opacity: 0.4 }} />
          </div>
        ))}
      </div>
    </div>
  );
}
