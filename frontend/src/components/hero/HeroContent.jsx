import { companyData } from '../../data/company';
import Button from '../ui/Button';

/**
 * Left-column editorial headline, supporting value proposition, and dual CTAs
 * styled for the Deep Navy, Royal Blue & Cyan theme.
 */
export default function HeroContent() {
  const { hero } = companyData;
  const line1Parts = hero.headlineLine1
    .split(/(?<=\.)\s+/)
    .filter(Boolean);

  return (
    <div className="relative z-10 flex flex-col items-start text-left">
      {/* Subtle eyebrow tag */}
      <div className="mb-4 overflow-hidden">
        <p
          data-hero-eyebrow
          className="inline-flex items-center gap-2 rounded-full border border-[#18BDEB]/30 bg-[#105991]/20 px-3.5 py-1.5 text-[11px] sm:text-xs font-semibold tracking-[0.14em] text-[#6be2ff] uppercase backdrop-blur-sm will-change-transform"
        >
          <span className="h-1.5 w-1.5 rounded-full bg-[#18BDEB]" aria-hidden="true" />
          Chapa Kazi Business Services
        </p>
      </div>

      {/* Main H1 Headline — each line wrapped in an overflow mask for clean bottom-to-up reveal */}
      <h1 className="w-full text-[clamp(2.15rem,4.3vw,4.35rem)] font-bold leading-[1.04] tracking-[-0.035em] text-white">
        {line1Parts.map((part) => (
          <span key={part} className="block overflow-hidden pb-[0.06em]">
            <span data-hero-line className="block will-change-transform">
              {part}
            </span>
          </span>
        ))}
        <span className="block overflow-hidden pb-[0.06em]">
          <span data-hero-line className="ckbs-grad-text block will-change-transform">
            {hero.headlineLine2}
          </span>
        </span>
      </h1>

      {/* Supporting Description */}
      <div className="mt-5 sm:mt-6 overflow-hidden">
        <p
          data-hero-desc
          className="max-w-[34rem] text-[15.5px] sm:text-[17.5px] lg:text-[18px] font-normal leading-[1.65] text-white/76 will-change-transform"
        >
          {hero.description}
        </p>
      </div>

      {/* CTA Button Group */}
      <div
        data-hero-cta
        className="mt-7 sm:mt-9 flex w-full flex-col sm:flex-row sm:w-auto items-stretch sm:items-center gap-3.5 sm:gap-4"
      >
        <Button
          href={hero.primaryCta.href}
          variant="primary"
          size="lg"
          className="w-full sm:w-auto"
        >
          {hero.primaryCta.label}
        </Button>

        <Button
          href={hero.secondaryCta.href}
          variant="ghost"
          size="lg"
          className="w-full sm:w-auto"
        >
          {hero.secondaryCta.label}
        </Button>
      </div>
    </div>
  );
}
