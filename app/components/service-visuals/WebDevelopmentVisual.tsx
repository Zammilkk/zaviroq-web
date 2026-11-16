"use client";

import React from 'react';
import styles from './ServiceVisuals.module.css';

export default function WebDevelopmentVisual() {
  return (
    <div 
      className={styles.visualCard}
      role="img"
      aria-label="Interactive illustration of web development, source code engineering, terminal deployment, and distributed cloud node connectivity"
    >
      <svg
        className={styles.svgCanvas}
        viewBox="0 0 320 200"
        fill="none"
        xmlns="http://www.w3.org/2000/svg"
        aria-hidden="true"
      >
        <defs>
          <linearGradient id="devGradBg" x1="0" y1="0" x2="320" y2="200" gradientUnits="userSpaceOnUse">
            <stop stopColor="#3182CE" stopOpacity="0.22" />
            <stop offset="1" stopColor="#6B46C1" stopOpacity="0.1" />
          </linearGradient>
        </defs>

        {/* Outer IDE Window */}
        <rect x="25" y="25" width="270" height="150" rx="12" fill="url(#devGradBg)" stroke="rgba(255,255,255,0.12)" strokeWidth="1.2" />

        {/* IDE Top Tab Bar */}
        <line x1="25" y1="52" x2="295" y2="52" stroke="rgba(255,255,255,0.1)" strokeWidth="1" />
        <circle cx="42" cy="38" r="3.5" fill="#ec4899" fillOpacity="0.8" />
        <circle cx="54" cy="38" r="3.5" fill="#f59e0b" fillOpacity="0.8" />
        <circle cx="66" cy="38" r="3.5" fill="#10b981" fillOpacity="0.8" />

        {/* File Tabs */}
        <rect x="82" y="32" width="62" height="15" rx="4" fill="rgba(255,255,255,0.08)" />
        <line x1="90" y1="39.5" x2="132" y2="39.5" stroke="#7B68EE" strokeWidth="2" strokeLinecap="round" />
        <rect x="148" y="32" width="56" height="15" rx="4" fill="rgba(255,255,255,0.03)" />
        <line x1="156" y1="39.5" x2="192" y2="39.5" stroke="rgba(255,255,255,0.3)" strokeWidth="2" strokeLinecap="round" />

        {/* Left Side: Code Editor Lines */}
        {/* Line 1: import */}
        <rect x="42" y="66" width="28" height="6" rx="2" fill="#ec4899" />
        <rect x="74" y="66" width="38" height="6" rx="2" fill="#4F86F7" />
        <rect x="116" y="66" width="22" height="6" rx="2" fill="rgba(255,255,255,0.4)" />

        {/* Line 2: component export */}
        <rect x="42" y="80" width="34" height="6" rx="2" fill="#7B68EE" />
        <rect x="80" y="80" width="46" height="6" rx="2" fill="#10b981" />
        <rect x="130" y="80" width="16" height="6" rx="2" fill="rgba(255,255,255,0.5)" />

        {/* Line 3: nested logic */}
        <rect x="52" y="94" width="20" height="6" rx="2" fill="#3182CE" />
        <rect x="76" y="94" width="54" height="6" rx="2" fill="rgba(255,255,255,0.3)" />

        {/* Line 4: JSX element with Blinking Cursor */}
        <rect x="52" y="108" width="42" height="6" rx="2" fill="#f59e0b" />
        <rect x="98" y="108" width="28" height="6" rx="2" fill="#7B68EE" />
        {/* Cursor */}
        <line x1="130" y1="106" x2="130" y2="116" stroke="#FFFFFF" strokeWidth="2" className={styles.devCursor} />

        {/* Line 5: Closing tag */}
        <rect x="42" y="122" width="24" height="6" rx="2" fill="#ec4899" />

        {/* Line 6: Terminal status bar */}
        <rect x="36" y="142" width="128" height="20" rx="6" fill="rgba(11,10,20,0.6)" stroke="rgba(255,255,255,0.08)" />
        <circle cx="48" cy="152" r="3" fill="#10b981" className={styles.devNodePulse} />
        <line x1="58" y1="152" x2="108" y2="152" stroke="rgba(255,255,255,0.4)" strokeWidth="2" strokeLinecap="round" />
        <line x1="114" y1="152" x2="148" y2="152" stroke="#4F86F7" strokeWidth="2" strokeLinecap="round" />

        {/* Right Side: Distributed Edge Cloud Architecture */}
        <rect x="180" y="66" width="94" height="96" rx="8" fill="rgba(11,10,20,0.5)" stroke="rgba(255,255,255,0.08)" />
        
        {/* Cloud Edge Gateway */}
        <circle cx="227" cy="86" r="10" fill="#6B46C1" stroke="#7B68EE" strokeWidth="1.2" className={styles.devNodePulse} />
        <circle cx="204" cy="132" r="8" fill="#3182CE" stroke="#4F86F7" strokeWidth="1.2" />
        <circle cx="250" cy="132" r="8" fill="#10b981" stroke="#10b981" strokeWidth="1.2" />

        {/* Connected Data Pathways with Streaming Packets */}
        <path d="M227 96 L204 124" stroke="#4F86F7" strokeWidth="1.5" className={styles.devDataStream} />
        <path d="M227 96 L250 124" stroke="#7B68EE" strokeWidth="1.5" className={styles.devDataStream} />
        <path d="M204 132 L250 132" stroke="rgba(255,255,255,0.2)" strokeWidth="1" strokeDasharray="3 3" />

        {/* Cloud Gateway Emblem */}
        <path d="M222 86 Q 224 81, 227 82 Q 232 80, 233 86 Z" fill="#FFFFFF" fillOpacity="0.9" />
      </svg>
    </div>
  );
}
