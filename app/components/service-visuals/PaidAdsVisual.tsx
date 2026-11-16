"use client";

import React from 'react';
import styles from './ServiceVisuals.module.css';

export default function PaidAdsVisual() {
  return (
    <div 
      className={styles.visualCard}
      role="img"
      aria-label="Interactive illustration of paid advertising, precision audience targeting, ad creative carousel, and conversion funnel routing"
    >
      <svg
        className={styles.svgCanvas}
        viewBox="0 0 320 200"
        fill="none"
        xmlns="http://www.w3.org/2000/svg"
        aria-hidden="true"
      >
        <defs>
          <linearGradient id="adsGradBg" x1="0" y1="0" x2="320" y2="200" gradientUnits="userSpaceOnUse">
            <stop stopColor="#6B46C1" stopOpacity="0.18" />
            <stop offset="1" stopColor="#3182CE" stopOpacity="0.1" />
          </linearGradient>
          <linearGradient id="adsFunnelGrad" x1="40" y1="105" x2="280" y2="105" gradientUnits="userSpaceOnUse">
            <stop stopColor="#3182CE" stopOpacity="0.3" />
            <stop offset="0.6" stopColor="#7B68EE" stopOpacity="0.4" />
            <stop offset="1" stopColor="#10b981" stopOpacity="0.5" />
          </linearGradient>
        </defs>

        {/* Outer Panel */}
        <rect x="25" y="25" width="270" height="150" rx="12" fill="url(#adsGradBg)" stroke="rgba(255,255,255,0.1)" strokeWidth="1.2" />

        {/* Funnel Stream Channels (Pure geometric funnel flow, ZERO percentages) */}
        <path d="M42 62 Q 95 80, 150 95 T 260 105" fill="none" stroke="#3182CE" strokeWidth="2.5" className={styles.adsFunnelStream} />
        <path d="M42 148 Q 95 130, 150 115 T 260 105" fill="none" stroke="#7B68EE" strokeWidth="2.5" className={styles.adsFunnelStream} />
        <path d="M42 105 L 260 105" fill="none" stroke="url(#adsFunnelGrad)" strokeWidth="1.5" strokeDasharray="4 4" />

        {/* Left Side: Campaign Creative Cards Alternating */}
        <g className={styles.adsCreativeCycle1}>
          <rect x="42" y="70" width="70" height="42" rx="6" fill="rgba(15,23,42,0.85)" stroke="#3182CE" strokeWidth="1.2" />
          <rect x="48" y="76" width="30" height="18" rx="3" fill="#4F86F7" fillOpacity="0.5" />
          <line x1="84" y1="78" x2="104" y2="78" stroke="rgba(255,255,255,0.6)" strokeWidth="2" strokeLinecap="round" />
          <line x1="84" y1="86" x2="100" y2="86" stroke="rgba(255,255,255,0.3)" strokeWidth="2" strokeLinecap="round" />
          <rect x="48" y="100" width="58" height="6" rx="3" fill="rgba(255,255,255,0.15)" />
        </g>

        <g className={styles.adsCreativeCycle2}>
          <rect x="52" y="98" width="68" height="42" rx="6" fill="rgba(15,23,42,0.85)" stroke="#7B68EE" strokeWidth="1.2" />
          <rect x="58" y="104" width="22" height="18" rx="3" fill="#7B68EE" fillOpacity="0.6" />
          <line x1="86" y1="106" x2="112" y2="106" stroke="rgba(255,255,255,0.6)" strokeWidth="2" strokeLinecap="round" />
          <line x1="86" y1="114" x2="106" y2="114" stroke="rgba(255,255,255,0.3)" strokeWidth="2" strokeLinecap="round" />
          <rect x="58" y="128" width="56" height="6" rx="3" fill="#10b981" fillOpacity="0.4" />
        </g>

        {/* Center: Precision Audience Target Crosshairs */}
        <circle cx="160" cy="105" r="28" fill="none" stroke="rgba(255,255,255,0.1)" strokeWidth="1" strokeDasharray="3 3" />
        <circle cx="160" cy="105" r="16" fill="rgba(107,70,193,0.15)" stroke="#7B68EE" strokeWidth="1.2" />
        <circle cx="160" cy="105" r="4" fill="#7B68EE" />

        {/* Retargeting Radar Pulse Ring */}
        <circle cx="160" cy="105" r="12" fill="none" stroke="#4F86F7" className={styles.adsRetargetPulse} />

        {/* Rotating Crosshair Arms */}
        <g className={styles.adsCrosshair}>
          <line x1="160" y1="72" x2="160" y2="86" stroke="#4F86F7" strokeWidth="1.5" strokeLinecap="round" />
          <line x1="160" y1="124" x2="160" y2="138" stroke="#4F86F7" strokeWidth="1.5" strokeLinecap="round" />
          <line x1="127" y1="105" x2="141" y2="105" stroke="#4F86F7" strokeWidth="1.5" strokeLinecap="round" />
          <line x1="179" y1="105" x2="193" y2="105" stroke="#4F86F7" strokeWidth="1.5" strokeLinecap="round" />
        </g>

        {/* Right Side: Conversion Destination Goal Target */}
        <rect x="236" y="80" width="46" height="50" rx="8" fill="rgba(16,185,129,0.12)" stroke="#10b981" strokeWidth="1.2" />
        <circle cx="259" cy="98" r="9" fill="#10b981" fillOpacity="0.25" stroke="#10b981" strokeWidth="1.2" />
        <path d="M256 98 L258 100 L263 95" stroke="#10b981" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round" />
        <rect x="244" y="116" width="30" height="6" rx="3" fill="rgba(255,255,255,0.3)" />
      </svg>
    </div>
  );
}
