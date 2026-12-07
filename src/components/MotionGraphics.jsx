import { useEffect, useState } from 'react';
import { AnimatePresence, animate, motion, useInView } from 'framer-motion';
import { useRef } from 'react';

const ROLE_SLIDES = [
  { text: 'Full-Stack Developer', color: 'var(--accent-primary)' },
  { text: 'React.js Developer', color: 'var(--accent-secondary)' },
  { text: 'Node.js Developer', color: 'var(--accent-primary)' },
  { text: 'Multi-Tenant SaaS Architect', color: '#ede8dc' },
];

/**
 * Clean kinetic role cycler with spring wipe transition.
 */
export function RoleFlipper() {
  const [index, setIndex] = useState(0);

  useEffect(() => {
    const id = window.setInterval(() => {
      setIndex((prev) => (prev + 1) % ROLE_SLIDES.length);
    }, 2600);
    return () => window.clearInterval(id);
  }, []);

  const current = ROLE_SLIDES[index];

  return (
    <div className="role-flip-wrap">
      <AnimatePresence mode="wait">
        <motion.div
          key={current.text}
          className="hero-highlight"
          style={{ background: current.color }}
          initial={{ y: 18, opacity: 0 }}
          animate={{ y: 0, opacity: 1 }}
          exit={{ y: -18, opacity: 0 }}
          transition={{ type: 'spring', stiffness: 320, damping: 26 }}
        >
          {current.text}
        </motion.div>
      </AnimatePresence>
    </div>
  );
}

/**
 * Smooth animated count-up metric display.
 */
export function AnimatedMetric({ numValue, suffix = '', textValue }) {
  const ref = useRef(null);
  const inView = useInView(ref, { once: true });
  const [display, setDisplay] = useState(numValue ?? 0);

  useEffect(() => {
    if (!inView || typeof numValue !== 'number') return undefined;
    const controls = animate(0, numValue, {
      duration: 1.1,
      ease: [0.22, 1, 0.36, 1],
      onUpdate: (latest) => setDisplay(Math.round(latest)),
    });
    return () => controls.stop();
  }, [inView, numValue]);

  if (textValue) {
    return <span ref={ref}>{textValue}</span>;
  }

  return (
    <span ref={ref}>
      {display}
      {suffix}
    </span>
  );
}

const TERMINAL_LOGS = [
  '[OK] 38 relational models · 100+ REST routes',
  '[LIVE] Anvaya SaaS · anvayaengine.com',
  '[SYNC] 10X Hiring CRM · Zoho WorkDrive',
  '[CI/CD] GitHub Actions pipeline active',
];

/**
 * Animated SVG live system topology & cycling terminal telemetry.
 */
export function LiveTopologyGraphic() {
  const [logIdx, setLogIdx] = useState(0);

  useEffect(() => {
    const id = window.setInterval(() => {
      setLogIdx((prev) => (prev + 1) % TERMINAL_LOGS.length);
    }, 2800);
    return () => window.clearInterval(id);
  }, []);

  return (
    <div className="topology-box">
      <svg
        className="topology-svg"
        viewBox="0 0 340 76"
        fill="none"
        xmlns="http://www.w3.org/2000/svg"
      >
        <motion.path
          d="M66 38 H138"
          stroke="#93C5FD"
          strokeWidth="2.5"
          strokeDasharray="6 6"
          animate={{ strokeDashoffset: [24, 0] }}
          transition={{ duration: 1.2, repeat: Infinity, ease: 'linear' }}
        />
        <motion.path
          d="M202 38 H274"
          stroke="#FFD166"
          strokeWidth="2.5"
          strokeDasharray="6 6"
          animate={{ strokeDashoffset: [24, 0] }}
          transition={{ duration: 1.2, repeat: Infinity, ease: 'linear' }}
        />

        <motion.g
          animate={{ y: [0, -2, 0] }}
          transition={{ duration: 2.8, repeat: Infinity, ease: 'easeInOut' }}
        >
          <rect
            x="6"
            y="18"
            width="60"
            height="40"
            rx="8"
            fill="#93C5FD"
            stroke="#F5F2EB"
            strokeWidth="1.8"
          />
          <text
            x="36"
            y="42"
            textAnchor="middle"
            fill="#141414"
            fontSize="10"
            fontWeight="700"
            fontFamily="JetBrains Mono, monospace"
          >
            REACT
          </text>
        </motion.g>

        <motion.g
          animate={{ y: [0, 2, 0] }}
          transition={{ duration: 2.8, repeat: Infinity, ease: 'easeInOut', delay: 0.45 }}
        >
          <rect
            x="138"
            y="14"
            width="64"
            height="48"
            rx="9"
            fill="#FFD166"
            stroke="#F5F2EB"
            strokeWidth="1.8"
          />
          <text
            x="170"
            y="42"
            textAnchor="middle"
            fill="#141414"
            fontSize="10"
            fontWeight="700"
            fontFamily="JetBrains Mono, monospace"
          >
            NODE/PHP
          </text>
        </motion.g>

        <motion.g
          animate={{ y: [0, -2, 0] }}
          transition={{ duration: 2.8, repeat: Infinity, ease: 'easeInOut', delay: 0.9 }}
        >
          <rect
            x="274"
            y="18"
            width="60"
            height="40"
            rx="8"
            fill="#EDE8DC"
            stroke="#F5F2EB"
            strokeWidth="1.8"
          />
          <text
            x="304"
            y="42"
            textAnchor="middle"
            fill="#141414"
            fontSize="10"
            fontWeight="700"
            fontFamily="JetBrains Mono, monospace"
          >
            PG+WA
          </text>
        </motion.g>
      </svg>

      <div className="terminal-ticker">
        <span style={{ color: 'var(--c-cobalt)' }}>$</span>
        <AnimatePresence mode="wait">
          <motion.span
            key={TERMINAL_LOGS[logIdx]}
            initial={{ opacity: 0, x: 8 }}
            animate={{ opacity: 1, x: 0 }}
            exit={{ opacity: 0, x: -8 }}
            transition={{ duration: 0.2 }}
          >
            {TERMINAL_LOGS[logIdx]}
          </motion.span>
        </AnimatePresence>
      </div>
    </div>
  );
}

/**
 * Clean animated SVG architecture flow inside Anvaya case study.
 */
export function AnvayaArchVisualizer({ modules, activeModuleId }) {
  const activeIdx = Math.max(
    0,
    modules.findIndex((m) => m.id === activeModuleId)
  );

  return (
    <div className="arch-svg-wrap" aria-hidden="true">
      <svg viewBox="0 0 560 72" className="arch-svg" fill="none">
        {/* Continuous animated signal bus */}
        <line
          x1="44"
          y1="36"
          x2="516"
          y2="36"
          stroke="rgba(255,255,255,0.22)"
          strokeWidth="3"
        />
        <motion.line
          x1="44"
          y1="36"
          x2="516"
          y2="36"
          stroke="#FFD166"
          strokeWidth="3"
          strokeDasharray="10 10"
          animate={{ strokeDashoffset: [40, 0] }}
          transition={{ duration: 1.1, repeat: Infinity, ease: 'linear' }}
        />

        {modules.map((mod, idx) => {
          const cx = 56 + idx * 112;
          const isActive = idx === activeIdx;
          const isPassed = idx < activeIdx;

          return (
            <g key={mod.id}>
              <motion.rect
                x={cx - 46}
                y="14"
                width="92"
                height="44"
                rx="8"
                fill={isActive ? '#FFD166' : isPassed ? '#26262C' : '#18181B'}
                stroke={isActive ? '#FFFFFF' : 'rgba(255,255,255,0.32)'}
                strokeWidth={isActive ? '2.5' : '1.5'}
                animate={{ y: isActive ? -3 : 0 }}
                transition={{ type: 'spring', stiffness: 320, damping: 22 }}
              />
              <text
                x={cx}
                y="34"
                textAnchor="middle"
                fill={isActive ? '#141414' : '#A1A1AA'}
                fontSize="8.5"
                fontWeight="700"
                fontFamily="JetBrains Mono, monospace"
              >
                {mod.step}
              </text>
              <text
                x={cx}
                y="47"
                textAnchor="middle"
                fill={isActive ? '#141414' : '#F4F4F5'}
                fontSize="8.5"
                fontWeight="700"
                fontFamily="JetBrains Mono, monospace"
              >
                {mod.shortNode.split(' ')[0]}
              </text>
            </g>
          );
        })}
      </svg>
    </div>
  );
}
