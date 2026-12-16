import { useEffect, useState } from 'react';
import { motion } from 'framer-motion';

function getCityTime(timeZone) {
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

export default function AboutEarthGlobe() {
  const [times, setTimes] = useState(() => ({
    dubai: getCityTime('Asia/Dubai'),
    ahmedabad: getCityTime('Asia/Kolkata'),
  }));

  useEffect(() => {
    const id = setInterval(() => {
      setTimes({
        dubai: getCityTime('Asia/Dubai'),
        ahmedabad: getCityTime('Asia/Kolkata'),
      });
    }, 30000);
    return () => clearInterval(id);
  }, []);

  return (
    <div className="relative mx-auto flex h-[380px] w-full max-w-[460px] items-center justify-center select-none sm:h-[420px]">
      {/* Subtle Gentle Earth Sway / Oscillation (stays upright, moves slowly with locations) */}
      <motion.div
        initial={{ opacity: 0, scale: 0.94 }}
        animate={{ opacity: 1, scale: 1 }}
        transition={{ duration: 0.85, ease: [0.16, 1, 0.36, 1] }}
        className="relative h-[340px] w-[340px] sm:h-[385px] sm:w-[385px]"
      >
        <div
          aria-hidden="true"
          className="pointer-events-none absolute -inset-4 rounded-full bg-[radial-gradient(circle,rgba(24,189,235,0.16),transparent_68%)]"
        />

        {/* Gentle swaying globe + nodes + location cards */}
        <motion.div
          animate={{
            rotate: [-2.8, 2.8, -2.8],
            y: [0, -4, 0],
          }}
          transition={{
            duration: 14,
            repeat: Infinity,
            ease: 'easeInOut',
          }}
          className="relative h-full w-full will-change-transform"
        >
          <img
            src="/images/about-earth-globe.png"
            alt="Dotted Earth globe connecting Dubai and Ahmedabad"
            className="h-full w-full rounded-full object-contain opacity-90"
          />

          {/* Animated Glow Pulse Overlay along Dubai <-> Ahmedabad */}
          <svg
            viewBox="0 0 385 385"
            className="pointer-events-none absolute inset-0 h-full w-full"
            aria-hidden="true"
          >
            {/* Dubai node (~64.5%, 47.5%) */}
            <motion.circle
              cx="248"
              cy="183"
              r="10"
              fill="rgba(24,189,235,0.28)"
              animate={{ r: [7, 14, 7], opacity: [0.65, 0.15, 0.65] }}
              transition={{ duration: 2.6, repeat: Infinity, ease: 'easeInOut' }}
            />
            {/* Ahmedabad / India node (~79.8%, 38.2%) */}
            <motion.circle
              cx="307"
              cy="147"
              r="10"
              fill="rgba(24,189,235,0.28)"
              animate={{ r: [7, 14, 7], opacity: [0.65, 0.15, 0.65] }}
              transition={{
                duration: 2.6,
                delay: 1.3,
                repeat: Infinity,
                ease: 'easeInOut',
              }}
            />

            {/* Travelling light pulse from Dubai to Ahmedabad */}
            <motion.path
              d="M 248 183 Q 279 144 307 147"
              fill="none"
              stroke="#FFFFFF"
              strokeWidth="2.5"
              strokeLinecap="round"
              initial={{ pathLength: 0, opacity: 0.9 }}
              animate={{ pathLength: [0, 1, 1, 0], opacity: [0.4, 1, 0.8, 0.2] }}
              transition={{ duration: 3.4, repeat: Infinity, ease: 'easeInOut' }}
            />
          </svg>

          {/* Dubai Card Pin — anchored near Dubai node and moving slowly with the globe */}
          <motion.div
            animate={{ rotate: [2.8, -2.8, 2.8] }}
            transition={{ duration: 14, repeat: Infinity, ease: 'easeInOut' }}
            style={{ left: '34%', top: '53%' }}
            className="absolute z-10 rounded-xl border border-[#18BDEB]/40 bg-[#061535]/92 px-3.5 py-2 shadow-[0_14px_34px_rgba(0,0,0,0.45)]"
          >
            <div className="flex items-center gap-2">
              <span className="text-xs font-bold text-white">Dubai</span>
              <span className="font-mono text-[11px] font-bold text-[#18BDEB]">
                {times.dubai}
              </span>
            </div>
            <div className="mt-0.5 text-[9px] font-bold uppercase tracking-[0.14em] text-[#7DD3FC]">
              HEADQUARTERS
            </div>
          </motion.div>

          {/* Ahmedabad Card Pin — anchored near Ahmedabad node and moving slowly with the globe */}
          <motion.div
            animate={{ rotate: [2.8, -2.8, 2.8] }}
            transition={{ duration: 14, repeat: Infinity, ease: 'easeInOut' }}
            style={{ left: '66%', top: '12%' }}
            className="absolute z-10 w-[185px] rounded-xl border border-[#18BDEB]/40 bg-[#061535]/92 px-3.5 py-2 shadow-[0_14px_34px_rgba(0,0,0,0.45)]"
          >
            <div className="flex items-center gap-2">
              <span className="text-xs font-bold text-white">Ahmedabad</span>
              <span className="font-mono text-[11px] font-bold text-[#18BDEB]">
                {times.ahmedabad}
              </span>
            </div>
            <div className="mt-0.5 text-[9px] font-bold uppercase tracking-[0.14em] text-[#7DD3FC]">
              DELIVERY CENTRE
            </div>
            <div className="mt-0.5 text-[9.5px] leading-snug text-white/70">
              Office 716, Shivalik Shilp, Iskcon Cross Road, Gujarat
            </div>
          </motion.div>
        </motion.div>
      </motion.div>
    </div>
  );
}
