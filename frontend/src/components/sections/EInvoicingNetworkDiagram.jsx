import { useReducedMotion } from '../../hooks/useReducedMotion';

/**
 * Animated 5-Corner UAE E-Invoicing Network Diagram for the homepage Services card.
 * Flow: Supplier -> Supplier ASP -> Peppol Network -> Buyer ASP -> Buyer,
 * plus tax data reporting lines from both ASPs to UAE Tax Authorities.
 * Pure SVG + CSS keyframes; fully honors prefers-reduced-motion.
 */
export default function EInvoicingNetworkDiagram() {
  const reducedMotion = useReducedMotion();

  return (
    <div
      className="ckbs-doc-art"
      role="img"
      aria-label="UAE E-Invoicing flow: Supplier to Supplier ASP to Peppol Network to Buyer ASP to Buyer, with tax data reporting from both ASPs to UAE Tax Authorities and delivery confirmation."
    >
      <div
        className="ckbs-doc-paper ckbs-anim-settle w-[35.5em] px-[1.3em] py-[1.15em]"
        style={{ '--rot': '-0.5deg', '--d': '30ms' }}
      >
        {/* Mini Card Header */}
        <div className="mb-[0.65em] flex items-center justify-between gap-[0.6em]">
          <span className="inline-flex items-center gap-[0.45em] text-[0.78em] font-extrabold tracking-[0.09em] text-[#105991] uppercase">
            <span
              className="h-[0.55em] w-[0.55em] rounded-full bg-[#18BDEB]"
              aria-hidden="true"
            />
            5-Corner E-Invoicing Flow
          </span>
          <span className="rounded-[0.4em] border border-[#18BDEB]/40 bg-[#18BDEB]/12 px-[0.55em] py-[0.18em] text-[0.72em] font-bold tracking-[0.05em] text-[#105991]">
            PINT AE · XML
          </span>
        </div>

        {/* SVG Flow Diagram */}
        <svg
          viewBox="0 0 380 154"
          className="h-auto w-full overflow-visible"
          fill="none"
          aria-hidden="true"
        >
          <defs>
            <linearGradient id="ckbs-einv-line" x1="0%" y1="0%" x2="100%" y2="0%">
              <stop offset="0%" stopColor="#105991" />
              <stop offset="50%" stopColor="#18BDEB" />
              <stop offset="100%" stopColor="#105991" />
            </linearGradient>
            <linearGradient id="ckbs-einv-asp" x1="0%" y1="0%" x2="100%" y2="100%">
              <stop offset="0%" stopColor="#105991" />
              <stop offset="100%" stopColor="#061535" />
            </linearGradient>
          </defs>

          {/* Horizontal Core Connector Line (Supplier -> S-ASP -> Peppol -> B-ASP -> Buyer) */}
          <line
            x1="34"
            y1="44"
            x2="346"
            y2="44"
            stroke="url(#ckbs-einv-line)"
            strokeWidth="2.2"
            strokeLinecap="round"
            opacity="0.35"
          />

          {/* Directional chevrons along main track */}
          {[70, 148, 232, 310].map((cx) => (
            <path
              key={cx}
              d={`M ${cx - 3} 40.5 L ${cx + 1.5} 44 L ${cx - 3} 47.5`}
              stroke="#105991"
              strokeWidth="1.5"
              strokeLinecap="round"
              strokeLinejoin="round"
              opacity="0.65"
            />
          ))}

          {/* Tax Data Reporting Dashed Connectors (Both ASPs -> UAE Tax Authorities) */}
          <path
            d="M 110 66 L 110 104 Q 110 118 126 118 L 146 118"
            stroke="#18BDEB"
            strokeWidth="1.6"
            strokeDasharray="4 3.5"
            className={reducedMotion ? '' : 'ckbs-einv-dash'}
          />
          <path
            d="M 270 66 L 270 104 Q 270 118 254 118 L 234 118"
            stroke="#18BDEB"
            strokeWidth="1.6"
            strokeDasharray="4 3.5"
            className={reducedMotion ? '' : 'ckbs-einv-dash'}
          />

          {/* Tiny Tax Report Labels */}
          <text x="110" y="92" textAnchor="middle" fill="#105991" fontSize="6.6" fontWeight="700">
            <tspan x="92" dy="0">Tax data</tspan>
          </text>
          <text x="270" y="92" textAnchor="middle" fill="#105991" fontSize="6.6" fontWeight="700">
            <tspan x="288" dy="0">Tax data</tspan>
          </text>

          {/* Nodes Row */}
          {/* 1. Supplier */}
          <g transform="translate(8, 22)">
            <rect width="52" height="44" rx="10" fill="#F4F8FC" stroke="#105991" strokeWidth="1.4" />
            <rect x="17" y="9" width="18" height="12" rx="2" fill="none" stroke="#061535" strokeWidth="1.3" />
            <line x1="20" y1="13" x2="32" y2="13" stroke="#18BDEB" strokeWidth="1.3" />
            <line x1="20" y1="17" x2="29" y2="17" stroke="#105991" strokeWidth="1.2" />
            <text x="26" y="34" textAnchor="middle" fill="#061535" fontSize="8" fontWeight="700">
              Supplier
            </text>
          </g>

          {/* 2. Supplier ASP */}
          <g transform="translate(82, 22)">
            <rect width="56" height="44" rx="10" fill="url(#ckbs-einv-asp)" />
            <circle cx="28" cy="15" r="5" fill="#18BDEB" opacity="0.22" />
            <circle cx="28" cy="15" r="2.6" fill="#18BDEB" />
            <text x="28" y="30" textAnchor="middle" fill="#FFFFFF" fontSize="7.4" fontWeight="700">
              Supplier
            </text>
            <text x="28" y="38.5" textAnchor="middle" fill="#7DD3FC" fontSize="7.2" fontWeight="800">
              ASP
            </text>
          </g>

          {/* 3. Peppol Network */}
          <g transform="translate(158, 17)">
            <rect
              width="64"
              height="54"
              rx="14"
              fill="#FFFFFF"
              stroke="#18BDEB"
              strokeWidth="1.8"
            />
            <circle cx="32" cy="20" r="8" fill="#18BDEB" opacity="0.14" stroke="#105991" strokeWidth="1.3" />
            <ellipse cx="32" cy="20" rx="3.8" ry="8" fill="none" stroke="#105991" strokeWidth="1.1" />
            <line x1="24" y1="20" x2="40" y2="20" stroke="#105991" strokeWidth="1.1" />
            <text x="32" y="38" textAnchor="middle" fill="#061535" fontSize="8" fontWeight="800">
              Peppol
            </text>
            <text x="32" y="47" textAnchor="middle" fill="#105991" fontSize="7" fontWeight="700">
              Network
            </text>
          </g>

          {/* 4. Buyer ASP */}
          <g transform="translate(242, 22)">
            <rect width="56" height="44" rx="10" fill="url(#ckbs-einv-asp)" />
            <circle cx="28" cy="15" r="5" fill="#18BDEB" opacity="0.22" />
            <circle cx="28" cy="15" r="2.6" fill="#18BDEB" />
            <text x="28" y="30" textAnchor="middle" fill="#FFFFFF" fontSize="7.4" fontWeight="700">
              Buyer
            </text>
            <text x="28" y="38.5" textAnchor="middle" fill="#7DD3FC" fontSize="7.2" fontWeight="800">
              ASP
            </text>
          </g>

          {/* 5. Buyer */}
          <g transform="translate(320, 22)">
            <rect width="52" height="44" rx="10" fill="#F4F8FC" stroke="#105991" strokeWidth="1.4" />
            <circle cx="26" cy="14.5" r="4" fill="none" stroke="#061535" strokeWidth="1.3" />
            <path d="M19 22 C19 19 33 19 33 22" stroke="#105991" strokeWidth="1.3" strokeLinecap="round" />
            <text x="26" y="34" textAnchor="middle" fill="#061535" fontSize="8" fontWeight="700">
              Buyer
            </text>
          </g>

          {/* Corner 5: UAE Tax Authorities */}
          <g transform="translate(138, 100)">
            <rect
              width="104"
              height="38"
              rx="10"
              fill="#061535"
              stroke="#18BDEB"
              strokeWidth="1.3"
            />
            <text x="52" y="17" textAnchor="middle" fill="#7DD3FC" fontSize="6.8" fontWeight="800" letterSpacing="0.5">
              CORNER 5 · REPORTING
            </text>
            <text x="52" y="29" textAnchor="middle" fill="#FFFFFF" fontSize="8.2" fontWeight="700">
              UAE Tax Authorities
            </text>
          </g>

          {/* Animated Travelling Invoice Packet */}
          {!reducedMotion && (
            <g className="ckbs-einv-packet">
              <rect x="-10" y="-8" width="20" height="16" rx="4" fill="#18BDEB" stroke="#061535" strokeWidth="1.2" />
              <line x1="-6" y1="-3" x2="6" y2="-3" stroke="#FFFFFF" strokeWidth="1.5" strokeLinecap="round" />
              <line x1="-6" y1="1.5" x2="4" y2="1.5" stroke="#061535" strokeWidth="1.4" strokeLinecap="round" />
            </g>
          )}

          {/* Animated Delivery Confirmation Badge on Buyer */}
          <g
            transform="translate(362, 18)"
            className={reducedMotion ? '' : 'ckbs-einv-delivered'}
          >
            <circle r="8.5" fill="#10B981" stroke="#FFFFFF" strokeWidth="1.8" />
            <path
              d="M -3.5 0 L -1 2.7 L 3.8 -2.5"
              stroke="#FFFFFF"
              strokeWidth="1.9"
              strokeLinecap="round"
              strokeLinejoin="round"
            />
          </g>
        </svg>

        {/* Footer Status Strip */}
        <div className="mt-[0.55em] flex items-center justify-between border-t border-[#061535]/8 pt-[0.55em] text-[0.76em]">
          <span className="font-medium text-[#061535]/60">
            Validated &amp; reported via ASPs
          </span>
          <span className="inline-flex items-center gap-[0.35em] font-bold text-[#059669]">
            <span className="h-[0.5em] w-[0.5em] rounded-full bg-[#10B981]" />
            Delivered
          </span>
        </div>
      </div>
    </div>
  );
}
