import React, { useEffect, useState, useRef } from 'react';
import { useThemeLanguage } from '../../context/ThemeLanguageContext';

interface StudioPreloaderProps {
  isHeroVideoReady: boolean;
  onFinished?: () => void;
}

const PRELOAD_IMAGES = [
  '/tra-logo-white.png',
  '/images/studio-spaces/tra-podcast-camera-monitor.jpg',
  '/images/studio-spaces/tra-podcast-interview-session.jpg',
  '/images/studio-spaces/tra-podcast-vintage-set.jpg',
  '/images/poles/gen-marketing.jpg',
  '/images/poles/gen-webdesign.jpg',
  '/images/poles/gen-audiovisual.jpg',
  '/images/poles/gen-podcast.jpg',
];

const MIN_DISPLAY_MS = 1450;
const MAX_WAIT_MS = 3200;

export const StudioPreloader: React.FC<StudioPreloaderProps> = ({
  isHeroVideoReady,
  onFinished,
}) => {
  const { isDark, language } = useThemeLanguage();

  const [shouldRender, setShouldRender] = useState<boolean>(() => {
    if (typeof window === 'undefined') return false;
    return !window.matchMedia('(prefers-reduced-motion: reduce)').matches;
  });
  const [isExiting, setIsExiting] = useState<boolean>(false);
  const [progress, setProgress] = useState<number>(8);

  const heroReadyRef = useRef<boolean>(isHeroVideoReady);
  const assetsDoneRef = useRef<boolean>(false);
  const minTimeDoneRef = useRef<boolean>(false);
  const finishedRef = useRef<boolean>(false);

  useEffect(() => {
    heroReadyRef.current = isHeroVideoReady;
  }, [isHeroVideoReady]);

  // If reduced motion skipped preloader immediately, notify parent once
  useEffect(() => {
    if (!shouldRender) {
      onFinished?.();
    }
  }, [shouldRender, onFinished]);

  // Lock page scroll smoothly only while preloader is active
  useEffect(() => {
    if (!shouldRender) return;
    const prevOverflow = document.body.style.overflow;
    document.body.style.overflow = 'hidden';
    return () => {
      document.body.style.overflow = prevOverflow;
    };
  }, [shouldRender]);

  // Real asset readiness + smooth progress bar + strict safety timeout
  useEffect(() => {
    if (!shouldRender) return;

    let cancelled = false;
    let loadedCount = 0;
    const totalSteps = PRELOAD_IMAGES.length + 2; // images + fonts + hero video

    const recomputeTarget = () => {
      const heroStep = heroReadyRef.current ? 1 : 0;
      const pct = Math.min(96, Math.round(((loadedCount + heroStep) / totalSteps) * 92) + 6);
      setProgress((prev) => (pct > prev ? pct : prev));
    };

    const triggerExit = () => {
      if (finishedRef.current || cancelled) return;
      finishedRef.current = true;
      setProgress(100);
      setTimeout(() => {
        if (cancelled) return;
        setIsExiting(true);
        setTimeout(() => {
          if (cancelled) return;
          setShouldRender(false);
          onFinished?.();
        }, 520);
      }, 180);
    };

    const checkReady = () => {
      if (minTimeDoneRef.current && assetsDoneRef.current && heroReadyRef.current) {
        triggerExit();
      }
    };

    // 1. Preload images
    let remainingAssets = PRELOAD_IMAGES.length + 1; // +1 for fonts
    const onOneAsset = () => {
      if (cancelled) return;
      loadedCount += 1;
      remainingAssets -= 1;
      recomputeTarget();
      if (remainingAssets <= 0) {
        assetsDoneRef.current = true;
        checkReady();
      }
    };

    PRELOAD_IMAGES.forEach((src) => {
      const img = new Image();
      img.onload = onOneAsset;
      img.onerror = onOneAsset;
      img.src = src;
    });

    // 2. Wait for fonts
    if (document.fonts && document.fonts.ready) {
      document.fonts.ready.then(onOneAsset).catch(onOneAsset);
    } else {
      onOneAsset();
    }

    // 3. Smooth gentle tick so bar never feels frozen while video buffers
    const smoothTick = window.setInterval(() => {
      if (finishedRef.current) return;
      setProgress((prev) => {
        if (heroReadyRef.current && assetsDoneRef.current) return Math.min(98, prev + 8);
        return prev < 86 ? prev + 2 : prev;
      });
    }, 120);

    // 4. Minimum display duration so the animated logo completes smoothly
    const minTimer = window.setTimeout(() => {
      minTimeDoneRef.current = true;
      checkReady();
    }, MIN_DISPLAY_MS);

    // 5. Hard max cap so slow networks / Low Power Mode never get stuck
    const maxTimer = window.setTimeout(() => {
      triggerExit();
    }, MAX_WAIT_MS);

    return () => {
      cancelled = true;
      window.clearInterval(smoothTick);
      window.clearTimeout(minTimer);
      window.clearTimeout(maxTimer);
    };
  }, [shouldRender, onFinished]);

  // Also trigger exit immediately once hero video becomes ready after min time & assets
  useEffect(() => {
    if (!shouldRender || finishedRef.current) return;
    if (isHeroVideoReady) {
      setProgress((prev) => (prev < 92 ? 92 : prev));
      if (minTimeDoneRef.current && assetsDoneRef.current) {
        finishedRef.current = true;
        setProgress(100);
        const t1 = window.setTimeout(() => {
          setIsExiting(true);
          window.setTimeout(() => {
            setShouldRender(false);
            onFinished?.();
          }, 520);
        }, 160);
        return () => window.clearTimeout(t1);
      }
    }
  }, [isHeroVideoReady, shouldRender, onFinished]);

  if (!shouldRender) return null;

  const logoSrc = isDark ? '/tra-logo-white.png' : '/tra-logo-black.png';

  return (
    <div
      aria-hidden="true"
      className={`tra-preloader-stage fixed inset-0 z-[100] flex flex-col items-center justify-center select-none transition-all duration-500 ease-out will-change-[opacity,transform] ${
        isDark ? 'bg-[#0A0A0A] text-white' : 'bg-[#FAFAFA] text-zinc-900'
      } ${isExiting ? 'opacity-0 scale-[1.03] pointer-events-none' : 'opacity-100 scale-100'}`}
    >
      {/* Subtle Studio Crimson Radial Glow (Zero GPU blur) */}
      <div
        className="absolute inset-0 pointer-events-none"
        style={{
          background: isDark
            ? 'radial-gradient(circle at 50% 48%, rgba(139, 0, 0, 0.24) 0%, rgba(10, 10, 10, 0) 58%)'
            : 'radial-gradient(circle at 50% 48%, rgba(139, 0, 0, 0.09) 0%, rgba(250, 250, 250, 0) 58%)',
        }}
      />

      {/* Minimal Cinema Viewfinder Corner Brackets */}
      <div className="absolute inset-5 sm:inset-8 md:inset-10 pointer-events-none opacity-45">
        <div className="absolute top-0 left-0 w-5 h-5 sm:w-7 sm:h-7 border-t-2 border-l-2 border-studio-red" />
        <div className="absolute top-0 right-0 w-5 h-5 sm:w-7 sm:h-7 border-t-2 border-r-2 border-studio-red" />
        <div className="absolute bottom-0 left-0 w-5 h-5 sm:w-7 sm:h-7 border-b-2 border-l-2 border-studio-red" />
        <div className="absolute bottom-0 right-0 w-5 h-5 sm:w-7 sm:h-7 border-b-2 border-r-2 border-studio-red" />
      </div>

      {/* Center Stage: Official Animated TRA Logo (T Mic Waves -> R REC Dot -> A Clapperboard) */}
      <div className="relative z-10 flex flex-col items-center gap-8 sm:gap-10 px-6">
        <span className="relative inline-block">
          <img
            src={logoSrc}
            alt=""
            width={639}
            height={325}
            fetchPriority="high"
            className="tra-logo-base h-[86px] sm:h-[112px] md:h-[132px] w-auto object-contain block"
          />
          <img
            src={logoSrc}
            alt=""
            aria-hidden="true"
            className="tra-logo-mic absolute inset-0 h-full w-full object-contain pointer-events-none"
          />
          {/* Active Microphone Sound Waves around 'T' */}
          <svg
            viewBox="0 0 64 28"
            fill="none"
            xmlns="http://www.w3.org/2000/svg"
            aria-hidden="true"
            className="absolute left-[1%] top-[15%] w-[32%] h-[28%] text-red-600 dark:text-red-500 pointer-events-none overflow-visible"
          >
            <path
              d="M14 7.5C10 11 10 17 14 20.5"
              stroke="currentColor"
              strokeWidth="2.4"
              strokeLinecap="round"
              className="tra-sound-wave-1"
            />
            <path
              d="M8.5 4C3 9.5 3 18.5 8.5 24"
              stroke="currentColor"
              strokeWidth="2.2"
              strokeLinecap="round"
              className="tra-sound-wave-2"
            />
            <path
              d="M50 7.5C54 11 54 17 50 20.5"
              stroke="currentColor"
              strokeWidth="2.4"
              strokeLinecap="round"
              className="tra-sound-wave-1"
            />
            <path
              d="M55.5 4C61 9.5 61 18.5 55.5 24"
              stroke="currentColor"
              strokeWidth="2.2"
              strokeLinecap="round"
              className="tra-sound-wave-2"
            />
          </svg>
          <img
            src={logoSrc}
            alt=""
            aria-hidden="true"
            className="tra-logo-dot absolute inset-0 h-full w-full object-contain pointer-events-none"
          />
          <img
            src={logoSrc}
            alt=""
            aria-hidden="true"
            className="tra-logo-clap absolute inset-0 h-full w-full object-contain pointer-events-none"
          />
        </span>

        {/* Sleek Studio Progress Bar + REC Indicator */}
        <div className="flex flex-col items-center gap-3 w-48 sm:w-60">
          <div
            className={`w-full h-[2.5px] rounded-full overflow-hidden ${
              isDark ? 'bg-zinc-800/90' : 'bg-zinc-200'
            }`}
          >
            <div
              className="h-full w-full origin-left rounded-full bg-gradient-to-r from-[#8B0000] via-[#DC2626] to-[#8B0000] transition-transform duration-200 ease-out will-change-transform"
              style={{ transform: `scaleX(${progress / 100})` }}
            />
          </div>

          <div className="flex items-center justify-between w-full text-[10px] sm:text-[11px] font-mono uppercase tracking-[0.22em] text-zinc-500 dark:text-zinc-400">
            <span className="inline-flex items-center gap-1.5">
              <span className="w-1.5 h-1.5 rounded-full bg-red-600 animate-pulse" />
              <span>{language === 'en' ? 'Loading studio' : 'Chargement'}</span>
            </span>
            <span className="tabular-nums font-semibold text-zinc-700 dark:text-zinc-300">
              {progress}%
            </span>
          </div>
        </div>
      </div>
    </div>
  );
};
