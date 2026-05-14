'use client';
import { useEffect, useRef, useState, useCallback } from 'react';
import { gsap } from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';

gsap.registerPlugin(ScrollTrigger);

const CARDS = [
  { name: 'Sun International Institute', sub: 'of Tourism & Management', country: 'India', role: 'Education' },
  { name: 'Veecos Canteen Equipment', sub: '', country: 'India', role: 'F&B' },
  { name: 'J.D Legends Bar & Grill', sub: '', country: 'USA', role: 'Hospitality' },
  { name: 'AHA Indian Food Paradise', sub: '', country: 'Canada', role: 'Restaurant' },
  { name: 'Sandman Hotel Group', sub: '', country: 'Canada', role: 'Hotels' },
  { name: 'Plumtree Real Estate', sub: 'Marketing', country: 'USA', role: 'Real Estate' },
];

const FAN = [
  { rotZ: -28, x: -460, y: 70, zIndex: 1 },
  { rotZ: -16, x: -270, y: 25, zIndex: 2 },
  { rotZ: -6,  x: -95,  y: -5, zIndex: 3 },
  { rotZ: 6,   x: 95,   y: -5, zIndex: 4 },
  { rotZ: 16,  x: 270,  y: 25, zIndex: 5 },
  { rotZ: 28,  x: 460,  y: 70, zIndex: 6 },
];

const STACK = [
  { rotZ: -10, x: -16, y: 16, zIndex: 1 },
  { rotZ: -6,  x: -10, y: 10, zIndex: 2 },
  { rotZ: -2,  x: -4,  y: 4,  zIndex: 3 },
  { rotZ: 2,   x: 4,   y: 0,  zIndex: 4 },
  { rotZ: 6,   x: 10,  y: -5, zIndex: 5 },
  { rotZ: 10,  x: 16,  y: -10, zIndex: 6 },
];

export default function ClientsContent() {
  const ref = useRef<HTMLDivElement>(null);
  const cardsRef = useRef<(HTMLDivElement | null)[]>([]);
  const [isStacked, setIsStacked] = useState(false);
  const isAnimating = useRef(false);
  const hasInit = useRef(false);

  const fanOut = useCallback(() => {
    if (isAnimating.current) return;
    isAnimating.current = true;
    CARDS.forEach((_, i) => {
      const card = cardsRef.current[i];
      if (!card) return;
      gsap.to(card, {
        x: FAN[i].x, y: FAN[i].y, rotationZ: FAN[i].rotZ, scale: 1,
        duration: 1, ease: 'expo.out', delay: i * 0.04,
        onComplete: () => { if (i === CARDS.length - 1) isAnimating.current = false; },
      });
    });
    setIsStacked(false);
  }, []);

  const stackUp = useCallback(() => {
    if (isAnimating.current) return;
    isAnimating.current = true;
    CARDS.forEach((_, i) => {
      const card = cardsRef.current[i];
      if (!card) return;
      gsap.to(card, {
        x: STACK[i].x, y: STACK[i].y, rotationZ: STACK[i].rotZ, scale: 1,
        duration: 0.85, ease: 'expo.out', delay: (CARDS.length - 1 - i) * 0.05,
        onComplete: () => { if (i === 0) isAnimating.current = false; },
      });
    });
    setIsStacked(true);
  }, []);

  useEffect(() => {
    if (hasInit.current) return;
    hasInit.current = true;

    // Start stacked
    CARDS.forEach((_, i) => {
      const card = cardsRef.current[i];
      if (!card) return;
      gsap.set(card, { x: STACK[i].x, y: 300, rotationZ: STACK[i].rotZ, opacity: 0 });
    });

    const ctx = gsap.context(() => {
      gsap.fromTo(
        ref.current?.querySelectorAll('.cl-line') ?? [],
        { y: '110%', opacity: 0 },
        { y: '0%', opacity: 1, stagger: 0.08, duration: 1.1, ease: 'expo.out', scrollTrigger: { trigger: ref.current, start: 'top 80%' } }
      );

      // Cards fly in, then fan
      gsap.to(cardsRef.current.filter(Boolean), {
        opacity: 1,
        y: (i) => STACK[i]?.y ?? 0,
        duration: 1.2, stagger: 0.07, ease: 'expo.out',
        scrollTrigger: {
          trigger: ref.current,
          start: 'top 70%',
          once: true,
          onEnter: () => {
            setTimeout(() => fanOut(), 800);
          },
        },
      });

      // Scroll-driven collapse/expand
      ScrollTrigger.create({
        trigger: ref.current,
        start: 'top 55%',
        end: 'bottom 55%',
        onEnter: () => stackUp(),
        onLeave: () => fanOut(),
        onEnterBack: () => stackUp(),
        onLeaveBack: () => fanOut(),
      });

      gsap.fromTo(
        ref.current?.querySelectorAll('.cl-stat') ?? [],
        { y: 20, opacity: 0 },
        { y: 0, opacity: 1, stagger: 0.08, duration: 0.7, ease: 'power3.out', scrollTrigger: { trigger: ref.current, start: 'top 72%' } }
      );
    }, ref);

    return () => ctx.revert();
  }, [fanOut, stackUp]);

  return (
    <div ref={ref} style={{ display: 'contents' }}>
      {/* Label */}
      <div style={{ fontFamily: 'var(--font-mono)', fontSize: '0.7rem', letterSpacing: '0.2em', color: 'rgba(0,0,0,0.7)', textTransform: 'uppercase', display: 'flex', alignItems: 'center', gap: '1rem' }}>
        <span style={{ width: 40, height: 1, background: 'rgba(0,0,0,0.4)', display: 'inline-block' }} />
        06 — Trusted By
      </div>

      <hr style={{ border: 'none', borderTop: '1px solid rgba(0,0,0,0.12)' }} />

      {/* Headline */}
      <div>
        {['Brands That', 'Demand Results'].map((line, i) => (
          <div key={i} style={{ overflow: 'hidden', lineHeight: 0.9 }}>
            <div className="cl-line" style={{
              fontFamily: 'var(--font-display)',
              fontWeight: 900,
              fontSize: 'clamp(4rem, 12vw, 14rem)',
              letterSpacing: '-0.05em',
              color: i === 0 ? 'rgba(255,255,255,0.9)' : 'rgba(0,0,0,0.12)',
              WebkitTextStroke: i === 1 ? '2px rgba(255,255,255,0.7)' : 'none',
              textTransform: 'uppercase',
              paddingBottom: '0.04em',
            }}>
              {line}
            </div>
          </div>
        ))}
      </div>

      {/* Stats row */}
      <div style={{ display: 'flex', gap: '0', border: '1px solid rgba(0,0,0,0.12)', alignSelf: 'flex-start' }}>
        {[
          { n: '50+', l: 'Brands Transformed' },
          { n: '3+', l: 'Years Active' },
          { n: '6', l: 'Countries' },
          { n: '10x', l: 'Avg Growth' },
        ].map(({ n, l }, i) => (
          <div key={l} className="cl-stat" style={{
            padding: '1rem 1.8rem',
            borderRight: i < 3 ? '1px solid rgba(0,0,0,0.1)' : 'none',
            textAlign: 'center',
          }}>
            <div style={{ fontFamily: 'var(--font-display)', fontWeight: 800, fontSize: '1.8rem', letterSpacing: '-0.03em', color: '#000', lineHeight: 1 }}>{n}</div>
            <div style={{ fontFamily: 'var(--font-mono)', fontSize: '0.58rem', color: 'rgba(0,0,0,0.5)', letterSpacing: '0.1em', textTransform: 'uppercase', marginTop: 3 }}>{l}</div>
          </div>
        ))}
      </div>

      {/* Cards zone */}
      <div
        style={{ position: 'relative', flex: 1, display: 'flex', alignItems: 'center', justifyContent: 'center', perspective: '1400px', cursor: 'none' }}
        onClick={() => isStacked ? fanOut() : stackUp()}
      >
        {CARDS.map((card, i) => (
          <div
            key={i}
            ref={(el) => { cardsRef.current[i] = el; }}
            onMouseEnter={() => {
              const c = cardsRef.current[i];
              if (!c) return;
              gsap.to(c, { y: isStacked ? -28 : FAN[i].y - 20, scale: 1.06, duration: 0.4, ease: 'power2.out' });
              if (!isStacked) {
                CARDS.forEach((_, j) => {
                  if (j === i) return;
                  const dir = j < i ? -1 : 1;
                  gsap.to(cardsRef.current[j], { x: `+=${dir * 16}`, duration: 0.4, ease: 'power2.out' });
                });
              }
            }}
            onMouseLeave={() => {
              const c = cardsRef.current[i];
              if (!c) return;
              const cfg = isStacked ? STACK[i] : FAN[i];
              gsap.to(c, { y: cfg.y, scale: 1, duration: 0.5, ease: 'power3.out' });
              if (!isStacked) {
                CARDS.forEach((_, j) => {
                  gsap.to(cardsRef.current[j], { x: FAN[j].x, duration: 0.5, ease: 'power3.out' });
                });
              }
            }}
            style={{
              position: 'absolute',
              width: 'clamp(200px, 18vw, 270px)',
              height: 'clamp(260px, 24vw, 340px)',
              background: '#0c0c0c',
              borderRadius: '16px',
              padding: '1.6rem',
              color: 'white',
              cursor: 'pointer',
              boxShadow: '0 30px 70px rgba(0,0,0,0.4)',
              border: '1px solid rgba(255,255,255,0.07)',
              transformStyle: 'preserve-3d',
              willChange: 'transform',
              zIndex: STACK[i].zIndex,
              userSelect: 'none',
              opacity: 0,
            }}
          >
            <div style={{ display: 'flex', justifyContent: 'space-between', marginBottom: '0.5rem' }}>
              <span style={{ fontFamily: 'var(--font-mono)', fontSize: '0.58rem', color: 'rgba(255,255,255,0.35)', letterSpacing: '0.12em', textTransform: 'uppercase' }}>Client</span>
              <span style={{ fontFamily: 'var(--font-mono)', fontSize: '0.58rem', color: '#d4f542', letterSpacing: '0.1em', textTransform: 'uppercase' }}>{card.role}</span>
            </div>
            {/* Ghost number */}
            <div style={{ position: 'absolute', top: '50%', right: '0.8rem', transform: 'translateY(-50%)', fontFamily: 'var(--font-display)', fontWeight: 900, fontSize: '5rem', color: 'rgba(255,255,255,0.04)', lineHeight: 1, userSelect: 'none', letterSpacing: '-0.05em' }}>
              {String(i + 1).padStart(2, '0')}
            </div>
            <div style={{ position: 'absolute', bottom: '1.6rem', left: '1.6rem', right: '1.6rem' }}>
              <h3 style={{ fontFamily: 'var(--font-display)', fontWeight: 800, fontSize: 'clamp(1rem, 1.6vw, 1.4rem)', lineHeight: 1.15, letterSpacing: '-0.02em', color: '#fff', marginBottom: '0.6rem' }}>
                {card.name}
                {card.sub && <span style={{ display: 'block', opacity: 0.65, fontSize: '0.85em' }}>{card.sub}</span>}
              </h3>
              <div style={{ width: 24, height: 1, background: 'rgba(255,255,255,0.2)', marginBottom: '0.5rem' }} />
              <span style={{ fontFamily: 'var(--font-body)', fontSize: '0.78rem', color: 'rgba(255,255,255,0.4)', fontWeight: 300 }}>{card.country}</span>
            </div>
          </div>
        ))}

        {/* Hint */}
        <div style={{
          position: 'absolute', bottom: '-2rem', left: '50%', transform: 'translateX(-50%)',
          fontFamily: 'var(--font-mono)', fontSize: '0.58rem', color: 'rgba(0,0,0,0.4)',
          letterSpacing: '0.15em', textTransform: 'uppercase', whiteSpace: 'nowrap',
          transition: 'opacity 0.4s', opacity: isStacked ? 0 : 0.7,
        }}>
          Click cards to stack — scroll to collapse
        </div>
      </div>
    </div>
  );
}
