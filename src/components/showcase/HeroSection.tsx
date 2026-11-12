import React, { useState, useRef, useEffect } from 'react';
import { StudioSettings } from '../../types';
import {
  ArrowRight,
  Phone,
  Volume2,
  VolumeX,
  Play,
  Pause,
  Film,
  Camera,
  ChevronLeft,
  ChevronRight,
} from 'lucide-react';
import { useThemeLanguage } from '../../context/ThemeLanguageContext';

interface HeroSectionProps {
  settings: StudioSettings;
  onStartBooking: () => void;
  onExploreStudios?: () => void;
}

const HERO_VIDEO = './videos/tra-hero-video.mp4';
const HERO_BACKGROUND_IMAGE_HD = './images/hero-mockup/tra-hero-vintage-decor-hd.jpg';
const HERO_BACKGROUND_IMAGE_ORIGINAL = './images/hero-mockup/tra-hero-vintage-decor.jpg';

export const HeroSection: React.FC<HeroSectionProps> = ({
  settings,
  onStartBooking,
}) => {
  const { t } = useThemeLanguage();
  const phoneCallNumber = (settings?.phone || '+212660719968').replace(/\s+/g, '');
  const displayPhone = settings?.phone || '+212 660-719968';

  // Carousel Slide State: 'video' (Slide 1) or 'photo' (Slide 2)
  const [activeSlide, setActiveSlide] = useState<'video' | 'photo'>('video');
  const [isMuted, setIsMuted] = useState<boolean>(true);
  const [isPlaying, setIsPlaying] = useState<boolean>(true);
  const videoRef = useRef<HTMLVideoElement | null>(null);

  // Sync mute state with video element
  const toggleMute = () => {
    if (videoRef.current) {
      videoRef.current.muted = !isMuted;
      setIsMuted(!isMuted);
    }
  };

  // Sync play/pause with video element
  const togglePlay = () => {
    if (videoRef.current) {
      if (isPlaying) {
        videoRef.current.pause();
        setIsPlaying(false);
      } else {
        videoRef.current.play().catch(() => {});
        setIsPlaying(true);
      }
    }
  };

  // Handle slide change
  const handleToggleSlide = (slide: 'video' | 'photo') => {
    setActiveSlide(slide);
    if (slide === 'video' && videoRef.current && isPlaying) {
      videoRef.current.play().catch(() => {});
    }
  };

  const handleNextSlide = () => {
    handleToggleSlide(activeSlide === 'video' ? 'photo' : 'video');
  };

  const handlePrevSlide = () => {
    handleToggleSlide(activeSlide === 'video' ? 'photo' : 'video');
  };

  return (
    <section className="relative w-full bg-[#0A0A0A] text-white select-none overflow-hidden h-[calc(100svh-80px)] sm:h-[calc(100svh-88px)] md:h-[calc(100dvh-96px)] min-h-[560px] max-h-[960px] 2xl:max-h-[1100px] flex flex-col justify-between md:justify-center">
      
      {/* =========================================================================
          HERO CAROUSEL: HIGH-DEFINITION VIDEO (0320) & AUTHENTIC VINTAGE DECOR PHOTO
         ========================================================================= */}
      <div className="absolute inset-0 z-0 overflow-hidden bg-[#0A0A0A]">
        
        {/* SLIDE 1: AUTHENTIC 4K STUDIO VIDEO */}
        <div
          className={`absolute inset-0 w-full h-full transition-opacity duration-700 ease-in-out ${
            activeSlide === 'video'
              ? 'opacity-100 z-10 pointer-events-auto'
              : 'opacity-0 z-0 pointer-events-none'
          }`}
        >
          {/* Ambient blurred backdrop for mobile portrait screens */}
          <video
            src={HERO_VIDEO}
            muted
            loop
            playsInline
            aria-hidden="true"
            className="md:hidden absolute inset-0 w-full h-full object-cover blur-2xl opacity-40 scale-110 pointer-events-none"
          />

          <video
            ref={videoRef}
            src={HERO_VIDEO}
            autoPlay
            muted={isMuted}
            loop
            playsInline
            preload="auto"
            className="w-full h-full object-contain md:object-cover object-center filter brightness-[0.98] contrast-[1.04]"
          />
        </div>

        {/* SLIDE 2: AUTHENTIC VINTAGE DECOR PHOTOGRAPH */}
        <div
          className={`absolute inset-0 w-full h-full transition-opacity duration-700 ease-in-out ${
            activeSlide === 'photo'
              ? 'opacity-100 z-10 pointer-events-auto'
              : 'opacity-0 z-0 pointer-events-none'
          }`}
        >
          {/* Ambient blurred backdrop for mobile portrait screens */}
          <img
            src={HERO_BACKGROUND_IMAGE_ORIGINAL}
            alt=""
            aria-hidden="true"
            className="md:hidden absolute inset-0 w-full h-full object-cover blur-2xl opacity-40 scale-110 pointer-events-none"
          />

          <picture>
            <source media="(min-width: 768px)" srcSet={HERO_BACKGROUND_IMAGE_HD} />
            <img
              src={HERO_BACKGROUND_IMAGE_ORIGINAL}
              alt="TRA Studio Plateau Décor Vintage à Témara"
              className="w-full h-full object-contain md:object-cover object-center filter brightness-[0.98] contrast-[1.04]"
              loading="lazy"
            />
          </picture>
        </div>

        {/* Desktop gradient overlay */}
        <div className="hidden md:block absolute inset-0 bg-gradient-to-r from-black/92 via-black/55 via-50% to-transparent pointer-events-none z-15" />
        
        {/* Mobile top and bottom vignettes */}
        <div className="md:hidden absolute inset-0 bg-gradient-to-b from-black/92 via-transparent via-45% to-black/95 pointer-events-none z-15" />

        {/* Edge fades */}
        <div className="absolute top-0 inset-x-0 h-16 bg-gradient-to-b from-black/60 to-transparent pointer-events-none z-15" />
        <div className="absolute bottom-0 inset-x-0 h-24 bg-gradient-to-t from-black via-black/50 to-transparent pointer-events-none z-15" />

        {/* Subtle dark red ambient atmospheric glow (#8B0000) */}
        <div className="absolute top-1/3 left-10 w-96 h-96 bg-[#8B0000]/20 rounded-full blur-[140px] pointer-events-none z-15" />
      </div>

      {/* =========================================================================
          EDITORIAL CONTENT CONTAINER
         ========================================================================= */}
      <div className="relative z-20 w-full h-full max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 flex flex-col justify-between md:justify-center py-6 sm:py-8 md:py-0">
        
        {/* Text Block */}
        <div className="max-w-3xl space-y-4 sm:space-y-5 md:space-y-6 pt-2 sm:pt-4 text-start">
          
          {/* Eyebrow */}
          <p className="font-sans text-[11px] sm:text-xs font-bold tracking-[0.22em] text-zinc-300 uppercase select-none drop-shadow-md mb-2">
            {t('hero', 'eyebrow')}
          </p>

          {/* Main Headline: Modern, bold, crystal clear & ultra-readable */}
          <h1 className="font-display font-extrabold text-3xl sm:text-5xl md:text-6xl lg:text-[4rem] xl:text-[4.5rem] tracking-normal leading-[1.24] sm:leading-[1.18] drop-shadow-2xl space-y-1">
            <span className="block text-white">
              {t('hero', 'title_line1')}
            </span>
            <span className="block text-[#8B0000] drop-shadow-[0_4px_24px_rgba(139,0,0,0.55)]">
              {t('hero', 'title_line2')}
            </span>
          </h1>

          {/* Subtitle / Paragraph */}
          <p className="font-sans text-sm sm:text-base md:text-lg text-zinc-200 font-normal leading-relaxed max-w-2xl pt-2 drop-shadow-md">
            {t('hero', 'subtitle')}
          </p>

          {/* CTAs on desktop/tablet */}
          <div className="hidden md:flex items-center gap-4 pt-4 sm:pt-6">
            {/* 1. Phone Button */}
            <a
              href={`tel:${phoneCallNumber}`}
              title={`Appeler TRA Studio (${displayPhone})`}
              aria-label="Appeler TRA Studio"
              className="w-12 h-12 shrink-0 rounded-full bg-[#8B0000] hover:bg-[#A00000] text-white flex items-center justify-center shadow-xl shadow-[#8B0000]/40 hover:shadow-[#8B0000]/60 transition-all duration-200 active:scale-95 border border-[#A00000]/40 hover:scale-[1.06] cursor-pointer"
            >
              <Phone className="w-5 h-5 text-white" />
            </a>

            {/* 2. Primary CTA Button */}
            <button
              type="button"
              onClick={onStartBooking}
              className="h-12 px-7 rounded-full bg-[#8B0000] hover:bg-[#A00000] text-white font-bold text-sm tracking-wide shadow-xl shadow-[#8B0000]/40 hover:shadow-[#8B0000]/60 transition-all duration-200 active:scale-95 flex items-center gap-2.5 cursor-pointer border border-[#A00000]/40 hover:scale-[1.02]"
            >
              <span>{t('hero', 'cta_book')}</span>
              <ArrowRight className="w-4 h-4" />
            </button>
          </div>
        </div>

        {/* CTAs on mobile */}
        <div className="md:hidden pt-4 pb-2 flex items-center gap-3">
          <a
            href={`tel:${phoneCallNumber}`}
            aria-label="Appeler TRA Studio"
            className="w-11 h-11 shrink-0 rounded-full bg-[#8B0000] hover:bg-[#A00000] text-white flex items-center justify-center shadow-xl shadow-[#8B0000]/40 active:scale-95 border border-[#A00000]/40 transition-transform cursor-pointer"
          >
            <Phone className="w-5 h-5 text-white" />
          </a>

          <button
            type="button"
            onClick={onStartBooking}
            className="flex-1 h-11 px-5 rounded-full bg-[#8B0000] hover:bg-[#A00000] text-white font-bold text-xs tracking-wide shadow-xl shadow-[#8B0000]/40 active:scale-95 flex items-center justify-center gap-2 cursor-pointer border border-[#A00000]/40"
          >
            <span>{t('hero', 'cta_book')}</span>
            <ArrowRight className="w-3.5 h-3.5" />
          </button>
        </div>

      </div>

      {/* =========================================================================
          HERO CAROUSEL CONTROLS: TABS (VIDEO / PHOTO) + AUDIO & PLAYBACK
         ========================================================================= */}
      <div className="absolute bottom-5 sm:bottom-7 right-4 sm:right-6 md:right-10 z-30 flex items-center gap-2 sm:gap-3 bg-black/60 backdrop-blur-md p-1.5 sm:p-2 rounded-full border border-white/15 shadow-2xl">
        
        {/* Tab 1: Video */}
        <button
          type="button"
          onClick={() => handleToggleSlide('video')}
          className={`flex items-center gap-1.5 px-3 sm:px-4 py-1.5 rounded-full text-xs font-bold transition-all duration-300 cursor-pointer ${
            activeSlide === 'video'
              ? 'bg-[#8B0000] text-white shadow-lg shadow-[#8B0000]/40 scale-102'
              : 'text-zinc-300 hover:text-white hover:bg-white/10'
          }`}
        >
          <Film className="w-3.5 h-3.5" />
          <span>{t('hero', 'tab_video')}</span>
          {activeSlide === 'video' && (
            <span className="w-2 h-2 rounded-full bg-red-400 animate-pulse ml-0.5" />
          )}
        </button>

        {/* Tab 2: Photo */}
        <button
          type="button"
          onClick={() => handleToggleSlide('photo')}
          className={`flex items-center gap-1.5 px-3 sm:px-4 py-1.5 rounded-full text-xs font-bold transition-all duration-300 cursor-pointer ${
            activeSlide === 'photo'
              ? 'bg-[#8B0000] text-white shadow-lg shadow-[#8B0000]/40 scale-102'
              : 'text-zinc-300 hover:text-white hover:bg-white/10'
          }`}
        >
          <Camera className="w-3.5 h-3.5" />
          <span>{t('hero', 'tab_photo')}</span>
        </button>

        {/* Separator if video is active */}
        {activeSlide === 'video' && (
          <div className="h-4 w-px bg-white/20 mx-0.5" />
        )}

        {/* Audio Mute/Unmute toggle (only visible when video is active) */}
        {activeSlide === 'video' && (
          <button
            type="button"
            onClick={toggleMute}
            title={t('hero', 'mute_tooltip')}
            className={`w-7 h-7 sm:w-8 sm:h-8 rounded-full flex items-center justify-center transition-all cursor-pointer ${
              !isMuted
                ? 'bg-[#8B0000] text-white shadow-md shadow-[#8B0000]/50'
                : 'bg-white/15 text-white/90 hover:bg-white/25'
            }`}
          >
            {!isMuted ? <Volume2 className="w-3.5 h-3.5" /> : <VolumeX className="w-3.5 h-3.5" />}
          </button>
        )}

        {/* Play/Pause toggle (only visible when video is active) */}
        {activeSlide === 'video' && (
          <button
            type="button"
            onClick={togglePlay}
            title={isPlaying ? 'Pause' : 'Play'}
            className="w-7 h-7 sm:w-8 sm:h-8 rounded-full bg-white/15 hover:bg-white/25 text-white/90 flex items-center justify-center transition-all cursor-pointer"
          >
            {isPlaying ? <Pause className="w-3.5 h-3.5" /> : <Play className="w-3.5 h-3.5 fill-white pl-0.5" />}
          </button>
        )}

        {/* Next Slide Arrow Button */}
        <button
          type="button"
          onClick={handleNextSlide}
          title="Diapositive suivante"
          className="w-7 h-7 sm:w-8 sm:h-8 rounded-full bg-white/10 hover:bg-white/20 text-white/80 hover:text-white flex items-center justify-center transition-all cursor-pointer ml-0.5"
        >
          <ChevronRight className="w-4 h-4" />
        </button>

      </div>

    </section>
  );
};
