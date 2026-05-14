import type { Metadata } from "next";
import "./globals.css";

export const metadata: Metadata = {
  title: "Krisha.AI — Intelligence Driven Marketing",
  description: "AI-Powered Strategies. Data-Driven Growth. Measurable Results.",
};

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html lang="en">
      <head>
        <link rel="preconnect" href="https://fonts.googleapis.com" />
        <link rel="preconnect" href="https://fonts.gstatic.com" crossOrigin="anonymous" />
        <link href="https://fonts.googleapis.com/css2?family=Syne:wght@400;500;600;700;800&family=Space+Grotesk:wght@300;400;500;600&family=Outfit:wght@200;300;400;500;600&family=Fira+Code:wght@300;400&display=swap" rel="stylesheet" />
      </head>
      <body>{children}</body>
    </html>
  );
}
