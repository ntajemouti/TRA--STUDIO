import React, { createContext, useContext, useState, useEffect, ReactNode } from 'react';

export type Theme = 'dark' | 'light';
export type Language = 'fr' | 'en';

interface ThemeLanguageContextType {
  theme: Theme;
  language: Language;
  isDark: boolean;
  isRTL: boolean;
  toggleTheme: () => void;
  setTheme: (theme: Theme) => void;
  toggleLanguage: () => void;
  setLanguage: (lang: Language) => void;
  t: (section: string, key: string) => string;
}

export const TRANSLATIONS = {
  fr: {
    nav: {
      accueil: 'Accueil',
      univers: "L'Univers",
      references: 'Références',
      services: 'Services',
      reels: 'Reels',
      about: 'À propos',
      contact: 'Contact',
      book_now: 'Je réserve',
      theme_light: 'Mode clair',
      theme_dark: 'Mode sombre',
      lang_fr: 'Français',
      lang_en: 'English',
    },
    hero: {
      eyebrow: 'STUDIO AUDIOVISUEL 4K • PODCAST • MARKETING DIGITAL — TÉMARA & RABAT',
      title_line1: 'VOTRE PROCHAINE',
      title_line2: 'GRANDE IDÉE PREND VIE ICI.',
      subtitle: "Agence de production, communication et marketing digital, nous disposons d'un studio audiovisuel d'exception à Témara. Plateaux insonorisés, captation multicam 4K et stratégies créatives sur-mesure pour propulser votre image de marque.",
      cta_book: 'Réserver une séance',
      cta_call: 'Appeler le studio',
      badge_hours: 'Disponibilités Lun - Sam • 10h à 18h',
      badge_quality: 'Caméras 4K & Son Broadcast',
      tab_video: 'Plateau Vidéo',
      tab_photo: 'Décor Vintage',
      mute_tooltip: 'Activer / couper le son',
    },
    spaces: {
      eyebrow: "L'UNIVERS TRA AGENCY",
      title_part1: 'Un espace, un studio.',
      title_part2: 'Mille possibilités.',
      description: "À Témara, TRA Agency allie la puissance d'un studio audiovisuel 4K à l'expertise d'une agence créative : tournages multicaméras, brand content, podcasts et stratégies de marketing digital pour sublimer votre marque.",
      cta: 'Découvrir nos prestations',
    },
    references: {
      badge: 'RÉFÉRENCES OFFICIELLES',
      title_part1: 'Ils ont choisi',
      title_part2: 'TRA Agency',
      subtitle: "Institutions publiques, marques de renom et créateurs d'impact qui nous font confiance.",
      hover_tip: 'Survolez un logo pour faire une pause',
    },
    services: {
      badge: 'NOS EXPERTISES',
      title: 'Nos Prestations & Formules',
      subtitle: 'Des prestations sur-mesure et prêtes à tourner, pensées pour sublimer vos productions vidéo, formats sociaux et créations de marque dans un cadre professionnel.',
      best_option: 'Recommandé',
      per_hour: 'Sur devis',
      book_button: 'Je réserve',
      included: 'Inclus',
      not_included: 'Non inclus',
    },
    reels: {
      badge: 'RÉALISATIONS DU STUDIO',
      title_part1: 'Des formats percutants',
      title_part2: 'produits au studio',
      subtitle: "Explorez une sélection de vidéos verticales et formats courts réalisés dans nos studios. Inspirez-vous et confiez-nous la production de vos prochains contenus.",
      scroll_hint: 'Faites défiler pour explorer nos réalisations',
    },
    instagram: {
      badge: 'COMMUNAUTÉ & COULISSES',
      title_part1: 'Rejoignez-nous sur',
      title_part2: 'Instagram',
      subtitle: "Plongez dans les coulisses de nos tournages, découvrez nos configurations d'éclairage et suivez l'ambiance quotidienne chez TRA Studio.",
      cta: 'Nous suivre sur Instagram',
    },
    experience: {
      badge: 'POURQUOI TRA STUDIO',
      title: 'Pourquoi choisir TRA Studio ?',
      subtitle: "Trois piliers fondamentaux conçus pour offrir à vos productions une signature visuelle, acoustique et technique irréprochable.",
      chapter1_title: "Une isolation acoustique feutrée où chaque voix trouve sa pureté.",
      chapter1_desc: "Conçu spécifiquement pour l'enregistrement d'émissions, talk-shows et interviews haut de gamme, notre plateau insonorisé neutralise toute réverbération parasite. Équipé de microphones broadcast et baigné d'une lumière chaude, chaque échange se déroule dans une atmosphère intimiste propice à la spontanéité.",
      chapter1_spec1: 'Traitement acoustique professionnel',
      chapter1_spec2: 'Microphones broadcast haute fidélité',
      chapter1_spec3: 'Éclairage feutré et chaleureux',
      chapter2_title: "Une scénographie visuelle pensée pour capter l'attention.",
      chapter2_desc: "Des formats courts dynamiques pour les réseaux sociaux aux capsules institutionnelles, nos caméras 4K grand capteur et notre éclairage Godox modulable sculptent chaque plan avec une précision chirurgicale. Du cyclorama épuré aux décors thématiques, votre identité visuelle s'exprime sans compromis.",
      chapter2_spec1: 'Captation multicaméra 4K grand capteur',
      chapter2_spec2: 'Projecteurs cinéma Godox à lumière modelée',
      chapter2_spec3: 'Cyclorama blanc & décors modulables',
      chapter3_title: "Un accompagnement millimétré et des rushs prêts à l'emploi.",
      chapter3_desc: "De la régie de monitoring en direct aux postes de montage dédiés, notre assistance technique veille en direct sur le calibrage sonore, l'étalonnage et le cadrage. À la fin de chaque séance, repartez sans attendre avec l'intégralité de vos fichiers haute résolution bruts ou montés.",
      chapter3_spec1: 'Monitoring son et image en direct',
      chapter3_spec2: 'Remise instantanée des fichiers haute résolution',
      chapter3_spec3: 'Assistance technique continue pendant le tournage',
    },
    faq: {
      badge: 'QUESTIONS & RÉPONSES',
      title: 'Questions Fréquentes',
      subtitle: 'Tout ce que vous devez savoir pour préparer sereinement votre projet chez TRA Agency.',
      contact_btn: 'Poser une question sur WhatsApp',
    },
    footer: {
      tagline: 'Agence créative & studio de production à Témara • Tournages multicam 4K, marketing digital, formats reels et shootings photo.',
      address_title: 'Notre Adresse',
      address: 'Hay Al Alaouiyine, Boulevard Hassan II, Imm. B, 1er Étage, Témara',
      hours_title: 'Horaires d’ouverture',
      hours: 'Lundi au Samedi : 10h00 - 18h00',
      contact_title: 'Contact Direct',
      itinerary: 'Obtenir l’itinéraire sur Google Maps',
      rights: '© 2026 TRA Agency. Tous droits réservés.',
    },
    booking_modal: {
      title: 'Planifiez votre séance',
      subtitle: 'Choisissez votre prestation, votre date et votre horaire en quelques clics.',
      service_label: 'Prestation souhaitée',
      duration_label: 'Durée de la séance',
      date_label: 'Date de votre séance',
      time_label: 'Heure de début souhaitée',
      name_label: 'Nom complet',
      name_placeholder: 'Ex: Mehdi Alaoui',
      phone_label: 'Numéro WhatsApp',
      phone_placeholder: 'Ex: 06 63 70 64 37',
      email_label: 'Adresse e-mail (facultatif)',
      email_placeholder: 'contact@exemple.com',
      notes_label: 'Précisions / Thématique du projet',
      notes_placeholder: 'Décrivez votre projet, nombre d’invités, besoins particuliers...',
      submit_btn: 'Confirmer la réservation sur WhatsApp',
      cancel_btn: 'Annuler',
      close: 'Fermer',
    },
  },
  en: {
    nav: {
      accueil: 'Home',
      univers: 'The Space',
      references: 'Clients',
      services: 'Services',
      reels: 'Reels',
      about: 'About',
      contact: 'Contact',
      book_now: 'Book Now',
      theme_light: 'Light mode',
      theme_dark: 'Dark mode',
      lang_fr: 'Français',
      lang_en: 'English',
    },
    hero: {
      eyebrow: '4K AUDIOVISUAL & PODCAST STUDIO • DIGITAL MARKETING — TÉMARA & RABAT',
      title_line1: 'WHERE BOLD IDEAS',
      title_line2: 'COME TO LIFE.',
      subtitle: 'A full-service production, communication, and digital marketing agency with a state-of-the-art audiovisual studio in Témara. Acoustically treated sets, 4K multicam recording, and tailored creative strategies to elevate your brand.',
      cta_book: 'Make a Reservation',
      cta_call: 'Call Studio',
      badge_hours: 'Available Mon - Sat • 10am to 6pm',
      badge_quality: '4K Multi-Cam & Broadcast Audio',
      tab_video: '4K Studio Set',
      tab_photo: 'Vintage Decor',
      mute_tooltip: 'Toggle audio',
    },
    spaces: {
      eyebrow: 'THE TRA AGENCY EXPERIENCE',
      title_part1: 'One space, one studio.',
      title_part2: 'Endless possibilities.',
      description: 'Based in Témara, TRA Agency combines the power of a 4K production studio with full-service creative agency expertise: multicam filming, brand content, podcasts, and digital marketing strategies to elevate your brand.',
      cta: 'Explore Services',
    },
    references: {
      badge: 'OFFICIAL REFERENCES',
      title_part1: 'They Choose',
      title_part2: 'TRA Agency',
      subtitle: 'Leading brands, public institutions, and visionary creators who produce with us.',
      hover_tip: 'Hover over any logo to pause',
    },
    services: {
      badge: 'OUR EXPERTISE',
      title: 'Our Services & Packages',
      subtitle: 'Tailored production packages designed to elevate your video campaigns, social content, and brand projects in a professional soundproofed environment.',
      best_option: 'Recommended',
      per_hour: 'Custom Quote',
      book_button: 'Book Now',
      included: 'Included',
      not_included: 'Not included',
    },
    reels: {
      badge: 'STUDIO PRODUCTIONS',
      title_part1: 'High-Impact Videos',
      title_part2: 'Created by Our Clients',
      subtitle: 'Explore vertical short-form videos and branded reels produced on our studio sets. Get inspired and let us bring your content vision to life.',
      scroll_hint: 'Scroll to explore our featured productions',
    },
    instagram: {
      badge: 'COMMUNITY & BEHIND THE SCENES',
      title_part1: 'Follow Our Journey on',
      title_part2: 'Instagram',
      subtitle: 'Go behind the scenes of our video shoots, discover new lighting configurations, and feel the creative pulse at TRA Studio.',
      cta: 'Follow @tra__studio',
    },
    experience: {
      badge: 'WHY TRA STUDIO',
      title: 'Why Choose TRA Studio?',
      subtitle: 'Three core pillars engineered to provide your productions with flawless visual, acoustic, and technical excellence.',
      chapter1_title: 'Pristine acoustic isolation where every voice sounds crystal clear.',
      chapter1_desc: 'Engineered specifically for brand shows, talk formats, and executive interviews, our soundproofed studio neutralizes unwanted room reflections and ambient noise. Equipped with broadcast microphones and warm atmospheric lighting, every conversation unfolds naturally.',
      chapter1_spec1: 'Professional sound treatment & acoustic dampening',
      chapter1_spec2: 'Industry-standard broadcast microphones',
      chapter1_spec3: 'Warm, refined atmospheric lighting',
      chapter2_title: 'Cinematic visual staging crafted to command audience attention.',
      chapter2_desc: 'From fast-paced social media reels to corporate interviews and editorial photoshoots, our large-sensor 4K cameras and versatile Godox studio lights sculpt every angle with cinematic precision. From seamless white cyclorama to themed vintage sets, your visual identity shines.',
      chapter2_spec1: 'Multi-camera 4K large-sensor capture',
      chapter2_spec2: 'Calibrated Godox studio lighting',
      chapter2_spec3: 'White cyclorama & modular sets',
      chapter3_title: 'Precision technical direction and immediate file delivery.',
      chapter3_desc: 'From live multi-view monitor consoles to dedicated editing suites, our technicians supervise audio levels, color calibration, and framing in real time. At the end of your session, take home all raw or edited high-resolution files immediately.',
      chapter3_spec1: 'Real-time audio & multi-camera monitoring',
      chapter3_spec2: 'Instant delivery of 4K raw and master files',
      chapter3_spec3: 'Continuous on-set technical assistance',
    },
    faq: {
      badge: 'QUESTIONS & ANSWERS',
      title: 'Frequently Asked Questions',
      subtitle: 'Everything you need to know to prepare and make the most of your project at TRA Agency.',
      contact_btn: 'Chat with Us on WhatsApp',
    },
    footer: {
      tagline: 'Premier creative agency & production studio in Témara • 4K multi-cam filming, digital marketing, reels, and photoshoots.',
      address_title: 'Studio Address',
      address: 'Hay Al Alaouiyine, Hassan II Boulevard, Building B, 1st Floor, Témara',
      hours_title: 'Operating Hours',
      hours: 'Monday to Saturday: 10:00 AM - 6:00 PM',
      contact_title: 'Direct Contact',
      itinerary: 'Get Directions on Google Maps',
      rights: '© 2026 TRA Agency. All rights reserved.',
    },
    booking_modal: {
      title: 'Book Your Studio Session',
      subtitle: 'Select your preferred service, date, and time slot in just a few clicks.',
      service_label: 'Requested Service',
      duration_label: 'Session Duration',
      date_label: 'Desired Date',
      time_label: 'Preferred Start Time',
      name_label: 'Full Name',
      name_placeholder: 'e.g., Tariq Bennani',
      phone_label: 'WhatsApp Number',
      phone_placeholder: 'e.g., +212 6 60 71 99 68',
      email_label: 'Email Address (optional)',
      email_placeholder: 'contact@example.com',
      notes_label: 'Project Details / Special Requests',
      notes_placeholder: 'Tell us about your project, guest count, or technical requirements...',
      submit_btn: 'Confirm Booking via WhatsApp',
      cancel_btn: 'Cancel',
      close: 'Close',
    },
  },
};

const ThemeLanguageContext = createContext<ThemeLanguageContextType | undefined>(undefined);

export const ThemeLanguageProvider: React.FC<{ children: ReactNode }> = ({ children }) => {
  const [theme, setThemeState] = useState<Theme>(() => {
    try {
      const saved = localStorage.getItem('tra_theme');
      if (saved === 'light' || saved === 'dark') return saved;
      return 'dark';
    } catch {
      return 'dark';
    }
  });

  const [language, setLanguageState] = useState<Language>(() => {
    try {
      const saved = localStorage.getItem('tra_lang');
      if (saved === 'fr' || saved === 'en') return saved;
      return 'fr';
    } catch {
      return 'fr';
    }
  });

  // Apply theme class to document element
  useEffect(() => {
    const root = document.documentElement;
    if (theme === 'dark') {
      root.classList.add('dark');
    } else {
      root.classList.remove('dark');
    }
    try {
      localStorage.setItem('tra_theme', theme);
    } catch {}
  }, [theme]);

  // Apply language and direction to document element (both French and English are LTR)
  useEffect(() => {
    const root = document.documentElement;
    root.setAttribute('lang', language);
    root.setAttribute('dir', 'ltr');
    document.title =
      language === 'en'
        ? 'TRA Agency — 4K Audiovisual, Podcast Studio & Digital Marketing | Témara, Rabat'
        : 'TRA Agency — Studio Audiovisuel, Podcast & Marketing Digital | Témara, Rabat';
    try {
      localStorage.setItem('tra_lang', language);
    } catch {}
  }, [language]);

  const toggleTheme = () => {
    setThemeState((prev) => (prev === 'dark' ? 'light' : 'dark'));
  };

  const setTheme = (newTheme: Theme) => {
    setThemeState(newTheme);
  };

  const toggleLanguage = () => {
    setLanguageState((prev) => (prev === 'fr' ? 'en' : 'fr'));
  };

  const setLanguage = (newLang: Language) => {
    setLanguageState(newLang);
  };

  const t = (section: string, key: string): string => {
    const langDict = TRANSLATIONS[language] as any;
    if (langDict && langDict[section] && langDict[section][key]) {
      return langDict[section][key];
    }
    const fallbackDict = TRANSLATIONS.fr as any;
    if (fallbackDict && fallbackDict[section] && fallbackDict[section][key]) {
      return fallbackDict[section][key];
    }
    return key;
  };

  const value: ThemeLanguageContextType = {
    theme,
    language,
    isDark: theme === 'dark',
    isRTL: false,
    toggleTheme,
    setTheme,
    toggleLanguage,
    setLanguage,
    t,
  };

  return (
    <ThemeLanguageContext.Provider value={value}>
      {children}
    </ThemeLanguageContext.Provider>
  );
};

export const useThemeLanguage = (): ThemeLanguageContextType => {
  const context = useContext(ThemeLanguageContext);
  if (!context) {
    throw new Error('useThemeLanguage must be used within a ThemeLanguageProvider');
  }
  return context;
};
