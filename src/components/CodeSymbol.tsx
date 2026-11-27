import React from 'react';

interface CodeSymbolProps {
  className?: string;
}

/**
 * Modern minimal geometric code (< / >) symbol in crisp monochrome strokes.
 */
export function CodeSymbol({ className = '' }: CodeSymbolProps) {
  return (
    <svg
      viewBox="0 0 48 48"
      fill="none"
      xmlns="http://www.w3.org/2000/svg"
      className={`block ${className}`}
      aria-hidden="true"
    >
      {/* Chamfered architectural outer frame */}
      <path
        d="M11 4H37L44 11V37L37 44H11L4 37V11L11 4Z"
        stroke="#0a0a0a"
        strokeWidth="1.25"
      />
      {/* Left code bracket < */}
      <path
        d="M18.5 17.5L12 24L18.5 30.5"
        stroke="#0a0a0a"
        strokeWidth="1.65"
        strokeLinecap="square"
        strokeLinejoin="miter"
      />
      {/* Center slash / */}
      <path
        d="M26.5 15.5L21.5 32.5"
        stroke="#0a0a0a"
        strokeWidth="1.45"
        strokeLinecap="square"
      />
      {/* Right code bracket > */}
      <path
        d="M29.5 17.5L36 24L29.5 30.5"
        stroke="#0a0a0a"
        strokeWidth="1.65"
        strokeLinecap="square"
        strokeLinejoin="miter"
      />
    </svg>
  );
}
