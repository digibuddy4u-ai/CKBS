import { Link } from 'react-router-dom';
import { motion } from 'framer-motion';
import { ArrowRight, Check } from 'lucide-react';
import Container from '../ui/Container';
import ScrollReveal from '../animations/ScrollReveal';
import { cn } from '../../utils/helpers';

const EASE = [0.16, 1, 0.36, 1];

const HOME_PACKAGES = [
  {
    no: '01',
    name: 'Small Business & Startup Package',
    price: 'AED 449 / month',
    subtitle: 'Includes',
    featured: false,
    items: [
      'Up to 20 transactions per month',
      'Basic financial statements & bank reconciliation',
      'VAT compliance & Corporate Tax filing',
    ],
  },
  {
    no: '02',
    name: 'Growing Company Package',
    price: 'AED 999 / month',
    subtitle: 'Most Popular · Includes',
    featured: true,
    items: [
      '20 to 120 transactions per month',
      'Detailed monthly reports & cash flow forecasting',
      'VAT, Corporate Tax & expense optimization',
    ],
  },
  {
    no: '03',
    name: 'Remote Accountant Package',
    price: 'AED 2999* / month',
    subtitle: 'Includes',
    featured: false,
    items: [
      'Full-time accountant with CFO Services',
      'Advanced reporting & custom dashboards',
      'Priority same-time response & audit support',
    ],
  },
];

export default function Packages() {
  return (
    <section
      id="packages"
      className="border-t border-[#105991]/10 bg-white py-20 lg:py-24"
    >
      <Container>
        <ScrollReveal>
          <div className="flex flex-col items-start justify-between gap-6 sm:flex-row sm:items-end">
            <h2 className="max-w-lg text-3xl font-bold leading-[1.1] tracking-tight text-[#061535] sm:text-4xl lg:text-[42px]">
              Fixed monthly packages for your books.
            </h2>

            <Link
              to="/uae-packages"
              className="group inline-flex shrink-0 items-center gap-3 rounded-full bg-[#061535] px-6 py-3.5 text-sm font-semibold text-white shadow-[0_12px_28px_rgba(6,21,53,0.18)] transition-all duration-300 hover:-translate-y-0.5 hover:bg-[#105991]"
            >
              <span>Compare packages</span>
              <span className="flex h-6 w-6 items-center justify-center rounded-full bg-white text-[#061535] transition-transform duration-300 group-hover:translate-x-0.5">
                <ArrowRight className="h-3.5 w-3.5" />
              </span>
            </Link>
          </div>
        </ScrollReveal>

        <div className="mt-12 grid grid-cols-1 gap-6 md:grid-cols-3">
          {HOME_PACKAGES.map((pkg, idx) => (
            <motion.div
              key={pkg.no}
              initial={{ opacity: 0, y: 22 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, amount: 0.2 }}
              transition={{ duration: 0.48, delay: idx * 0.08, ease: EASE }}
              whileHover={{ y: -6 }}
            >
              <Link
                to="/uae-packages"
                className={cn(
                  'flex h-full flex-col justify-between rounded-2xl border p-7 transition-all duration-300',
                  pkg.featured
                    ? 'border-[#18BDEB]/50 bg-[#061535] text-white shadow-[0_24px_55px_rgba(6,21,53,0.24)]'
                    : 'border-[#105991]/12 bg-[#F4F8FC]/65 text-[#061535] shadow-[0_10px_28px_rgba(6,21,53,0.04)] hover:border-[#18BDEB] hover:bg-white hover:shadow-[0_18px_40px_rgba(16,89,145,0.12)]',
                )}
              >
                <div>
                  <div
                    className={cn(
                      'font-mono text-xs font-bold',
                      pkg.featured ? 'text-[#18BDEB]' : 'text-[#105991]',
                    )}
                  >
                    {pkg.no}
                  </div>

                  <h3 className="mt-2 text-lg font-bold leading-snug">{pkg.name}</h3>

                  <div
                    className={cn(
                      'mt-1.5 text-sm font-bold',
                      pkg.featured ? 'text-[#7DD3FC]' : 'text-[#105991]',
                    )}
                  >
                    {pkg.price}
                  </div>

                  <div
                    className={cn(
                      'my-4 border-t pt-4 text-[11px] font-semibold uppercase tracking-[0.1em]',
                      pkg.featured
                        ? 'border-white/12 text-white/60'
                        : 'border-[#105991]/10 text-[#061535]/50',
                    )}
                  >
                    {pkg.subtitle}
                  </div>

                  <ul className="space-y-2.5">
                    {pkg.items.map((item) => (
                      <li key={item} className="flex items-start gap-2.5 text-[13px]">
                        <Check
                          className={cn(
                            'mt-0.5 h-3.5 w-3.5 shrink-0',
                            pkg.featured ? 'text-[#18BDEB]' : 'text-[#105991]',
                          )}
                        />
                        <span
                          className={cn(
                            'leading-snug',
                            pkg.featured ? 'text-white/85' : 'text-[#061535]/75',
                          )}
                        >
                          {item}
                        </span>
                      </li>
                    ))}
                  </ul>
                </div>
              </Link>
            </motion.div>
          ))}
        </div>
      </Container>
    </section>
  );
}
