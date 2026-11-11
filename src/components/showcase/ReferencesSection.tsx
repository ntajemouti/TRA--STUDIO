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
    logoUrlDark: './images/references/glovo.svg',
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
    logoUrlDark: './images/references/anda.svg',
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
      className={`py-14 sm:py-20 scroll-mt-20 relative overflow-hidden transition-colors duration-300 ${
        isDark
          ? 'bg-[#060606] text-white border-y border-zinc-900/90'
          : 'bg-[#F9FAFB] text-zinc-900 border-y border-zinc-200/90'
      }`}
    >
      {/* Ambient Red Glow in Background */}
      <div
        className={`absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[700px] h-[300px] rounded-full blur-[160px] pointer-events-none transition-opacity duration-300 ${
          isDark ? 'bg-studio-red/10 opacity-100' : 'bg-studio-red/5 opacity-60'
        }`}
      />

      <div className="w-full space-y-8 sm:space-y-10 relative z-10">
        
        {/* =========================================================================
            HEADER: Editorial Title & Subtitle with Generous Spacing
           ========================================================================= */}
        <ScrollReveal animation="fade-down">
          <div className="text-center max-w-3xl mx-auto px-4 space-y-4">
            <div
              className={`inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full text-[11px] font-mono tracking-widest uppercase shadow-sm ${
                isDark
                  ? 'bg-zinc-900/90 border border-zinc-800 text-zinc-300'
                  : 'bg-white border border-zinc-300 text-zinc-700'
              }`}
            >
              <span className="w-1.5 h-1.5 rounded-full bg-studio-red animate-pulse" />
              <span>{t('references', 'badge')}</span>
            </div>

            <h2 className="text-2xl sm:text-3xl md:text-4xl lg:text-5xl font-display font-extrabold uppercase leading-snug tracking-normal">
              <span className={isDark ? 'text-white' : 'text-zinc-950'}>
                {t('references', 'title_part1')}{' '}
              </span>
              <span className="text-studio-red drop-shadow-[0_2px_15px_rgba(139,0,0,0.35)]">
                {t('references', 'title_part2')}
              </span>
            </h2>

            <p
              className={`text-xs sm:text-sm md:text-base font-normal leading-relaxed max-w-2xl mx-auto ${
                isDark ? 'text-zinc-400' : 'text-zinc-600'
              }`}
            >
              {t('references', 'subtitle')}
            </p>
          </div>
        </ScrollReveal>

        {/* =========================================================================
            CONTINUOUS INFINITE TICKER (MOUVEMENT CONTINU AVEC PAUSE SURVOL)
            - En Light Mode: Cadres blancs éclatants ("khasha tweli byda f light")
            - En Dark Mode: Cadres 100% noirs purs
            - Logos haute définition (Vector SVG & HD anti-aliased) sans pixellisation
           ========================================================================= */}
        <div
          className="relative w-full overflow-hidden py-4 select-none group"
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
            className={`absolute left-0 top-0 bottom-0 w-16 sm:w-28 md:w-40 z-20 pointer-events-none transition-colors duration-300 ${
              isDark
                ? 'bg-gradient-to-r from-[#060606] to-transparent'
                : 'bg-gradient-to-r from-[#F9FAFB] to-transparent'
            }`}
          />

          {/* Right Fade Gradient Mask */}
          <div
            className={`absolute right-0 top-0 bottom-0 w-16 sm:w-28 md:w-40 z-20 pointer-events-none transition-colors duration-300 ${
              isDark
                ? 'bg-gradient-to-l from-[#060606] to-transparent'
                : 'bg-gradient-to-l from-[#F9FAFB] to-transparent'
            }`}
          />

          {/* Continuous Running Track */}
          <div
            className="flex items-center gap-4 sm:gap-6 w-max animate-marquee"
            style={{
              animationPlayState: isPaused ? 'paused' : 'running',
              animationDuration: '32s',
            }}
          >
            {MARQUEE_ITEMS.map((brand, index) => {
              const isHoveredCard = activeBrand?.id === brand.id;
              const category = language === 'en' ? brand.categoryEn : brand.categoryFr;
              const logoSrc = isDark ? brand.logoUrlDark : brand.logoUrlLight;

              return (
                <div
                  key={`${brand.id}-${index}`}
                  className="flex-shrink-0"
                  onMouseEnter={() => setActiveBrand(brand)}
                >
                  {/* Cadre Adaptatif: Blanc en Light Mode, Noir pur en Dark Mode */}
                  <div
                    className={`relative w-[190px] sm:w-[220px] md:w-[240px] h-[105px] sm:h-[115px] rounded-2xl p-4 flex flex-col items-center justify-center transition-all duration-300 cursor-pointer ${
                      isDark
                        ? isHoveredCard
                          ? 'bg-[#000000] border-2 border-studio-red shadow-2xl shadow-studio-red/25 -translate-y-1.5 scale-105'
                          : 'bg-[#000000] border border-zinc-800/90 shadow-xl hover:border-zinc-700'
                        : isHoveredCard
                          ? 'bg-white border-2 border-studio-red shadow-2xl shadow-studio-red/20 -translate-y-1.5 scale-105'
                          : 'bg-white border border-zinc-200/90 shadow-md shadow-zinc-900/5 hover:border-zinc-400'
                    }`}
                  >
                    {/* Centered Brand Logo Image (Vector SVG / High-Res PNG) */}
                    <div className="w-full h-[58px] sm:h-[64px] flex items-center justify-center overflow-hidden">
                      <img
                        src={logoSrc}
                        alt={`${brand.name} logo`}
                        className={`max-h-full max-w-[85%] object-contain transition-transform duration-300 ${
                          isHoveredCard ? 'scale-110 filter brightness-105' : 'opacity-95'
                        }`}
                        loading="lazy"
                      />
                    </div>

                    {/* Subtitle / Category underneath */}
                    <p
                      className={`text-[10px] tracking-wide font-medium truncate max-w-full text-center transition-colors duration-200 mt-1.5 ${
                        isHoveredCard
                          ? 'text-studio-red font-bold'
                          : isDark
                            ? 'text-zinc-400'
                            : 'text-zinc-500'
                      }`}
                    >
                      {category}
                    </p>
                  </div>
                </div>
              );
            })}
          </div>
        </div>

        {/* Hover Pause Hint */}
        <p
          className={`text-center text-[11px] tracking-wider font-mono ${
            isDark ? 'text-zinc-500' : 'text-zinc-400'
          }`}
        >
          {t('references', 'hover_tip')}
        </p>

      </div>
    </section>
  );
};
