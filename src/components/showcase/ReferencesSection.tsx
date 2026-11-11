import React, { useState } from 'react';
import { Award, ShieldCheck, Sparkles, Building2 } from 'lucide-react';
import { ScrollReveal } from '../ui/ScrollReveal';

export interface ReferenceLogo {
  id: string;
  name: string;
  category: string;
  logoUrl: string;
}

// 13 authentic client references from TRA Studio
export const CLIENT_REFERENCES: ReferenceLogo[] = [
  { id: 'colorado', name: 'Colorado', category: 'Peintures & Décoration', logoUrl: './images/references/colorado.png' },
  { id: 'cmr', name: 'CMR', category: 'Caisse Marocaine des Retraites', logoUrl: './images/references/cmr.png' },
  { id: 'narsa', name: 'NARSA', category: 'Sécurité Routière', logoUrl: './images/references/narsa.png' },
  { id: 'cndp', name: 'CNDP', category: 'Protection des Données', logoUrl: './images/references/cndp.png' },
  { id: 'onssa', name: 'ONSSA', category: 'Sécurité Sanitaire', logoUrl: './images/references/onssa.png' },
  { id: 'suez', name: 'Suez', category: 'Services & Environnement', logoUrl: './images/references/suez.png' },
  { id: 'benda', name: 'Benda', category: 'Marque & Design', logoUrl: './images/references/benda.png' },
  { id: 'solamta', name: 'Solamta', category: 'Industrie & Énergie', logoUrl: './images/references/solamta.png' },
  { id: 'sprite', name: 'Sprite', category: 'Agroalimentaire & Boissons', logoUrl: './images/references/sprite.png' },
  { id: 'glovo', name: 'Glovo', category: 'Technologie & Livraison', logoUrl: './images/references/glovo.png' },
  { id: 'moissons', name: 'Moissons', category: 'Boulangerie & Pâtisserie', logoUrl: './images/references/moissons.png' },
  { id: 'be-live', name: 'Be Live Hotels', category: 'Hôtellerie & Luxe', logoUrl: './images/references/be-live.png' },
  { id: 'anda', name: 'ANDA', category: 'Aquaculture Nationale', logoUrl: './images/references/anda.png' },
];

// Duplicated for 0% -> -50% seamless endless ticker
const MARQUEE_ITEMS = [...CLIENT_REFERENCES, ...CLIENT_REFERENCES];

export const ReferencesSection: React.FC = () => {
  const [isPaused, setIsPaused] = useState(false);
  const [activeBrand, setActiveBrand] = useState<ReferenceLogo | null>(null);

  return (
    <section id="references" className="py-14 sm:py-20 bg-[#080808] text-white scroll-mt-20 relative overflow-hidden border-y border-zinc-900/80">
      {/* Ambient Red Glow in Background */}
      <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[600px] h-[250px] bg-studio-red/5 rounded-full blur-[140px] pointer-events-none" />

      <div className="w-full space-y-8 sm:space-y-10 relative z-10">
        
        {/* =========================================================================
            HEADER: Editorial Title & Subtitle
           ========================================================================= */}
        <ScrollReveal animation="fade-down">
          <div className="text-center max-w-3xl mx-auto px-4 space-y-3">
            <div className="inline-flex items-center gap-2 px-3.5 py-1 rounded-full bg-zinc-900/90 border border-zinc-800 text-[11px] font-mono tracking-widest text-zinc-300 uppercase shadow-sm">
              <span className="w-1.5 h-1.5 rounded-full bg-studio-red animate-pulse" />
              <span>TRA Studio • Références & Partenaires</span>
            </div>

            <h2 className="text-3xl sm:text-4xl md:text-5xl font-display font-black tracking-wide uppercase leading-tight">
              <span className="text-white">Ils font confiance à </span>
              <span className="text-studio-red drop-shadow-[0_2px_15px_rgba(139,0,0,0.4)]">
                TRA Studio
              </span>
            </h2>

            <p className="text-xs sm:text-sm md:text-base text-zinc-400 font-normal leading-relaxed max-w-2xl mx-auto">
              Grandes marques, institutions publiques, groupes d'envergure et créateurs ambitieux qui ont choisi nos plateaux et notre expertise audiovisuelle à Témara.
            </p>
          </div>
        </ScrollReveal>

        {/* =========================================================================
            CONTINUOUS INFINITE TICKER (MOUVEMENT CONTINU AVEC PAUSE SURVOL)
           ========================================================================= */}
        <div
          className="relative w-full overflow-hidden py-4 select-none group"
          onMouseEnter={() => setIsPaused(true)}
          onMouseLeave={() => {
            setIsPaused(false);
            setActiveBrand(null);
          }}
          onTouchStart={() => setIsPaused(true)}
          onTouchEnd={() => setIsPaused(false)}
        >
          {/* Left Fade Gradient Mask */}
          <div className="absolute left-0 top-0 bottom-0 w-16 sm:w-28 md:w-40 bg-gradient-to-r from-[#080808] to-transparent z-20 pointer-events-none" />

          {/* Right Fade Gradient Mask */}
          <div className="absolute right-0 top-0 bottom-0 w-16 sm:w-28 md:w-40 bg-gradient-to-l from-[#080808] to-transparent z-20 pointer-events-none" />

          {/* Continuous Running Track */}
          <div
            className="flex items-center gap-4 sm:gap-6 w-max animate-marquee"
            style={{
              animationPlayState: isPaused ? 'paused' : 'running',
              animationDuration: '32s',
            }}
          >
            {MARQUEE_ITEMS.map((brand, index) => {
              const isHoveredCard = activeBrand?.id === brand.id;

              return (
                <div
                  key={`${brand.id}-${index}`}
                  className="flex-shrink-0"
                  onMouseEnter={() => setActiveBrand(brand)}
                  onMouseLeave={() => setActiveBrand(null)}
                >
                  <div
                    className={`relative w-40 sm:w-48 h-24 sm:h-28 rounded-2xl bg-white flex flex-col items-center justify-center p-4 border transition-all duration-300 cursor-pointer shadow-lg ${
                      isHoveredCard
                        ? 'border-studio-red scale-105 shadow-xl shadow-studio-red/25 -translate-y-1'
                        : 'border-zinc-200/80 hover:border-studio-red hover:shadow-studio-red/20 hover:scale-105'
                    }`}
                  >
                    {/* Brand Logo Image */}
                    <img
                      src={brand.logoUrl}
                      alt={brand.name}
                      loading="lazy"
                      className="max-h-12 sm:max-h-14 max-w-[125px] sm:max-w-[150px] w-auto h-auto object-contain transition-transform duration-300 filter contrast-105"
                    />

                    {/* Subtle Category Pill on Hover */}
                    <div
                      className={`absolute -bottom-2.5 left-1/2 -translate-x-1/2 px-2.5 py-0.5 rounded-full bg-zinc-950 border text-[9px] sm:text-[10px] font-medium tracking-wide whitespace-nowrap transition-all duration-200 shadow-md ${
                        isHoveredCard
                          ? 'border-studio-red text-white opacity-100 translate-y-0'
                          : 'border-zinc-800 text-zinc-400 opacity-0 translate-y-1 group-hover:opacity-100'
                      }`}
                    >
                      <span>{brand.name}</span>
                    </div>
                  </div>
                </div>
              );
            })}
          </div>
        </div>

        {/* =========================================================================
            INTERACTION HINT / STATS BAR
           ========================================================================= */}
        <div className="max-w-4xl mx-auto px-4">
          <div className="flex flex-wrap items-center justify-center gap-6 sm:gap-10 text-xs font-mono text-zinc-500 pt-2 border-t border-zinc-900">
            <div className="flex items-center gap-2">
              <Sparkles className="w-3.5 h-3.5 text-studio-red" />
              <span>Survoler avec la souris pour mettre en pause</span>
            </div>
            <div className="hidden sm:inline text-zinc-700">•</div>
            <div className="flex items-center gap-2">
              <ShieldCheck className="w-3.5 h-3.5 text-studio-red" />
              <span>13 Références Institutionnelles & Marques Validées</span>
            </div>
          </div>
        </div>

      </div>
    </section>
  );
};
