import React from 'react';
import { StudioSettings } from '../../types';
import { STUDIO_WHATSAPP_NUMBER } from '../../config/booking';
import {
  MapPin,
  MessageCircle,
  Instagram,
  Phone,
  Mail,
  Navigation,
  Clock,
  ArrowUp,
} from 'lucide-react';
import { useThemeLanguage } from '../../context/ThemeLanguageContext';

interface FooterProps {
  settings?: StudioSettings;
  onSelectService?: (serviceName: string) => void;
  onStartBooking?: () => void;
}

export const Footer: React.FC<FooterProps> = ({ settings }) => {
  const { t, language, isDark } = useThemeLanguage();
  const currentYear = new Date().getFullYear();

  const logoSrc = isDark ? './tra-logo-white.png' : './tra-logo-black.png';

  // Studio Verified Details
  const studioName = settings?.studioName || 'TRA Studio';
  const waNumber = settings?.whatsappNumber || STUDIO_WHATSAPP_NUMBER;
  const cleanWaNumber = waNumber.replace(/[^0-9]/g, '');
  const waUrl = `https://wa.me/${cleanWaNumber}?text=${encodeURIComponent(
    language === 'en'
      ? 'Hello TRA Studio, I would like to inquire about your production packages and studio availability.'
      : 'Bonjour TRA Studio, je souhaite obtenir des informations sur vos prestations et disponibilités.'
  )}`;
  const phone = settings?.phone || '+212 660-719968';
  const email = settings?.email || 'Tawfiqbennani@tra-studio.com';
  const igUrl =
    settings?.instagramUrl || 'https://www.instagram.com/tra__studio?igsi=MThkb3NqdzBmODVuYQ==';
  const address =
    settings?.address || 'Hay Al Alaouiyine, Boulevard Hassan II, Imm. B, 1er Étage, Témara';
  const itineraryUrl =
    'https://www.google.com/maps/dir/?api=1&destination=TRA+STUDIO,+Boulevard+Hassan+II,+Temara';

  const mapEmbedSrc =
    'https://maps.google.com/maps?q=TRA+STUDIO,+Boulevard+Hassan+II,+Temara,+Morocco&t=&z=15&ie=UTF8&iwloc=&output=embed';

  const scrollToTop = () => {
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  const handleNavClick = (e: React.MouseEvent<HTMLAnchorElement>, targetId: string) => {
    e.preventDefault();
    if (targetId === 'hero') {
      scrollToTop();
      return;
    }
    const el = document.getElementById(targetId);
    if (el) {
      el.scrollIntoView({ behavior: 'smooth' });
    }
  };

  return (
    <footer
      id="contact"
      className="relative w-full bg-zinc-100 dark:bg-[#070707] text-zinc-900 dark:text-zinc-100 border-t border-zinc-200 dark:border-zinc-900/90 overflow-hidden select-none transition-colors duration-250"
    >
      {/* Subtle ambient lighting */}
      <div className="absolute top-0 right-1/3 w-96 h-96 bg-studio-red/5 rounded-full blur-[140px] pointer-events-none" />
      <div className="absolute bottom-0 left-10 w-80 h-80 bg-zinc-300/10 dark:bg-zinc-800/10 rounded-full blur-[120px] pointer-events-none" />

      {/* Main Footer Container */}
      <div className="w-full max-w-[1920px] mx-auto px-4 sm:px-6 md:px-10 lg:px-12 xl:px-16 2xl:px-20 pt-16 pb-12 relative z-10 text-start">
        
        {/* 3-COLUMN EDITORIAL LAYOUT */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-10 xl:gap-14 pb-14 border-b border-zinc-200 dark:border-zinc-900/90 items-start">
          
          {/* COLUMN 1: TRA STUDIO IDENTITY & NAVIGATION */}
          <div className="lg:col-span-4 space-y-6">
            <a
              href="#hero"
              onClick={(e) => handleNavClick(e, 'hero')}
              className="inline-block transition-opacity hover:opacity-90 cursor-pointer"
              title={studioName}
            >
              <img
                src={logoSrc}
                alt={studioName}
                className="h-10 sm:h-12 w-auto object-contain"
                loading="lazy"
              />
            </a>

            <p className="text-sm text-zinc-600 dark:text-zinc-400 font-normal leading-relaxed max-w-sm">
              {t('footer', 'tagline')}
            </p>

            {/* Quick site links */}
            <div className="pt-2 space-y-2.5">
              <span className="text-[11px] font-mono uppercase tracking-widest text-zinc-500 font-bold block">
                {language === 'en' ? 'Quick Links' : 'Plan du site'}
              </span>
              <nav aria-label="Navigation secondaire" className="flex flex-wrap gap-x-5 gap-y-2 text-xs sm:text-sm">
                <a
                  href="#hero"
                  onClick={(e) => handleNavClick(e, 'hero')}
                  className="text-zinc-600 hover:text-studio-red dark:text-zinc-400 dark:hover:text-white transition-colors cursor-pointer"
                >
                  {t('nav', 'accueil')}
                </a>
                <a
                  href="#univers"
                  onClick={(e) => handleNavClick(e, 'univers')}
                  className="text-zinc-600 hover:text-studio-red dark:text-zinc-400 dark:hover:text-white transition-colors cursor-pointer"
                >
                  {t('nav', 'univers')}
                </a>
                <a
                  href="#references"
                  onClick={(e) => handleNavClick(e, 'references')}
                  className="text-zinc-600 hover:text-studio-red dark:text-zinc-400 dark:hover:text-white transition-colors cursor-pointer"
                >
                  {t('nav', 'references')}
                </a>
                <a
                  href="#services"
                  onClick={(e) => handleNavClick(e, 'services')}
                  className="text-zinc-600 hover:text-studio-red dark:text-zinc-400 dark:hover:text-white transition-colors cursor-pointer"
                >
                  {t('nav', 'services')}
                </a>
                <a
                  href="#reels"
                  onClick={(e) => handleNavClick(e, 'reels')}
                  className="text-zinc-600 hover:text-studio-red dark:text-zinc-400 dark:hover:text-white transition-colors cursor-pointer"
                >
                  {t('nav', 'reels')}
                </a>
                <a
                  href="#experience"
                  onClick={(e) => handleNavClick(e, 'experience')}
                  className="text-zinc-600 hover:text-studio-red dark:text-zinc-400 dark:hover:text-white transition-colors cursor-pointer"
                >
                  {t('nav', 'about')}
                </a>
                <a
                  href="#faq"
                  onClick={(e) => handleNavClick(e, 'faq')}
                  className="text-zinc-600 hover:text-studio-red dark:text-zinc-400 dark:hover:text-white transition-colors cursor-pointer"
                >
                  FAQ
                </a>
              </nav>
            </div>
          </div>

          {/* COLUMN 2: CONTACT & OPENING HOURS */}
          <div className="lg:col-span-4 space-y-4">
            <h4 className="text-xs font-mono uppercase tracking-widest text-zinc-900 dark:text-white font-bold flex items-center gap-2">
              <span className="w-1.5 h-1.5 rounded-full bg-studio-red" />
              <span>{t('footer', 'contact_title')}</span>
            </h4>

            <ul className="space-y-3.5 text-sm pt-1">
              {/* WhatsApp direct */}
              <li>
                <a
                  href={waUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-3 text-zinc-700 dark:text-zinc-300 hover:text-studio-red transition-colors group cursor-pointer"
                >
                  <MessageCircle className="w-4 h-4 text-studio-red shrink-0 group-hover:scale-110 transition-transform" />
                  <span className="font-semibold text-zinc-900 dark:text-white group-hover:text-studio-red transition-colors">
                    WhatsApp : +212 660-719968
                  </span>
                </a>
              </li>

              {/* Phone */}
              <li>
                <a
                  href={`tel:${phone.replace(/\s+/g, '')}`}
                  className="inline-flex items-center gap-3 text-zinc-700 dark:text-zinc-300 hover:text-studio-red transition-colors group cursor-pointer"
                >
                  <Phone className="w-4 h-4 text-studio-red shrink-0 group-hover:scale-110 transition-transform" />
                  <span>{phone}</span>
                </a>
              </li>

              {/* Instagram */}
              <li>
                <a
                  href={igUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-3 text-zinc-700 dark:text-zinc-300 hover:text-studio-red transition-colors group cursor-pointer"
                >
                  <Instagram className="w-4 h-4 text-studio-red shrink-0 group-hover:scale-110 transition-transform" />
                  <span>@tra__studio</span>
                </a>
              </li>

              {/* Email */}
              <li>
                <a
                  href={`mailto:${email}`}
                  className="inline-flex items-center gap-3 text-zinc-700 dark:text-zinc-300 hover:text-studio-red transition-colors group cursor-pointer"
                >
                  <Mail className="w-4 h-4 text-studio-red shrink-0 group-hover:scale-110 transition-transform" />
                  <span>{email}</span>
                </a>
              </li>

              {/* Hours */}
              <li className="pt-2 border-t border-zinc-200 dark:border-zinc-800/80">
                <div className="inline-flex items-start gap-3 text-xs text-zinc-600 dark:text-zinc-400">
                  <Clock className="w-4 h-4 text-studio-red shrink-0 mt-0.5" />
                  <div>
                    <span className="font-bold text-zinc-900 dark:text-white block">
                      {t('footer', 'hours_title')}
                    </span>
                    <span>{t('footer', 'hours')}</span>
                  </div>
                </div>
              </li>

              {/* Address */}
              <li>
                <div className="inline-flex items-start gap-3 text-xs text-zinc-600 dark:text-zinc-400">
                  <MapPin className="w-4 h-4 text-studio-red shrink-0 mt-0.5" />
                  <div>
                    <span className="font-bold text-zinc-900 dark:text-white block">
                      {t('footer', 'address_title')}
                    </span>
                    <span>{address}</span>
                  </div>
                </div>
              </li>
            </ul>
          </div>

          {/* COLUMN 3: GOOGLE MAPS EMBED */}
          <div className="lg:col-span-4 space-y-3">
            <h4 className="text-xs font-mono uppercase tracking-widest text-zinc-900 dark:text-white font-bold flex items-center gap-2">
              <span className="w-1.5 h-1.5 rounded-full bg-studio-red" />
              <span>{language === 'en' ? 'Studio Location' : 'Localisation Studio'}</span>
            </h4>

            {/* Embedded map iframe */}
            <div className="relative aspect-[16/10] w-full rounded-2xl overflow-hidden bg-zinc-200 dark:bg-zinc-900 border border-zinc-300 dark:border-zinc-800 shadow-md">
              <iframe
                title="Google Maps Location TRA Studio Témara"
                src={mapEmbedSrc}
                width="100%"
                height="100%"
                style={{ border: 0 }}
                allowFullScreen={false}
                loading="lazy"
                referrerPolicy="no-referrer-when-downgrade"
                className="w-full h-full filter contrast-[1.05]"
              />
            </div>

            {/* Itinerary Link */}
            <div className="pt-1">
              <a
                href={itineraryUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-2 text-xs font-semibold text-studio-red hover:underline cursor-pointer"
              >
                <Navigation className="w-3.5 h-3.5" />
                <span>{t('footer', 'itinerary')}</span>
              </a>
            </div>
          </div>

        </div>

        {/* BOTTOM COPYRIGHT */}
        <div className="pt-8 flex flex-col sm:flex-row items-center justify-between gap-4 text-xs text-zinc-500">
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
