import React, { useState, useCallback } from 'react';
import { StudioPackage, StudioSettings } from './types';
import { getPackages, getSettings } from './data/storage';
import { Header } from './components/ui/Header';
import { Footer } from './components/ui/Footer';
import { ScrollProgressBar } from './components/ui/ScrollProgressBar';
import { StudioPreloader } from './components/ui/StudioPreloader';
import { HeroSection } from './components/showcase/HeroSection';
import { StudioSpacesSection } from './components/showcase/StudioSpacesSection';
import { Step2Package } from './components/client/Step2Package';
import { ClientReelsSection } from './components/showcase/ClientReelsSection';
import { ReferencesSection } from './components/showcase/ReferencesSection';
import { InstagramSection } from './components/showcase/InstagramSection';
import { ExperienceSection } from './components/showcase/ExperienceSection';
import { FaqSection } from './components/showcase/FaqSection';
import { StudioBookingModal } from './components/client/StudioBookingModal';
import { ThemeLanguageProvider } from './context/ThemeLanguageContext';
import { StudioBackgroundAnimation } from './components/ui/StudioBackgroundAnimation';
import { CustomCursor } from './components/ui/CustomCursor';

function MainAppContent() {
  // Static Studio Data States
  const [packages] = useState<StudioPackage[]>(() => getPackages());
  const [settings] = useState<StudioSettings>(() => getSettings());

  // Cinema Preloader & Hero Video Readiness
  const [isHeroVideoReady, setIsHeroVideoReady] = useState(false);
  const [isPreloaderActive, setIsPreloaderActive] = useState(true);

  const handleHeroVideoReady = useCallback(() => {
    setIsHeroVideoReady(true);
  }, []);

  const handlePreloaderFinished = useCallback(() => {
    setIsPreloaderActive(false);
  }, []);

  // Direct Frontend Booking Modal State
  const [isBookingModalOpen, setIsBookingModalOpen] = useState(false);
  const [selectedServiceForModal, setSelectedServiceForModal] = useState<string | null>(null);

  // Trigger Booking Modal
  const handleOpenBooking = (serviceName?: string) => {
    setSelectedServiceForModal(serviceName || null);
    setIsBookingModalOpen(true);
  };

  const handleCloseBooking = () => {
    setIsBookingModalOpen(false);
  };

  const handleScrollTo = (targetId: string) => {
    const el = document.getElementById(targetId);
    if (el) {
      el.scrollIntoView({ behavior: 'smooth' });
    }
  };

  return (
    <div className="min-h-screen bg-studio-bg text-zinc-900 dark:text-zinc-100 flex flex-col selection:bg-studio-red selection:text-white transition-colors duration-250 relative overflow-x-clip">
      {/* Cinema Animated TRA Studio Preloader (SEO-safe overlay while hero & visuals load) */}
      <StudioPreloader
        isHeroVideoReady={isHeroVideoReady}
        onFinished={handlePreloaderFinished}
      />

      {/* Custom Studio Viewfinder Cursor */}
      <CustomCursor />

      {/* Dynamic Ambient Studio Background Animation (Paused during preloader for zero startup jank) */}
      <StudioBackgroundAnimation paused={isPreloaderActive} />

      {/* Real-time Interactive Scroll Progress Bar */}
      <ScrollProgressBar />

      {/* 1. Header Navigation */}
      <Header
        settings={settings}
        onStartBooking={() => handleScrollTo('services')}
      />

      {/* Main Public Website Sections */}
      <main className="flex-1 w-full flex flex-col items-center justify-start relative z-10">
        {/* 1. Hero Showcase (Full Width Edge-to-Edge, Flush with Header) */}
        <div id="hero" className="w-full">
          <HeroSection
            settings={settings}
            onStartBooking={() => handleScrollTo('services')}
            onExploreStudios={() => handleScrollTo('univers')}
            onVideoReady={handleHeroVideoReady}
          />
        </div>

        <div className="w-full">

          {/* 2. “Our Studio Spaces” Section */}
          <StudioSpacesSection
            onExploreSpaces={() => handleScrollTo('services')}
            onExploreServices={() => handleScrollTo('services')}
          />

          {/* 3. Client References & Brand Partners (Positioned BEFORE Services as requested) */}
          <div className="w-full">
            <ReferencesSection />
          </div>

          {/* 4. Studio Services Section */}
          <section id="services" className="py-12 sm:py-16 bg-transparent scroll-mt-20 transition-colors duration-250">
            <div id="catalogue" className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
              <Step2Package
                packages={packages}
                onSelectService={(serviceName) => handleOpenBooking(serviceName)}
              />
            </div>
          </section>

          {/* 5. Client Reels & Authentic TRA Videos */}
          <div>
            <ClientReelsSection
              onStartBooking={() => handleOpenBooking('srv-audiovisual-production')}
            />
          </div>

          {/* 6. Instagram Feed 8 Posts */}
          <div>
            <InstagramSection settings={settings} />
          </div>

          {/* 7. Studio Experience */}
          <div id="a-propos" className="scroll-mt-20">
            <ExperienceSection />
          </div>

          {/* 8. Frequently Asked Questions */}
          <div>
            <FaqSection onStartBooking={() => handleScrollTo('services')} />
          </div>

        </div>
      </main>

      {/* 9. Modern Editorial Footer with verified location and studio details */}
      <Footer
        settings={settings}
        onSelectService={(serviceName) => handleOpenBooking(serviceName)}
        onStartBooking={() => handleScrollTo('services')}
      />

      {/* 10. Direct Frontend-Only Booking Modal (Connected to WhatsApp) */}
      <StudioBookingModal
        isOpen={isBookingModalOpen}
        onClose={handleCloseBooking}
        settings={settings}
        packages={packages}
        initialService={selectedServiceForModal}
      />
    </div>
  );
}

export function App() {
  return (
    <ThemeLanguageProvider>
      <MainAppContent />
    </ThemeLanguageProvider>
  );
}

export default App;
