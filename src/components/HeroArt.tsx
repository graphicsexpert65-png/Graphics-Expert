import React from 'react';

/** Decorative animated design-themed illustration for the hero. */
export const HeroArt: React.FC<{ className?: string }> = ({ className = '' }) => (
  <svg viewBox="0 0 480 400" className={className} role="img" aria-label="Layered graphic design artboards with vector artwork and colour swatches">
    <defs>
      <linearGradient id="ha-card" x1="0" y1="0" x2="1" y2="1">
        <stop offset="0" stopColor="#38BDF8" />
        <stop offset="1" stopColor="#2563EB" />
      </linearGradient>
      <linearGradient id="ha-card2" x1="0" y1="0" x2="1" y2="1">
        <stop offset="0" stopColor="#FFFFFF" />
        <stop offset="1" stopColor="#DCE7F5" />
      </linearGradient>
      <pattern id="ha-dots" width="16" height="16" patternUnits="userSpaceOnUse">
        <circle cx="2" cy="2" r="1.2" fill="#FFFFFF" fillOpacity="0.14" />
      </pattern>
      <filter id="ha-shadow" x="-30%" y="-30%" width="160%" height="160%">
        <feDropShadow dx="0" dy="14" stdDeviation="12" floodColor="#020817" floodOpacity=".28" />
      </filter>
    </defs>

    <rect x="0" y="0" width="480" height="400" fill="url(#ha-dots)" />
    <circle cx="380" cy="90" r="120" fill="#17365D" fillOpacity="0.7" />
    <circle cx="90" cy="330" r="70" fill="#17365D" fillOpacity="0.55" />

    <g className="hero-art-back" filter="url(#ha-shadow)">
      <g transform="rotate(-8 170 190)">
        <rect x="70" y="90" width="210" height="270" rx="14" fill="url(#ha-card2)" />
        <rect x="92" y="114" width="90" height="10" rx="5" fill="#0B1F3A" />
        <rect x="92" y="134" width="140" height="6" rx="3" fill="#94A3B8" />
        <rect x="92" y="148" width="120" height="6" rx="3" fill="#CBD5E1" />
        <rect x="92" y="190" width="166" height="110" rx="10" fill="#EAF0F8" />
        <circle cx="140" cy="232" r="22" fill="#17365D" />
        <path d="M170 290l30-44 22 30 14-18 22 32z" fill="#38BDF8" />
      </g>
    </g>

    <g className="hero-art-front" filter="url(#ha-shadow)">
      <g transform="rotate(6 320 220)">
        <rect x="215" y="70" width="200" height="250" rx="14" fill="url(#ha-card)" />
        <circle cx="315" cy="150" r="46" fill="#FFFFFF" fillOpacity="0.95" />
        <circle cx="315" cy="150" r="26" fill="#0B1F3A" />
        <rect x="245" y="224" width="140" height="12" rx="6" fill="#FFFFFF" />
        <rect x="260" y="248" width="110" height="7" rx="3.5" fill="#FFFFFF" fillOpacity="0.65" />
        <rect x="275" y="264" width="80" height="7" rx="3.5" fill="#FFFFFF" fillOpacity="0.4" />
      </g>
    </g>

    <path d="M40 300 C120 210 190 380 270 290 S400 200 450 250" fill="none" stroke="#FFFFFF" strokeWidth="3" strokeLinecap="round" />
    <g stroke="#7DD3FC" strokeWidth="1.5" strokeDasharray="4 4">
      <line x1="40" y1="300" x2="120" y2="210" />
      <line x1="190" y1="380" x2="270" y2="290" />
    </g>
    <g fill="#0B1F3A" stroke="#FFFFFF" strokeWidth="2.5">
      <rect x="34" y="294" width="12" height="12" />
      <rect x="264" y="284" width="12" height="12" />
      <rect x="444" y="244" width="12" height="12" />
    </g>
    <g fill="#7DD3FC">
      <circle cx="120" cy="210" r="5" />
      <circle cx="190" cy="380" r="5" />
    </g>

    <g className="hero-art-swatches">
      <rect x="360" y="326" width="28" height="28" rx="7" fill="#38BDF8" />
      <rect x="394" y="326" width="28" height="28" rx="7" fill="#FFFFFF" />
      <rect x="428" y="326" width="28" height="28" rx="7" fill="#7DD3FC" />
    </g>
  </svg>
);
