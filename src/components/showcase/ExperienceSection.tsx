import React, { useState, useEffect, useRef } from 'react';
import { ArrowUpRight } from 'lucide-react';
import { ScrollReveal } from '../ui/ScrollReveal';
import { useThemeLanguage } from '../../context/ThemeLanguageContext';

interface ChapterItem {
  id: string;
  title: string;
  description: string;
  specs: string[];
  image: string;
  imageAlt: string;
  imagePosition: string;
}

export const ExperienceSection: React.FC = () => {
  const { t, language } = useThemeLanguage();
  const [activeChapter, setActiveChapter] = useState<number>(0);
  const chapterRefs = useRef<(HTMLDivElement | null)[]>([]);
  const isScrollingManual = useRef<boolean>(false);

  // Mobile / Tablet touch swipe gesture tracking
  const touchStartX = useRef<number>(0);
  const touchEndX = useRef<number>(0);

  const chapters: ChapterItem[] = [
    {
      id: 'podcast',
      title: t('experience', 'chapter1_title'),
      description: t('experience', 'chapter1_desc'),
      specs: [
        t('experience', 'chapter1_spec1'),
        t('experience', 'chapter1_spec2'),
        t('experience', 'chapter1_spec3'),
      ],
      image: './images/why-choose/chapter-1-podcast.jpg',
      imageAlt: 'Plateau podcast professionnel TRA Studio',
      imagePosition: 'object-center',
    },
    {
      id: 'filming',
      title: t('experience', 'chapter2_title'),
      description: t('experience', 'chapter2_desc'),
      specs: [
        t('experience', 'chapter2_spec1'),
        t('experience', 'chapter2_spec2'),
        t('experience', 'chapter2_spec3'),
      ],
      image: './images/why-choose/chapter-2-filming.jpg',
      imageAlt: 'Session de tournage audiovisuel TRA Studio',
      imagePosition: 'object-[center_20%]',
    },
    {
      id: 'postprod',
      title: t('experience', 'chapter3_title'),
      description: t('experience', 'chapter3_desc'),
      specs: [
        t('experience', 'chapter3_spec1'),
        t('experience', 'chapter3_spec2'),
        t('experience', 'chapter3_spec3'),
      ],
      image: './images/why-choose/chapter-3-postprod.jpg',
      imageAlt: 'Régie et post-production TRA Studio',
      imagePosition: 'object-[center_42%]',
    },
  ];

  const handleTouchStart = (e: React.TouchEvent) => {
    touchStartX.current = e.touches[0].clientX;
    touchEndX.current = e.touches[0].clientX;
  };

  const handleTouchMove = (e: React.TouchEvent) => {
    touchEndX.current = e.touches[0].clientX;
  };

  const handleTouchEnd = () => {
    const diff = touchStartX.current - touchEndX.current;
    const threshold = 45;

    if (diff > threshold) {
      setActiveChapter((prev) => (prev + 1) % chapters.length);
    } else if (diff < -threshold) {
      setActiveChapter((prev) => (prev - 1 + chapters.length) % chapters.length);
    }
  };

  const handleSelectChapter = (index: number) => {
    isScrollingManual.current = true;
    setActiveChapter(index);

    const targetEl = chapterRefs.current[index];
    if (targetEl) {
      targetEl.scrollIntoView({ behavior: 'smooth', block: 'center' });
    }

    setTimeout(() => {
      isScrollingManual.current = false;
    }, 700);
  };

  return (
    <section
      id="experience"
      className="py-20 sm:py-28 lg:py-32 bg-white dark:bg-studio-bg text-zinc-900 dark:text-white relative overflow-x-clip border-t border-zinc-200 dark:border-zinc-900/80 transition-colors duration-250"
    >
      {/* Subtle ambient lighting glow */}
      <div className="absolute top-1/3 left-1/4 -translate-x-1/2 -translate-y-1/2 w-[700px] h-[500px] bg-studio-red/8 rounded-full blur-[170px] pointer-events-none" />
      <div className="absolute bottom-10 right-1/4 w-[500px] h-[400px] bg-zinc-400/10 dark:bg-zinc-800/10 rounded-full blur-[150px] pointer-events-none" />

      <div className="w-full max-w-[1920px] mx-auto px-4 sm:px-6 md:px-10 lg:px-12 xl:px-16 2xl:px-20 relative z-10 space-y-12 sm:space-y-16 lg:space-y-20">
        
        {/* =========================================================================
            SECTION HEADER: Clean & Editorial
           ========================================================================= */}
        <ScrollReveal animation="fade-down" duration={700}>
          <div className="max-w-3xl space-y-4 sm:space-y-5 text-start">
            <h2 className="text-3xl sm:text-5xl lg:text-6xl font-display font-extrabold uppercase tracking-normal text-zinc-900 dark:text-white leading-tight">
              {t('experience', 'title')}
            </h2>

            <p className="text-sm sm:text-base lg:text-lg text-zinc-600 dark:text-zinc-400 font-normal leading-relaxed max-w-2xl pt-1">
              {t('experience', 'subtitle')}
            </p>
          </div>
        </ScrollReveal>

        {/* =========================================================================
            DESKTOP COMPOSITION (lg+):
           ========================================================================= */}
        <div className="hidden lg:grid lg:grid-cols-12 lg:gap-12 xl:gap-16 items-start relative">
          
          {/* Left Column: Sticky Cinematic Image Viewport */}
          <div className="lg:col-span-7 sticky top-28">
            <div className="relative aspect-[16/11] xl:aspect-[4/3] w-full rounded-3xl overflow-hidden bg-zinc-100 dark:bg-zinc-950 border border-zinc-200 dark:border-zinc-800/90 shadow-2xl group">
              {chapters.map((ch, idx) => {
                const isActive = activeChapter === idx;
                return (
                  <div
                    key={ch.id}
                    className={`absolute inset-0 w-full h-full transition-all duration-700 ease-[cubic-bezier(0.16,1,0.3,1)] ${
                      isActive
                        ? 'opacity-100 scale-100 pointer-events-auto z-10'
                        : 'opacity-0 scale-[1.05] pointer-events-none z-0'
                    }`}
                    style={{
                      clipPath: isActive
                        ? 'polygon(0% 0%, 100% 0%, 100% 100%, 0% 100%)'
                        : 'polygon(0% 100%, 100% 100%, 100% 100%, 0% 100%)',
                      transition:
                        'clip-path 750ms cubic-bezier(0.16, 1, 0.3, 1), transform 900ms cubic-bezier(0.16, 1, 0.3, 1), opacity 600ms ease-out',
                    }}
                  >
                    <img
                      src={ch.image}
                      alt={ch.imageAlt}
                      className={`w-full h-full object-cover ${ch.imagePosition}`}
                      loading={idx === 0 ? 'eager' : 'lazy'}
                    />

                    <div className="absolute inset-0 bg-gradient-to-t from-black/50 via-transparent to-black/10 pointer-events-none" />
                  </div>
                );
              })}
            </div>

            {/* Ambient reflection beneath the frame */}
            <div className="h-6 w-3/4 mx-auto bg-gradient-to-r from-transparent via-studio-red/20 to-transparent blur-xl pointer-events-none -mt-3" />
          </div>

          {/* Right Column: Text Area */}
          <div className="lg:col-span-5 space-y-4 pt-2 text-start">
            
            {/* Minimalist Progress Bar */}
            <div className="sticky top-28 z-30 pb-5 mb-2 border-b border-zinc-200 dark:border-zinc-800/80 bg-white/95 dark:bg-studio-bg/95 backdrop-blur-md flex items-center gap-3">
              {chapters.map((ch, idx) => (
                <button
                  key={ch.id}
                  type="button"
                  onClick={() => handleSelectChapter(idx)}
                  className="flex-1 py-2 cursor-pointer transition-all group"
                  aria-label={`Volet ${idx + 1}`}
                >
                  <div className="h-[3px] w-full bg-zinc-200 dark:bg-zinc-800 rounded-full overflow-hidden transition-colors group-hover:bg-zinc-300 dark:group-hover:bg-zinc-700">
                    <div
                      className="h-full bg-studio-red transition-all duration-500 ease-out"
                      style={{
                        width: activeChapter === idx ? '100%' : activeChapter > idx ? '100%' : '0%',
                      }}
                    />
                  </div>
                </button>
              ))}
            </div>

            {/* 3 Vertically Arranged Chapters */}
            <div className="divide-y divide-zinc-200 dark:divide-zinc-900/60">
              {chapters.map((ch, idx) => {
                const isActive = activeChapter === idx;
                return (
                  <div
                    key={ch.id}
                    data-chapter-index={idx}
                    ref={(el) => {
                      chapterRefs.current[idx] = el;
                    }}
                    onClick={() => handleSelectChapter(idx)}
                    className={`py-10 xl:py-14 transition-all duration-500 cursor-pointer select-none ${
                      isActive
                        ? 'opacity-100 translate-x-0'
                        : 'opacity-50 hover:opacity-80 translate-x-1'
                    }`}
                  >
                    {/* Big Title */}
                    <h3
                      className={`text-2xl xl:text-3xl font-display font-extrabold uppercase tracking-normal leading-snug mb-4 transition-colors duration-300 ${
                        isActive
                          ? 'text-zinc-900 dark:text-white'
                          : 'text-zinc-500 dark:text-zinc-400 group-hover:text-zinc-700 dark:group-hover:text-zinc-200'
                      }`}
                    >
                      {ch.title}
                    </h3>

                    {/* Description */}
                    <p className="text-zinc-600 dark:text-zinc-300 font-normal text-sm xl:text-base leading-relaxed mb-6">
                      {ch.description}
                    </p>

                    {/* Bullet Points */}
                    <div className="space-y-2 pt-1 border-t border-zinc-200 dark:border-zinc-900/80">
                      {ch.specs.map((spec, sIdx) => (
                        <div key={sIdx} className="flex items-center gap-2.5 text-xs text-zinc-700 dark:text-zinc-300">
                          <span className="w-1.5 h-1.5 rounded-full bg-studio-red flex-shrink-0" />
                          <span className="font-normal tracking-wide">{spec}</span>
                        </div>
                      ))}
                    </div>
                  </div>
                );
              })}
            </div>
          </div>
        </div>

        {/* =========================================================================
            MOBILE & TABLET VERSION (< lg):
           ========================================================================= */}
        <div className="lg:hidden space-y-6 pt-2">
          
          {/* 1. Single Cinematic Photo Viewport */}
          <div
            className="relative aspect-[16/10] sm:aspect-[16/9] w-full rounded-2xl sm:rounded-3xl overflow-hidden bg-zinc-100 dark:bg-zinc-950 border border-zinc-200 dark:border-zinc-800/90 shadow-2xl select-none cursor-grab active:cursor-grabbing"
            onTouchStart={handleTouchStart}
            onTouchMove={handleTouchMove}
            onTouchEnd={handleTouchEnd}
          >
            {chapters.map((ch, idx) => {
              const isActive = activeChapter === idx;
              return (
                <div
                  key={ch.id}
                  className={`absolute inset-0 w-full h-full transition-all duration-700 ease-[cubic-bezier(0.16,1,0.3,1)] ${
                    isActive
                      ? 'opacity-100 scale-100 pointer-events-auto z-10'
                      : 'opacity-0 scale-[1.05] pointer-events-none z-0'
                  }`}
                  style={{
                    clipPath: isActive
                      ? 'polygon(0% 0%, 100% 0%, 100% 100%, 0% 100%)'
                      : 'polygon(0% 100%, 100% 100%, 100% 100%, 0% 100%)',
                    transition:
                      'clip-path 750ms cubic-bezier(0.16, 1, 0.3, 1), transform 900ms cubic-bezier(0.16, 1, 0.3, 1), opacity 600ms ease-out',
                  }}
                >
                  <img
                    src={ch.image}
                    alt={ch.imageAlt}
                    className={`w-full h-full object-cover ${ch.imagePosition}`}
                    loading={idx === 0 ? 'eager' : 'lazy'}
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-black/50 via-transparent to-black/10 pointer-events-none" />
                </div>
              );
            })}
          </div>

          {/* 2. Progress Dash Lines */}
          <div className="flex items-center gap-2 pt-1 pb-2">
            {chapters.map((ch, idx) => (
              <button
                key={ch.id}
                type="button"
                onClick={() => setActiveChapter(idx)}
                className="flex-1 py-1 cursor-pointer"
                aria-label={`Volet ${idx + 1}`}
              >
                <div className="h-[3px] w-full bg-zinc-200 dark:bg-zinc-800 rounded-full overflow-hidden">
                  <div
                    className="h-full bg-studio-red transition-all duration-500 ease-out"
                    style={{
                      width: activeChapter === idx ? '100%' : activeChapter > idx ? '100%' : '0%',
                    }}
                  />
                </div>
              </button>
            ))}
          </div>

          {/* 3. The 3 Big Titles */}
          <div className="space-y-3 text-start">
            {chapters.map((ch, idx) => {
              const isActive = activeChapter === idx;
              return (
                <div
                  key={ch.id}
                  onClick={() => setActiveChapter(idx)}
                  className={`p-4 sm:p-5 rounded-2xl transition-all duration-300 cursor-pointer border ${
                    isActive
                      ? 'bg-zinc-50 dark:bg-zinc-900/80 border-zinc-300 dark:border-zinc-700/80 shadow-md'
                      : 'bg-white dark:bg-zinc-900/25 border-zinc-200 dark:border-zinc-900/60 hover:border-zinc-300 dark:hover:border-zinc-800 opacity-70 hover:opacity-100'
                  }`}
                >
                  {/* Big Title */}
                  <h3
                    className={`text-xl sm:text-2xl font-display font-extrabold uppercase tracking-normal leading-snug transition-colors duration-300 ${
                      isActive ? 'text-zinc-900 dark:text-white' : 'text-zinc-600 dark:text-zinc-400'
                    }`}
                  >
                    {ch.title}
                  </h3>

                  {/* Expanded description & specs */}
                  {isActive && (
                    <div className="space-y-3 pt-3 mt-2 border-t border-zinc-200 dark:border-zinc-800/80 animate-in fade-in duration-300">
                      <p className="text-zinc-700 dark:text-zinc-300 font-normal text-xs sm:text-sm leading-relaxed">
                        {ch.description}
                      </p>
                      <div className="space-y-1.5 pt-1">
                        {ch.specs.map((spec, sIdx) => (
                          <div key={sIdx} className="flex items-center gap-2 text-xs text-zinc-700 dark:text-zinc-300">
                            <span className="w-1.5 h-1.5 rounded-full bg-studio-red flex-shrink-0" />
                            <span>{spec}</span>
                          </div>
                        ))}
                      </div>
                    </div>
                  )}
                </div>
              );
            })}
          </div>
        </div>

        {/* =========================================================================
            EDITORIAL FOOTER NOTE
           ========================================================================= */}
        <ScrollReveal animation="fade-up" delay={150}>
          <div className="pt-8 sm:pt-12 border-t border-zinc-200 dark:border-zinc-900/90 flex flex-col sm:flex-row items-center justify-between gap-4 text-center sm:text-start">
            <p className="text-xs sm:text-sm text-zinc-600 dark:text-zinc-400 font-normal">
              {language === 'en'
                ? 'Want to visit our studio in Témara before your first shoot?'
                : 'Envie de visiter le studio à Témara avant votre premier tournage ?'}
            </p>
            <button
              type="button"
              onClick={() => {
                const contactEl = document.getElementById('contact') || document.getElementById('location');
                contactEl?.scrollIntoView({ behavior: 'smooth' });
              }}
              className="inline-flex items-center gap-2 px-5 py-2.5 rounded-full bg-zinc-100 hover:bg-zinc-200 text-zinc-900 border border-zinc-300 dark:bg-zinc-900/90 dark:hover:bg-zinc-800 dark:border-zinc-700/80 dark:text-white text-xs font-semibold tracking-wide transition-all duration-200 cursor-pointer shadow-sm"
            >
              <span>
                {language === 'en'
                  ? 'View location and schedule a studio visit'
                  : "Voir l'adresse et planifier une visite"}
              </span>
              <ArrowUpRight className="w-3.5 h-3.5 text-studio-red" />
            </button>
          </div>
        </ScrollReveal>

      </div>
    </section>
  );
};
