import React from 'react';

interface WireframeGlobeProps {
  className?: string;
}

/**
 * Minimal architectural wireframe globe illustration in crisp monochrome strokes.
 */
export function WireframeGlobe({ className = '' }: WireframeGlobeProps) {
  return (
    <svg
      viewBox="0 0 80 80"
      fill="none"
      xmlns="http://www.w3.org/2000/svg"
      className={`block ${className}`}
      aria-hidden="true"
    >
      {/* Outer sphere perimeter */}
      <circle cx="40" cy="40" r="34" stroke="#0a0a0a" strokeWidth="1.15" />

      {/* Vertical meridians */}
      <line x1="40" y1="6" x2="40" y2="74" stroke="#0a0a0a" strokeWidth="0.9" />
      <ellipse cx="40" cy="40" rx="13" ry="34" stroke="#0a0a0a" strokeWidth="0.9" />
      <ellipse cx="40" cy="40" rx="25" ry="34" stroke="#0a0a0a" strokeWidth="0.9" />

      {/* Horizontal parallels */}
      <line x1="6" y1="40" x2="74" y2="40" stroke="#0a0a0a" strokeWidth="0.9" />
      <path
        d="M10.5 23.5C20 27.2 30 29 40 29C50 29 60 27.2 69.5 23.5"
        stroke="#0a0a0a"
        strokeWidth="0.9"
      />
      <path
        d="M10.5 56.5C20 52.8 30 51 40 51C50 51 60 52.8 69.5 56.5"
        stroke="#0a0a0a"
        strokeWidth="0.9"
      />
      <path
        d="M21 12.2C27 14.5 33.4 15.6 40 15.6C46.6 15.6 53 14.5 59 12.2"
        stroke="#0a0a0a"
        strokeWidth="0.85"
      />
      <path
        d="M21 67.8C27 65.5 33.4 64.4 40 64.4C46.6 64.4 53 65.5 59 67.8"
        stroke="#0a0a0a"
        strokeWidth="0.85"
      />

      {/* Subtle polar axis ticks */}
      <line x1="40" y1="2" x2="40" y2="5.5" stroke="#0a0a0a" strokeWidth="1" />
      <line x1="40" y1="74.5" x2="40" y2="78" stroke="#0a0a0a" strokeWidth="1" />
    </svg>
  );
}
