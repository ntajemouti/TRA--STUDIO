import React from 'react';
import { StudioPackage } from '../../types';
import { ScrollReveal } from '../ui/ScrollReveal';
import { ArrowRight, Sparkles } from 'lucide-react';
import { useThemeLanguage } from '../../context/ThemeLanguageContext';
import { AGENCY_PILLARS } from '../../data/servicesCatalog';

interface Step2PackageProps {
  packages?: StudioPackage[];
  onSelectService: (serviceIdentifier: string) => void;
}

// 4 Bespoke, Pinterest-grade 1:1 luxury editorial photos tailored to each pole
const PILLAR_BG_IMAGES: Record<string, string> = {
  'srv-digital-marketing': './images/poles/gen-marketing.jpg',
  'srv-web-graphic-design': './images/poles/gen-webdesign.jpg',
  'srv-audiovisual-production': './images/poles/gen-audiovisual.jpg',
  'srv-podcast-studio': './images/poles/gen-podcast.jpg',
};

export const Step2Package: React.FC<Step2PackageProps> = ({
  onSelectService,
}) => {
  const { language } = useThemeLanguage();

  return (
    <div className="w-full space-y-10 sm:space-y-12 animate-in fade-in duration-300 pb-4">
      
      {/* =========================================================================
          SECTION HEADER: ÉPURÉ & ÉDITORIAL (Sans badge "Services & Solutions")
         ========================================================================= */}
      <ScrollReveal animation="fade-down" duration={600}>
        <div className="text-center max-w-3xl mx-auto space-y-3.5">
          <h2 className="text-3xl sm:text-4xl md:text-5xl font-display font-extrabold tracking-tight text-zinc-900 dark:text-white uppercase leading-tight">
            {language === 'en' ? (
              <>Our Creative <span className="text-studio-red">Expertise</span></>
            ) : (
              <>Nos Domaines d’<span className="text-studio-red">Expertise</span></>
            )}
          </h2>

          <p className="text-sm sm:text-base md:text-lg text-zinc-600 dark:text-zinc-400 font-normal leading-relaxed max-w-2xl mx-auto">
            {language === 'en'
              ? 'From brand strategy to cinematic production, we combine creative vision and technical mastery to elevate your presence.'
              : 'De la stratégie de marque à la production cinématographique, nous combinons vision créative et rigueur technique pour propulser votre image.'}
          </p>
        </div>
      </ScrollReveal>

      {/* =========================================================================
          LES 4 PÔLES: FORMAT CARRÉ (ASPECT-SQUARE), PHOTOS SUR-MESURE & PARAGRAPHE COURT
          1. DIGITAL MARKETING & SOCIAL MEDIA
          2. WEB & GRAPHIC DESIGN
          3. AUDIOVISUAL PRODUCTION
          4. PODCAST & STUDIO (En dernière position)
         ========================================================================= */}
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6 lg:gap-7 w-full max-w-7xl mx-auto items-stretch text-start">
        {AGENCY_PILLARS.map((pillar, idx) => {
          const serviceName = language === 'en' ? pillar.nameEn : pillar.nameFr;
          const bgImage = PILLAR_BG_IMAGES[pillar.id] || './images/studio-hero-bg.jpg';

          // Light, concise, punchy presentation copy (khfifa)
          const shortDescFr =
            pillar.id === 'srv-digital-marketing'
              ? 'Campagnes Ads ciblées, stratégies d’acquisition et gestion dynamique de vos réseaux sociaux.'
              : pillar.id === 'srv-web-graphic-design'
              ? 'Identités visuelles marquantes, chartes graphiques, motion design et plateformes web sur-mesure.'
              : pillar.id === 'srv-audiovisual-production'
              ? 'Production cinématographique 4K, spots publicitaires, vidéos corporate et photographies d’exception.'
              : 'Plateau insonorisé tout équipé à Témara pour podcasts, talk-shows et interviews multicam 4K.';

          const shortDescEn =
            pillar.id === 'srv-digital-marketing'
              ? 'Targeted ad campaigns, acquisition strategies, and dynamic social media management.'
              : pillar.id === 'srv-web-graphic-design'
              ? 'Distinctive visual identities, brand guidelines, motion design, and bespoke high-speed websites.'
              : pillar.id === 'srv-audiovisual-production'
              ? 'Cinematic 4K production, commercial spots, corporate storytelling, and executive photography.'
              : 'Acoustically isolated studio in Témara for podcast shows, talk shows, and 4K multicam sessions.';

          const description = language === 'en' ? shortDescEn : shortDescFr;

          return (
            <ScrollReveal
              key={pillar.id}
              animation="fade-up"
              delay={idx * 100}
              duration={600}
              className="h-full"
            >
              <div
                onClick={() => onSelectService(pillar.id)}
                className="group relative w-full aspect-square rounded-3xl overflow-hidden flex flex-col justify-between transition-all duration-500 p-6 sm:p-7 border border-white/10 hover:border-studio-red/70 hover:-translate-y-2 hover:shadow-2xl hover:shadow-studio-red/25 cursor-pointer bg-[#0A0A0A]"
              >
                {/* 1. BACKGROUND PHOTO WITH SMOOTH HOVER ZOOM */}
                <div className="absolute inset-0 z-0 overflow-hidden">
                  <img
                    src={bgImage}
                    alt={serviceName}
                    loading="lazy"
                    decoding="async"
                    className="w-full h-full object-cover object-center filter brightness-[0.70] contrast-[1.12] scale-100 group-hover:scale-110 transition-transform duration-700 ease-out"
                  />
                  {/* Dark gradient overlay for crystal clear contrast */}
                  <div className="absolute inset-0 bg-gradient-to-t from-black via-black/75 via-50% to-black/35 group-hover:via-black/60 transition-colors duration-500" />
                  {/* Subtle red ambient glow on hover */}
                  <div className="absolute inset-0 bg-gradient-to-b from-transparent via-transparent to-studio-red/25 opacity-0 group-hover:opacity-100 transition-opacity duration-500 pointer-events-none" />
                </div>

                {/* 2. CARD TOP: INDEX & TITLE */}
                <div className="relative z-10 space-y-2">
                  <span className="font-mono text-[11px] sm:text-xs font-bold tracking-[0.25em] text-white/50 group-hover:text-studio-red transition-colors duration-300 uppercase">
                    PÔLE {pillar.number}
                  </span>

                  <h3 className="text-lg sm:text-xl xl:text-2xl font-display font-extrabold text-white tracking-wide uppercase leading-tight group-hover:text-white transition-colors duration-300 drop-shadow-md">
                    {serviceName}
                  </h3>
                </div>

                {/* 3. CARD MIDDLE: SHORT & PUNCHY PRESENTATION PARAGRAPH */}
                <div className="relative z-10 my-auto py-1">
                  <p className="text-xs sm:text-[13px] text-zinc-200/90 font-normal leading-relaxed drop-shadow-[0_2px_8px_rgba(0,0,0,0.9)]">
                    {description}
                  </p>
                </div>

                {/* 4. CARD BOTTOM: ELEGANT ACTION BUTTON */}
                <div className="relative z-10 pt-1">
                  <div className="w-full py-3 px-4 rounded-2xl font-bold text-xs uppercase tracking-wider flex items-center justify-center gap-2 bg-white/10 hover:bg-studio-red text-white backdrop-blur-md border border-white/15 group-hover:bg-studio-red group-hover:border-studio-red transition-all duration-300 shadow-lg">
                    <span>{language === 'en' ? 'Discover' : 'Découvrir'}</span>
                    <ArrowRight className="w-3.5 h-3.5 transition-transform duration-300 group-hover:translate-x-1" />
                  </div>
                </div>

              </div>
            </ScrollReveal>
          );
        })}
      </div>

      {/* =========================================================================
          BANNER SUR-MESURE: ÉPURÉ ET DISCRET
         ========================================================================= */}
      <ScrollReveal animation="fade-up" delay={150} duration={600}>
        <div className="max-w-7xl mx-auto p-6 sm:p-7 rounded-3xl bg-white/95 dark:bg-[#0c0d10]/95 backdrop-blur-sm border border-zinc-200 dark:border-zinc-800 shadow-sm flex flex-col sm:flex-row items-center justify-between gap-5 text-start">
          <div className="space-y-1">
            <h4 className="text-lg sm:text-xl font-display font-extrabold text-zinc-900 dark:text-white flex items-center gap-2">
              <Sparkles className="w-4 h-4 text-studio-red shrink-0" />
              <span>
                {language === 'en' ? 'Bespoke Multi-Disciplinary Projects' : 'Projet Global Sur-Mesure'}
              </span>
            </h4>
            <p className="text-xs sm:text-sm text-zinc-600 dark:text-zinc-400 font-normal">
              {language === 'en'
                ? 'Looking to combine brand strategy, 4K video filming, and studio recordings for your brand?'
                : 'Vous souhaitez combiner plusieurs expertises (vidéo 4K, branding, studio) pour votre marque ?'}
            </p>
          </div>

          <button
            type="button"
            onClick={() => onSelectService('sur-mesure')}
            className="w-full sm:w-auto shrink-0 px-6 py-3.5 rounded-2xl bg-zinc-900 hover:bg-studio-red text-white dark:bg-white dark:text-zinc-900 dark:hover:bg-studio-red dark:hover:text-white font-bold text-xs sm:text-sm uppercase tracking-wider flex items-center justify-center gap-2 transition-all duration-300 cursor-pointer shadow-md active:scale-95"
          >
            <span>{language === 'en' ? 'Build Bespoke Project' : 'Créer mon projet sur-mesure'}</span>
            <ArrowRight className="w-4 h-4" />
          </button>
        </div>
      </ScrollReveal>

    </div>
  );
};
