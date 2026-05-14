'use client';
import { useEffect, useRef, useState } from 'react';
import { gsap } from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';

gsap.registerPlugin(ScrollTrigger);

export default function ContactContent() {
  const ref = useRef<HTMLDivElement>(null);
  const [form, setForm] = useState({ name: '', email: '', brand: '', message: '' });
  const [submitted, setSubmitted] = useState(false);

  useEffect(() => {
    const ctx = gsap.context(() => {
      gsap.fromTo(
        ref.current?.querySelectorAll('.ct-line') ?? [],
        { y: '110%', opacity: 0 },
        { y: '0%', opacity: 1, stagger: 0.08, duration: 1.1, ease: 'expo.out', scrollTrigger: { trigger: ref.current, start: 'top 80%' } }
      );
      gsap.fromTo(
        ref.current?.querySelectorAll('.ct-fade') ?? [],
        { y: 20, opacity: 0 },
        { y: 0, opacity: 1, stagger: 0.1, duration: 0.85, ease: 'power3.out', scrollTrigger: { trigger: ref.current, start: 'top 74%' } }
      );
    }, ref);
    return () => ctx.revert();
  }, []);

  const inputStyle: React.CSSProperties = {
    width: '100%',
    background: 'rgba(255,255,255,0.04)',
    border: '1px solid rgba(245,242,236,0.1)',
    color: 'var(--white)',
    fontFamily: 'var(--font-body)',
    fontSize: '0.9rem',
    fontWeight: 300,
    padding: '14px 18px',
    outline: 'none',
    borderRadius: 0,
    letterSpacing: '0.02em',
    transition: 'border-color 0.3s',
  };

  const labelStyle: React.CSSProperties = {
    fontFamily: 'var(--font-mono)',
    fontSize: '0.58rem',
    color: 'rgba(245,242,236,0.3)',
    letterSpacing: '0.12em',
    textTransform: 'uppercase',
    display: 'block',
    marginBottom: 6,
  };

  return (
    <div ref={ref} style={{ display: 'contents' }}>
      <div style={{ fontFamily: 'var(--font-mono)', fontSize: '0.7rem', letterSpacing: '0.2em', color: 'var(--acid)', textTransform: 'uppercase', display: 'flex', alignItems: 'center', gap: '1rem' }}>
        <span style={{ width: 40, height: 1, background: 'var(--acid)', display: 'inline-block' }} />
        07 — Get In Touch
      </div>

      <hr style={{ border: 'none', borderTop: '1px solid rgba(245,242,236,0.06)' }} />

      {/* Headline */}
      <div>
        {["Let's Build", 'Something', 'Powerful.'].map((line, i) => (
          <div key={i} style={{ overflow: 'hidden', lineHeight: 0.9 }}>
            <div className="ct-line" style={{
              fontFamily: 'var(--font-display)',
              fontWeight: i === 2 ? 900 : 400,
              fontSize: 'clamp(2.5rem, 6vw, 7rem)',
              letterSpacing: '-0.04em',
              color: i === 2 ? 'var(--gold)' : i === 1 ? 'rgba(245,242,236,0.7)' : 'rgba(245,242,236,0.35)',
              fontStyle: i === 1 ? 'italic' : 'normal',
              textTransform: 'uppercase',
              paddingBottom: '0.04em',
            }}>
              {line}
            </div>
          </div>
        ))}
      </div>

      <hr style={{ border: 'none', borderTop: '1px solid rgba(245,242,236,0.06)' }} />

      {/* Two-col layout */}
      <div className="ct-fade" style={{ display: 'grid', gridTemplateColumns: '1fr 1.4fr', gap: '5rem', alignItems: 'start' }}>
        {/* Left — contact info */}
        <div>
          <p style={{ fontFamily: 'var(--font-body)', fontSize: '1rem', color: 'rgba(245,242,236,0.45)', lineHeight: 1.8, fontWeight: 300, maxWidth: '36ch', marginBottom: '2.5rem' }}>
            Ready to transform your brand presence? One conversation is all it takes.
          </p>
          {[
            { l: 'Phone', v: '+91 7660085111' },
            { l: 'Email', v: 'krishaai2026@gmail.com' },
            { l: 'Location', v: 'Visakhapatnam, India' },
            { l: 'Instagram', v: '@krisha.ai_' },
          ].map(({ l, v }) => (
            <div key={l} style={{ display: 'flex', gap: '1.5rem', padding: '0.8rem 0', borderBottom: '1px solid rgba(245,242,236,0.05)' }}>
              <span style={{ fontFamily: 'var(--font-mono)', fontSize: '0.58rem', color: 'rgba(245,242,236,0.25)', letterSpacing: '0.1em', textTransform: 'uppercase', width: 60, flexShrink: 0 }}>{l}</span>
              <span style={{ fontFamily: 'var(--font-body)', fontSize: '0.88rem', color: 'var(--white)', fontWeight: 300 }}>{v}</span>
            </div>
          ))}
        </div>

        {/* Right — form */}
        {submitted ? (
          <div style={{ padding: '3rem', border: '1px solid rgba(212,245,66,0.2)', background: 'rgba(212,245,66,0.03)', textAlign: 'center' }}>
            <div style={{ fontFamily: 'var(--font-display)', fontSize: '1.8rem', fontWeight: 700, color: 'var(--acid)', marginBottom: '0.8rem' }}>Message Received.</div>
            <p style={{ fontFamily: 'var(--font-body)', fontSize: '0.9rem', color: 'rgba(245,242,236,0.45)', lineHeight: 1.7, fontWeight: 300 }}>We'll reach out within 24 hours.</p>
          </div>
        ) : (
          <form onSubmit={(e) => { e.preventDefault(); setSubmitted(true); }} style={{ display: 'flex', flexDirection: 'column', gap: '2px' }}>
            <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '2px' }}>
              <div><label style={labelStyle}>Name</label><input required type="text" value={form.name} onChange={(e) => setForm({ ...form, name: e.target.value })} style={inputStyle} onFocus={(e) => { (e.target as HTMLElement).style.borderColor = 'var(--acid)'; }} onBlur={(e) => { (e.target as HTMLElement).style.borderColor = 'rgba(245,242,236,0.1)'; }} /></div>
              <div><label style={labelStyle}>Email</label><input required type="email" value={form.email} onChange={(e) => setForm({ ...form, email: e.target.value })} style={inputStyle} onFocus={(e) => { (e.target as HTMLElement).style.borderColor = 'var(--acid)'; }} onBlur={(e) => { (e.target as HTMLElement).style.borderColor = 'rgba(245,242,236,0.1)'; }} /></div>
            </div>
            <div style={{ marginTop: 2 }}><label style={labelStyle}>Brand / Business</label><input type="text" value={form.brand} onChange={(e) => setForm({ ...form, brand: e.target.value })} style={inputStyle} onFocus={(e) => { (e.target as HTMLElement).style.borderColor = 'var(--acid)'; }} onBlur={(e) => { (e.target as HTMLElement).style.borderColor = 'rgba(245,242,236,0.1)'; }} /></div>
            <div style={{ marginTop: 2 }}><label style={labelStyle}>What are you looking to achieve?</label><textarea required rows={4} value={form.message} onChange={(e) => setForm({ ...form, message: e.target.value })} style={{ ...inputStyle, resize: 'none' }} onFocus={(e) => { (e.target as HTMLElement).style.borderColor = 'var(--acid)'; }} onBlur={(e) => { (e.target as HTMLElement).style.borderColor = 'rgba(245,242,236,0.1)'; }} /></div>
            <button type="submit" style={{ marginTop: 2, background: 'var(--acid)', color: 'var(--black)', border: 'none', padding: '16px', fontFamily: 'var(--font-sub)', fontSize: '0.78rem', fontWeight: 600, letterSpacing: '0.12em', textTransform: 'uppercase', cursor: 'none', transition: 'background 0.3s' }} onMouseEnter={(e) => { (e.currentTarget as HTMLElement).style.background = 'var(--acid-dark)'; }} onMouseLeave={(e) => { (e.currentTarget as HTMLElement).style.background = 'var(--acid)'; }}>
              Send — Begin the Growth
            </button>
          </form>
        )}
      </div>

      {/* Footer strip */}
      <div className="ct-fade" style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', paddingTop: '0.5rem' }}>
        <div style={{ fontFamily: 'var(--font-display)', fontWeight: 800, fontSize: '1.2rem', letterSpacing: '-0.02em' }}>
          Krisha<span style={{ color: 'var(--acid)' }}>.</span><span style={{ color: 'var(--gold)' }}>AI</span>
        </div>
        <div style={{ fontFamily: 'var(--font-mono)', fontSize: '0.6rem', color: 'rgba(245,242,236,0.25)', letterSpacing: '0.1em' }}>
          © {new Date().getFullYear()} Krisha.AI — Intelligence Driven Marketing
        </div>
      </div>
    </div>
  );
}
