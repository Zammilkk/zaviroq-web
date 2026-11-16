"use client";

import React from 'react';
import styles from './ServiceVisuals.module.css';

export default function BrandingVisual() {
  return (
    <div 
      className={styles.visualCard}
      role="img"
      aria-label="Interactive illustration of branding and identity systems, vector bezier craftsmanship, geometric logo alignment grids, and color palette tokens"
    >
      <svg
        className={styles.svgCanvas}
        viewBox="0 0 320 200"
        fill="none"
        xmlns="http://www.w3.org/2000/svg"
        aria-hidden="true"
      >
        <defs>
          <linearGradient id="brandGradBg" x1="0" y1="0" x2="320" y2="200" gradientUnits="userSpaceOnUse">
            <stop stopColor="#6B46C1" stopOpacity="0.22" />
            <stop offset="1" stopColor="#ec4899" stopOpacity="0.08" />
          </linearGradient>
          <linearGradient id="brandMarkGrad" x1="120" y1="60" x2="200" y2="140" gradientUnits="userSpaceOnUse">
            <stop stopColor="#7B68EE" />
            <stop offset="0.5" stopColor="#4F86F7" />
            <stop offset="1" stopColor="#ec4899" />
          </linearGradient>
        </defs>

        {/* Outer Panel */}
        <rect x="25" y="25" width="270" height="150" rx="12" fill="url(#brandGradBg)" stroke="rgba(255,255,255,0.12)" strokeWidth="1.2" />

        {/* Geometric Alignment Guides & Golden Ratio Circles (Background) */}
        <g className={styles.brandGridRotate}>
          <circle cx="160" cy="105" r="48" fill="none" stroke="rgba(123,104,238,0.25)" strokeWidth="1" strokeDasharray="3 3" />
          <circle cx="160" cy="105" r="32" fill="none" stroke="rgba(79,134,247,0.2)" strokeWidth="1" strokeDasharray="2 2" />
          <line x1="160" y1="45" x2="160" y2="165" stroke="rgba(255,255,255,0.12)" strokeWidth="1" strokeDasharray="4 4" />
          <line x1="100" y1="105" x2="220" y2="105" stroke="rgba(255,255,255,0.12)" strokeWidth="1" strokeDasharray="4 4" />
          <line x1="115" y1="60" x2="205" y2="150" stroke="rgba(255,255,255,0.08)" strokeWidth="1" strokeDasharray="4 4" />
        </g>

        {/* Central Geometric Brand Monogram / Identity Symbol */}
        <path
          d="M135 130 L160 70 L185 130 L160 112 Z"
          fill="url(#brandMarkGrad)"
          stroke="#FFFFFF"
          strokeWidth="1.2"
          strokeLinejoin="round"
        />

        {/* Vector Bézier Curve & Anchor Nodes */}
        <path d="M120 120 C 135 80, 185 80, 200 120" fill="none" stroke="#7B68EE" strokeWidth="2" />
        
        {/* Anchor Points */}
        <rect x="117" y="117" width="6" height="6" fill="#FFFFFF" stroke="#6B46C1" strokeWidth="1" />
        <rect x="197" y="117" width="6" height="6" fill="#FFFFFF" stroke="#6B46C1" strokeWidth="1" />
        
        {/* Bézier Handle Bar */}
        <line x1="135" y1="80" x2="185" y2="80" stroke="#4F86F7" strokeWidth="1" strokeDasharray="2 2" />
        <circle cx="135" cy="80" r="3" fill="#4F86F7" />
        <circle cx="185" cy="80" r="3" fill="#4F86F7" />

        {/* Animated Vector Pen Tool */}
        <g className={styles.brandPen}>
          <path d="M160 70 L172 52 L178 58 L160 70 Z" fill="#FFFFFF" stroke="#3182CE" strokeWidth="1" />
          <line x1="172" y1="52" x2="186" y2="38" stroke="#3182CE" strokeWidth="2.5" strokeLinecap="round" />
          <circle cx="160" cy="70" r="1.5" fill="#3182CE" />
        </g>

        {/* Left Side: Brand Hierarchy Scale Bars */}
        <rect x="42" y="55" width="46" height="8" rx="3" fill="#FFFFFF" fillOpacity="0.8" />
        <rect x="42" y="68" width="34" height="5" rx="2.5" fill="rgba(255,255,255,0.4)" />
        <rect x="42" y="78" width="40" height="5" rx="2.5" fill="rgba(255,255,255,0.25)" />

        {/* Right Side: Rotating Brand Token Swatches */}
        <g className={styles.brandPaletteRotate}>
          <circle cx="250" cy="75" r="7" fill="#6B46C1" stroke="rgba(255,255,255,0.3)" strokeWidth="1" />
          <circle cx="266" cy="88" r="7" fill="#3182CE" stroke="rgba(255,255,255,0.3)" strokeWidth="1" />
          <circle cx="260" cy="110" r="7" fill="#ec4899" stroke="rgba(255,255,255,0.3)" strokeWidth="1" />
          <circle cx="242" cy="120" r="7" fill="#f59e0b" stroke="rgba(255,255,255,0.3)" strokeWidth="1" />
          <circle cx="232" cy="98" r="7" fill="#10b981" stroke="rgba(255,255,255,0.3)" strokeWidth="1" />
        </g>
      </svg>
    </div>
  );
}
