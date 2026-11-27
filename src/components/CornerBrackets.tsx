import React from 'react';

interface CornerBracketsProps {
  children: React.ReactNode;
  className?: string;
  bracketSize?: 'sm' | 'md' | 'lg';
  strokeClassName?: string;
}

const SIZE_MAP = {
  sm: 'w-2.5 h-2.5',
  md: 'w-3.5 h-3.5',
  lg: 'w-4 h-4 sm:w-5 sm:h-5',
};

export function CornerBrackets({
  children,
  className = '',
  bracketSize = 'md',
  strokeClassName = 'border-[#0a0a0a]',
}: CornerBracketsProps) {
  const size = SIZE_MAP[bracketSize];

  return (
    <div className={`relative ${className}`}>
      {/* Top-left L-bracket */}
      <span
        aria-hidden="true"
        className={`pointer-events-none absolute top-0 left-0 border-t border-l ${size} ${strokeClassName}`}
      />
      {/* Top-right L-bracket */}
      <span
        aria-hidden="true"
        className={`pointer-events-none absolute top-0 right-0 border-t border-r ${size} ${strokeClassName}`}
      />
      {/* Bottom-left L-bracket */}
      <span
        aria-hidden="true"
        className={`pointer-events-none absolute bottom-0 left-0 border-b border-l ${size} ${strokeClassName}`}
      />
      {/* Bottom-right L-bracket */}
      <span
        aria-hidden="true"
        className={`pointer-events-none absolute bottom-0 right-0 border-b border-r ${size} ${strokeClassName}`}
      />
      {children}
    </div>
  );
}
