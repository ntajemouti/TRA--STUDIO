import React, { useState, useEffect, useRef, useMemo } from 'react';
import { StudioPackage, StudioSettings } from '../../types';
import { STUDIO_WHATSAPP_NUMBER, buildWhatsAppBookingUrl } from '../../config/booking';
import { addQuote } from '../../data/storage';
import { useThemeLanguage } from '../../context/ThemeLanguageContext';
import { STUDIO_CATALOG_SERVICES, StudioServiceItem } from '../../data/servicesCatalog';
import {
  X,
  Clock,
  User,
  Phone,
  Mail,
  CheckCircle2,
  ExternalLink,
  AlertCircle,
  ChevronLeft,
  ChevronRight,
  Sparkles,
  Check,
  Minus,
  Calendar,
  ArrowRight,
  ArrowLeft,
  Camera,
  Film,
  Smartphone,
} from 'lucide-react';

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

const DURATION_OPTIONS = [
  { id: '1h', labelFr: '1 heure', labelEn: '1 hour', hours: 1 },
  { id: '2h', labelFr: '2 heures', labelEn: '2 hours', hours: 2 },
  { id: '3h', labelFr: '3 heures', labelEn: '3 hours', hours: 3 },
  { id: '4h', labelFr: 'Demi-journée (4h)', labelEn: 'Half-day (4h)', hours: 4 },
  { id: '8h', labelFr: 'Journée complète (8h)', labelEn: 'Full day (8h)', hours: 8 },
  { id: 'custom', labelFr: 'Sur-mesure', labelEn: 'Custom duration', hours: 0 },
];

const TIME_SLOTS = [
  '10:00',
  '11:00',
  '12:00',
  '14:00',
  '15:00',
  '16:00',
  '17:00',
  '18:00',
  'Flexible',
];

const WEEKDAYS_FR = ['Lun', 'Mar', 'Mer', 'Jeu', 'Ven', 'Sam', 'Dim'];
const WEEKDAYS_EN = ['Mon', 'Tue', 'Wed', 'Thu', 'Fri', 'Sat', 'Sun'];

const MONTHS_FR = [
  'Janvier', 'Février', 'Mars', 'Avril', 'Mai', 'Juin',
  'Juillet', 'Août', 'Septembre', 'Octobre', 'Novembre', 'Décembre'
];
const MONTHS_EN = [
  'January', 'February', 'March', 'April', 'May', 'June',
  'July', 'August', 'September', 'October', 'November', 'December'
];

interface StudioBookingModalProps {
  isOpen: boolean;
  onClose: () => void;
  settings?: StudioSettings;
  packages?: StudioPackage[];
  initialService?: string | null;
}

export const StudioBookingModal: React.FC<StudioBookingModalProps> = ({
  isOpen,
  onClose,
  settings,
  initialService,
}) => {
  const { language, t } = useThemeLanguage();
  const [isRendered, setIsRendered] = useState(false);
  const [isAnimating, setIsAnimating] = useState(false);

  // Modal Step: 'catalog' (Toutes les prestations) -> 'details' (Détails & tarif) -> 'form' (Infos & RDV) -> 'success'
  const [modalStep, setModalStep] = useState<'catalog' | 'details' | 'form' | 'success'>('catalog');

  // Selected Service ID (default to Podcast + Montage)
  const [selectedServiceId, setSelectedServiceId] = useState<string>('srv-podcast-montage');

  // Form Fields
  const [duration, setDuration] = useState<string>('2 heures');
  const [selectedDate, setSelectedDate] = useState<Date | null>(() => {
    const d = new Date();
    d.setDate(d.getDate() + 1);
    if (d.getDay() === 0) d.setDate(d.getDate() + 1);
    return d;
  });
  const [selectedTime, setSelectedTime] = useState<string>('14:00');

  const [fullName, setFullName] = useState<string>('');
  const [phone, setPhone] = useState<string>('+212 ');
  const [email, setEmail] = useState<string>('');
  const [message, setMessage] = useState<string>('');

  // Calendar month navigation
  const [viewMonth, setViewMonth] = useState<Date>(() => new Date());

  // Validation & Submission
  const [errors, setErrors] = useState<{ [key: string]: string }>({});
  const [isSubmitting, setIsSubmitting] = useState<boolean>(false);
  const [generatedWhatsAppUrl, setGeneratedWhatsAppUrl] = useState<string>('');

  const modalContainerRef = useRef<HTMLDivElement>(null);

  // Active Service Object
  const currentServiceItem: StudioServiceItem = useMemo(() => {
    return (
      STUDIO_CATALOG_SERVICES.find((s) => s.id === selectedServiceId) ||
      STUDIO_CATALOG_SERVICES[1]
    );
  }, [selectedServiceId]);

  // Sync initialService when modal opens
  useEffect(() => {
    if (initialService) {
      const query = initialService.toLowerCase().trim();

      // 1. Exact ID match
      let match = STUDIO_CATALOG_SERVICES.find((s) => s.id === initialService);

      // 2. Exact Name match
      if (!match) {
        match = STUDIO_CATALOG_SERVICES.find(
          (s) => s.nameFr.toLowerCase() === query || s.nameEn.toLowerCase() === query
        );
      }

      // 3. High-priority keyword match to distinguish 'Podcast + Montage' from 'Podcast Tournage Brut'
      if (!match) {
        if (query.includes('sur-mesure') || query.includes('custom')) {
          match = STUDIO_CATALOG_SERVICES.find((s) => s.id === 'srv-sur-mesure');
        } else if (query.includes('montage') && !query.includes('reel')) {
          match = STUDIO_CATALOG_SERVICES.find((s) => s.id === 'srv-podcast-montage');
        } else if (query.includes('brut') || query.includes('rush')) {
          match = STUDIO_CATALOG_SERVICES.find((s) => s.id === 'srv-podcast-brut');
        } else if (query.includes('reel') || query.includes('tiktok') || query.includes('short')) {
          match = STUDIO_CATALOG_SERVICES.find((s) => s.id === 'srv-reels-montage');
        }
      }

      // 4. Fallback contains match
      if (!match) {
        match = STUDIO_CATALOG_SERVICES.find(
          (s) => s.nameFr.toLowerCase().includes(query) || s.nameEn.toLowerCase().includes(query)
        );
      }

      if (match) {
        setSelectedServiceId(match.id);
      }
    }
  }, [initialService]);

  // Open / Close Animation
  useEffect(() => {
    if (isOpen) {
      setIsRendered(true);
      // Si initialService est spécifié, on va direct aux détails ; sinon on affiche toutes les prestations de TRA Agency
      setModalStep(initialService ? 'details' : 'catalog');
      setErrors({});

      const timer = setTimeout(() => {
        setIsAnimating(true);
      }, 20);

      const originalOverflow = document.body.style.overflow;
      document.body.style.overflow = 'hidden';

      return () => {
        clearTimeout(timer);
        document.body.style.overflow = originalOverflow;
      };
    } else {
      setIsAnimating(false);
      const timer = setTimeout(() => {
        setIsRendered(false);
      }, 300);
      return () => clearTimeout(timer);
    }
  }, [isOpen, initialService]);

  // Dynamic Price Calculation
  const priceCalculation = useMemo(() => {
    if (!currentServiceItem) return null;

    if (currentServiceItem.id === 'srv-sur-mesure') {
      return {
        rateText: language === 'en' ? 'Custom Quote' : 'Sur devis personnalisé',
        totalText: language === 'en' ? 'Custom Quote' : 'Sur devis',
        detailText: language === 'en' ? 'Tailored to your project' : 'Adapté à votre projet',
      };
    }

    if (currentServiceItem.id === 'srv-reels-montage') {
      if (duration.includes('4h') || duration.toLowerCase().includes('demi')) {
        return {
          rateText: '1 900 DH / session',
          totalText: '3 500 DH',
          detailText: language === 'en' ? 'Half-day pack (up to 20 reels)' : 'Pack demi-journée (jusqu’à 20 reels)',
        };
      }
      if (duration.includes('8h') || duration.toLowerCase().includes('journée')) {
        return {
          rateText: '1 900 DH / session',
          totalText: '6 500 DH',
          detailText: language === 'en' ? 'Full day pack (intensive production)' : 'Pack journée complète (production intensive)',
        };
      }
      return {
        rateText: '1 900 DH / session',
        totalText: '1 900 DH',
        detailText: language === 'en' ? 'Standard 2h session (up to 10 reels)' : 'Séance standard 2h (jusqu’à 10 reels)',
      };
    }

    // Hourly rate services
    const base = currentServiceItem.basePrice;
    let hours = 2;
    if (duration.includes('1h') || duration.includes('1 heure') || duration.includes('1 hour')) hours = 1;
    else if (duration.includes('2h') || duration.includes('2 heures') || duration.includes('2 hours')) hours = 2;
    else if (duration.includes('3h') || duration.includes('3 heures') || duration.includes('3 hours')) hours = 3;
    else if (duration.includes('4h') || duration.toLowerCase().includes('demi')) hours = 4;
    else if (duration.includes('8h') || duration.toLowerCase().includes('journée')) hours = 8;
    else if (duration.toLowerCase().includes('sur-mesure') || duration.toLowerCase().includes('custom')) {
      return {
        rateText: `${base.toLocaleString('fr-FR')} DH / heure`,
        totalText: language === 'en' ? 'Custom Quote' : 'Sur devis',
        detailText: language === 'en' ? 'Calculated on duration' : 'Calculé selon durée',
      };
    }

    const total = base * hours;
    return {
      rateText: `${base.toLocaleString('fr-FR')} DH / heure`,
      totalText: `${total.toLocaleString('fr-FR')} DH`,
      detailText: `${hours}h × ${base.toLocaleString('fr-FR')} DH/h`,
    };
  }, [currentServiceItem, duration, language]);

  // Calendar Helpers
  const calendarDays = useMemo(() => {
    const year = viewMonth.getFullYear();
    const month = viewMonth.getMonth();

    const firstDayOfMonth = new Date(year, month, 1);
    const lastDayOfMonth = new Date(year, month + 1, 0);

    const startingDayIndex = (firstDayOfMonth.getDay() + 6) % 7;
    const totalDays = lastDayOfMonth.getDate();

    const days: (Date | null)[] = [];

    for (let i = 0; i < startingDayIndex; i++) {
      days.push(null);
    }

    for (let day = 1; day <= totalDays; day++) {
      days.push(new Date(year, month, day));
    }

    return days;
  }, [viewMonth]);

  const handlePrevMonth = () => {
    setViewMonth((prev) => new Date(prev.getFullYear(), prev.getMonth() - 1, 1));
  };

  const handleNextMonth = () => {
    setViewMonth((prev) => new Date(prev.getFullYear(), prev.getMonth() + 1, 1));
  };

  const isToday = (d: Date) => {
    const today = new Date();
    return (
      d.getDate() === today.getDate() &&
      d.getMonth() === today.getMonth() &&
      d.getFullYear() === today.getFullYear()
    );
  };

  const isPast = (d: Date) => {
    const today = new Date();
    today.setHours(0, 0, 0, 0);
    return d < today;
  };

  const isSunday = (d: Date) => d.getDay() === 0;

  const isSelected = (d: Date) => {
    if (!selectedDate) return false;
    return (
      d.getDate() === selectedDate.getDate() &&
      d.getMonth() === selectedDate.getMonth() &&
      d.getFullYear() === selectedDate.getFullYear()
    );
  };

  const formattedSelectedDate = useMemo(() => {
    if (!selectedDate) return language === 'en' ? 'No date selected' : 'Aucune date sélectionnée';
    
    if (language === 'en') {
      const dayName = ['Sunday', 'Monday', 'Tuesday', 'Wednesday', 'Thursday', 'Friday', 'Saturday'][selectedDate.getDay()];
      const monthName = MONTHS_EN[selectedDate.getMonth()];
      return `${dayName}, ${monthName} ${selectedDate.getDate()}, ${selectedDate.getFullYear()}`;
    }

    const dayName = ['Dimanche', 'Lundi', 'Mardi', 'Mercredi', 'Jeudi', 'Vendredi', 'Samedi'][selectedDate.getDay()];
    const monthName = MONTHS_FR[selectedDate.getMonth()];
    return `${dayName} ${selectedDate.getDate()} ${monthName} ${selectedDate.getFullYear()}`;
  }, [selectedDate, language]);

  // Validation
  const validate = (): boolean => {
    const errs: { [key: string]: string } = {};

    if (!fullName.trim() || fullName.trim().length < 3) {
      errs.fullName = language === 'en' ? 'Please enter your full name.' : 'Veuillez saisir votre nom complet.';
    }

    const cleanedPhone = phone.replace(/[^0-9]/g, '');
    if (!cleanedPhone || cleanedPhone.length < 8) {
      errs.phone = language === 'en' ? 'Please enter a valid phone number.' : 'Veuillez renseigner un numéro de téléphone valide.';
    }

    if (!selectedDate) {
      errs.date = language === 'en' ? 'Please select a session date.' : 'Veuillez choisir une date pour votre session.';
    }

    setErrors(errs);
    return Object.keys(errs).length === 0;
  };

  // Submit Handler
  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();

    if (!validate()) {
      if (modalContainerRef.current) {
        modalContainerRef.current.scrollTo({ top: 0, behavior: 'smooth' });
      }
      return;
    }

    setIsSubmitting(true);

    try {
      const serviceName = language === 'en' ? currentServiceItem.nameEn : currentServiceItem.nameFr;
      const dateStr = selectedDate ? selectedDate.toISOString().split('T')[0] : '';
      
      const priceSummary = priceCalculation
        ? `${priceCalculation.totalText} (${priceCalculation.detailText})`
        : '';

      const fullMessage = [
        `Prestation : ${serviceName}`,
        `Formule : ${priceCalculation?.rateText || currentServiceItem.priceTypeFr}`,
        `Durée prévue : ${duration}`,
        priceSummary ? `Tarif estimé : ${priceSummary}` : '',
        `Date souhaitée : ${formattedSelectedDate}`,
        `Heure : ${selectedTime}`,
        message.trim() ? `Message client : ${message.trim()}` : '',
      ].filter(Boolean).join('\n');

      try {
        addQuote({
          fullName: fullName.trim(),
          phone: phone.trim(),
          email: email.trim(),
          instagram: '',
          projectType: serviceName,
          desiredDate: dateStr,
          peopleCount: 2,
          budgetRange: priceCalculation?.totalText || 'À définir',
          description: fullMessage,
          services: [serviceName],
        });
      } catch (err) {
        console.warn('Quote storage skipped', err);
      }

      // Build WhatsApp URL
      const targetNumber = settings?.whatsappNumber || STUDIO_WHATSAPP_NUMBER;
      const combinedServiceDesc = `${serviceName} [${duration}] — ${priceCalculation?.totalText || ''}`;

      const waUrl = buildWhatsAppBookingUrl(
        {
          fullName: fullName.trim(),
          phone: phone.trim(),
          email: email.trim() || undefined,
          service: combinedServiceDesc,
          preferredDate: formattedSelectedDate,
          preferredTime: selectedTime,
          duration: duration,
          message: [
            priceSummary ? `• Tarif estimé : ${priceSummary}` : '',
            message.trim() ? `• Précisions : ${message.trim()}` : '',
          ].filter(Boolean).join('\n') || undefined,
        },
        targetNumber,
        language
      );

      setGeneratedWhatsAppUrl(waUrl);

      await new Promise((r) => setTimeout(r, 400));
      setModalStep('success');

      // Auto-open WhatsApp
      try {
        window.open(waUrl, '_blank', 'noopener,noreferrer');
      } catch {
        // Fallback
      }
    } catch {
      setErrors({
        general: language === 'en'
          ? 'An error occurred while saving your request. Please try again.'
          : "Une erreur est survenue lors de l'enregistrement. Veuillez réessayer.",
      });
    } finally {
      setIsSubmitting(false);
    }
  };

  const handleOpenWhatsAppDirectly = () => {
    if (generatedWhatsAppUrl) {
      window.open(generatedWhatsAppUrl, '_blank', 'noopener,noreferrer');
    }
  };

  if (!isRendered) return null;

  const weekdays = language === 'en' ? WEEKDAYS_EN : WEEKDAYS_FR;
  const currentMonthName = language === 'en' ? MONTHS_EN[viewMonth.getMonth()] : MONTHS_FR[viewMonth.getMonth()];

  const activeServiceName = language === 'en' ? currentServiceItem.nameEn : currentServiceItem.nameFr;
  const activeServiceEquipment = language === 'en' ? currentServiceItem.equipmentEn : currentServiceItem.equipmentFr;
  const activeServiceDeliverables = language === 'en' ? currentServiceItem.deliverablesEn : currentServiceItem.deliverablesFr;

  return (
    <div
      role="dialog"
      aria-modal="true"
      aria-labelledby="booking-modal-title"
      className="fixed inset-0 z-50 flex items-center justify-center p-4 sm:p-6 overflow-y-auto"
    >
      {/* =========================================================================
          1. TRANSPARENT FROSTED GLASS BACKDROP (Page remains visible and blurred behind)
         ========================================================================= */}
      <div
        className={`fixed inset-0 bg-black/65 backdrop-blur-md transition-opacity duration-300 ease-out cursor-pointer ${
          isAnimating ? 'opacity-100' : 'opacity-0'
        }`}
        onClick={onClose}
        aria-hidden="true"
      />

      {/* =========================================================================
          2. CENTERED SQUARE/MODERN MODAL CARD (Middle of the page)
         ========================================================================= */}
      <div
        ref={modalContainerRef}
        className={`relative z-10 w-full max-w-xl sm:max-w-2xl max-h-[90vh] bg-white/95 dark:bg-[#0c0d10]/95 backdrop-blur-2xl text-zinc-900 dark:text-white border border-zinc-200 dark:border-zinc-800 rounded-3xl sm:rounded-[32px] shadow-2xl overflow-y-auto scrollbar-thin transition-all duration-300 ease-out flex flex-col justify-between ${
          isAnimating ? 'scale-100 opacity-100 translate-y-0' : 'scale-95 opacity-0 translate-y-4'
        }`}
        onClick={(e) => e.stopPropagation()}
      >

        {/* =========================================================================
            HEADER (Sticky top)
           ========================================================================= */}
        <div className="sticky top-0 z-20 px-6 sm:px-8 py-5 border-b border-zinc-200 dark:border-zinc-800/80 bg-white/95 dark:bg-[#0c0d10]/95 backdrop-blur-md flex items-center justify-between gap-4">
          <div className="space-y-1">
            <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-zinc-100 dark:bg-zinc-900 border border-zinc-200 dark:border-zinc-800 text-[10px] font-mono tracking-widest text-zinc-600 dark:text-zinc-400 uppercase shadow-sm">
              <span className="w-1.5 h-1.5 rounded-full bg-studio-red animate-pulse" />
              <span>
                {modalStep === 'catalog'
                  ? (language === 'en' ? 'TRA AGENCY • ALL SERVICES' : 'TRA AGENCY • TOUTES NOS PRESTATIONS')
                  : (modalStep === 'details'
                    ? (language === 'en' ? 'TRA AGENCY • PACKAGE DETAILS' : 'TRA AGENCY • DÉTAILS DE LA FORMULE')
                    : (modalStep === 'form'
                      ? (language === 'en' ? 'TRA AGENCY • RESERVATION' : 'TRA AGENCY • PLANIFICATION')
                      : 'TRA AGENCY • CONFIRMATION'))}
              </span>
            </div>

            <h2
              id="booking-modal-title"
              className="text-xl sm:text-2xl font-display font-extrabold text-zinc-900 dark:text-white uppercase tracking-tight"
            >
              {modalStep === 'catalog'
                ? (language === 'en' ? 'Our Services & Packages' : 'Choisissez votre prestation')
                : (modalStep === 'details'
                  ? activeServiceName
                  : (modalStep === 'form'
                    ? (language === 'en' ? 'Schedule Your Session' : 'Planifiez votre séance')
                    : (language === 'en' ? 'Booking Sent' : 'Demande transmise')))}
            </h2>
          </div>

          {/* Close Button */}
          <button
            type="button"
            onClick={onClose}
            aria-label="Fermer"
            className="w-9 h-9 rounded-full bg-zinc-100 dark:bg-zinc-900 hover:bg-zinc-200 dark:hover:bg-zinc-800 border border-zinc-200 dark:border-zinc-800 text-zinc-600 dark:text-zinc-400 hover:text-zinc-900 dark:hover:text-white flex items-center justify-center transition-all cursor-pointer shrink-0"
          >
            <X className="w-4 h-4" />
          </button>
        </div>

        {/* =========================================================================
            BODY CONTENT
           ========================================================================= */}
        <div className="p-6 sm:p-8 space-y-6 flex-1 text-start">

          {/* -----------------------------------------------------------------------
              STEP 0: TOUTES LES PRESTATIONS DE TRA AGENCY (Catalogue complet)
             ----------------------------------------------------------------------- */}
          {modalStep === 'catalog' && (
            <div className="space-y-6 animate-in fade-in duration-300">
              <div className="space-y-1">
                <p className="text-xs sm:text-sm text-zinc-600 dark:text-zinc-400">
                  {language === 'en'
                    ? 'Explore all audiovisual and creative services offered by TRA Agency. Select any formula below to view full details, included gear, and reserve your date:'
                    : 'Découvrez l’ensemble des prestations audiovisuelles et digitales de TRA Agency. Sélectionnez la formule de votre choix pour voir le détail des équipements, des livrables et réserver :'}
                </p>
              </div>

              {/* 4 Services Grid */}
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                {STUDIO_CATALOG_SERVICES.map((srv) => {
                  const srvName = language === 'en' ? srv.nameEn : srv.nameFr;
                  const srvTagline = language === 'en' ? srv.taglineEn : srv.taglineFr;
                  const srvPrice = language === 'en' ? srv.priceTypeEn : srv.priceTypeFr;
                  const srvBadge = language === 'en' ? srv.badgeEn : srv.badgeFr;

                  return (
                    <button
                      key={srv.id}
                      type="button"
                      onClick={() => {
                        setSelectedServiceId(srv.id);
                        setModalStep('details');
                      }}
                      className="group p-5 sm:p-6 rounded-2xl border text-start transition-all duration-200 cursor-pointer flex flex-col justify-between gap-4 bg-zinc-50 dark:bg-[#121318] border-zinc-200 dark:border-zinc-800 hover:border-studio-red/70 hover:bg-zinc-100/80 dark:hover:bg-zinc-800/40 hover:-translate-y-1 hover:shadow-xl shadow-sm relative"
                    >
                      {srvBadge && (
                        <span className="inline-block text-[10px] font-mono font-bold tracking-wider uppercase px-2.5 py-0.5 rounded-full bg-studio-red/15 text-studio-red border border-studio-red/30 w-fit">
                          {srvBadge}
                        </span>
                      )}

                      <div className="space-y-1.5 flex-1">
                        <h4 className="text-base sm:text-lg font-display font-extrabold text-zinc-900 dark:text-white group-hover:text-studio-red transition-colors">
                          {srvName}
                        </h4>
                        <p className="text-xs text-zinc-600 dark:text-zinc-400 line-clamp-2 leading-relaxed">
                          {srvTagline}
                        </p>
                      </div>

                      <div className="pt-3 border-t border-zinc-200/70 dark:border-zinc-800 flex items-center justify-between gap-2">
                        <span className="text-xs sm:text-sm font-extrabold font-mono text-studio-red">
                          {srvPrice}
                        </span>
                        <span className="inline-flex items-center gap-1.5 text-xs font-bold text-zinc-900 dark:text-white group-hover:text-studio-red transition-colors">
                          <span>{language === 'en' ? 'View Formula' : 'Voir la formule'}</span>
                          <ArrowRight className="w-3.5 h-3.5 transition-transform group-hover:translate-x-1" />
                        </span>
                      </div>
                    </button>
                  );
                })}
              </div>
            </div>
          )}

          {/* -----------------------------------------------------------------------
              STEP 1: DETAILS DE LA FORMULE ET DU TARIF PAR HEURE
             ----------------------------------------------------------------------- */}
          {modalStep === 'details' && (
            <div className="space-y-6 animate-in fade-in duration-300">

              {/* Navigation & Quick Switcher for ALL 4 services */}
              <div className="space-y-3">
                <button
                  type="button"
                  onClick={() => setModalStep('catalog')}
                  className="inline-flex items-center gap-1.5 text-xs font-mono text-zinc-500 hover:text-studio-red transition-colors cursor-pointer"
                >
                  <ArrowLeft className="w-3.5 h-3.5" />
                  <span>{language === 'en' ? '← View all services of TRA Agency' : '← Voir toutes les prestations de TRA Agency'}</span>
                </button>

                {/* Quick tabs across all services */}
                <div className="grid grid-cols-2 sm:grid-cols-4 gap-1.5 p-1 rounded-xl bg-zinc-100 dark:bg-zinc-900/90 border border-zinc-200 dark:border-zinc-800 text-[11px] font-mono">
                  {STUDIO_CATALOG_SERVICES.map((s) => (
                    <button
                      key={s.id}
                      type="button"
                      onClick={() => setSelectedServiceId(s.id)}
                      className={`px-2.5 py-1.5 rounded-lg font-bold transition-all text-center truncate cursor-pointer ${
                        selectedServiceId === s.id
                          ? 'bg-studio-red text-white shadow-sm'
                          : 'text-zinc-600 dark:text-zinc-400 hover:text-zinc-900 dark:hover:text-white'
                      }`}
                      title={language === 'en' ? s.nameEn : s.nameFr}
                    >
                      {language === 'en' ? s.nameEn : s.nameFr}
                    </button>
                  ))}
                </div>
              </div>
              
              {/* Formula & Price Highlight Card */}
              <div className="p-6 rounded-2xl bg-zinc-50 dark:bg-[#121318] border border-zinc-200 dark:border-zinc-800/80 flex flex-col sm:flex-row sm:items-center justify-between gap-4">
                <div className="space-y-1">
                  <span className="text-xs font-mono font-bold uppercase tracking-wider text-studio-red">
                    {language === 'en' ? 'Selected Package' : 'Formule Sélectionnée'}
                  </span>
                  <h3 className="text-2xl font-display font-extrabold text-zinc-900 dark:text-white">
                    {activeServiceName}
                  </h3>
                  <p className="text-xs sm:text-sm text-zinc-600 dark:text-zinc-400 font-normal">
                    {language === 'en' ? currentServiceItem.taglineEn : currentServiceItem.taglineFr}
                  </p>
                </div>

                {/* Price Display */}
                <div className="sm:text-end shrink-0 p-3 sm:p-4 rounded-xl bg-white dark:bg-zinc-900 border border-zinc-200 dark:border-zinc-800">
                  <span className="text-[10px] font-mono uppercase text-zinc-500 block">
                    {language === 'en' ? 'Package Rate' : 'Tarif de la formule'}
                  </span>
                  <span className="text-2xl sm:text-3xl font-extrabold font-mono text-studio-red">
                    {language === 'en' ? currentServiceItem.priceTypeEn : currentServiceItem.priceTypeFr}
                  </span>
                </div>
              </div>

              {/* Formula Inclusions: Équipements & Livrables */}
              <div className="space-y-5">
                {/* 1. Équipements inclus */}
                <div className="space-y-3">
                  <h4 className="text-xs font-mono uppercase tracking-wider font-bold text-zinc-900 dark:text-white flex items-center gap-2">
                    <span className="w-1.5 h-1.5 rounded-full bg-studio-red" />
                    <span>{language === 'en' ? 'Included Equipment & Studio Setup:' : 'Matériel & Équipements inclus :'}</span>
                  </h4>

                  <div className="grid grid-cols-1 gap-2">
                    {activeServiceEquipment.map((item, i) => (
                      <div key={i} className="flex items-start gap-2.5 text-xs sm:text-[13px] leading-snug">
                        {item.included ? (
                          <span className="w-4 h-4 rounded-full bg-emerald-500 text-white flex items-center justify-center shrink-0 mt-0.5 shadow-sm">
                            <Check className="w-2.5 h-2.5 stroke-[3.5]" />
                          </span>
                        ) : (
                          <span className="w-4 h-4 rounded-full bg-zinc-300 dark:bg-zinc-700 text-zinc-600 dark:text-zinc-400 flex items-center justify-center shrink-0 mt-0.5">
                            <Minus className="w-2.5 h-2.5 stroke-[3]" />
                          </span>
                        )}
                        <span className={item.included ? 'text-zinc-800 dark:text-zinc-200 font-medium' : 'text-zinc-400 dark:text-zinc-600 line-through'}>
                          {item.text}
                        </span>
                      </div>
                    ))}
                  </div>
                </div>

                {/* 2. Ce que vous recevez (Livrables) */}
                <div className="space-y-3 pt-3 border-t border-zinc-200 dark:border-zinc-800/70">
                  <h4 className="text-xs font-mono uppercase tracking-wider font-bold text-zinc-900 dark:text-white flex items-center gap-2">
                    <span className="w-1.5 h-1.5 rounded-full bg-studio-red" />
                    <span>{language === 'en' ? 'What You Receive (Deliverables):' : 'Ce que vous recevez après la séance :'}</span>
                  </h4>

                  <div className="grid grid-cols-1 gap-2">
                    {activeServiceDeliverables.map((item, i) => (
                      <div key={i} className="flex items-start gap-2.5 text-xs sm:text-[13px] leading-snug">
                        {item.included ? (
                          <span className="w-4 h-4 rounded-full bg-emerald-500 text-white flex items-center justify-center shrink-0 mt-0.5 shadow-sm">
                            <Check className="w-2.5 h-2.5 stroke-[3.5]" />
                          </span>
                        ) : (
                          <span className="w-4 h-4 rounded-full bg-zinc-300 dark:bg-zinc-700 text-zinc-600 dark:text-zinc-400 flex items-center justify-center shrink-0 mt-0.5">
                            <Minus className="w-2.5 h-2.5 stroke-[3]" />
                          </span>
                        )}
                        <span className={item.included ? 'text-zinc-800 dark:text-zinc-200 font-medium' : 'text-zinc-400 dark:text-zinc-600 line-through'}>
                          {item.text}
                        </span>
                      </div>
                    ))}
                  </div>
                </div>
              </div>

              {/* Action Button: Continuer */}
              <div className="pt-4 border-t border-zinc-200 dark:border-zinc-800/80 flex items-center justify-end gap-3">
                <button
                  type="button"
                  onClick={onClose}
                  className="px-5 py-3 rounded-xl text-xs font-medium text-zinc-500 hover:text-zinc-900 dark:hover:text-white transition-colors cursor-pointer"
                >
                  {language === 'en' ? 'Cancel' : 'Annuler'}
                </button>

                <button
                  type="button"
                  onClick={() => setModalStep('form')}
                  className="px-7 py-3.5 rounded-2xl bg-studio-red hover:bg-studio-redHover text-white font-bold text-xs sm:text-sm uppercase tracking-wider flex items-center gap-2 shadow-xl shadow-studio-red/30 transition-all cursor-pointer active:scale-95"
                >
                  <span>{language === 'en' ? 'Continue to Booking' : 'Continuer'}</span>
                  <ArrowRight className="w-4 h-4" />
                </button>
              </div>

            </div>
          )}

          {/* -----------------------------------------------------------------------
              STEP 2: FORMULAIRE DE RÉSERVATION (Informations, Durée, Date & Heure)
             ----------------------------------------------------------------------- */}
          {modalStep === 'form' && (
            <form onSubmit={handleSubmit} className="space-y-6 animate-in fade-in duration-300">
              
              {/* Back Link to Review Formula */}
              <button
                type="button"
                onClick={() => setModalStep('details')}
                className="inline-flex items-center gap-1.5 text-xs font-mono text-zinc-500 hover:text-studio-red transition-colors cursor-pointer"
              >
                <ArrowLeft className="w-3.5 h-3.5" />
                <span>{language === 'en' ? 'Back to formula details' : '← Revoir le détail de la formule'}</span>
              </button>

              {/* Selected Formula & Dynamic Price Summary Pill */}
              <div className="p-4 rounded-2xl bg-zinc-50 dark:bg-[#121318] border border-zinc-200 dark:border-zinc-800 flex flex-col sm:flex-row sm:items-center justify-between gap-3 text-xs">
                <div>
                  <span className="text-[10px] font-mono text-zinc-500 uppercase block">
                    {language === 'en' ? 'Selected Package' : 'Formule'}
                  </span>
                  <span className="font-bold text-zinc-900 dark:text-white text-sm">
                    {activeServiceName} • <span className="text-studio-red">{duration}</span>
                  </span>
                </div>

                {priceCalculation && (
                  <div className="sm:text-end">
                    <span className="text-[10px] font-mono text-zinc-500 uppercase block">
                      {language === 'en' ? 'Estimated Total' : 'Total estimé'}
                    </span>
                    <span className="font-extrabold font-mono text-studio-red text-base">
                      {priceCalculation.totalText}
                    </span>
                    <span className="text-[10px] font-mono text-zinc-400 block">
                      {priceCalculation.detailText}
                    </span>
                  </div>
                )}
              </div>

              {/* 1. Durée de la séance */}
              <div className="space-y-2">
                <label className="text-xs font-mono uppercase tracking-wider text-zinc-900 dark:text-white font-bold flex items-center gap-2">
                  <Clock className="w-3.5 h-3.5 text-studio-red" />
                  <span>{language === 'en' ? '1. Session Duration' : '1. Durée souhaitée'}</span>
                </label>

                <div className="grid grid-cols-2 sm:grid-cols-3 gap-2">
                  {DURATION_OPTIONS.map((opt) => {
                    const optLabel = language === 'en' ? opt.labelEn : opt.labelFr;
                    const isSelectedDuration = duration === optLabel;
                    return (
                      <button
                        key={opt.id}
                        type="button"
                        onClick={() => setDuration(optLabel)}
                        className={`py-2.5 px-3 rounded-xl border text-xs font-medium transition-all text-center cursor-pointer ${
                          isSelectedDuration
                            ? 'bg-studio-red border-studio-red text-white font-bold shadow-md shadow-studio-red/20'
                            : 'bg-zinc-50 dark:bg-zinc-900/60 border-zinc-200 dark:border-zinc-800 text-zinc-700 dark:text-zinc-300 hover:text-zinc-900 dark:hover:text-white hover:border-zinc-300 dark:hover:border-zinc-700'
                        }`}
                      >
                        {optLabel}
                      </button>
                    );
                  })}
                </div>
              </div>

              {/* 2. Calendrier & Heure */}
              <div className="space-y-3.5 p-4 sm:p-5 rounded-2xl bg-zinc-50 dark:bg-zinc-900/40 border border-zinc-200 dark:border-zinc-800">
                <div className="flex items-center justify-between">
                  <div className="flex items-center gap-2 text-xs font-mono uppercase tracking-wider text-zinc-900 dark:text-white font-bold">
                    <Calendar className="w-3.5 h-3.5 text-studio-red" />
                    <span>{language === 'en' ? '2. Date & Time' : '2. Date & Heure'}</span>
                  </div>

                  {/* Month Switcher */}
                  <div className="flex items-center gap-2">
                    <button
                      type="button"
                      onClick={handlePrevMonth}
                      className="w-7 h-7 rounded-lg bg-white dark:bg-zinc-900 border border-zinc-200 dark:border-zinc-800 hover:border-zinc-400 flex items-center justify-center text-zinc-700 dark:text-zinc-400 hover:text-zinc-900 dark:hover:text-white transition-colors cursor-pointer"
                      aria-label="Mois précédent"
                    >
                      <ChevronLeft className="w-4 h-4" />
                    </button>
                    <span className="text-xs font-mono font-bold text-zinc-900 dark:text-white min-w-[110px] text-center">
                      {currentMonthName} {viewMonth.getFullYear()}
                    </span>
                    <button
                      type="button"
                      onClick={handleNextMonth}
                      className="w-7 h-7 rounded-lg bg-white dark:bg-zinc-900 border border-zinc-200 dark:border-zinc-800 hover:border-zinc-400 flex items-center justify-center text-zinc-700 dark:text-zinc-400 hover:text-zinc-900 dark:hover:text-white transition-colors cursor-pointer"
                      aria-label="Mois suivant"
                    >
                      <ChevronRight className="w-4 h-4" />
                    </button>
                  </div>
                </div>

                {/* Calendar Days */}
                <div className="space-y-1.5">
                  <div className="grid grid-cols-7 gap-1 text-center">
                    {weekdays.map((w, idx) => (
                      <span
                        key={w}
                        className={`text-[10px] font-mono uppercase font-bold py-1 ${
                          idx === 6 ? 'text-zinc-400 dark:text-zinc-600' : 'text-zinc-600 dark:text-zinc-400'
                        }`}
                      >
                        {w}
                      </span>
                    ))}
                  </div>

                  <div className="grid grid-cols-7 gap-1 text-center">
                    {calendarDays.map((d, index) => {
                      if (!d) return <div key={`empty-${index}`} className="h-8 sm:h-9" />;

                      const disabled = isPast(d) || isSunday(d);
                      const active = isSelected(d);
                      const current = isToday(d);

                      return (
                        <button
                          key={d.toISOString()}
                          type="button"
                          disabled={disabled}
                          onClick={() => setSelectedDate(d)}
                          className={`h-8 sm:h-9 w-full rounded-xl text-xs font-mono transition-all flex items-center justify-center cursor-pointer select-none relative ${
                            active
                              ? 'bg-studio-red text-white font-bold shadow-md shadow-studio-red/30 scale-105 z-10'
                              : disabled
                              ? 'text-zinc-300 dark:text-zinc-700 cursor-not-allowed bg-transparent'
                              : 'text-zinc-800 dark:text-zinc-200 hover:bg-zinc-200 dark:hover:bg-zinc-800 bg-white dark:bg-zinc-950/60 border border-zinc-200 dark:border-zinc-800/60'
                          } ${current && !active ? 'border-2 border-studio-red text-studio-red font-bold' : ''}`}
                        >
                          <span>{d.getDate()}</span>
                        </button>
                      );
                    })}
                  </div>
                </div>

                {/* Date indicator */}
                <div className="p-2.5 rounded-xl bg-white dark:bg-zinc-950/80 border border-zinc-200 dark:border-zinc-800 text-xs flex items-center justify-between">
                  <span className="text-zinc-500 font-mono text-[11px]">
                    {language === 'en' ? 'Date:' : 'Date choisie :'}
                  </span>
                  <span className="font-bold text-zinc-900 dark:text-white font-mono flex items-center gap-1.5">
                    <Sparkles className="w-3.5 h-3.5 text-studio-red" />
                    <span>{formattedSelectedDate}</span>
                  </span>
                </div>

                {/* Time Slots */}
                <div className="space-y-1.5 pt-2 border-t border-zinc-200 dark:border-zinc-800/70">
                  <span className="text-[11px] font-mono text-zinc-500 uppercase block">
                    {language === 'en' ? 'Start Time:' : 'Heure de début :'}
                  </span>
                  <div className="grid grid-cols-3 sm:grid-cols-5 gap-1.5">
                    {TIME_SLOTS.map((slot) => {
                      const isSlotSelected = selectedTime === slot;
                      return (
                        <button
                          key={slot}
                          type="button"
                          onClick={() => setSelectedTime(slot)}
                          className={`py-2 px-1.5 rounded-xl border text-xs font-mono transition-all text-center cursor-pointer ${
                            isSlotSelected
                              ? 'bg-studio-red border-studio-red text-white font-bold shadow-md shadow-studio-red/20'
                              : 'bg-white dark:bg-zinc-950/70 border-zinc-200 dark:border-zinc-800 text-zinc-700 dark:text-zinc-300 hover:text-zinc-900 dark:hover:text-white'
                          }`}
                        >
                          {slot}
                        </button>
                      );
                    })}
                  </div>
                </div>
              </div>

              {/* 3. Vos Coordonnées */}
              <div className="space-y-3 pt-1">
                <span className="text-xs font-mono uppercase tracking-wider text-zinc-900 dark:text-white font-bold flex items-center gap-2">
                  <User className="w-3.5 h-3.5 text-studio-red" />
                  <span>{language === 'en' ? '3. Contact Information' : '3. Vos coordonnées'}</span>
                </span>

                <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                  {/* Nom complet */}
                  <div className="space-y-1">
                    <label className="block text-xs font-medium text-zinc-700 dark:text-zinc-300">
                      {t('booking_modal', 'name_label')} <span className="text-studio-red">*</span>
                    </label>
                    <input
                      type="text"
                      required
                      placeholder="Ex: Mehdi Alaoui"
                      value={fullName}
                      onChange={(e) => {
                        setFullName(e.target.value);
                        if (errors.fullName) setErrors((prev) => ({ ...prev, fullName: '' }));
                      }}
                      className={`w-full px-3.5 h-11 bg-zinc-50 dark:bg-zinc-900/90 rounded-xl text-xs text-zinc-900 dark:text-white placeholder:text-zinc-400 focus:outline-none transition-colors ${
                        errors.fullName ? 'border-2 border-studio-red' : 'border border-zinc-200 dark:border-zinc-800 focus:border-studio-red'
                      }`}
                    />
                  </div>

                  {/* Téléphone / WhatsApp */}
                  <div className="space-y-1">
                    <label className="block text-xs font-medium text-zinc-700 dark:text-zinc-300">
                      {t('booking_modal', 'phone_label')} <span className="text-studio-red">*</span>
                    </label>
                    <input
                      type="tel"
                      required
                      placeholder="+212 600-000000"
                      value={phone}
                      onChange={(e) => {
                        setPhone(e.target.value);
                        if (errors.phone) setErrors((prev) => ({ ...prev, phone: '' }));
                      }}
                      className={`w-full px-3.5 h-11 bg-zinc-50 dark:bg-zinc-900/90 rounded-xl text-xs font-mono text-zinc-900 dark:text-white placeholder:text-zinc-400 focus:outline-none transition-colors ${
                        errors.phone ? 'border-2 border-studio-red' : 'border border-zinc-200 dark:border-zinc-800 focus:border-studio-red'
                      }`}
                    />
                  </div>
                </div>

                {/* Email (Optionnel) */}
                <div className="space-y-1">
                  <label className="block text-xs font-medium text-zinc-700 dark:text-zinc-300">
                    {t('booking_modal', 'email_label')}
                  </label>
                  <input
                    type="email"
                    placeholder="contact@exemple.com"
                    value={email}
                    onChange={(e) => setEmail(e.target.value)}
                    className="w-full px-3.5 h-11 bg-zinc-50 dark:bg-zinc-900/90 border border-zinc-200 dark:border-zinc-800 rounded-xl text-xs text-zinc-900 dark:text-white placeholder:text-zinc-400 focus:outline-none focus:border-studio-red transition-colors"
                  />
                </div>

                {/* Message / Précisions (Optionnel) */}
                <div className="space-y-1">
                  <label className="block text-xs font-medium text-zinc-700 dark:text-zinc-300">
                    {t('booking_modal', 'notes_label')}
                  </label>
                  <textarea
                    rows={2}
                    placeholder={language === 'en' ? 'Project notes, guests count, topic...' : 'Thématique du projet, nombre d’intervenants...'}
                    value={message}
                    onChange={(e) => setMessage(e.target.value)}
                    className="w-full p-3 bg-zinc-50 dark:bg-zinc-900/90 border border-zinc-200 dark:border-zinc-800 rounded-xl text-xs text-zinc-900 dark:text-white placeholder:text-zinc-400 focus:outline-none focus:border-studio-red transition-colors resize-none leading-relaxed"
                  />
                </div>
              </div>

              {/* Submit Buttons */}
              <div className="pt-4 border-t border-zinc-200 dark:border-zinc-800 flex items-center justify-between gap-4">
                <button
                  type="button"
                  onClick={() => setModalStep('details')}
                  className="px-4 py-2.5 text-xs font-medium text-zinc-500 hover:text-zinc-900 dark:hover:text-white transition-colors cursor-pointer"
                >
                  {language === 'en' ? 'Back' : 'Retour'}
                </button>

                <button
                  type="submit"
                  disabled={isSubmitting}
                  className="px-7 py-3.5 rounded-2xl bg-studio-red hover:bg-studio-redHover disabled:opacity-50 text-white font-bold text-xs sm:text-sm uppercase tracking-wider shadow-xl shadow-studio-red/30 transition-all cursor-pointer flex items-center gap-2.5 active:scale-95"
                >
                  {isSubmitting ? (
                    <>
                      <span className="w-4 h-4 border-2 border-white/30 border-t-white rounded-full animate-spin" />
                      <span>{language === 'en' ? 'Sending...' : 'Transmission...'}</span>
                    </>
                  ) : (
                    <>
                      <WhatsAppIcon className="w-5 h-5 fill-current" />
                      <span>{language === 'en' ? 'Confirm on WhatsApp' : 'Confirmer sur WhatsApp'}</span>
                    </>
                  )}
                </button>
              </div>

            </form>
          )}

          {/* -----------------------------------------------------------------------
              STEP 3: CONFIRMATION VIEW
             ----------------------------------------------------------------------- */}
          {modalStep === 'success' && (
            <div className="py-6 space-y-6 text-center animate-in zoom-in-95 duration-300">
              <div className="w-16 h-16 rounded-full bg-studio-red/15 border border-studio-red/40 text-studio-red flex items-center justify-center mx-auto shadow-xl shadow-studio-red/20">
                <CheckCircle2 className="w-9 h-9" />
              </div>

              <div className="space-y-1.5 max-w-md mx-auto">
                <h3 className="text-2xl font-black text-zinc-900 dark:text-white uppercase tracking-tight">
                  {language === 'en' ? 'Booking Request Sent' : 'Votre demande est transmise'}
                </h3>
                <p className="text-xs sm:text-sm text-zinc-600 dark:text-zinc-400 font-normal leading-relaxed">
                  {language === 'en'
                    ? 'Our technical team at TRA Studio is reviewing your session requirements and will confirm within 24 hours.'
                    : "L'équipe de TRA Studio vous répond sous 24h pour confirmer votre créneau en studio."}
                </p>
              </div>

              {/* Summary Card */}
              <div className="p-5 rounded-2xl bg-zinc-50 dark:bg-zinc-900/60 border border-zinc-200 dark:border-zinc-800 space-y-3 text-xs text-start">
                <div className="border-b border-zinc-200 dark:border-zinc-800 pb-2 flex items-center justify-between">
                  <span className="text-[11px] font-mono uppercase text-zinc-500">
                    {language === 'en' ? 'Session Recap' : 'Récapitulatif de votre séance :'}
                  </span>
                  <span className="text-studio-red font-mono text-[10px] font-bold">
                    TRA STUDIO TÉMARA
                  </span>
                </div>

                <div className="grid grid-cols-1 sm:grid-cols-2 gap-3 text-zinc-700 dark:text-zinc-300">
                  <div>
                    <span className="text-zinc-400 font-mono text-[10px] block">Prestation :</span>
                    <span className="text-zinc-900 dark:text-white font-semibold">{activeServiceName}</span>
                  </div>
                  <div>
                    <span className="text-zinc-400 font-mono text-[10px] block">Durée & Tarif :</span>
                    <span className="text-studio-red font-semibold">{duration} • {priceCalculation?.totalText}</span>
                  </div>
                  <div>
                    <span className="text-zinc-400 font-mono text-[10px] block">Date :</span>
                    <span className="text-zinc-900 dark:text-white font-mono">{formattedSelectedDate}</span>
                  </div>
                  <div>
                    <span className="text-zinc-400 font-mono text-[10px] block">Heure :</span>
                    <span className="text-zinc-900 dark:text-white font-mono">{selectedTime}</span>
                  </div>
                  <div>
                    <span className="text-zinc-400 font-mono text-[10px] block">Responsable :</span>
                    <span className="text-zinc-900 dark:text-white font-semibold">{fullName}</span>
                  </div>
                  <div>
                    <span className="text-zinc-400 font-mono text-[10px] block">Téléphone :</span>
                    <span className="text-zinc-900 dark:text-white font-mono">{phone}</span>
                  </div>
                </div>
              </div>

              {/* Direct WhatsApp & Close Buttons */}
              <div className="space-y-3 pt-2">
                <button
                  type="button"
                  onClick={handleOpenWhatsAppDirectly}
                  className="w-full h-12 rounded-2xl bg-studio-red hover:bg-studio-redHover text-white font-bold text-xs sm:text-sm uppercase tracking-wider flex items-center justify-center gap-2.5 shadow-xl shadow-studio-red/30 transition-all cursor-pointer active:scale-[0.98]"
                >
                  <WhatsAppIcon className="w-5 h-5 fill-current" />
                  <span>{language === 'en' ? 'Chat Directly on WhatsApp' : 'Ouvrir la discussion WhatsApp'}</span>
                  <ExternalLink className="w-4 h-4 ml-1 opacity-80" />
                </button>

                <button
                  type="button"
                  onClick={onClose}
                  className="w-full py-3 rounded-xl bg-zinc-100 hover:bg-zinc-200 dark:bg-zinc-900 dark:hover:bg-zinc-850 border border-zinc-200 dark:border-zinc-800 text-xs font-semibold text-zinc-700 dark:text-zinc-400 hover:text-zinc-900 dark:hover:text-white transition-colors cursor-pointer"
                >
                  {language === 'en' ? 'Close & Return to Website' : 'Fermer et retourner au site'}
                </button>
              </div>
            </div>
          )}

        </div>

      </div>
    </div>
  );
};
