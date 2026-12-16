import { useEffect, useState } from 'react';
import { AnimatePresence, motion } from 'framer-motion';
import { useReducedMotion } from '../../hooks/useReducedMotion';
import { cn } from '../../utils/helpers';

const VAT_SUPPLIES = [
  {
    no: '#001',
    title: 'Office rent',
    note: 'A commercial lease: standard-rated',
    bucket: 'standard',
  },
  {
    no: '#002',
    title: 'Goods exported outside the GCC',
    note: 'Exported within 90 days, with evidence',
    bucket: 'zero',
  },
  {
    no: '#003',
    title: 'Residential lease over 6 months',
    note: 'A residential building, after its first supply',
    bucket: 'exempt',
  },
  {
    no: '#004',
    title: 'Hotel apartment stay',
    note: 'Hotel and serviced apartments are not residential',
    bucket: 'standard',
  },
  {
    no: '#005',
    title: 'School fees, recognised curriculum',
    note: 'Education by a recognised institution',
    bucket: 'zero',
  },
  {
    no: '#006',
    title: 'Bare land',
    note: 'Land with no buildings or civil works',
    bucket: 'exempt',
  },
  {
    no: '#007',
    title: 'Consulting for a UAE client',
    note: 'A taxable supply in the UAE: 5%',
    bucket: 'standard',
  },
  {
    no: '#008',
    title: 'Gold bar, 99% purity',
    note: 'Investment precious metal',
    bucket: 'zero',
  },
  {
    no: '#009',
    title: 'Metro and taxi fares',
    note: 'Local passenger transport',
    bucket: 'exempt',
  },
  {
    no: '#010',
    title: 'International flight',
    note: 'International transport of passengers',
    bucket: 'zero',
  },
];

const BUCKETS = [
  { id: 'standard', rate: '5%', label: 'Standard-rated', exitX: -80 },
  { id: 'zero', rate: '0%', label: 'Zero-rated', exitX: 0 },
  { id: 'exempt', rate: 'No VAT', label: 'Exempt', exitX: 80 },
];

/**
 * Smoothly animated Interactive VAT Supply Classifier hero widget (#001-#010)
 * for /services/vat-consultancy.
 */
export default function VatConsultancyHeroWidget() {
  const reducedMotion = useReducedMotion();
  // Start with #001 Office rent already arrived in the 5% Standard-rated box
  const [stepIdx, setStepIdx] = useState(reducedMotion ? VAT_SUPPLIES.length - 1 : 1);
  const [sortedItems, setSortedItems] = useState(
    reducedMotion ? VAT_SUPPLIES.slice(0, 9) : [VAT_SUPPLIES[0]]
  );

  useEffect(() => {
    if (reducedMotion) return undefined;

    const timer = setInterval(() => {
      setStepIdx((prev) => {
        const current = VAT_SUPPLIES[prev];
        if (prev < VAT_SUPPLIES.length - 1) {
          setSortedItems((list) =>
            list.some((item) => item.no === current.no) ? list : [...list, current]
          );
          return prev + 1;
        }
        setSortedItems([VAT_SUPPLIES[0]]);
        return 1;
      });
    }, 2400);

    return () => clearInterval(timer);
  }, [reducedMotion]);

  const currentTicket = VAT_SUPPLIES[stepIdx];
  const targetBucketMeta =
    BUCKETS.find((b) => b.id === currentTicket.bucket) || BUCKETS[0];

  const handleManualSort = (bucketId) => {
    if (bucketId !== currentTicket.bucket) return;
    setSortedItems((list) =>
      list.some((item) => item.no === currentTicket.no) ? list : [...list, currentTicket]
    );
    setStepIdx((prev) => (prev + 1) % VAT_SUPPLIES.length);
  };

  return (
    <div className="relative z-10 space-y-3">
      {/* Top Serrated Receipt Ticket Card with Smooth Glide Exit Toward Target Bucket */}
      <div className="mx-auto min-h-[104px] max-w-[270px] flex items-center justify-center">
        <AnimatePresence mode="wait">
          <motion.div
            key={currentTicket.no}
            initial={
              reducedMotion
                ? false
                : { opacity: 0, y: -14, scale: 0.96, rotate: -1 }
            }
            animate={{ opacity: 1, y: 0, scale: 1, rotate: 0 }}
            exit={
              reducedMotion
                ? { opacity: 0 }
                : {
                    opacity: 0,
                    y: 26,
                    x: targetBucketMeta.exitX,
                    scale: 0.88,
                    rotate: targetBucketMeta.exitX === 0 ? 0 : targetBucketMeta.exitX > 0 ? 3 : -3,
                  }
            }
            transition={{ duration: 0.34, ease: [0.22, 1, 0.36, 1] }}
            className="relative w-full rounded-t-xl bg-white px-5 pt-4 pb-5 text-center text-[#061535] shadow-[0_18px_40px_rgba(0,0,0,0.4)]"
          >
            <div className="text-[10px] font-bold tracking-widest text-[#061535]/40">
              {currentTicket.no}
            </div>
            <div className="mt-1 text-[14px] font-extrabold leading-snug text-[#061535]">
              {currentTicket.title}
            </div>
            <div className="mt-1 text-[10px] font-medium text-[#061535]/50">
              Which VAT applies?
            </div>

            {/* Serrated bottom edge */}
            <div
              aria-hidden="true"
              className="absolute right-0 -bottom-2 left-0 h-2"
              style={{
                backgroundImage:
                  'radial-gradient(circle at 6px 0, transparent 4px, #ffffff 4.5px)',
                backgroundSize: '12px 8px',
              }}
            />
          </motion.div>
        </AnimatePresence>
      </div>

      {/* 3 Rate Selector Buttons */}
      <div className="grid grid-cols-3 gap-2.5 pt-1">
        {BUCKETS.map((b) => {
          const isTarget = currentTicket.bucket === b.id;
          return (
            <button
              key={b.id}
              type="button"
              onClick={() => handleManualSort(b.id)}
              className={cn(
                'rounded-xl border px-3 py-2.5 text-center transition-all duration-350 cursor-pointer backdrop-blur-md',
                isTarget
                  ? 'border-[#18BDEB] bg-[#0B2859]/95 shadow-[0_0_24px_rgba(24,189,235,0.35)] -translate-y-0.5'
                  : 'border-white/15 bg-[#061838]/85 hover:border-white/30'
              )}
            >
              <div className="text-sm font-extrabold text-white">{b.rate}</div>
              <div className="text-[9.5px] font-medium text-white/60">{b.label}</div>
            </button>
          );
        })}
      </div>

      {/* 3 Live Classified Supply Columns */}
      <div className="grid grid-cols-3 gap-2.5">
        {BUCKETS.map((b) => {
          const items = sortedItems.filter((item) => item.bucket === b.id);
          const isTarget = currentTicket.bucket === b.id;

          return (
            <div
              key={b.id}
              className={cn(
                'min-h-[168px] rounded-xl border p-2.5 transition-all duration-350 backdrop-blur-md',
                isTarget
                  ? 'border-[#18BDEB]/75 bg-[#061838]/92 shadow-[0_12px_28px_-14px_rgba(24,189,235,0.45)]'
                  : 'border-white/12 bg-[#061838]/80'
              )}
            >
              <div className="flex items-center justify-between gap-1 border-b border-white/10 pb-1.5">
                <span className="truncate text-[9.5px] font-bold text-[#6BE2FF]">
                  {b.rate}{' '}
                  <span className="font-medium text-white/60">{b.label}</span>
                </span>
                <span className="flex h-4 w-4 shrink-0 items-center justify-center rounded-full bg-white/10 text-[8.5px] font-bold text-white tabular-nums">
                  {items.length}
                </span>
              </div>

              <div className="mt-2 space-y-1.5">
                {items.map((item, idx) => {
                  const isNewestInBucket = idx === items.length - 1;
                  return (
                    <motion.div
                      key={item.no}
                      layout
                      initial={reducedMotion ? false : { opacity: 0, y: -6, scale: 0.96 }}
                      animate={{ opacity: 1, y: 0, scale: 1 }}
                      transition={{ type: 'spring', stiffness: 280, damping: 24 }}
                      className={cn(
                        'rounded-lg border px-2 py-1.5 transition-colors duration-300',
                        isNewestInBucket
                          ? 'border-[#18BDEB]/45 bg-[#0B2859]/80'
                          : 'border-white/10 bg-white/[0.03]'
                      )}
                    >
                      <div className="text-[9.5px] font-bold text-white leading-tight">
                        {item.title}
                      </div>
                      {isNewestInBucket && (
                        <div className="mt-0.5 text-[8.5px] leading-snug text-[#6BE2FF]/85">
                          {item.note}
                        </div>
                      )}
                    </motion.div>
                  );
                })}
              </div>
            </div>
          );
        })}
      </div>
    </div>
  );
}
