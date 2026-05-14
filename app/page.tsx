'use client';

import { useEffect } from 'react';
import { gsap } from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import { useLenis } from '@/lib/useLenis';

import FlowArt, { FlowSection } from '@/components/ui/story-scroll';
import Cursor from '@/components/Cursor';
import Nav from '@/components/Nav';

import HeroContent from '@/components/sections/HeroContent';
import AboutContent from '@/components/sections/AboutContent';
import ServicesContent from '@/components/sections/ServicesContent';
import WorkContent from '@/components/sections/WorkContent';
import ProcessContent from '@/components/sections/ProcessContent';
import ClientsContent from '@/components/sections/ClientsContent';
import ContactContent from '@/components/sections/ContactContent';

gsap.registerPlugin(ScrollTrigger);

export default function Home() {
  useLenis();

  useEffect(() => {
    ScrollTrigger.refresh();
  }, []);

  return (
    <>
      <Cursor />
      <Nav />

      <FlowArt aria-label="Krisha.AI — Intelligence Driven Marketing">

        {/* HERO — WHITE */}
        <FlowSection
          aria-label="Hero"
          style={{
            backgroundColor: '#ffffff',
            color: '#111111',
          }}
        >
          <HeroContent />
        </FlowSection>

        {/* ABOUT — BLACK */}
        <FlowSection
          aria-label="About"
          style={{
            backgroundColor: '#050505',
            color: '#f5f5f5',
          }}
        >
          <AboutContent />
        </FlowSection>

        {/* SERVICES — BLACK */}
        <FlowSection
          aria-label="Services"
          style={{
            backgroundColor: '#0d0d0d',
            color: '#f5f5f5',
          }}
        >
          <ServicesContent />
        </FlowSection>

        {/* WORK — BLACK */}
        <FlowSection
          aria-label="Packages"
          style={{
            backgroundColor: '#111111',
            color: '#f5f5f5',
          }}
        >
          <WorkContent />
        </FlowSection>

        {/* PROCESS — BLACK */}
        <FlowSection
          aria-label="Process"
          style={{
            backgroundColor: '#050505',
            color: '#f5f5f5',
          }}
        >
          <ProcessContent />
        </FlowSection>

        {/* CLIENTS — BLACK */}
        <FlowSection
          aria-label="Clients"
          style={{
            backgroundColor: '#0a0a0a',
            color: '#f5f5f5',
          }}
        >
          <ClientsContent />
        </FlowSection>

        {/* CONTACT — BLACK */}
        <FlowSection
          aria-label="Contact"
          style={{
            backgroundColor: '#000000',
            color: '#f5f5f5',
          }}
        >
          <ContactContent />
        </FlowSection>

      </FlowArt>
    </>
  );
}