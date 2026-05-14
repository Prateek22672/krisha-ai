'use client';

import { useEffect, useRef } from 'react';
import { gsap } from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import ClientCards from './Clientcards';

gsap.registerPlugin(ScrollTrigger);

const P = {
  palladian: '#EEE9DF',
  oatmeal:   '#C9C1B1',
  blueFanta: '#2C3B4D',
  abyssal:   '#1B2632',
  flame:     '#FFB162',
  truffle:   '#A35139',
};

/* ── Ribbon trail canvas (canvas.tsx physics inline) ───────────────────── */
function initRibbonCanvas() {
  const canvas = document.getElementById('hero-ribbon-canvas') as HTMLCanvasElement;
  if (!canvas) return;
  const ctx = canvas.getContext('2d')!;
  (ctx as any).running = true;
  (ctx as any).frame = 1;

  const E = { friction: 0.5, trails: 60, size: 50, dampening: 0.025, tension: 0.99 };
  const pos = { x: window.innerWidth / 2, y: window.innerHeight / 2 };
  let lines: any[] = [];

  function resize() {
    canvas.width  = window.innerWidth;
    canvas.height = window.innerHeight;
  }
  resize();
  window.addEventListener('resize', resize);

  /* Oscillator */
  function WaveOsc(this: any, cfg: any) {
    this.phase     = cfg.phase     || 0;
    this.offset    = cfg.offset    || 0;
    this.frequency = cfg.frequency || 0.001;
    this.amplitude = cfg.amplitude || 1;
    this._val      = 0;
  }
  WaveOsc.prototype.update = function () {
    this.phase += this.frequency;
    this._val = this.offset + Math.sin(this.phase) * this.amplitude;
    return this._val;
  };
  const f: any = new (WaveOsc as any)({
    phase: Math.random() * 2 * Math.PI,
    amplitude: 85, frequency: 0.0015, offset: 285,
  });

  /* Node */
  function TNode(this: any) { this.x = pos.x; this.y = pos.y; this.vx = 0; this.vy = 0; }

  /* Line */
  function TLine(this: any, spring: number) {
    this.spring   = spring + 0.1 * Math.random() - 0.05;
    this.friction = E.friction + 0.01 * Math.random() - 0.005;
    this.nodes    = Array.from({ length: E.size }, () => new (TNode as any)());
  }
  TLine.prototype.update = function () {
    let e = this.spring, t = this.nodes[0];
    t.vx += (pos.x - t.x) * e;
    t.vy += (pos.y - t.y) * e;
    for (let n: any, i = 0; i < this.nodes.length; i++) {
      t = this.nodes[i];
      if (i > 0) {
        n = this.nodes[i - 1];
        t.vx += (n.x - t.x) * e; t.vy += (n.y - t.y) * e;
        t.vx += n.vx * E.dampening; t.vy += n.vy * E.dampening;
      }
      t.vx *= this.friction; t.vy *= this.friction;
      t.x += t.vx; t.y += t.vy; e *= E.tension;
    }
  };
  TLine.prototype.draw = function () {
    let e: any, t: any, nx = this.nodes[0].x, ny = this.nodes[0].y;
    ctx.beginPath(); ctx.moveTo(nx, ny);
    const o = this.nodes.length - 2;
    for (let a = 1; a < o; a++) {
      e = this.nodes[a]; t = this.nodes[a + 1];
      nx = 0.5 * (e.x + t.x); ny = 0.5 * (e.y + t.y);
      ctx.quadraticCurveTo(e.x, e.y, nx, ny);
    }
    e = this.nodes[o]; t = this.nodes[o + 1];
    ctx.quadraticCurveTo(e.x, e.y, t.x, t.y);
    ctx.stroke(); ctx.closePath();
  };

  function initLines() {
    lines = Array.from({ length: E.trails }, (_, i) =>
      new (TLine as any)(0.45 + (i / E.trails) * 0.025)
    );
  }

  function renderLoop() {
    if (!(ctx as any).running) return;
    ctx.globalCompositeOperation = 'source-over';
    ctx.clearRect(0, 0, canvas.width, canvas.height);
    ctx.globalCompositeOperation = 'lighter';
    ctx.strokeStyle = `hsla(${Math.round(f.update())},80%,55%,0.018)`;
    ctx.lineWidth = 10;
    lines.forEach(l => { l.update(); l.draw(); });
    (ctx as any).frame++;
    requestAnimationFrame(renderLoop);
  }

  let started = false;
  function onMove(e: MouseEvent | TouchEvent) {
    const ev = (e as TouchEvent).touches
      ? (e as TouchEvent).touches[0]
      : (e as MouseEvent);
    pos.x = (ev as any).clientX ?? (ev as any).pageX;
    pos.y = (ev as any).clientY ?? (ev as any).pageY;
    if (!started) { started = true; initLines(); renderLoop(); }
  }

  document.addEventListener('mousemove', onMove as any);
  document.addEventListener('touchmove',  onMove as any, { passive: true });

  return () => {
    (ctx as any).running = false;
    document.removeEventListener('mousemove', onMove as any);
    document.removeEventListener('touchmove',  onMove as any);
    window.removeEventListener('resize', resize);
  };
}

/* ── Component ──────────────────────────────────────────────────────────── */
export default function HeroContent() {
  const wrapRef   = useRef<HTMLDivElement>(null);
  const topBarRef = useRef<HTMLDivElement>(null);
  const headRef   = useRef<HTMLDivElement>(null);
  const subRef    = useRef<HTMLParagraphElement>(null);
  const btnsRef   = useRef<HTMLDivElement>(null);
  const statsRef  = useRef<HTMLDivElement>(null);

  useEffect(() => {
    /* GSAP entrance + parallax */
    const ctx = gsap.context(() => {
      const tl = gsap.timeline({ delay: 0.15 });

      tl.fromTo(topBarRef.current,
        { opacity: 0, y: 16 },
        { opacity: 1, y: 0, duration: 0.7, ease: 'power3.out' }
      );

      headRef.current?.querySelectorAll('.h-line').forEach((line, i) => {
        tl.fromTo(line,
          { y: '110%', opacity: 0 },
          { y: '0%', opacity: 1, duration: 1.05, ease: 'expo.out' },
          i === 0 ? '-=0.4' : '-=0.72'
        );
      });

      tl.fromTo(subRef.current,
        { opacity: 0, y: 20 },
        { opacity: 1, y: 0, duration: 0.8, ease: 'power3.out' },
        '-=0.55'
      );
      tl.fromTo(btnsRef.current,
        { opacity: 0, y: 16 },
        { opacity: 1, y: 0, duration: 0.7, ease: 'power3.out' },
        '-=0.5'
      );
      tl.fromTo(
        statsRef.current?.querySelectorAll('.stat-item') ?? [],
        { opacity: 0, y: 24 },
        { opacity: 1, y: 0, stagger: 0.1, duration: 0.65, ease: 'power3.out' },
        '-=0.45'
      );

      gsap.to(headRef.current, {
        y: -55, ease: 'none',
        scrollTrigger: {
          trigger: wrapRef.current,
          start: 'top top', end: 'bottom top', scrub: 1,
        },
      });
    }, wrapRef);

    /* Ribbon trails */
    const destroyRibbon = initRibbonCanvas();

    return () => {
      ctx.revert();
      destroyRibbon?.();
    };
  }, []);

  const scrollTo = (id: string) => {
    (window as any).lenis?.scrollTo(document.getElementById(id), { offset: -80, duration: 1.8 });
  };

  return (
    <div
      ref={wrapRef}
      style={{
        display: 'flex', flexDirection: 'column', width: '100%',
        paddingTop: 'calc(78px + 2.5rem)', paddingBottom: '3rem',
        minHeight: '100vh', fontFamily: "'Outfit', sans-serif",
        background: P.palladian, color: P.abyssal,
        position: 'relative', overflow: 'hidden',
      }}
    >
      {/* ── Ribbon trail canvas ───────────────────────────────────────── */}
      <canvas
        id="hero-ribbon-canvas"
        style={{
          position: 'fixed', inset: 0, width: '100%', height: '100%',
          pointerEvents: 'none', zIndex: 9999,
        }}
      />

      {/* ── Grain ─────────────────────────────────────────────────────── */}
      <div style={{
        position: 'absolute', inset: 0, zIndex: 0, opacity: 0.025, pointerEvents: 'none',
        backgroundImage: `url("data:image/svg+xml,%3Csvg viewBox='0 0 200 200' xmlns='http://www.w3.org/2000/svg'%3E%3Cfilter id='n'%3E%3CfeTurbulence type='fractalNoise' baseFrequency='0.85' numOctaves='4'/%3E%3C/filter%3E%3Crect width='100%25' height='100%25' filter='url(%23n)'/%3E%3C/svg%3E")`,
        backgroundSize: '160px',
      }} />

      {/* ── Orbs ──────────────────────────────────────────────────────── */}
      <div style={{ position: 'absolute', width: '480px', height: '480px', borderRadius: '50%', background: `radial-gradient(circle, ${P.blueFanta}0d 0%, transparent 70%)`, top: '-100px', right: '-100px', pointerEvents: 'none', zIndex: 0 }} />
      <div style={{ position: 'absolute', width: '320px', height: '320px', borderRadius: '50%', background: `radial-gradient(circle, ${P.truffle}0b 0%, transparent 70%)`, bottom: '120px', left: '-60px', pointerEvents: 'none', zIndex: 0 }} />
      <div style={{ position: 'absolute', width: '160px', height: '160px', borderRadius: '24px', background: `linear-gradient(135deg, ${P.flame}22, ${P.truffle}18)`, bottom: '100px', right: '0', transform: 'rotate(22deg)', pointerEvents: 'none', zIndex: 0, opacity: 0.5 }} />

      {/* ── Content ───────────────────────────────────────────────────── */}
      <div style={{ position: 'relative', zIndex: 1, display: 'flex', flexDirection: 'column', width: '100%' }}>

        {/* Top bar */}
        <div ref={topBarRef} style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', opacity: 0, marginBottom: '1rem' }}>
          <span style={{ fontFamily: "'Fira Code', monospace", fontSize: '0.72rem', fontWeight: 700, letterSpacing: '0.18em', color: `${P.blueFanta}99`, textTransform: 'uppercase' }}>
            01 — Intelligence Driven Marketing
          </span>
          <span style={{ fontFamily: "'Fira Code', monospace", fontSize: '0.68rem', color: P.oatmeal, letterSpacing: '0.14em' }}>
            Krisha.AI
          </span>
        </div>

        <hr style={{ border: 'none', borderTop: `1px solid ${P.oatmeal}80`, marginBottom: '3rem' }} />

        {/* Headline */}
        <div ref={headRef} style={{ marginBottom: '2.5rem', paddingLeft: '20px' }}>
          {[
            { text: "We Don't",    style: { color: P.abyssal } },
            { text: 'Market.',     style: { color: 'transparent', WebkitTextStroke: `1.5px ${P.oatmeal}` } },
            { text: 'We Engineer', style: { color: P.abyssal } },
            { text: 'Growth.',     style: { color: P.abyssal } },
          ].map((line, i) => (
            <div key={i} style={{ overflow: 'hidden', lineHeight: 0.95 }}>
              <div className="h-line" style={{ fontFamily: "'Syne', sans-serif", fontSize: 'clamp(3rem, 7vw, 7rem)', fontWeight: 800, letterSpacing: '-0.06em', lineHeight: 1, opacity: 0, display: 'block', paddingBottom: '0.05em', ...line.style } as React.CSSProperties}>
                {i === 2 ? <>We <span style={{ color: P.truffle }}>Engineer</span></> : line.text}
              </div>
            </div>
          ))}
        </div>

        {/* Sub + Buttons + Stats */}
        <div style={{ display: 'flex', alignItems: 'flex-end', justifyContent: 'space-between', flexWrap: 'wrap', gap: '2.5rem', marginBottom: '4.5rem' }}>
          <div style={{ maxWidth: '520px' }}>
            <p ref={subRef} style={{ fontFamily: "'Outfit', sans-serif", fontSize: '1rem', fontWeight: 300, color: `${P.blueFanta}cc`, lineHeight: 1.9, letterSpacing: '0.01em', marginBottom: '2rem', opacity: 0 }}>
              AI-powered strategies fused with precision creativity — built for brands that refuse to blend in and engineered for measurable growth.
            </p>
            <div ref={btnsRef} style={{ display: 'flex', gap: '1rem', flexWrap: 'wrap', opacity: 0 }}>
              <button onClick={() => scrollTo('about')}
                style={{ height: '52px', padding: '0 32px', borderRadius: '999px', border: 'none', background: P.abyssal, color: P.palladian, fontFamily: "'Outfit', sans-serif", fontSize: '0.8rem', fontWeight: 600, letterSpacing: '0.12em', textTransform: 'uppercase', cursor: 'pointer', transition: 'all 0.3s ease' }}
                onMouseEnter={e => { e.currentTarget.style.background = P.flame; e.currentTarget.style.color = P.abyssal; e.currentTarget.style.transform = 'translateY(-3px)'; }}
                onMouseLeave={e => { e.currentTarget.style.background = P.abyssal; e.currentTarget.style.color = P.palladian; e.currentTarget.style.transform = 'translateY(0)'; }}>
                Beyond Growth
              </button>
              <button onClick={() => scrollTo('services')}
                style={{ height: '52px', padding: '0 32px', borderRadius: '999px', border: `1.5px solid ${P.oatmeal}`, background: 'transparent', color: P.blueFanta, fontFamily: "'Outfit', sans-serif", fontSize: '0.8rem', fontWeight: 500, letterSpacing: '0.12em', textTransform: 'uppercase', cursor: 'pointer', transition: 'all 0.3s ease' }}
                onMouseEnter={e => { e.currentTarget.style.borderColor = P.blueFanta; e.currentTarget.style.color = P.abyssal; }}
                onMouseLeave={e => { e.currentTarget.style.borderColor = P.oatmeal; e.currentTarget.style.color = P.blueFanta; }}>
                Our Services
              </button>
            </div>
          </div>
          <div ref={statsRef} style={{ display: 'flex', gap: '3rem', flexWrap: 'wrap' }}>
            {[{ n: '3+', l: 'Years' }, { n: '50+', l: 'Brands' }, { n: '10x', l: 'Growth' }].map(({ n, l }) => (
              <div key={l} className="stat-item" style={{ opacity: 0 }}>
                <div style={{ fontFamily: "'Syne', sans-serif", fontWeight: 800, fontSize: 'clamp(1.8rem, 3vw, 2.8rem)', letterSpacing: '-0.05em', color: P.abyssal, lineHeight: 1 }}>{n}</div>
                <div style={{ fontFamily: "'Fira Code', monospace", fontSize: '0.6rem', letterSpacing: '0.14em', color: P.oatmeal, textTransform: 'uppercase', marginTop: '6px' }}>{l}</div>
              </div>
            ))}
          </div>
        </div>

        <hr style={{ border: 'none', borderTop: `1px solid ${P.oatmeal}80`, marginBottom: '3rem' }} />

        {/* Flame dot row */}
        <div style={{ display: 'flex', alignItems: 'center', gap: '10px', marginBottom: '1.5rem' }}>
          <span style={{ width: '6px', height: '6px', borderRadius: '50%', background: P.flame, display: 'inline-block' }} />
          <span style={{ fontFamily: "'Fira Code', monospace", fontSize: '0.65rem', letterSpacing: '0.2em', textTransform: 'uppercase', color: `${P.blueFanta}88` }}>
            Clients We've Engineered Growth For
          </span>
        </div>

        <ClientCards />

        {/* Scroll hint */}
        <div style={{ display: 'flex', justifyContent: 'center', alignItems: 'center', gap: '0.6rem', marginTop: '3rem', fontFamily: "'Fira Code', monospace", fontSize: '0.58rem', letterSpacing: '0.2em', textTransform: 'uppercase', color: P.oatmeal }}>
          <span style={{ width: '28px', height: '1px', background: P.oatmeal + '80' }} />
          Scroll To Explore
          <span style={{ width: '28px', height: '1px', background: P.oatmeal + '80' }} />
        </div>

      </div>
    </div>
  );
}