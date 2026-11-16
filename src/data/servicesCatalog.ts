export interface SubServiceItem {
  id: string;
  nameFr: string;
  nameEn: string;
  descFr: string;
  descEn: string;
  tags?: string[];
}

export interface StudioServiceItem {
  id: string;
  number: string;
  nameFr: string;
  nameEn: string;
  taglineFr: string;
  taglineEn: string;
  categoryFr: string;
  categoryEn: string;
  badgeFr?: string;
  badgeEn?: string;
  popular?: boolean;
  accent: 'blue' | 'emerald' | 'red' | 'amber';
  subServices: SubServiceItem[];
  equipmentFr: { text: string; included: boolean }[];
  equipmentEn: { text: string; included: boolean }[];
  deliverablesFr: { text: string; included: boolean }[];
  deliverablesEn: { text: string; included: boolean }[];
}

export const AGENCY_PILLARS: StudioServiceItem[] = [
  // 1. DIGITAL MARKETING & SOCIAL MEDIA
  {
    id: 'srv-digital-marketing',
    number: '01',
    nameFr: 'Digital Marketing & Social Media',
    nameEn: 'Digital Marketing & Social Media',
    categoryFr: 'Stratégie & Acquisition',
    categoryEn: 'Strategy & Acquisition',
    taglineFr: 'Stratégies d’acquisition data-driven, campagnes publicitaires à fort ROI et gestion dynamique de vos réseaux sociaux.',
    taglineEn: 'Data-driven acquisition strategies, high-ROI advertising campaigns, and dynamic social media growth.',
    badgeFr: 'Acquisition & Notoriété',
    badgeEn: 'Acquisition & Growth',
    popular: false,
    accent: 'blue',
    subServices: [
      {
        id: 'sub-digital-marketing',
        nameFr: 'Digital Marketing',
        nameEn: 'Digital Marketing',
        descFr: 'Campagnes publicitaires ciblées (Meta, Google, TikTok Ads), tunnels d’acquisition, référencement SEO/SEA, audit et optimisation de votre retour sur investissement.',
        descEn: 'Targeted advertising campaigns (Meta, Google, TikTok Ads), conversion funnels, SEO/SEA, audits, and ROI optimization.',
        tags: ['Meta Ads', 'Google Ads', 'SEO/SEA', 'Analytics', 'Funnel CRO'],
      },
      {
        id: 'sub-social-media',
        nameFr: 'Social Media Management',
        nameEn: 'Social Media Management',
        descFr: 'Gestion stratégique de vos comptes, calendrier éditorial mensuel, création de contenus engageants (carrousels, stories, posts) et animation de communauté.',
        descEn: 'Strategic account management, monthly editorial calendars, high-engagement content creation (carousels, stories, posts), and community management.',
        tags: ['Instagram', 'LinkedIn', 'TikTok', 'Copywriting', 'Planning éditorial'],
      },
    ],
    equipmentFr: [
      { text: 'Audit approfondi de votre écosystème digital et analyse concurrentielle.', included: true },
      { text: 'Mise en place des pixels de conversion et tracking analytique avancé.', included: true },
      { text: 'Calendrier éditorial mensuel et validation en amont de chaque publication.', included: true },
      { text: 'Création de visuels publicitaires et rédaction persuasive (copywriting).', included: true },
      { text: 'Stratège marketing et community manager dédiés à votre compte.', included: true },
    ],
    equipmentEn: [
      { text: 'In-depth audit of your digital ecosystem and competitor analysis.', included: true },
      { text: 'Setup of conversion tracking pixels and advanced analytics.', included: true },
      { text: 'Monthly editorial calendar with pre-publication approval workflows.', included: true },
      { text: 'Creative ad production and high-converting copywriting.', included: true },
      { text: 'Dedicated digital strategist and community manager.', included: true },
    ],
    deliverablesFr: [
      { text: 'Campagnes publicitaires optimisées pour l’acquisition de prospects et clients qualifiés.', included: true },
      { text: 'Tableau de bord interactif et reporting mensuel détaillé des performances (ROI, CPA, ROAS).', included: true },
      { text: 'Animation active de votre communauté et modération des interactions.', included: true },
      { text: 'Points stratégiques bi-mensuels d’alignement et d’optimisation continue.', included: true },
    ],
    deliverablesEn: [
      { text: 'Optimized advertising campaigns driving qualified leads and conversions.', included: true },
      { text: 'Interactive reporting dashboard with monthly ROI, CPA, and ROAS performance analytics.', included: true },
      { text: 'Active community engagement and prompt interaction moderation.', included: true },
      { text: 'Bi-monthly strategic syncs for iterative campaign refinement.', included: true },
    ],
  },

  // 2. WEB & GRAPHIC DESIGN
  {
    id: 'srv-web-graphic-design',
    number: '02',
    nameFr: 'Web & Graphic Design',
    nameEn: 'Web & Graphic Design',
    categoryFr: 'Design & Identité',
    categoryEn: 'Design & Identity',
    taglineFr: 'Conception de sites web sur-mesure ultra-rapides, identités visuelles remarquables et animations visuelles saisissantes.',
    taglineEn: 'Custom high-speed website design, distinctive brand visual identities, and striking motion graphics.',
    badgeFr: 'Design d’Excellence',
    badgeEn: 'Design Excellence',
    popular: false,
    accent: 'emerald',
    subServices: [
      {
        id: 'sub-web-design',
        nameFr: 'Web Design & Development',
        nameEn: 'Web Design & Development',
        descFr: 'Création de sites vitrines haut de gamme, boutiques e-commerce et applications web sur-mesure, pensées mobile-first avec une expérience UI/UX fluide.',
        descEn: 'Design and engineering of bespoke showcase sites, e-commerce stores, and custom web apps with responsive, mobile-first UI/UX.',
        tags: ['UI/UX Design', 'Next.js / React', 'E-Commerce', 'Responsive', 'Performance'],
      },
      {
        id: 'sub-graphic-branding',
        nameFr: 'Graphic Design & Branding',
        nameEn: 'Graphic Design & Branding',
        descFr: 'Identité visuelle de marque complète : logos iconiques, chartes graphiques, typographies, palettes de couleurs et déclinaisons print & digitales.',
        descEn: 'Comprehensive brand identity: iconic logos, complete brand guidelines, typography systems, color palettes, and print/digital assets.',
        tags: ['Logo Design', 'Charte Graphique', 'Brand Guidelines', 'Packaging', 'Vectoriel'],
      },
      {
        id: 'sub-motion-design',
        nameFr: 'Motion Design',
        nameEn: 'Motion Design',
        descFr: 'Animations graphiques 2D/3D captivantes, animations de logos, typographies cinétiques et habillages visuels dynamiques pour vos vidéos et pubs.',
        descEn: 'Engaging 2D/3D motion graphics, animated logo reveals, kinetic typography, and high-impact visual packaging for video campaigns.',
        tags: ['Animation 2D/3D', 'Logo Reveal', 'Kinetic Type', 'After Effects', 'Habillage'],
      },
    ],
    equipmentFr: [
      { text: 'Direction artistique senior dédiée à votre projet.', included: true },
      { text: 'Maquettage complet sous Figma avec prototypes interactifs testables.', included: true },
      { text: 'Développement moderne répondant aux meilleurs standards de vitesse et SEO.', included: true },
      { text: 'Fichiers sources vectoriels complets livrés sans restriction (SVG, AI, PDF, Figma).', included: true },
    ],
    equipmentEn: [
      { text: 'Senior art director assigned to your project.', included: true },
      { text: 'Full Figma prototyping with interactive testing workflows.', included: true },
      { text: 'Modern front-end engineering adhering to peak performance and SEO standards.', included: true },
      { text: 'Full vector source assets delivered without restrictions (SVG, AI, PDF, Figma).', included: true },
    ],
    deliverablesFr: [
      { text: 'Site web clé en main déployé, sécurisé et optimisé pour le référencement naturel (SEO).', included: true },
      { text: 'Brand Book complet avec toutes les règles d’utilisation de votre identité de marque.', included: true },
      { text: 'Packs d’assets motion design prêts à l’emploi pour vos campagnes publicitaires.', included: true },
      { text: 'Formation à la prise en main de votre interface et accompagnement technique.', included: true },
    ],
    deliverablesEn: [
      { text: 'Turnkey website deployed, secured, and optimized for search engine ranking (SEO).', included: true },
      { text: 'Comprehensive Brand Book defining all identity usage guidelines.', included: true },
      { text: 'Ready-to-use motion design packs for promotional campaigns.', included: true },
      { text: 'CMS training session and dedicated technical onboarding.', included: true },
    ],
  },

  // 3. AUDIOVISUAL PRODUCTION
  {
    id: 'srv-audiovisual-production',
    number: '03',
    nameFr: 'Audiovisual Production',
    nameEn: 'Audiovisual Production',
    categoryFr: 'Production Cinéma',
    categoryEn: 'Cinema Production',
    taglineFr: 'Production vidéo cinématographique, films publicitaires, contenus corporate, photographie et direction artistique.',
    taglineEn: 'Cinematic video production, commercial films, corporate brand stories, photography, and art direction.',
    badgeFr: '⚡ Pôle d’Excellence',
    badgeEn: '⚡ Flagship Pillar',
    popular: true,
    accent: 'red',
    subServices: [
      {
        id: 'sub-video-production',
        nameFr: 'Video Production',
        nameEn: 'Video Production',
        descFr: 'Tournages professionnels multicaméras 4K en studio ou sur le terrain, captation vidéo avec optiques cinéma, son broadcast et stabilisation.',
        descEn: 'Professional 4K multi-camera studio and on-location shoots with cinema lenses, broadcast sound, and motorized stabilization.',
        tags: ['Tournage 4K', 'Multicam', 'Optiques Cinéma', 'Son Broadcast', 'Lumière LED'],
      },
      {
        id: 'sub-commercial-films',
        nameFr: 'Commercial Films',
        nameEn: 'Commercial Films',
        descFr: 'Spots publicitaires créatifs conçus pour les réseaux sociaux, le web et la TV, avec une narration rythmée pour maximiser l’impact de marque.',
        descEn: 'Creative commercial ads built for social, web, and broadcast, crafted with snappy narrative pacing to trigger immediate brand action.',
        tags: ['Spots Publicitaires', 'High-Impact', 'Conversion Ads', 'Formats Web & TV'],
      },
      {
        id: 'sub-corporate-films',
        nameFr: 'Corporate Films',
        nameEn: 'Corporate Films',
        descFr: 'Films d’entreprise, vidéos institutionnelles, interviews de dirigeants, valorisation de la marque employeur et couverture d’événements.',
        descEn: 'Corporate films, institutional documentaries, leadership interviews, employer branding, and major event coverage.',
        tags: ['Vidéos Institutionnelles', 'Interviews Dirigeants', 'Brand Story', 'Marque Employeur'],
      },
      {
        id: 'sub-photography',
        nameFr: 'Photography',
        nameEn: 'Photography',
        descFr: 'Shootings photo professionnels : portraits corporate de dirigeants, packshots produits haut de gamme sur cyclorama et photographie événementielle.',
        descEn: 'Professional photoshoots: executive corporate portraits, high-end cyclorama product packshots, and event photography.',
        tags: ['Portraits Corporate', 'Packshots Produits', 'Shooting Cyclo', 'Retouche HD'],
      },
      {
        id: 'sub-art-direction',
        nameFr: 'Art Direction & Storytelling',
        nameEn: 'Art Direction & Storytelling',
        descFr: 'Direction artistique complète, conception scénaristique, moodboards esthétiques, découpage technique et direction d’acteurs / intervenants.',
        descEn: 'Full creative art direction, scriptwriting, aesthetic moodboards, technical shotlists, and talent / speaker direction.',
        tags: ['Scénarisation', 'Moodboards', 'Découpage Technique', 'Direction d’Acteurs'],
      },
    ],
    equipmentFr: [
      { text: 'Parc caméras 4K cinéma grand capteur avec optiques professionnelles.', included: true },
      { text: 'Équipe technique complète : réalisateur, chef cadreurs, ingénieur du son et éclairagiste.', included: true },
      { text: 'Régie lumière cinéma calibrée (panneaux LED RGB, projecteurs de découpe, softboxes).', included: true },
      { text: 'Dispositif de prise de son broadcast (micros cravates HF, perches, préamplis studio).', included: true },
      { text: 'Plateau studio insonorisé et accès cyclo blanc infini.', included: true },
    ],
    equipmentEn: [
      { text: 'Large-sensor 4K cinema cameras with professional cine prime lenses.', included: true },
      { text: 'Complete technical crew: director, cinematographers, sound engineer, and gaffer.', included: true },
      { text: 'Calibrated cinema lighting grid (RGB LED panels, spotlight shaping, diffusion softboxes).', included: true },
      { text: 'Broadcast audio recording package (wireless lavaliers, boom mics, studio preamps).', included: true },
      { text: 'Acoustically isolated studio set and infinite white cyclorama access.', included: true },
    ],
    deliverablesFr: [
      { text: 'Montage vidéo professionnel avec découpage dynamique, étalonnage cinéma et mixage audio.', included: true },
      { text: 'Exports multiformats adaptés à tous les canaux (16:9 4K cinéma, 9:16 vertical Reels/TikTok, 1:1, 4:5).', included: true },
      { text: 'Remise des rushs bruts complets ou masters montés selon vos besoins.', included: true },
      { text: 'Tours de révision inclus jusqu’à validation finale.', included: true },
    ],
    deliverablesEn: [
      { text: 'Professional video edit with dynamic pacing, cinema color grading, and audio mastering.', included: true },
      { text: 'Multi-format exports tailored for all distribution channels (16:9 4K, 9:16 Reels/TikTok, 1:1, 4:5).', included: true },
      { text: 'Full handover of raw footage or final color-graded masters.', included: true },
      { text: 'Complete revision rounds included until final sign-off.', included: true },
    ],
  },

  // 4. PODCAST & STUDIO (En dernière position!)
  {
    id: 'srv-podcast-studio',
    number: '04',
    nameFr: 'Podcast & Studio',
    nameEn: 'Podcast & Studio',
    categoryFr: 'Studio & Broadcast',
    categoryEn: 'Studio & Broadcast',
    taglineFr: 'Studio audiovisuel insonorisé tout équipé à Témara pour enregistrer vos podcasts, talk-shows et émissions multicaméras 4K.',
    taglineEn: 'Fully equipped, acoustically treated studio in Témara for your podcasts, talk shows, and 4K multicam recordings.',
    badgeFr: 'Plateau Tout Équipé',
    badgeEn: 'Turnkey Studio',
    popular: false,
    accent: 'amber',
    subServices: [
      {
        id: 'sub-podcast-production',
        nameFr: 'Podcast Production',
        nameEn: 'Podcast Production',
        descFr: 'Production intégrale d’émissions de podcast : préparation éditoriale, accompagnement à la prise de parole, animation et conduite d’interviews professionnelles.',
        descEn: 'Full turnkey podcast production: editorial structuring, speaking coaching, hosting support, and professional interview guidance.',
        tags: ['Émissions Clés en Main', 'Conducteur Éditorial', 'Coaching Voix', 'Direction Invitée'],
      },
      {
        id: 'sub-multicam-recording',
        nameFr: 'Multicam Recording',
        nameEn: 'Multicam Recording',
        descFr: 'Enregistrement vidéo simultané multi-angles jusqu’à 4 caméras 4K, micros broadcast de référence Shure SM7B, régie multicam en direct et écrans de contrôle.',
        descEn: 'Simultaneous multi-angle 4K recording with up to 4 cameras, reference Shure SM7B broadcast microphones, live switching control room, and monitoring screens.',
        tags: ['3-4 Caméras 4K', 'Shure SM7B', 'Régie Multicam', 'Écrans Contrôle'],
      },
      {
        id: 'sub-audio-video-editing',
        nameFr: 'Audio & Video Editing',
        nameEn: 'Audio & Video Editing',
        descFr: 'Montage complet de vos épisodes, nettoyage des bruits parasites et des hésitations, mastering audio broadcast, titrage et découpage en extraits courts verticaux.',
        descEn: 'Comprehensive episode editing, audio denoise & vocal mastering, pacing cleanup, dynamic titling, and short vertical teaser cutdowns (Reels/Shorts).',
        tags: ['Mastering Sonore', 'Nettoyage Voix', 'Montage Épisodes', 'Extraits Reels/Shorts'],
      },
      {
        id: 'sub-studio-rental',
        nameFr: 'Studio Rental',
        nameEn: 'Studio Rental',
        descFr: 'Location et privatisation de notre studio insonorisé avec décors modulables (salon corporate chic, minimaliste, cyclorama), régie technique et loge maquillage.',
        descEn: 'Private rental of our soundproof studio with interchangeable sets (chic corporate lounge, minimalist, cyclorama), control booth, and makeup suite.',
        tags: ['Privatisation Studio', 'Plateau Insonorisé', 'Décors Modulables', 'Loge & Régie'],
      },
    ],
    equipmentFr: [
      { text: 'Plateau studio insonorisé avec traitement acoustique professionnel.', included: true },
      { text: 'Dispositif jusqu’à 4 caméras 4K grand capteur et micros broadcast Shure SM7B.', included: true },
      { text: 'Opérateur de régie et technicien son présent pendant toute la session.', included: true },
      { text: 'Éclairage cinéma calibré avec régie de variation d’intensité et d’ambiance.', included: true },
      { text: 'Espace loge, vestiaire et logistique pour accueillir vos invités en toute sérénité.', included: true },
    ],
    equipmentEn: [
      { text: 'Acoustically treated soundproof studio room.', included: true },
      { text: 'Up to 4 cinema-grade 4K cameras and industry-standard Shure SM7B broadcast mics.', included: true },
      { text: 'Dedicated studio technician and sound operator on-site throughout your session.', included: true },
      { text: 'Calibrated cinema lighting with dimming controls and ambient styling.', included: true },
      { text: 'Comfortable guest lounge, vanity suite, and hospitality amenities.', included: true },
    ],
    deliverablesFr: [
      { text: 'Remise immédiate des fichiers audio multipistes isolés (WAV 24-bit) et vidéos brutes 4K.', included: true },
      { text: 'Option de montage complet de l’épisode avec habillage visuel et mastering audio.', included: true },
      { text: 'Déclinaison de clips verticaux (Reels / TikTok / Shorts) avec sous-titres animés.', included: true },
      { text: 'Sauvegarde sécurisée des rushs sur serveur cloud.', included: true },
    ],
    deliverablesEn: [
      { text: 'Immediate handover of isolated multi-track audio (24-bit WAV) and raw 4K video files.', included: true },
      { text: 'Optional full episode editing with graphic package and broadcast audio mastering.', included: true },
      { text: 'Vertical teaser clip cutdowns (Reels / TikTok / Shorts) with dynamic captions.', included: true },
      { text: 'Secure cloud project backup.', included: true },
    ],
  },
];

export const STUDIO_THREE_SERVICES = AGENCY_PILLARS.slice(0, 3);
export const STUDIO_CUSTOM_SERVICE = AGENCY_PILLARS[3];
export const STUDIO_CATALOG_SERVICES = AGENCY_PILLARS;

export interface SelectedServicePayload {
  pillarId: string;
  pillarNumber: string;
  pillarNameFr: string;
  pillarNameEn: string;
  subServiceId: string;
  subServiceNameFr: string;
  subServiceNameEn: string;
  subServiceDescFr: string;
  subServiceDescEn: string;
  tags?: string[];
}

export function findServiceSelection(subServiceIdOrName: string): SelectedServicePayload | null {
  if (!subServiceIdOrName) return null;
  const q = subServiceIdOrName.toLowerCase().trim();

  // Match sub-service ID or name
  for (const pillar of AGENCY_PILLARS) {
    for (const sub of pillar.subServices) {
      if (
        sub.id.toLowerCase() === q ||
        sub.nameFr.toLowerCase() === q ||
        sub.nameEn.toLowerCase() === q ||
        q.includes(sub.nameFr.toLowerCase()) ||
        q.includes(sub.nameEn.toLowerCase())
      ) {
        return {
          pillarId: pillar.id,
          pillarNumber: pillar.number,
          pillarNameFr: pillar.nameFr,
          pillarNameEn: pillar.nameEn,
          subServiceId: sub.id,
          subServiceNameFr: sub.nameFr,
          subServiceNameEn: sub.nameEn,
          subServiceDescFr: sub.descFr,
          subServiceDescEn: sub.descEn,
          tags: sub.tags,
        };
      }
    }
    // Match pillar ID or name fallback
    if (
      pillar.id.toLowerCase() === q ||
      pillar.nameFr.toLowerCase() === q ||
      pillar.nameEn.toLowerCase() === q ||
      q.includes(pillar.nameFr.toLowerCase()) ||
      q.includes(pillar.nameEn.toLowerCase())
    ) {
      const defaultSub = pillar.subServices[0];
      return {
        pillarId: pillar.id,
        pillarNumber: pillar.number,
        pillarNameFr: pillar.nameFr,
        pillarNameEn: pillar.nameEn,
        subServiceId: defaultSub.id,
        subServiceNameFr: defaultSub.nameFr,
        subServiceNameEn: defaultSub.nameEn,
        subServiceDescFr: defaultSub.descFr,
        subServiceDescEn: defaultSub.descEn,
        tags: defaultSub.tags,
      };
    }
  }
  return null;
}
