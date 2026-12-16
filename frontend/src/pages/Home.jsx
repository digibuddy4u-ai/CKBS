import { useCallback, useRef, useState } from 'react';
import { Helmet } from 'react-helmet-async';
import PageTransition from '../components/animations/PageTransition';
import ReceiptPreloader from '../components/animations/ReceiptPreloader';
import Footer from '../components/layout/Footer';
import Header from '../components/layout/Header';
import WhatsAppButton from '../components/layout/WhatsAppButton';
import AboutTeam from '../components/sections/AboutTeam';
import Achievements from '../components/sections/Achievements';
import BusinessSetup from '../components/sections/BusinessSetup';
import FAQ from '../components/sections/FAQ';
import Hero from '../components/sections/Hero';
import Packages from '../components/sections/Packages';
import Services from '../components/sections/Services';
import TrustedBy from '../components/sections/TrustedBy';
import { siteConfig } from '../config/siteConfig';

/**
 * CKBS Homepage assembling the Receipt Printer Preloader, Panels 01–03,
 * and placeholders for the approved navigation pages.
 */
export default function Home() {
  const headerRef = useRef(null);
  const [introReady, setIntroReady] = useState(false);

  const handleHeroStart = useCallback(() => {
    setIntroReady(true);
  }, []);

  return (
    <PageTransition>
      <Helmet>
        <html lang="en" />
        <title>{siteConfig.title}</title>
        <meta name="description" content={siteConfig.description} />
        <link rel="canonical" href={`${siteConfig.url}/`} />
        <meta property="og:title" content={siteConfig.title} />
        <meta property="og:description" content={siteConfig.description} />
        <meta property="og:url" content={`${siteConfig.url}/`} />
      </Helmet>

      {/* Receipt Printer Load / Refresh Transition */}
      <ReceiptPreloader onHeroStart={handleHeroStart} />

      {/* Accessible Skip Link */}
      <a
        href="#main-content"
        className="visually-hidden fixed top-3 left-3 z-50 rounded-full bg-[#18BDEB] px-4 py-2 text-xs font-bold text-[#061535] shadow-lg"
      >
        Skip to main content
      </a>

      {/* Panel 01: Header & Navigation */}
      <Header headerRef={headerRef} />

      <main id="main-content" tabIndex={-1}>
        {/* Panel 02: Hero Section + Orbital Ecosystem + Digital Particle Wave */}
        <Hero headerRef={headerRef} introReady={introReady} />

        {/* Panel 03: Company Achievements */}
        <Achievements />

        {/* Our Clients: Scrollable Logo Marquee */}
        <TrustedBy />

        {/* Phase 2 Page Sections (Our Services, Tax & Compliance Clock, Packages, Business Setup in Dubai, About Us, Contact Us) */}
        <Services />
        <Packages />
        <BusinessSetup />
        <AboutTeam />
        <FAQ />
      </main>

      {/* Footer */}
      <Footer />

      {/* Persistent Desktop/Tablet Quick Contact */}
      <WhatsAppButton />
    </PageTransition>
  );
}
