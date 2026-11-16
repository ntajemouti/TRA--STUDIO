import React, { useState } from 'react';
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
  Check,
  ChevronRight,
  Sliders,
} from 'lucide-react';
import { useThemeLanguage } from '../../context/ThemeLanguageContext';
import { AGENCY_PILLARS, StudioServiceItem, SubServiceItem } from '../../data/servicesCatalog';

interface Step2PackageProps {
  packages?: StudioPackage[];
  onSelectService: (serviceIdentifier: string) => void;
}

export const Step2Package: React.FC<Step2PackageProps> = ({
  onSelectService,
}) => {
  const { language } = useThemeLanguage();
  const [activeTab, setActiveTab] = useState<string>('srv-digital-marketing');

  const scrollToPillar = (pillarId: string) => {
    setActiveTab(pillarId);
    const element = document.getElementById(pillarId);
    if (element) {
      const yOffset = -90;
      const y = element.getBoundingClientRect().top + window.pageYOffset + yOffset;
      window.scrollTo({ top: y, behavior: 'smooth' });
    }
  };

  return (
    <div className="w-full space-y-12 sm:space-y-16 animate-in fade-in duration-300 pb-8">
      
      {/* =========================================================================
          SECTION HEADER: ÉLÉGANT, ÉPURÉ & EDITORIAL (Bebas Neue + Inter)
         ========================================================================= */}
      <ScrollReveal animation="fade-down" duration={600}>
        <div className="text-center max-w-3xl mx-auto space-y-4">
          
          <div className="inline-flex items-center gap-2 px-4 py-1.5 rounded-full bg-studio-red/10 border border-studio-red/25 text-studio-red text-xs font-mono uppercase tracking-widest font-bold">
            <Sparkles className="w-3.5 h-3.5" />
            <span>
              {language === 'en'
                ? 'Services & Reservation Journey'
                : 'Nos Services & Réservation'}
            </span>
          </div>

          <h2 className="text-4xl sm:text-5xl md:text-6xl lg:text-7xl font-bebas tracking-wide text-zinc-900 dark:text-white uppercase leading-none">
            {language === 'en' ? (
              <>Choose Your <span className="text-studio-red">Prestation</span></>
            ) : (
              <>Choisissez Votre <span className="text-studio-red">Prestation</span></>
            )}
          </h2>

          <p className="font-sans text-sm sm:text-base md:text-lg text-zinc-600 dark:text-zinc-400 font-normal leading-relaxed max-w-2xl mx-auto">
            {language === 'en'
              ? 'Explore our four core pillars below. Select any service to proceed directly to your personalized reservation.'
              : 'Découvrez nos 4 grands pôles d’excellence. Sélectionnez la prestation de votre choix pour accéder directement à votre réservation personnalisée.'}
          </p>

          {/* =====================================================================
              STICKY / QUICK CATEGORY NAVIGATOR (Easy category switching)
             ===================================================================== */}
          <div className="pt-4 flex items-center justify-center">
            <div className="inline-flex items-center flex-wrap justify-center gap-2 p-1.5 rounded-2xl bg-zinc-100/90 dark:bg-zinc-900/90 border border-zinc-200/90 dark:border-zinc-800/90 backdrop-blur-md shadow-lg">
              {AGENCY_PILLARS.map((p) => {
                const isActive = activeTab === p.id;
                const pTitle = language === 'en' ? p.nameEn : p.nameFr;
                return (
                  <button
                    key={p.id}
                    type="button"
                    onClick={() => scrollToPillar(p.id)}
                    className={`px-3.5 sm:px-4 py-2 rounded-xl text-xs font-mono font-bold uppercase tracking-wider transition-all duration-200 cursor-pointer flex items-center gap-2 ${
                      isActive
                        ? 'bg-studio-red text-white shadow-md shadow-studio-red/30 scale-[1.02]'
                        : 'text-zinc-600 dark:text-zinc-400 hover:text-zinc-900 dark:hover:text-white hover:bg-zinc-200/60 dark:hover:bg-zinc-800/60'
                    }`}
                  >
                    <span className="opacity-75">{p.number}.</span>
                    <span>{pTitle.split('&')[0].trim()}</span>
                  </button>
                );
              })}
            </div>
          </div>

        </div>
      </ScrollReveal>

      {/* =========================================================================
          THE 4 MAIN SECTIONS IN STRICT ORDER:
          01. DIGITAL MARKETING & SOCIAL MEDIA
          02. WEB & GRAPHIC DESIGN
          03. AUDIOVISUAL PRODUCTION
          04. PODCAST & STUDIO (In last position!)
         ========================================================================= */}
      <div className="space-y-16 sm:space-y-20 w-full max-w-6xl mx-auto">
        {AGENCY_PILLARS.map((pillar, pillarIdx) => {
          const pillarName = language === 'en' ? pillar.nameEn : pillar.nameFr;
          const pillarTagline = language === 'en' ? pillar.taglineEn : pillar.taglineFr;
          const pillarCategory = language === 'en' ? pillar.categoryEn : pillar.categoryFr;
          const pillarBadge = language === 'en' ? pillar.badgeEn : pillar.badgeFr;

          const isMarketing = pillar.id === 'srv-digital-marketing';
          const isDesign = pillar.id === 'srv-web-graphic-design';
          const isAudiovisual = pillar.id === 'srv-audiovisual-production';
          const isPodcast = pillar.id === 'srv-podcast-studio';

          return (
            <section
              key={pillar.id}
              id={pillar.id}
              className="scroll-mt-28"
            >
              <ScrollReveal animation="fade-up" duration={650}>
                
                {/* -------------------------------------------------------------
                    DISTINCTIVE CATEGORY CARD WRAPPER
                   ------------------------------------------------------------- */}
                <div
                  className={`relative rounded-3xl border transition-all duration-300 p-6 sm:p-8 lg:p-10 overflow-hidden shadow-xl ${
                    isMarketing
                      ? 'bg-gradient-to-br from-zinc-900 via-[#0e1017] to-black border-sky-900/30 hover:border-sky-500/50'
                      : isDesign
                      ? 'bg-gradient-to-br from-zinc-900 via-[#0e1713] to-black border-emerald-900/30 hover:border-emerald-500/50'
                      : isAudiovisual
                      ? 'bg-gradient-to-br from-zinc-900 via-[#180e0e] to-black border-studio-red/40 hover:border-studio-red'
                      : 'bg-gradient-to-br from-zinc-900 via-[#19140e] to-black border-amber-900/30 hover:border-amber-500/50'
                  }`}
                >
                  
                  {/* Subtle Background Glow Accent */}
                  <div
                    className={`absolute -top-24 -right-24 w-80 h-80 rounded-full blur-3xl pointer-events-none opacity-20 ${
                      isMarketing
                        ? 'bg-sky-500'
                        : isDesign
                        ? 'bg-emerald-500'
                        : isAudiovisual
                        ? 'bg-studio-red'
                        : 'bg-amber-500'
                    }`}
                  />

                  {/* -----------------------------------------------------------
                      1. CATEGORY HEADER
                     ----------------------------------------------------------- */}
                  <div className="relative z-10 pb-6 sm:pb-8 border-b border-white/10 flex flex-col md:flex-row md:items-end justify-between gap-6">
                    <div className="space-y-3">
                      
                      {/* Number + Category Badge */}
                      <div className="flex items-center flex-wrap gap-2.5">
                        <span className="font-bebas text-xl sm:text-2xl tracking-widest text-studio-red">
                          [{pillar.number} // 04]
                        </span>

                        <span className="px-3 py-1 rounded-full text-[11px] font-mono font-bold uppercase tracking-wider bg-white/5 border border-white/10 text-white">
                          {pillarCategory}
                        </span>

                        {pillarBadge && (
                          <span className="px-2.5 py-1 rounded-full text-[10px] font-mono uppercase tracking-wider bg-studio-red/20 text-studio-red border border-studio-red/40 font-bold">
                            {pillarBadge}
                          </span>
                        )}

                        {isAudiovisual && (
                          <span className="inline-flex items-center gap-1 px-2.5 py-1 rounded-full text-[10px] font-mono uppercase tracking-wider bg-studio-red text-white font-bold shadow-sm">
                            <Zap className="w-2.5 h-2.5 fill-current" />
                            <span>REC // 4K MULTICAM</span>
                          </span>
                        )}

                        {isPodcast && (
                          <span className="inline-flex items-center gap-1 px-2.5 py-1 rounded-full text-[10px] font-mono uppercase tracking-wider bg-amber-500/20 text-amber-400 border border-amber-500/40 font-bold">
                            <Radio className="w-2.5 h-2.5" />
                            <span>LIVE ON AIR</span>
                          </span>
                        )}
                      </div>

                      {/* Large Bebas Neue Category Title */}
                      <h3 className="font-bebas text-3xl sm:text-4xl md:text-5xl lg:text-6xl tracking-wide text-white uppercase leading-none">
                        {pillar.number}. {pillarName}
                      </h3>

                      {/* Short & Professional Punchy Description */}
                      <p className="font-sans text-sm sm:text-base text-zinc-300 font-normal leading-relaxed max-w-3xl">
                        {pillarTagline}
                      </p>

                    </div>

                    {/* Category Icon Emblem */}
                    <div className="shrink-0 flex items-center justify-start md:justify-end">
                      <div className="w-14 h-14 sm:w-16 sm:h-16 rounded-2xl bg-white/5 border border-white/15 flex items-center justify-center text-white shadow-xl backdrop-blur-md">
                        {isMarketing && <TrendingUp className="w-7 h-7 text-sky-400" />}
                        {isDesign && <Palette className="w-7 h-7 text-emerald-400" />}
                        {isAudiovisual && <Film className="w-7 h-7 text-studio-red" />}
                        {isPodcast && <Mic2 className="w-7 h-7 text-amber-400" />}
                      </div>
                    </div>

                  </div>

                  {/* -----------------------------------------------------------
                      2. SUB-SERVICES PRESENTATION WITH "CHOISIR CE SERVICE" BUTTONS
                     ----------------------------------------------------------- */}
                  <div className="relative z-10 pt-6 sm:pt-8 space-y-4">
                    
                    <div className="flex items-center justify-between text-xs font-mono uppercase tracking-wider text-zinc-400 font-bold">
                      <span className="flex items-center gap-2">
                        <span className="w-2 h-2 rounded-full bg-studio-red" />
                        <span>
                          {language === 'en'
                            ? `Prestations disponibles (${pillar.subServices.length})`
                            : `Prestations disponibles (${pillar.subServices.length})`}
                        </span>
                      </span>
                      <span className="text-[11px] text-zinc-500">
                        {language === 'en' ? 'Click to select and book' : 'Cliquez pour réserver'}
                      </span>
                    </div>

                    {/* Responsive Sub-services Grid */}
                    <div
                      className={`grid gap-4 sm:gap-5 ${
                        pillar.subServices.length === 2
                          ? 'grid-cols-1 md:grid-cols-2'
                          : pillar.subServices.length === 3
                          ? 'grid-cols-1 md:grid-cols-3'
                          : pillar.subServices.length === 4
                          ? 'grid-cols-1 sm:grid-cols-2 lg:grid-cols-4'
                          : 'grid-cols-1 sm:grid-cols-2 lg:grid-cols-3'
                      }`}
                    >
                      {pillar.subServices.map((sub) => {
                        const subName = language === 'en' ? sub.nameEn : sub.nameFr;
                        const subDesc = language === 'en' ? sub.descEn : sub.descFr;

                        return (
                          <div
                            key={sub.id}
                            className="group/card p-5 sm:p-6 rounded-2xl bg-white/[0.03] hover:bg-white/[0.08] border border-white/10 hover:border-studio-red/70 transition-all duration-300 flex flex-col justify-between gap-5 shadow-md hover:-translate-y-1 relative"
                          >
                            <div className="space-y-3">
                              
                              {/* Sub-service Title */}
                              <div className="flex items-start justify-between gap-2">
                                <h4 className="font-bebas text-xl sm:text-2xl tracking-wide text-white group-hover/card:text-studio-red transition-colors leading-tight">
                                  {subName}
                                </h4>
                                <span className="w-2 h-2 rounded-full bg-studio-red/70 shrink-0 mt-1.5" />
                              </div>

                              {/* Concise Description */}
                              <p className="font-sans text-xs sm:text-[13px] text-zinc-300 leading-relaxed font-normal">
                                {subDesc}
                              </p>

                              {/* Feature Tags */}
                              {sub.tags && sub.tags.length > 0 && (
                                <div className="flex flex-wrap gap-1.5 pt-2">
                                  {sub.tags.slice(0, 3).map((tag, tIdx) => (
                                    <span
                                      key={tIdx}
                                      className="text-[10px] font-mono px-2 py-0.5 rounded-md bg-white/5 border border-white/10 text-zinc-400"
                                    >
                                      {tag}
                                    </span>
                                  ))}
                                </div>
                              )}

                            </div>

                            {/* CLEAR & PROMINENT "CHOISIR CE SERVICE" BUTTON */}
                            <div className="pt-4 border-t border-white/10 mt-auto">
                              <button
                                type="button"
                                onClick={() => onSelectService(sub.nameFr)}
                                className="w-full py-3 px-4 rounded-xl bg-white/10 hover:bg-studio-red text-white font-sans font-bold text-xs uppercase tracking-wider flex items-center justify-center gap-2 transition-all duration-300 cursor-pointer shadow-sm hover:shadow-lg hover:shadow-studio-red/30 active:scale-95 group/btn"
                              >
                                <span>{language === 'en' ? 'Choose this service' : 'Choisir ce service'}</span>
                                <ArrowRight className="w-3.5 h-3.5 transition-transform duration-200 group-hover/btn:translate-x-1" />
                              </button>
                            </div>

                          </div>
                        );
                      })}
                    </div>

                  </div>

                  {/* -----------------------------------------------------------
                      3. BOTTOM REASSURANCE & QUICK ACTION
                     ----------------------------------------------------------- */}
                  <div className="relative z-10 pt-6 mt-6 border-t border-white/10 flex flex-col sm:flex-row sm:items-center justify-between gap-4 text-xs font-mono text-zinc-400">
                    <div className="flex items-center gap-2">
                      <CheckCircle2 className="w-4 h-4 text-emerald-400 shrink-0" />
                      <span>
                        {language === 'en'
                          ? 'Tailored execution • Direct WhatsApp confirmation • Quote under 24h'
                          : 'Cadrage sur-mesure • Confirmation directe WhatsApp • Réponse sous 24h'}
                      </span>
                    </div>

                    <button
                      type="button"
                      onClick={() => onSelectService(pillar.nameFr)}
                      className="inline-flex items-center gap-2 text-xs font-mono font-bold text-white hover:text-studio-red transition-colors cursor-pointer"
                    >
                      <span>
                        {language === 'en'
                          ? `Book entire ${pillar.number} pillar →`
                          : `Réserver tout le pôle ${pillar.number} →`}
                      </span>
                    </button>
                  </div>

                </div>

              </ScrollReveal>
            </section>
          );
        })}
      </div>

      {/* =========================================================================
          BESPOKE GLOBAL 360° BANNER (For clients with multi-service projects)
         ========================================================================= */}
      <ScrollReveal animation="fade-up" duration={600}>
        <div className="max-w-6xl mx-auto p-6 sm:p-8 rounded-3xl bg-gradient-to-r from-zinc-900 via-black to-zinc-900 border border-zinc-800 shadow-2xl flex flex-col md:flex-row items-center justify-between gap-6 text-white text-start">
          <div className="space-y-2">
            <div className="inline-flex items-center gap-2 text-[11px] font-mono uppercase tracking-widest text-studio-red font-bold">
              <Sparkles className="w-3.5 h-3.5" />
              <span>{language === 'en' ? 'Bespoke Multi-Disciplinary Projects' : 'Projet Global Sur-Mesure'}</span>
            </div>
            <h4 className="font-bebas text-2xl sm:text-3xl tracking-wide text-white">
              {language === 'en'
                ? 'Need to combine multiple services together?'
                : 'Vous souhaitez combiner plusieurs expertises pour votre marque ?'}
            </h4>
            <p className="font-sans text-xs sm:text-sm text-zinc-400 font-normal max-w-2xl">
              {language === 'en'
                ? 'Our directors create custom campaigns combining brand identity, 4K video shoots, social media strategy, and studio recordings.'
                : 'Nos équipes conçoivent des campagnes intégrées alliant identité visuelle, tournages 4K, marketing digital et captation en studio.'}
            </p>
          </div>

          <button
            type="button"
            onClick={() => onSelectService('Production Audiovisuelle')}
            className="w-full md:w-auto shrink-0 px-8 py-4 rounded-2xl bg-studio-red hover:bg-studio-redHover text-white font-sans font-bold text-xs sm:text-sm uppercase tracking-wider flex items-center justify-center gap-2.5 transition-all duration-300 cursor-pointer shadow-xl shadow-studio-red/30 active:scale-95"
          >
            <span>{language === 'en' ? 'Configure a Bespoke Project' : 'Configurer un Projet Sur-Mesure'}</span>
            <ArrowRight className="w-4 h-4" />
          </button>
        </div>
      </ScrollReveal>

    </div>
  );
};
