"use client";

import React from 'react';
import styles from './ServiceVisuals.module.css';

export default function AiAutomationVisual() {
  return (
    <div 
      className={styles.visualCard}
      role="img"
      aria-label="Interactive illustration of artificial intelligence automation, neural network synapses, intelligent workflow orchestration, and automated event triggers"
    >
      <svg
        className={styles.svgCanvas}
        viewBox="0 0 320 200"
        fill="none"
        xmlns="http://www.w3.org/2000/svg"
        aria-hidden="true"
      >
        <defs>
          <linearGradient id="aiGradBg" x1="0" y1="0" x2="320" y2="200" gradientUnits="userSpaceOnUse">
            <stop stopColor="#6B46C1" stopOpacity="0.25" />
            <stop offset="0.6" stopColor="#3182CE" stopOpacity="0.12" />
            <stop offset="1" stopColor="#06b6d4" stopOpacity="0.1" />
          </linearGradient>
          <linearGradient id="aiCoreGrad" x1="140" y1="85" x2="180" y2="125" gradientUnits="userSpaceOnUse">
            <stop stopColor="#7B68EE" />
            <stop offset="1" stopColor="#06b6d4" />
          </linearGradient>
        </defs>

        {/* Outer Panel */}
        <rect x="25" y="25" width="270" height="150" rx="12" fill="url(#aiGradBg)" stroke="rgba(255,255,255,0.12)" strokeWidth="1.2" />

        {/* Neural Network Synaptic Pathways */}
        <path d="M70 70 L160 105" stroke="#3182CE" strokeWidth="1.5" className={styles.aiSynapsePulse} />
        <path d="M70 140 L160 105" stroke="#7B68EE" strokeWidth="1.5" className={styles.aiSynapsePulse} />
        <path d="M160 105 L250 65" stroke="#06b6d4" strokeWidth="1.5" className={styles.aiSynapsePulse} />
        <path d="M160 105 L250 145" stroke="#10b981" strokeWidth="1.5" className={styles.aiSynapsePulse} />
        <path d="M70 105 L160 105" stroke="rgba(255,255,255,0.2)" strokeWidth="1.2" strokeDasharray="3 3" />

        {/* Input Nodes (Left) */}
        <circle cx="70" cy="70" r="8" fill="#3182CE" stroke="#4F86F7" strokeWidth="1.5" />
        <circle cx="70" cy="105" r="6" fill="#6B46C1" stroke="#7B68EE" strokeWidth="1.5" />
        <circle cx="70" cy="140" r="8" fill="#7B68EE" stroke="#A259FF" strokeWidth="1.5" />

        {/* Central Neural Core / Cognitive Processing Unit */}
        <circle cx="160" cy="105" r="24" fill="none" stroke="rgba(123,104,238,0.3)" strokeWidth="1" strokeDasharray="4 4" className={styles.aiNodeOrbit} />
        <circle cx="160" cy="105" r="16" fill="url(#aiCoreGrad)" stroke="#FFFFFF" strokeWidth="1.5" className={styles.aiCorePulse} />
        
        {/* Core Circuit Spark */}
        <path d="M156 101 L162 101 L158 106 L164 106 L157 112 L159 107 L155 107 Z" fill="#FFFFFF" />

        {/* Right Automation Nodes (Workflow Orchestration) */}
        {/* Output Node 1 (API webhook / action node) */}
        <rect x="238" y="53" width="24" height="24" rx="6" fill="rgba(6,182,212,0.2)" stroke="#06b6d4" strokeWidth="1.5" />
        <path d="M246 65 L250 69 L256 61" stroke="#06b6d4" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round" />

        {/* Output Node 2 (Automated Intelligence Node) */}
        <rect x="238" y="133" width="24" height="24" rx="6" fill="rgba(16,185,129,0.2)" stroke="#10b981" strokeWidth="1.5" />
        <circle cx="250" cy="145" r="4" fill="#10b981" />

        {/* Floating Rotating Gear / Automation Logic */}
        <g className={styles.aiGearRotate}>
          <circle cx="220" cy="80" r="8" fill="none" stroke="#7B68EE" strokeWidth="2" strokeDasharray="3 3" />
          <circle cx="220" cy="80" r="3" fill="#7B68EE" />
        </g>

        {/* Trigger Pulse Beacon (Bottom Left) */}
        <rect x="42" y="42" width="44" height="14" rx="4" fill="rgba(255,255,255,0.06)" />
        <circle cx="50" cy="49" r="2.5" fill="#10b981" />
        <line x1="56" y1="49" x2="80" y2="49" stroke="rgba(255,255,255,0.4)" strokeWidth="1.5" strokeLinecap="round" />
      </svg>
    </div>
  );
}
