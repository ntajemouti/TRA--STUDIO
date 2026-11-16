import { Booking, QuoteRequest, StudioPackage, StudioSettings } from '../types';
import { STUDIO_WHATSAPP_NUMBER } from '../config/booking';

export const INITIAL_PACKAGES: StudioPackage[] = [
  {
    id: 'srv-production-audiovisuelle',
    name: 'Production Audiovisuelle',
    duration: 2,
    price: 0,
    subtitle: 'Tournage multicaméra 4K, corporate & spots publicitaires.',
    description: 'Plateau équipé 4K, équipe technique complète (réalisateur, cadreurs, ingénieur du son), montage vidéo avec étalonnage cinéma.',
    popular: true,
    active: true,
    icon: 'Camera',
    badge: '⚡ Recommandé',
    features: [
      'Plateau studio insonorisé et équipé',
      'Dispositif 3 caméras 4K & micros broadcast',
      'Équipe technique complète dédiée',
      'Montage vidéo professionnel et étalonnage cinéma',
      'Tours de révision complets jusqu’à validation',
    ],
    equipmentItems: [
      { text: 'Plateau studio insonorisé et équipé.', included: true },
      { text: 'Équipe technique complète : réalisateur, cadreurs, ingénieur son.', included: true },
      { text: 'Dispositif 3 caméras 4K grand capteur et micros broadcast.', included: true },
      { text: 'Éclairage cinéma professionnel calibré.', included: true },
      { text: 'Direction artistique et cadrage personnalisé.', included: true },
    ],
    deliverablesItems: [
      { text: 'Remise des rushs bruts 4K ou master vidéo monté.', included: true },
      { text: 'Montage vidéo professionnel avec étalonnage cinéma et mixage audio.', included: true },
      { text: 'Habillage graphique, titrage et charte de marque.', included: true },
      { text: 'Tours de révision complets inclus.', included: true },
      { text: 'Sauvegarde sécurisée de vos projets sur serveur cloud.', included: true },
    ],
  },
  {
    id: 'srv-social-media-reels',
    name: 'Social Media & Reels',
    duration: 2,
    price: 0,
    subtitle: 'Production intensive de formats courts verticaux (9:16).',
    description: 'Tournage et montage de formats courts verticaux (9:16) optimisés pour Instagram Reels, TikTok et YouTube Shorts avec sous-titres animés.',
    popular: false,
    active: true,
    icon: 'Smartphone',
    badge: 'Formats Verticaux (9:16)',
    features: [
      'Plateau avec décors et fonds immersifs',
      'Caméras 4K configurées en vertical et micros HF sans fil',
      'Prompteur professionnel disponible',
      'Pack de vidéos courtes montées avec sous-titres dynamiques',
      'Accroches virales et formats prêts à publier',
    ],
    equipmentItems: [
      { text: 'Plateau studio tout équipé avec décors immersifs.', included: true },
      { text: 'Cadreur et réalisateur dédiés aux formats réseaux sociaux.', included: true },
      { text: 'Caméras 4K configurées en vertical et micros HF sans fil.', included: true },
      { text: 'Prompteur professionnel disponible.', included: true },
      { text: 'Monteur vidéo spécialisé dans les codes des algorithmes.', included: true },
    ],
    deliverablesItems: [
      { text: 'Pack de vidéos courtes montées avec sous-titres animés.', included: true },
      { text: 'Accroches captivantes (hooks) à haute rétention.', included: true },
      { text: 'Formats optimisés prêts à poster (Reels, TikTok, Shorts).', included: true },
      { text: 'Remise des fichiers bruts audio et vidéo.', included: true },
      { text: 'Tours de révision inclus.', included: true },
    ],
  },
  {
    id: 'srv-marketing-digital',
    name: 'Marketing Digital & Stratégie',
    duration: 1,
    price: 0,
    subtitle: 'Campagnes publicitaires, stratégie de contenu et croissance.',
    description: 'Gestion de campagnes Meta & Google Ads, stratégie éditoriale multicanale et acquisition de prospects qualifiés.',
    popular: false,
    active: true,
    icon: 'Sparkles',
    badge: 'Acquisition & Croissance',
    features: [
      'Audit de positionnement et analyse concurrentielle',
      'Stratégie de contenu et calendrier éditorial mensuel',
      'Production de visuels publicitaires et copywriting persuasif',
      'Configuration et optimisation des régies publicitaires',
      'Tableau de bord de reporting et suivi des performances',
    ],
    equipmentItems: [
      { text: 'Audit approfondi de votre positionnement et audience cible.', included: true },
      { text: 'Élaboration de la stratégie de contenu et calendrier éditorial.', included: true },
      { text: 'Création de visuels publicitaires et rédaction persuasive.', included: true },
      { text: 'Configuration technique des pixels de conversion.', included: true },
      { text: 'Consultant marketing digital dédié.', included: true },
    ],
    deliverablesItems: [
      { text: 'Campagnes publicitaires optimisées pour l’acquisition.', included: true },
      { text: 'Stratégie de diffusion multicanale.', included: true },
      { text: 'Tableau de bord analytique et reporting mensuel.', included: true },
      { text: 'Réunions stratégiques de cadrage et optimisation.', included: true },
      { text: 'Accompagnement réactif et conseil stratégique permanent.', included: true },
    ],
  },
];

export const INITIAL_SETTINGS: StudioSettings = {
  studioName: 'TRA Agency',
  tagline: 'Studio de création photo & vidéo minimaliste et premium',
  phone: '+212 663-706437',
  email: '',
  instagramHandle: 'tra__studio',
  instagramUrl: 'https://www.instagram.com/tra__studio?igsi=MThkb3NqdzBmODVuYQ==',
  whatsappNumber: STUDIO_WHATSAPP_NUMBER,
  availableTimeSlots: [
    '10:00',
    '11:00',
    '12:00',
    '14:00',
    '15:00',
    '16:00',
    '17:00',
    '18:00',
  ],
  openDays: [1, 2, 3, 4, 5, 6], // Lundi au Samedi
  blockedDates: [],
  blockedSlots: [],
  address: 'Hay Al Alaouiyine, Boulevard Hassan II, Imm. B, 1er Étage, Témara',
  mapsUrl: 'https://www.google.com/maps/search/?api=1&query=TRA+STUDIO,+Boulevard+Hassan+II,+Temara',
  announcement: {
    enabled: false,
    text: '✨ Bienvenue chez TRA Studio • Réservez votre séance de production en direct',
  },
};

// Start with 100% EMPTY bookings and quotes for real production launch
export const INITIAL_BOOKINGS: Booking[] = [];
export const INITIAL_QUOTES: QuoteRequest[] = [];

