import React from 'react';
import { StudioPackage } from '../../types';
import { ScrollReveal } from '../ui/ScrollReveal';
import {
  TrendingUp,
  Palette,
  Film,
  Mic2,
  ArrowRight,
  Sparkles,
  Zap,
} from 'lucide-react';
import { useThemeLanguage } from '../../context/ThemeLanguageContext';
import { AGENCY_PILLARS } from '../../data/servicesCatalog';

interface Step2PackageProps {
  packages?: StudioPackage[];
  onSelectService: (serviceIdentifier: string) => void;
}

export const Step2Package: React.FC<Step2PackageProps> = ({
  onSelectService,
}) => {
  const { language } = useThemeLanguage();

  return (
    <div className="w-full space-y-10 sm:space-y-12 animate-in fade-in duration-300 pb-4">
      
      {/* =========================================================================
          SECTION HEADER: Épuré, Élégant & Minimaliste
         ========================================================================= */}
      <ScrollReveal animation="fade-down" duration={600}>
        <div className="text-center max-w-3xl mx-auto space-y-4">
          
          <div className="inline-flex items-center gap-2 px-3.5 py-1 rounded-full bg-studio-red/10 border border-studio-red/25 text-studio-red text-[11px] font-mono uppercase tracking-widest font-bold">
            <Sparkles className="w-3.5 h-3.5" />
            <span>
              {language === 'en'
                ? 'Our 4 Core Capabilities'
                : 'Nos 4 Grands Domaines d’Expertise'}
            </span>
          </div>

          <h2 className="text-3xl sm:text-4xl md:text-5xl lg:text-6xl font-display font-extrabold tracking-tight text-zinc-900 dark:text-white uppercase leading-tight">
            {language === 'en' ? (
              <>Our Core <span className="text-studio-red">Pillars</span></>
            ) : (
              <>Nos 4 Grands <span className="text-studio-red">Pôles</span></>
            )}
          </h2>

          <p className="text-sm sm:text-base md:text-lg text-zinc-600 dark:text-zinc-400 font-normal leading-relaxed max-w-2xl mx-auto">
            {language === 'en'
              ? 'Select a pillar below to explore all related services and configure your custom project.'
              : 'Choisissez votre pôle ci-dessous pour découvrir l’ensemble de nos prestations et configurer votre projet.'}
          </p>
        </div>
      </ScrollReveal>

      {/* =========================================================================
          LES 4 CARTES PRINCIPALES DANS LE MÊME STYLE ÉPURÉ
          1. DIGITAL MARKETING & SOCIAL MEDIA
          2. WEB & GRAPHIC DESIGN
          3. AUDIOVISUAL PRODUCTION
          4. PODCAST & STUDIO (En dernière position)
         ========================================================================= */}
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6 lg:gap-7 w-full max-w-6xl mx-auto items-stretch text-start">
        {AGENCY_PILLARS.map((pillar, idx) => {
          const serviceName = language === 'en' ? pillar.nameEn : pillar.nameFr;
          const tagline = language === 'en' ? pillar.taglineEn : pillar.taglineFr;
          const badgeText = language === 'en' ? pillar.badgeEn : pillar.badgeFr;

          const isMarketing = pillar.id === 'srv-digital-marketing';
          const isDesign = pillar.id === 'srv-web-graphic-design';
          const isAudiovisual = pillar.id === 'srv-audiovisual-production';
          const isPodcast = pillar.id === 'srv-podcast-studio';

          return (
            <ScrollReveal
              key={pillar.id}
              animation="fade-up"
              delay={idx * 100}
              duration={600}
              className="h-full flex"
            >
              <div
                className={`group relative w-full rounded-3xl flex flex-col justify-between transition-all duration-300 p-6 sm:p-7 bg-white/95 dark:bg-[#0c0d10]/95 backdrop-blur-sm ${
                  pillar.popular
                    ? 'border-2 border-studio-red shadow-[0_10px_35px_rgba(229,9,20,0.15)] dark:shadow-[0_0_35px_rgba(229,9,20,0.25)] -translate-y-1'
                    : 'border border-zinc-200 dark:border-zinc-800 shadow-sm hover:border-zinc-300 dark:hover:border-zinc-700 hover:-translate-y-1 hover:shadow-lg'
                }`}
              >
                {/* Popular Pill / Badge */}
                {badgeText && (
                  <div className="absolute -top-3.5 left-1/2 -translate-x-1/2 bg-studio-red text-white text-[10px] font-mono uppercase tracking-widest py-1 px-3 rounded-full flex items-center gap-1.5 font-bold shadow-md shadow-studio-red/30 whitespace-nowrap">
                    <Zap className="w-3 h-3 fill-current" />
                    <span>{badgeText}</span>
                  </div>
                )}

                {/* Card Content: Pillar Number + Icon + Title + Short Presentation */}
                <div className="space-y-4 pt-1">
                  
                  <div className="flex items-center justify-between">
                    <span className="text-[11px] font-mono font-bold text-studio-red tracking-wider">
                      PÔLE {pillar.number} // 04
                    </span>

                    <div className="w-9 h-9 rounded-xl bg-zinc-100 dark:bg-zinc-900 border border-zinc-200 dark:border-zinc-800 flex items-center justify-center text-zinc-900 dark:text-white group-hover:scale-110 transition-transform duration-300">
                      {isMarketing && <TrendingUp className="w-4 h-4 text-sky-500" />}
                      {isDesign && <Palette className="w-4 h-4 text-emerald-500" />}
                      {isAudiovisual && <Film className="w-4 h-4 text-studio-red" />}
                      {isPodcast && <Mic2 className="w-4 h-4 text-amber-500" />}
                    </div>
                  </div>

                  <h3 className="text-xl sm:text-2xl font-display font-extrabold text-zinc-900 dark:text-white tracking-tight leading-snug group-hover:text-studio-red transition-colors duration-250">
                    {serviceName}
                  </h3>

                  <p className="text-xs sm:text-sm text-zinc-600 dark:text-zinc-400 font-normal leading-relaxed line-clamp-3">
                    {tagline}
                  </p>

                  {/* Sub-services count pill */}
                  <div className="pt-1">
                    <span className="inline-block text-[11px] font-mono text-zinc-500 dark:text-zinc-400 bg-zinc-100 dark:bg-zinc-900/80 px-2.5 py-1 rounded-lg border border-zinc-200/80 dark:border-zinc-800">
                      {pillar.subServices.length} {language === 'en' ? 'prestations incluses' : 'prestations incluses'}
                    </span>
                  </div>

                </div>

                {/* Card Action: Bouton Découvrir les prestations */}
                <div className="pt-6 sm:pt-7 mt-auto border-t border-zinc-100 dark:border-zinc-800/80">
                  <button
                    type="button"
                    onClick={() => onSelectService(pillar.id)}
                    className={`w-full py-3.5 px-4 rounded-2xl font-bold text-xs uppercase tracking-wider flex items-center justify-center gap-2 transition-all duration-300 active:scale-[0.98] cursor-pointer shadow-md ${
                      pillar.popular
                        ? 'bg-studio-red hover:bg-studio-redHover text-white shadow-studio-red/30'
                        : 'bg-zinc-900 hover:bg-black text-white dark:bg-white dark:text-zinc-900 dark:hover:bg-zinc-100'
                    }`}
                  >
                    <span>{language === 'en' ? 'Explore Services' : 'Découvrir'}</span>
                    <ArrowRight className="w-4 h-4 transition-transform group-hover:translate-x-1" />
                  </button>
                </div>

              </div>
            </ScrollReveal>
          );
        })}
      </div>

      {/* =========================================================================
          RÉSERVATION SUR-MESURE 360°
         ========================================================================= */}
      <ScrollReveal animation="fade-up" delay={180} duration={600}>
        <div className="max-w-6xl mx-auto p-6 sm:p-7 rounded-3xl bg-white/95 dark:bg-[#0c0d10]/95 backdrop-blur-sm border border-zinc-200 dark:border-zinc-800 shadow-sm flex flex-col sm:flex-row items-center justify-between gap-5 text-start">
          <div className="space-y-1">
            <h4 className="text-lg sm:text-xl font-display font-extrabold text-zinc-900 dark:text-white flex items-center gap-2">
              <Sparkles className="w-4 h-4 text-studio-red shrink-0" />
              <span>
                {language === 'en' ? 'Bespoke Multi-Disciplinary Projects' : 'Projet Global Sur-Mesure'}
              </span>
            </h4>
            <p className="text-xs sm:text-sm text-zinc-600 dark:text-zinc-400 font-normal">
              {language === 'en'
                ? 'Need to combine brand identity, 4K video filming, and studio recordings? Send us your brief.'
                : 'Vous souhaitez combiner plusieurs expertises (vidéo 4K, branding, studio) pour votre marque ?'}
            </p>
          </div>

          <button
            type="button"
            onClick={() => onSelectService('srv-audiovisual-production')}
            className="w-full sm:w-auto shrink-0 px-6 py-3.5 rounded-2xl bg-zinc-900 hover:bg-black dark:bg-white dark:hover:bg-zinc-100 text-white dark:text-zinc-900 font-bold text-xs sm:text-sm uppercase tracking-wider flex items-center justify-center gap-2 transition-all duration-300 cursor-pointer shadow-md active:scale-95"
          >
            <span>{language === 'en' ? 'Configure Custom Project' : 'Configurer Sur-Mesure'}</span>
            <ArrowRight className="w-4 h-4" />
          </button>
        </div>
      </ScrollReveal>

    </div>
  );
};
