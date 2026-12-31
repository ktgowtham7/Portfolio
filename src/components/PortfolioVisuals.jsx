import { motion } from 'framer-motion';

function DiagonalArrow() {
  return (
    <svg viewBox="0 0 16 16" fill="none" aria-hidden="true">
      <path
        d="M3.5 12.5L12.5 3.5M12.5 3.5H5.5M12.5 3.5V10.5"
        stroke="currentColor"
        strokeWidth="1.8"
        strokeLinecap="round"
        strokeLinejoin="round"
      />
    </svg>
  );
}

/**
 * Pill CTA button with animated diagonal dual-arrow badge.
 */
export function ArrowPillButton({
  children,
  href,
  target,
  rel,
  onClick,
  variant = 'dark',
}) {
  const cls = `btn-pill ${variant === 'light' ? 'light' : ''}`.trim();

  const inner = (
    <>
      <span>{children}</span>
      <span className="arr" aria-hidden="true">
        <DiagonalArrow />
        <DiagonalArrow />
      </span>
    </>
  );

  if (href) {
    return (
      <a href={href} target={target} rel={rel} className={cls}>
        {inner}
      </a>
    );
  }

  return (
    <button type="button" onClick={onClick} className={cls}>
      {inner}
    </button>
  );
}

function AnvayaArchSvg() {
  const nodes = [
    { x: 14, label: 'INGESTION', sub: 'Meta · WP · GSC' },
    { x: 184, label: 'TENANT CORE', sub: 'tenant_id + RBAC' },
    { x: 354, label: 'AUTOMATION', sub: 'WA Bot · Groq LLM' },
    { x: 524, label: 'SECURITY', sub: 'AES-256 · HMAC' },
  ];

  return (
    <svg viewBox="0 0 676 82" className="arch-flow-svg" fill="none" aria-label="Anvaya architecture">
      <line x1="80" y1="41" x2="596" y2="41" stroke="rgba(17,17,17,0.18)" strokeWidth="2" />
      <motion.line
        x1="80"
        y1="41"
        x2="596"
        y2="41"
        stroke="#111111"
        strokeWidth="2.5"
        strokeDasharray="6 7"
        animate={{ strokeDashoffset: [26, 0] }}
        transition={{ duration: 1.25, repeat: Infinity, ease: 'linear' }}
      />
      {nodes.map((node, i) => (
        <g key={node.label}>
          <rect
            x={node.x}
            y="14"
            width="138"
            height="54"
            rx="12"
            fill={i === 1 ? '#111111' : '#FFFFFF'}
            stroke="#111111"
            strokeWidth={i === 1 ? '1.8' : '1.1'}
          />
          <text
            x={node.x + 69}
            y="36"
            textAnchor="middle"
            fill={i === 1 ? '#FFFFFF' : '#111111'}
            fontSize="10"
            fontWeight="700"
            fontFamily="JetBrains Mono, monospace"
          >
            {node.label}
          </text>
          <text
            x={node.x + 69}
            y="53"
            textAnchor="middle"
            fill={i === 1 ? '#D4D4D4' : '#525252'}
            fontSize="9.5"
            fontFamily="Instrument Sans, sans-serif"
          >
            {node.sub}
          </text>
        </g>
      ))}
    </svg>
  );
}

function AgencyArchSvg() {
  const nodes = [
    { x: 18, label: 'REACT UI', sub: '4 Role Views' },
    { x: 244, label: 'REST API LAYER', sub: '22 Modules · 100+ Routes' },
    { x: 470, label: 'DATA SCHEMA', sub: '38 Relational Models' },
  ];

  return (
    <svg viewBox="0 0 676 82" className="arch-flow-svg" fill="none" aria-label="Agency operations architecture">
      <line x1="90" y1="41" x2="586" y2="41" stroke="rgba(17,17,17,0.18)" strokeWidth="2" />
      <motion.line
        x1="90"
        y1="41"
        x2="586"
        y2="41"
        stroke="#111111"
        strokeWidth="2.5"
        strokeDasharray="6 7"
        animate={{ strokeDashoffset: [26, 0] }}
        transition={{ duration: 1.25, repeat: Infinity, ease: 'linear' }}
      />
      {nodes.map((node, i) => (
        <g key={node.label}>
          <rect
            x={node.x}
            y="14"
            width="188"
            height="54"
            rx="12"
            fill={i === 1 ? '#111111' : '#FFFFFF'}
            stroke="#111111"
            strokeWidth={i === 1 ? '1.8' : '1.1'}
          />
          <text
            x={node.x + 94}
            y="36"
            textAnchor="middle"
            fill={i === 1 ? '#FFFFFF' : '#111111'}
            fontSize="10"
            fontWeight="700"
            fontFamily="JetBrains Mono, monospace"
          >
            {node.label}
          </text>
          <text
            x={node.x + 94}
            y="53"
            textAnchor="middle"
            fill={i === 1 ? '#D4D4D4' : '#525252'}
            fontSize="10"
            fontFamily="Instrument Sans, sans-serif"
          >
            {node.sub}
          </text>
        </g>
      ))}
    </svg>
  );
}

/**
 * Tailored monochrome visual architecture diagram per case study.
 */
export function CaseStudyVisual({ study }) {
  const boxStyle = { background: study.tint };

  if (study.visualType === 'anvaya') {
    return (
      <div className="case-visual-box" style={boxStyle}>
        <AnvayaArchSvg />
      </div>
    );
  }

  if (study.visualType === 'crm') {
    return (
      <div className="case-visual-box crm-mini-grid" style={boxStyle}>
        <div className="mini-kanban" aria-label="10X Hiring Kanban preview">
          <div className="mini-k-col">
            <b>Applied</b>
            <div className="mini-k-card">React Dev</div>
            <div className="mini-k-card">Node.js Eng</div>
          </div>
          <div className="mini-k-col">
            <b>Screen</b>
            <div className="mini-k-card">PHP Lead</div>
          </div>
          <div className="mini-k-col">
            <b>Aging</b>
            <div className="mini-k-card dark">14/28/45d Alert</div>
          </div>
          <div className="mini-k-col">
            <b>Hired</b>
            <div className="mini-k-card dark">Placed ✓</div>
          </div>
        </div>

        <div className="sync-status-card">
          <div className="sync-row">
            <span>Offline Queue</span>
            <span>Dirty-Flag Sync</span>
          </div>
          <div className="sync-row">
            <span>Zoho WorkDrive</span>
            <span>Resume Linked ✓</span>
          </div>
          <div className="sync-row">
            <span>GitHub Actions</span>
            <span>Auto-Deploy</span>
          </div>
        </div>
      </div>
    );
  }

  if (study.visualType === 'agency') {
    return (
      <div className="case-visual-box" style={boxStyle}>
        <AgencyArchSvg />
      </div>
    );
  }

  return (
    <div className="case-visual-box" style={boxStyle}>
      <div className="crm-mini-grid">
        <a
          href="https://fabiconfacade.com"
          target="_blank"
          rel="noreferrer"
          className="sync-status-card"
          style={{
            background: '#FFFFFF',
            color: '#111111',
            border: '1px solid rgba(17,17,17,0.18)',
          }}
        >
          <strong style={{ fontSize: '15px', color: '#111111' }}>
            Fabicon Facade Redesign ↗
          </strong>
          <span style={{ fontSize: '13px', color: '#404040' }}>
            fabiconfacade.com · Services, Projects, Careers, Contact &amp; Legal
          </span>
        </a>
        <div
          className="sync-status-card"
          style={{
            background: '#111111',
            color: '#FFFFFF',
          }}
        >
          <strong style={{ fontSize: '15px', color: '#FFFFFF' }}>SIAM Thai Visa</strong>
          <span style={{ fontSize: '13px', color: 'rgba(255,255,255,0.75)' }}>
            End-to-End Scoping, Responsive UI &amp; Production Launch
          </span>
        </div>
      </div>
    </div>
  );
}
