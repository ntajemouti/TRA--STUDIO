import React from 'react';
import { StudioSettings } from '../../types';
import { STUDIO_WHATSAPP_NUMBER } from '../../config/booking';
import {
  MapPin,
  Phone,
  Instagram,
  ArrowUp,
} from 'lucide-react';
import { useThemeLanguage } from '../../context/ThemeLanguageContext';

const WhatsAppLogo: React.FC<{ className?: string }> = ({ className = 'w-7 h-7' }) => (
  <svg
    className={className}
    viewBox="0 0 24 24"
    fill="currentColor"
    xmlns="http://www.w3.org/2000/svg"
  >
    <path d="M17.472 14.382c-.297-.149-1.758-.867-2.03-.967-.273-.099-.471-.148-.67.15-.197.297-.767.966-.94 1.164-.173.199-.347.223-.644.075-.297-.15-1.255-.463-2.39-1.475-.883-.788-1.48-1.761-1.653-2.059-.173-.297-.018-.458.13-.606.134-.133.298-.347.446-.52.149-.174.198-.298.298-.497.099-.198.05-.371-.025-.52-.075-.149-.669-1.612-.916-2.207-.242-.579-.487-.5-.669-.51-.173-.008-.371-.01-.57-.01-.198 0-.52.074-.792.372-.272.297-1.04 1.016-1.04 2.479 0 1.462 1.065 2.875 1.213 3.074.149.198 2.096 3.2 5.077 4.487.709.306 1.262.489 1.694.625.712.227 1.36.195 1.871.118.571-.085 1.758-.719 2.006-1.413.248-.694.248-1.289.173-1.413-.074-.124-.272-.198-.57-.347m-5.421 7.403h-.004a9.87 9.87 0 01-5.031-1.378l-.361-.214-3.741.982.998-3.648-.235-.374a9.86 9.86 0 01-1.51-5.26c.001-5.45 4.436-9.884 9.888-9.884 2.64 0 5.122 1.03 6.988 2.898a9.825 9.825 0 012.893 6.994c-.003 5.45-4.437 9.884-9.885 9.884m8.413-18.297A11.815 11.815 0 0012.05 0C5.495 0 .16 5.335.157 11.892c0 2.096.547 4.142 1.588 5.945L.057 24l6.305-1.654a11.882 11.882 0 005.683 1.448h.005c6.554 0 11.89-5.335 11.893-11.893a11.821 11.821 0 00-3.48-8.413Z" />
  </svg>
);

interface FooterProps {
  settings?: StudioSettings;
  onSelectService?: (serviceName: string) => void;
  onStartBooking?: () => void;
}

export const Footer: React.FC<FooterProps> = ({ settings }) => {
  const { t, language, isDark } = useThemeLanguage();

  const logoSrc = isDark ? '/tra-logo-white.png' : '/tra-logo-black.png';

  const studioName = settings?.studioName || 'TRA Agency';
  const waNumber = settings?.whatsappNumber || STUDIO_WHATSAPP_NUMBER;
  const cleanWaNumber = waNumber.replace(/[^0-9]/g, '');
  const waUrl = `https://wa.me/${cleanWaNumber}?text=${encodeURIComponent(
    language === 'en'
      ? 'Hello TRA Agency, I would like to inquire about your production packages and studio availability.'
      : 'Bonjour TRA Agency, je souhaite obtenir des informations sur vos prestations et disponibilités.'
  )}`;
  const phone = settings?.phone || '+212 663-706437';
  const igUrl =
    settings?.instagramUrl || 'https://www.instagram.com/tra__studio/';
  const itineraryUrl =
    'https://www.google.com/maps/dir/?api=1&destination=TRA+STUDIO,+Boulevard+Hassan+II,+Temara';

  const scrollToTop = () => {
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  return (
    <footer
      id="contact"
      className="relative w-full bg-zinc-100/60 dark:bg-[#070707]/60 backdrop-blur-[2px] text-zinc-900 dark:text-zinc-100 overflow-hidden select-none transition-colors duration-250 border-t border-zinc-200/70 dark:border-zinc-900"
    >
      <div className="w-full max-w-[1920px] mx-auto px-4 sm:px-6 md:px-10 lg:px-12 xl:px-16 2xl:px-20 py-14 sm:py-16 relative z-10">
        
        {/* SIMPLE CENTERED BRAND + LARGE CONTACT LOGOS */}
        <div className="flex flex-col items-center text-center space-y-8 max-w-2xl mx-auto">
          
          {/* Brand Logo & Tagline */}
          <div className="space-y-3 flex flex-col items-center">
            <img
              src={logoSrc}
              alt={studioName}
              width={639}
              height={325}
              className="h-14 sm:h-16 w-auto object-contain"
              loading="lazy"
              decoding="async"
            />
            <p className="text-xs sm:text-sm text-zinc-600 dark:text-zinc-400 font-normal">
              {t('footer', 'tagline')}
            </p>
          </div>

          {/* LARGE CLICKABLE CONTACT LOGOS (Original brand colors on hover) */}
          <div className="flex flex-wrap items-center justify-center gap-4 sm:gap-6">
            {/* 1. Large Instagram Logo */}
            <a
              href={igUrl}
              target="_blank"
              rel="noopener noreferrer"
              aria-label="Instagram TRA Agency"
              title="Instagram @tra__studio"
              className="w-16 h-16 sm:w-20 sm:h-20 rounded-2xl bg-white dark:bg-zinc-900 border border-zinc-200 dark:border-zinc-800 flex items-center justify-center text-zinc-800 dark:text-zinc-200 hover:text-white hover:bg-gradient-to-tr hover:from-[#f09433] hover:via-[#dc2743] hover:to-[#bc1888] hover:border-transparent transition-all duration-300 shadow-md hover:shadow-xl hover:-translate-y-1 cursor-pointer"
            >
              <Instagram className="w-8 h-8 sm:w-9 sm:h-9" />
            </a>

            {/* 2. Large WhatsApp Logo */}
            <a
              href={waUrl}
              target="_blank"
              rel="noopener noreferrer"
              aria-label="WhatsApp TRA Agency"
              title="WhatsApp"
              className="w-16 h-16 sm:w-20 sm:h-20 rounded-2xl bg-white dark:bg-zinc-900 border border-zinc-200 dark:border-zinc-800 flex items-center justify-center text-zinc-800 dark:text-zinc-200 hover:text-white dark:hover:text-white hover:bg-[#25D366] dark:hover:bg-[#25D366] hover:border-transparent dark:hover:border-transparent transition-all duration-300 shadow-md hover:shadow-xl hover:-translate-y-1 cursor-pointer"
            >
              <WhatsAppLogo className="w-8 h-8 sm:w-9 sm:h-9" />
            </a>

            {/* 3. Large Phone Logo */}
            <a
              href={`tel:${phone.replace(/\s+/g, '')}`}
              aria-label="Téléphone TRA Agency"
              title="Appeler le studio"
              className="w-16 h-16 sm:w-20 sm:h-20 rounded-2xl bg-white dark:bg-zinc-900 border border-zinc-200 dark:border-zinc-800 flex items-center justify-center text-zinc-800 dark:text-zinc-200 hover:text-white dark:hover:text-white hover:bg-[#10B981] dark:hover:bg-[#10B981] hover:border-transparent dark:hover:border-transparent transition-all duration-300 shadow-md hover:shadow-xl hover:-translate-y-1 cursor-pointer"
            >
              <Phone className="w-7 h-7 sm:w-8 sm:h-8" />
            </a>

            {/* 4. Large Maps / Location Logo */}
            <a
              href={itineraryUrl}
              target="_blank"
              rel="noopener noreferrer"
              aria-label="Localisation TRA Agency Témara"
              title="Localisation Google Maps"
              className="w-16 h-16 sm:w-20 sm:h-20 rounded-2xl bg-white dark:bg-zinc-900 border border-zinc-200 dark:border-zinc-800 flex items-center justify-center text-zinc-800 dark:text-zinc-200 hover:text-white dark:hover:text-white hover:bg-[#EA4335] dark:hover:bg-[#EA4335] hover:border-transparent dark:hover:border-transparent transition-all duration-300 shadow-md hover:shadow-xl hover:-translate-y-1 cursor-pointer"
            >
              <MapPin className="w-7 h-7 sm:w-8 sm:h-8" />
            </a>
          </div>

          {/* Direct SEO Service Page Links */}
          <nav
            aria-label={language === 'en' ? 'Services' : 'Nos expertises'}
            className="flex flex-wrap items-center justify-center gap-x-4 gap-y-2 text-xs text-zinc-600 dark:text-zinc-400"
          >
            <a
              href="/studio-podcast-temara-rabat/"
              className="hover:text-studio-red transition-colors"
            >
              {language === 'en' ? 'Podcast Studio Témara & Rabat' : 'Studio Podcast Témara & Rabat'}
            </a>
            <span className="text-zinc-300 dark:text-zinc-700" aria-hidden="true">•</span>
            <a
              href="/location-studio-tournage-temara-rabat/"
              className="hover:text-studio-red transition-colors"
            >
              {language === 'en' ? 'Studio & Cyclorama Rental' : 'Location Studio & Cyclorama'}
            </a>
            <span className="text-zinc-300 dark:text-zinc-700" aria-hidden="true">•</span>
            <a
              href="/production-audiovisuelle-temara-rabat/"
              className="hover:text-studio-red transition-colors"
            >
              {language === 'en' ? '4K Audiovisual Production' : 'Production Audiovisuelle 4K'}
            </a>
            <span className="text-zinc-300 dark:text-zinc-700" aria-hidden="true">•</span>
            <a
              href="/creation-reels-tiktok-maroc/"
              className="hover:text-studio-red transition-colors"
            >
              {language === 'en' ? 'Reels & TikTok Studio' : 'Création Reels & TikTok'}
            </a>
            <span className="text-zinc-300 dark:text-zinc-700" aria-hidden="true">•</span>
            <a
              href="/agence-marketing-digital-temara-rabat/"
              className="hover:text-studio-red transition-colors"
            >
              {language === 'en' ? 'Digital Marketing Agency' : 'Agence Marketing Digital'}
            </a>
            <span className="text-zinc-300 dark:text-zinc-700" aria-hidden="true">•</span>
            <a
              href="/web-graphic-design-maroc/"
              className="hover:text-studio-red transition-colors"
            >
              {language === 'en' ? 'Web & Graphic Design' : 'Web & Graphic Design'}
            </a>
          </nav>

          {/* Verified Local Address & Hours */}
          <div className="space-y-1 text-xs font-mono text-zinc-500 dark:text-zinc-400">
            <p>{t('footer', 'address')}</p>
            <p>{t('footer', 'hours')}</p>
          </div>

        </div>

        {/* BOTTOM COPYRIGHT */}
        <div className="mt-12 pt-6 border-t border-zinc-200/80 dark:border-zinc-800/80 flex flex-col sm:flex-row items-center justify-between gap-4 text-xs text-zinc-500">
          <p>{t('footer', 'rights')}</p>

          <button
            type="button"
            onClick={scrollToTop}
            className="inline-flex items-center gap-1.5 hover:text-studio-red transition-colors cursor-pointer font-medium"
          >
            <span>{language === 'en' ? 'Back to top' : 'Haut de page'}</span>
            <ArrowUp className="w-3.5 h-3.5" />
          </button>
        </div>

      </div>
    </footer>
  );
};
