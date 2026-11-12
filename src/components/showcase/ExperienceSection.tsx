import React from 'react';
import { Mic, Video, Zap, CheckCircle2 } from 'lucide-react';
import { ScrollReveal } from '../ui/ScrollReveal';
import { useThemeLanguage } from '../../context/ThemeLanguageContext';

export const ExperienceSection: React.FC = () => {
  const { t } = useThemeLanguage();

  const pillars = [
    {
      num: '01',
      icon: Mic,
      title: t('experience', 'chapter1_title'),
      description: t('experience', 'chapter1_desc'),
      specs: [
        t('experience', 'chapter1_spec1'),
        t('experience', 'chapter1_spec2'),
        t('experience', 'chapter1_spec3'),
      ],
    },
    {
      num: '02',
      icon: Video,
      title: t('experience', 'chapter2_title'),
      description: t('experience', 'chapter2_desc'),
      specs: [
        t('experience', 'chapter2_spec1'),
        t('experience', 'chapter2_spec2'),
        t('experience', 'chapter2_spec3'),
      ],
    },
    {
      num: '03',
      icon: Zap,
      title: t('experience', 'chapter3_title'),
      description: t('experience', 'chapter3_desc'),
      specs: [
        t('experience', 'chapter3_spec1'),
        t('experience', 'chapter3_spec2'),
        t('experience', 'chapter3_spec3'),
      ],
    },
  ];

  return (
    <section
      id="experience"
      className="py-16 sm:py-24 bg-transparent text-zinc-900 dark:text-white relative overflow-hidden transition-colors duration-250"
    >
      <div className="w-full max-w-[1920px] mx-auto px-4 sm:px-6 md:px-10 lg:px-12 xl:px-16 2xl:px-20 relative z-10 space-y-12 sm:space-y-14">
        
        {/* SECTION HEADER */}
        <ScrollReveal animation="fade-down" duration={600}>
          <div className="max-w-3xl mx-auto text-center space-y-4">
            <h2 className="text-3xl sm:text-4xl lg:text-5xl font-display font-extrabold uppercase tracking-tight text-zinc-900 dark:text-white leading-tight">
              {t('experience', 'title')}
            </h2>

            <p className="text-sm sm:text-base lg:text-lg text-zinc-600 dark:text-zinc-400 font-normal leading-relaxed max-w-2xl mx-auto">
              {t('experience', 'subtitle')}
            </p>
          </div>
        </ScrollReveal>

        {/* 3 CLEAN ORGANIZED PILLARS (No heavy images — fast, simple & crisp) */}
        <div className="grid grid-cols-1 lg:grid-cols-3 gap-6 lg:gap-8 max-w-7xl mx-auto items-stretch text-start">
          {pillars.map((pillar, idx) => {
            const Icon = pillar.icon;
            return (
              <ScrollReveal
                key={pillar.num}
                animation="fade-up"
                delay={idx * 100}
                duration={600}
                className="flex h-full"
              >
                <div className="w-full p-7 sm:p-8 rounded-3xl bg-white/95 dark:bg-[#0c0d10]/95 border border-zinc-200 dark:border-zinc-800/90 shadow-sm hover:border-studio-red/50 transition-all duration-300 flex flex-col justify-between space-y-6">
                  
                  {/* Top: Number & Icon */}
                  <div className="space-y-4">
                    <div className="flex items-center justify-between">
                      <div className="w-11 h-11 rounded-2xl bg-studio-red/10 border border-studio-red/20 text-studio-red flex items-center justify-center">
                        <Icon className="w-5 h-5" />
                      </div>
                      <span className="text-xs font-mono font-bold text-zinc-400 dark:text-zinc-600 tracking-widest">
                        {pillar.num}
                      </span>
                    </div>

                    <h3 className="text-lg sm:text-xl font-display font-extrabold text-zinc-900 dark:text-white leading-snug">
                      {pillar.title}
                    </h3>

                    <p className="text-xs sm:text-sm text-zinc-600 dark:text-zinc-400 leading-relaxed font-normal">
                      {pillar.description}
                    </p>
                  </div>

                  {/* Bottom: Clean Specs List */}
                  <div className="pt-4 border-t border-zinc-100 dark:border-zinc-800/80 space-y-2">
                    {pillar.specs.map((spec, sIdx) => (
                      <div key={sIdx} className="flex items-center gap-2 text-xs text-zinc-700 dark:text-zinc-300 font-medium">
                        <CheckCircle2 className="w-3.5 h-3.5 text-studio-red shrink-0" />
                        <span>{spec}</span>
                      </div>
                    ))}
                  </div>

                </div>
              </ScrollReveal>
            );
          })}
        </div>

      </div>
    </section>
  );
};
