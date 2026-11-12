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
  websiteUrl: string;
}

// 16 authentic client references from TRA Studio with direct official website links
export const CLIENT_REFERENCES: ReferenceLogo[] = [
  {
    id: 'colorado',
    name: 'Colorado',
    categoryFr: 'Peintures & Décoration',
    categoryEn: 'Paints & Decor',
    logoUrlLight: './images/references/ref-light-colorado.png',
    logoUrlDark: './images/references/ref-dark-colorado.png',
    websiteUrl: 'https://www.colorado.ma/',
  },
  {
    id: 'cmr',
    name: 'CMR',
    categoryFr: 'Caisse Marocaine des Retraites',
    categoryEn: 'Pensions & Social Security',
    logoUrlLight: './images/references/ref-light-cmr.png',
    logoUrlDark: './images/references/ref-dark-cmr.png',
    websiteUrl: 'https://www.cmr.gov.ma/',
  },
  {
    id: 'narsa',
    name: 'NARSA',
    categoryFr: 'Sécurité Routière',
    categoryEn: 'National Road Safety',
    logoUrlLight: './images/references/ref-light-narsa.png',
    logoUrlDark: './images/references/ref-dark-narsa.png',
    websiteUrl: 'https://www.narsa.gov.ma/',
  },
  {
    id: 'cndp',
    name: 'CNDP',
    categoryFr: 'Protection des Données',
    categoryEn: 'Data Privacy Authority',
    logoUrlLight: './images/references/ref-light-cndp.png',
    logoUrlDark: './images/references/ref-dark-cndp.png',
    websiteUrl: 'https://www.cndp.ma/',
  },
  {
    id: 'onssa',
    name: 'ONSSA',
    categoryFr: 'Sécurité Sanitaire',
    categoryEn: 'Food Safety Authority',
    logoUrlLight: './images/references/ref-light-onssa.png',
    logoUrlDark: './images/references/ref-dark-onssa.png',
    websiteUrl: 'https://www.onssa.gov.ma/',
  },
  {
    id: 'suez',
    name: 'Suez',
    categoryFr: 'Services & Environnement',
    categoryEn: 'Environmental Services',
    logoUrlLight: './images/references/suez.svg',
    logoUrlDark: './images/references/suez-dark.svg',
    websiteUrl: 'https://www.suez.com/fr',
  },
  {
    id: 'benda',
    name: 'Benda',
    categoryFr: 'Marque & Design',
    categoryEn: 'Brand & Creative Studio',
    logoUrlLight: './images/references/ref-light-benda.png',
    logoUrlDark: './images/references/ref-dark-benda.png',
    websiteUrl: 'https://benda.ma/',
  },
  {
    id: 'solamta',
    name: 'Solamta',
    categoryFr: 'Industrie & Énergie',
    categoryEn: 'Industrial & Energy Solutions',
    logoUrlLight: './images/references/ref-light-solamta.png',
    logoUrlDark: './images/references/ref-dark-solamta.png',
    websiteUrl: 'https://solamta.ma/',
  },
  {
    id: 'sprite',
    name: 'Sprite',
    categoryFr: 'Agroalimentaire & Boissons',
    categoryEn: 'Beverage Brand',
    logoUrlLight: './images/references/sprite.svg',
    logoUrlDark: './images/references/sprite.svg',
    websiteUrl: 'https://www.sprite.com/',
  },
  {
    id: 'glovo',
    name: 'Glovo',
    categoryFr: 'Technologie & Livraison',
    categoryEn: 'On-Demand Delivery',
    logoUrlLight: './images/references/glovo.svg',
    logoUrlDark: './images/references/glovo-dark.svg',
    websiteUrl: 'https://glovoapp.com/ma/',
  },
  {
    id: 'moissons',
    name: 'Moissons',
    categoryFr: 'Boulangerie & Pâtisserie',
    categoryEn: 'Artisan Bakery & Pastry',
    logoUrlLight: './images/references/ref-light-moissons.png',
    logoUrlDark: './images/references/ref-dark-moissons.png',
    websiteUrl: 'https://lesmoissons.ma/',
  },
  {
    id: 'be-live',
    name: 'Be Live Hotels',
    categoryFr: 'Hôtellerie & Luxe',
    categoryEn: 'Luxury Hospitality',
    logoUrlLight: './images/references/ref-light-be-live.png',
    logoUrlDark: './images/references/ref-dark-be-live.png',
    websiteUrl: 'https://www.belivehotels.com/',
  },
  {
    id: 'anda',
    name: 'ANDA',
    categoryFr: 'Aquaculture Nationale',
    categoryEn: 'National Aquaculture Agency',
    logoUrlLight: './images/references/ref-light-anda.png',
    logoUrlDark: './images/references/ref-dark-anda.png',
    websiteUrl: 'https://www.anda.gov.ma/',
  },
  {
    id: 'motard',
    name: 'Motard',
    categoryFr: 'Équipement & Passion',
    categoryEn: 'Motorsport & Lifestyle',
    logoUrlLight: './images/references/ref-light-motard.png',
    logoUrlDark: './images/references/ref-dark-motard.png',
    websiteUrl: 'https://motard.ma/',
  },
  {
    id: 'sayman',
    name: 'Sayman',
    categoryFr: 'Production & Médias',
    categoryEn: 'Creative Production',
    logoUrlLight: './images/references/ref-light-sayman.png',
    logoUrlDark: './images/references/ref-dark-sayman.png',
    websiteUrl: 'https://sayman.ma/',
  },
  {
    id: 'zemzami',
    name: 'Zemzami',
    categoryFr: 'Agroalimentaire & Tradition',
    categoryEn: 'Heritage Brand Since 1960',
    logoUrlLight: './images/references/ref-light-zemzami.png',
    logoUrlDark: './images/references/ref-dark-zemzami.png',
    websiteUrl: 'https://zemzami.ma/',
  },
];

// Dual-Row Distribution (8 brands per row, duplicated for seamless 0% -> -50% endless marquee)
// Row 1 (Top Row): Scrolls to the LEFT (ghadi liser)
const ROW_1_BRANDS: ReferenceLogo[] = [
  CLIENT_REFERENCES[0],  // Colorado
  CLIENT_REFERENCES[13], // Motard (New)
  CLIENT_REFERENCES[3],  // CNDP
  CLIENT_REFERENCES[5],  // Suez
  CLIENT_REFERENCES[9],  // Glovo
  CLIENT_REFERENCES[10], // Moissons
  CLIENT_REFERENCES[1],  // CMR
  CLIENT_REFERENCES[14], // Sayman (New)
];

// Row 2 (Bottom Row): Scrolls to the RIGHT (ghadi limn)
const ROW_2_BRANDS: ReferenceLogo[] = [
  CLIENT_REFERENCES[15], // Zemzami (New)
  CLIENT_REFERENCES[2],  // NARSA
  CLIENT_REFERENCES[4],  // ONSSA
  CLIENT_REFERENCES[6],  // Benda
  CLIENT_REFERENCES[8],  // Sprite
  CLIENT_REFERENCES[7],  // Solamta
  CLIENT_REFERENCES[11], // Be Live
  CLIENT_REFERENCES[12], // ANDA
];

const MARQUEE_ROW_1 = [...ROW_1_BRANDS, ...ROW_1_BRANDS];
const MARQUEE_ROW_2 = [...ROW_2_BRANDS, ...ROW_2_BRANDS];

export const ReferencesSection: React.FC = () => {
  const { t, isDark } = useThemeLanguage();
  const [isPausedRow1, setIsPausedRow1] = useState(false);
  const [isPausedRow2, setIsPausedRow2] = useState(false);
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
            HEADER: Bold Headline & Clean 1-Line Subtitle (Badge Removed as Requested)
           ========================================================================= */}
        <ScrollReveal animation="fade-down">
          <div className="text-center max-w-4xl mx-auto px-4 space-y-2.5 sm:space-y-3">
            
            {/* 1. Bold, Punchy Headline */}
            <h2 className="text-2xl sm:text-3xl md:text-4xl lg:text-5xl font-display font-extrabold uppercase leading-tight tracking-tight">
              <span className={isDark ? 'text-white' : 'text-zinc-950'}>
                {t('references', 'title_part1')}{' '}
              </span>
              <span className="text-studio-red drop-shadow-[0_2px_15px_rgba(139,0,0,0.35)]">
                {t('references', 'title_part2')}
              </span>
            </h2>

            {/* 2. Sleek Single-Line Subtitle ("ster wahd") */}
            <p
              className={`text-xs sm:text-sm md:text-base font-normal max-w-3xl mx-auto tracking-normal leading-relaxed ${
                isDark ? 'text-zinc-400' : 'text-zinc-600'
              }`}
            >
              {t('references', 'subtitle')}
            </p>

          </div>
        </ScrollReveal>

        {/* =========================================================================
            CONTINUOUS INFINITE TICKER (MOUVEMENT CONTINU)
            - En Light Mode: Cadres blancs éclatants ("khasha tweli byda f light")
            - En Dark Mode: Cadres studio élégants bg-[#131316] avec bordure subtile
            - Logos haute définition (Vector SVG & HD anti-aliased) 100% lisibles
           ========================================================================= */}
        {/* =========================================================================
            DUAL-ROW BIDIRECTIONAL MARQUEE (Photo 4 Style)
            - Rangée 1 (Haut) : Défile vers la GAUCHE (ster foçani ghdi liser)
            - Rangée 2 (Bas)  : Défile vers la DROITE (ster tehtani ghdi limn)
            - 16 Grandes Marques et Institutions Partenaires
            ========================================================================= */}
        <div className="relative w-full overflow-hidden py-4 sm:py-6 select-none space-y-4 sm:space-y-6 md:space-y-8">
          
          {/* Left Fade Gradient Mask spanning both rows */}
          <div
            className={`absolute left-0 top-0 bottom-0 w-20 sm:w-32 md:w-48 z-20 pointer-events-none transition-colors duration-300 ${
              isDark
                ? 'bg-gradient-to-r from-[#0A0A0A] to-transparent'
                : 'bg-gradient-to-r from-white to-transparent'
            }`}
          />

          {/* Right Fade Gradient Mask spanning both rows */}
          <div
            className={`absolute right-0 top-0 bottom-0 w-20 sm:w-32 md:w-48 z-20 pointer-events-none transition-colors duration-300 ${
              isDark
                ? 'bg-gradient-to-l from-[#0A0A0A] to-transparent'
                : 'bg-gradient-to-l from-white to-transparent'
            }`}
          />

          {/* ROW 1: SCROLLS TO THE LEFT (ster foçani ghdi liser) */}
          <div
            className="overflow-hidden py-1 group/row1"
            onMouseEnter={() => setIsPausedRow1(true)}
            onMouseLeave={() => {
              setIsPausedRow1(false);
              setActiveBrand(null);
            }}
            onTouchStart={() => setIsPausedRow1(true)}
            onTouchEnd={() => setIsPausedRow1(false)}
          >
            <div
              className="flex items-center gap-8 sm:gap-12 md:gap-16 lg:gap-20 w-max animate-marquee"
              style={{
                animationPlayState: isPausedRow1 ? 'paused' : 'running',
                animationDuration: '34s',
              }}
            >
              {MARQUEE_ROW_1.map((brand, index) => {
                const isHovered = activeBrand?.id === brand.id;
                const logoSrc = isDark ? brand.logoUrlDark : brand.logoUrlLight;

                return (
                  <a
                    key={`r1-${brand.id}-${index}`}
                    href={brand.websiteUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="flex-shrink-0 flex items-center justify-center py-2 px-3 transition-transform duration-300 cursor-pointer group/logo"
                    title={`Visiter le site officiel de ${brand.name}`}
                    onMouseEnter={() => setActiveBrand(brand)}
                  >
                    <img
                      src={logoSrc}
                      alt={`${brand.name} logo`}
                      className={`h-11 sm:h-14 md:h-16 lg:h-18 xl:h-20 w-auto max-w-[140px] sm:max-w-[180px] md:max-w-[220px] lg:max-w-[260px] object-contain transition-all duration-300 ${
                        isHovered
                          ? 'scale-110 opacity-100 filter drop-shadow-lg'
                          : isDark
                            ? 'opacity-85 hover:opacity-100'
                            : 'opacity-85 hover:opacity-100'
                      }`}
                      loading="lazy"
                    />
                  </a>
                );
              })}
            </div>
          </div>

          {/* ROW 2: SCROLLS TO THE RIGHT (ster tehtani ghdi limn) */}
          <div
            className="overflow-hidden py-1 group/row2"
            onMouseEnter={() => setIsPausedRow2(true)}
            onMouseLeave={() => {
              setIsPausedRow2(false);
              setActiveBrand(null);
            }}
            onTouchStart={() => setIsPausedRow2(true)}
            onTouchEnd={() => setIsPausedRow2(false)}
          >
            <div
              className="flex items-center gap-8 sm:gap-12 md:gap-16 lg:gap-20 w-max animate-marquee-reverse"
              style={{
                animationPlayState: isPausedRow2 ? 'paused' : 'running',
                animationDuration: '34s',
              }}
            >
              {MARQUEE_ROW_2.map((brand, index) => {
                const isHovered = activeBrand?.id === brand.id;
                const logoSrc = isDark ? brand.logoUrlDark : brand.logoUrlLight;

                return (
                  <a
                    key={`r2-${brand.id}-${index}`}
                    href={brand.websiteUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="flex-shrink-0 flex items-center justify-center py-2 px-3 transition-transform duration-300 cursor-pointer group/logo"
                    title={`Visiter le site officiel de ${brand.name}`}
                    onMouseEnter={() => setActiveBrand(brand)}
                  >
                    <img
                      src={logoSrc}
                      alt={`${brand.name} logo`}
                      className={`h-11 sm:h-14 md:h-16 lg:h-18 xl:h-20 w-auto max-w-[140px] sm:max-w-[180px] md:max-w-[220px] lg:max-w-[260px] object-contain transition-all duration-300 ${
                        isHovered
                          ? 'scale-110 opacity-100 filter drop-shadow-lg'
                          : isDark
                            ? 'opacity-85 hover:opacity-100'
                            : 'opacity-85 hover:opacity-100'
                      }`}
                      loading="lazy"
                    />
                  </a>
                );
              })}
            </div>
          </div>

        </div>

      </div>
    </section>
  );
};
