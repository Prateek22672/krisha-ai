'use client';

import { useEffect, useRef, useState, useCallback } from 'react';
import { gsap } from 'gsap';

const CARD_DATA = [
  { name: 'Sun International Institute', sub: 'of Tourism & Management', country: 'India',  role: 'Education',   bg: '#0c0c0c', accent: '#ee7435' },
  { name: 'Veecos Canteen Equipment',    sub: '',                        country: 'India',  role: 'F&B',         bg: '#0d43fe', accent: '#ffffff' },
  { name: 'J.D Legends Bar & Grill',    sub: '',                        country: 'USA',    role: 'Hospitality', bg: '#0c0c0c', accent: '#ee7435' },
  { name: 'AHA Indian Food Paradise',   sub: '',                        country: 'Canada', role: 'Restaurant',  bg: '#0d43fe', accent: '#ffffff' },
  { name: 'Sandman Hotel Group',        sub: '',                        country: 'Canada', role: 'Hotels',      bg: '#0c0c0c', accent: '#ee7435' },
  { name: 'Plumtree Real Estate',       sub: 'Marketing',               country: 'USA',    role: 'Real Estate', bg: '#0d43fe', accent: '#ffffff' },
];

const FAN_CONFIG = [
  { rotZ: -30, x: -560, y: 80,  zIndex: 1 },
  { rotZ: -18, x: -330, y: 28,  zIndex: 2 },
  { rotZ:  -8, x: -115, y:  -8, zIndex: 3 },
  { rotZ:   8, x:  115, y:  -8, zIndex: 4 },
  { rotZ:  18, x:  340, y:  28, zIndex: 5 },
  { rotZ:  30, x:  570, y:  80, zIndex: 6 },
];

const STACK_CONFIG = [
  { rotZ: -10, x: -18, y:  18, zIndex: 1 },
  { rotZ:  -6, x: -12, y:  12, zIndex: 2 },
  { rotZ:  -2, x:  -5, y:   5, zIndex: 3 },
  { rotZ:   2, x:   5, y:   0, zIndex: 4 },
  { rotZ:   6, x:  12, y:  -6, zIndex: 5 },
  { rotZ:  10, x:  18, y: -12, zIndex: 6 },
];

export default function ClientCards() {
  const cardsAreaRef = useRef(null);
  const cardsRef = useRef<(HTMLDivElement | null)[]>([]);
  const cardLabelRef = useRef(null);
  const isAnimating  = useRef(false);

  const [isStacked,  setIsStacked]  = useState(false);
  const [activeCard, setActiveCard] = useState<number | null>(null);

  const fanOut = useCallback(() => {
    if (isAnimating.current) return;
    isAnimating.current = true;
    cardsRef.current.forEach((card, i) => {
      if (!card) return;
      gsap.to(card, {
        x: FAN_CONFIG[i].x, y: FAN_CONFIG[i].y,
        rotationZ: FAN_CONFIG[i].rotZ,
        rotationY: 0, rotationX: 0, scale: 1,
        duration: 1.1, ease: 'expo.out',
        transformPerspective: 1200, transformOrigin: 'center center',
        onComplete: () => { if (i === CARD_DATA.length - 1) isAnimating.current = false; },
      });
    });
    setIsStacked(false);
  }, []);

  const stackUp = useCallback(() => {
    if (isAnimating.current) return;
    isAnimating.current = true;
    cardsRef.current.forEach((card, i) => {
      if (!card) return;
      gsap.to(card, {
        x: STACK_CONFIG[i].x, y: STACK_CONFIG[i].y,
        rotationZ: STACK_CONFIG[i].rotZ,
        rotationY: 0, rotationX: 0, scale: 1,
        duration: 0.9, ease: 'expo.out',
        transformPerspective: 1200, transformOrigin: 'center center',
        onComplete: () => { if (i === CARD_DATA.length - 1) isAnimating.current = false; },
      });
    });
    setIsStacked(true);
  }, []);

  const handleHover = useCallback((idx: number, enter: boolean) => {
    cardsRef.current.forEach((card, i) => {
      if (!card) return;
      if (i === idx) {
        gsap.to(card, {
          y: enter
            ? (isStacked ? STACK_CONFIG[i].y - 35 : FAN_CONFIG[i].y - 30)
            : (isStacked ? STACK_CONFIG[i].y : FAN_CONFIG[i].y),
          scale: enter ? 1.08 : 1,
          rotationY: enter ? 6 : 0,
          rotationX: enter ? -6 : 0,
          boxShadow: enter
            ? '0 60px 120px rgba(0,0,0,0.55)'
            : '0 30px 70px rgba(0,0,0,0.35)',
          duration: 0.45, ease: 'power3.out',
        });
      } else if (enter && !isStacked) {
        gsap.to(card, { x: `+=${(i < idx ? -1 : 1) * 18}`, duration: 0.45, ease: 'power2.out' });
      } else if (!enter && !isStacked) {
        gsap.to(card, { x: FAN_CONFIG[i].x, duration: 0.5, ease: 'power3.out' });
      }
    });
  }, [isStacked]);

  useEffect(() => {
    const ctx = gsap.context(() => {
      gsap.fromTo(cardLabelRef.current,
        { opacity: 0 },
        { opacity: 1, duration: 0.6, ease: 'power2.out', delay: 0.2 }
      );
      gsap.fromTo(cardsRef.current,
        { y: 480, opacity: 0, rotationX: -55, scale: 0.72 },
        {
          y: 0, opacity: 1, rotationX: 0, scale: 1,
          duration: 1.55, stagger: 0.07, ease: 'expo.out', delay: 0.3,
          onComplete: () => fanOut(),
        }
      );
    }, cardsAreaRef);
    return () => ctx.revert();
  }, [fanOut]);

  return (
    <div style={{ width: '100%' }}>
      <hr style={{ border: 'none', borderTop: '1px solid rgba(17,17,17,0.08)', marginBottom: '3rem' }} />

      <div
        ref={cardLabelRef}
        style={{
          display: 'flex', justifyContent: 'space-between',
          alignItems: 'center', marginBottom: '1.5rem', opacity: 0,
        }}
      >
        <span style={{
          fontFamily: "'Fira Code', monospace",
          fontSize: '0.65rem', letterSpacing: '0.2em',
          color: 'rgba(17,17,17,0.38)', textTransform: 'uppercase',
        }}>
          Clients We've Engineered Growth For
        </span>
        <span style={{
          fontFamily: "'Fira Code', monospace",
          fontSize: '0.62rem', letterSpacing: '0.15em',
          color: 'rgba(17,17,17,0.3)', textTransform: 'uppercase', cursor: 'pointer',
        }}>
          Click to {isStacked ? 'spread' : 'stack'}
        </span>
      </div>

      <div
        ref={cardsAreaRef}
        style={{
          position: 'relative', width: '100%', height: '420px',
          display: 'flex', alignItems: 'center', justifyContent: 'center',
          perspective: '1400px', cursor: 'pointer',
        }}
        onClick={() => (isStacked ? fanOut() : stackUp())}
      >
        {CARD_DATA.map((card, i) => (
          <div
            key={i}
            ref={el => { cardsRef.current[i] = el; }}
            onMouseEnter={() => { setActiveCard(i); handleHover(i, true); }}
            onMouseLeave={() => { setActiveCard(null); handleHover(i, false); }}
            style={{
              position: 'absolute',
              width: '280px', height: '360px',
              borderRadius: '20px',
              background: card.bg,
              padding: '1.8rem',
              cursor: 'pointer',
              overflow: 'hidden',
              border: card.bg === '#0d43fe'
                ? '1px solid rgba(255,255,255,0.12)'
                : '1px solid rgba(255,255,255,0.07)',
              boxShadow: '0 30px 70px rgba(0,0,0,0.35)',
              transformStyle: 'preserve-3d',
              zIndex: activeCard === i ? 999 : STACK_CONFIG[i].zIndex,
            }}
          >
            <div style={{ display: 'flex', justifyContent: 'space-between', marginBottom: '1.8rem' }}>
              <span style={{
                fontFamily: "'Fira Code', monospace", fontSize: '0.6rem',
                color: 'rgba(255,255,255,0.35)', letterSpacing: '0.15em', textTransform: 'uppercase',
              }}>Client</span>
              <span style={{
                fontFamily: "'Outfit', sans-serif", fontSize: '0.62rem',
                color: card.accent, letterSpacing: '0.12em',
                textTransform: 'uppercase', fontWeight: 600,
              }}>{card.role}</span>
            </div>

            <div style={{
              position: 'absolute', top: '50%', right: '0.8rem',
              transform: 'translateY(-50%)',
              fontFamily: "'Syne', sans-serif", fontWeight: 900,
              fontSize: '7rem', color: 'rgba(255,255,255,0.035)',
              lineHeight: 1, userSelect: 'none', pointerEvents: 'none',
            }}>
              {String(i + 1).padStart(2, '0')}
            </div>

            <div style={{ position: 'absolute', bottom: '1.8rem', left: '1.8rem', right: '1.8rem' }}>
              <h2 style={{
                fontFamily: "'Syne', sans-serif", fontWeight: 800,
                fontSize: '1.7rem', lineHeight: 1.1,
                color: '#fff', letterSpacing: '-0.04em', marginBottom: '0.8rem',
              }}>
                {card.name}
                {card.sub && (
                  <span style={{ display: 'block', opacity: 0.6, fontSize: '1.15rem', fontWeight: 700 }}>
                    {card.sub}
                  </span>
                )}
              </h2>
              <div style={{ width: '24px', height: '1px', background: 'rgba(255,255,255,0.18)', marginBottom: '0.7rem' }} />
              <p style={{
                fontFamily: "'Outfit', sans-serif", fontSize: '0.82rem',
                color: 'rgba(255,255,255,0.45)', margin: 0, fontWeight: 300,
              }}>{card.country}</p>
            </div>
          </div>
        ))}
      </div>

      <div style={{
        display: 'flex', justifyContent: 'center', alignItems: 'center',
        gap: '0.6rem', marginTop: '2.5rem',
        fontFamily: "'Fira Code', monospace", fontSize: '0.58rem',
        letterSpacing: '0.2em', textTransform: 'uppercase', color: 'rgba(17,17,17,0.28)',
      }}>
        <span style={{ width: '28px', height: '1px', background: 'rgba(17,17,17,0.15)' }} />
        Scroll To Explore
        <span style={{ width: '28px', height: '1px', background: 'rgba(17,17,17,0.15)' }} />
      </div>
    </div>
  );
}