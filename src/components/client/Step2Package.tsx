import React from 'react';
import { StudioPackage } from '../../types';
import { ScrollReveal } from '../ui/ScrollReveal';
import { Calendar, ArrowRight, Zap, Sparkles } from 'lucide-react';
import { useThemeLanguage } from '../../context/ThemeLanguageContext';
import { STUDIO_THREE_SERVICES } from '../../data/servicesCatalog';

interface Step2PackageProps {
  packages?: StudioPackage[];
  onSelectService: (serviceName: string) => void;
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
          <h2 className="text-3xl sm:text-4xl md:text-5xl font-display font-extrabold tracking-tight text-zinc-900 dark:text-white uppercase leading-tight">
            {language === 'en' ? (
              <>Audiovisual & Digital <span className="text-studio-red">Services</span></>
            ) : (
              <>Prestations Audiovisuelles & <span className="text-studio-red">Digitales</span></>
            )}
          </h2>

          <p className="text-sm sm:text-base md:text-lg text-zinc-600 dark:text-zinc-400 font-normal leading-relaxed max-w-2xl mx-auto">
            {language === 'en'
              ? 'Select your service below and click "Book" to discover formula details, included gear, and reserve your session.'
              : 'Choisissez votre prestation ci-dessous et cliquez sur « Je réserve » pour afficher le détail complet et réserver votre créneau.'}
          </p>
        </div>
      </ScrollReveal>

      {/* =========================================================================
          3 CLEAN & SIMPLE SERVICES CARDS
         ========================================================================= */}
      <div className="grid grid-cols-1 md:grid-cols-3 gap-6 lg:gap-8 w-full max-w-5xl mx-auto items-stretch text-start">
        {STUDIO_THREE_SERVICES.map((service, idx) => {
          const serviceName = language === 'en' ? service.nameEn : service.nameFr;
          const tagline = language === 'en' ? service.taglineEn : service.taglineFr;
          const badgeText = language === 'en' ? service.badgeEn : service.badgeFr;

          return (
            <ScrollReveal
              key={service.id}
              animation="fade-up"
              delay={idx * 100}
              duration={600}
              className="h-full flex"
            >
              <div
                className={`group relative w-full rounded-3xl flex flex-col justify-between transition-all duration-300 p-7 sm:p-8 bg-white/95 dark:bg-[#0c0d10]/95 backdrop-blur-sm ${
                  service.popular
                    ? 'border-2 border-studio-red shadow-[0_10px_35px_rgba(229,9,20,0.15)] dark:shadow-[0_0_35px_rgba(229,9,20,0.25)] -translate-y-1'
                    : 'border border-zinc-200 dark:border-zinc-800 shadow-sm hover:border-zinc-300 dark:hover:border-zinc-700 hover:-translate-y-1 hover:shadow-lg'
                }`}
              >
                {/* Popular Pill */}
                {service.popular && badgeText && (
                  <div className="absolute -top-3.5 left-1/2 -translate-x-1/2 bg-studio-red text-white text-[10px] font-mono uppercase tracking-widest py-1 px-3.5 rounded-full flex items-center gap-1.5 font-bold shadow-md shadow-studio-red/30 whitespace-nowrap">
                    <Zap className="w-3 h-3 fill-current" />
                    <span>{badgeText}</span>
                  </div>
                )}

                {/* Card Content: Title + Simple Presentation */}
                <div className="space-y-4 pt-1">
                  <h3 className="text-2xl sm:text-[1.65rem] font-display font-extrabold text-zinc-900 dark:text-white tracking-tight leading-snug group-hover:text-studio-red transition-colors duration-250">
                    {serviceName}
                  </h3>

                  <p className="text-xs sm:text-sm text-zinc-600 dark:text-zinc-400 font-normal leading-relaxed">
                    {tagline}
                  </p>
                </div>

                {/* Card Action: Bouton Je réserve */}
                <div className="pt-6 sm:pt-8 mt-auto border-t border-zinc-100 dark:border-zinc-855/80">
                  <button
                    type="button"
                    onClick={() => onSelectService(service.id)}
                    className={`w-full py-3.5 px-5 rounded-2xl font-bold text-xs sm:text-sm uppercase tracking-wider flex items-center justify-center gap-2 transition-all duration-300 active:scale-[0.98] cursor-pointer shadow-md ${
                      service.popular
                        ? 'bg-studio-red hover:bg-studio-redHover text-white shadow-studio-red/30'
                        : 'bg-zinc-900 hover:bg-black text-white dark:bg-white dark:text-zinc-900 dark:hover:bg-zinc-100'
                    }`}
                  >
                    <Calendar className="w-4 h-4" />
                    <span>{language === 'en' ? 'Book' : 'Je réserve'}</span>
                    <ArrowRight className="w-4 h-4 transition-transform group-hover:translate-x-0.5" />
                  </button>
                </div>
              </div>
            </ScrollReveal>
          );
        })}
      </div>

      {/* =========================================================================
          RÉSERVATION SUR-MESURE (Custom Booking CTA -> Sends to WhatsApp)
         ========================================================================= */}
      <ScrollReveal animation="fade-up" delay={180} duration={600}>
        <div className="max-w-5xl mx-auto p-6 sm:p-7 rounded-3xl bg-white/95 dark:bg-[#0c0d10]/95 backdrop-blur-sm border border-zinc-200 dark:border-zinc-800 shadow-sm flex flex-col sm:flex-row items-center justify-between gap-5 text-start">
          <div className="space-y-1">
            <h4 className="text-lg sm:text-xl font-display font-extrabold text-zinc-900 dark:text-white flex items-center gap-2">
              <Sparkles className="w-4 h-4 text-studio-red shrink-0" />
              <span>
                {language === 'en' ? 'Custom Project / Bespoke Production' : 'Réservation Sur-Mesure'}
              </span>
            </h4>
            <p className="text-xs sm:text-sm text-zinc-600 dark:text-zinc-400 font-normal">
              {language === 'en'
                ? 'Need a specific studio setup, shooting photo, or custom show? Send us your project directly.'
                : 'Un besoin spécifique, un shooting photo, une émission ou une configuration sur-mesure ?'}
            </p>
          </div>

          <button
            type="button"
            onClick={() => onSelectService('srv-sur-mesure')}
            className="w-full sm:w-auto shrink-0 px-6 py-3.5 rounded-2xl bg-zinc-900 hover:bg-black dark:bg-white dark:hover:bg-zinc-100 text-white dark:text-zinc-900 font-bold text-xs sm:text-sm uppercase tracking-wider flex items-center justify-center gap-2 transition-all duration-300 cursor-pointer shadow-md active:scale-95"
          >
            <Calendar className="w-4 h-4 text-studio-red" />
            <span>{language === 'en' ? 'Book Custom Session' : 'Réserver Sur-Mesure'}</span>
            <ArrowRight className="w-4 h-4" />
          </button>
        </div>
      </ScrollReveal>

    </div>
  );
};
