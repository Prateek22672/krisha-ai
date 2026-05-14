'use client';
import { useRef, useState, useEffect } from 'react';
import { gsap } from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';

gsap.registerPlugin(ScrollTrigger);

const services = [
  { id: '01', title: 'Social Media Marketing', tagline: 'Presence that commands.', tags: ['Content', 'Community', 'Analytics'], accent: 'var(--acid)' },
  { id: '02', title: 'Performance Marketing', tagline: 'Every rupee works harder.', tags: ['Meta Ads', 'Google', 'Retargeting'], accent: 'var(--gold)' },
  { id: '03', title: 'AI Automation', tagline: 'Systems that never sleep.', tags: ['WhatsApp Flows', 'CRM', 'Lead Nurture'], accent: 'var(--acid)' },
  { id: '04', title: 'Lead Generation', tagline: 'Intent converted to action.', tags: ['Landing Pages', 'Full Funnel', 'CRM'], accent: 'var(--gold)' },
  { id: '05', title: 'Website Development', tagline: 'Digital homes worth living in.', tags: ['UI/UX', 'SEO', 'Dev'], accent: 'var(--acid)' },
  { id: '06', title: 'Branding & Design', tagline: 'Identity that endures.', tags: ['Logo', 'Brand', 'Visuals'], accent: 'var(--gold)' },
  { id: '07', title: 'Content Production', tagline: 'Stories that sell.', tags: ['Reels', 'Ads', 'Events'], accent: 'var(--acid)' },
  { id: '08', title: 'WhatsApp & SMS', tagline: 'Reach them where they are.', tags: ['Automation', 'Broadcast', 'Sequences'], accent: 'var(--gold)' },
];

export default function ServicesContent() {
  const ref = useRef<HTMLDivElement>(null);
  const [activeIdx, setActiveIdx] = useState<number | null>(null);

  useEffect(() => {
    const ctx = gsap.context(() => {
      gsap.fromTo(
        ref.current?.querySelectorAll('.sv-line') ?? [],
        { y: '110%', opacity: 0 },
        { y: '0%', opacity: 1, stagger: 0.08, duration: 1, ease: 'expo.out', scrollTrigger: { trigger: ref.current, start: 'top 78%' } }
      );
      gsap.fromTo(
        ref.current?.querySelectorAll('.sv-row') ?? [],
        { x: -20, opacity: 0 },
        { x: 0, opacity: 1, stagger: 0.05, duration: 0.7, ease: 'power3.out', scrollTrigger: { trigger: ref.current, start: 'top 72%' } }
      );
    }, ref);
    return () => ctx.revert();
  }, []);

  return (
    <div ref={ref} style={{ display: 'contents' }}>
      {/* Label */}
      <div style={{ fontFamily: 'var(--font-mono)', fontSize: '0.7rem', letterSpacing: '0.2em', color: 'var(--gold)', textTransform: 'uppercase', display: 'flex', alignItems: 'center', gap: '1rem' }}>
        <span style={{ width: 40, height: 1, background: 'var(--gold)', display: 'inline-block' }} />
        03 — Our Services
      </div>

      <hr style={{ border: 'none', borderTop: '1px solid rgba(245,242,236,0.06)' }} />

      {/* Headline */}
      <div>
        {['A Full-Spectrum', 'Intelligence Engine'].map((line, i) => (
          <div key={i} style={{ overflow: 'hidden', lineHeight: 0.9 }}>
            <div className="sv-line" style={{
              fontFamily: 'var(--font-display)',
              fontWeight: i === 1 ? 900 : 400,
              fontSize: 'clamp(2.5rem, 6.5vw, 7.5rem)',
              letterSpacing: '-0.04em',
              color: i === 1 ? 'var(--white)' : 'rgba(245,242,236,0.35)',
              WebkitTextStroke: i === 0 ? '1px rgba(245,242,236,0.2)' : 'none',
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

      {/* Services list */}
      <div>
        {services.map((svc, i) => (
          <div
            key={svc.id}
            className="sv-row"
            onMouseEnter={() => setActiveIdx(i)}
            onMouseLeave={() => setActiveIdx(null)}
            style={{
              display: 'grid',
              gridTemplateColumns: '60px 1fr auto',
              alignItems: 'center',
              gap: '2rem',
              padding: '1rem 0',
              borderBottom: '1px solid rgba(245,242,236,0.05)',
              background: activeIdx === i ? 'rgba(255,255,255,0.02)' : 'transparent',
              transition: 'background 0.3s',
              position: 'relative',
              cursor: 'none',
            }}
          >
            <span style={{ fontFamily: 'var(--font-mono)', fontSize: '0.62rem', color: activeIdx === i ? svc.accent : 'rgba(245,242,236,0.2)', letterSpacing: '0.1em', transition: 'color 0.3s' }}>{svc.id}</span>
            <div>
              <div style={{ fontFamily: 'var(--font-display)', fontWeight: 700, fontSize: 'clamp(1rem, 1.5vw, 1.4rem)', color: 'var(--white)', letterSpacing: '-0.01em', marginBottom: '0.15rem' }}>{svc.title}</div>
              <div style={{ fontFamily: 'var(--font-body)', fontSize: '0.78rem', color: activeIdx === i ? svc.accent : 'rgba(245,242,236,0.3)', fontStyle: 'italic', transition: 'color 0.3s' }}>{svc.tagline}</div>
            </div>
            <div style={{ display: 'flex', gap: '0.4rem', flexWrap: 'wrap', justifyContent: 'flex-end' }}>
              {svc.tags.map((tag) => (
                <span key={tag} style={{
                  fontFamily: 'var(--font-mono)', fontSize: '0.58rem',
                  color: activeIdx === i ? svc.accent : 'rgba(245,242,236,0.25)',
                  border: `1px solid ${activeIdx === i ? svc.accent : 'rgba(255,255,255,0.08)'}`,
                  padding: '3px 8px', letterSpacing: '0.07em', textTransform: 'uppercase',
                  transition: 'color 0.3s, border-color 0.3s', whiteSpace: 'nowrap',
                }}>{tag}</span>
              ))}
            </div>
            <div style={{ position: 'absolute', left: 0, top: 0, bottom: 0, width: activeIdx === i ? '2px' : '0', background: svc.accent, transition: 'width 0.3s' }} />
          </div>
        ))}
      </div>
    </div>
  );
}
