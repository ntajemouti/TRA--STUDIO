import React, { useState } from 'react';
import { ScrollReveal } from '../ui/ScrollReveal';
import { useThemeLanguage } from '../../context/ThemeLanguageContext';

export interface ReferenceLogo {
  id: string;
  name: string;
  categoryFr: string;
  categoryEn: string;
  logoUrl: string;
}

// 13 authentic client references from TRA Studio (Pristine transparent dark-mode logos)
export const CLIENT_REFERENCES: ReferenceLogo[] = [
  { id: 'colorado', name: 'Colorado', categoryFr: 'Peintures & Décoration', categoryEn: 'Paints & Decor', logoUrl: './images/references/dark-colorado.png' },
  { id: 'cmr', name: 'CMR', categoryFr: 'Caisse Marocaine des Retraites', categoryEn: 'Pensions & Social Security', logoUrl: './images/references/dark-cmr.png' },
  { id: 'narsa', name: 'NARSA', categoryFr: 'Sécurité Routière', categoryEn: 'National Road Safety', logoUrl: './images/references/dark-narsa.png' },
  { id: 'cndp', name: 'CNDP', categoryFr: 'Protection des Données', categoryEn: 'Data Privacy Authority', logoUrl: './images/references/dark-cndp.png' },
  { id: 'onssa', name: 'ONSSA', categoryFr: 'Sécurité Sanitaire', categoryEn: 'Food Safety Authority', logoUrl: './images/references/dark-onssa.png' },
  { id: 'suez', name: 'Suez', categoryFr: 'Services & Environnement', categoryEn: 'Environmental Services', logoUrl: './images/references/dark-suez.png' },
  { id: 'benda', name: 'Benda', categoryFr: 'Marque & Design', categoryEn: 'Brand & Creative Studio', logoUrl: './images/references/dark-benda.png' },
  { id: 'solamta', name: 'Solamta', categoryFr: 'Industrie & Énergie', categoryEn: 'Industrial & Energy Solutions', logoUrl: './images/references/dark-solamta.png' },
  { id: 'sprite', name: 'Sprite', categoryFr: 'Agroalimentaire & Boissons', categoryEn: 'Beverage Brand', logoUrl: './images/references/dark-sprite.png' },
  { id: 'glovo', name: 'Glovo', categoryFr: 'Technologie & Livraison', categoryEn: 'On-Demand Delivery', logoUrl: './images/references/dark-glovo.png' },
  { id: 'moissons', name: 'Moissons', categoryFr: 'Boulangerie & Pâtisserie', categoryEn: 'Artisan Bakery & Pastry', logoUrl: './images/references/dark-moissons.png' },
  { id: 'be-live', name: 'Be Live Hotels', categoryFr: 'Hôtellerie & Luxe', categoryEn: 'Luxury Hospitality', logoUrl: './images/references/dark-be-live.png' },
  { id: 'anda', name: 'ANDA', categoryFr: 'Aquaculture Nationale', categoryEn: 'National Aquaculture Agency', logoUrl: './images/references/dark-anda.png' },
];

// Duplicated for 0% -> -50% seamless endless ticker
const MARQUEE_ITEMS = [...CLIENT_REFERENCES, ...CLIENT_REFERENCES];

export const ReferencesSection: React.FC = () => {
  const { t, language } = useThemeLanguage();
  const [isPaused, setIsPaused] = useState(false);
  const [activeBrand, setActiveBrand] = useState<ReferenceLogo | null>(null);

  return (
    <section id="references" className="py-14 sm:py-20 bg-[#060606] text-white scroll-mt-20 relative overflow-hidden border-y border-zinc-900/90 transition-colors duration-250">
      {/* Ambient Red Glow in Background */}
      <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[700px] h-[300px] bg-studio-red/8 rounded-full blur-[160px] pointer-events-none" />

      <div className="w-full space-y-8 sm:space-y-10 relative z-10">
        
        {/* =========================================================================
            HEADER: Editorial Title & Subtitle
           ========================================================================= */}
        <ScrollReveal animation="fade-down">
          <div className="text-center max-w-3xl mx-auto px-4 space-y-3">
            <div className="inline-flex items-center gap-2 px-3.5 py-1 rounded-full bg-zinc-900/90 border border-zinc-800 text-[11px] font-mono tracking-widest text-zinc-300 uppercase shadow-sm">
              <span className="w-1.5 h-1.5 rounded-full bg-studio-red animate-pulse" />
              <span>{t('references', 'badge')}</span>
            </div>

            <h2 className="text-3xl sm:text-4xl md:text-5xl font-display font-extrabold tracking-tight uppercase leading-tight">
              <span className="text-white">{t('references', 'title_part1')} </span>
              <span className="text-studio-red drop-shadow-[0_2px_15px_rgba(139,0,0,0.4)]">
                {t('references', 'title_part2')}
              </span>
            </h2>

            <p className="text-xs sm:text-sm md:text-base text-zinc-400 font-normal leading-relaxed max-w-2xl mx-auto">
              {t('references', 'subtitle')}
            </p>
          </div>
        </ScrollReveal>

        {/* =========================================================================
            CONTINUOUS INFINITE TICKER (MOUVEMENT CONTINU AVEC PAUSE SURVOL)
            - Cadres 100% NOIRS ("kolo khel maykounch hes byed")
            - Logo centré au milieu de chaque cadre sans aucun rectangle blanc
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
          <div className="absolute left-0 top-0 bottom-0 w-16 sm:w-28 md:w-40 bg-gradient-to-r from-[#060606] to-transparent z-20 pointer-events-none" />

          {/* Right Fade Gradient Mask */}
          <div className="absolute right-0 top-0 bottom-0 w-16 sm:w-28 md:w-40 bg-gradient-to-l from-[#060606] to-transparent z-20 pointer-events-none" />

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

              return (
                <div
                  key={`${brand.id}-${index}`}
                  className="flex-shrink-0"
                  onMouseEnter={() => setActiveBrand(brand)}
                >
                  {/* Cadre PURE BLACK sans aucune trace blanche */}
                  <div
                    className={`relative w-[190px] sm:w-[220px] md:w-[240px] h-[105px] sm:h-[115px] rounded-2xl p-4 flex flex-col items-center justify-center transition-all duration-300 cursor-pointer ${
                      isHoveredCard
                        ? 'bg-[#000000] border-2 border-studio-red shadow-2xl shadow-studio-red/25 -translate-y-1.5 scale-105'
                        : 'bg-[#000000] border border-zinc-800/90 shadow-xl hover:border-zinc-700'
                    }`}
                  >
                    {/* Centered Brand Logo Image (Transparent PNG, No white box) */}
                    <div className="w-full h-[58px] sm:h-[64px] flex items-center justify-center overflow-hidden">
                      <img
                        src={brand.logoUrl}
                        alt={`${brand.name} logo`}
                        className={`max-h-full max-w-[80%] object-contain transition-transform duration-300 ${
                          isHoveredCard ? 'scale-110 filter brightness-110' : 'opacity-90'
                        }`}
                        loading="lazy"
                      />
                    </div>

                    {/* Subtitle / Category underneath */}
                    <p className={`text-[10px] tracking-wide font-medium truncate max-w-full text-center transition-colors duration-200 mt-1 ${
                      isHoveredCard ? 'text-studio-red font-bold' : 'text-zinc-400'
                    }`}>
                      {category}
                    </p>
                  </div>
                </div>
              );
            })}
          </div>
        </div>

        {/* Hover Pause Hint */}
        <p className="text-center text-[11px] text-zinc-500 tracking-wider font-mono">
          {t('references', 'hover_tip')}
        </p>

      </div>
    </section>
  );
};
