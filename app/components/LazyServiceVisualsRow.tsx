"use client";

import dynamic from 'next/dynamic';

const ServiceVisualsRow = dynamic(() => import('./ServiceVisualsRow'), {
  ssr: false,
  loading: () => (
    <div 
      style={{ 
        minHeight: '380px', 
        display: 'flex', 
        alignItems: 'center', 
        justifyContent: 'center',
        background: 'rgba(15, 23, 42, 0.2)',
        borderRadius: '16px',
        margin: '40px auto',
        maxWidth: '1400px'
      }} 
      aria-hidden="true" 
    />
  ),
});

export default function LazyServiceVisualsRow() {
  return <ServiceVisualsRow />;
}
