import React from 'react';

interface PixelMosaicProps {
  className?: string;
}

/**
 * Custom geometric pixel-mosaic "SE" emblem positioned adjacent to the main headline.
 * Rendered as crisp vector rectangles on a pure transparent field.
 */
const MATRIX: number[][] = [
  [1, 1, 1, 1, 0, 1, 1, 1, 1],
  [1, 0, 0, 0, 0, 1, 0, 0, 0],
  [1, 0, 0, 0, 0, 1, 0, 0, 0],
  [1, 1, 1, 1, 0, 1, 1, 1, 0],
  [0, 0, 0, 1, 0, 1, 0, 0, 0],
  [0, 0, 0, 1, 0, 1, 0, 0, 0],
  [1, 1, 1, 1, 0, 1, 1, 1, 1],
];

export function PixelMosaic({ className = '' }: PixelMosaicProps) {
  const cell = 12;
  const cols = MATRIX[0].length;
  const rows = MATRIX.length;
  const width = cols * cell;
  const height = rows * cell;

  return (
    <div className={`shrink-0 select-none ${className}`}>
      <svg
        viewBox={`0 0 ${width} ${height}`}
        className="block w-full h-full"
        shapeRendering="crispEdges"
        fill="none"
        xmlns="http://www.w3.org/2000/svg"
        role="img"
        aria-label="SE"
      >
        {MATRIX.map((row, rIdx) =>
          row.map((val, cIdx) =>
            val === 1 ? (
              <rect
                key={`${rIdx}-${cIdx}`}
                x={cIdx * cell}
                y={rIdx * cell}
                width={cell}
                height={cell}
                fill="#0a0a0a"
              />
            ) : null
          )
        )}
      </svg>
    </div>
  );
}
