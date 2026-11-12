import React, { useState } from 'react';
import { StudioPackage } from '../../types';
import { ScrollReveal } from '../ui/ScrollReveal';
import {
  Mic,
  Camera,
  Smartphone,
  Aperture,
  Tv,
  Headphones,
  Calendar,
  ArrowRight,
  Sparkles,
  Zap,
  CheckCircle2,
  ChevronRight,
} from 'lucide-react';
import { useThemeLanguage } from '../../context/ThemeLanguageContext';
import { STUDIO_CATALOG_SERVICES, StudioServiceItem } from '../../data/servicesCatalog';

interface Step2PackageProps {
  packages?: StudioPackage[];
  onSelectService: (serviceName: string) => void;
}

export const Step2Package: React.FC<Step2PackageProps> = ({
  onSelectService,
}) => {
  const { language } = useThemeLanguage();
  const [hoveredServiceId, setHoveredServiceId] = useState<string | null>(null);

  const getIcon = (iconName: StudioServiceItem['iconName']) => {
    switch (iconName) {
      case 'Mic':
        return <Mic className="w-5 h-5" />;
      case 'Camera':
        return <Camera className="w-5 h-5" />;
      case 'Smartphone':
        return <Smartphone className="w-5 h-5" />;
      case 'Aperture':
        return <Aperture className="w-5 h-5" />;
      case 'Tv':
        return <Tv className="w-5 h-5" />;
      case 'Headphones':
        return <Headphones className="w-5 h-5" />;
      default:
        return <Camera className="w-5 h-5" />;
    }
  };

  return (
    <div className="w-full space-y-10 sm:space-y-12 animate-in fade-in duration-300 pb-6">
      
      {/* =========================================================================
          SECTION HEADER: Clean, Focused & Modern
         ========================================================================= */}
      <ScrollReveal animation="fade-down" duration={600}>
        <div className="text-center max-w-3xl mx-auto space-y-4 sm:space-y-5">
          <div className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full bg-zinc-100 dark:bg-zinc-900 border border-zinc-200 dark:border-zinc-800 text-[11px] font-mono tracking-widest text-zinc-600 dark:text-zinc-400 uppercase shadow-sm">
            <span className="w-1.5 h-1.5 rounded-full bg-studio-red animate-pulse" />
            <span>
              {language === 'en' ? 'OUR PRODUCTION SERVICES' : 'NOS PRESTATIONS DE STUDIO'}
            </span>
          </div>

          <h2 className="text-3xl sm:text-4xl md:text-5xl font-display font-extrabold tracking-tight text-zinc-900 dark:text-white uppercase leading-tight">
            {language === 'en' ? (
              <>Audiovisual Services <span className="text-studio-red">Tailored</span> to Your Vision</>
            ) : (
              <>Des Prestations <span className="text-studio-red">Sur-Mesure</span> Pour Chaque Projet</>
            )}
          </h2>

          <p className="text-sm sm:text-base md:text-lg text-zinc-600 dark:text-zinc-400 font-normal leading-relaxed max-w-2xl mx-auto">
            {language === 'en'
              ? 'Select the service suited to your creative ambition. Click "Book" to view formulas, included equipment, and transparent pricing.'
              : 'Sélectionnez la prestation adaptée à votre projet. Cliquez sur « Réserver » pour découvrir le détail des formules, équipements inclus et tarifs.'}
          </p>
        </div>
      </ScrollReveal>

      {/* =========================================================================
          SERVICES GRID: Modern Editorial Cards (Clean Titles & Teasers)
         ========================================================================= */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6 lg:gap-7 w-full max-w-[1920px] mx-auto items-stretch text-start">
        {STUDIO_CATALOG_SERVICES.map((service, idx) => {
          const isHovered = hoveredServiceId === service.id;
          const serviceName = language === 'en' ? service.nameEn : service.nameFr;
          const badgeText = language === 'en' ? service.badgeEn : service.badgeFr;
          const tagline = language === 'en' ? service.taglineEn : service.taglineFr;
          const description = language === 'en' ? service.descriptionEn : service.descriptionFr;
          const tags = language === 'en' ? service.tagsEn : service.tagsFr;
          const priceTeaser = language === 'en' ? `From ${service.priceTypeEn}` : `Dès ${service.priceTypeFr}`;

          return (
            <ScrollReveal
              key={service.id}
              animation="fade-up"
              delay={idx * 80}
              duration={600}
              className="h-full flex"
            >
              <div
                onMouseEnter={() => setHoveredServiceId(service.id)}
                onMouseLeave={() => setHoveredServiceId(null)}
                className={`group relative w-full rounded-3xl flex flex-col justify-between transition-all duration-300 overflow-hidden ${
                  service.popular
                    ? 'border-2 border-studio-red/80 shadow-[0_10px_35px_rgba(229,9,20,0.12)] dark:shadow-[0_0_30px_rgba(229,9,20,0.22)]'
                    : 'border border-zinc-200 dark:border-zinc-800/90 shadow-sm dark:shadow-lg hover:border-zinc-300 dark:hover:border-zinc-700'
                } ${
                  isHovered ? '-translate-y-1.5 shadow-xl' : ''
                } bg-white dark:bg-[#0c0d10]`}
              >
                {/* Popular / Best Value Eyebrow Accent */}
                {service.popular && (
                  <div className="w-full bg-studio-red text-white text-[11px] font-mono uppercase tracking-widest py-1.5 px-4 flex items-center justify-center gap-1.5 font-bold shadow-sm">
                    <Zap className="w-3.5 h-3.5 fill-current" />
                    <span>{badgeText}</span>
                  </div>
                )}

                <div className="p-6 sm:p-7 flex flex-col justify-between flex-1 space-y-6">
                  {/* Top Block: Icon, Category Badge, Title & Description */}
                  <div className="space-y-4">
                    <div className="flex items-center justify-between gap-3">
                      {/* Icon */}
                      <div className={`w-12 h-12 rounded-2xl flex items-center justify-center transition-colors duration-300 shadow-sm ${
                        service.popular || isHovered
                          ? 'bg-studio-red text-white shadow-studio-red/30'
                          : 'bg-zinc-100 dark:bg-zinc-900 text-zinc-700 dark:text-zinc-300 border border-zinc-200 dark:border-zinc-800'
                      }`}>
                        {getIcon(service.iconName)}
                      </div>

                      {/* Subtle Category Pill (when not popular) */}
                      {!service.popular && badgeText && (
                        <span className="text-[10px] font-mono uppercase tracking-wider text-zinc-500 dark:text-zinc-400 bg-zinc-100 dark:bg-zinc-900/80 px-2.5 py-1 rounded-full border border-zinc-200 dark:border-zinc-800">
                          {badgeText}
                        </span>
                      )}
                    </div>

                    {/* Title */}
                    <div className="space-y-1.5">
                      <h3 className="text-xl sm:text-2xl font-display font-extrabold text-zinc-900 dark:text-white tracking-tight leading-snug group-hover:text-studio-red transition-colors duration-250">
                        {serviceName}
                      </h3>
                      <p className="text-xs font-medium text-studio-red font-mono">
                        {tagline}
                      </p>
                    </div>

                    {/* Concise Narrative */}
                    <p className="text-xs sm:text-sm text-zinc-600 dark:text-zinc-400 leading-relaxed font-normal">
                      {description}
                    </p>

                    {/* Tags Pills */}
                    <div className="flex flex-wrap gap-1.5 pt-1">
                      {tags.map((tag, tIdx) => (
                        <span
                          key={tIdx}
                          className="inline-flex items-center gap-1 px-2.5 py-1 rounded-lg text-[10px] sm:text-[11px] font-mono bg-zinc-100 dark:bg-zinc-900/80 text-zinc-700 dark:text-zinc-300 border border-zinc-200/80 dark:border-zinc-800/80"
                        >
                          <CheckCircle2 className="w-2.5 h-2.5 text-studio-red shrink-0" />
                          <span>{tag}</span>
                        </span>
                      ))}
                    </div>
                  </div>

                  {/* Bottom Action Footer */}
                  <div className="pt-4 border-t border-zinc-100 dark:border-zinc-850/80 space-y-3">
                    <div className="flex items-baseline justify-between">
                      <span className="text-[11px] font-mono uppercase text-zinc-400 dark:text-zinc-500">
                        {language === 'en' ? 'Pricing:' : 'Tarification :'}
                      </span>
                      <span className="text-xs sm:text-sm font-bold text-zinc-900 dark:text-white font-mono">
                        {priceTeaser}
                      </span>
                    </div>

                    <button
                      type="button"
                      onClick={() => onSelectService(serviceName)}
                      className={`w-full py-3 px-4 rounded-xl font-bold text-xs uppercase tracking-wider flex items-center justify-center gap-2 transition-all duration-300 active:scale-[0.98] cursor-pointer shadow-md ${
                        service.popular || isHovered
                          ? 'bg-studio-red hover:bg-studio-redHover text-white shadow-studio-red/25'
                          : 'bg-zinc-900 hover:bg-black text-white dark:bg-white dark:text-zinc-900 dark:hover:bg-zinc-100'
                      }`}
                    >
                      <Calendar className="w-3.5 h-3.5" />
                      <span>{language === 'en' ? 'Book This Service' : 'Réserver ce service'}</span>
                      <ArrowRight className="w-3.5 h-3.5 transition-transform group-hover:translate-x-0.5" />
                    </button>
                  </div>
                </div>
              </div>
            </ScrollReveal>
          );
        })}
      </div>

      {/* =========================================================================
          BOTTOM ASSISTANCE BANNER
         ========================================================================= */}
      <ScrollReveal animation="fade-up" delay={200} duration={600}>
        <div className="p-6 sm:p-8 rounded-3xl bg-zinc-50 dark:bg-zinc-900/50 border border-zinc-200 dark:border-zinc-800/80 flex flex-col md:flex-row items-center justify-between gap-5 text-start">
          <div className="space-y-1 max-w-2xl">
            <h4 className="text-base sm:text-lg font-bold text-zinc-900 dark:text-white flex items-center gap-2">
              <Sparkles className="w-4 h-4 text-studio-red" />
              <span>
                {language === 'en'
                  ? 'Looking for a bespoke project or multi-day shooting?'
                  : 'Projet d’envergure ou tournage sur plusieurs jours ?'}
              </span>
            </h4>
            <p className="text-xs sm:text-sm text-zinc-600 dark:text-zinc-400 font-normal leading-relaxed">
              {language === 'en'
                ? 'Our technical directors assist corporate teams, agencies, and creators with custom technical setups and dedicated operators.'
                : 'Notre régie technique accompagne marques, agences et créateurs avec des dispositifs modulables et un suivi personnalisé.'}
            </p>
          </div>

          <button
            type="button"
            onClick={() => onSelectService(language === 'en' ? 'Custom Project / Full Production' : 'Projet Sur-Mesure / Production Complète')}
            className="w-full md:w-auto shrink-0 px-6 py-3 rounded-full bg-white dark:bg-zinc-800 hover:bg-zinc-100 dark:hover:bg-zinc-700 text-zinc-900 dark:text-white border border-zinc-300 dark:border-zinc-700 text-xs font-bold uppercase tracking-wider transition-all cursor-pointer shadow-sm flex items-center justify-center gap-2"
          >
            <span>{language === 'en' ? 'Request Custom Quote' : 'Demander un devis sur-mesure'}</span>
            <ChevronRight className="w-4 h-4 text-studio-red" />
          </button>
        </div>
      </ScrollReveal>

    </div>
  );
};
