import React, { createContext, useContext, useState, useEffect, ReactNode } from 'react';

export type Theme = 'dark' | 'light';
export type Language = 'fr' | 'ar';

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
      lang_ar: 'العربية',
    },
    hero: {
      eyebrow: 'PODCAST // REELS // YOUTUBE VIDEO',
      title_line1: 'VOTRE PROCHAINE',
      title_line2: 'IDÉE FORTE COMMENCE ICI.',
      subtitle: "Studio créatif d'exception à Témara pour donner vie à vos projets audio, vidéo et photo.",
      cta_book: 'Réserver une séance',
      cta_call: 'Appeler le studio',
      badge_hours: 'Disponibilités Lun - Sam • 10h à 18h',
      badge_quality: 'Caméras 4K & Son Broadcast',
    },
    spaces: {
      eyebrow: "L'UNIVERS TRA STUDIO",
      title_part1: 'Un espace.',
      title_part2: 'Mille possibilités.',
      description: "À Témara, TRA Studio met à votre disposition des décors et plateaux immersifs pensés pour vos podcasts, interviews d’experts et formats vidéo réseaux sociaux. Un cadre insonorisé et prêt à tourner avec micros Shure broadcast, caméras 4K et éclairages cinéma calibrés.",
      cta: 'Découvrir nos formules',
    },
    references: {
      badge: 'TRA Studio • Références & Partenaires',
      title_part1: 'Ils font confiance à',
      title_part2: 'TRA Studio',
      subtitle: "Grandes marques, institutions publiques, groupes d'envergure et créateurs ambitieux qui ont choisi nos plateaux et notre expertise audiovisuelle à Témara.",
      hover_tip: 'Survolez un logo pour faire une pause',
    },
    services: {
      badge: 'TARIFS TRANSPARENTS',
      title: 'Choisissez votre prestation',
      subtitle: 'Des formules transparentes et prêtes à tourner, conçues pour sublimer vos podcasts, interviews et créations vidéo dans un cadre professionnel insonorisé.',
      best_option: 'Meilleur Option',
      per_hour: 'Dhs / par heure',
      book_button: 'Réservez',
      included: 'Inclus',
      not_included: 'Non inclus',
    },
    reels: {
      badge: 'TRA STUDIO EN ACTION',
      title_part1: 'Des reels et vidéos',
      title_part2: 'de nos clients',
      subtitle: 'Explorez les vidéos produites dans nos studios et découvrez ce que nos clients ont créé avec notre expertise. Inspirez-vous et laissez-nous sublimer vos projets !',
      scroll_hint: 'Faites défiler pour explorer nos 17 réalisations',
    },
    instagram: {
      badge: 'SUIVEZ NOS COULISSES',
      title_part1: 'Sur notre compte',
      title_part2: 'Instagram',
      subtitle: "Plongez dans les coulisses des tournages, les shootings et l'ambiance quotidienne chez TRA Studio.",
      cta: 'Nous suivre sur Instagram',
    },
    experience: {
      badge: 'POURQUOI TRA STUDIO',
      title: "L'excellence technique au service de votre image",
      subtitle: "Un studio complet pensé dans les moindres détails pour vous offrir le confort, la précision et la qualité visuelle d'une production haut de gamme.",
      chapter1_title: "L'espace acoustique où chaque voix trouve sa pureté.",
      chapter1_desc: "Conçu spécifiquement pour l'enregistrement de podcasts, talk-shows et interviews haut de gamme, notre plateau insonorisé neutralise toute réverbération parasite. Équipé de microphones broadcast de référence et baigné d'une lumière chaude et feutrée, chaque échange se déroule dans une atmosphère intimiste et propice à la spontanéité.",
      chapter1_spec1: 'Traitement acoustique feutré',
      chapter1_spec2: 'Micros broadcast Shure SM7B',
      chapter1_spec3: 'Ambiance lumineuse chaleureuse',
      chapter2_title: "Une scénographie visuelle pensée pour capter l'attention.",
      chapter2_desc: "Des formats courts percutants pour les réseaux sociaux aux capsules de marque et shootings éditoriaux, nos caméras 4K grand capteur et notre éclairage Godox modulable sculptent chaque plan avec une précision chirurgicale. Du cyclorama blanc épuré aux décors thématiques, votre identité visuelle s'exprime sans compromis.",
      chapter2_spec1: 'Captation multicaméra 4K',
      chapter2_spec2: 'Projecteurs Godox à lumière modelée',
      chapter2_spec3: 'Cyclorama & décors modulables',
      chapter3_title: "Un accompagnement millimétré et des rushs prêts à l'emploi.",
      chapter3_desc: "De la régie de monitoring aux postes de montage dédiés, notre assistance technique veille en direct sur le calibrage sonore, l'étalonnage et le cadrage. À la fin de chaque séance, repartez sans attendre avec l'intégralité de vos fichiers haute résolution bruts ou montés, immédiatement exploitables pour vos diffusions.",
      chapter3_spec1: 'Monitoring son & image en direct',
      chapter3_spec2: 'Livraison instantanée des rushs',
      chapter3_spec3: 'Assistance technique continue',
    },
    faq: {
      badge: 'QUESTIONS & RÉPONSES',
      title: 'Questions Fréquentes',
      subtitle: 'Tout ce que vous devez savoir pour préparer votre venue et votre session chez TRA Studio.',
      contact_btn: 'Poser une question sur WhatsApp',
    },
    footer: {
      tagline: 'Studio créatif de référence à Témara • Podcasts, tournages 4K, reels et shootings photo.',
      address_title: 'Notre Adresse',
      address: 'Hay Al Alaouiyine, Boulevard Hassan II, Imm. B, 1er Étage, Témara',
      hours_title: 'Horaires d’ouverture',
      hours: 'Lundi au Samedi : 10h00 - 18h00',
      contact_title: 'Contact Direct',
      itinerary: 'Obtenir l’itinéraire Google Maps',
      rights: '© 2026 TRA Studio. Tous droits réservés.',
    },
    booking_modal: {
      title: 'Réserver une séance',
      subtitle: 'Choisissez votre prestation et vos créneaux en direct',
      service_label: 'Service souhaité',
      duration_label: 'Durée de la séance',
      date_label: 'Date souhaitée',
      time_label: 'Heure de début',
      name_label: 'Nom complet',
      name_placeholder: 'Ex: Mehdi Alaoui',
      phone_label: 'Numéro WhatsApp',
      phone_placeholder: 'Ex: 06 12 34 56 78',
      email_label: 'Email (optionnel)',
      email_placeholder: 'Ex: contact@email.com',
      notes_label: 'Message ou besoins spécifiques',
      notes_placeholder: 'Décrivez votre projet, nombre d’invités, etc.',
      submit_btn: 'Confirmer la réservation sur WhatsApp',
      close: 'Fermer',
    },
  },
  ar: {
    nav: {
      accueil: 'الرئيسية',
      univers: 'عالمنا',
      references: 'شركاؤنا',
      services: 'خدماتنا',
      reels: 'الفيديوهات',
      about: 'من نحن',
      contact: 'تواصل معنا',
      book_now: 'احجز الآن',
      theme_light: 'الوضع النهاري',
      theme_dark: 'الوضع الليلي',
      lang_fr: 'Français',
      lang_ar: 'العربية',
    },
    hero: {
      eyebrow: 'بودكاست // ريلز // فيديوهات يوتيوب',
      title_line1: 'فكرتك القادمة',
      title_line2: 'تبدأ هنا بأعلى احترافية.',
      subtitle: 'استوديو إبداعي متكامل في تمارة لتجسيد مشاريعكم الصوتية والمرئية والفوتوغرافية بأعلى معايير الجودة والتصوير السينمائي.',
      cta_book: 'احجز جلستك الآن',
      cta_call: 'اتصل بالاستوديو',
      badge_hours: 'متاح من الإثنين إلى السبت • 10:00 إلى 18:00',
      badge_quality: 'كاميرات 4K وصوت برودكاست احترافي',
    },
    spaces: {
      eyebrow: 'عالم استوديو TRA',
      title_part1: 'مساحة واحدة.',
      title_part2: 'إمكانيات لا محدودة.',
      description: 'في تمارة، يضع استوديو TRA رهن إشارتكم بلاطوهات وديكورات مجهزة بالكامل لتسجيل البودكاست، الحوارات وصناعة محتوى منصات التواصل. فضاء معزول صوتياً وجاهز للتصوير مع ميكروفونات Shure الاحترافية، كاميرات 4K وإضاءة سينمائية متطورة.',
      cta: 'اكتشف باقاتنا',
    },
    references: {
      badge: 'استوديو TRA • شركاء النجاح والماركات',
      title_part1: 'موضع ثقة كبرى العلامات في',
      title_part2: 'استوديو TRA',
      subtitle: 'كبرى الشركات والمؤسسات الوطنية والمبدعون الذين اختاروا استوديوهاتنا وخبرتنا في الإنتاج السمعي البصري بتمارة.',
      hover_tip: 'مرر الفأرة فوق أي شعار للتوقف',
    },
    services: {
      badge: 'أسعار واضحة وباقات شاملة',
      title: 'اختر الباقة المناسبة لمشروعك',
      subtitle: 'عروض واضحة وشاملة مصممة لإنجاح البودكاست والحوارات وإنتاج المحتوى داخل فضاء احترافي معزول صوتياً.',
      best_option: 'الخيار الأفضل',
      per_hour: 'درهم / للساعة',
      book_button: 'احجز الآن',
      included: 'متضمن',
      not_included: 'غير متضمن',
    },
    reels: {
      badge: 'أعمالنا على أرض الواقع',
      title_part1: 'فيديوهات وريلز',
      title_part2: 'لأبرز عملائنا',
      subtitle: 'اكتشف نماذج من الفيديوهات التي تم تصويرها في استوديوهاتنا. استلهم أفكارك ودعنا نرتقي بمحتواك إلى المستوى الاحترافي المطلوب!',
      scroll_hint: 'اسحب يميناً ويساراً لاستكشاف أعمالنا الحصرية الـ 17',
    },
    instagram: {
      badge: 'كواليس الاستوديو',
      title_part1: 'تابعونا على حسابنا',
      title_part2: 'إنستغرام',
      subtitle: 'اكتشف كواليس التصوير، الجلسات الحوارية، جلسات الفوتوشوت والأجواء الإبداعية اليومية في استوديو TRA.',
      cta: 'متابعتنا على إنستغرام',
    },
    experience: {
      badge: 'لماذا تختار استوديو TRA',
      title: 'التميز التقني في خدمة صورتك وهويتك',
      subtitle: 'استوديو متكامل مصمم بأدق التفاصيل ليمنحك الراحة، الدقة والجودة البصرية لإنتاج راقٍ واحترافي.',
      chapter1_title: 'فضاء صوتي معزول يمنح صوتك نقاءً وصفاءً استثنائياً.',
      chapter1_desc: 'صُمم خصيصاً لتسجيل البودكاست، البرامج الحوارية واللقاءات الراقية. فضاء معزول صوتياً يمتص أي صدى غير مرغوب فيه، مجهز بميكروفونات إذاعية عالمية وإضاءة دافئة لتسجيل عفوي واحترافي.',
      chapter1_spec1: 'عزل صوتي فندقي دقيق',
      chapter1_spec2: 'ميكروفونات Shure SM7B الإذاعية',
      chapter1_spec3: 'إضاءة دافئة وديكور كلاسيكي راقٍ',
      chapter2_title: 'إخراج بصري وإضاءة سينمائية تجذب انتباه الجمهور.',
      chapter2_desc: 'من الفيديوهات القصيرة لمنصات التواصل إلى المحتوى المؤسساتي والجلسات الفوتوغرافية، كاميراتنا بدقة 4K وإضاءة Godox السينمائية تمنح كل لقطة جمالية استثنائية تعزز هويتك البصرية.',
      chapter2_spec1: 'تصوير متعدد الزوايا بدقة 4K',
      chapter2_spec2: 'إضاءة Godox سينمائية متطورة',
      chapter2_spec3: 'سيكلوراما بيضاء وديكورات متغيرة',
      chapter3_title: 'مواكبة تقنية دقيقة وتسليم فوري للملفات.',
      chapter3_desc: 'من غرفة المراقبة إلى محطات المونتاج، يواكبك فريقنا التقني لضبط الصوت والإضاءة والتأطير مباشرة. وفي نهاية الجلسة، تحصل على ملفاتك بدقة فائقة وجاهزة للنشر فوراً.',
      chapter3_spec1: 'مراقبة صوت وصورة مباشرة',
      chapter3_spec2: 'تسليم فوري للملفات الخام',
      chapter3_spec3: 'مواكبة تقنية طيلة فترة التصوير',
    },
    faq: {
      badge: 'الأسئلة والأجوبة',
      title: 'الأسئلة الأكثر شيوعاً',
      subtitle: 'كل ما تحتاج معرفته للتحضير لجلسة التصوير والتسجيل في استوديو TRA.',
      contact_btn: 'طرح سؤال آخر عبر واتساب',
    },
    footer: {
      tagline: 'الاستوديو الإبداعي المرجعي بتمارة • بودكاست، تصوير 4K، ريلز وجلسات تصوير فوتوغرافي.',
      address_title: 'عنوان الاستوديو',
      address: 'حي العلويين، شارع الحسن الثاني، عمارة ب، الطابق الأول، تمارة',
      hours_title: 'أوقات العمل',
      hours: 'من الإثنين إلى السبت : 10:00 - 18:00',
      contact_title: 'التواصل المباشر',
      itinerary: 'فتح المسار على خرائط جوجل',
      rights: '© 2026 استوديو TRA. جميع الحقوق محفوظة.',
    },
    booking_modal: {
      title: 'حجز جلسة في الاستوديو',
      subtitle: 'حدد الخدمة والوقت المناسب لك بكل سهولة',
      service_label: 'نوع الخدمة المطلوبة',
      duration_label: 'مدة الجلسة',
      date_label: 'تاريخ الحجز',
      time_label: 'ساعة البدء',
      name_label: 'الاسم الكامل',
      name_placeholder: 'مثال: مهدي العلوي',
      phone_label: 'رقم الهاتف (واتساب)',
      phone_placeholder: 'مثال: 06 12 34 56 78',
      email_label: 'البريد الإلكتروني (اختياري)',
      email_placeholder: 'مثال: contact@email.com',
      notes_label: 'تفاصيل المشروع أو متطلبات خاصة',
      notes_placeholder: 'صف مشروعك، عدد الضيوف، وغيرها...',
      submit_btn: 'تأكيد الحجز عبر واتساب',
      close: 'إغلاق',
    },
  },
};

const ThemeLanguageContext = createContext<ThemeLanguageContextType | undefined>(undefined);

export const ThemeLanguageProvider: React.FC<{ children: ReactNode }> = ({ children }) => {
  const [theme, setThemeState] = useState<Theme>(() => {
    try {
      const saved = localStorage.getItem('tra_theme');
      if (saved === 'light' || saved === 'dark') return saved;
      // Default to dark mode for studio cinematic branding
      return 'dark';
    } catch {
      return 'dark';
    }
  });

  const [language, setLanguageState] = useState<Language>(() => {
    try {
      const saved = localStorage.getItem('tra_lang');
      if (saved === 'fr' || saved === 'ar') return saved;
      return 'fr';
    } catch {
      return 'fr';
    }
  });

  // Apply theme to document element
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

  // Apply language and direction to document element
  useEffect(() => {
    const root = document.documentElement;
    root.setAttribute('lang', language);
    root.setAttribute('dir', language === 'ar' ? 'rtl' : 'ltr');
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
    setLanguageState((prev) => (prev === 'fr' ? 'ar' : 'fr'));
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
    isRTL: language === 'ar',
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
