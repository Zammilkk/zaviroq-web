"use client";

import React from 'react';
import styles from './ServiceVisuals.module.css';

export default function WebsiteDesignVisual() {
  return (
    <div 
      className={styles.visualCard}
      role="img"
      aria-label="Interactive illustration of website design showing responsive viewport frames, component wireframes, and design system color swatches"
    >
      <svg
        className={styles.svgCanvas}
        viewBox="0 0 320 200"
        fill="none"
        xmlns="http://www.w3.org/2000/svg"
        aria-hidden="true"
      >
        <defs>
          <linearGradient id="wdGradWindow" x1="0" y1="0" x2="320" y2="200" gradientUnits="userSpaceOnUse">
            <stop stopColor="#6B46C1" stopOpacity="0.25" />
            <stop offset="1" stopColor="#3182CE" stopOpacity="0.08" />
          </linearGradient>
          <linearGradient id="wdAccentGrad" x1="40" y1="50" x2="160" y2="50" gradientUnits="userSpaceOnUse">
            <stop stopColor="#7B68EE" />
            <stop offset="1" stopColor="#4F86F7" />
          </linearGradient>
        </defs>

        {/* Browser Frame */}
        <rect x="25" y="25" width="270" height="150" rx="10" fill="url(#wdGradWindow)" stroke="rgba(255,255,255,0.14)" strokeWidth="1.2" />
        
        {/* Browser Top Bar */}
        <line x1="25" y1="52" x2="295" y2="52" stroke="rgba(255,255,255,0.1)" strokeWidth="1" />
        <circle cx="42" cy="38" r="4" fill="#ec4899" fillOpacity="0.8" />
        <circle cx="56" cy="38" r="4" fill="#f59e0b" fillOpacity="0.8" />
        <circle cx="70" cy="38" r="4" fill="#10b981" fillOpacity="0.8" />
        
        {/* Address Bar Wireframe */}
        <rect x="92" y="32" width="136" height="12" rx="6" fill="rgba(255,255,255,0.06)" />

        {/* Morphing Layout Elements */}
        <g className={styles.designLayoutMorph}>
          {/* Hero Section Wireframe */}
          <rect x="42" y="66" width="140" height="12" rx="4" fill="url(#wdAccentGrad)" />
          <rect x="42" y="85" width="90" height="6" rx="3" fill="rgba(255,255,255,0.3)" />
          <rect x="42" y="96" width="115" height="6" rx="3" fill="rgba(255,255,255,0.2)" />
          
          {/* CTA Button Placeholder */}
          <rect x="42" y="112" width="48" height="14" rx="7" fill="#4F86F7" fillOpacity="0.9" />

          {/* Card Layout Columns */}
          <rect x="42" y="136" width="68" height="26" rx="6" fill="rgba(255,255,255,0.06)" stroke="rgba(255,255,255,0.12)" strokeWidth="1" />
          <rect x="116" y="136" width="68" height="26" rx="6" fill="rgba(255,255,255,0.06)" stroke="rgba(255,255,255,0.12)" strokeWidth="1" />
        </g>

        {/* Right Preview Card / Mobile Device Wireframe */}
        <rect x="204" y="66" width="76" height="96" rx="8" fill="rgba(11,10,20,0.7)" stroke="#7B68EE" strokeWidth="1.2" strokeOpacity="0.6" />
        <rect x="214" y="76" width="56" height="32" rx="4" fill="rgba(123,104,238,0.18)" />
        <rect x="214" y="116" width="46" height="5" rx="2.5" fill="rgba(255,255,255,0.4)" />
        <rect x="214" y="126" width="36" height="5" rx="2.5" fill="rgba(255,255,255,0.2)" />
        <rect x="214" y="138" width="56" height="14" rx="4" fill="rgba(49,130,206,0.3)" />

        {/* Floating Design System Swatches */}
        <circle cx="168" cy="74" r="7" fill="#7B68EE" className={styles.designSwatch1} />
        <circle cx="188" cy="74" r="7" fill="#3182CE" className={styles.designSwatch2} />
        <circle cx="178" cy="94" r="7" fill="#06b6d4" className={styles.designSwatch3} />

        {/* Floating Design Pen Cursor */}
        <g className={styles.designCursor}>
          <path d="M125 90 L137 114 L131 116 L127 125 L121 123 L125 114 L119 110 Z" fill="#FFFFFF" stroke="#000000" strokeWidth="1" />
        </g>
      </svg>
    </div>
  );
}
