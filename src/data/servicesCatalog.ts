export interface StudioServiceItem {
  id: string;
  nameFr: string;
  nameEn: string;
  taglineFr: string;
  taglineEn: string;
  basePrice: number; // in DH
  priceTypeFr: string;
  priceTypeEn: string;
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
    id: 'srv-podcast-brut',
    nameFr: 'Podcast Tournage Brut',
    nameEn: 'Raw Podcast Capture',
    taglineFr: 'Captation multicam 4K en studio avec rushs bruts remis immédiatement.',
    taglineEn: 'Multi-camera 4K studio recording with immediate raw footage handover.',
    basePrice: 1000,
    priceTypeFr: '1 000 DH / heure',
    priceTypeEn: '1,000 MAD / hour',
    badgeFr: 'Rushs 4K Bruts',
    badgeEn: 'Raw 4K Footage',
    popular: false,
    equipmentFr: [
      { text: 'Studio tout équipé au choix (Salon, Minimaliste ou Cyclo).', included: true },
      { text: 'Un opérateur de studio dédié pour la captation audio et vidéo.', included: true },
      { text: '3 caméras 4K et 2 micros Shure SM7B broadcast.', included: true },
      { text: 'Une table de mixage audio professionnelle.', included: true },
      { text: 'Monteur vidéo dédié pour monter votre épisode.', included: false },
    ],
    equipmentEn: [
      { text: 'Fully equipped studio set of your choice.', included: true },
      { text: 'Dedicated studio sound and camera operator.', included: true },
      { text: '3 multi-angle 4K cameras & 2 Shure SM7B broadcast mics.', included: true },
      { text: 'Professional multi-track audio mixing console.', included: true },
      { text: 'Dedicated video editor assigned to your episode.', included: false },
    ],
    deliverablesFr: [
      { text: 'Remise immédiate des fichiers bruts audio et vidéo (Rushs 4K).', included: true },
      { text: 'Sauvegarde sécurisée des rushs pendant 7 jours.', included: true },
      { text: 'Montage complet avec mastering audio et étalonnage cinéma.', included: false },
      { text: '1 tour de révision complet.', included: false },
    ],
    deliverablesEn: [
      { text: 'Immediate delivery of raw 4K audio & video files.', included: true },
      { text: 'Secure 7-day raw footage cloud backup.', included: true },
      { text: 'Full episode edit + color grading + audio mastering.', included: false },
      { text: '1 comprehensive round of revisions.', included: false },
    ],
  },
  {
    id: 'srv-podcast-montage',
    nameFr: 'Podcast + Montage',
    nameEn: 'Podcast + Full Editing',
    taglineFr: 'Formule clé en main avec épisode entièrement monté, étalonné et prêt à diffuser.',
    taglineEn: 'Turnkey production with a fully edited, graded, and ready-to-publish episode.',
    basePrice: 1500,
    priceTypeFr: '1 500 DH / heure',
    priceTypeEn: '1,500 MAD / hour',
    badgeFr: '⚡ Meilleure Option',
    badgeEn: '⚡ Best Value',
    popular: true,
    equipmentFr: [
      { text: 'Studio tout équipé au choix (Salon, Minimaliste ou Cyclo).', included: true },
      { text: 'Un opérateur de studio dédié pour la captation audio et vidéo.', included: true },
      { text: '3 caméras 4K et 2 micros Shure SM7B broadcast.', included: true },
      { text: 'Une table de mixage audio professionnelle.', included: true },
      { text: 'Un monteur vidéo dédié pour monter et finaliser votre épisode.', included: true },
    ],
    equipmentEn: [
      { text: 'Fully equipped studio set of your choice.', included: true },
      { text: 'Dedicated studio sound and camera operator.', included: true },
      { text: '3 multi-angle 4K cameras & 2 Shure SM7B broadcast mics.', included: true },
      { text: 'Professional multi-track audio mixing console.', included: true },
      { text: 'Dedicated video editor assigned to your episode.', included: true },
    ],
    deliverablesFr: [
      { text: 'Remise immédiate des fichiers bruts audio et vidéo.', included: true },
      { text: 'Montage complet avec mastering audio et étalonnage cinéma.', included: true },
      { text: '1 tour de révision complet inclus.', included: true },
      { text: 'Suppression des hésitations, silences et bruits parasites.', included: true },
      { text: 'Sauvegarde sécurisée des rushs pendant 7 jours.', included: true },
    ],
    deliverablesEn: [
      { text: 'Immediate delivery of raw 4K audio & video files.', included: true },
      { text: 'Full episode edit + color grading + audio mastering.', included: true },
      { text: '1 comprehensive round of revisions.', included: true },
      { text: 'Seamless removal of pauses and hesitations.', included: true },
      { text: 'Secure 7-day raw footage cloud backup.', included: true },
    ],
  },
  {
    id: 'srv-reels-montage',
    nameFr: 'Reels + Montage',
    nameEn: 'Reels + Editing',
    taglineFr: 'Production intensive de formats verticaux optimisés pour Instagram, TikTok et Shorts.',
    taglineEn: 'High-impact vertical video production tailored for Reels, TikTok, and Shorts.',
    basePrice: 1900,
    priceTypeFr: '1 900 DH / session',
    priceTypeEn: '1,900 MAD / session',
    badgeFr: 'Formats Verticaux (9:16)',
    badgeEn: 'Vertical Formats (9:16)',
    popular: false,
    equipmentFr: [
      { text: 'Studio tout équipé au choix.', included: true },
      { text: 'Un opérateur de studio pour la captation audio et vidéo.', included: true },
      { text: '3 caméras 4K et 2 micros Shure SM7B broadcast.', included: true },
      { text: 'Une table de mixage audio professionnelle.', included: true },
      { text: 'Un monteur vidéo dédié pour monter et dynamiser vos reels.', included: true },
    ],
    equipmentEn: [
      { text: 'Fully equipped studio set of your choice.', included: true },
      { text: 'Dedicated studio sound and camera operator.', included: true },
      { text: '3 multi-angle 4K cameras & 2 Shure SM7B broadcast mics.', included: true },
      { text: 'Professional multi-track audio mixing console.', included: true },
      { text: 'Dedicated video editor assigned to your reels.', included: true },
    ],
    deliverablesFr: [
      { text: 'Jusqu’à 10 reels professionnels montés avec sous-titres dynamiques.', included: true },
      { text: 'Remise immédiate des fichiers bruts audio et vidéo.', included: true },
      { text: '1 tour de révision complet inclus.', included: true },
      { text: '2 photos professionnelles portrait offertes.', included: true },
      { text: 'Sauvegarde sécurisée des rushs pendant 7 jours.', included: true },
    ],
    deliverablesEn: [
      { text: 'Up to 10 professional reels edited with animated captions.', included: true },
      { text: 'Immediate delivery of raw 4K audio & video files.', included: true },
      { text: '1 comprehensive round of revisions.', included: true },
      { text: '2 complimentary professional portrait photos.', included: true },
      { text: 'Secure 7-day raw footage cloud backup.', included: true },
    ],
  },
];

export const STUDIO_CUSTOM_SERVICE: StudioServiceItem = {
  id: 'srv-sur-mesure',
  nameFr: 'Projet Sur-Mesure',
  nameEn: 'Custom Production',
  taglineFr: 'Un projet spécifique, une émission, un shooting photo ou une production complète sur devis.',
  taglineEn: 'A specific project, multi-day shoot, or bespoke audiovisual production.',
  basePrice: 0,
  priceTypeFr: 'Sur devis personnalisé',
  priceTypeEn: 'Custom Quote',
  badgeFr: 'Sur-Mesure',
  badgeEn: 'Tailored',
  popular: false,
  equipmentFr: [
    { text: 'Plateau configuré selon votre cahier des charges (Podcast, Cyclo, Table ronde).', included: true },
    { text: 'Équipe technique complète adaptée à votre dispositif.', included: true },
    { text: 'Caméras 4K multi-angles, micros Shure & éclairage cinéma sur demande.', included: true },
    { text: 'Accompagnement créatif et régie personnalisée.', included: true },
  ],
  equipmentEn: [
    { text: 'Custom studio set configured to your brief (Podcast, Cyclo, Panel).', included: true },
    { text: 'Full technical crew tailored to your production scale.', included: true },
    { text: 'Multi-angle 4K cameras, Shure mics & cinema lighting on demand.', included: true },
    { text: 'Creative direction and dedicated studio control room.', included: true },
  ],
  deliverablesFr: [
    { text: 'Proposition technique et tarifaire adaptée sous 24h.', included: true },
    { text: 'Remise des rushs ou livrables montés selon votre besoin.', included: true },
    { text: 'Flexibilité horaire et accès privatif au studio.', included: true },
  ],
  deliverablesEn: [
    { text: 'Tailored technical and pricing proposal within 24 hours.', included: true },
    { text: 'Raw footage or fully edited deliverables based on your brief.', included: true },
    { text: 'Flexible scheduling and private studio access.', included: true },
  ],
};

export const STUDIO_CATALOG_SERVICES = [...STUDIO_THREE_SERVICES, STUDIO_CUSTOM_SERVICE];
