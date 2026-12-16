import { Link } from 'react-router-dom';
import { motion } from 'framer-motion';
import { ArrowRight, Building2, Globe2, ShieldCheck } from 'lucide-react';
import Container from '../ui/Container';
import ScrollReveal from '../animations/ScrollReveal';

const EASE = [0.16, 1, 0.36, 1];

const SETUP_HIGHLIGHTS = [
  {
    no: '01',
    title: 'Mainland Company Formation',
    summary:
      'DED licensing, corporate structuring, and end-to-end commercial registration across the UAE.',
    icon: Building2,
  },
  {
    no: '02',
    title: 'Free Zone Incorporation',
    summary:
      '100% foreign ownership, streamlined visa quotas, and jurisdiction selection tailored to your activity.',
    icon: Globe2,
  },
  {
    no: '03',
    title: 'Offshore & Tax Readiness',
    summary:
      'Asset protection structures, Corporate Tax registration, and VAT compliance from day one.',
    icon: ShieldCheck,
  },
];

export default function BusinessSetup() {
  return (
    <section
      id="business-setup"
      className="border-t border-[#105991]/10 bg-[#F4F8FC] py-20 lg:py-24"
    >
      <Container>
        <ScrollReveal>
          <div className="flex flex-col items-start justify-between gap-6 sm:flex-row sm:items-end">
            <div>
              <p className="text-[11px] font-bold uppercase tracking-[0.16em] text-[#105991]">
                Business Setup in Dubai
              </p>
              <h2 className="mt-2 max-w-xl text-3xl font-bold leading-[1.12] tracking-tight text-[#061535] sm:text-4xl">
                Start and structure your UAE company with confidence.
              </h2>
            </div>

            <Link
              to="/business-setup-in-uae"
              className="group inline-flex shrink-0 items-center gap-3 rounded-full bg-[#061535] px-6 py-3.5 text-sm font-semibold text-white shadow-[0_12px_28px_rgba(6,21,53,0.18)] transition-all duration-300 hover:-translate-y-0.5 hover:bg-[#105991]"
            >
              <span>Explore Business Setup</span>
              <span className="flex h-6 w-6 items-center justify-center rounded-full bg-white text-[#061535] transition-transform duration-300 group-hover:translate-x-0.5">
                <ArrowRight className="h-3.5 w-3.5" aria-hidden="true" />
              </span>
            </Link>
          </div>
        </ScrollReveal>

        <div className="mt-12 grid grid-cols-1 gap-6 md:grid-cols-3">
          {SETUP_HIGHLIGHTS.map((item, idx) => {
            const Icon = item.icon;
            return (
              <motion.div
                key={item.no}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, amount: 0.2 }}
                transition={{ duration: 0.45, delay: idx * 0.08, ease: EASE }}
                whileHover={{ y: -5 }}
              >
                <Link
                  to="/business-setup-in-uae"
                  className="group flex h-full flex-col justify-between rounded-2xl border border-[#105991]/12 bg-white p-7 shadow-[0_10px_28px_rgba(6,21,53,0.04)] transition-all duration-300 hover:border-[#18BDEB] hover:shadow-[0_18px_40px_rgba(16,89,145,0.12)]"
                >
                  <div>
                    <div className="flex items-center justify-between">
                      <span className="font-mono text-xs font-bold text-[#105991]">
                        {item.no}
                      </span>
                      <span className="flex h-9 w-9 items-center justify-center rounded-xl bg-[#EAF4FC] text-[#105991] transition-colors duration-300 group-hover:bg-[#105991] group-hover:text-white">
                        <Icon className="h-4.5 w-4.5" aria-hidden="true" />
                      </span>
                    </div>

                    <h3 className="mt-5 text-[18px] font-bold text-[#061535]">
                      {item.title}
                    </h3>
                    <p className="mt-2.5 text-[14px] leading-relaxed text-[#061535]/68">
                      {item.summary}
                    </p>
                  </div>

                  <div className="mt-6 inline-flex items-center gap-1.5 text-xs font-bold text-[#105991] transition-colors group-hover:text-[#061535]">
                    <span>View setup options</span>
                    <ArrowRight
                      className="h-3.5 w-3.5 transition-transform duration-300 group-hover:translate-x-1"
                      aria-hidden="true"
                    />
                  </div>
                </Link>
              </motion.div>
            );
          })}
        </div>
      </Container>
    </section>
  );
}
