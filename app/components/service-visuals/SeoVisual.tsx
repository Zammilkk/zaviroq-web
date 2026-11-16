"use client";

import React from 'react';
import styles from './ServiceVisuals.module.css';

export default function SeoVisual() {
  return (
    <div 
      className={styles.visualCard}
      role="img"
      aria-label="Interactive illustration of search engine optimization, sitemap node hierarchy, crawler scanning, and organic search indexing"
    >
      <svg
        className={styles.svgCanvas}
        viewBox="0 0 320 200"
        fill="none"
        xmlns="http://www.w3.org/2000/svg"
        aria-hidden="true"
      >
        <defs>
          <linearGradient id="seoGradBg" x1="0" y1="0" x2="320" y2="200" gradientUnits="userSpaceOnUse">
            <stop stopColor="#3182CE" stopOpacity="0.2" />
            <stop offset="1" stopColor="#6B46C1" stopOpacity="0.08" />
          </linearGradient>
          <linearGradient id="seoScanGrad" x1="0" y1="0" x2="0" y2="40" gradientUnits="userSpaceOnUse">
            <stop stopColor="#4F86F7" stopOpacity="0" />
            <stop offset="0.5" stopColor="#4F86F7" stopOpacity="0.5" />
            <stop offset="1" stopColor="#7B68EE" stopOpacity="0" />
          </linearGradient>
          <linearGradient id="seoRankBeam" x1="0" y1="180" x2="0" y2="70" gradientUnits="userSpaceOnUse">
            <stop stopColor="#10b981" stopOpacity="0.1" />
            <stop offset="1" stopColor="#10b981" stopOpacity="0.6" />
          </linearGradient>
        </defs>

        {/* Outer Panel */}
        <rect x="25" y="25" width="270" height="150" rx="12" fill="url(#seoGradBg)" stroke="rgba(255,255,255,0.12)" strokeWidth="1.2" />

        {/* Search Query Bar */}
        <rect x="42" y="38" width="236" height="26" rx="13" fill="rgba(255,255,255,0.06)" stroke="rgba(255,255,255,0.16)" strokeWidth="1" />
        <circle cx="58" cy="51" r="5" stroke="#7B68EE" strokeWidth="1.5" />
        <line x1="62" y1="55" x2="68" y2="61" stroke="#7B68EE" strokeWidth="1.5" strokeLinecap="round" />
        {/* Abstract Search Term Placeholder */}
        <rect x="76" y="48" width="85" height="6" rx="3" fill="#4F86F7" fillOpacity="0.8" />
        {/* Filter Badges */}
        <rect x="220" y="45" width="46" height="12" rx="6" fill="rgba(123,104,238,0.25)" />

        {/* Left Side: Organic Ascending Curve (Abstract Ranking Ascent, ZERO numbers) */}
        <path d="M45 155 Q 75 145, 95 125 T 145 85" fill="none" stroke="#4F86F7" strokeWidth="2" strokeLinecap="round" />
        <path d="M45 155 Q 75 145, 95 125 T 145 85 L 145 160 L 45 160 Z" fill="url(#seoRankBeam)" opacity="0.35" />
        
        {/* Pulsing Ascension Signals */}
        <g className={styles.seoSignalWave}>
          <polygon points="145,74 140,82 150,82" fill="#10b981" />
          <polygon points="95,114 91,120 99,120" fill="#4F86F7" />
        </g>

        {/* Center/Right: Crawling Tree / Sitemap Architecture */}
        {/* Root Node */}
        <rect x="180" y="78" width="34" height="16" rx="4" fill="#6B46C1" className={styles.seoPulseNode1} />
        {/* Connectors */}
        <line x1="197" y1="94" x2="197" y2="108" stroke="rgba(255,255,255,0.2)" strokeWidth="1.2" />
        <line x1="172" y1="108" x2="252" y2="108" stroke="rgba(255,255,255,0.2)" strokeWidth="1.2" />
        <line x1="172" y1="108" x2="172" y2="118" stroke="rgba(255,255,255,0.2)" strokeWidth="1.2" />
        <line x1="212" y1="108" x2="212" y2="118" stroke="rgba(255,255,255,0.2)" strokeWidth="1.2" />
        <line x1="252" y1="108" x2="252" y2="118" stroke="rgba(255,255,255,0.2)" strokeWidth="1.2" />

        {/* Child Nodes */}
        <rect x="156" y="118" width="32" height="14" rx="3" fill="#3182CE" className={styles.seoPulseNode2} />
        <rect x="196" y="118" width="32" height="14" rx="3" fill="#3182CE" className={styles.seoPulseNode3} />
        <rect x="236" y="118" width="32" height="14" rx="3" fill="#10b981" className={styles.seoPulseNode1} />

        {/* Structured Data Document Scan Grid */}
        <rect x="156" y="142" width="112" height="24" rx="4" fill="rgba(255,255,255,0.04)" stroke="rgba(255,255,255,0.08)" />
        <line x1="166" y1="150" x2="220" y2="150" stroke="rgba(255,255,255,0.3)" strokeWidth="2" strokeLinecap="round" />
        <line x1="166" y1="158" x2="245" y2="158" stroke="rgba(255,255,255,0.2)" strokeWidth="2" strokeLinecap="round" />
        
        {/* Verification Checkmark (Quality Indexing) */}
        <circle cx="256" cy="154" r="5" fill="#10b981" fillOpacity="0.2" stroke="#10b981" strokeWidth="1" />
        <path d="M253 154 L255 156 L259 152" stroke="#10b981" strokeWidth="1.2" strokeLinecap="round" strokeLinejoin="round" />

        {/* Crawler Scanning Beam Overlay */}
        <g className={styles.seoScanBeam}>
          <rect x="150" y="80" width="124" height="20" fill="url(#seoScanGrad)" />
          <line x1="150" y1="100" x2="274" y2="100" stroke="#7B68EE" strokeWidth="1.5" strokeOpacity="0.8" />
        </g>
      </svg>
    </div>
  );
}
