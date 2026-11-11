import React from 'react';
import { ArrowRight } from 'lucide-react';
import { ScrollReveal } from '../ui/ScrollReveal';
import { useThemeLanguage } from '../../context/ThemeLanguageContext';

interface StudioSpacesSectionProps {
  onExploreSpaces?: () => void;
  onExploreServices?: () => void;
}

export const StudioSpacesSection: React.FC<StudioSpacesSectionProps> = ({
  onExploreServices,
}) => {
  const { t, isRTL } = useThemeLanguage();

  const handleScrollToCatalogue = () => {
    if (onExploreServices) {
      onExploreServices();
    } else {
      const el = document.getElementById('services') || document.getElementById('catalogue');
      el?.scrollIntoView({ behavior: 'smooth' });
    }
  };

  return (
    <section
      id="univers"
      className="relative w-full py-16 sm:py-24 lg:py-28 bg-white dark:bg-[#0A0A0A] text-zinc-900 dark:text-zinc-100 overflow-hidden scroll-mt-20 border-b border-zinc-200 dark:border-zinc-900 select-none transition-colors duration-250"
    >
      {/* Subtle deep red ambient glow */}
      <div
        className="absolute top-1/2 left-1/4 -translate-y-1/2 w-[600px] h-[400px] bg-studio-red/10 rounded-full blur-[160px] pointer-events-none"
        aria-hidden="true"
      />

      {/* FULL-WIDTH SCREEN CONTAINER */}
      <div className="w-full px-4 sm:px-6 md:px-10 lg:px-12 xl:px-16 2xl:px-20 max-w-[1920px] mx-auto relative z-10">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-10 xl:gap-14 2xl:gap-16 items-center">
          
          {/* LEFT COLUMN: EDITORIAL PRESENTATION */}
          <div className="lg:col-span-5 xl:col-span-4 space-y-5 text-start">
            
            {/* 1. Headline */}
            <ScrollReveal animation="fade-up" delay={60} duration={650}>
              <h2 className="text-2xl sm:text-3xl md:text-4xl lg:text-[2.35rem] xl:text-[2.7rem] font-black uppercase tracking-tight text-zinc-900 dark:text-white leading-tight flex flex-wrap items-center gap-x-3 gap-y-1">
                <span>{t('spaces', 'title_part1')}</span>
                <span className="text-studio-red inline-flex items-center gap-x-2">
                  <span>{t('spaces', 'title_part2')}</span>
                </span>
              </h2>
            </ScrollReveal>

            {/* 2. Narrative Paragraph */}
            <ScrollReveal animation="fade-up" delay={120} duration={700}>
              <p className="text-sm sm:text-base text-zinc-600 dark:text-zinc-300 leading-relaxed font-normal">
                {t('spaces', 'description')}
              </p>
            </ScrollReveal>

            {/* 3. CTA Button */}
            <ScrollReveal animation="fade-up" delay={180} duration={600}>
              <div className="pt-2">
                <button
                  type="button"
                  onClick={handleScrollToCatalogue}
                  className="inline-flex items-center gap-2 px-6 sm:px-7 py-3.5 rounded-full bg-studio-red hover:bg-studio-redHover text-white font-bold text-xs uppercase tracking-wider transition-all duration-300 shadow-xl shadow-studio-red/30 hover:shadow-studio-red/50 hover:scale-[1.02] active:scale-95 group cursor-pointer border border-studio-redHover/40"
                >
                  <span>{t('spaces', 'cta')}</span>
                  <ArrowRight className={`w-3.5 h-3.5 transition-transform duration-300 ${
                    isRTL ? 'rotate-180 group-hover:-translate-x-1' : 'group-hover:translate-x-1'
                  }`} />
                </button>
              </div>
            </ScrollReveal>

          </div>

          {/* RIGHT COLUMN: ASYMMETRICAL 3-PHOTO COMPOSITION */}
          <div className="lg:col-span-7 xl:col-span-8 space-y-3.5 sm:space-y-4">
            
            {/* PHOTO 1: LARGE DOMINANT LANDSCAPE PHOTO (Top) */}
            <ScrollReveal animation="fade-left" delay={100} duration={750}>
              <div className="group relative rounded-2xl sm:rounded-3xl overflow-hidden bg-zinc-100 dark:bg-zinc-950 border border-zinc-200 dark:border-zinc-800/80 hover:border-studio-red/50 shadow-xl dark:shadow-2xl transition-all duration-500">
                <div className="relative aspect-[16/9] sm:aspect-[16/9] md:aspect-[16/8.5] w-full overflow-hidden">
                  <img
                    src="./images/studio-spaces/tra-monitor-camera-view.jpg"
                    alt="Plateau podcast TRA Studio vue écran régie et caméras 4K"
                    loading="lazy"
                    className="w-full h-full object-cover object-center filter brightness-[0.98] contrast-[1.03] transition-transform duration-700 ease-out group-hover:scale-[1.03]"
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-black/50 via-transparent to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-300 pointer-events-none" />
                </div>
              </div>
            </ScrollReveal>

            {/* PHOTOS 2 & 3: TWO SIDE-BY-SIDE PHOTOS (Bottom) */}
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-3.5 sm:gap-4">
              
              {/* Photo 2: Left */}
              <ScrollReveal animation="fade-up" delay={200} duration={700}>
                <div className="group relative rounded-2xl sm:rounded-3xl overflow-hidden bg-zinc-100 dark:bg-zinc-950 border border-zinc-200 dark:border-zinc-800/80 hover:border-studio-red/50 shadow-xl dark:shadow-2xl transition-all duration-500">
                  <div className="relative aspect-[4/3] sm:aspect-[4/3.2] w-full overflow-hidden">
                    <img
                      src="./images/studio-spaces/tra-podcast-interview-live.jpg"
                      alt="Session d’interview live en studio chez TRA Studio"
                      loading="lazy"
                      className="w-full h-full object-cover object-center filter brightness-[0.98] contrast-[1.03] transition-transform duration-700 ease-out group-hover:scale-[1.04]"
                    />
                    <div className="absolute inset-0 bg-gradient-to-t from-black/50 via-transparent to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-300 pointer-events-none" />
                  </div>
                </div>
              </ScrollReveal>

              {/* Photo 3: Right */}
              <ScrollReveal animation="fade-up" delay={300} duration={700}>
                <div className="group relative rounded-2xl sm:rounded-3xl overflow-hidden bg-zinc-100 dark:bg-zinc-950 border border-zinc-200 dark:border-zinc-800/80 hover:border-studio-red/50 shadow-xl dark:shadow-2xl transition-all duration-500">
                  <div className="relative aspect-[4/3] sm:aspect-[4/3.2] w-full overflow-hidden">
                    <img
                      src="./images/studio-spaces/tra-vintage-set-decor.jpg"
                      alt="Décor chaleureux et plateau vintage prêt à tourner chez TRA Studio"
                      loading="lazy"
                      className="w-full h-full object-cover object-center filter brightness-[0.98] contrast-[1.03] transition-transform duration-700 ease-out group-hover:scale-[1.04]"
                    />
                    <div className="absolute inset-0 bg-gradient-to-t from-black/50 via-transparent to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-300 pointer-events-none" />
                  </div>
                </div>
              </ScrollReveal>

            </div>

          </div>

        </div>
      </div>
    </section>
  );
};
