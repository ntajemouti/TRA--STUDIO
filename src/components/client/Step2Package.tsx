import React from 'react';
import { StudioPackage } from '../../types';
import { ScrollReveal } from '../ui/ScrollReveal';
import {
  TrendingUp,
  Share2,
  Palette,
  Globe,
  Film,
  Camera,
  Mic2,
  Radio,
  ArrowRight,
  Sparkles,
  Layers,
  Clapperboard,
  Calendar,
  CheckCircle2,
  Zap,
} from 'lucide-react';
import { useThemeLanguage } from '../../context/ThemeLanguageContext';
import { AGENCY_PILLARS, StudioServiceItem } from '../../data/servicesCatalog';

interface Step2PackageProps {
  packages?: StudioPackage[];
  onSelectService: (serviceName: string) => void;
}

export const Step2Package: React.FC<Step2PackageProps> = ({
  onSelectService,
}) => {
  const { language } = useThemeLanguage();

  return (
    <div className="w-full space-y-14 sm:space-y-16 animate-in fade-in duration-300 pb-6">
      
      {/* =========================================================================
          SECTION HEADER: 4 GRANDES SECTIONS PRINCIPALES
         ========================================================================= */}
      <ScrollReveal animation="fade-down" duration={600}>
        <div className="text-center max-w-3xl mx-auto space-y-4">
          <div className="inline-flex items-center gap-2 px-3.5 py-1 rounded-full bg-studio-red/10 border border-studio-red/25 text-studio-red text-[11px] font-mono uppercase tracking-widest font-bold">
            <Sparkles className="w-3.5 h-3.5" />
            <span>
              {language === 'en'
                ? '4 Core Pillars // Full-Service Agency'
                : 'Nos 4 Grands Pôles // Agence 360°'}
            </span>
          </div>

          <h2 className="text-3xl sm:text-4xl md:text-5xl font-display font-extrabold tracking-tight text-zinc-900 dark:text-white uppercase leading-tight">
            {language === 'en' ? (
              <>Our 4 Core Areas of <span className="text-studio-red">Expertise</span></>
            ) : (
              <>Nos 4 Grands Domaines d’<span className="text-studio-red">Expertise</span></>
            )}
          </h2>

          <p className="text-sm sm:text-base md:text-lg text-zinc-600 dark:text-zinc-400 font-normal leading-relaxed max-w-2xl mx-auto">
            {language === 'en'
              ? 'An integrated creative agency combining digital performance, brand identity, cinematic video production, and soundproof recording studio.'
              : 'Une agence intégrée alliant stratégie digitale, design d’exception, production audiovisuelle et studio de tournage insonorisé pour propulser votre marque.'}
          </p>
        </div>
      </ScrollReveal>

      {/* =========================================================================
          LES 4 GRANDES SECTIONS PRINCIPALES DANS L’ORDRE STRICT :
          1. DIGITAL MARKETING & SOCIAL MEDIA
          2. WEB & GRAPHIC DESIGN
          3. AUDIOVISUAL PRODUCTION
          4. PODCAST & STUDIO (En dernière position)
         ========================================================================= */}
      <div className="space-y-10 sm:space-y-12 w-full max-w-6xl mx-auto">
        {AGENCY_PILLARS.map((pillar, pillarIdx) => {
          const pillarName = language === 'en' ? pillar.nameEn : pillar.nameFr;
          const pillarTagline = language === 'en' ? pillar.taglineEn : pillar.taglineFr;
          const pillarCategory = language === 'en' ? pillar.categoryEn : pillar.categoryFr;
          const pillarBadge = language === 'en' ? pillar.badgeEn : pillar.badgeFr;

          // Theme styling tailored for each pillar
          const isMarketing = pillar.id === 'srv-digital-marketing';
          const isDesign = pillar.id === 'srv-web-graphic-design';
          const isAudiovisual = pillar.id === 'srv-audiovisual-production';
          const isPodcast = pillar.id === 'srv-podcast-studio';

          // Accent colors and classes
          const accentColor = isMarketing
            ? 'text-sky-500 border-sky-500/30 bg-sky-500/10'
            : isDesign
            ? 'text-emerald-500 border-emerald-500/30 bg-emerald-500/10'
            : isAudiovisual
            ? 'text-studio-red border-studio-red/40 bg-studio-red/10'
            : 'text-amber-500 border-amber-500/30 bg-amber-500/10';

          const cardBorderHover = isMarketing
            ? 'hover:border-sky-500/60 hover:shadow-sky-500/10'
            : isDesign
            ? 'hover:border-emerald-500/60 hover:shadow-emerald-500/10'
            : isAudiovisual
            ? 'hover:border-studio-red hover:shadow-studio-red/15'
            : 'hover:border-amber-500/60 hover:shadow-amber-500/10';

          const glowGradient = isMarketing
            ? 'from-sky-500/10 via-blue-500/5 to-transparent'
            : isDesign
            ? 'from-emerald-500/10 via-teal-500/5 to-transparent'
            : isAudiovisual
            ? 'from-studio-red/15 via-red-950/10 to-transparent'
            : 'from-amber-500/10 via-orange-500/5 to-transparent';

          return (
            <ScrollReveal
              key={pillar.id}
              animation="fade-up"
              delay={pillarIdx * 100}
              duration={700}
            >
              <div
                className={`relative rounded-3xl border border-zinc-200/90 dark:border-zinc-800/90 bg-white/95 dark:bg-[#0c0d11]/95 backdrop-blur-md p-6 sm:p-8 lg:p-10 transition-all duration-300 shadow-lg ${cardBorderHover} overflow-hidden group`}
              >
                {/* Ambient Top Glow Gradient */}
                <div
                  className={`absolute top-0 left-0 right-0 h-36 bg-gradient-to-b ${glowGradient} pointer-events-none opacity-60 group-hover:opacity-100 transition-opacity duration-500`}
                />

                {/* Corner Decorative Tech Markers */}
                <span className="absolute top-4 right-4 text-[10px] font-mono text-zinc-400 dark:text-zinc-600 tracking-wider">
                  [{pillar.number} // 04]
                </span>

                {/* -----------------------------------------------------------------
                    PILLAR HEADER: Number, Icon, Title, Badge & Tagline
                   ----------------------------------------------------------------- */}
                <div className="relative z-10 flex flex-col md:flex-row md:items-center justify-between gap-6 pb-6 sm:pb-8 border-b border-zinc-200/80 dark:border-zinc-800/80">
                  <div className="space-y-3">
                    {/* Eyebrow & Badges */}
                    <div className="flex items-center flex-wrap gap-2.5">
                      <span className={`px-3 py-0.5 rounded-full text-[11px] font-mono font-bold uppercase tracking-wider border ${accentColor}`}>
                        Pôle {pillar.number} • {pillarCategory}
                      </span>

                      {pillarBadge && (
                        <span className="px-2.5 py-0.5 rounded-full text-[10px] font-mono uppercase tracking-wider bg-zinc-100 dark:bg-zinc-850 text-zinc-700 dark:text-zinc-300 border border-zinc-200 dark:border-zinc-700">
                          {pillarBadge}
                        </span>
                      )}

                      {isAudiovisual && (
                        <span className="inline-flex items-center gap-1 px-2.5 py-0.5 rounded-full text-[10px] font-mono uppercase tracking-wider bg-studio-red text-white font-bold shadow-sm">
                          <Zap className="w-2.5 h-2.5 fill-current" />
                          <span>4K Multicam</span>
                        </span>
                      )}
                    </div>

                    {/* Main Pillar Title */}
                    <h3 className="text-2xl sm:text-3xl lg:text-4xl font-display font-extrabold text-zinc-900 dark:text-white tracking-tight uppercase group-hover:text-studio-red transition-colors duration-250">
                      {pillarIdx + 1}. {pillarName}
                    </h3>

                    {/* Tagline */}
                    <p className="text-sm sm:text-base text-zinc-600 dark:text-zinc-400 font-normal leading-relaxed max-w-3xl">
                      {pillarTagline}
                    </p>
                  </div>

                  {/* Section Visual Icon Badge */}
                  <div className="shrink-0 flex items-center justify-start md:justify-end">
                    <div className="w-14 h-14 sm:w-16 sm:h-16 rounded-2xl bg-zinc-100 dark:bg-zinc-900 border border-zinc-200 dark:border-zinc-800 flex items-center justify-center text-zinc-900 dark:text-white shadow-inner group-hover:scale-105 transition-transform duration-300">
                      {isMarketing && <TrendingUp className="w-7 h-7 text-sky-500" />}
                      {isDesign && <Palette className="w-7 h-7 text-emerald-500" />}
                      {isAudiovisual && <Film className="w-7 h-7 text-studio-red" />}
                      {isPodcast && <Mic2 className="w-7 h-7 text-amber-500" />}
                    </div>
                  </div>
                </div>

                {/* -----------------------------------------------------------------
                    SUB-SERVICES DETAILED GRID
                   ----------------------------------------------------------------- */}
                <div className="relative z-10 pt-6 sm:pt-8 space-y-4">
                  <div className="flex items-center justify-between">
                    <h4 className="text-xs font-mono uppercase tracking-wider font-bold text-zinc-500 dark:text-zinc-400 flex items-center gap-2">
                      <span className="w-1.5 h-1.5 rounded-full bg-studio-red" />
                      <span>
                        {language === 'en'
                          ? `Detailed Sub-Services (${pillar.subServices.length}) :`
                          : `Sous-Services Détaillés (${pillar.subServices.length}) :`}
                      </span>
                    </h4>
                  </div>

                  {/* Responsive grid tailored to the number of sub-services */}
                  <div
                    className={`grid gap-4 ${
                      pillar.subServices.length === 2
                        ? 'grid-cols-1 md:grid-cols-2'
                        : pillar.subServices.length === 3
                        ? 'grid-cols-1 md:grid-cols-3'
                        : pillar.subServices.length === 4
                        ? 'grid-cols-1 sm:grid-cols-2 lg:grid-cols-4'
                        : 'grid-cols-1 sm:grid-cols-2 lg:grid-cols-3'
                    }`}
                  >
                    {pillar.subServices.map((sub, sIdx) => {
                      const subName = language === 'en' ? sub.nameEn : sub.nameFr;
                      const subDesc = language === 'en' ? sub.descEn : sub.descFr;

                      return (
                        <div
                          key={sub.id}
                          className="p-4 sm:p-5 rounded-2xl bg-zinc-50/90 dark:bg-[#121318]/90 border border-zinc-200/80 dark:border-zinc-800/80 hover:border-zinc-300 dark:hover:border-zinc-700 hover:bg-white dark:hover:bg-zinc-850/60 transition-all duration-200 flex flex-col justify-between gap-3 shadow-xs"
                        >
                          <div className="space-y-2">
                            {/* Sub-service Title with Icon Bullet */}
                            <div className="flex items-center gap-2">
                              <span className="w-2 h-2 rounded-full bg-studio-red/80 shrink-0" />
                              <h5 className="text-sm sm:text-base font-display font-bold text-zinc-900 dark:text-white tracking-tight">
                                {subName}
                              </h5>
                            </div>

                            {/* Sub-service Description */}
                            <p className="text-xs text-zinc-600 dark:text-zinc-400 leading-relaxed font-normal">
                              {subDesc}
                            </p>
                          </div>

                          {/* Feature Tags / Badges */}
                          {sub.tags && sub.tags.length > 0 && (
                            <div className="flex flex-wrap gap-1.5 pt-2 border-t border-zinc-200/60 dark:border-zinc-800/60">
                              {sub.tags.map((tag, tIdx) => (
                                <span
                                  key={tIdx}
                                  className="text-[10px] font-mono px-2 py-0.5 rounded-md bg-white dark:bg-zinc-900 border border-zinc-200 dark:border-zinc-800 text-zinc-600 dark:text-zinc-400"
                                >
                                  {tag}
                                </span>
                              ))}
                            </div>
                          )}
                        </div>
                      );
                    })}
                  </div>
                </div>

                {/* -----------------------------------------------------------------
                    PILLAR FOOTER & ACTION CTA
                   ----------------------------------------------------------------- */}
                <div className="relative z-10 pt-6 sm:pt-8 mt-6 border-t border-zinc-200/80 dark:border-zinc-800/80 flex flex-col sm:flex-row sm:items-center justify-between gap-4">
                  <div className="flex items-center gap-2 text-xs text-zinc-500 dark:text-zinc-400 font-mono">
                    <CheckCircle2 className="w-4 h-4 text-emerald-500 shrink-0" />
                    <span>
                      {language === 'en'
                        ? 'Turnkey execution • Dedicated team • Tailored quote under 24h'
                        : 'Accompagnement sur-mesure • Équipe dédiée • Devis sous 24h'}
                    </span>
                  </div>

                  <button
                    type="button"
                    onClick={() => onSelectService(pillar.id)}
                    className="w-full sm:w-auto px-6 py-3.5 rounded-2xl bg-zinc-900 hover:bg-black dark:bg-white dark:hover:bg-zinc-100 text-white dark:text-zinc-900 font-bold text-xs sm:text-sm uppercase tracking-wider flex items-center justify-center gap-2.5 transition-all duration-300 shadow-md hover:shadow-xl cursor-pointer active:scale-95 group/btn"
                  >
                    <Calendar className="w-4 h-4 text-studio-red" />
                    <span>
                      {language === 'en'
                        ? `Book / Request Quote (${pillar.number})`
                        : `Demander un Devis (${pillar.number})`}
                    </span>
                    <ArrowRight className="w-4 h-4 transition-transform group-hover/btn:translate-x-1" />
                  </button>
                </div>

              </div>
            </ScrollReveal>
          );
        })}
      </div>

      {/* =========================================================================
          BANNER SUR-MESURE 360° (Direct Access to Full Custom Production)
         ========================================================================= */}
      <ScrollReveal animation="fade-up" delay={200} duration={600}>
        <div className="max-w-6xl mx-auto p-6 sm:p-8 rounded-3xl bg-gradient-to-r from-zinc-900 via-zinc-900 to-black text-white border border-zinc-800 shadow-xl flex flex-col md:flex-row items-center justify-between gap-6">
          <div className="space-y-2 text-start">
            <div className="inline-flex items-center gap-2 text-[10px] font-mono uppercase tracking-widest text-studio-red font-bold">
              <Sparkles className="w-3.5 h-3.5" />
              <span>{language === 'en' ? 'Bespoke Agency Projects' : 'Projet Global 360°'}</span>
            </div>
            <h4 className="text-xl sm:text-2xl font-display font-extrabold text-white">
              {language === 'en'
                ? 'Need a custom combination of several services?'
                : 'Vous avez un projet combinant plusieurs expertises ?'}
            </h4>
            <p className="text-xs sm:text-sm text-zinc-400 font-normal max-w-2xl">
              {language === 'en'
                ? 'Our team creates custom cross-channel campaigns blending web design, 4K video shoots, social media strategy, and studio recordings.'
                : 'Nos équipes conçoivent des campagnes intégrées alliant identité de marque, tournages 4K, gestion des réseaux et sessions en studio.'}
            </p>
          </div>

          <button
            type="button"
            onClick={() => onSelectService('srv-audiovisual-production')}
            className="w-full md:w-auto shrink-0 px-8 py-4 rounded-2xl bg-studio-red hover:bg-studio-redHover text-white font-bold text-xs sm:text-sm uppercase tracking-wider flex items-center justify-center gap-2.5 transition-all duration-300 cursor-pointer shadow-xl shadow-studio-red/30 active:scale-95"
          >
            <span>{language === 'en' ? 'Contact our Strategist' : 'Échanger avec un conseiller'}</span>
            <ArrowRight className="w-4 h-4" />
          </button>
        </div>
      </ScrollReveal>

    </div>
  );
};
