export interface StudioServiceItem {
  id: string;
  nameFr: string;
  nameEn: string;
  taglineFr: string;
  taglineEn: string;
  basePrice?: number;
  priceTypeFr?: string;
  priceTypeEn?: string;
  badgeFr?: string;
  badgeEn?: string;
  popular?: boolean;
  equipmentFr: { text: string; included: boolean }[];
  equipmentEn: { text: string; included: boolean }[];
  deliverablesFr: { text: string; included: boolean }[];
  deliverablesEn: { text: string; included: boolean }[];
}

export const STUDIO_THREE_SERVICES: StudioServiceItem[] = [
  {
    id: 'srv-production-audiovisuelle',
    nameFr: 'Production Audiovisuelle',
    nameEn: 'Audiovisual Production',
    taglineFr: 'Tournage multicaméra 4K, vidéos corporate, spots publicitaires, interviews et storytelling de marque.',
    taglineEn: 'Multi-camera 4K filming, corporate videos, commercials, interviews, and brand storytelling.',
    badgeFr: '⚡ Recommandé',
    badgeEn: '⚡ Recommended',
    popular: true,
    equipmentFr: [
      { text: 'Plateau studio insonorisé et équipé (Salon corporate, Minimaliste ou Cyclo blanc).', included: true },
      { text: 'Équipe technique complète : réalisateur, cadreurs et ingénieur du son.', included: true },
      { text: 'Dispositif 3 caméras 4K grand capteur et micros broadcast.', included: true },
      { text: 'Éclairage cinéma professionnel calibré (projecteurs LED, softboxes et régie lumière).', included: true },
      { text: 'Direction artistique et cadrage personnalisé.', included: true },
    ],
    equipmentEn: [
      { text: 'Acoustically treated studio set of your choice (Corporate Lounge, Minimalist, or White Cyclo).', included: true },
      { text: 'Full technical crew: director, camera operators, and sound engineer.', included: true },
      { text: '3 multi-angle 4K cinema cameras & broadcast microphones.', included: true },
      { text: 'Calibrated cinema lighting setup (LED panels, softboxes, and lighting control).', included: true },
      { text: 'Tailored art direction and camera framing.', included: true },
    ],
    deliverablesFr: [
      { text: 'Remise des rushs bruts 4K ou master vidéo monté selon vos besoins.', included: true },
      { text: 'Montage vidéo professionnel avec étalonnage cinéma et mixage audio.', included: true },
      { text: 'Habillage graphique, titrage et intégration de votre charte de marque.', included: true },
      { text: 'Tours de révision complets jusqu’à validation finale.', included: true },
      { text: 'Sauvegarde sécurisée de vos projets sur serveur cloud.', included: true },
    ],
    deliverablesEn: [
      { text: 'Delivery of raw 4K footage or fully edited master video.', included: true },
      { text: 'Professional video editing with cinema color grading and audio mix.', included: true },
      { text: 'Motion graphics, titles, and brand identity integration.', included: true },
      { text: 'Complete revision rounds until final approval.', included: true },
      { text: 'Secure cloud project backup.', included: true },
    ],
  },
  {
    id: 'srv-social-media-reels',
    nameFr: 'Social Media & Reels',
    nameEn: 'Social Media & Reels',
    taglineFr: 'Production intensive et montage de formats courts verticaux (9:16) optimisés pour Instagram, TikTok et YouTube Shorts.',
    taglineEn: 'High-impact short-form vertical video production (9:16) tailored for Instagram, TikTok, and YouTube Shorts.',
    badgeFr: 'Formats Verticaux (9:16)',
    badgeEn: 'Vertical Formats (9:16)',
    popular: false,
    equipmentFr: [
      { text: 'Plateau studio tout équipé avec décors immersifs et fonds interchangeables.', included: true },
      { text: 'Cadreur et réalisateur dédiés aux formats réseaux sociaux dynamiques.', included: true },
      { text: 'Caméras 4K configurées en vertical et micros HF broadcast sans fil.', included: true },
      { text: 'Prompteur professionnel disponible pour fluidifier votre prise de parole.', included: true },
      { text: 'Monteur vidéo spécialisé dans les codes des algorithmes actuels.', included: true },
    ],
    equipmentEn: [
      { text: 'Fully equipped studio set with immersive backgrounds and interchangeable decors.', included: true },
      { text: 'Dedicated camera operator and director focused on dynamic social formats.', included: true },
      { text: '4K cameras rigged vertically & broadcast wireless lavalier mics.', included: true },
      { text: 'Professional teleprompter available for seamless delivery.', included: true },
      { text: 'Video editor specialized in current viral social media algorithms.', included: true },
    ],
    deliverablesFr: [
      { text: 'Pack de vidéos courtes montées avec sous-titres animés et sound design percutant.', included: true },
      { text: 'Accroches captivantes (hooks) testées pour maximiser le taux de rétention.', included: true },
      { text: 'Formats optimisés prêts à poster (Reels, TikTok, Shorts).', included: true },
      { text: 'Remise des fichiers bruts audio et vidéo.', included: true },
      { text: 'Tours de révision inclus.', included: true },
    ],
    deliverablesEn: [
      { text: 'Batch of short-form vertical videos edited with animated captions and sound design.', included: true },
      { text: 'High-converting hooks crafted to maximize watch time and retention.', included: true },
      { text: 'Ready-to-post optimized files (Reels, TikTok, Shorts).', included: true },
      { text: 'Immediate raw audio and video files handover.', included: true },
      { text: 'Revision rounds included.', included: true },
    ],
  },
  {
    id: 'srv-marketing-digital',
    nameFr: 'Marketing Digital & Stratégie',
    nameEn: 'Digital Marketing & Strategy',
    taglineFr: 'Gestion de campagnes publicitaires (Meta & Google Ads), stratégie de contenu et accélération de notoriété.',
    taglineEn: 'Paid ads management (Meta & Google Ads), content strategy, and brand growth acceleration.',
    badgeFr: 'Acquisition & Croissance',
    badgeEn: 'Acquisition & Growth',
    popular: false,
    equipmentFr: [
      { text: 'Audit approfondi de votre positionnement, concurrence et audience cible.', included: true },
      { text: 'Élaboration de votre stratégie de contenu et calendrier éditorial mensuel.', included: true },
      { text: 'Création de visuels publicitaires, bannières et rédaction persuasive (copywriting).', included: true },
      { text: 'Configuration technique des pixels de conversion et régies publicitaires.', included: true },
      { text: 'Consultant marketing digital dédié à votre compte.', included: true },
    ],
    equipmentEn: [
      { text: 'In-depth audit of your brand positioning, competitors, and target audience.', included: true },
      { text: 'Strategic content roadmap and monthly editorial calendar.', included: true },
      { text: 'Ad creative production, banners, and high-converting copywriting.', included: true },
      { text: 'Technical setup of tracking pixels and ad manager campaigns.', included: true },
      { text: 'Dedicated digital marketing strategist assigned to your brand.', included: true },
    ],
    deliverablesFr: [
      { text: 'Campagnes publicitaires optimisées pour l’acquisition de leads et de clients.', included: true },
      { text: 'Stratégie de diffusion multicanale (Instagram, Facebook, TikTok, LinkedIn, Google).', included: true },
      { text: 'Tableau de bord analytique et reporting mensuel des performances.', included: true },
      { text: 'Réunions stratégiques de cadrage et d’optimisation continue.', included: true },
      { text: 'Accompagnement réactif et conseil stratégique permanent.', included: true },
    ],
    deliverablesEn: [
      { text: 'Optimized advertising campaigns driving qualified leads and conversions.', included: true },
      { text: 'Multi-channel distribution strategy (Instagram, Facebook, TikTok, LinkedIn, Google).', included: true },
      { text: 'Real-time analytics dashboard and monthly performance reporting.', included: true },
      { text: 'Regular strategic alignment and campaign optimization meetings.', included: true },
      { text: 'Proactive guidance and ongoing strategic consulting.', included: true },
    ],
  },
];

export const STUDIO_CUSTOM_SERVICE: StudioServiceItem = {
  id: 'srv-sur-mesure',
  nameFr: 'Projet Sur-Mesure',
  nameEn: 'Bespoke Production',
  taglineFr: 'Un projet spécifique, une campagne 360°, un shooting photo cyclorama ou une production complète sur-mesure.',
  taglineEn: 'A specific campaign, 360° creative project, cyclorama photoshoot, or custom brand production.',
  badgeFr: 'Sur-Mesure 360°',
  badgeEn: 'Custom 360°',
  popular: false,
  equipmentFr: [
    { text: 'Plateau configuré selon votre cahier des charges (Corporate, Cyclo blanc, Table ronde).', included: true },
    { text: 'Équipe technique et créative complète mobilisée selon vos besoins.', included: true },
    { text: 'Dispositif caméras 4K, drones, micros et éclairages cinéma sur demande.', included: true },
    { text: 'Studio privatisé avec accès régie et espace loge / maquillage.', included: true },
  ],
  equipmentEn: [
    { text: 'Studio set configured to your exact brief (Corporate, White Cyclo, Round Table).', included: true },
    { text: 'Full technical and creative team mobilized for your project.', included: true },
    { text: '4K camera packages, aerial drones, broadcast audio & cinema lighting on demand.', included: true },
    { text: 'Private studio access including control room and makeup lounge.', included: true },
  ],
  deliverablesFr: [
    { text: 'Proposition technique, créative et devis sur-mesure sous 24h.', included: true },
    { text: 'Prise en charge intégrale de la pré-production à la livraison finale.', included: true },
    { text: 'Flexibilité horaire et accompagnement sur-mesure.', included: true },
  ],
  deliverablesEn: [
    { text: 'Tailored technical proposal and bespoke quote within 24 hours.', included: true },
    { text: 'End-to-end management from concept to final delivery.', included: true },
    { text: 'Flexible scheduling and personalized production support.', included: true },
  ],
};

export const STUDIO_CATALOG_SERVICES = [...STUDIO_THREE_SERVICES, STUDIO_CUSTOM_SERVICE];
