import React, { useRef, useState } from 'react';
import { ArrowRight, CheckCircle2 } from 'lucide-react';
import { ScrollReveal } from '../ui/ScrollReveal';
import { useThemeLanguage } from '../../context/ThemeLanguageContext';

interface StudioSpacesSectionProps {
  onExploreSpaces?: () => void;
  onExploreServices?: () => void;
}

// Interactive 3D Tilt Card Component with cursor tracking and dynamic specular sheen
interface TiltCardProps {
  children: React.ReactNode;
  className?: string;
}

const TiltCard: React.FC<TiltCardProps> = ({ children, className = '' }) => {
  const cardRef = useRef<HTMLDivElement | null>(null);
  const [transform, setTransform] = useState<string>(
    'perspective(1100px) rotateX(0deg) rotateY(0deg) scale3d(1, 1, 1)'
  );
  const [glare, setGlare] = useState<{ x: number; y: number; opacity: number }>({
    x: 50,
    y: 50,
    opacity: 0,
  });
  const [isHovered, setIsHovered] = useState<boolean>(false);

  const handleMouseMove = (e: React.MouseEvent<HTMLDivElement>) => {
    if (!cardRef.current) return;
    const rect = cardRef.current.getBoundingClientRect();
    const x = e.clientX - rect.left;
    const y = e.clientY - rect.top;

    // Normalized coordinates (-1 to 1)
    const xNorm = (x / rect.width) * 2 - 1;
    const yNorm = (y / rect.height) * 2 - 1;

    // 3D tilt angles (-7deg to +7deg for smooth, responsive tilt)
    const maxTilt = 7;
    const rotateX = -yNorm * maxTilt;
    const rotateY = xNorm * maxTilt;

    setTransform(
      `perspective(1100px) rotateX(${rotateX.toFixed(2)}deg) rotateY(${rotateY.toFixed(2)}deg) scale3d(1.025, 1.025, 1.025)`
    );
    setGlare({
      x: (x / rect.width) * 100,
      y: (y / rect.height) * 100,
      opacity: 0.18,
    });
  };

  const handleMouseEnter = () => {
    setIsHovered(true);
  };

  const handleMouseLeave = () => {
    setIsHovered(false);
    setTransform('perspective(1100px) rotateX(0deg) rotateY(0deg) scale3d(1, 1, 1)');
    setGlare((prev) => ({ ...prev, opacity: 0 }));
  };

  return (
    <div
      ref={cardRef}
      onMouseMove={handleMouseMove}
      onMouseEnter={handleMouseEnter}
      onMouseLeave={handleMouseLeave}
      style={{
        transform,
        transition: isHovered ? 'transform 0.12s ease-out' : 'transform 0.5s cubic-bezier(0.25, 1, 0.5, 1)',
        transformStyle: 'preserve-3d',
      }}
      className={`relative will-change-transform ${className}`}
    >
      {children}
      {/* Specular glare sheen overlay */}
      <div
        className="pointer-events-none absolute inset-0 rounded-[inherit] transition-opacity duration-300 z-30"
        style={{
          opacity: glare.opacity,
          background: `radial-gradient(circle at ${glare.x}% ${glare.y}%, rgba(255, 255, 255, 0.4) 0%, transparent 65%)`,
        }}
      />
    </div>
  );
};

export const StudioSpacesSection: React.FC<StudioSpacesSectionProps> = ({
  onExploreServices,
}) => {
  const { t, language, isDark } = useThemeLanguage();

  const handleScrollToCatalogue = () => {
    if (onExploreServices) {
      onExploreServices();
    } else {
      const el = document.getElementById('services') || document.getElementById('catalogue');
      el?.scrollIntoView({ behavior: 'smooth' });
    }
  };

  const features = language === 'en' ? [
    '4K Cinema Multicam',
    'Shure SM7B Broadcast Mics',
    'Calibrated Studio Lighting',
    'Modular & Vintage Sets',
  ] : [
    'Plateau Multicam 4K',
    'Micros Shure SM7B Broadcast',
    'Éclairages Cinéma Calibrés',
    'Décors Modulables & Vintage',
  ];

  return (
    <section
      id="univers"
      className="relative w-full py-10 sm:py-14 lg:py-16 bg-transparent text-zinc-900 dark:text-zinc-100 overflow-hidden scroll-mt-20 select-none transition-colors duration-250"
    >
      {/* Subtle deep red ambient glow (GPU-free radial gradient) */}
      <div
        className="absolute top-1/2 left-1/3 -translate-y-1/2 w-[600px] h-[350px] pointer-events-none"
        style={{
          background: 'radial-gradient(ellipse at center, rgba(139, 0, 0, 0.1) 0%, transparent 70%)',
        }}
        aria-hidden="true"
      />

      {/* FULL-WIDTH SCREEN CONTAINER */}
      <div className="w-full px-4 sm:px-6 md:px-10 lg:px-12 xl:px-16 2xl:px-20 max-w-[1920px] mx-auto relative z-10">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-10 xl:gap-14 items-start">
          
          {/* =========================================================================
              LEFT COLUMN: WELL-ORGANIZED EDITORIAL PRESENTATION (Aligned to Top)
             ========================================================================= */}
          <div className="lg:col-span-6 xl:col-span-5 space-y-6 sm:space-y-7 xl:space-y-8 text-start pt-1 lg:pt-2">
            
            {/* 1. Main Headline with distinct spacing between title parts */}
            <ScrollReveal animation="fade-up" delay={60} duration={650}>
              <h2 className="text-3xl sm:text-4xl md:text-5xl lg:text-[2.65rem] xl:text-[3.15rem] font-display font-extrabold uppercase tracking-tight text-zinc-900 dark:text-white leading-[1.12]">
                <span className="block text-zinc-900 dark:text-white mb-2 sm:mb-2.5">
                  {t('spaces', 'title_part1')}
                </span>
                <span className="block text-studio-red drop-shadow-[0_2px_15px_rgba(139,0,0,0.35)]">
                  {t('spaces', 'title_part2')}
                </span>
              </h2>
            </ScrollReveal>

            {/* 2. Narrative Paragraph (Well-Organized & Balanced) */}
            <ScrollReveal animation="fade-up" delay={120} duration={700}>
              <p className="text-sm sm:text-base md:text-lg text-zinc-600 dark:text-zinc-300 leading-relaxed font-normal max-w-xl">
                {t('spaces', 'description')}
              </p>
            </ScrollReveal>

            {/* 3. Structured Key Studio Highlights (Structured Cards for Full Space Harmony) */}
            <ScrollReveal animation="fade-up" delay={160} duration={650}>
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-3 sm:gap-3.5 max-w-lg">
                {features.map((feat, i) => (
                  <div
                    key={i}
                    className={`flex items-center gap-2.5 px-3.5 py-2.5 rounded-xl border text-xs sm:text-[13px] font-medium transition-all ${
                      isDark
                        ? 'bg-zinc-900/50 border-zinc-800 text-zinc-200'
                        : 'bg-white/70 border-zinc-200/90 text-zinc-800 shadow-sm'
                    }`}
                  >
                    <CheckCircle2 className="w-4 h-4 text-studio-red shrink-0" />
                    <span className="font-medium tracking-tight">{feat}</span>
                  </div>
                ))}
              </div>
            </ScrollReveal>

            {/* 4. CTA Button */}
            <ScrollReveal animation="fade-up" delay={200} duration={600}>
              <div className="pt-1">
                <button
                  type="button"
                  onClick={handleScrollToCatalogue}
                  className="inline-flex items-center gap-2.5 px-7 sm:px-8 py-3.5 sm:py-4 rounded-full bg-studio-red hover:bg-studio-redHover text-white font-bold text-xs sm:text-sm uppercase tracking-wider transition-all duration-300 shadow-xl shadow-studio-red/30 hover:shadow-studio-red/50 hover:scale-[1.02] active:scale-95 group cursor-pointer border border-studio-redHover/40"
                >
                  <span>{t('spaces', 'cta')}</span>
                  <ArrowRight className="w-4 h-4 transition-transform duration-300 group-hover:translate-x-1" />
                </button>
              </div>
            </ScrollReveal>

          </div>

          {/* =========================================================================
              RIGHT COLUMN: COMPACT 3-PHOTO COMPOSITION WITH 3D TILT ANIMATION
              - Placed on the right as requested ("f jenb dyal right section")
              - Smaller & taking less space ("chadin spaces 9l , osgher")
              - Preserves the 3D tilt hover animation ("kheli animation")
             ========================================================================= */}
          <div className="lg:col-span-6 xl:col-span-7 space-y-3 sm:space-y-3.5 max-w-xl lg:max-w-none mx-auto w-full">
            
            {/* PHOTO 1: TOP LANDSCAPE PHOTO (Compact & Sleek) */}
            <ScrollReveal animation="fade-left" delay={100} duration={700}>
              <TiltCard className="rounded-2xl sm:rounded-3xl overflow-hidden cursor-pointer group">
                <div
                  className={`relative aspect-[16/8] sm:aspect-[16/7.5] md:aspect-[16/7] w-full overflow-hidden rounded-2xl sm:rounded-3xl border transition-all duration-300 ${
                    isDark
                      ? 'bg-zinc-950 border-zinc-800/80 hover:border-studio-red/60 shadow-xl hover:shadow-2xl hover:shadow-studio-red/15'
                      : 'bg-white border-zinc-200/90 hover:border-studio-red/50 shadow-md hover:shadow-xl hover:shadow-zinc-900/10'
                  }`}
                >
                  <img
                    src="/images/studio-spaces/tra-podcast-camera-monitor.jpg"
                    alt="Plateau tournage TRA Studio vue écran régie et caméras 4K"
                    loading="lazy"
                    decoding="async"
                    className="w-full h-full object-cover object-center filter brightness-[0.98] contrast-[1.03] transition-transform duration-700 ease-out group-hover:scale-105"
                  />
                </div>
              </TiltCard>
            </ScrollReveal>

            {/* PHOTOS 2 & 3: TWO COMPACT PHOTOS SIDE BY SIDE (Bottom Grid) */}
            <div className="grid grid-cols-2 gap-3 sm:gap-3.5">
              
              {/* Photo 2: Bottom Left */}
              <ScrollReveal animation="fade-up" delay={180} duration={700}>
                <TiltCard className="rounded-xl sm:rounded-2xl overflow-hidden cursor-pointer group">
                  <div
                    className={`relative aspect-[16/10] sm:aspect-[16/9.5] w-full overflow-hidden rounded-xl sm:rounded-2xl border transition-all duration-300 ${
                      isDark
                        ? 'bg-zinc-950 border-zinc-800/80 hover:border-studio-red/60 shadow-lg hover:shadow-xl hover:shadow-studio-red/15'
                        : 'bg-white border-zinc-200/90 hover:border-studio-red/50 shadow-sm hover:shadow-md hover:shadow-zinc-900/10'
                    }`}
                  >
                    <img
                      src="/images/studio-spaces/tra-podcast-interview-session.jpg"
                      alt="Session d’interview live en studio chez TRA Studio"
                      loading="lazy"
                    decoding="async"
                      className="w-full h-full object-cover object-center filter brightness-[0.98] contrast-[1.03] transition-transform duration-700 ease-out group-hover:scale-105"
                    />
                  </div>
                </TiltCard>
              </ScrollReveal>

              {/* Photo 3: Bottom Right */}
              <ScrollReveal animation="fade-up" delay={240} duration={700}>
                <TiltCard className="rounded-xl sm:rounded-2xl overflow-hidden cursor-pointer group">
                  <div
                    className={`relative aspect-[16/10] sm:aspect-[16/9.5] w-full overflow-hidden rounded-xl sm:rounded-2xl border transition-all duration-300 ${
                      isDark
                        ? 'bg-zinc-950 border-zinc-800/80 hover:border-studio-red/60 shadow-lg hover:shadow-xl hover:shadow-studio-red/15'
                        : 'bg-white border-zinc-200/90 hover:border-studio-red/50 shadow-sm hover:shadow-md hover:shadow-zinc-900/10'
                    }`}
                  >
                    <img
                      src="/images/studio-spaces/tra-podcast-vintage-set.jpg"
                      alt="Décor chaleureux et plateau vintage prêt à tourner chez TRA Studio"
                      loading="lazy"
                    decoding="async"
                      className="w-full h-full object-cover object-center filter brightness-[0.98] contrast-[1.03] transition-transform duration-700 ease-out group-hover:scale-105"
                    />
                  </div>
                </TiltCard>
              </ScrollReveal>

            </div>

          </div>

        </div>
      </div>
    </section>
  );
};
