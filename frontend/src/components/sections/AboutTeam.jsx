import { Link } from 'react-router-dom';
import { motion } from 'framer-motion';
import { ArrowRight, Check, MapPin } from 'lucide-react';
import Container from '../ui/Container';
import ScrollReveal from '../animations/ScrollReveal';

const EASE = [0.16, 1, 0.36, 1];

const CAPABILITIES = [
  'Professional Back Office Services',
  'Enhanced Cloud Accounting',
  'Advanced Tally & ZOHO Setups',
  'Secured Tally on Cloud',
];

export default function AboutTeam() {
  return (
    <section
      id="about"
      className="border-t border-[#105991]/10 bg-white py-20 lg:py-24"
    >
      <Container>
        <div className="grid grid-cols-1 gap-10 lg:grid-cols-12 lg:items-center lg:gap-12">
          {/* Left Minimal Story */}
          <div className="lg:col-span-6">
            <ScrollReveal>
              <p className="text-[11px] font-bold uppercase tracking-[0.16em] text-[#105991]">
                About Us
              </p>
              <h2 className="mt-2 text-3xl font-bold leading-[1.12] tracking-tight text-[#061535] sm:text-4xl">
                Chapa Kazi — A Swahili term meaning &lsquo;Quick Work&rsquo;
              </h2>
              <p className="mt-4 text-[15px] leading-relaxed text-[#061535]/72">
                Based out of Ahmedabad, India with headquarters in Dubai, UAE, Chapa Kazi
                Business Services is a multi-specialized digital support agency empowering
                businesses globally with reliable, remote, and cost-efficient operations.
              </p>

              <Link
                to="/about-us"
                className="group mt-7 inline-flex items-center gap-3 rounded-full bg-[#061535] px-6 py-3.5 text-sm font-semibold text-white shadow-[0_12px_28px_rgba(6,21,53,0.18)] transition-all duration-300 hover:-translate-y-0.5 hover:bg-[#105991]"
              >
                <span>About CKBS</span>
                <span className="flex h-6 w-6 items-center justify-center rounded-full bg-white text-[#061535] transition-transform duration-300 group-hover:translate-x-0.5">
                  <ArrowRight className="h-3.5 w-3.5" aria-hidden="true" />
                </span>
              </Link>
            </ScrollReveal>
          </div>

          {/* Right Minimal Offices + Capabilities Card */}
          <div className="lg:col-span-6">
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, amount: 0.2 }}
              transition={{ duration: 0.5, ease: EASE }}
              className="rounded-3xl border border-[#105991]/14 bg-[#F4F8FC] p-7 sm:p-8"
            >
              <div className="grid grid-cols-1 gap-3.5 sm:grid-cols-2">
                <Link
                  to="/about-us"
                  className="rounded-2xl border border-[#DCE6F2] bg-white p-4 transition-all duration-250 hover:border-[#18BDEB]"
                >
                  <div className="flex items-center gap-2 text-[11px] font-bold uppercase tracking-wider text-[#105991]">
                    <MapPin className="h-3.5 w-3.5" aria-hidden="true" />
                    Headquarters
                  </div>
                  <p className="mt-1.5 text-base font-bold text-[#061535]">Dubai, UAE</p>
                  <p className="mt-0.5 text-xs text-[#061535]/60">Al Quoz · Advisory &amp; Tax</p>
                </Link>

                <Link
                  to="/about-us"
                  className="rounded-2xl border border-[#DCE6F2] bg-white p-4 transition-all duration-250 hover:border-[#18BDEB]"
                >
                  <div className="flex items-center gap-2 text-[11px] font-bold uppercase tracking-wider text-[#105991]">
                    <MapPin className="h-3.5 w-3.5" aria-hidden="true" />
                    Delivery Centre
                  </div>
                  <p className="mt-1.5 text-base font-bold text-[#061535]">Ahmedabad, India</p>
                  <p className="mt-0.5 text-xs text-[#061535]/60">Shivalik Shilp · Operations</p>
                </Link>
              </div>

              <div className="mt-5 grid grid-cols-1 gap-2.5 sm:grid-cols-2">
                {CAPABILITIES.map((cap) => (
                  <div
                    key={cap}
                    className="flex items-center gap-2.5 rounded-xl border border-[#DCE6F2] bg-white px-3.5 py-2.5 text-[13px] font-medium text-[#061535]"
                  >
                    <span className="flex h-5 w-5 shrink-0 items-center justify-center rounded-full bg-[#EAF4FC] text-[#105991]">
                      <Check className="h-3 w-3 stroke-[2.5]" aria-hidden="true" />
                    </span>
                    <span>{cap}</span>
                  </div>
                ))}
              </div>
            </motion.div>
          </div>
        </div>
      </Container>
    </section>
  );
}
