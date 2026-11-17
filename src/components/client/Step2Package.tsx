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

// Background images for each of the 4 pillars
const PILLAR_BG_IMAGES: Record<string, string> = {
  'srv-digital-marketing': './reels/reel-2-poster.jpg',
  'srv-web-graphic-design': './images/why-choose/chapter-3-postprod.jpg',
  'srv-audiovisual-production': './images/why-choose/chapter-2-filming.jpg',
  'srv-podcast-studio': './images/studio-spaces/tra-podcast-interview-session.jpg',
};

export const Step2Package: React.FC<Step2PackageProps> = ({
  onSelectService,
}) => {
  const { language } = useThemeLanguage();

  return (
    <div className="w-full space-y-12 sm:space-y-16 animate-in fade-in duration-300 pb-4">
      
      {/* =========================================================================
          SECTION HEADER: ÉPURÉ & ÉDITORIAL (Sans badge "Services & Solutions")
         ========================================================================= */}
      <ScrollReveal animation="fade-down" duration={600}>
        <div className="text-center max-w-4xl mx-auto space-y-4">
          <h2 className="text-3xl sm:text-4xl md:text-5xl lg:text-6xl font-display font-extrabold tracking-tight text-zinc-900 dark:text-white uppercase leading-tight">
            {language === 'en' ? (
              <>Our Creative <span className="text-studio-red">Expertise</span></>
            ) : (
              <>Nos Domaines d’<span className="text-studio-red">Expertise</span></>
            )}
          </h2>

          <p className="text-base sm:text-lg md:text-xl text-zinc-600 dark:text-zinc-400 font-normal leading-relaxed max-w-3xl mx-auto">
            {language === 'en'
              ? 'From brand strategy to cinematic production, we combine creative vision and technical mastery to elevate your presence.'
              : 'De la stratégie de marque à la production cinématographique, nous combinons vision créative et rigueur technique pour propulser votre image.'}
          </p>
        </div>
      </ScrollReveal>

      {/* =========================================================================
          LES 4 GRANDS PÔLES: GRANDS, VISUELS, PHOTOS EN BACKGROUND, SANS EMOJIS NI LIGNES
          1. DIGITAL MARKETING & SOCIAL MEDIA
          2. WEB & GRAPHIC DESIGN
          3. AUDIOVISUAL PRODUCTION
          4. PODCAST & STUDIO (En dernière position)
         ========================================================================= */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6 xl:gap-8 w-full max-w-[1400px] mx-auto items-stretch text-start">
        {AGENCY_PILLARS.map((pillar, idx) => {
          const serviceName = language === 'en' ? pillar.nameEn : pillar.nameFr;
          const bgImage = PILLAR_BG_IMAGES[pillar.id] || './images/studio-hero-bg.jpg';

          // Pro editorial presentation for each category
          const proPresentationFr =
            pillar.id === 'srv-digital-marketing'
              ? 'Stratégies d’acquisition sur-mesure et campagnes publicitaires à fort impact. De la gestion dynamique de vos réseaux sociaux au copywriting persuasif, nous transformons votre visibilité en croissance mesurable et engageons durablement vos audiences.'
              : pillar.id === 'srv-web-graphic-design'
              ? 'Création d’identités visuelles mémorables, chartes graphiques percutantes, motion design et plateformes web sur-mesure ultra-rapides, pensées pour valoriser votre positionnement avec une élégance moderne.'
              : pillar.id === 'srv-audiovisual-production'
              ? 'Réalisation de films publicitaires, spots corporate, vidéos de marque et photographies d’exception. Équipés de caméras cinéma 4K et d’éclairages de référence, nous sculptons chaque plan pour raconter votre histoire.'
              : 'Plateau audiovisuel insonorisé et tout équipé à Témara. Conçu pour vos enregistrements d’émissions, podcasts, talk-shows et interviews multicaméras 4K avec micros broadcast Shure SM7B et accompagnement clé en main.';

          const proPresentationEn =
            pillar.id === 'srv-digital-marketing'
              ? 'Custom acquisition strategies and high-impact targeted advertising campaigns. From dynamic social media management to persuasive copywriting, we convert your reach into measurable growth and build engaged communities.'
              : pillar.id === 'srv-web-graphic-design'
              ? 'Distinctive and memorable brand visual identities, comprehensive guidelines, captivating motion design, and high-speed custom web development designed to elevate your market presence.'
              : pillar.id === 'srv-audiovisual-production'
              ? 'High-impact commercials, corporate films, brand storytelling, and precision photography. Equipped with 4K cinema gear and calibrated lighting, we sculpt every frame to tell your story.'
              : 'Acoustically treated, fully equipped studio set in Témara. Designed for your podcast shows, executive interviews, and 4K multi-camera talk shows with industry-standard Shure SM7B broadcast mics.';

          const presentation = language === 'en' ? proPresentationEn : proPresentationFr;

          return (
            <ScrollReveal
              key={pillar.id}
              animation="fade-up"
              delay={idx * 120}
              duration={650}
              className="h-full flex"
            >
              <div
                onClick={() => onSelectService(pillar.id)}
                className="group relative w-full min-h-[520px] sm:min-h-[560px] lg:min-h-[580px] rounded-3xl overflow-hidden flex flex-col justify-between transition-all duration-500 p-8 sm:p-9 lg:p-10 border border-white/10 hover:border-studio-red/70 hover:-translate-y-3 hover:shadow-2xl hover:shadow-studio-red/25 cursor-pointer bg-[#0A0A0A]"
              >
                {/* 1. BACKGROUND PHOTO WITH LUXURY SMOOTH HOVER ZOOM */}
                <div className="absolute inset-0 z-0 overflow-hidden">
                  <img
                    src={bgImage}
                    alt={serviceName}
                    loading="lazy"
                    className="w-full h-full object-cover object-center filter brightness-[0.70] contrast-[1.12] scale-100 group-hover:scale-110 transition-transform duration-700 ease-out"
                  />
                  {/* Subtle dark gradient overlay: ensures 100% crystal-clear readability */}
                  <div className="absolute inset-0 bg-gradient-to-t from-black via-black/80 via-55% to-black/40 group-hover:via-black/75 transition-colors duration-500" />
                  {/* Warm ambient studio glow on hover */}
                  <div className="absolute inset-0 bg-gradient-to-b from-transparent via-transparent to-studio-red/25 opacity-0 group-hover:opacity-100 transition-opacity duration-500 pointer-events-none" />
                </div>

                {/* 2. CARD TOP: ELEGANT NUMBER & BOLD CLEAN TITLE (NO EMOJIS, NO LINES) */}
                <div className="relative z-10 space-y-4">
                  {/* Category Number */}
                  <div className="font-mono text-xs sm:text-sm font-bold tracking-[0.25em] text-white/50 group-hover:text-studio-red transition-colors duration-300 uppercase">
                    PÔLE {pillar.number}
                  </div>

                  {/* Large, Bold Title */}
                  <h3 className="text-2xl sm:text-3xl lg:text-[28px] xl:text-[30px] font-display font-extrabold text-white tracking-wide uppercase leading-tight group-hover:text-white transition-colors duration-300 drop-shadow-md">
                    {serviceName}
                  </h3>
                </div>

                {/* 3. CARD MIDDLE: PRESENTATION PARAGRAPH (BIGGER FONT SIZE, CLEAR & ELEGANT) */}
                <div className="relative z-10 my-auto py-4">
                  <p className="text-sm sm:text-base lg:text-[15px] xl:text-base text-zinc-200/90 font-normal leading-relaxed drop-shadow-[0_2px_10px_rgba(0,0,0,0.9)]">
                    {presentation}
                  </p>
                </div>

                {/* 4. CARD BOTTOM: SEAMLESS ACTION BUTTON (NO WHITE DIVIDER LINE) */}
                <div className="relative z-10 pt-2">
                  <div className="w-full py-4 px-5 rounded-2xl font-bold text-xs sm:text-sm uppercase tracking-wider flex items-center justify-center gap-2 bg-white/10 hover:bg-studio-red text-white backdrop-blur-md border border-white/15 group-hover:bg-studio-red group-hover:border-studio-red transition-all duration-300 shadow-lg">
                    <span>{language === 'en' ? 'Discover Prestations' : 'Découvrir nos prestations'}</span>
                    <ArrowRight className="w-4 h-4 transition-transform duration-300 group-hover:translate-x-1.5" />
                  </div>
                </div>

              </div>
            </ScrollReveal>
          );
        })}
      </div>

      {/* =========================================================================
          BANNER SUR-MESURE: ÉPURÉ ET DISCRET (SANS LIGNE DISGRACIEUSE)
         ========================================================================= */}
      <ScrollReveal animation="fade-up" delay={200} duration={600}>
        <div className="max-w-[1400px] mx-auto p-7 sm:p-8 rounded-3xl bg-white/95 dark:bg-[#0c0d10]/95 backdrop-blur-sm border border-zinc-200 dark:border-zinc-800 shadow-sm flex flex-col sm:flex-row items-center justify-between gap-5 text-start">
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
            onClick={() => onSelectService('srv-audiovisual-production')}
            className="w-full sm:w-auto shrink-0 px-6 py-3.5 rounded-2xl bg-zinc-900 hover:bg-studio-red text-white dark:bg-white dark:text-zinc-900 dark:hover:bg-studio-red dark:hover:text-white font-bold text-xs sm:text-sm uppercase tracking-wider flex items-center justify-center gap-2 transition-all duration-300 cursor-pointer shadow-md active:scale-95"
          >
            <span>{language === 'en' ? 'Custom Quote' : 'Échanger sur votre projet'}</span>
            <ArrowRight className="w-4 h-4" />
          </button>
        </div>
      </ScrollReveal>

    </div>
  );
};
