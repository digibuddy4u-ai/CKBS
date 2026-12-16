import { Link } from 'react-router-dom';
import { Helmet } from 'react-helmet-async';
import { motion } from 'framer-motion';
import {
  ArrowRight,
  Check,
  ChevronRight,
  MessageCircle,
} from 'lucide-react';
import Header from '../components/layout/Header';
import Footer from '../components/layout/Footer';
import WhatsAppButton from '../components/layout/WhatsAppButton';
import DotMatrixCanvas from '../components/sections/DotMatrixCanvas';
import AboutEarthGlobe from '../components/sections/AboutEarthGlobe';
import ServiceConsultationBand from '../components/sections/ServiceConsultationBand';
import Container from '../components/ui/Container';
import TextReveal from '../components/animations/TextReveal';
import ScrollReveal from '../components/animations/ScrollReveal';
import { siteConfig } from '../config/siteConfig';

const EASE = [0.16, 1, 0.36, 1];

export default function AboutUs() {

  return (
    <div className="min-h-screen bg-white text-[#061535] selection:bg-[#18BDEB]/25 selection:text-[#061535]">
      <Helmet>
        <title>About Us | Chapa Kazi Business Services — Quick Work</title>
        <meta
          name="description"
          content="Chapa Kazi — a Swahili term meaning 'Quick Work'. Based in Ahmedabad with Dubai operations, CKBS delivers reliable back office, cloud accounting, Tally & Zoho setups."
        />
      </Helmet>

      <Header />

      {/* ── SECTION 1: HERO + ANIMATED DOTTED EARTH GLOBE (DUBAI & AHMEDABAD) ── */}
      <section className="relative overflow-hidden bg-[#061535] pt-28 pb-24 text-white lg:pt-32 lg:pb-28">
        <DotMatrixCanvas />
        <div
          aria-hidden="true"
          className="pointer-events-none absolute inset-0 bg-[radial-gradient(circle_at_72%_45%,rgba(24,189,235,0.16),transparent_58%)]"
        />

        <Container className="relative z-10">
          <div className="grid grid-cols-1 items-center gap-10 lg:grid-cols-12">
            {/* Left Copy */}
            <div className="lg:col-span-6">
              <motion.nav
                initial={{ opacity: 0, y: 12 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.5, ease: EASE }}
                aria-label="Breadcrumb"
                className="mb-5 flex items-center gap-2 text-xs font-medium text-white/60"
              >
                <Link to="/" className="transition-colors hover:text-[#18BDEB]">
                  Home
                </Link>
                <ChevronRight className="h-3.5 w-3.5 text-white/35" />
                <span className="text-white/95">About Us</span>
              </motion.nav>

              <TextReveal triggerOnScroll={false} delay={0.08}>
                <h1 className="text-4xl font-bold leading-[1.08] tracking-tight text-white sm:text-5xl lg:text-[48px]">
                  Chapa Kazi — A Swahili term meaning{' '}
                  <span className="text-[#18BDEB]">&lsquo;Quick Work&rsquo;</span>
                </h1>
              </TextReveal>

              <motion.p
                initial={{ opacity: 0, y: 16 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.6, delay: 0.16, ease: EASE }}
                className="mt-5 max-w-xl text-base leading-relaxed text-white/80 sm:text-[16.5px]"
              >
                Based out of Ahmedabad, India, Chapa Kazi Business Services is a
                multi-specialized digital support agency. We aim to empower businesses
                globally with our reliable, remote, and cost-efficient solutions to
                effectively reinforce your competitive edge and flourish in today&apos;s
                dynamic market.
              </motion.p>

              <motion.div
                initial={{ opacity: 0, y: 16 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.6, delay: 0.24, ease: EASE }}
                className="mt-8 flex flex-wrap items-center gap-4"
              >
                <Link
                  to="/#contact"
                  className="group inline-flex items-center gap-2.5 rounded-full bg-[#105991] px-6 py-3.5 text-sm font-semibold text-white shadow-[0_14px_34px_rgba(16,89,145,0.45)] transition-all duration-300 hover:-translate-y-0.5 hover:bg-[#18BDEB] hover:text-[#061535]"
                >
                  <span>Contact Us</span>
                  <span className="flex h-6 w-6 items-center justify-center rounded-full bg-white/15 transition-transform duration-300 group-hover:translate-x-0.5">
                    <ArrowRight className="h-3.5 w-3.5" />
                  </span>
                </Link>

                <a
                  href={siteConfig.contact.whatsappHref}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-2 rounded-full border border-white/22 bg-white/[0.05] px-6 py-3.5 text-sm font-semibold text-white transition-all duration-300 hover:border-[#18BDEB] hover:bg-[#18BDEB]/15"
                >
                  <MessageCircle className="h-4 w-4 text-[#18BDEB]" />
                  <span>WhatsApp an Advisor</span>
                </a>
              </motion.div>
            </div>

            {/* Right Column: Dotted Earth Globe (Dubai & Ahmedabad only) */}
            <div className="lg:col-span-6">
              <AboutEarthGlobe />
            </div>
          </div>
        </Container>

        {/* Smooth Rounded White Arch Transition */}
        <div
          aria-hidden="true"
          className="pointer-events-none absolute inset-x-0 -bottom-px h-8 rounded-t-[32px] bg-white"
        />
      </section>

      {/* ── SECTION 2: OUR STORY & CAPABILITIES ── */}
      <section className="bg-white pt-14 pb-16 lg:pt-16 lg:pb-20">
        <Container>
          <div className="grid grid-cols-1 items-center gap-12 lg:grid-cols-12">
            <ScrollReveal className="lg:col-span-5">
              <div className="rounded-3xl border border-[#105991]/15 bg-[#F4F8FC] p-7 sm:p-9">
                <span className="text-[11px] font-bold uppercase tracking-[0.16em] text-[#105991]">
                  Who We Are
                </span>
                <h2 className="mt-2.5 text-2xl font-bold leading-snug text-[#061535] sm:text-3xl">
                  Digital support built for global growth.
                </h2>
                <div className="mt-6 space-y-3">
                  {[
                    'Professional Back Office Services',
                    'Enhanced Cloud Accounting',
                    'Advanced Tally & ZOHO Setups',
                    'Secured Tally on Cloud',
                  ].map((item) => (
                    <div
                      key={item}
                      className="flex items-center gap-3 rounded-xl border border-[#105991]/10 bg-white px-4 py-3 text-sm font-semibold text-[#061535]"
                    >
                      <span className="flex h-5 w-5 shrink-0 items-center justify-center rounded-full bg-[#18BDEB]/15 text-[#105991]">
                        <Check className="h-3 w-3 stroke-[2.5]" />
                      </span>
                      <span>{item}</span>
                    </div>
                  ))}
                </div>
              </div>
            </ScrollReveal>

            <ScrollReveal className="space-y-5 text-[15.5px] leading-[1.75] text-[#061535]/78 lg:col-span-7" delay={0.08}>
              <p>
                By strategically shifting selected operations online, we believe any
                brand can benefit from this transition to dramatically transform their
                business, innovate their team, and ultimately succeed in the long term.
              </p>
              <p>
                We cater to clients from all over the world, from the UAE, Africa,
                India, and beyond. Through our cross-functional team of experts, we
                have excelled in providing Professional Back Office Services, Enhanced
                Cloud Accounting, Advanced Tally &amp; ZOHO Setups, Secured Tally on
                Cloud, and more to diverse industries.
              </p>
              <p>
                All businesses have challenges and we aspire to tackle them head-on and
                provide solutions that ensure that various business functions are
                exceptionally handled with our dedicated team.
              </p>
              <p className="font-semibold text-[#105991]">
                Contact us to see how we can support your business and elevate you to
                the next level.
              </p>
            </ScrollReveal>
          </div>
        </Container>
      </section>

      {/* ── SECTION 3: PRE-FOOTER CONSULTATION BAND & FOOTER ── */}
      <ServiceConsultationBand />
      <Footer />
      <WhatsAppButton />
    </div>
  );
}
