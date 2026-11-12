import React, { useRef, useState } from 'react';
import { ArrowRight, Sparkles } from 'lucide-react';
import { ScrollReveal } from '../ui/ScrollReveal';
import { useThemeLanguage } from '../../context/ThemeLanguageContext';

interface StudioSpacesSectionProps {
  onExploreSpaces?: () => void;
  onExploreServices?: () => void;
}

interface StudioSetCard {
  id: string;
  image: string;
  alt: string;
  tagFr: string;
  tagEn: string;
  titleFr: string;
  titleEn: string;
  descFr: string;
  descEn: string;
}

const STUDIO_SETS: StudioSetCard[] = [
  {
    id: 'set-1',
    image: './images/studio-spaces/tra-podcast-camera-monitor.jpg',
    alt: 'Plateau podcast TRA Studio vue écran régie et caméras 4K',
    tagFr: 'Set 01 • Multicam 4K',
    tagEn: 'Set 01 • 4K Multicam',
    titleFr: 'Plateau Régie & Caméras 4K',
    titleEn: 'Live Control & 4K Setup',
    descFr: 'Monitoring régie en temps réel, retour vidéo direct et captation multi-angles ultra-dynamique.',
    descEn: 'Real-time studio monitoring, direct video feedback, and ultra-dynamic multi-angle 4K recording.',
  },
  {
    id: 'set-2',
    image: './images/studio-spaces/tra-podcast-interview-session.jpg',
    alt: 'Session d’interview live en studio chez TRA Studio',
    tagFr: 'Set 02 • Talk-Show & Débat',
    tagEn: 'Set 02 • Talk-Show & Interview',
    titleFr: "Table d'Échange & Voix Off",
    titleEn: 'Roundtable & Discussion Set',
    descFr: 'Micros broadcast Shure SM7B, acoustique feutrée sans réverbération et assises grand confort.',
    descEn: 'Shure SM7B broadcast microphones, acoustically treated studio, and premium comfort seating.',
  },
  {
    id: 'set-3',
    image: './images/studio-spaces/tra-podcast-vintage-set.jpg',
    alt: 'Décor chaleureux et plateau vintage prêt à tourner chez TRA Studio',
    tagFr: 'Set 03 • Ambiance Vintage',
    tagEn: 'Set 03 • Vintage Aesthetic',
    titleFr: 'Salon Chaleureux & Intimiste',
    titleEn: 'Warm & Intimate Salon',
    descFr: 'Tapis marocains, éclairage tamisé chaleureux et mobilier rétro pour récits et confidences.',
    descEn: 'Authentic handcrafted rugs, warm mood lighting, and curated retro furniture for intimate stories.',
  },
];

// Interactive 3D Tilt Card with cursor tracking and dynamic glossy specular sheen
interface TiltCardProps {
  children: React.ReactNode;
  className?: string;
}

const TiltCard: React.FC<TiltCardProps> = ({ children, className = '' }) => {
  const cardRef = useRef<HTMLDivElement | null>(null);
  const [transform, setTransform] = useState<string>(
    'perspective(1100px) rotateX(0deg) rotateY(0deg) scale3d(1, 1, 1)'
  );
  const [glare, setGlare] = useState<{ x: number; y: number; opacity: number }>({
    x: 50,
    y: 50,
    opacity: 0,
  });
  const [isHovered, setIsHovered] = useState<boolean>(false);

  const handleMouseMove = (e: React.MouseEvent<HTMLDivElement>) => {
    if (!cardRef.current) return;
    const rect = cardRef.current.getBoundingClientRect();
    const x = e.clientX - rect.left;
    const y = e.clientY - rect.top;

    // Normalized coordinates (-1 to 1)
    const xNorm = (x / rect.width) * 2 - 1;
    const yNorm = (y / rect.height) * 2 - 1;

    // 3D tilt angles (-7.5deg to +7.5deg for a fluid, natural tilt)
    const maxTilt = 7.5;
    const rotateX = -yNorm * maxTilt;
    const rotateY = xNorm * maxTilt;

    setTransform(
      `perspective(1100px) rotateX(${rotateX.toFixed(2)}deg) rotateY(${rotateY.toFixed(2)}deg) scale3d(1.025, 1.025, 1.025)`
    );
    setGlare({
      x: (x / rect.width) * 100,
      y: (y / rect.height) * 100,
      opacity: 0.16,
    });
  };

  const handleMouseEnter = () => {
    setIsHovered(true);
  };

  const handleMouseLeave = () => {
    setIsHovered(false);
    setTransform('perspective(1100px) rotateX(0deg) rotateY(0deg) scale3d(1, 1, 1)');
    setGlare((prev) => ({ ...prev, opacity: 0 }));
  };

  return (
    <div
      ref={cardRef}
      onMouseMove={handleMouseMove}
      onMouseEnter={handleMouseEnter}
      onMouseLeave={handleMouseLeave}
      style={{
        transform,
        transition: isHovered ? 'transform 0.12s ease-out' : 'transform 0.55s cubic-bezier(0.25, 1, 0.5, 1)',
        transformStyle: 'preserve-3d',
      }}
      className={`relative will-change-transform ${className}`}
    >
      {children}
      {/* Specular glare overlay that follows the mouse */}
      <div
        className="pointer-events-none absolute inset-0 rounded-[inherit] transition-opacity duration-300 z-30"
        style={{
          opacity: glare.opacity,
          background: `radial-gradient(circle at ${glare.x}% ${glare.y}%, rgba(255, 255, 255, 0.35) 0%, transparent 65%)`,
        }}
      />
    </div>
  );
};

export const StudioSpacesSection: React.FC<StudioSpacesSectionProps> = ({
  onExploreServices,
}) => {
  const { t, language, isDark } = useThemeLanguage();

  const handleScrollToCatalogue = () => {
    if (onExploreServices) {
      onExploreServices();
    } else {
      const el = document.getElementById('services') || document.getElementById('catalogue');
      el?.scrollIntoView({ behavior: 'smooth' });
    }
  };

  return (
    <section
      id="univers"
      className="relative w-full py-16 sm:py-20 lg:py-24 bg-white dark:bg-[#0A0A0A] text-zinc-900 dark:text-zinc-100 overflow-hidden scroll-mt-20 border-b border-zinc-200 dark:border-zinc-900 select-none transition-colors duration-250"
    >
      {/* Subtle deep red ambient glow */}
      <div
        className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[800px] h-[400px] bg-studio-red/8 rounded-full blur-[170px] pointer-events-none"
        aria-hidden="true"
      />

      {/* FULL-WIDTH SCREEN CONTAINER */}
      <div className="w-full px-4 sm:px-6 md:px-10 lg:px-12 xl:px-16 2xl:px-20 max-w-[1920px] mx-auto relative z-10 space-y-10 sm:space-y-12 lg:space-y-14">
        
        {/* =========================================================================
            HEADER: Centered, Harmonious & Editorial Structure
           ========================================================================= */}
        <ScrollReveal animation="fade-down" duration={650}>
          <div className="text-center max-w-3xl mx-auto px-4 space-y-3.5 sm:space-y-4">
            
            {/* Eyebrow Pill */}
            <div
              className={`inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full text-[11px] font-mono tracking-widest uppercase shadow-sm ${
                isDark
                  ? 'bg-zinc-900/90 border border-zinc-800 text-zinc-300'
                  : 'bg-white border border-zinc-300 text-zinc-700'
              }`}
            >
              <span className="w-1.5 h-1.5 rounded-full bg-studio-red animate-pulse" />
              <span>{t('spaces', 'eyebrow')}</span>
            </div>

            {/* Main Headline */}
            <h2 className="text-3xl sm:text-4xl md:text-5xl lg:text-5xl font-display font-extrabold uppercase tracking-normal text-zinc-900 dark:text-white leading-tight">
              <span>{t('spaces', 'title_part1')}{' '}</span>
              <span className="text-studio-red drop-shadow-[0_2px_15px_rgba(139,0,0,0.35)]">
                {t('spaces', 'title_part2')}
              </span>
            </h2>

            {/* Subtitle / Narrative Paragraph */}
            <p className="text-sm sm:text-base md:text-lg text-zinc-600 dark:text-zinc-300 font-normal leading-relaxed pt-1 max-w-2xl mx-auto">
              {t('spaces', 'description')}
            </p>

            {/* Call to action button */}
            <div className="pt-2">
              <button
                type="button"
                onClick={handleScrollToCatalogue}
                className="inline-flex items-center gap-2 px-6 sm:px-7 py-3 rounded-full bg-studio-red hover:bg-studio-redHover text-white font-bold text-xs uppercase tracking-wider transition-all duration-300 shadow-xl shadow-studio-red/30 hover:shadow-studio-red/50 hover:scale-[1.03] active:scale-95 group cursor-pointer border border-studio-redHover/40"
              >
                <span>{t('spaces', 'cta')}</span>
                <ArrowRight className="w-3.5 h-3.5 transition-transform duration-300 group-hover:translate-x-1" />
              </button>
            </div>

          </div>
        </ScrollReveal>

        {/* =========================================================================
            3-CARD SHOWCASE WITH INTERACTIVE 3D TILT EFFECT
            - Balanced, harmonious dimensions (not giant/oversized)
            - 3D perspective tilt on cursor movement ("kthrek la photo ola ktban kt'waj")
            - Specular sheen / glare reflecting mouse position
           ========================================================================= */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6 lg:gap-8 items-stretch">
          {STUDIO_SETS.map((set, idx) => {
            const tag = language === 'en' ? set.tagEn : set.tagFr;
            const title = language === 'en' ? set.titleEn : set.titleFr;
            const desc = language === 'en' ? set.descEn : set.descFr;

            return (
              <ScrollReveal
                key={set.id}
                animation="fade-up"
                delay={idx * 120}
                duration={700}
                className="h-full"
              >
                <TiltCard className="h-full">
                  <div
                    className={`h-full rounded-2xl sm:rounded-3xl overflow-hidden border transition-all duration-300 flex flex-col group cursor-pointer ${
                      isDark
                        ? 'bg-[#121215] border-zinc-800/80 hover:border-studio-red/60 shadow-xl hover:shadow-2xl hover:shadow-studio-red/15'
                        : 'bg-white border-zinc-200/90 hover:border-studio-red/50 shadow-md hover:shadow-xl hover:shadow-zinc-900/10'
                    }`}
                  >
                    {/* Photo Container: Controlled aspect ratio (perfectly proportioned) */}
                    <div className="relative aspect-[16/10.5] w-full overflow-hidden bg-zinc-950">
                      <img
                        src={set.image}
                        alt={set.alt}
                        loading="lazy"
                        className="w-full h-full object-cover object-center filter brightness-[0.98] contrast-[1.03] transition-transform duration-700 ease-out group-hover:scale-105"
                      />
                      
                      {/* Subtle Vignette Gradient */}
                      <div className="absolute inset-0 bg-gradient-to-t from-black/60 via-transparent to-black/20 pointer-events-none" />

                      {/* Top Floating Set Badge */}
                      <div className="absolute top-3.5 left-3.5 z-20">
                        <span className="px-3 py-1 rounded-full bg-black/65 backdrop-blur-md border border-white/15 text-white text-[11px] font-mono tracking-wider uppercase flex items-center gap-1.5 shadow-md">
                          <span className="w-1.5 h-1.5 rounded-full bg-studio-red" />
                          <span>{tag}</span>
                        </span>
                      </div>
                    </div>

                    {/* Card Content underneath photo */}
                    <div className="p-5 sm:p-6 flex-1 flex flex-col justify-between space-y-3 text-start">
                      <div className="space-y-1.5">
                        <h3 className="text-base sm:text-lg font-display font-extrabold uppercase tracking-tight text-zinc-900 dark:text-white transition-colors group-hover:text-studio-red">
                          {title}
                        </h3>
                        <p className="text-xs sm:text-sm text-zinc-600 dark:text-zinc-400 font-normal leading-relaxed line-clamp-3">
                          {desc}
                        </p>
                      </div>

                      {/* Minimalist studio feature hint */}
                      <div className="pt-2 border-t border-zinc-100 dark:border-zinc-800/60 flex items-center justify-between text-[11px] font-mono text-zinc-500 dark:text-zinc-400">
                        <span className="flex items-center gap-1 text-studio-red font-semibold">
                          <Sparkles className="w-3 h-3" />
                          <span>TRA Studio Setup</span>
                        </span>
                        <span className="group-hover:translate-x-1 transition-transform duration-200 text-studio-red">
                          →
                        </span>
                      </div>
                    </div>

                  </div>
                </TiltCard>
              </ScrollReveal>
            );
          })}
        </div>

      </div>
    </section>
  );
};
