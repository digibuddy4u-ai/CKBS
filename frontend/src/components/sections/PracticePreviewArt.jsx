import { ShieldCheck, UserCheck } from 'lucide-react';
import EInvoicingNetworkDiagram from './EInvoicingNetworkDiagram';

function AnimatedCheck({ delay = 220 }) {
  return (
    <svg
      viewBox="0 0 14 14"
      className="h-[1.25em] w-[1.25em] shrink-0 text-[#105991]"
      fill="none"
      aria-hidden="true"
    >
      <path
        d="M2.6 7.4L5.6 10.2L11.4 3.8"
        stroke="currentColor"
        strokeWidth="1.9"
        strokeLinecap="round"
        strokeLinejoin="round"
        pathLength="1"
        className="ckbs-anim-draw"
        style={{ '--d': `${delay}ms` }}
      />
    </svg>
  );
}

function AccountingPreview({ data }) {
  return (
    <div className="ckbs-doc-art">
      <div
        className="ckbs-doc-paper ckbs-anim-settle w-[31.5em] px-[1.6em] pt-[1.35em] pb-[3.15em]"
        style={{ '--rot': '-1.3deg', '--d': '30ms' }}
      >
        <div className="flex items-start justify-between gap-[1em]">
          <div>
            <div className="text-[1.16em] font-bold tracking-[-0.015em] text-[#061535]">
              {data.title}
            </div>
            <div className="mt-[0.12em] text-[0.92em] font-medium text-[#061535]/55">
              {data.account}
            </div>
          </div>
          <span className="rounded-[0.45em] bg-[#061535] px-[0.65em] py-[0.22em] text-[0.88em] font-bold tracking-[0.06em] text-white">
            {data.currency}
          </span>
        </div>

        <div className="mt-[0.8em] grid grid-cols-[4.2em_minmax(0,1fr)_5.6em_5.6em_1.6em] items-center gap-[0.45em] border-b border-[#061535]/10 pb-[0.4em] text-[0.8em] font-semibold tracking-[0.06em] text-[#061535]/45 uppercase">
          <span>Date</span>
          <span>Entry</span>
          <span className="text-right">Debit</span>
          <span className="text-right">Credit</span>
          <span />
        </div>

        <div className="divide-y divide-[#061535]/7">
          {data.rows.map((row, idx) => (
            <div
              key={row.label}
              className="ckbs-anim-rise grid grid-cols-[4.2em_minmax(0,1fr)_5.6em_5.6em_1.6em] items-center gap-[0.45em] py-[0.38em] text-[0.9em]"
              style={{ '--d': `${100 + idx * 65}ms` }}
            >
              <span className="font-medium text-[#061535]/55">{row.date}</span>
              <span className="truncate font-medium text-[#061535]">{row.label}</span>
              <span className="text-right font-semibold text-[#061535] tabular-nums">
                {row.type === 'dr' ? row.amount : '—'}
              </span>
              <span className="text-right font-semibold text-[#061535]/75 tabular-nums">
                {row.type === 'cr' ? row.amount : '—'}
              </span>
              <span className="flex justify-end">
                <AnimatedCheck delay={240 + idx * 70} />
              </span>
            </div>
          ))}
        </div>

        <div
          className="ckbs-anim-rise mt-[0.45em] grid grid-cols-[4.2em_minmax(0,1fr)_5.6em_5.6em_1.6em] items-center gap-[0.45em] border-t border-[#061535]/15 pt-[0.45em] text-[0.94em] font-bold text-[#061535]"
          style={{ '--d': '460ms' }}
        >
          <span className="col-span-2 text-[#105991]">Monthly totals</span>
          <span className="text-right tabular-nums">{data.totalDr}</span>
          <span className="text-right tabular-nums">{data.totalCr}</span>
          <span />
        </div>

        <div
          className="ckbs-anim-stamp absolute right-[1.45em] bottom-[0.65em] rounded-[0.55em] border-[1.6px] border-[#105991] bg-[#f4f8fc]/96 px-[0.85em] py-[0.32em] shadow-sm"
          style={{ '--rot': '-4deg', '--d': '560ms' }}
        >
          <div className="text-[0.84em] leading-none font-extrabold tracking-[0.09em] text-[#105991]">
            {data.stampTitle}
          </div>
          <div className="mt-[0.16em] text-[0.74em] leading-none font-medium text-[#061535]/70">
            {data.stampSub}
          </div>
        </div>
      </div>
    </div>
  );
}

function AuditPreview({ data }) {
  return (
    <div className="ckbs-doc-art">
      <div className="relative flex items-center justify-center">
        {/* Back statement sheet */}
        <div
          className="ckbs-doc-paper ckbs-anim-settle -ml-[1.4em] w-[15.2em] p-[1.25em_1.3em]"
          style={{ '--rot': '2.6deg', '--d': '130ms', zIndex: 1 }}
        >
          <div className="text-[1.02em] leading-[1.25] font-bold text-[#061535]">
            {data.statementTitle}
          </div>
          <div className="mt-[0.2em] text-[0.84em] font-medium text-[#061535]/50">
            {data.statementDate}
          </div>

          <div className="mt-[1em] space-y-[0.7em] border-t border-[#061535]/10 pt-[0.8em]">
            {data.figures.map((item, idx) => (
              <div
                key={item.label}
                className="ckbs-anim-rise flex items-center justify-between gap-[0.5em] text-[0.88em]"
                style={{ '--d': `${220 + idx * 80}ms` }}
              >
                <span className="truncate text-[#061535]/65">{item.label}</span>
                <span className="font-bold text-[#061535] tabular-nums">{item.value}</span>
              </div>
            ))}
          </div>

          <div className="mt-[1.15em] flex items-center justify-end gap-[0.4em] rounded-[0.45em] bg-[#f4f8fc] px-[0.65em] py-[0.45em]">
            <span className="h-[0.55em] w-[0.55em] rounded-full bg-[#18bdeb]" />
            <span className="text-[0.78em] font-semibold text-[#105991]">
              IFRS schedule
            </span>
          </div>
        </div>

        {/* Front report sheet (placed before back sheet visually via order / absolute overlap) */}
        <div
          className="ckbs-doc-paper ckbs-anim-settle order-first w-[17.6em] p-[1.3em_1.45em]"
          style={{ '--rot': '-2.2deg', '--d': '40ms', zIndex: 2 }}
        >
          <div className="mb-[0.65em] h-[0.28em] w-[4.8em] rounded-full bg-gradient-to-r from-[#105991] to-[#18bdeb]" />
          <div className="text-[0.76em] font-extrabold tracking-[0.08em] text-[#105991] uppercase">
            {data.eyebrow}
          </div>
          <div className="mt-[0.35em] text-[1.14em] leading-[1.24] font-bold text-[#061535]">
            {data.heading}
          </div>

          <div
            className="ckbs-anim-rise mt-[0.75em] inline-flex items-center gap-[0.45em] rounded-[0.45em] border border-[#18bdeb]/35 bg-[#18bdeb]/10 px-[0.7em] py-[0.28em] text-[0.86em] font-semibold text-[#105991]"
            style={{ '--d': '200ms' }}
          >
            <AnimatedCheck delay={260} />
            <span>{data.status}</span>
          </div>

          {/* Animated signature stroke */}
          <div className="mt-[1.25em] mr-[3.2em] border-b border-[#061535]/15 pb-[0.35em]">
            <svg viewBox="0 0 110 28" className="h-[2.1em] w-[8.4em] text-[#061535]" fill="none" aria-hidden="true">
              <path
                d="M4 21C10 8 16 5 17 17C18 24 25 11 29 14C32 16 33 21 38 15C44 8 49 19 56 15C63 11 71 17 82 14C90 12 97 15 104 12"
                stroke="currentColor"
                strokeWidth="1.7"
                strokeLinecap="round"
                strokeLinejoin="round"
                pathLength="1"
                className="ckbs-anim-draw"
                style={{ '--d': '360ms' }}
              />
            </svg>
          </div>
          <div className="mt-[0.35em] pr-[3.6em] text-[0.76em] font-medium text-[#061535]/55">
            {data.signatory}
          </div>

          {/* Circular Audit Seal */}
          <div
            className="ckbs-anim-stamp absolute -right-[1.9em] -bottom-[0.95em] h-[5.3em] w-[5.3em] rounded-full bg-white/95 shadow-md"
            style={{ '--rot': '-8deg', '--d': '500ms', zIndex: 4 }}
          >
            <svg viewBox="0 0 80 80" className="h-full w-full text-[#105991]" aria-hidden="true">
              <circle
                cx="40"
                cy="40"
                r="36"
                fill="rgba(24, 189, 235, 0.08)"
                stroke="currentColor"
                strokeWidth="2.2"
              />
              <circle
                cx="40"
                cy="40"
                r="28"
                fill="none"
                stroke="currentColor"
                strokeWidth="1"
                strokeDasharray="2.5 2.5"
              />
              <path
                d="M29 41L36.5 48.5L52 32.5"
                fill="none"
                stroke="#105991"
                strokeWidth="2.8"
                strokeLinecap="round"
                strokeLinejoin="round"
                pathLength="1"
                className="ckbs-anim-draw"
                style={{ '--d': '620ms' }}
              />
              <text
                x="40"
                y="17"
                textAnchor="middle"
                fill="#105991"
                fontSize="6.3"
                fontWeight="800"
                letterSpacing="1.2"
              >
                CKBS AUDIT
              </text>
              <text
                x="40"
                y="67"
                textAnchor="middle"
                fill="#105991"
                fontSize="6"
                fontWeight="700"
                letterSpacing="1.1"
              >
                VERIFIED
              </text>
            </svg>
          </div>
        </div>
      </div>
    </div>
  );
}

function TaxPreview({ data }) {
  return (
    <div className="ckbs-doc-art">
      <div
        className="ckbs-doc-paper ckbs-anim-settle w-[30.5em] p-[1.45em_1.65em]"
        style={{ '--rot': '-1.1deg', '--d': '30ms' }}
      >
        <div className="flex items-start justify-between gap-[1em]">
          <div>
            <div className="text-[1.18em] font-bold tracking-[-0.015em] text-[#061535]">
              {data.title}
            </div>
            <div className="mt-[0.15em] text-[0.94em] font-medium text-[#061535]/55">
              {data.subtitle}
            </div>
          </div>
          <span className="rounded-[0.45em] bg-[#061535] px-[0.65em] py-[0.22em] text-[0.88em] font-bold tracking-[0.06em] text-white">
            {data.currency}
          </span>
        </div>

        {/* 0% vs 9% band bar */}
        <div className="mt-[1.15em] flex h-[2.1em] gap-[0.35em]">
          <div
            className="ckbs-anim-grow-x flex w-[37.5%] items-center justify-center rounded-[0.45em] border border-[#061535]/12 bg-[#f4f8fc] text-[0.92em] font-bold text-[#061535]/75"
            style={{ '--d': '120ms' }}
          >
            {data.zeroBandLabel}
          </div>
          <div
            className="ckbs-anim-grow-x ckbs-tax-band-dotted flex flex-1 items-center justify-center rounded-[0.45em] text-[0.92em] font-bold text-[#105991]"
            style={{ '--d': '220ms' }}
          >
            {data.nineBandLabel}
          </div>
        </div>

        <div className="mt-[0.4em] flex justify-between text-[0.82em] font-medium text-[#061535]/45 tabular-nums">
          <span>{data.axis[0]}</span>
          <span>{data.axis[1]}</span>
          <span>{data.axis[2]}</span>
        </div>

        <div className="mt-[0.85em] divide-y divide-[#061535]/10 border-t border-[#061535]/10">
          {data.rows.map((row, idx) => (
            <div
              key={row.label}
              className="ckbs-anim-rise flex items-center justify-between py-[0.52em] text-[0.95em]"
              style={{ '--d': `${260 + idx * 80}ms` }}
            >
              <span className="text-[#061535]/72">{row.label}</span>
              <span className="font-semibold text-[#061535] tabular-nums">{row.value}</span>
            </div>
          ))}
          <div
            className="ckbs-anim-rise flex items-center justify-between py-[0.6em] text-[1em] font-bold text-[#061535]"
            style={{ '--d': '440ms' }}
          >
            <span>{data.totalLabel}</span>
            <span className="text-[#105991] tabular-nums">{data.totalValue}</span>
          </div>
        </div>

        <div
          className="ckbs-anim-rise mt-[0.5em] inline-flex items-center gap-[0.55em] rounded-full bg-[#061535] px-[0.95em] py-[0.4em] text-[0.86em] font-semibold text-white"
          style={{ '--d': '540ms' }}
        >
          <span className="h-[0.55em] w-[0.55em] rounded-full bg-[#18bdeb]" />
          <span>{data.footerNote}</span>
        </div>
      </div>
    </div>
  );
}

function CompliancePreview({ data }) {
  return (
    <div className="ckbs-doc-art">
      <div
        className="ckbs-doc-paper ckbs-anim-settle w-[31.5em] p-[1.45em_1.65em]"
        style={{ '--rot': '-0.9deg', '--d': '30ms' }}
      >
        <div className="flex items-center justify-between gap-[1em]">
          <div className="flex items-center gap-[0.8em]">
            <span className="flex h-[2.8em] w-[2.8em] items-center justify-center rounded-[0.7em] border border-[#18bdeb]/40 bg-[#18bdeb]/12 text-[#105991]">
              <ShieldCheck className="h-[1.5em] w-[1.5em]" aria-hidden="true" />
            </span>
            <div>
              <div className="text-[1.18em] font-bold tracking-[-0.015em] text-[#061535]">
                {data.title}
              </div>
              <div className="mt-[0.12em] text-[0.9em] font-medium text-[#061535]/55">
                {data.subtitle}
              </div>
            </div>
          </div>

          <span className="rounded-[0.45em] bg-[#061535] px-[0.65em] py-[0.22em] text-[0.88em] font-bold tracking-[0.07em] text-white">
            {data.tag}
          </span>
        </div>

        <div className="mt-[1.1em] grid grid-cols-[minmax(0,1.25fr)_minmax(0,1.35fr)_5.6em] items-center gap-[0.75em] border-b border-[#061535]/10 pb-[0.45em] text-[0.82em] font-semibold tracking-[0.06em] text-[#061535]/45 uppercase">
          <span>Owner</span>
          <span>Share</span>
          <span className="text-right">Status</span>
        </div>

        <div className="divide-y divide-[#061535]/8">
          {data.owners.map((owner, idx) => (
            <div
              key={owner.name}
              className="ckbs-anim-rise grid grid-cols-[minmax(0,1.25fr)_minmax(0,1.35fr)_5.6em] items-center gap-[0.75em] py-[0.62em] text-[0.94em]"
              style={{ '--d': `${120 + idx * 90}ms` }}
            >
              <div className="flex items-center gap-[0.55em]">
                <span className="flex h-[1.8em] w-[1.8em] shrink-0 items-center justify-center rounded-[0.45em] bg-[#f4f8fc] text-[#105991]">
                  <UserCheck className="h-[1.05em] w-[1.05em]" aria-hidden="true" />
                </span>
                <span className="truncate font-semibold text-[#061535]">{owner.name}</span>
              </div>

              <div className="flex items-center gap-[0.6em]">
                <div className="h-[0.62em] flex-1 overflow-hidden rounded-full bg-[#e5eef8]">
                  <div
                    className="ckbs-anim-grow-x h-full rounded-full bg-gradient-to-r from-[#105991] to-[#18bdeb]"
                    style={{ width: `${owner.share}%`, '--d': `${220 + idx * 90}ms` }}
                  />
                </div>
                <span className="w-[2.6em] text-right text-[0.9em] font-semibold text-[#061535]/75 tabular-nums">
                  {owner.share}%
                </span>
              </div>

              <div className="flex items-center justify-end gap-[0.35em] text-[0.9em] font-semibold text-[#105991]">
                <AnimatedCheck delay={320 + idx * 90} />
                <span>{owner.status}</span>
              </div>
            </div>
          ))}
        </div>

        <div className="mt-[0.7em] flex items-center justify-between border-t border-[#061535]/12 pt-[0.65em] text-[0.88em]">
          <span className="font-medium text-[#061535]/50">{data.lastReviewed}</span>
          <span className="font-bold text-[#061535]">{data.totalShare}</span>
        </div>
      </div>
    </div>
  );
}

function AdvisoryPreview({ data }) {
  return (
    <div className="ckbs-doc-art">
      <div
        className="ckbs-doc-paper ckbs-anim-settle w-[30.5em] p-[1.4em_1.6em]"
        style={{ '--rot': '1.1deg', '--d': '30ms' }}
      >
        <div className="flex items-center justify-between gap-[1em]">
          <span className="text-[1.18em] font-bold tracking-[-0.015em] text-[#061535]">
            {data.title}
          </span>
          <span className="rounded-[0.45em] border border-[#061535]/10 bg-[#f4f8fc] px-[0.65em] py-[0.22em] text-[0.86em] font-semibold text-[#061535]/70">
            {data.metric}
          </span>
        </div>

        {/* Bar chart with right-side break-even callout matching reference */}
        <div className="relative mt-[1.25em] h-[9.8em] border-b border-[#061535]/15 pr-[5.4em] pl-[0.3em]">
          {/* Horizontal gridlines */}
          <div className="pointer-events-none absolute inset-x-0 top-[15%] border-t border-dashed border-[#061535]/8" />
          <div className="pointer-events-none absolute inset-x-0 top-[48%] border-t border-dashed border-[#061535]/8" />

          {/* Break-even dashed line + right margin annotation */}
          <div
            className="ckbs-anim-grow-x pointer-events-none absolute right-0 left-0 top-[63%] z-10 border-t border-dashed border-[#061535]/45"
            style={{ '--d': '440ms' }}
          >
            <div className="ckbs-anim-rise absolute -top-[1.05em] right-0 bg-white/90 pl-[0.35em] text-right leading-[1.15]" style={{ '--d': '500ms' }}>
              <div className="text-[0.72em] font-semibold text-[#061535]/55">Break-even:</div>
              <div className="text-[0.74em] font-bold text-[#105991]">Year 2</div>
            </div>
          </div>

          <div className="relative z-0 flex h-full items-end justify-between gap-[0.85em] pt-[1.4em]">
            {data.bars.map((bar, idx) => (
              <div key={bar.label} className="flex h-full flex-1 flex-col items-center justify-end">
                <span
                  className="ckbs-anim-rise mb-[0.3em] text-[0.84em] font-bold text-[#061535] tabular-nums"
                  style={{ '--d': `${170 + idx * 75}ms` }}
                >
                  {bar.value}
                </span>
                <div
                  className="ckbs-anim-grow-y w-full rounded-t-[0.45em]"
                  style={{
                    height: `${bar.pct}%`,
                    background:
                      idx === 0
                        ? 'linear-gradient(180deg, rgba(24, 189, 235, 0.35) 0%, rgba(16, 89, 145, 0.38) 100%)'
                        : 'linear-gradient(180deg, #18bdeb 0%, #105991 100%)',
                    '--d': `${120 + idx * 75}ms`,
                  }}
                />
              </div>
            ))}
          </div>
        </div>

        <div className="mt-[0.45em] flex justify-between pr-[5.4em] pl-[0.3em] text-[0.86em] font-semibold text-[#061535]/55">
          {data.bars.map((bar) => (
            <span key={bar.label} className="flex-1 text-center">
              {bar.label}
            </span>
          ))}
        </div>

        <div className="mt-[0.9em] grid grid-cols-2 gap-[0.65em]">
          {data.kpis.map((kpi, idx) => (
            <div
              key={kpi.label}
              className="ckbs-anim-rise flex items-center justify-between rounded-[0.55em] border border-[#18bdeb]/30 bg-[#f4f8fc] px-[0.75em] py-[0.45em] text-[0.86em]"
              style={{ '--d': `${500 + idx * 70}ms` }}
            >
              <span className="font-medium text-[#061535]/65">{kpi.label}</span>
              <span className="font-bold text-[#105991]">{kpi.value}</span>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}

/**
 * Renders the animated miniature document card for the selected practice area.
 * Keyed by step ID at the caller so every step switch replays all animations cleanly.
 */
export default function PracticePreviewArt({ area }) {
  switch (area.previewType) {
    case 'accounting':
      return <AccountingPreview data={area.previewData} />;
    case 'audit':
      return <AuditPreview data={area.previewData} />;
    case 'tax':
      return <TaxPreview data={area.previewData} />;
    case 'compliance':
      return <CompliancePreview data={area.previewData} />;
    case 'advisory':
      return <AdvisoryPreview data={area.previewData} />;
    case 'einvoicing':
      return <EInvoicingNetworkDiagram />;
    default:
      return null;
  }
}
