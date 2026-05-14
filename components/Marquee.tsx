"use client";

const items = [
  "AI-Powered Strategy",
  "Data-Driven Growth",
  "Measurable Results",
  "Intelligence Marketing",
  "Brand Elevation",
  "Precision Campaigns",
  "Creative Systems",
  "Scale Without Limits",
];

export default function Marquee({ inverted = false }: { inverted?: boolean }) {
  const doubled = [...items, ...items];

  return (
    <div
      style={{
        background: inverted ? "var(--acid)" : "var(--charcoal)",
        borderTop: "1px solid rgba(255,255,255,0.06)",
        borderBottom: "1px solid rgba(255,255,255,0.06)",
        padding: "1.2rem 0",
        overflow: "hidden",
        position: "relative",
      }}
    >
      <div
        className="marquee-track"
        style={{
          display: "flex",
          gap: "0",
          whiteSpace: "nowrap",
          animationDirection: inverted ? "reverse" : "normal",
          animationDuration: "30s",
        }}
      >
        {doubled.map((item, i) => (
          <span
            key={i}
            style={{
              fontFamily: "var(--font-display)",
              fontSize: "0.78rem",
              fontWeight: 700,
              letterSpacing: "0.15em",
              textTransform: "uppercase",
              color: inverted ? "var(--black)" : "rgba(245,242,236,0.5)",
              paddingRight: "3rem",
              display: "inline-flex",
              alignItems: "center",
              gap: "3rem",
            }}
          >
            {item}
            <span style={{
              width: "4px", height: "4px",
              borderRadius: "50%",
              background: inverted ? "var(--black)" : "var(--gold)",
              opacity: 0.6,
              display: "inline-block",
            }} />
          </span>
        ))}
      </div>
    </div>
  );
}
