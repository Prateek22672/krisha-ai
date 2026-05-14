'use client';
import { useEffect, useRef } from 'react';
import { gsap } from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';

gsap.registerPlugin(ScrollTrigger);

const packs = [
  {
    name: 'Starter Pack',
    tagline: 'Your digital launchpad.',
    for: 'Startups & solopreneurs',
    accent: 'var(--acid)',
    featured: false,
    items: ['15 Posts / Reels / Festival Posts', 'Full Social Media Handling', 'Professional Captions', 'Hashtag Research', 'Trend Research', 'Content Calendar', 'Monthly Reporting'],
  },
  {
    name: 'Growth Pack',
    tagline: 'Scale without compromise.',
    for: 'Scaling businesses',
    accent: 'var(--gold)',
    featured: true,
    items: ['20–25 Premium Reels & Posts', 'Campaign Planning & Execution', 'Business Growth Sessions', 'DM Handling & Inbox Management', 'Community Engagement', 'Weekly Performance Reports', 'Strategy Review Calls'],
  },
];

export default function WorkContent() {
  const ref = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const ctx = gsap.context(() => {
      gsap.fromTo(
        ref.current?.querySelectorAll('.w-line') ?? [],
        { y: '110%', opacity: 0 },
        { y: '0%', opacity: 1, stagger: 0.08, duration: 1.1, ease: 'expo.out', scrollTrigger: { trigger: ref.current, start: 'top 78%' } }
      );
      gsap.fromTo(
        ref.current?.querySelectorAll('.w-card') ?? [],
        { y: 40, opacity: 0 },
        { y: 0, opacity: 1, stagger: 0.12, duration: 0.85, ease: 'power3.out', scrollTrigger: { trigger: ref.current, start: 'top 70%' } }
      );
    }, ref);
    return () => ctx.revert();
  }, []);

  return (
    <div ref={ref} style={{ display: 'contents' }}>
      <div style={{ fontFamily: 'var(--font-mono)', fontSize: '0.7rem', letterSpacing: '0.2em', color: 'var(--acid)', textTransform: 'uppercase', display: 'flex', alignItems: 'center', gap: '1rem' }}>
        <span style={{ width: 40, height: 1, background: 'var(--acid)', display: 'inline-block' }} />
        04 — Packages & Pricing
      </div>

      <hr style={{ border: 'none', borderTop: '1px solid rgba(245,242,236,0.06)' }} />

      <div>
        {['Choose Your', 'Growth Trajectory'].map((line, i) => (
          <div key={i} style={{ overflow: 'hidden', lineHeight: 0.9 }}>
            <div className="w-line" style={{
              fontFamily: 'var(--font-display)',
              fontWeight: i === 1 ? 900 : 400,
              fontSize: 'clamp(2.5rem, 6vw, 7rem)',
              letterSpacing: '-0.04em',
              color: i === 1 ? 'var(--white)' : 'rgba(245,242,236,0.4)',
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

      <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '2px', background: 'rgba(245,242,236,0.04)' }}>
        {packs.map((pkg) => (
          <div key={pkg.name} className="w-card" style={{
            background: pkg.featured ? 'rgba(201,168,76,0.04)' : 'var(--charcoal)',
            padding: '2.5rem',
            border: pkg.featured ? '1px solid rgba(201,168,76,0.15)' : 'none',
            position: 'relative',
          }}>
            {pkg.featured && (
              <div style={{ position: 'absolute', top: '1.2rem', right: '1.2rem', background: 'var(--gold)', color: 'var(--black)', fontFamily: 'var(--font-mono)', fontSize: '0.58rem', letterSpacing: '0.12em', textTransform: 'uppercase', padding: '4px 10px', fontWeight: 600 }}>Most Popular</div>
            )}
            <div style={{ fontFamily: 'var(--font-mono)', fontSize: '0.62rem', color: pkg.accent, letterSpacing: '0.15em', textTransform: 'uppercase', marginBottom: '0.8rem' }}>Social Media Pack</div>
            <h3 style={{ fontFamily: 'var(--font-display)', fontWeight: 800, fontSize: 'clamp(1.4rem, 2.2vw, 2rem)', letterSpacing: '-0.02em', color: 'var(--white)', marginBottom: '0.3rem' }}>{pkg.name}</h3>
            <p style={{ fontFamily: 'var(--font-body)', fontSize: '0.85rem', color: pkg.accent, fontStyle: 'italic', marginBottom: '1.5rem' }}>{pkg.tagline}</p>
            <div style={{ marginBottom: '1.5rem' }}>
              {pkg.items.map((f) => (
                <div key={f} style={{ display: 'flex', gap: '10px', padding: '0.45rem 0', borderBottom: '1px solid rgba(245,242,236,0.04)' }}>
                  <span style={{ width: 4, height: 4, borderRadius: '50%', background: pkg.accent, marginTop: '7px', flexShrink: 0 }} />
                  <span style={{ fontFamily: 'var(--font-body)', fontSize: '0.82rem', color: 'rgba(245,242,236,0.55)', fontWeight: 300, lineHeight: 1.5 }}>{f}</span>
                </div>
              ))}
            </div>
            <p style={{ fontFamily: 'var(--font-mono)', fontSize: '0.62rem', color: 'rgba(245,242,236,0.28)', letterSpacing: '0.06em', fontStyle: 'italic' }}>{pkg.for}</p>
          </div>
        ))}
      </div>
    </div>
  );
}
