import { clientLogosRowOne, clientLogosRowTwo } from '../../data/clients';
import LogoMarquee from '../animations/LogoMarquee';
import ScrollReveal from '../animations/ScrollReveal';
import Container from '../ui/Container';

/**
 * Panel 04 — Trusted By / Our Clients dual-row scrollable logo marquee,
 * displaying exclusively the 11 verified CKBS client logos.
 */
export default function TrustedBy() {
  return (
    <section
      id="clients"
      aria-label="Our Clients"
      className="bg-white pb-12 sm:pb-16 text-[#061535]"
    >
      <Container>
        <div className="border-t border-[#061535]/10 pt-9 sm:pt-11">
          <ScrollReveal y={16}>
            <h2 className="text-xl sm:text-2xl font-bold tracking-tight text-[#061535]">
              Businesses we have{' '}
              <span className="ckbs-grad-text-dark">supported to grow.</span>
            </h2>
          </ScrollReveal>

          <div className="mt-6 sm:mt-8 space-y-2 sm:space-y-3">
            <LogoMarquee items={clientLogosRowOne} />
            <LogoMarquee items={clientLogosRowTwo} reverse />
          </div>
        </div>
      </Container>
    </section>
  );
}
