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
    <div className="w-full space-y-12 sm:space-y-14 animate-in fade-in duration-300 pb-4">
      
      {/* =========================================================================
          SECTION HEADER: ULTRA-PRO, ÉPURÉ & ÉDITORIAL (Agence Créative Haut de Gamme)
         ========================================================================= */}
      <ScrollReveal animation="fade-down" duration={600}>
        <div className="text-center max-w-3xl mx-auto space-y-3.5">
          
          <div className="inline-flex items-center gap-2 px-3.5 py-1 rounded-full bg-studio-red/10 border border-studio-red/20 text-studio-red text-[11px] font-mono uppercase tracking-[0.2em] font-bold">
            <Sparkles className="w-3.5 h-3.5" />
            <span>
              {language === 'en' ? 'Services & Expertise' : 'Services & Solutions'}
            </span>
          </div>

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
          LES 4 CARTES: SIMPLES, PROS, SANS STICKERS, AVEC ANIMATION ÉLÉGANTE
          1. DIGITAL MARKETING & SOCIAL MEDIA
          2. WEB & GRAPHIC DESIGN
          3. AUDIOVISUAL PRODUCTION
          4. PODCAST & STUDIO (En dernière position)
         ========================================================================= */}
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6 lg:gap-7 w-full max-w-6xl mx-auto items-stretch text-start">
        {AGENCY_PILLARS.map((pillar, idx) => {
          const serviceName = language === 'en' ? pillar.nameEn : pillar.nameFr;

          // Pro, concise copy for each category
          const proDescriptionFr =
            pillar.id === 'srv-digital-marketing'
              ? 'Stratégies d’acquisition haute performance, gestion de campagnes publicitaires à fort ROI et animation de communautés engagées.'
              : pillar.id === 'srv-web-graphic-design'
              ? 'Conception de plateformes web sur-mesure ultra-rapides, identités visuelles remarquables et motion design percutant.'
              : pillar.id === 'srv-audiovisual-production'
              ? 'Réalisation cinématographique 4K, spots publicitaires, vidéos corporate institutionnelles et photographies d’exception.'
              : 'Plateau insonorisé et équipé à Témara pour vos émissions de podcast, talk-shows et interviews multicaméras 4K.';

          const proDescriptionEn =
            pillar.id === 'srv-digital-marketing'
              ? 'High-performance acquisition strategies, high-ROI paid ad management, and engaging social community growth.'
              : pillar.id === 'srv-web-graphic-design'
              ? 'Bespoke high-speed web platforms, distinctive brand visual identities, and impactful motion design.'
              : pillar.id === 'srv-audiovisual-production'
              ? 'Cinematic 4K production, commercial films, corporate documentaries, and executive photography.'
              : 'Acoustically isolated and fully equipped studio in Témara for your podcast shows, interviews, and 4K multicam sessions.';

          const description = language === 'en' ? proDescriptionEn : proDescriptionFr;

          const isMarketing = pillar.id === 'srv-digital-marketing';
          const isDesign = pillar.id === 'srv-web-graphic-design';
          const isAudiovisual = pillar.id === 'srv-audiovisual-production';
          const isPodcast = pillar.id === 'srv-podcast-studio';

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
                className="group relative w-full rounded-3xl flex flex-col justify-between transition-all duration-300 p-7 sm:p-8 bg-white/95 dark:bg-[#0c0d10]/95 backdrop-blur-sm border border-zinc-200/90 dark:border-zinc-800 hover:border-studio-red hover:-translate-y-2 hover:shadow-2xl hover:shadow-studio-red/10 cursor-pointer"
              >
                {/* Card Top: Icon & Clean Title */}
                <div className="space-y-5">
                  
                  {/* Subtle Minimalist Icon Badge */}
                  <div className="w-12 h-12 rounded-2xl bg-zinc-100 dark:bg-zinc-900 border border-zinc-200 dark:border-zinc-800 flex items-center justify-center text-zinc-700 dark:text-zinc-300 group-hover:text-studio-red group-hover:border-studio-red/40 group-hover:scale-105 transition-all duration-300 shadow-sm">
                    {isMarketing && <TrendingUp className="w-5 h-5 text-sky-500" />}
                    {isDesign && <Palette className="w-5 h-5 text-emerald-500" />}
                    {isAudiovisual && <Film className="w-5 h-5 text-studio-red" />}
                    {isPodcast && <Mic2 className="w-5 h-5 text-amber-500" />}
                  </div>

                  {/* Clean, Bold Category Title */}
                  <h3 className="text-xl sm:text-2xl font-display font-extrabold text-zinc-900 dark:text-white tracking-tight leading-snug group-hover:text-studio-red transition-colors duration-250">
                    {serviceName}
                  </h3>

                  {/* Pro, Clean Editorial Paragraph */}
                  <p className="text-xs sm:text-sm text-zinc-600 dark:text-zinc-400 font-normal leading-relaxed">
                    {description}
                  </p>

                </div>

                {/* Card Bottom: Elegant Action Button */}
                <div className="pt-6 sm:pt-7 mt-6 border-t border-zinc-100 dark:border-zinc-850/80">
                  <div className="w-full py-3.5 px-4 rounded-2xl font-bold text-xs uppercase tracking-wider flex items-center justify-center gap-2 bg-zinc-900 text-white dark:bg-white dark:text-zinc-900 group-hover:bg-studio-red group-hover:text-white transition-all duration-300 shadow-sm group-hover:shadow-md group-hover:shadow-studio-red/30">
                    <span>{language === 'en' ? 'Discover' : 'Découvrir'}</span>
                    <ArrowRight className="w-4 h-4 transition-transform duration-300 group-hover:translate-x-1.5" />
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
      <ScrollReveal animation="fade-up" delay={200} duration={600}>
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
                ? 'Looking to combine brand strategy, 4K video filming, and studio recordings for your brand?'
                : 'Vous souhaitez combiner plusieurs expertises (vidéo 4K, branding, studio) pour votre marque ?'}
            </p>
          </div>

          <button
            type="button"
            onClick={() => onSelectService('srv-audiovisual-production')}
            className="w-full sm:w-auto shrink-0 px-6 py-3.5 rounded-2xl bg-zinc-900 hover:bg-black dark:bg-white dark:hover:bg-zinc-100 text-white dark:text-zinc-900 font-bold text-xs sm:text-sm uppercase tracking-wider flex items-center justify-center gap-2 transition-all duration-300 cursor-pointer shadow-md active:scale-95 hover:bg-studio-red hover:text-white dark:hover:bg-studio-red dark:hover:text-white"
          >
            <span>{language === 'en' ? 'Custom Quote' : 'Échanger sur votre projet'}</span>
            <ArrowRight className="w-4 h-4" />
          </button>
        </div>
      </ScrollReveal>

    </div>
  );
};
