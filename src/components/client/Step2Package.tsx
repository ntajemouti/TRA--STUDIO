import React, { useState } from 'react';
import { StudioPackage } from '../../types';
import { ScrollReveal } from '../ui/ScrollReveal';
import { Check, Minus, Calendar, Zap } from 'lucide-react';
import { useThemeLanguage } from '../../context/ThemeLanguageContext';

interface Step2PackageProps {
  packages: StudioPackage[];
  onSelectService: (serviceName: string) => void;
}

const PACKAGE_TRANSLATIONS_AR: Record<string, {
  name: string;
  subtitle: string;
  badge?: string;
  deliverablesHeader: string;
  equipment: { text: string; included: boolean }[];
  deliverables: { text: string; included: boolean }[];
}> = {
  'srv-podcast-montage': {
    name: 'بودكاست + مونتاج كامل',
    subtitle: 'مثالي لحلقة مكتملة ومتقنة وجاهزة للنشر فوراً.',
    badge: '⚡ الخيار الأفضل',
    deliverablesHeader: 'ما تستلمه بعد نهاية الجلسة :',
    equipment: [
      { text: 'استوديو مجهز بالكامل حسب اختيارك.', included: true },
      { text: 'تقني استوديو متخصص للتسجيل الصوتي والبصري.', included: true },
      { text: '3 كاميرات احترافية بدقة 4K و 2 ميكروفونات Shure.', included: true },
      { text: 'طاولة ميكساج ومراقبة صوتية احترافية.', included: true },
      { text: 'مونتير فيديو مخصص لإنتاج وتوضيب حلقتك.', included: true },
    ],
    deliverables: [
      { text: 'الملفات الصوتية والمرئية الخام (Rushs).', included: true },
      { text: 'مونتاج كامل مع ضبط الألوان وماسترينغ الصوت.', included: true },
      { text: 'جولة كاملة من التعديلات والملاحظات.', included: true },
      { text: 'حذف الأجزاء والوقفات غير المرغوب فيها.', included: true },
      { text: 'حفظ احتياطي آمن للملفات الخام لمدة 7 أيام.', included: true },
    ],
  },
  'srv-podcast-brut': {
    name: 'بودكاست تصوير خام (Rushs)',
    subtitle: 'المشاهد الأصلية دون مونتاج لتتصرف بها بحرية.',
    deliverablesHeader: 'ما تستلمه بعد نهاية الجلسة :',
    equipment: [
      { text: 'استوديو مجهز بالكامل حسب اختيارك.', included: true },
      { text: 'تقني استوديو متخصص للتسجيل الصوتي والبصري.', included: true },
      { text: '3 كاميرات احترافية بدقة 4K و 2 ميكروفونات Shure.', included: true },
      { text: 'طاولة ميكساج ومراقبة صوتية احترافية.', included: true },
      { text: 'مونتير فيديو مخصص لإنتاج وتوضيب حلقتك.', included: false },
    ],
    deliverables: [
      { text: 'الملفات الصوتية والمرئية الخام (Rushs).', included: true },
      { text: 'مونتاج كامل مع ضبط الألوان وماسترينغ الصوت.', included: false },
      { text: 'جولة كاملة من التعديلات والملاحظات.', included: false },
      { text: 'حذف الأجزاء والوقفات غير المرغوب فيها.', included: false },
      { text: 'حفظ احتياطي آمن للملفات الخام لمدة 7 أيام.', included: true },
    ],
  },
  'srv-reels-montage': {
    name: 'ريلز وشورتس + مونتاج',
    subtitle: 'مثالي للنشر المباشر والمكثف على منصات التواصل.',
    deliverablesHeader: 'ما تستلمه بعد نهاية الجلسة :',
    equipment: [
      { text: 'استوديو مجهز بالكامل حسب اختيارك.', included: true },
      { text: 'تقني استوديو متخصص للتسجيل الصوتي والبصري.', included: true },
      { text: '3 كاميرات احترافية بدقة 4K و 2 ميكروفونات Shure.', included: true },
      { text: 'طاولة ميكساج ومراقبة صوتية احترافية.', included: true },
      { text: 'مونتير فيديو مخصص لإنتاج وتوضيب حلقتك.', included: true },
    ],
    deliverables: [
      { text: 'الملفات الصوتية والمرئية الخام (Rushs).', included: true },
      { text: 'حتى 10 ريلز احترافية مع كتابة الترجمة (Sous-titres).', included: true },
      { text: 'جولة كاملة من التعديلات والملاحظات.', included: true },
      { text: 'صورتان احترافيتان مجاناً (Photos Pro).', included: true },
      { text: 'حفظ احتياطي آمن للملفات الخام لمدة 7 أيام.', included: true },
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
          SECTION HEADER: Title & Elegant Descriptive Paragraph
         ========================================================================= */}
      <ScrollReveal animation="fade-down" duration={600}>
        <div className="text-center max-w-3xl mx-auto space-y-3">
          <h2 className="text-3xl sm:text-4xl md:text-5xl lg:text-6xl font-display font-extrabold tracking-tight text-zinc-900 dark:text-white uppercase drop-shadow-sm">
            {t('services', 'title')}
          </h2>
          <p className="text-xs sm:text-sm text-zinc-600 dark:text-zinc-400 font-normal leading-relaxed max-w-xl mx-auto">
            {t('services', 'subtitle')}
          </p>
        </div>
      </ScrollReveal>

      {/* =========================================================================
          PRICING CARDS: DYNAMIC HOVER RED GLOW
         ========================================================================= */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6 lg:gap-8 max-w-7xl mx-auto items-stretch text-start">
        {packages.map((pkg, idx) => {
          const isActive = activeCardId === pkg.id;
          const arData = PACKAGE_TRANSLATIONS_AR[pkg.id];
          
          const packageName = language === 'ar' && arData ? arData.name : pkg.name;
          const packageSubtitle = language === 'ar' && arData ? arData.subtitle : pkg.subtitle;
          const badgeText = language === 'ar' && arData?.badge ? arData.badge : (pkg.badge || '⚡ Meilleur Option');
          const deliverablesHeader = language === 'ar' && arData ? arData.deliverablesHeader : 'Ce que vous recevez après la session :';
          const equipmentItems = language === 'ar' && arData ? arData.equipment : pkg.equipmentItems;
          const deliverablesItems = language === 'ar' && arData ? arData.deliverables : pkg.deliverablesItems;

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
                {pkg.badge && (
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
                    <div className="space-y-1">
                      <h3 className={`text-2xl font-black tracking-tight transition-colors duration-300 ${
                        isActive ? 'text-zinc-900 dark:text-white' : 'text-zinc-800 dark:text-zinc-200'
                      }`}>
                        {packageName}
                      </h3>
                      <p className="text-xs text-zinc-500 dark:text-zinc-400 font-medium leading-relaxed">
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

                    {/* Réservez Action Button */}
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
                        <div key={i} className="flex items-start gap-2.5 text-xs leading-snug">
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

                    {/* Subheading: Ce que vous recevez après la session : */}
                    <div className="pt-3 pb-1 border-t border-zinc-200 dark:border-zinc-800/80">
                      <p className="text-xs font-bold text-zinc-900 dark:text-white tracking-wide">
                        {deliverablesHeader}
                      </p>
                    </div>

                    {/* Checklist 2: Deliverables */}
                    <div className="space-y-2.5">
                      {deliverablesItems?.map((item, i) => (
                        <div key={i} className="flex items-start gap-2.5 text-xs leading-snug">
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
