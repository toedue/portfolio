import React, { useEffect, useRef, useState } from 'react';

export const BG_IMAGE_1 = '/assets/aistudio/02_5e3a958b.jpg';
export const BG_IMAGE_2 = '/assets/aistudio/01_08e28372.jpg';

const SPOTLIGHT_R = 260;
const GRID_CELL = 48;

interface RevealLayerProps {
  cursorX: number;
  cursorY: number;
}

function RevealLayer({ cursorX, cursorY }: RevealLayerProps) {
  const canvasRef = useRef<HTMLCanvasElement | null>(null);
  const revealDivRef = useRef<HTMLDivElement | null>(null);

  useEffect(() => {
    const canvas = canvasRef.current;
    const revealDiv = revealDivRef.current;
    if (!canvas || !revealDiv) return;

    const width = window.innerWidth;
    const height = window.innerHeight;
    if (canvas.width !== width || canvas.height !== height) {
      canvas.width = width;
      canvas.height = height;
    }

    const ctx = canvas.getContext('2d');
    if (!ctx) return;

    ctx.clearRect(0, 0, canvas.width, canvas.height);

    const gradient = ctx.createRadialGradient(
      cursorX,
      cursorY,
      0,
      cursorX,
      cursorY,
      SPOTLIGHT_R
    );
    gradient.addColorStop(0, 'rgba(255,255,255,1)');
    gradient.addColorStop(0.4, 'rgba(255,255,255,1)');
    gradient.addColorStop(0.6, 'rgba(255,255,255,0.75)');
    gradient.addColorStop(0.75, 'rgba(255,255,255,0.4)');
    gradient.addColorStop(0.88, 'rgba(255,255,255,0.12)');
    gradient.addColorStop(1, 'rgba(255,255,255,0)');

    ctx.beginPath();
    ctx.arc(cursorX, cursorY, SPOTLIGHT_R, 0, Math.PI * 2);
    ctx.fillStyle = gradient;
    ctx.fill();

    const maskUrl = `url(${canvas.toDataURL()})`;
    const style = revealDiv.style as CSSStyleDeclaration & {
      webkitMaskImage?: string;
      webkitMaskSize?: string;
      webkitMaskRepeat?: string;
    };
    style.maskImage = maskUrl;
    style.webkitMaskImage = maskUrl;
    style.maskSize = '100% 100%';
    style.webkitMaskSize = '100% 100%';
    style.maskRepeat = 'no-repeat';
    style.webkitMaskRepeat = 'no-repeat';
  });

  return (
    <>
      <canvas
        ref={canvasRef}
        aria-hidden="true"
        className="hidden"
      />
      <div
        ref={revealDivRef}
        aria-hidden="true"
        className="absolute inset-0 w-full h-full bg-center bg-cover bg-no-repeat pointer-events-none"
        style={{
          backgroundImage: `url(${BG_IMAGE_2})`,
          maskSize: '100% 100%',
          WebkitMaskSize: '100% 100%',
        }}
      />
    </>
  );
}

export function BackgroundReveal() {
  const containerRef = useRef<HTMLDivElement | null>(null);
  const patternRef = useRef<SVGPatternElement | null>(null);

  const [isDesktop, setIsDesktop] = useState<boolean>(() =>
    typeof window !== 'undefined' ? window.matchMedia('(min-width: 768px)').matches : true
  );

  const initialX = typeof window !== 'undefined' ? window.innerWidth / 2 : 720;
  const initialY = typeof window !== 'undefined' ? window.innerHeight / 2 : 450;

  const mouseRef = useRef({ x: initialX, y: initialY });
  const smoothRef = useRef({ x: initialX, y: initialY });
  const gridOffsetRef = useRef({ x: 0, y: 0 });

  const [cursorPos, setCursorPos] = useState({ x: initialX, y: initialY });

  useEffect(() => {
    const mq = window.matchMedia('(min-width: 768px)');
    const handleChange = (e: MediaQueryListEvent) => setIsDesktop(e.matches);
    setIsDesktop(mq.matches);
    mq.addEventListener('change', handleChange);
    return () => mq.removeEventListener('change', handleChange);
  }, []);

  useEffect(() => {
    if (!isDesktop) return;

    const handleMouseMove = (e: MouseEvent) => {
      mouseRef.current = { x: e.clientX, y: e.clientY };
    };

    window.addEventListener('mousemove', handleMouseMove, { passive: true });

    let rafId = 0;
    const tick = () => {
      const mouse = mouseRef.current;
      const smooth = smoothRef.current;

      smooth.x += (mouse.x - smooth.x) * 0.1;
      smooth.y += (mouse.y - smooth.y) * 0.1;

      const container = containerRef.current;
      if (container) {
        const rect = container.getBoundingClientRect();
        if (rect.width > 0 && rect.height > 0) {
          const cx = (smooth.x - rect.left) / rect.width - 0.5;
          const cy = (smooth.y - rect.top) / rect.height - 0.5;

          const gridOffset = gridOffsetRef.current;
          gridOffset.x += (cx * 16 - gridOffset.x) * 0.06;
          gridOffset.y += (cy * 16 - gridOffset.y) * 0.06;

          if (patternRef.current) {
            patternRef.current.setAttribute('x', String(gridOffset.x));
            patternRef.current.setAttribute('y', String(gridOffset.y));
          }
        }
      }

      setCursorPos({ x: smooth.x, y: smooth.y });
      rafId = window.requestAnimationFrame(tick);
    };

    rafId = window.requestAnimationFrame(tick);

    return () => {
      window.removeEventListener('mousemove', handleMouseMove);
      window.cancelAnimationFrame(rafId);
    };
  }, [isDesktop]);

  if (!isDesktop) {
    return null;
  }

  return (
    <div
      ref={containerRef}
      aria-hidden="true"
      className="hidden md:block fixed inset-0 z-0 w-full h-full overflow-hidden pointer-events-none select-none"
    >
      {/* Base background image (BG_IMAGE_1) */}
      <div
        className="absolute inset-0 w-full h-full bg-center bg-cover bg-no-repeat"
        style={{ backgroundImage: `url(${BG_IMAGE_1})` }}
      />

      {/* Spotlight reveal layer (BG_IMAGE_2) */}
      <RevealLayer cursorX={cursorPos.x} cursorY={cursorPos.y} />

      {/* Inline SVG Grid Background */}
      <svg
        className="absolute inset-0 w-full h-full pointer-events-none"
        style={{ opacity: 0.1 }}
        xmlns="http://www.w3.org/2000/svg"
      >
        <defs>
          <pattern
            ref={patternRef}
            id="grid"
            width={GRID_CELL}
            height={GRID_CELL}
            patternUnits="userSpaceOnUse"
            x={gridOffsetRef.current.x}
            y={gridOffsetRef.current.y}
          >
            <path
              d="M 48 0 L 0 0 0 48"
              fill="none"
              stroke="#64748b"
              strokeWidth="0.6"
            />
          </pattern>
        </defs>
        <rect width="100%" height="100%" fill="url(#grid)" />
      </svg>
    </div>
  );
}
