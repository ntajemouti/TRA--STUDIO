import React, { useEffect, useRef, useState } from 'react';
import { useThemeLanguage } from '../../context/ThemeLanguageContext';

export const CustomCursor: React.FC = () => {
  const { isDark } = useThemeLanguage();
  const [isVisible, setIsVisible] = useState(false);
  const [isHovered, setIsHovered] = useState(false);
  const [isClicked, setIsClicked] = useState(false);
  const [hoverText, setHoverText] = useState<string | null>(null);

  const dotRef = useRef<HTMLDivElement | null>(null);
  const ringRef = useRef<HTMLDivElement | null>(null);

  // Position state with lerp for smooth fluid trailing
  const mousePos = useRef({ x: -100, y: -100 });
  const ringPos = useRef({ x: -100, y: -100 });
  const animFrameId = useRef<number | null>(null);

  const isVisibleRef = useRef(false);
  const isHoveredRef = useRef(false);
  const hoverTextRef = useRef<string | null>(null);

  useEffect(() => {
    // Only enable on desktop with fine pointer (mouse)
    const isTouchDevice = window.matchMedia('(pointer: coarse)').matches;
    if (isTouchDevice) return;

    let isMoving = false;
    let stopTimer: number | null = null;

    const checkInteractive = (target: HTMLElement | null) => {
      if (!target) return;
      const interactive = target.closest('button, a, input, select, textarea, [role="button"], .cursor-pointer, video, .tilt-card');
      const nextHovered = !!interactive;
      let nextText: string | null = null;

      if (interactive) {
        if (target.closest('video, .reel-card-item')) {
          nextText = 'PLAY';
        } else if (target.closest('.tilt-card, [data-cursor-view]')) {
          nextText = 'VIEW';
        }
      }

      if (nextHovered !== isHoveredRef.current) {
        isHoveredRef.current = nextHovered;
        setIsHovered(nextHovered);
      }
      if (nextText !== hoverTextRef.current) {
        hoverTextRef.current = nextText;
        setHoverText(nextText);
      }
    };

    const onMouseMove = (e: MouseEvent) => {
      mousePos.current.x = e.clientX;
      mousePos.current.y = e.clientY;

      if (!isVisibleRef.current) {
        isVisibleRef.current = true;
        setIsVisible(true);
      }

      // Instantly position the small center dot for zero perceived latency
      if (dotRef.current) {
        dotRef.current.style.transform = `translate3d(${e.clientX}px, ${e.clientY}px, 0)`;
      }

      // Check hover target
      checkInteractive(e.target as HTMLElement | null);

      // Trigger fluid render loop
      if (!isMoving) {
        isMoving = true;
        render();
      }

      if (stopTimer) clearTimeout(stopTimer);
      stopTimer = setTimeout(() => {
        // Will settle in render loop
      }, 150);
    };

    const onMouseDown = () => setIsClicked(true);
    const onMouseUp = () => setIsClicked(false);

    const onMouseLeave = () => {
      isVisibleRef.current = false;
      setIsVisible(false);
      isHoveredRef.current = false;
      setIsHovered(false);
      hoverTextRef.current = null;
      setHoverText(null);
    };

    const onMouseEnter = () => {
      isVisibleRef.current = true;
      setIsVisible(true);
    };

    window.addEventListener('mousemove', onMouseMove, { passive: true });
    window.addEventListener('mousedown', onMouseDown);
    window.addEventListener('mouseup', onMouseUp);
    document.addEventListener('mouseleave', onMouseLeave);
    document.addEventListener('mouseenter', onMouseEnter);

    // Smooth Lerp loop for the trailing outer ring / reticle
    const render = () => {
      const dx = mousePos.current.x - ringPos.current.x;
      const dy = mousePos.current.y - ringPos.current.y;

      ringPos.current.x += dx * 0.25;
      ringPos.current.y += dy * 0.25;

      if (ringRef.current) {
        ringRef.current.style.transform = `translate3d(${ringPos.current.x}px, ${ringPos.current.y}px, 0)`;
      }

      // Keep animating if still catching up
      if (Math.abs(dx) > 0.15 || Math.abs(dy) > 0.15) {
        animFrameId.current = requestAnimationFrame(render);
      } else {
        isMoving = false;
        animFrameId.current = null;
      }
    };

    return () => {
      if (animFrameId.current) cancelAnimationFrame(animFrameId.current);
      if (stopTimer) clearTimeout(stopTimer);
      window.removeEventListener('mousemove', onMouseMove);
      window.removeEventListener('mousedown', onMouseDown);
      window.removeEventListener('mouseup', onMouseUp);
      document.removeEventListener('mouseleave', onMouseLeave);
      document.removeEventListener('mouseenter', onMouseEnter);
    };
  }, []);

  // If touch screen, render nothing
  if (typeof window !== 'undefined' && window.matchMedia('(pointer: coarse)').matches) {
    return null;
  }

  return (
    <div
      className={`fixed inset-0 pointer-events-none z-[99999] overflow-hidden transition-opacity duration-300 ${
        isVisible ? 'opacity-100' : 'opacity-0'
      }`}
      aria-hidden="true"
    >
      {/* 1. Precise Center Dot (Zero-Latency Studio Core) */}
      <div
        ref={dotRef}
        className="fixed top-0 left-0 -ml-[4px] -mt-[4px] pointer-events-none will-change-transform"
      >
        <div
          className={`w-2 h-2 rounded-full transition-transform duration-150 ${
            isClicked ? 'scale-75' : isHovered ? 'scale-0 opacity-0' : 'scale-100 opacity-100'
          } ${
            isDark
              ? 'bg-[#E11D48] shadow-[0_0_10px_rgba(225,29,72,0.9)]'
              : 'bg-[#8B0000] shadow-[0_0_8px_rgba(139,0,0,0.8)]'
          }`}
        />
      </div>

      {/* 2. Trailing Outer Focus Ring & Viewfinder Reticle */}
      <div
        ref={ringRef}
        className="fixed top-0 left-0 pointer-events-none will-change-transform"
      >
        <div
          className={`-ml-5 -mt-5 flex items-center justify-center transition-all duration-200 ease-out ${
            isHovered
              ? 'w-14 h-14 -ml-7 -mt-7'
              : isClicked
                ? 'w-8 h-8 -ml-4 -mt-4'
                : 'w-10 h-10'
          }`}
        >
          {/* Outer Ring Circle */}
          <div
            className={`absolute inset-0 rounded-full border transition-all duration-200 ${
              isHovered
                ? isDark
                  ? 'border-[#E11D48] bg-[#E11D48]/15 backdrop-blur-[1px] shadow-[0_0_20px_rgba(225,29,72,0.45)] scale-100'
                  : 'border-[#8B0000] bg-[#8B0000]/10 backdrop-blur-[1px] shadow-[0_0_16px_rgba(139,0,0,0.3)] scale-100'
                : isDark
                  ? 'border-white/40 bg-white/[0.02] shadow-[0_0_6px_rgba(255,255,255,0.15)]'
                  : 'border-zinc-800/40 bg-zinc-900/[0.02]'
            } ${isClicked ? 'scale-90 border-studio-red' : ''}`}
          />

          {/* 4 Viewfinder Camera Corner Brackets (Active on Hover) */}
          {isHovered && (
            <div className="absolute inset-0 pointer-events-none animate-in zoom-in-75 duration-200">
              {/* Top-Left */}
              <div className="absolute -top-1 -left-1 w-2.5 h-2.5 border-t-2 border-l-2 border-studio-red" />
              {/* Top-Right */}
              <div className="absolute -top-1 -right-1 w-2.5 h-2.5 border-t-2 border-r-2 border-studio-red" />
              {/* Bottom-Left */}
              <div className="absolute -bottom-1 -left-1 w-2.5 h-2.5 border-b-2 border-l-2 border-studio-red" />
              {/* Bottom-Right */}
              <div className="absolute -bottom-1 -right-1 w-2.5 h-2.5 border-b-2 border-r-2 border-studio-red" />
            </div>
          )}

          {/* Optional Micro Hover Text (e.g., PLAY / VIEW) */}
          {hoverText && (
            <span className="relative z-10 text-[9px] font-mono font-extrabold uppercase tracking-widest text-white drop-shadow-md select-none animate-in fade-in zoom-in duration-150">
              {hoverText}
            </span>
          )}
        </div>
      </div>
    </div>
  );
};
