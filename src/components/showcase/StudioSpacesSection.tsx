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
      className="relative w-full py-14 sm:py-18 lg:py-20 bg-white dark:bg-[#0A0A0A] text-zinc-900 dark:text-zinc-100 overflow-hidden scroll-mt-20 border-b border-zinc-200 dark:border-zinc-900 select-none transition-colors duration-250"
    >
      {/* Subtle deep red ambient glow */}
      <div
        className="absolute top-1/2 left-1/3 -translate-y-1/2 w-[600px] h-[350px] bg-studio-red/8 rounded-full blur-[160px] pointer-events-none"
        aria-hidden="true"
      />

      {/* FULL-WIDTH SCREEN CONTAINER */}
      <div className="w-full px-4 sm:px-6 md:px-10 lg:px-12 xl:px-16 2xl:px-20 max-w-[1920px] mx-auto relative z-10">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-10 xl:gap-14 items-center">
          
          {/* =========================================================================
              LEFT COLUMN: WELL-ORGANIZED EDITORIAL PRESENTATION
             ========================================================================= */}
          <div className="lg:col-span-6 xl:col-span-5 space-y-5 sm:space-y-6 text-start">
            
            {/* 1. Eyebrow Badge */}
            <ScrollReveal animation="fade-down" duration={600}>
              <div
                className={`inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full text-[11px] font-mono tracking-widest uppercase shadow-sm ${
                  isDark
                    ? 'bg-zinc-900/90 border border-zinc-800 text-zinc-300'
                    : 'bg-white border border-zinc-300 text-zinc-700'
                }`}
              >
                <span className="w-1.5 h-1.5 rounded-full bg-studio-red animate-pulse" />
                <span>{t('spaces', 'eyebrow')}</span>
              </div>
            </ScrollReveal>

            {/* 2. Main Headline */}
            <ScrollReveal animation="fade-up" delay={60} duration={650}>
              <h2 className="text-2xl sm:text-3xl md:text-4xl lg:text-[2.5rem] xl:text-[2.85rem] font-display font-extrabold uppercase tracking-normal text-zinc-900 dark:text-white leading-[1.14]">
                <span>{t('spaces', 'title_part1')}{' '}</span>
                <span className="text-studio-red drop-shadow-[0_2px_15px_rgba(139,0,0,0.35)]">
                  {t('spaces', 'title_part2')}
                </span>
              </h2>
            </ScrollReveal>

            {/* 3. Narrative Paragraph (Well-Organized & Balanced) */}
            <ScrollReveal animation="fade-up" delay={120} duration={700}>
              <p className="text-sm sm:text-base md:text-base lg:text-lg text-zinc-600 dark:text-zinc-300 leading-relaxed font-normal max-w-xl">
                {t('spaces', 'description')}
              </p>
            </ScrollReveal>

            {/* 4. Structured Key Studio Highlights */}
            <ScrollReveal animation="fade-up" delay={160} duration={650}>
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-2.5 pt-1 max-w-lg">
                {features.map((feat, i) => (
                  <div key={i} className="flex items-center gap-2 text-xs sm:text-[13px] font-medium text-zinc-700 dark:text-zinc-300">
                    <CheckCircle2 className="w-3.5 h-3.5 text-studio-red shrink-0" />
                    <span>{feat}</span>
                  </div>
                ))}
              </div>
            </ScrollReveal>

            {/* 5. CTA Button */}
            <ScrollReveal animation="fade-up" delay={200} duration={600}>
              <div className="pt-2">
                <button
                  type="button"
                  onClick={handleScrollToCatalogue}
                  className="inline-flex items-center gap-2 px-6 sm:px-7 py-3.5 rounded-full bg-studio-red hover:bg-studio-redHover text-white font-bold text-xs uppercase tracking-wider transition-all duration-300 shadow-xl shadow-studio-red/30 hover:shadow-studio-red/50 hover:scale-[1.02] active:scale-95 group cursor-pointer border border-studio-redHover/40"
                >
                  <span>{t('spaces', 'cta')}</span>
                  <ArrowRight className="w-3.5 h-3.5 transition-transform duration-300 group-hover:translate-x-1" />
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
                    src="./images/studio-spaces/tra-podcast-camera-monitor.jpg"
                    alt="Plateau podcast TRA Studio vue écran régie et caméras 4K"
                    loading="lazy"
                    className="w-full h-full object-cover object-center filter brightness-[0.98] contrast-[1.03] transition-transform duration-700 ease-out group-hover:scale-105"
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-black/50 via-transparent to-transparent pointer-events-none" />

                  {/* Top Set Badge */}
                  <div className="absolute top-3 left-3 z-20">
                    <span className="px-2.5 py-0.5 rounded-full bg-black/65 backdrop-blur-md border border-white/15 text-white text-[10px] font-mono tracking-wider uppercase flex items-center gap-1.5 shadow-sm">
                      <span className="w-1.5 h-1.5 rounded-full bg-studio-red" />
                      <span>{language === 'en' ? 'Set 01 • Multicam 4K' : 'Set 01 • Multicam 4K'}</span>
                    </span>
                  </div>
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
                      src="./images/studio-spaces/tra-podcast-interview-session.jpg"
                      alt="Session d’interview live en studio chez TRA Studio"
                      loading="lazy"
                      className="w-full h-full object-cover object-center filter brightness-[0.98] contrast-[1.03] transition-transform duration-700 ease-out group-hover:scale-105"
                    />
                    <div className="absolute inset-0 bg-gradient-to-t from-black/50 via-transparent to-transparent pointer-events-none" />

                    {/* Badge */}
                    <div className="absolute top-2.5 left-2.5 z-20">
                      <span className="px-2 py-0.5 rounded-full bg-black/65 backdrop-blur-md border border-white/15 text-white text-[9px] font-mono tracking-wider uppercase flex items-center gap-1 shadow-sm">
                        <span className="w-1 h-1 rounded-full bg-studio-red" />
                        <span>{language === 'en' ? 'Set 02' : 'Set 02'}</span>
                      </span>
                    </div>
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
                      src="./images/studio-spaces/tra-podcast-vintage-set.jpg"
                      alt="Décor chaleureux et plateau vintage prêt à tourner chez TRA Studio"
                      loading="lazy"
                      className="w-full h-full object-cover object-center filter brightness-[0.98] contrast-[1.03] transition-transform duration-700 ease-out group-hover:scale-105"
                    />
                    <div className="absolute inset-0 bg-gradient-to-t from-black/50 via-transparent to-transparent pointer-events-none" />

                    {/* Badge */}
                    <div className="absolute top-2.5 left-2.5 z-20">
                      <span className="px-2 py-0.5 rounded-full bg-black/65 backdrop-blur-md border border-white/15 text-white text-[9px] font-mono tracking-wider uppercase flex items-center gap-1 shadow-sm">
                        <span className="w-1 h-1 rounded-full bg-studio-red" />
                        <span>{language === 'en' ? 'Set 03' : 'Set 03'}</span>
                      </span>
                    </div>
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
