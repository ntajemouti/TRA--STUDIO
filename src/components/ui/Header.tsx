import React, { useState, useEffect } from 'react';
import { Calendar, Instagram, Sun, Moon } from 'lucide-react';
import { StudioSettings } from '../../types';
import { STUDIO_WHATSAPP_NUMBER } from '../../config/booking';
import { useThemeLanguage } from '../../context/ThemeLanguageContext';

const WhatsAppIcon: React.FC<{ className?: string }> = ({ className = 'w-5 h-5' }) => (
  <svg
    className={className}
    viewBox="0 0 24 24"
    fill="currentColor"
    xmlns="http://www.w3.org/2000/svg"
  >
    <path d="M17.472 14.382c-.297-.149-1.758-.867-2.03-.967-.273-.099-.471-.148-.67.15-.197.297-.767.966-.94 1.164-.173.199-.347.223-.644.075-.297-.15-1.255-.463-2.39-1.475-.883-.788-1.48-1.761-1.653-2.059-.173-.297-.018-.458.13-.606.134-.133.298-.347.446-.52.149-.174.198-.298.298-.497.099-.198.05-.371-.025-.52-.075-.149-.669-1.612-.916-2.207-.242-.579-.487-.5-.669-.51-.173-.008-.371-.01-.57-.01-.198 0-.52.074-.792.372-.272.297-1.04 1.016-1.04 2.479 0 1.462 1.065 2.875 1.213 3.074.149.198 2.096 3.2 5.077 4.487.709.306 1.262.489 1.694.625.712.227 1.36.195 1.871.118.571-.085 1.758-.719 2.006-1.413.248-.694.248-1.289.173-1.413-.074-.124-.272-.198-.57-.347m-5.421 7.403h-.004a9.87 9.87 0 01-5.031-1.378l-.361-.214-3.741.982.998-3.648-.235-.374a9.86 9.86 0 01-1.51-5.26c.001-5.45 4.436-9.884 9.888-9.884 2.64 0 5.122 1.03 6.988 2.898a9.825 9.825 0 012.893 6.994c-.003 5.45-4.437 9.884-9.885 9.884m8.413-18.297A11.815 11.815 0 0012.05 0C5.495 0 .16 5.335.157 11.892c0 2.096.547 4.142 1.588 5.945L.057 24l6.305-1.654a11.882 11.882 0 005.683 1.448h.005c6.554 0 11.89-5.335 11.893-11.893a11.821 11.821 0 00-3.48-8.413Z" />
  </svg>
);

interface HeaderProps {
  settings?: StudioSettings;
  onStartBooking?: () => void;
}

interface NavItem {
  id: string;
  labelKey: string;
  targetId: string;
}

const NAV_BASE_ITEMS: NavItem[] = [
  { id: 'accueil', labelKey: 'accueil', targetId: 'hero' },
  { id: 'univers', labelKey: 'univers', targetId: 'univers' },
  { id: 'references', labelKey: 'references', targetId: 'references' },
  { id: 'services', labelKey: 'services', targetId: 'services' },
  { id: 'reels', labelKey: 'reels', targetId: 'reels' },
  { id: 'a-propos', labelKey: 'about', targetId: 'a-propos' },
  { id: 'contact', labelKey: 'contact', targetId: 'contact' },
];

export const Header: React.FC<HeaderProps> = ({ settings, onStartBooking }) => {
  const { language, isDark, toggleTheme, setLanguage, t } = useThemeLanguage();
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const [activeSection, setActiveSection] = useState<string>('accueil');
  const [hoveredNav, setHoveredNav] = useState<string | null>(null);

  // Logo source: Pure White in Dark mode, Pure Black in Light mode!
  const logoSrc = isDark ? '/tra-logo-white.png' : '/tra-logo-black.png';

  // Track active section on scroll (rAF-throttled to avoid forced layout reflows)
  useEffect(() => {
    let rafId: number | null = null;

    const updateActive = () => {
      rafId = null;
      const scrollPos = window.scrollY + 220;
      const contactEl = document.getElementById('contact') || document.getElementById('location');
      const aboutEl = document.getElementById('a-propos') || document.getElementById('experience');
      const reelsEl = document.getElementById('reels');
      const servicesEl = document.getElementById('services') || document.getElementById('catalogue');
      const referencesEl = document.getElementById('references');
      const universEl = document.getElementById('univers') || document.getElementById('studios');

      let next = 'accueil';
      if (contactEl && scrollPos >= contactEl.offsetTop) {
        next = 'contact';
      } else if (aboutEl && scrollPos >= aboutEl.offsetTop) {
        next = 'a-propos';
      } else if (reelsEl && scrollPos >= reelsEl.offsetTop) {
        next = 'reels';
      } else if (servicesEl && scrollPos >= servicesEl.offsetTop) {
        next = 'services';
      } else if (referencesEl && scrollPos >= referencesEl.offsetTop) {
        next = 'references';
      } else if (universEl && scrollPos >= universEl.offsetTop) {
        next = 'univers';
      }

      setActiveSection((prev) => (prev === next ? prev : next));
    };

    const handleScroll = () => {
      if (rafId === null) {
        rafId = requestAnimationFrame(updateActive);
      }
    };

    window.addEventListener('scroll', handleScroll, { passive: true });
    return () => {
      window.removeEventListener('scroll', handleScroll);
      if (rafId !== null) cancelAnimationFrame(rafId);
    };
  }, []);

  const scrollToSection = (targetId: string, sectionKey: string) => {
    setMobileMenuOpen(false);
    setActiveSection(sectionKey);

    if (targetId === 'hero') {
      window.scrollTo({ top: 0, behavior: 'smooth' });
      return;
    }

    setTimeout(() => {
      const el = document.getElementById(targetId);
      if (el) {
        el.scrollIntoView({ behavior: 'smooth' });
      }
    }, 50);
  };

  const handleBookingClick = () => {
    setMobileMenuOpen(false);
    if (onStartBooking) {
      onStartBooking();
    } else {
      const el = document.getElementById('services') || document.getElementById('catalogue');
      el?.scrollIntoView({ behavior: 'smooth' });
    }
  };

  const waNumber = settings?.whatsappNumber || STUDIO_WHATSAPP_NUMBER;
  const waUrl = `https://wa.me/${waNumber.replace(/[^0-9]/g, '')}`;
  const igUrl = settings?.instagramUrl || 'https://www.instagram.com/tra__studio/';

  return (
    <header className="sticky top-0 z-50 w-full bg-white/95 dark:bg-black/95 backdrop-blur-md border-b border-zinc-200 dark:border-zinc-900/90 shadow-md dark:shadow-2xl transition-colors duration-200">
      <div className="w-full max-w-[1920px] mx-auto px-4 sm:px-6 md:px-10 lg:px-12 xl:px-16 2xl:px-20 h-[80px] sm:h-[88px] md:h-[96px] flex items-center justify-between gap-4">
        
        {/* LEFT: OFFICIAL LOGO (Sequential T mic -> R camera dot -> A clap) */}
        <button
          onClick={() => scrollToSection('hero', 'accueil')}
          className="flex items-center py-2 pr-4 sm:pr-6 focus:outline-none group cursor-pointer transition-all hover:opacity-95 shrink-0"
          title={settings?.studioName || 'TRA Agency'}
        >
          <span className="relative inline-block transition-transform duration-200 group-hover:scale-[1.02]">
            <img
              src={logoSrc}
              alt={settings?.studioName || 'TRA Agency'}
              width={639}
              height={325}
              className="tra-logo-base h-[50px] sm:h-[58px] md:h-[64px] lg:h-[68px] w-auto object-contain block"
            />
            <img
              src={logoSrc}
              alt=""
              aria-hidden="true"
              className="tra-logo-mic absolute inset-0 h-full w-full object-contain pointer-events-none"
            />
            {/* Active Microphone Sound Waves around 'T' */}
            <svg
              viewBox="0 0 64 28"
              fill="none"
              xmlns="http://www.w3.org/2000/svg"
              aria-hidden="true"
              className="absolute left-[1%] top-[15%] w-[32%] h-[28%] text-red-600 dark:text-red-500 pointer-events-none overflow-visible"
            >
              <path
                d="M14 7.5C10 11 10 17 14 20.5"
                stroke="currentColor"
                strokeWidth="2.4"
                strokeLinecap="round"
                className="tra-sound-wave-1"
              />
              <path
                d="M8.5 4C3 9.5 3 18.5 8.5 24"
                stroke="currentColor"
                strokeWidth="2.2"
                strokeLinecap="round"
                className="tra-sound-wave-2"
              />
              <path
                d="M50 7.5C54 11 54 17 50 20.5"
                stroke="currentColor"
                strokeWidth="2.4"
                strokeLinecap="round"
                className="tra-sound-wave-1"
              />
              <path
                d="M55.5 4C61 9.5 61 18.5 55.5 24"
                stroke="currentColor"
                strokeWidth="2.2"
                strokeLinecap="round"
                className="tra-sound-wave-2"
              />
            </svg>
            <img
              src={logoSrc}
              alt=""
              aria-hidden="true"
              className="tra-logo-dot absolute inset-0 h-full w-full object-contain pointer-events-none"
            />
            <img
              src={logoSrc}
              alt=""
              aria-hidden="true"
              className="tra-logo-clap absolute inset-0 h-full w-full object-contain pointer-events-none"
            />
          </span>
        </button>

        {/* MIDDLE: EDITORIAL NAVIGATION */}
        <nav
          className="hidden xl:flex items-center gap-5 2xl:gap-7 text-[14px] 2xl:text-[15px] font-medium"
          onMouseLeave={() => setHoveredNav(null)}
        >
          {NAV_BASE_ITEMS.map((item) => {
            const isHovered = hoveredNav === item.id;
            const isActive = !hoveredNav && activeSection === item.id;
            const isHighlighted = isHovered || isActive;
            const label = t('nav', item.labelKey);

            return (
              <a
                key={item.id}
                href={`#${item.targetId}`}
                onMouseEnter={() => setHoveredNav(item.id)}
                onClick={(e) => {
                  e.preventDefault();
                  scrollToSection(item.targetId, item.id);
                }}
                className="relative py-2.5 px-1 transition-colors duration-200 cursor-pointer group select-none whitespace-nowrap"
              >
                <span
                  className={`transition-colors duration-200 ${
                    isHighlighted
                      ? 'text-studio-red font-bold'
                      : 'text-zinc-800 dark:text-zinc-200 group-hover:text-studio-red'
                  }`}
                >
                  {label}
                </span>

                <span
                  className={`absolute bottom-0 left-0 right-0 h-[2.5px] bg-studio-red rounded-full transition-all duration-200 ease-out origin-center ${
                    isHighlighted ? 'opacity-100 scale-x-100' : 'opacity-0 scale-x-0'
                  }`}
                />
              </a>
            );
          })}
        </nav>

        {/* RIGHT CONTROLS: THEME TOGGLE + LANGUAGE SELECTOR (FR | EN) + "JE RÉSERVE" CTA */}
        <div className="flex items-center gap-2 sm:gap-3 shrink-0">
          
          {/* 1. Language Switcher (FR | EN) — Desktop only; Tablet/Mobile inside menu */}
          <div className="hidden xl:flex items-center bg-zinc-100 dark:bg-zinc-900 border border-zinc-200 dark:border-zinc-800 rounded-full p-0.5 text-xs font-semibold shadow-inner">
            <button
              type="button"
              onClick={() => setLanguage('fr')}
              className={`px-2.5 py-1 rounded-full transition-all duration-200 cursor-pointer ${
                language === 'fr'
                  ? 'bg-studio-red text-white shadow-sm font-bold'
                  : 'text-zinc-600 dark:text-zinc-400 hover:text-zinc-900 dark:hover:text-white'
              }`}
              title="Passer en Français"
            >
              FR
            </button>
            <button
              type="button"
              onClick={() => setLanguage('en')}
              className={`px-2.5 py-1 rounded-full transition-all duration-200 cursor-pointer ${
                language === 'en'
                  ? 'bg-studio-red text-white shadow-sm font-bold'
                  : 'text-zinc-600 dark:text-zinc-400 hover:text-zinc-900 dark:hover:text-white'
              }`}
              title="Switch to English"
            >
              EN
            </button>
          </div>

          {/* 2. Theme Toggle (Sun/Moon) — Desktop only; Tablet/Mobile inside menu */}
          <button
            type="button"
            onClick={toggleTheme}
            aria-label={isDark ? t('nav', 'theme_light') : t('nav', 'theme_dark')}
            title={isDark ? t('nav', 'theme_light') : t('nav', 'theme_dark')}
            className="hidden xl:flex w-9 h-9 sm:w-10 sm:h-10 rounded-full bg-zinc-100 dark:bg-zinc-900 border border-zinc-200 dark:border-zinc-800 items-center justify-center text-zinc-700 dark:text-zinc-300 hover:text-studio-red dark:hover:text-studio-red hover:border-studio-red/50 transition-all duration-200 cursor-pointer shadow-sm hover:scale-105 active:scale-95"
          >
            {isDark ? (
              <Sun className="w-4 h-4 text-amber-400 transition-transform duration-300 hover:rotate-90" />
            ) : (
              <Moon className="w-4 h-4 text-zinc-700 transition-transform duration-300 hover:-rotate-12" />
            )}
          </button>

          {/* 3. Booking CTA Button */}
          <button
            type="button"
            onClick={handleBookingClick}
            className="flex items-center gap-2 px-3.5 sm:px-5 md:px-6 py-2 sm:py-2.5 rounded-full bg-studio-red hover:bg-studio-redHover text-white font-bold text-xs sm:text-sm transition-all duration-200 cursor-pointer shadow-xl shadow-studio-red/40 hover:scale-105 active:scale-95 border border-studio-redHover/40 whitespace-nowrap"
          >
            <span>{t('nav', 'book_now')}</span>
            <Calendar className="w-3.5 h-3.5 sm:w-4 sm:h-4 shrink-0" />
          </button>

          {/* 4. Mobile Hamburger Button */}
          <button
            type="button"
            onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
            aria-label="Menu de navigation"
            className="xl:hidden relative w-9 h-9 sm:w-10 sm:h-10 rounded-full bg-zinc-100 dark:bg-zinc-900 border border-zinc-200 dark:border-zinc-800 flex flex-col items-center justify-center gap-1.5 focus:outline-none transition-all duration-300 hover:border-studio-red active:scale-95 cursor-pointer ml-1"
            title="Menu"
          >
            <span
              className={`block w-4 sm:w-5 h-[2px] rounded-full transition-all duration-300 ease-in-out ${
                mobileMenuOpen ? 'translate-y-2 rotate-45 bg-studio-red' : 'bg-zinc-800 dark:bg-white'
              }`}
            />
            <span
              className={`block w-4 sm:w-5 h-[2px] rounded-full transition-all duration-300 ease-in-out ${
                mobileMenuOpen ? 'opacity-0 -translate-x-2' : 'bg-zinc-800 dark:bg-white opacity-100'
              }`}
            />
            <span
              className={`block w-4 sm:w-5 h-[2px] rounded-full transition-all duration-300 ease-in-out ${
                mobileMenuOpen ? '-translate-y-2 -rotate-45 bg-studio-red' : 'bg-zinc-800 dark:bg-white'
              }`}
            />
          </button>
        </div>
      </div>

      {/* MOBILE DRAWER MENU */}
      {mobileMenuOpen && (
        <div className="xl:hidden bg-white/98 dark:bg-black/98 border-b border-zinc-200 dark:border-zinc-800 px-6 py-6 space-y-5 animate-in slide-in-from-top-2 duration-200 shadow-2xl">
          
          {/* Mobile Quick Controls: Language & Theme */}
          <div className="flex items-center justify-between pb-3 border-b border-zinc-100 dark:border-zinc-800/80">
            <span className="text-xs font-semibold text-zinc-500 dark:text-zinc-400 uppercase tracking-wider">
              {language === 'en' ? 'Quick Preferences' : 'Préférences'}
            </span>
            <div className="flex items-center gap-3">
              {/* Language Switcher */}
              <div className="flex items-center bg-zinc-100 dark:bg-zinc-900 border border-zinc-200 dark:border-zinc-800 rounded-full p-0.5 text-xs font-semibold">
                <button
                  type="button"
                  onClick={() => setLanguage('fr')}
                  className={`px-2.5 py-1 rounded-full transition-all duration-200 ${
                    language === 'fr'
                      ? 'bg-studio-red text-white shadow-sm font-bold'
                      : 'text-zinc-600 dark:text-zinc-400'
                  }`}
                >
                  FR
                </button>
                <button
                  type="button"
                  onClick={() => setLanguage('en')}
                  className={`px-2.5 py-1 rounded-full transition-all duration-200 ${
                    language === 'en'
                      ? 'bg-studio-red text-white shadow-sm font-bold'
                      : 'text-zinc-600 dark:text-zinc-400'
                  }`}
                >
                  EN
                </button>
              </div>

              {/* Theme Toggle */}
              <button
                type="button"
                onClick={toggleTheme}
                aria-label={isDark ? t('nav', 'theme_light') : t('nav', 'theme_dark')}
                className="w-8 h-8 rounded-full bg-zinc-100 dark:bg-zinc-900 border border-zinc-200 dark:border-zinc-800 flex items-center justify-center text-zinc-700 dark:text-zinc-300"
              >
                {isDark ? (
                  <Sun className="w-4 h-4 text-amber-400" />
                ) : (
                  <Moon className="w-4 h-4 text-zinc-700" />
                )}
              </button>
            </div>
          </div>

          {/* Navigation Links */}
          <div className="flex flex-col space-y-2 text-base font-semibold">
            {NAV_BASE_ITEMS.map((item) => {
              const label = t('nav', item.labelKey);
              const isActive = activeSection === item.id;

              return (
                <button
                  key={item.id}
                  type="button"
                  onClick={() => scrollToSection(item.targetId, item.id)}
                  className={`text-left py-2.5 border-b border-zinc-100 dark:border-zinc-900 transition-colors flex items-center justify-between ${
                    isActive
                      ? 'text-studio-red font-bold'
                      : 'text-zinc-800 dark:text-zinc-200 hover:text-studio-red'
                  }`}
                >
                  <span>{label}</span>
                  {isActive && (
                    <span className="w-2 h-2 rounded-full bg-studio-red" />
                  )}
                </button>
              );
            })}
          </div>

          {/* Social Links on Mobile */}
          <div className="pt-3 border-t border-zinc-100 dark:border-zinc-900 flex items-center justify-center gap-5">
            <a
              href={waUrl}
              target="_blank"
              rel="noopener noreferrer"
              aria-label="WhatsApp"
              title="WhatsApp"
              className="w-11 h-11 rounded-full bg-zinc-100 dark:bg-zinc-900 border border-zinc-200 dark:border-zinc-800 flex items-center justify-center text-zinc-700 dark:text-zinc-300 hover:text-studio-red hover:border-studio-red/60 transition-all duration-200 active:scale-95 shadow-sm"
            >
              <WhatsAppIcon className="w-5 h-5 fill-current" />
            </a>

            <a
              href={igUrl}
              target="_blank"
              rel="noopener noreferrer"
              aria-label="Instagram"
              title="Instagram @tra__studio"
              className="w-11 h-11 rounded-full bg-zinc-100 dark:bg-zinc-900 border border-zinc-200 dark:border-zinc-800 flex items-center justify-center text-zinc-700 dark:text-zinc-300 hover:text-studio-red hover:border-studio-red/60 transition-all duration-200 active:scale-95 shadow-sm"
            >
              <Instagram className="w-5 h-5" />
            </a>
          </div>
        </div>
      )}
    </header>
  );
};
