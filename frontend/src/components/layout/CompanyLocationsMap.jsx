import { useEffect, useMemo, useState } from 'react';
import { useReducedMotion } from '../../hooks/useReducedMotion';

const VIEW_W = 400;
const VIEW_H = 220;
const DOT_STEP = 6.2;

// Clean Europe, Africa, Middle East & South Asia landmass polygons in 400x220 space
// Framed so Dubai & Ahmedabad sit prominently with generous arc separation
const LANDMASS_POLYGONS = [
  // UK & Ireland
  [
    [34, 26],
    [48, 24],
    [50, 44],
    [34, 46],
  ],
  // Continental Europe
  [
    [50, 44],
    [72, 22],
    [136, 14],
    [198, 16],
    [224, 38],
    [210, 66],
    [172, 72],
    [144, 76],
    [114, 72],
    [76, 76],
    [52, 72],
  ],
  // Africa
  [
    [48, 90],
    [102, 86],
    [154, 88],
    [186, 98],
    [206, 128],
    [212, 150],
    [186, 188],
    [158, 212],
    [126, 212],
    [108, 176],
    [90, 148],
    [50, 138],
    [36, 112],
  ],
  // Middle East / Arabian Peninsula
  [
    [186, 72],
    [232, 68],
    [256, 86],
    [254, 118],
    [238, 144],
    [212, 148],
    [194, 122],
    [184, 94],
  ],
  // Central Asia
  [
    [218, 22],
    [320, 16],
    [376, 30],
    [372, 82],
    [310, 92],
    [254, 86],
    [226, 62],
  ],
  // India & South Asia (wider framing for crisp Ahmedabad placement)
  [
    [262, 88],
    [332, 88],
    [354, 114],
    [330, 152],
    [306, 178],
    [290, 156],
    [276, 126],
  ],
  // Southeast Asia edge
  [
    [350, 102],
    [384, 106],
    [388, 162],
    [366, 166],
    [354, 134],
  ],
];

function pointInPolygon(px, py, poly) {
  let inside = false;
  for (let i = 0, j = poly.length - 1; i < poly.length; j = i++) {
    const xi = poly[i][0];
    const yi = poly[i][1];
    const xj = poly[j][0];
    const yj = poly[j][1];
    const intersect =
      yi > py !== yj > py && px < ((xj - xi) * (py - yi)) / (yj - yi + 1e-9) + xi;
    if (intersect) inside = !inside;
  }
  return inside;
}

function formatCityTime(timeZone) {
  try {
    return new Intl.DateTimeFormat('en-GB', {
      timeZone,
      hour: '2-digit',
      minute: '2-digit',
      hour12: false,
    }).format(new Date());
  } catch {
    return '--:--';
  }
}

/**
 * Clean dotted regional map seamlessly blending into white footer,
 * highlighting CKBS offices in Dubai and Ahmedabad with smooth arc animation.
 */
export default function CompanyLocationsMap() {
  const reducedMotion = useReducedMotion();
  const [times, setTimes] = useState(() => ({
    dubai: formatCityTime('Asia/Dubai'),
    ahmedabad: formatCityTime('Asia/Kolkata'),
  }));

  useEffect(() => {
    const timer = setInterval(() => {
      setTimes({
        dubai: formatCityTime('Asia/Dubai'),
        ahmedabad: formatCityTime('Asia/Kolkata'),
      });
    }, 30000);
    return () => clearInterval(timer);
  }, []);

  const mapDots = useMemo(() => {
    const dots = [];
    for (let y = 12; y < VIEW_H - 8; y += DOT_STEP) {
      for (let x = 16; x < VIEW_W - 10; x += DOT_STEP) {
        const inside = LANDMASS_POLYGONS.some((poly) => pointInPolygon(x, y, poly));
        if (inside) {
          const edgeFadeX = Math.min(1, x / 52, (VIEW_W - x) / 42);
          const edgeFadeY = Math.min(1, y / 28, (VIEW_H - y) / 28);
          const opacity = Math.max(0.16, Math.min(0.65, edgeFadeX * edgeFadeY * 0.72));
          dots.push({ x, y, opacity });
        }
      }
    }
    return dots;
  }, []);

  // Dubai (Arabian Gulf) & Ahmedabad (Western India) with clear smooth arc
  const dubai = { x: 224, y: 122 };
  const ahmedabad = { x: 294, y: 112 };
  const arcPath = `M ${dubai.x} ${dubai.y} Q 258 88 ${ahmedabad.x} ${ahmedabad.y}`;

  return (
    <div className="relative w-full max-w-[420px] select-none">
      <svg
        viewBox={`0 0 ${VIEW_W} ${VIEW_H}`}
        className="h-auto w-full overflow-visible"
        role="img"
        aria-label="Map showing CKBS offices in Dubai and Ahmedabad"
      >
        {/* Dotted regional map directly on white background */}
        <g>
          {mapDots.map((dot, idx) => (
            <circle
              key={idx}
              cx={dot.x}
              cy={dot.y}
              r={1.6}
              fill="#7BB5DA"
              fillOpacity={dot.opacity.toFixed(2)}
            />
          ))}
        </g>

        {/* Smooth curved connection arc between Dubai and Ahmedabad */}
        <path
          d={arcPath}
          fill="none"
          stroke="#105991"
          strokeWidth="1.75"
          strokeLinecap="round"
        />

        {/* Smooth travelling ring gliding between Dubai and Ahmedabad */}
        {!reducedMotion && (
          <circle r="3.4" fill="#FFFFFF" stroke="#105991" strokeWidth="2">
            <animateMotion
              dur="3.6s"
              repeatCount="indefinite"
              calcMode="spline"
              keyTimes="0;1"
              keySplines="0.42 0 0.58 1"
              path={arcPath}
            />
          </circle>
        )}

        {/* Dubai Headquarters Pin + Smooth Halo Pulse */}
        <g transform={`translate(${dubai.x}, ${dubai.y})`}>
          {!reducedMotion && (
            <circle r="6" fill="none" stroke="#18BDEB" strokeWidth="1.6" opacity="0.5">
              <animate attributeName="r" values="6;19" dur="2.8s" repeatCount="indefinite" />
              <animate attributeName="opacity" values="0.6;0" dur="2.8s" repeatCount="indefinite" />
            </circle>
          )}
          <circle r="11" fill="#18BDEB" fillOpacity="0.16" />
          <circle r="5" fill="#061535" stroke="#FFFFFF" strokeWidth="1.75" />
        </g>

        {/* Ahmedabad Office Pin + Smooth Halo Pulse */}
        <g transform={`translate(${ahmedabad.x}, ${ahmedabad.y})`}>
          {!reducedMotion && (
            <circle r="6" fill="none" stroke="#105991" strokeWidth="1.6" opacity="0.5">
              <animate
                attributeName="r"
                values="6;18"
                dur="2.8s"
                begin="1.2s"
                repeatCount="indefinite"
              />
              <animate
                attributeName="opacity"
                values="0.55;0"
                dur="2.8s"
                begin="1.2s"
                repeatCount="indefinite"
              />
            </circle>
          )}
          <circle r="10.5" fill="#105991" fillOpacity="0.15" />
          <circle r="4.8" fill="#105991" stroke="#FFFFFF" strokeWidth="1.75" />
        </g>

        {/* Big, Crisp Dubai Label */}
        <g transform={`translate(${dubai.x + 8}, ${dubai.y + 22})`}>
          <text
            x="0"
            y="0"
            textAnchor="start"
            fill="#061535"
            stroke="#FFFFFF"
            strokeWidth="3.5"
            paintOrder="stroke"
            fontSize="14"
            fontWeight="800"
            fontFamily="Montserrat, sans-serif"
          >
            Dubai
          </text>
          <text
            x="0"
            y="16"
            textAnchor="start"
            fill="#64748B"
            stroke="#FFFFFF"
            strokeWidth="3"
            paintOrder="stroke"
            fontSize="11"
            fontWeight="500"
            fontFamily="Montserrat, sans-serif"
          >
            Headquarters · {times.dubai}
          </text>
        </g>

        {/* Big, Crisp Ahmedabad Label */}
        <g transform={`translate(${ahmedabad.x + 12}, ${ahmedabad.y - 12})`}>
          <text
            x="0"
            y="0"
            textAnchor="start"
            fill="#061535"
            stroke="#FFFFFF"
            strokeWidth="3.5"
            paintOrder="stroke"
            fontSize="14"
            fontWeight="800"
            fontFamily="Montserrat, sans-serif"
          >
            Ahmedabad
          </text>
          <text
            x="0"
            y="16"
            textAnchor="start"
            fill="#64748B"
            stroke="#FFFFFF"
            strokeWidth="3"
            paintOrder="stroke"
            fontSize="11"
            fontWeight="500"
            fontFamily="Montserrat, sans-serif"
          >
            {times.ahmedabad}
          </text>
        </g>
      </svg>
    </div>
  );
}
