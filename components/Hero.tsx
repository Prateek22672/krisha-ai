'use client';

import { useEffect, useRef, useState } from 'react';
import { gsap } from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import ClientCards from './sections/Clientcards';

gsap.registerPlugin(ScrollTrigger);

// ── Lenis type augmentation ────────────────────────────────────────────────
declare global {
  interface Window {
    lenis?: {
      scrollTo: (target: Element | number | null, opts?: { offset?: number; duration?: number }) => void;
    };
  }
}

// ── Palette ────────────────────────────────────────────────────────────────
const P = {
  palladian: '#EEE9DF',
  oatmeal:   '#C9C1B1',
  blueFanta: '#2C3B4D',
  abyssal:   '#1B2632',
  flame:     '#FFB162',
  truffle:   '#A35139',
};

const SERVICE_CARDS = [
  { num: '01', emoji: '🧠', title: 'AI Strategy',      desc: 'Data-backed growth systems for modern brands' },
  { num: '02', emoji: '⚡', title: 'Creative Systems', desc: 'High-performance visuals engineered for attention' },
  { num: '03', emoji: '🚀', title: 'Growth Engine',    desc: 'Automation and intelligence to scale faster' },
];

const MARQUEE_ITEMS = [
  'AI Strategy','Creative Systems','Growth Engine','Brand Identity','Digital Marketing','Performance Ads',
  'AI Strategy','Creative Systems','Growth Engine','Brand Identity','Digital Marketing','Performance Ads',
];

export default function Hero() {
  const sectionRef = useRef(null);
  const navRef     = useRef(null);
  const eyebrowRef = useRef(null);
  const headRef    = useRef(null);
  const subRef     = useRef(null);
  const ctaRef     = useRef(null);
  const statsRef   = useRef(null);
  const scardsRef  = useRef(null);
  const badgesRef  = useRef([]);
  const glowRef    = useRef(null);
  const [scrolled, setScrolled] = useState(false);

  const scrollTo = (id: string) =>
    window.lenis?.scrollTo(document.getElementById(id), { offset: -80, duration: 1.8 });

  // nav bg on scroll
  useEffect(() => {
    const fn = () => setScrolled(window.scrollY > 40);
    window.addEventListener('scroll', fn);
    return () => window.removeEventListener('scroll', fn);
  }, []);

  // cursor glow
  useEffect(() => {
    const handleMove = (e: MouseEvent) => {
      if (!glowRef.current || !sectionRef.current) return;
      const r = (sectionRef.current as HTMLElement).getBoundingClientRect();
      gsap.to(glowRef.current, { x: e.clientX - r.left, y: e.clientY - r.top, opacity: 1, duration: 0.7, ease: 'power2.out' });
    };
    const handleLeave = () => gsap.to(glowRef.current, { opacity: 0, duration: 0.5 });
    const el = sectionRef.current as HTMLElement | null;
    el?.addEventListener('mousemove', handleMove);
    el?.addEventListener('mouseleave', handleLeave);
    return () => { el?.removeEventListener('mousemove', handleMove); el?.removeEventListener('mouseleave', handleLeave); };
  }, []);

  // entrance + parallax
  useEffect(() => {
    const ctx = gsap.context(() => {
      const tl = gsap.timeline({ delay: 0.15 });
      tl.to(navRef.current,     { opacity: 1, y: 0, duration: 0.8, ease: 'power3.out' });
      tl.to(eyebrowRef.current, { opacity: 1, y: 0, duration: 0.6, ease: 'power3.out' }, '-=0.4');

      headRef.current?.querySelectorAll('.h-line').forEach((line: Element, i: number) =>
        tl.to(line, { y: '0%', opacity: 1, duration: 1.05, ease: 'expo.out' }, i === 0 ? '-=0.2' : '-=0.72')
      );

      tl.to(subRef.current,   { opacity: 1, y: 0, duration: 0.8, ease: 'power3.out' }, '-=0.5');
      tl.to(ctaRef.current,   { opacity: 1, y: 0, duration: 0.7, ease: 'power3.out' }, '-=0.45');
      tl.to(statsRef.current, { opacity: 1, y: 0, duration: 0.7, ease: 'power3.out' }, '-=0.4');

      scardsRef.current?.querySelectorAll('.scard').forEach((card: Element, i: number) =>
        tl.to(card, { opacity: 1, x: 0, duration: 0.8, ease: 'expo.out' }, i === 0 ? '-=0.5' : '-=0.55')
      );

      badgesRef.current.forEach((badge: Element, i: number) => {
        tl.to(badge, { opacity: 1, duration: 0.6, ease: 'power3.out' }, `-=0.${i === 0 ? 4 : 3}`);
        gsap.to(badge, { y: i === 0 ? -10 : 8, repeat: -1, yoyo: true, duration: i === 0 ? 2.4 : 3, ease: 'power1.inOut', delay: 2 + i * 0.5 });
      });

      gsap.to(headRef.current, {
        y: -50, ease: 'none',
        scrollTrigger: { trigger: sectionRef.current, start: 'top top', end: 'bottom top', scrub: 1 },
      });
    }, sectionRef);
    return () => ctx.revert();
  }, []);

  return (
    <section
      ref={sectionRef}
      id="home"
      style={{ position: 'relative', minHeight: '100vh', background: P.palladian, color: P.abyssal, overflow: 'hidden', fontFamily: "'Outfit', sans-serif" }}
    >
      {/* ── Subtle grain ────────────────────────────────────────────────── */}
      <div style={{
        position: 'absolute', inset: 0, zIndex: 0, opacity: 0.025, pointerEvents: 'none',
        backgroundImage: `url("data:image/svg+xml,%3Csvg viewBox='0 0 200 200' xmlns='http://www.w3.org/2000/svg'%3E%3Cfilter id='n'%3E%3CfeTurbulence type='fractalNoise' baseFrequency='0.85' numOctaves='4'/%3E%3C/filter%3E%3Crect width='100%25' height='100%25' filter='url(%23n)'/%3E%3C/svg%3E")`,
        backgroundSize: '160px',
      }} />

      {/* ── Cursor glow ─────────────────────────────────────────────────── */}
      <div ref={glowRef} style={{
        position: 'absolute', width: '380px', height: '380px', borderRadius: '50%',
        background: `radial-gradient(circle, ${P.flame}1a, transparent 68%)`,
        pointerEvents: 'none', transform: 'translate(-50%,-50%)', opacity: 0, zIndex: 1, top: 0, left: 0,
      }} />

      {/* ── Bg orbs ─────────────────────────────────────────────────────── */}
      <div style={{ position: 'absolute', width: '520px', height: '520px', borderRadius: '50%', background: `radial-gradient(circle, ${P.blueFanta}0f 0%, transparent 70%)`, top: '-140px', right: '-100px', pointerEvents: 'none', zIndex: 0 }} />
      <div style={{ position: 'absolute', width: '360px', height: '360px', borderRadius: '50%', background: `radial-gradient(circle, ${P.truffle}0d 0%, transparent 70%)`, bottom: '80px', left: '-80px', pointerEvents: 'none', zIndex: 0 }} />
      <div style={{
        position: 'absolute', width: '200px', height: '200px', borderRadius: '28px',
        background: `linear-gradient(135deg, ${P.flame}28, ${P.truffle}20)`,
        bottom: '68px', right: '3rem', transform: 'rotate(18deg)',
        pointerEvents: 'none', zIndex: 0, opacity: 0.6,
      }} />

      {/* ── Nav ─────────────────────────────────────────────────────────── */}
      <nav
        ref={navRef}
        style={{
          position: 'fixed', top: 0, left: 0, right: 0, height: '72px',
          display: 'flex', alignItems: 'center', justifyContent: 'space-between',
          padding: '0 3rem', zIndex: 100,
          background: scrolled ? `${P.palladian}f0` : 'transparent',
          backdropFilter: scrolled ? 'blur(18px)' : 'none',
          borderBottom: `1px solid ${scrolled ? P.oatmeal + '90' : P.oatmeal + '40'}`,
          transition: 'background 0.4s, backdrop-filter 0.4s, border-color 0.4s',
          opacity: 0, transform: 'translateY(-20px)',
        }}
      >
        {/* Logo */}
        <div
          onClick={() => window.lenis?.scrollTo(0)}
          style={{ fontFamily: "'Syne', sans-serif", fontWeight: 800, fontSize: '1.5rem', letterSpacing: '-0.05em', color: P.abyssal, cursor: 'pointer', userSelect: 'none', display: 'flex', alignItems: 'center', gap: '2px' }}
        >
          Krisha
          <span style={{ display: 'inline-block', width: '7px', height: '7px', borderRadius: '50%', background: P.flame, marginBottom: '8px', marginLeft: '2px' }} />
          AI
        </div>

        {/* Links */}
        <ul style={{ display: 'flex', gap: '2.4rem', listStyle: 'none' }}>
          {['About','Services','Work','Process','Contact'].map(link => (
            <li key={link}>
              <button
                onClick={() => scrollTo(link.toLowerCase())}
                style={{ background: 'none', border: 'none', fontFamily: "'Outfit', sans-serif", fontSize: '0.73rem', fontWeight: 500, letterSpacing: '0.12em', textTransform: 'uppercase', color: `${P.blueFanta}88`, cursor: 'pointer', transition: 'color 0.2s, transform 0.2s' }}
                onMouseEnter={e => { e.currentTarget.style.color = P.abyssal; e.currentTarget.style.transform = 'translateY(-1px)'; }}
                onMouseLeave={e => { e.currentTarget.style.color = `${P.blueFanta}88`; e.currentTarget.style.transform = 'translateY(0)'; }}
              >{link}</button>
            </li>
          ))}
        </ul>

        {/* CTA */}
        <button
          onClick={() => scrollTo('contact')}
          style={{ height: '42px', padding: '0 26px', borderRadius: '999px', border: 'none', background: P.abyssal, color: P.palladian, fontFamily: "'Outfit', sans-serif", fontSize: '0.72rem', fontWeight: 600, letterSpacing: '0.1em', textTransform: 'uppercase', cursor: 'pointer', transition: 'all 0.25s' }}
          onMouseEnter={e => { e.currentTarget.style.background = P.flame; e.currentTarget.style.color = P.abyssal; }}
          onMouseLeave={e => { e.currentTarget.style.background = P.abyssal; e.currentTarget.style.color = P.palladian; }}
        >
          Get Started
        </button>
      </nav>

      {/* ── Hero body ───────────────────────────────────────────────────── */}
      <div style={{
        position: 'relative', zIndex: 2, maxWidth: '1400px', margin: '0 auto', padding: '0 3rem',
        display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '3rem',
        minHeight: 'calc(100vh - 48px)', alignItems: 'center', paddingTop: '72px',
      }}>

        {/* ── LEFT ──────────────────────────────────────────────────────── */}
        <div style={{ display: 'flex', flexDirection: 'column' }}>

          {/* Eyebrow */}
          <div ref={eyebrowRef} style={{ display: 'inline-flex', alignItems: 'center', gap: '8px', marginBottom: '2rem', opacity: 0, transform: 'translateY(12px)' }}>
            <span style={{ width: '6px', height: '6px', borderRadius: '50%', background: P.flame }} />
            <span style={{ fontFamily: "'Fira Code', monospace", fontSize: '0.62rem', letterSpacing: '0.18em', textTransform: 'uppercase', color: `${P.blueFanta}99` }}>
              Intelligence Driven Marketing
            </span>
          </div>

          {/* Headline */}
          <div ref={headRef} style={{ marginBottom: '2.2rem' }}>
            {[
              { text: "We Don't", style: { color: P.abyssal } },
              { text: 'Market.',  style: { color: 'transparent', WebkitTextStroke: `1.5px ${P.oatmeal}` } },
              { text: 'We ',      extra: 'Engineer', style: { color: P.abyssal } },
              { text: 'Growth.',  style: { color: P.abyssal } },
            ].map((line, i) => (
              <div key={i} style={{ overflow: 'hidden', lineHeight: 0.95 }}>
                <div
                  className="h-line"
                  style={{ fontFamily: "'Syne', sans-serif", fontSize: 'clamp(2.8rem, 4.5vw, 5rem)', fontWeight: 800, letterSpacing: '-0.05em', lineHeight: 1, opacity: 0, display: 'block', paddingBottom: '0.06em', ...line.style }}
                >
                  {line.text}
                  {line.extra && <span style={{ color: P.truffle }}>{line.extra}</span>}
                </div>
              </div>
            ))}
          </div>

          {/* Sub */}
          <p ref={subRef} style={{ fontFamily: "'Outfit', sans-serif", fontSize: '0.98rem', fontWeight: 300, color: `${P.blueFanta}bb`, lineHeight: 1.9, maxWidth: '440px', marginBottom: '2.6rem', opacity: 0, transform: 'translateY(16px)' }}>
            AI-powered strategies fused with precision creativity — built for brands that refuse to blend in and engineered for measurable growth.
          </p>

          {/* CTAs */}
          <div ref={ctaRef} style={{ display: 'flex', gap: '1rem', flexWrap: 'wrap', opacity: 0, transform: 'translateY(12px)' }}>
            <button
              onClick={() => scrollTo('about')}
              style={{ height: '52px', padding: '0 34px', borderRadius: '999px', border: 'none', background: P.abyssal, color: P.palladian, fontFamily: "'Outfit', sans-serif", fontSize: '0.78rem', fontWeight: 600, letterSpacing: '0.1em', textTransform: 'uppercase', cursor: 'pointer', transition: 'all 0.3s' }}
              onMouseEnter={e => { e.currentTarget.style.background = P.flame; e.currentTarget.style.color = P.abyssal; e.currentTarget.style.transform = 'translateY(-2px)'; }}
              onMouseLeave={e => { e.currentTarget.style.background = P.abyssal; e.currentTarget.style.color = P.palladian; e.currentTarget.style.transform = 'translateY(0)'; }}
            >
              Beyond Growth
            </button>
            <button
              onClick={() => scrollTo('services')}
              style={{ height: '52px', padding: '0 34px', borderRadius: '999px', border: `1.5px solid ${P.oatmeal}`, background: 'transparent', color: P.blueFanta, fontFamily: "'Outfit', sans-serif", fontSize: '0.78rem', fontWeight: 500, letterSpacing: '0.1em', textTransform: 'uppercase', cursor: 'pointer', transition: 'all 0.3s' }}
              onMouseEnter={e => { e.currentTarget.style.borderColor = P.blueFanta; e.currentTarget.style.color = P.abyssal; }}
              onMouseLeave={e => { e.currentTarget.style.borderColor = P.oatmeal; e.currentTarget.style.color = P.blueFanta; }}
            >
              Our Services
            </button>
          </div>

          {/* Stats */}
          <div ref={statsRef} style={{ display: 'flex', gap: '2.5rem', marginTop: '3rem', paddingTop: '2rem', borderTop: `1px solid ${P.oatmeal}80`, opacity: 0, transform: 'translateY(16px)' }}>
            {[{ n: '3+', l: 'Years' }, { n: '50+', l: 'Brands' }, { n: '10x', l: 'Growth' }].map(({ n, l }) => (
              <div key={l}>
                <div style={{ fontFamily: "'Syne', sans-serif", fontWeight: 800, fontSize: '2.2rem', letterSpacing: '-0.05em', color: P.abyssal, lineHeight: 1 }}>{n}</div>
                <div style={{ fontFamily: "'Fira Code', monospace", fontSize: '0.58rem', letterSpacing: '0.15em', textTransform: 'uppercase', color: P.oatmeal, marginTop: '4px' }}>{l}</div>
              </div>
            ))}
          </div>
        </div>

        {/* ── RIGHT ─────────────────────────────────────────────────────── */}
        <div style={{ position: 'relative', display: 'flex', flexDirection: 'column', justifyContent: 'center', gap: '0.9rem' }}>

          {/* Badge 1 — dark navy */}
          <div
            ref={el => { badgesRef.current[0] = el; }}
            style={{ position: 'absolute', top: '-20px', right: '0', display: 'inline-flex', alignItems: 'center', gap: '8px', padding: '8px 16px', background: P.abyssal, border: `1px solid ${P.blueFanta}`, borderRadius: '999px', fontFamily: "'Outfit', sans-serif", fontSize: '0.7rem', fontWeight: 500, color: P.palladian, boxShadow: `0 8px 28px ${P.abyssal}28`, opacity: 0, whiteSpace: 'nowrap', zIndex: 3 }}
          >
            <span style={{ width: '6px', height: '6px', borderRadius: '50%', background: '#4ade80' }} />
            Live growth tracking
          </div>

          {/* Badge 2 — flame orange */}
          <div
            ref={el => { badgesRef.current[1] = el; }}
            style={{ position: 'absolute', bottom: '20px', left: '-30px', display: 'inline-flex', alignItems: 'center', gap: '8px', padding: '8px 16px', background: P.flame, border: `1px solid ${P.truffle}50`, borderRadius: '999px', fontFamily: "'Outfit', sans-serif", fontSize: '0.7rem', fontWeight: 600, color: P.abyssal, boxShadow: `0 8px 28px ${P.flame}40`, opacity: 0, whiteSpace: 'nowrap', zIndex: 3 }}
          >
            <span style={{ width: '6px', height: '6px', borderRadius: '50%', background: P.abyssal }} />
            AI-powered insights
          </div>

          {/* Service cards */}
          <div ref={scardsRef} style={{ display: 'flex', flexDirection: 'column', gap: '0.85rem' }}>
            {SERVICE_CARDS.map((card, i) => {
              const isDark = i === 1;
              return (
                <div
                  key={i}
                  className="scard"
                  style={{
                    background: isDark ? P.abyssal : '#faf8f4',
                    border: `1px solid ${isDark ? P.blueFanta + '50' : P.oatmeal + '70'}`,
                    borderRadius: '20px', padding: '1.3rem 1.5rem',
                    display: 'flex', alignItems: 'center', gap: '1.1rem',
                    cursor: 'pointer', opacity: 0, transform: 'translateX(40px)',
                    transition: 'border-color 0.25s, box-shadow 0.25s',
                  }}
                  onMouseEnter={e => { e.currentTarget.style.borderColor = isDark ? P.flame + '60' : P.truffle + '50'; e.currentTarget.style.boxShadow = `0 12px 40px ${P.abyssal}12`; }}
                  onMouseLeave={e => { e.currentTarget.style.borderColor = isDark ? P.blueFanta + '50' : P.oatmeal + '70'; e.currentTarget.style.boxShadow = 'none'; }}
                >
                  <span style={{ fontFamily: "'Fira Code', monospace", fontSize: '0.6rem', color: isDark ? P.oatmeal + '99' : P.oatmeal, letterSpacing: '0.1em', minWidth: '22px' }}>
                    {card.num}
                  </span>
                  <div style={{
                    width: '40px', height: '40px', borderRadius: '12px', flexShrink: 0,
                    background: isDark ? P.blueFanta : P.palladian,
                    display: 'flex', alignItems: 'center', justifyContent: 'center', fontSize: '1.1rem',
                  }}>
                    {card.emoji}
                  </div>
                  <div style={{ flex: 1 }}>
                    <div style={{ fontFamily: "'Syne', sans-serif", fontSize: '0.95rem', fontWeight: 700, color: isDark ? P.palladian : P.abyssal, letterSpacing: '-0.02em', marginBottom: '3px' }}>{card.title}</div>
                    <div style={{ fontFamily: "'Outfit', sans-serif", fontSize: '0.76rem', fontWeight: 300, color: isDark ? P.oatmeal + 'cc' : `${P.blueFanta}99`, lineHeight: 1.4 }}>{card.desc}</div>
                  </div>
                  <span style={{ fontSize: '0.85rem', color: isDark ? P.flame : P.truffle, transition: 'transform 0.2s' }}>→</span>
                </div>
              );
            })}
          </div>
        </div>
      </div>

      {/* ── Marquee ─────────────────────────────────────────────────────── */}
      <div style={{ position: 'absolute', bottom: 0, left: 0, right: 0, height: '48px', borderTop: `1px solid ${P.blueFanta}30`, overflow: 'hidden', display: 'flex', alignItems: 'center', zIndex: 3, background: P.abyssal }}>
        <div style={{ display: 'flex', whiteSpace: 'nowrap', animation: 'marqueeScroll 22s linear infinite' }}>
          {MARQUEE_ITEMS.map((item, i) => (
            <span key={i} style={{ fontFamily: "'Fira Code', monospace", fontSize: '0.58rem', letterSpacing: '0.18em', textTransform: 'uppercase', color: `${P.oatmeal}70`, padding: '0 2.5rem' }}>
              {item}
              <span style={{ color: P.flame, opacity: 0.6, marginLeft: '2.5rem' }}>×</span>
            </span>
          ))}
        </div>
        <style>{`@keyframes marqueeScroll { from { transform: translateX(0); } to { transform: translateX(-50%); } }`}</style>
      </div>

      {/* ── Client Cards ────────────────────────────────────────────────── */}
      <div style={{ position: 'relative', zIndex: 2, maxWidth: '1400px', margin: '0 auto', padding: '4rem 3rem 6rem' }}>
        <ClientCards />
      </div>

    </section>
  );
}