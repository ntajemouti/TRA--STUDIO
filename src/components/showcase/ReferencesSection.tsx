import React, { useState } from 'react';
import { ScrollReveal } from '../ui/ScrollReveal';
import { useThemeLanguage } from '../../context/ThemeLanguageContext';

export interface ReferenceLogo {
  id: string;
  name: string;
  categoryFr: string;
  categoryAr: string;
  logoUrl: string;
}

// 13 authentic client references from TRA Studio
export const CLIENT_REFERENCES: ReferenceLogo[] = [
  { id: 'colorado', name: 'Colorado', categoryFr: 'Peintures & Décoration', categoryAr: 'صباغة وديكور', logoUrl: './images/references/colorado.png' },
  { id: 'cmr', name: 'CMR', categoryFr: 'Caisse Marocaine des Retraites', categoryAr: 'الصندوق المغربي للتقاعد', logoUrl: './images/references/cmr.png' },
  { id: 'narsa', name: 'NARSA', categoryFr: 'Sécurité Routière', categoryAr: 'السلامة الطرقية', logoUrl: './images/references/narsa.png' },
  { id: 'cndp', name: 'CNDP', categoryFr: 'Protection des Données', categoryAr: 'حماية المعطيات الشخصية', logoUrl: './images/references/cndp.png' },
  { id: 'onssa', name: 'ONSSA', categoryFr: 'Sécurité Sanitaire', categoryAr: 'السلامة الصحية', logoUrl: './images/references/onssa.png' },
  { id: 'suez', name: 'Suez', categoryFr: 'Services & Environnement', categoryAr: 'البيئة والخدمات', logoUrl: './images/references/suez.png' },
  { id: 'benda', name: 'Benda', categoryFr: 'Marque & Design', categoryAr: 'تصميم وعلامات تجارية', logoUrl: './images/references/benda.png' },
  { id: 'solamta', name: 'Solamta', categoryFr: 'Industrie & Énergie', categoryAr: 'صناعة وطاقة', logoUrl: './images/references/solamta.png' },
  { id: 'sprite', name: 'Sprite', categoryFr: 'Agroalimentaire & Boissons', categoryAr: 'مشروبات عالمية', logoUrl: './images/references/sprite.png' },
  { id: 'glovo', name: 'Glovo', categoryFr: 'Technologie & Livraison', categoryAr: 'توصيل وتكنولوجيا', logoUrl: './images/references/glovo.png' },
  { id: 'moissons', name: 'Moissons', categoryFr: 'Boulangerie & Pâtisserie', categoryAr: 'مخبزة وحلويات', logoUrl: './images/references/moissons.png' },
  { id: 'be-live', name: 'Be Live Hotels', categoryFr: 'Hôtellerie & Luxe', categoryAr: 'فندقة وسياحة فاخرة', logoUrl: './images/references/be-live.png' },
  { id: 'anda', name: 'ANDA', categoryFr: 'Aquaculture Nationale', categoryAr: 'تنمية وتربية الأحياء المائية', logoUrl: './images/references/anda.png' },
];

// Duplicated for 0% -> -50% seamless endless ticker
const MARQUEE_ITEMS = [...CLIENT_REFERENCES, ...CLIENT_REFERENCES];

export const ReferencesSection: React.FC = () => {
  const { t, language } = useThemeLanguage();
  const [isPaused, setIsPaused] = useState(false);
  const [activeBrand, setActiveBrand] = useState<ReferenceLogo | null>(null);

  return (
    <section id="references" className="py-14 sm:py-20 bg-zinc-50 dark:bg-[#080808] text-zinc-900 dark:text-white scroll-mt-20 relative overflow-hidden border-y border-zinc-200 dark:border-zinc-900/80 transition-colors duration-250">
      {/* Ambient Red Glow in Background */}
      <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[600px] h-[250px] bg-studio-red/5 rounded-full blur-[140px] pointer-events-none" />

      <div className="w-full space-y-8 sm:space-y-10 relative z-10">
        
        {/* =========================================================================
            HEADER: Editorial Title & Subtitle
           ========================================================================= */}
        <ScrollReveal animation="fade-down">
          <div className="text-center max-w-3xl mx-auto px-4 space-y-3">
            <div className="inline-flex items-center gap-2 px-3.5 py-1 rounded-full bg-white dark:bg-zinc-900/90 border border-zinc-200 dark:border-zinc-800 text-[11px] font-mono tracking-widest text-zinc-700 dark:text-zinc-300 uppercase shadow-sm">
              <span className="w-1.5 h-1.5 rounded-full bg-studio-red animate-pulse" />
              <span>{t('references', 'badge')}</span>
            </div>

            <h2 className="text-3xl sm:text-4xl md:text-5xl font-display font-extrabold tracking-tight uppercase leading-tight">
              <span className="text-zinc-900 dark:text-white">{t('references', 'title_part1')} </span>
              <span className="text-studio-red drop-shadow-[0_2px_15px_rgba(139,0,0,0.35)]">
                {t('references', 'title_part2')}
              </span>
            </h2>

            <p className="text-xs sm:text-sm md:text-base text-zinc-600 dark:text-zinc-400 font-normal leading-relaxed max-w-2xl mx-auto">
              {t('references', 'subtitle')}
            </p>
          </div>
        </ScrollReveal>

        {/* =========================================================================
            CONTINUOUS INFINITE TICKER (MOUVEMENT CONTINU AVEC PAUSE SURVOL)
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
          <div className="absolute left-0 top-0 bottom-0 w-16 sm:w-28 md:w-40 bg-gradient-to-r from-zinc-50 dark:from-[#080808] to-transparent z-20 pointer-events-none" />

          {/* Right Fade Gradient Mask */}
          <div className="absolute right-0 top-0 bottom-0 w-16 sm:w-28 md:w-40 bg-gradient-to-l from-zinc-50 dark:from-[#080808] to-transparent z-20 pointer-events-none" />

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
              const category = language === 'ar' ? brand.categoryAr : brand.categoryFr;

              return (
                <div
                  key={`${brand.id}-${index}`}
                  className="flex-shrink-0"
                  onMouseEnter={() => setActiveBrand(brand)}
                >
                  <div
                    className={`relative w-[180px] sm:w-[210px] md:w-[230px] h-[95px] sm:h-[105px] rounded-2xl p-4 flex flex-col items-center justify-center transition-all duration-300 cursor-pointer ${
                      isHoveredCard
                        ? 'bg-white dark:bg-zinc-900 border-2 border-studio-red shadow-xl shadow-studio-red/20 -translate-y-1 scale-105'
                        : 'bg-white dark:bg-[#121214] border border-zinc-200 dark:border-zinc-800/80 shadow-md hover:border-zinc-300 dark:hover:border-zinc-700'
                    }`}
                  >
                    {/* Brand Logo Image */}
                    <div className="w-full h-[52px] sm:h-[58px] flex items-center justify-center">
                      <img
                        src={brand.logoUrl}
                        alt={`${brand.name} logo`}
                        className={`max-h-full max-w-[85%] object-contain transition-transform duration-300 ${
                          isHoveredCard ? 'scale-110' : 'opacity-90 dark:opacity-85'
                        }`}
                        loading="lazy"
                      />
                    </div>

                    {/* Subtitle / Category underneath */}
                    <p className={`text-[10px] tracking-wide font-medium truncate max-w-full text-center transition-colors duration-200 ${
                      isHoveredCard ? 'text-studio-red font-bold' : 'text-zinc-500 dark:text-zinc-400'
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
        <p className="text-center text-[11px] text-zinc-500 dark:text-zinc-500 tracking-wider font-mono">
          {t('references', 'hover_tip')}
        </p>

      </div>
    </section>
  );
};
