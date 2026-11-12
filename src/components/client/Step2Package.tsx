import React, { useState } from 'react';
import { StudioPackage } from '../../types';
import { ScrollReveal } from '../ui/ScrollReveal';
import { Check, Minus, Calendar, Zap } from 'lucide-react';
import { useThemeLanguage } from '../../context/ThemeLanguageContext';

interface Step2PackageProps {
  packages: StudioPackage[];
  onSelectService: (serviceName: string) => void;
}

const PACKAGE_TRANSLATIONS_EN: Record<string, {
  name: string;
  subtitle: string;
  badge?: string;
  deliverablesHeader: string;
  equipment: { text: string; included: boolean }[];
  deliverables: { text: string; included: boolean }[];
}> = {
  'srv-podcast-montage': {
    name: 'Podcast + Full Editing',
    subtitle: 'Turnkey production with a fully edited, ready-to-publish episode.',
    badge: '⚡ Best Value',
    deliverablesHeader: 'What you receive after the session:',
    equipment: [
      { text: 'Fully equipped studio set of your choice.', included: true },
      { text: 'Dedicated studio sound and camera operator.', included: true },
      { text: '3 multi-angle 4K cameras & 2 Shure broadcast mics.', included: true },
      { text: 'Professional multi-track audio mixing console.', included: true },
      { text: 'Dedicated video editor assigned to your episode.', included: true },
    ],
    deliverables: [
      { text: 'Immediate delivery of raw 4K audio & video files.', included: true },
      { text: 'Full episode edit + color grading + audio mastering.', included: true },
      { text: '1 comprehensive round of revisions.', included: true },
      { text: 'Seamless removal of unwanted pauses & hesitations.', included: true },
      { text: 'Secure 7-day raw footage cloud backup.', included: true },
    ],
  },
  'srv-podcast-brut': {
    name: 'Raw Podcast Capture (Rushs 4K)',
    subtitle: 'Multi-cam studio recording with immediate raw footage handover.',
    deliverablesHeader: 'What you receive after the session:',
    equipment: [
      { text: 'Fully equipped studio set of your choice.', included: true },
      { text: 'Dedicated studio sound and camera operator.', included: true },
      { text: '3 multi-angle 4K cameras & 2 Shure broadcast mics.', included: true },
      { text: 'Professional multi-track audio mixing console.', included: true },
      { text: 'Dedicated video editor assigned to your episode.', included: false },
    ],
    deliverables: [
      { text: 'Immediate delivery of raw 4K audio & video files.', included: true },
      { text: 'Full episode edit + color grading + audio mastering.', included: false },
      { text: '1 comprehensive round of revisions.', included: false },
      { text: 'Seamless removal of unwanted pauses & hesitations.', included: false },
      { text: 'Secure 7-day raw footage cloud backup.', included: true },
    ],
  },
  'srv-reels-montage': {
    name: 'Reels & Short-Form Content',
    subtitle: 'High-impact vertical video production tailored for social media.',
    deliverablesHeader: 'What you receive after the session:',
    equipment: [
      { text: 'Fully equipped studio set of your choice.', included: true },
      { text: 'Dedicated studio sound and camera operator.', included: true },
      { text: '3 multi-angle 4K cameras & 2 Shure broadcast mics.', included: true },
      { text: 'Professional multi-track audio mixing console.', included: true },
      { text: 'Dedicated video editor assigned to your episode.', included: true },
    ],
    deliverables: [
      { text: 'Immediate delivery of raw 4K audio & video files.', included: true },
      { text: 'Up to 10 professional reels edited with animated captions.', included: true },
      { text: '1 comprehensive round of revisions.', included: true },
      { text: '2 complimentary professional portrait photos.', included: true },
      { text: 'Secure 7-day raw footage cloud backup.', included: true },
    ],
  },
};

const PACKAGE_TRANSLATIONS_FR: Record<string, {
  name: string;
  subtitle: string;
  badge?: string;
  deliverablesHeader: string;
  equipment: { text: string; included: boolean }[];
  deliverables: { text: string; included: boolean }[];
}> = {
  'srv-podcast-montage': {
    name: 'Podcast + Montage',
    subtitle: 'Formule clé en main avec épisode monté et prêt à diffuser.',
    badge: '⚡ Meilleure Option',
    deliverablesHeader: 'Ce que vous recevez après la session :',
    equipment: [
      { text: 'Studio tout équipé au choix.', included: true },
      { text: 'Un opérateur de studio pour la captation audio et vidéo.', included: true },
      { text: '3 caméras 4K et 2 micros Shure broadcast.', included: true },
      { text: 'Une table de mixage audio professionnelle.', included: true },
      { text: 'Un monteur vidéo dédié pour monter votre épisode.', included: true },
    ],
    deliverables: [
      { text: 'Remise immédiate des fichiers bruts audio et vidéo.', included: true },
      { text: 'Montage complet avec mastering audio et étalonnage.', included: true },
      { text: '1 tour de révision complet inclus.', included: true },
      { text: 'Suppression des hésitations et passages indésirables.', included: true },
      { text: 'Sauvegarde sécurisée des rushs pendant 7 jours.', included: true },
    ],
  },
  'srv-podcast-brut': {
    name: 'Podcast Tournage Brut',
    subtitle: 'Enregistrement studio avec rushs bruts remis immédiatement.',
    deliverablesHeader: 'Ce que vous recevez après la session :',
    equipment: [
      { text: 'Studio tout équipé au choix.', included: true },
      { text: 'Un opérateur de studio pour la captation audio et vidéo.', included: true },
      { text: '3 caméras 4K et 2 micros Shure broadcast.', included: true },
      { text: 'Une table de mixage audio professionnelle.', included: true },
      { text: 'Un monteur vidéo dédié pour monter votre épisode.', included: false },
    ],
    deliverables: [
      { text: 'Remise immédiate des fichiers bruts audio et vidéo.', included: true },
      { text: 'Montage complet avec mastering audio et étalonnage.', included: false },
      { text: '1 tour de révision complet inclus.', included: false },
      { text: 'Suppression des hésitations et passages indésirables.', included: false },
      { text: 'Sauvegarde sécurisée des rushs pendant 7 jours.', included: true },
    ],
  },
  'srv-reels-montage': {
    name: 'Reels + Montage',
    subtitle: 'Idéal pour alimenter vos réseaux sociaux avec un impact maximal.',
    deliverablesHeader: 'Ce que vous recevez après la session :',
    equipment: [
      { text: 'Studio tout équipé au choix.', included: true },
      { text: 'Un opérateur de studio pour la captation audio et vidéo.', included: true },
      { text: '3 caméras 4K et 2 micros Shure broadcast.', included: true },
      { text: 'Une table de mixage audio professionnelle.', included: true },
      { text: 'Un monteur vidéo dédié pour monter votre épisode.', included: true },
    ],
    deliverables: [
      { text: 'Remise immédiate des fichiers bruts audio et vidéo.', included: true },
      { text: 'Jusqu’à 10 reels professionnels montés avec sous-titres dynamiques.', included: true },
      { text: '1 tour de révision complet inclus.', included: true },
      { text: '2 photos professionnelles offertes.', included: true },
      { text: 'Sauvegarde sécurisée des rushs pendant 7 jours.', included: true },
    ],
  },
};

export const Step2Package: React.FC<Step2PackageProps> = ({
  packages,
  onSelectService,
}) => {
  const { t, language } = useThemeLanguage();
  const [activeCardId, setActiveCardId] = useState<string>('srv-podcast-montage');

  return (
    <div className="w-full space-y-10 sm:space-y-14 animate-in fade-in duration-300 pb-10">
      
      {/* =========================================================================
          SECTION HEADER: Clean & Clear
         ========================================================================= */}
      <ScrollReveal animation="fade-down" duration={600}>
        <div className="text-center max-w-3xl mx-auto space-y-4 sm:space-y-5">
          <div className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full bg-zinc-100 dark:bg-zinc-900 border border-zinc-200 dark:border-zinc-800 text-[11px] font-mono tracking-widest text-zinc-600 dark:text-zinc-400 uppercase shadow-sm">
            <span className="w-1.5 h-1.5 rounded-full bg-studio-red" />
            <span>{t('services', 'badge')}</span>
          </div>

          <h2 className="text-3xl sm:text-4xl md:text-5xl font-display font-extrabold tracking-normal text-zinc-900 dark:text-white uppercase drop-shadow-sm leading-snug">
            {t('services', 'title')}
          </h2>
          <p className="text-sm sm:text-base md:text-lg text-zinc-600 dark:text-zinc-400 font-normal leading-relaxed max-w-2xl mx-auto pt-1">
            {t('services', 'subtitle')}
          </p>
        </div>
      </ScrollReveal>

      {/* =========================================================================
          PRICING CARDS
         ========================================================================= */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6 lg:gap-8 w-full max-w-[1920px] mx-auto items-stretch text-start">
        {packages.map((pkg, idx) => {
          const isActive = activeCardId === pkg.id;
          const pkgData = language === 'en' ? PACKAGE_TRANSLATIONS_EN[pkg.id] : PACKAGE_TRANSLATIONS_FR[pkg.id];
          
          const packageName = pkgData ? pkgData.name : pkg.name;
          const packageSubtitle = pkgData ? pkgData.subtitle : pkg.subtitle;
          const badgeText = pkgData?.badge || (pkg.badge ? (language === 'en' ? '⚡ Best Value' : '⚡ Meilleure Option') : undefined);
          const deliverablesHeader = pkgData ? pkgData.deliverablesHeader : (language === 'en' ? 'What you receive after the session:' : 'Ce que vous recevez après la session :');
          const equipmentItems = pkgData ? pkgData.equipment : pkg.equipmentItems;
          const deliverablesItems = pkgData ? pkgData.deliverables : pkg.deliverablesItems;

          return (
            <ScrollReveal
              key={pkg.id}
              animation="fade-up"
              delay={idx * 100}
              duration={650}
              className="h-full flex"
            >
              <div
                onMouseEnter={() => setActiveCardId(pkg.id)}
                onClick={() => setActiveCardId(pkg.id)}
                className={`relative w-full rounded-[24px] sm:rounded-3xl flex flex-col justify-between transition-all duration-300 overflow-hidden cursor-pointer ${
                  isActive
                    ? 'bg-white dark:bg-zinc-950 border-2 border-[#8B0000] shadow-[0_12px_40px_rgba(139,0,0,0.18)] dark:shadow-[0_0_35px_rgba(139,0,0,0.32)] -translate-y-1.5 scale-[1.015]'
                    : 'bg-white dark:bg-zinc-950 border border-zinc-200 dark:border-zinc-800/90 shadow-md dark:shadow-xl opacity-95 hover:opacity-100 hover:border-zinc-300 dark:hover:border-zinc-700'
                }`}
              >
                {/* 1. Top Highlight Banner */}
                {badgeText && (
                  <div
                    className={`w-full text-xs sm:text-sm font-extrabold uppercase tracking-wider py-2.5 px-4 flex items-center justify-center gap-1.5 transition-colors duration-300 ${
                      isActive
                        ? 'bg-[#8B0000] text-white shadow-md'
                        : 'bg-zinc-100 dark:bg-zinc-900 text-zinc-600 dark:text-zinc-400 border-b border-zinc-200 dark:border-zinc-800'
                    }`}
                  >
                    <Zap className="w-4 h-4 fill-current" />
                    <span>{badgeText}</span>
                  </div>
                )}

                <div className="p-6 sm:p-7 flex flex-col justify-between flex-1 space-y-6">
                  {/* Top Block: Title, Subtitle, Price & Button */}
                  <div className="space-y-4">
                    
                    {/* Title & Subtitle */}
                    <div className="space-y-1.5">
                      <h3 className={`text-2xl font-black tracking-tight transition-colors duration-300 ${
                        isActive ? 'text-zinc-900 dark:text-white' : 'text-zinc-800 dark:text-zinc-200'
                      }`}>
                        {packageName}
                      </h3>
                      <p className="text-xs sm:text-sm text-zinc-500 dark:text-zinc-400 font-normal leading-relaxed">
                        {packageSubtitle}
                      </p>
                    </div>

                    {/* Price */}
                    <div className="flex items-baseline gap-2 pt-1 pb-1">
                      <span className="text-4xl sm:text-[2.6rem] font-extrabold text-zinc-900 dark:text-white tracking-tight leading-none">
                        {pkg.price}
                      </span>
                      <span className="text-xs text-zinc-500 dark:text-zinc-400 font-medium">
                        {t('services', 'per_hour')}
                      </span>
                    </div>

                    {/* Action Button */}
                    <button
                      type="button"
                      onClick={(e) => {
                        e.stopPropagation();
                        onSelectService(packageName);
                      }}
                      className={`w-full py-3.5 px-4 rounded-full font-bold text-xs sm:text-sm flex items-center justify-center gap-2 shadow-lg transition-all duration-300 active:scale-95 cursor-pointer ${
                        isActive
                          ? 'bg-[#8B0000] hover:bg-[#A00000] text-white shadow-[#8B0000]/40'
                          : 'bg-zinc-100 hover:bg-zinc-200 text-zinc-800 border border-zinc-300 dark:bg-[#1E232E] dark:hover:bg-zinc-800 dark:text-white dark:border-zinc-700/80'
                      }`}
                    >
                      <Calendar className="w-4 h-4" />
                      <span>{t('services', 'book_button')}</span>
                    </button>

                    {/* Checklist 1: Studio & Equipment */}
                    <div className="space-y-2.5 pt-4">
                      {equipmentItems?.map((item, i) => (
                        <div key={i} className="flex items-start gap-2.5 text-xs sm:text-[13px] leading-snug">
                          {item.included ? (
                            <span className="w-4 h-4 rounded-full bg-[#10B981] text-white flex items-center justify-center shrink-0 mt-0.5 shadow-sm">
                              <Check className="w-2.5 h-2.5 stroke-[3.5]" />
                            </span>
                          ) : (
                            <span className="w-4 h-4 rounded-full bg-[#EF4444] text-white flex items-center justify-center shrink-0 mt-0.5 shadow-sm">
                              <Minus className="w-2.5 h-2.5 stroke-[3.5]" />
                            </span>
                          )}
                          <span className={item.included ? 'text-zinc-800 dark:text-zinc-200 font-normal' : 'text-zinc-400 dark:text-zinc-500 font-normal line-through'}>
                            {item.text}
                          </span>
                        </div>
                      ))}
                    </div>

                    {/* Subheading: What you receive after session */}
                    <div className="pt-3 pb-1 border-t border-zinc-200 dark:border-zinc-800/80">
                      <p className="text-xs sm:text-sm font-bold text-zinc-900 dark:text-white tracking-wide">
                        {deliverablesHeader}
                      </p>
                    </div>

                    {/* Checklist 2: Deliverables */}
                    <div className="space-y-2.5">
                      {deliverablesItems?.map((item, i) => (
                        <div key={i} className="flex items-start gap-2.5 text-xs sm:text-[13px] leading-snug">
                          {item.included ? (
                            <span className="w-4 h-4 rounded-full bg-[#10B981] text-white flex items-center justify-center shrink-0 mt-0.5 shadow-sm">
                              <Check className="w-2.5 h-2.5 stroke-[3.5]" />
                            </span>
                          ) : (
                            <span className="w-4 h-4 rounded-full bg-[#EF4444] text-white flex items-center justify-center shrink-0 mt-0.5 shadow-sm">
                              <Minus className="w-2.5 h-2.5 stroke-[3.5]" />
                            </span>
                          )}
                          <span className={item.included ? 'text-zinc-800 dark:text-zinc-200 font-normal' : 'text-zinc-400 dark:text-zinc-500 font-normal line-through'}>
                            {item.text}
                          </span>
                        </div>
                      ))}
                    </div>
                  </div>

                </div>
              </div>
            </ScrollReveal>
          );
        })}
      </div>

    </div>
  );
};
