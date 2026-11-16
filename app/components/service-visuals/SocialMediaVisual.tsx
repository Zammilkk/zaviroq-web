"use client";

import React from 'react';
import styles from './ServiceVisuals.module.css';

export default function SocialMediaVisual() {
  return (
    <div 
      className={styles.visualCard}
      role="img"
      aria-label="Interactive illustration of social media marketing, content creation, reel production waveforms, and community engagement reactions"
    >
      <svg
        className={styles.svgCanvas}
        viewBox="0 0 320 200"
        fill="none"
        xmlns="http://www.w3.org/2000/svg"
        aria-hidden="true"
      >
        <defs>
          <linearGradient id="smGradBg" x1="0" y1="0" x2="320" y2="200" gradientUnits="userSpaceOnUse">
            <stop stopColor="#ec4899" stopOpacity="0.16" />
            <stop offset="0.5" stopColor="#6B46C1" stopOpacity="0.14" />
            <stop offset="1" stopColor="#3182CE" stopOpacity="0.1" />
          </linearGradient>
          <linearGradient id="smStoryGrad" x1="0" y1="0" x2="1" y2="1">
            <stop stopColor="#f59e0b" />
            <stop offset="0.5" stopColor="#ec4899" />
            <stop offset="1" stopColor="#7B68EE" />
          </linearGradient>
        </defs>

        {/* Outer Panel */}
        <rect x="25" y="25" width="270" height="150" rx="12" fill="url(#smGradBg)" stroke="rgba(255,255,255,0.1)" strokeWidth="1.2" />

        {/* Central Mobile Screen Silhouette */}
        <rect x="110" y="34" width="100" height="134" rx="14" fill="rgba(11,10,20,0.85)" stroke="rgba(255,255,255,0.15)" strokeWidth="1.2" />
        {/* Notch */}
        <rect x="145" y="38" width="30" height="4" rx="2" fill="rgba(255,255,255,0.2)" />

        {/* Top Story Avatars Row */}
        <circle cx="132" cy="56" r="10" stroke="url(#smStoryGrad)" strokeWidth="1.5" className={styles.socialStoryRing} />
        <circle cx="132" cy="56" r="7" fill="#6B46C1" />
        
        <circle cx="160" cy="56" r="10" stroke="url(#smStoryGrad)" strokeWidth="1.5" className={styles.socialStoryRing} />
        <circle cx="160" cy="56" r="7" fill="#3182CE" />

        <circle cx="188" cy="56" r="10" stroke="url(#smStoryGrad)" strokeWidth="1.5" className={styles.socialStoryRing} />
        <circle cx="188" cy="56" r="7" fill="#ec4899" />

        {/* Feed Video / Reel Visual Area */}
        <rect x="120" y="74" width="80" height="66" rx="8" fill="rgba(255,255,255,0.05)" stroke="rgba(255,255,255,0.08)" />
        
        {/* Play Icon / Center Emblem */}
        <polygon points="156,98 156,112 168,105" fill="#FFFFFF" fillOpacity="0.85" />

        {/* Bottom Soundwave / Reel Audio Frequency Oscillation */}
        <g className={styles.socialWaveform}>
          <line x1="126" y1="128" x2="126" y2="120" stroke="#7B68EE" strokeWidth="2" strokeLinecap="round" />
          <line x1="132" y1="128" x2="132" y2="114" stroke="#ec4899" strokeWidth="2" strokeLinecap="round" />
          <line x1="138" y1="128" x2="138" y2="122" stroke="#3182CE" strokeWidth="2" strokeLinecap="round" />
          <line x1="144" y1="128" x2="144" y2="116" stroke="#7B68EE" strokeWidth="2" strokeLinecap="round" />
          <line x1="150" y1="128" x2="150" y2="124" stroke="#10b981" strokeWidth="2" strokeLinecap="round" />
          <line x1="156" y1="128" x2="156" y2="112" stroke="#f59e0b" strokeWidth="2" strokeLinecap="round" />
          <line x1="162" y1="128" x2="162" y2="122" stroke="#ec4899" strokeWidth="2" strokeLinecap="round" />
          <line x1="168" y1="128" x2="168" y2="118" stroke="#3182CE" strokeWidth="2" strokeLinecap="round" />
          <line x1="174" y1="128" x2="174" y2="124" stroke="#7B68EE" strokeWidth="2" strokeLinecap="round" />
          <line x1="180" y1="128" x2="180" y2="114" stroke="#ec4899" strokeWidth="2" strokeLinecap="round" />
          <line x1="186" y1="128" x2="186" y2="122" stroke="#10b981" strokeWidth="2" strokeLinecap="round" />
          <line x1="192" y1="128" x2="192" y2="116" stroke="#7B68EE" strokeWidth="2" strokeLinecap="round" />
        </g>

        {/* Caption Wireframe */}
        <rect x="120" y="148" width="52" height="4" rx="2" fill="rgba(255,255,255,0.4)" />
        <rect x="120" y="156" width="36" height="4" rx="2" fill="rgba(255,255,255,0.2)" />

        {/* Floating Engagement Reactions (Pure iconography, ZERO counts/numbers) */}
        {/* Heart 1 */}
        <g className={styles.socialFloatHeart1}>
          <path d="M225 105 C225 98, 235 98, 238 103 C241 98, 251 98, 251 105 C251 113, 238 120, 238 120 C238 120, 225 113, 225 105 Z" fill="#ec4899" />
        </g>

        {/* Heart 2 */}
        <g className={styles.socialFloatHeart2}>
          <path d="M72 115 C72 109, 80 109, 83 113 C86 109, 94 109, 94 115 C94 121, 83 127, 83 127 C83 127, 72 121, 72 115 Z" fill="#ec4899" fillOpacity="0.85" />
        </g>

        {/* Share Icon */}
        <g className={styles.socialFloatShare}>
          <path d="M232 75 L246 82 L232 89 L236 83 L232 75 Z" fill="#4F86F7" />
          <path d="M246 82 L236 83 C230 84, 226 90, 226 98" fill="none" stroke="#4F86F7" strokeWidth="1.5" strokeLinecap="round" />
        </g>
      </svg>
    </div>
  );
}
