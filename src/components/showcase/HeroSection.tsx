import React, { useState, useRef, useEffect } from 'react';
import { StudioSettings } from '../../types';
import {
  ArrowRight,
  Phone,
  Volume2,
  VolumeX,
} from 'lucide-react';
import { useThemeLanguage } from '../../context/ThemeLanguageContext';

interface HeroSectionProps {
  settings: StudioSettings;
  onStartBooking: () => void;
  onExploreStudios?: () => void;
  onVideoReady?: () => void;
}

const HERO_VIDEO = '/videos/0320_sans_lyrics.mp4';

export const HeroSection: React.FC<HeroSectionProps> = ({
  settings,
  onStartBooking,
  onVideoReady,
}) => {
  const { t, language } = useThemeLanguage();
  const phoneCallNumber = (settings?.phone || '+212663706437').replace(/\s+/g, '');
  const displayPhone = settings?.phone || '+212 663-706437';

  const [isMuted, setIsMuted] = useState<boolean>(true);
  const sectionRef = useRef<HTMLElement | null>(null);
  const videoRef = useRef<HTMLVideoElement | null>(null);
  const readyNotifiedRef = useRef<boolean>(false);

  const notifyVideoReady = () => {
    if (!readyNotifiedRef.current) {
      readyNotifiedRef.current = true;
      onVideoReady?.();
    }
  };

  // Notify immediately if video is already cached/buffered on mount and ensure playback starts
  useEffect(() => {
    const vid = videoRef.current;
    if (!vid) return;
    vid.muted = true;
    vid.play().catch(() => {});
    if (vid.readyState >= 2) {
      notifyVideoReady();
    }
  }, []);

  // Pause 4K hero video automatically when scrolled out of view to keep scrolling 60fps
  useEffect(() => {
    const el = sectionRef.current;
    if (!el || !('IntersectionObserver' in window)) return;
    const observer = new IntersectionObserver(
      ([entry]) => {
        const vid = videoRef.current;
        if (!vid) return;
        if (entry.isIntersecting) {
          if (vid.paused) vid.play().catch(() => {});
        } else {
          if (!vid.paused) vid.pause();
        }
      },
      { threshold: 0.05 }
    );
    observer.observe(el);
    return () => observer.disconnect();
  }, []);

  // Sync mute state with video element
  const toggleMute = () => {
    if (videoRef.current) {
      videoRef.current.muted = !isMuted;
      setIsMuted(!isMuted);
    }
  };

  return (
    <section
      ref={sectionRef}
      className="relative w-full bg-[#0A0A0A] text-white select-none overflow-hidden h-[calc(100svh-80px)] sm:h-[calc(100svh-88px)] md:h-[calc(100dvh-96px)] min-h-[560px] max-h-[960px] 2xl:max-h-[1100px] flex items-center"
    >
      
      {/* =========================================================================
          HERO BACKGROUND: AUTHENTIC 4K STUDIO VIDEO (0320)
         ========================================================================= */}
      <div className="absolute inset-0 z-0 overflow-hidden bg-[#0A0A0A]">
        {/* Primary 4K Video Loop (no static photo poster so the video always shines cleanly) */}
        <video
          ref={videoRef}
          src={HERO_VIDEO}
          autoPlay
          muted={isMuted}
          loop
          playsInline
          preload="auto"
          onLoadedData={notifyVideoReady}
          onCanPlay={() => {
            notifyVideoReady();
            if (videoRef.current && videoRef.current.paused) {
              videoRef.current.play().catch(() => {});
            }
          }}
          onError={notifyVideoReady}
          className="w-full h-full object-cover object-center"
        />

        {/* Desktop Gradient Overlay - subtle left vignette for readability, middle & right 100% open */}
        <div className="hidden md:block absolute inset-0 bg-gradient-to-r from-black/70 via-black/25 via-45% to-transparent pointer-events-none z-10" />
        
        {/* Mobile top and bottom vignettes */}
        <div className="md:hidden absolute inset-0 bg-gradient-to-b from-black/75 via-transparent via-50% to-black/80 pointer-events-none z-10" />

        {/* Edge subtle fades */}
        <div className="absolute top-0 inset-x-0 h-16 bg-gradient-to-b from-black/50 to-transparent pointer-events-none z-10" />
        <div className="absolute bottom-0 inset-x-0 h-24 bg-gradient-to-t from-black via-black/30 to-transparent pointer-events-none z-10" />

        {/* Ambient atmospheric studio glow (#8B0000) — GPU-free radial gradient */}
        <div
          className="absolute top-1/4 left-10 w-96 h-96 pointer-events-none z-10"
          style={{
            background: 'radial-gradient(circle, rgba(139, 0, 0, 0.22) 0%, transparent 70%)',
          }}
        />
      </div>

      {/* =========================================================================
          EDITORIAL CONTENT CONTAINER - NO BACKGROUND BOX, SEMI-TRANSPARENT TEXT
          (The text itself is transparent / translucent, floating directly over video)
         ========================================================================= */}
      <div className="relative z-20 w-full max-w-[1920px] mx-auto px-4 sm:px-6 md:px-10 lg:px-12 xl:px-16 2xl:px-20 py-6 sm:py-8 md:py-0">
        
        {/* Free-floating left-aligned text (no box, no background container) */}
        <div className="max-w-xl lg:max-w-2xl space-y-4 sm:space-y-6 text-start">
          
          {/* Eyebrow - Semi-transparent */}
          <p className="font-sans text-[11px] sm:text-xs font-bold tracking-[0.25em] text-white/70 uppercase select-none drop-shadow-[0_2px_8px_rgba(0,0,0,0.85)]">
            {t('hero', 'eyebrow')}
          </p>

          {/* Main Headline - Transparent / Translucent text letting video shine through */}
          <h1 className="font-display font-extrabold text-3xl sm:text-4xl md:text-5xl lg:text-[3.5rem] xl:text-[4rem] tracking-tight leading-[1.18] drop-shadow-[0_4px_20px_rgba(0,0,0,0.9)] space-y-1">
            <span className="block text-white/80 bg-clip-text">
              {t('hero', 'title_line1')}
            </span>
            <span className="block text-studio-red/90 drop-shadow-[0_4px_24px_rgba(139,0,0,0.6)]">
              {t('hero', 'title_line2')}
            </span>
          </h1>

          {/* Subtitle / Paragraph - Translucent text with deep text-shadow */}
          <p className="font-sans text-sm sm:text-base md:text-lg text-white/75 font-normal leading-relaxed pt-1 max-w-xl drop-shadow-[0_2px_12px_rgba(0,0,0,0.9)]">
            {t('hero', 'subtitle')}
          </p>

          {/* Action CTAs floating freely */}
          <div className="flex items-center gap-3.5 pt-2 sm:pt-4">
            {/* Phone Button */}
            <a
              href={`tel:${phoneCallNumber}`}
              title={`Appeler TRA Studio (${displayPhone})`}
              aria-label="Appeler TRA Studio"
              className="w-12 h-12 shrink-0 rounded-full bg-studio-red/90 hover:bg-studio-red text-white flex items-center justify-center shadow-2xl shadow-black/60 hover:shadow-studio-red/50 transition-all duration-200 active:scale-95 border border-white/20 hover:scale-[1.06] cursor-pointer"
            >
              <Phone className="w-5 h-5 text-white" />
            </a>

            {/* Primary Booking Button */}
            <button
              type="button"
              onClick={onStartBooking}
              className="h-12 px-6 sm:px-8 rounded-full bg-studio-red/90 hover:bg-studio-red text-white font-bold text-sm tracking-wide shadow-2xl shadow-black/60 hover:shadow-studio-red/50 transition-all duration-200 active:scale-95 flex items-center gap-2.5 cursor-pointer border border-white/20 hover:scale-[1.02]"
            >
              <span>{t('hero', 'cta_book')}</span>
              <ArrowRight className="w-4 h-4" />
            </button>
          </div>

        </div>

      </div>

      {/* =========================================================================
          AUDIO TOGGLE BUTTON ONLY: FLOATING IN CORNER AS REQUESTED
         ========================================================================= */}
      <div className="absolute bottom-6 right-6 sm:bottom-8 sm:right-10 md:right-12 z-30">
        <button
          type="button"
          onClick={toggleMute}
          aria-label={isMuted ? "Activer le son du studio" : "Couper le son du studio"}
          title={isMuted ? "Activer le son" : "Couper le son"}
          className={`group flex items-center gap-2 px-3.5 py-2 sm:px-4 sm:py-2.5 rounded-full border backdrop-blur-md shadow-2xl transition-all duration-300 cursor-pointer ${
            !isMuted
              ? 'bg-studio-red border-[#A00000] text-white shadow-studio-red/50 scale-105'
              : 'bg-black/60 border-white/20 text-white/90 hover:bg-black/80 hover:border-white/40 hover:scale-105'
          }`}
        >
          {!isMuted ? (
            <>
              <Volume2 className="w-4 h-4 text-white animate-pulse" />
              <span className="text-xs font-semibold tracking-wide">
                {language === 'en' ? 'Sound on' : 'Son activé'}
              </span>
            </>
          ) : (
            <>
              <VolumeX className="w-4 h-4 text-zinc-300 group-hover:text-white" />
              <span className="text-xs font-medium tracking-wide text-zinc-300 group-hover:text-white">
                {language === 'en' ? 'Sound off' : 'Son désactivé'}
              </span>
            </>
          )}
        </button>
      </div>

    </section>
  );
};
