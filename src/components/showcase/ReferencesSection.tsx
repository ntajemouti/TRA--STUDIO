import React, { useState } from 'react';
import { ScrollReveal } from '../ui/ScrollReveal';
import { useThemeLanguage } from '../../context/ThemeLanguageContext';

export interface ReferenceLogo {
  id: string;
  name: string;
  categoryFr: string;
  categoryEn: string;
  logoUrlLight: string;
  logoUrlDark: string;
}

// 13 authentic client references from TRA Studio with High-Definition Light and Dark assets
export const CLIENT_REFERENCES: ReferenceLogo[] = [
  {
    id: 'colorado',
    name: 'Colorado',
    categoryFr: 'Peintures & Décoration',
    categoryEn: 'Paints & Decor',
    logoUrlLight: './images/references/ref-light-colorado.png',
    logoUrlDark: './images/references/ref-dark-colorado.png',
  },
  {
    id: 'cmr',
    name: 'CMR',
    categoryFr: 'Caisse Marocaine des Retraites',
    categoryEn: 'Pensions & Social Security',
    logoUrlLight: './images/references/ref-light-cmr.png',
    logoUrlDark: './images/references/ref-dark-cmr.png',
  },
  {
    id: 'narsa',
    name: 'NARSA',
    categoryFr: 'Sécurité Routière',
    categoryEn: 'National Road Safety',
    logoUrlLight: './images/references/ref-light-narsa.png',
    logoUrlDark: './images/references/ref-dark-narsa.png',
  },
  {
    id: 'cndp',
    name: 'CNDP',
    categoryFr: 'Protection des Données',
    categoryEn: 'Data Privacy Authority',
    logoUrlLight: './images/references/ref-light-cndp.png',
    logoUrlDark: './images/references/ref-dark-cndp.png',
  },
  {
    id: 'onssa',
    name: 'ONSSA',
    categoryFr: 'Sécurité Sanitaire',
    categoryEn: 'Food Safety Authority',
    logoUrlLight: './images/references/ref-light-onssa.png',
    logoUrlDark: './images/references/ref-dark-onssa.png',
  },
  {
    id: 'suez',
    name: 'Suez',
    categoryFr: 'Services & Environnement',
    categoryEn: 'Environmental Services',
    logoUrlLight: './images/references/suez.svg',
    logoUrlDark: './images/references/suez-dark.svg',
  },
  {
    id: 'benda',
    name: 'Benda',
    categoryFr: 'Marque & Design',
    categoryEn: 'Brand & Creative Studio',
    logoUrlLight: './images/references/ref-light-benda.png',
    logoUrlDark: './images/references/ref-dark-benda.png',
  },
  {
    id: 'solamta',
    name: 'Solamta',
    categoryFr: 'Industrie & Énergie',
    categoryEn: 'Industrial & Energy Solutions',
    logoUrlLight: './images/references/ref-light-solamta.png',
    logoUrlDark: './images/references/ref-dark-solamta.png',
  },
  {
    id: 'sprite',
    name: 'Sprite',
    categoryFr: 'Agroalimentaire & Boissons',
    categoryEn: 'Beverage Brand',
    logoUrlLight: './images/references/sprite.svg',
    logoUrlDark: './images/references/sprite.svg',
  },
  {
    id: 'glovo',
    name: 'Glovo',
    categoryFr: 'Technologie & Livraison',
    categoryEn: 'On-Demand Delivery',
    logoUrlLight: './images/references/glovo.svg',
    logoUrlDark: './images/references/glovo-dark.svg',
  },
  {
    id: 'moissons',
    name: 'Moissons',
    categoryFr: 'Boulangerie & Pâtisserie',
    categoryEn: 'Artisan Bakery & Pastry',
    logoUrlLight: './images/references/ref-light-moissons.png',
    logoUrlDark: './images/references/ref-dark-moissons.png',
  },
  {
    id: 'be-live',
    name: 'Be Live Hotels',
    categoryFr: 'Hôtellerie & Luxe',
    categoryEn: 'Luxury Hospitality',
    logoUrlLight: './images/references/ref-light-be-live.png',
    logoUrlDark: './images/references/ref-dark-be-live.png',
  },
  {
    id: 'anda',
    name: 'ANDA',
    categoryFr: 'Aquaculture Nationale',
    categoryEn: 'National Aquaculture Agency',
    logoUrlLight: './images/references/ref-light-anda.png',
    logoUrlDark: './images/references/ref-dark-anda.png',
  },
];

// Duplicated for 0% -> -50% seamless endless ticker
const MARQUEE_ITEMS = [...CLIENT_REFERENCES, ...CLIENT_REFERENCES];

export const ReferencesSection: React.FC = () => {
  const { t, language, isDark } = useThemeLanguage();
  const [isPaused, setIsPaused] = useState(false);
  const [activeBrand, setActiveBrand] = useState<ReferenceLogo | null>(null);

  return (
    <section
      id="references"
      className="py-14 sm:py-20 scroll-mt-20 relative overflow-hidden transition-colors duration-300 bg-transparent text-zinc-900 dark:text-white"
    >
      {/* Ambient Red Glow in Background */}
      <div
        className={`absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[700px] h-[300px] rounded-full blur-[160px] pointer-events-none transition-opacity duration-300 ${
          isDark ? 'bg-studio-red/10 opacity-100' : 'bg-studio-red/5 opacity-60'
        }`}
      />

      <div className="w-full max-w-[1920px] mx-auto px-4 sm:px-6 md:px-10 lg:px-12 xl:px-16 2xl:px-20 space-y-8 sm:space-y-10 relative z-10">
        
        {/* =========================================================================
            HEADER: Elite Studio References Header (Redesigned & Punchy)
           ========================================================================= */}
        <ScrollReveal animation="fade-down">
          <div className="text-center max-w-4xl mx-auto px-4 space-y-3.5 sm:space-y-4">
            
            {/* 1. Subtle Eyebrow Studio Badge */}
            <div className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full text-[11px] font-mono tracking-widest uppercase bg-zinc-900/60 dark:bg-zinc-900/80 border border-zinc-200 dark:border-zinc-800 text-zinc-700 dark:text-zinc-300 shadow-sm">
              <span className="w-1.5 h-1.5 rounded-full bg-studio-red animate-pulse" />
              <span>{t('references', 'badge')}</span>
            </div>

            {/* 2. Bold, Punchy Headline */}
            <h2 className="text-2xl sm:text-3xl md:text-4xl lg:text-5xl font-display font-extrabold uppercase leading-tight tracking-tight">
              <span className={isDark ? 'text-white' : 'text-zinc-950'}>
                {t('references', 'title_part1')}{' '}
              </span>
              <span className="text-studio-red drop-shadow-[0_2px_15px_rgba(139,0,0,0.35)]">
                {t('references', 'title_part2')}
              </span>
            </h2>

            {/* 3. Three Sleek Category Micro-Pills (Replaces boring paragraph) */}
            <div className="flex flex-wrap items-center justify-center gap-2 sm:gap-3 pt-1">
              <span
                className={`px-3 py-1 rounded-full text-xs font-mono uppercase tracking-wider border transition-all ${
                  isDark
                    ? 'bg-zinc-900/40 border-zinc-800/80 text-zinc-300'
                    : 'bg-white/70 border-zinc-200 text-zinc-700 shadow-sm'
                }`}
              >
                {t('references', 'tag_institutions')}
              </span>
              <span className="text-studio-red font-bold hidden sm:inline">•</span>
              <span
                className={`px-3 py-1 rounded-full text-xs font-mono uppercase tracking-wider border transition-all ${
                  isDark
                    ? 'bg-zinc-900/40 border-zinc-800/80 text-zinc-300'
                    : 'bg-white/70 border-zinc-200 text-zinc-700 shadow-sm'
                }`}
              >
                {t('references', 'tag_brands')}
              </span>
              <span className="text-studio-red font-bold hidden sm:inline">•</span>
              <span
                className={`px-3 py-1 rounded-full text-xs font-mono uppercase tracking-wider border transition-all ${
                  isDark
                    ? 'bg-zinc-900/40 border-zinc-800/80 text-zinc-300'
                    : 'bg-white/70 border-zinc-200 text-zinc-700 shadow-sm'
                }`}
              >
                {t('references', 'tag_media')}
              </span>
            </div>

          </div>
        </ScrollReveal>

        {/* =========================================================================
            CONTINUOUS INFINITE TICKER (MOUVEMENT CONTINU)
            - En Light Mode: Cadres blancs éclatants ("khasha tweli byda f light")
            - En Dark Mode: Cadres studio élégants bg-[#131316] avec bordure subtile
            - Logos haute définition (Vector SVG & HD anti-aliased) 100% lisibles
           ========================================================================= */}
        <div
          className="relative w-full overflow-hidden py-6 sm:py-8 select-none group"
          onMouseEnter={() => setIsPaused(true)}
          onMouseLeave={() => {
            setIsPaused(false);
            setActiveBrand(null);
          }}
          onTouchStart={() => setIsPaused(true)}
          onTouchEnd={() => setIsPaused(false)}
        >
          {/* Left Fade Gradient Mask */}
          <div
            className={`absolute left-0 top-0 bottom-0 w-20 sm:w-32 md:w-48 z-20 pointer-events-none transition-colors duration-300 ${
              isDark
                ? 'bg-gradient-to-r from-[#0A0A0A] to-transparent'
                : 'bg-gradient-to-r from-white to-transparent'
            }`}
          />

          {/* Right Fade Gradient Mask */}
          <div
            className={`absolute right-0 top-0 bottom-0 w-20 sm:w-32 md:w-48 z-20 pointer-events-none transition-colors duration-300 ${
              isDark
                ? 'bg-gradient-to-l from-[#0A0A0A] to-transparent'
                : 'bg-gradient-to-l from-white to-transparent'
            }`}
          />

          {/* Continuous Running Track: Pure Floating Large Logos */}
          <div
            className="flex items-center gap-10 sm:gap-14 md:gap-18 lg:gap-24 w-max animate-marquee"
            style={{
              animationPlayState: isPaused ? 'paused' : 'running',
              animationDuration: '38s',
            }}
          >
            {MARQUEE_ITEMS.map((brand, index) => {
              const isHovered = activeBrand?.id === brand.id;
              const logoSrc = isDark ? brand.logoUrlDark : brand.logoUrlLight;

              return (
                <div
                  key={`${brand.id}-${index}`}
                  className="flex-shrink-0 flex items-center justify-center py-2 px-3 transition-transform duration-300 cursor-pointer"
                  onMouseEnter={() => setActiveBrand(brand)}
                >
                  <img
                    src={logoSrc}
                    alt={`${brand.name} logo`}
                    className={`h-12 sm:h-16 md:h-20 lg:h-22 xl:h-24 w-auto max-w-[160px] sm:max-w-[200px] md:max-w-[250px] lg:max-w-[280px] xl:max-w-[320px] object-contain transition-all duration-300 ${
                      isHovered
                        ? 'scale-110 opacity-100 filter drop-shadow-lg'
                        : isDark
                          ? 'opacity-85 hover:opacity-100'
                          : 'opacity-85 hover:opacity-100'
                    }`}
                    loading="lazy"
                  />
                </div>
              );
            })}
          </div>
        </div>

      </div>
    </section>
  );
};
