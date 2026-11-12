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
  Zap,
  Tag,
  Camera,
  Mic,
  Smartphone,
  Aperture,
  Tv,
  Headphones,
  ChevronDown,
  ChevronUp,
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

export const STUDIO_SERVICES_LIST = STUDIO_CATALOG_SERVICES.map((s) => ({
  fr: s.nameFr,
  en: s.nameEn,
  id: s.id,
}));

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

const DRAFT_STORAGE_KEY = 'tra_booking_draft_modern_cal_2026';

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
  const [view, setView] = useState<'form' | 'success'>('form');

  // Selected Service ID
  const [selectedServiceId, setSelectedServiceId] = useState<string>('srv-podcast-montage');
  const [isFormulaDetailsOpen, setIsFormulaDetailsOpen] = useState<boolean>(true);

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

  const panelRef = useRef<HTMLDivElement>(null);
  const scrollContainerRef = useRef<HTMLDivElement>(null);

  // Current active catalog service item
  const currentServiceItem: StudioServiceItem = useMemo(() => {
    return (
      STUDIO_CATALOG_SERVICES.find((s) => s.id === selectedServiceId) ||
      STUDIO_CATALOG_SERVICES[1]
    );
  }, [selectedServiceId]);

  // Sync initialService when modal opens or initialService changes
  useEffect(() => {
    if (initialService) {
      const match = STUDIO_CATALOG_SERVICES.find(
        (s) =>
          s.id === initialService ||
          s.nameFr.toLowerCase().includes(initialService.toLowerCase()) ||
          initialService.toLowerCase().includes(s.nameFr.toLowerCase().split(' ')[0]) ||
          s.nameEn.toLowerCase().includes(initialService.toLowerCase()) ||
          initialService.toLowerCase().includes(s.nameEn.toLowerCase().split(' ')[0])
      );
      if (match) {
        setSelectedServiceId(match.id);
      }
    }
  }, [initialService]);

  // Restore draft
  useEffect(() => {
    try {
      const raw = sessionStorage.getItem(DRAFT_STORAGE_KEY);
      if (raw) {
        const draft = JSON.parse(raw);
        if (draft.fullName) setFullName(draft.fullName);
        if (draft.phone) setPhone(draft.phone);
        if (draft.email) setEmail(draft.email);
        if (draft.selectedServiceId) setSelectedServiceId(draft.selectedServiceId);
        if (draft.duration) setDuration(draft.duration);
        if (draft.selectedTime) setSelectedTime(draft.selectedTime);
        if (draft.selectedDateStr) setSelectedDate(new Date(draft.selectedDateStr));
        if (draft.message) setMessage(draft.message);
      }
    } catch {
      // Ignore
    }
  }, []);

  // Save draft
  useEffect(() => {
    if (view === 'success') return;
    try {
      const draft = {
        fullName,
        phone,
        email,
        selectedServiceId,
        duration,
        selectedTime,
        selectedDateStr: selectedDate ? selectedDate.toISOString() : null,
        message,
      };
      sessionStorage.setItem(DRAFT_STORAGE_KEY, JSON.stringify(draft));
    } catch {
      // Ignore
    }
  }, [fullName, phone, email, selectedServiceId, duration, selectedTime, selectedDate, message, view]);

  // Handle drawer open/close
  useEffect(() => {
    if (isOpen) {
      setIsRendered(true);
      setView('form');
      setErrors({});

      const timer = setTimeout(() => {
        setIsAnimating(true);
      }, 20);

      const originalOverflow = document.body.style.overflow;
      const originalPadding = document.body.style.paddingRight;
      const scrollbarWidth = window.innerWidth - document.documentElement.clientWidth;

      document.body.style.overflow = 'hidden';
      if (scrollbarWidth > 0) {
        document.body.style.paddingRight = `${scrollbarWidth}px`;
      }

      return () => {
        clearTimeout(timer);
        document.body.style.overflow = originalOverflow;
        document.body.style.paddingRight = originalPadding;
      };
    } else {
      setIsAnimating(false);
      const timer = setTimeout(() => {
        setIsRendered(false);
      }, 500);
      return () => clearTimeout(timer);
    }
  }, [isOpen]);

  // Calculate dynamic price based on duration
  const priceCalculation = useMemo(() => {
    if (!currentServiceItem) return null;

    if (currentServiceItem.id === 'srv-emission-custom') {
      return {
        rateText: language === 'en' ? 'From 2,500 MAD' : 'À partir de 2 500 DH',
        totalText: language === 'en' ? 'Custom Quote' : 'Sur devis personnalisé',
        detailText: language === 'en' ? 'Calculated based on your project scope' : 'Étudié sur mesure selon votre cahier des charges',
        amountDH: null,
      };
    }

    if (currentServiceItem.id === 'srv-reels-montage') {
      if (duration.includes('4h') || duration.toLowerCase().includes('demi')) {
        return {
          rateText: '1 900 DH / session',
          totalText: '3 500 DH',
          detailText: language === 'en' ? 'Half-day pack (up to 20 reels)' : 'Pack demi-journée (jusqu’à 20 reels)',
          amountDH: 3500,
        };
      }
      if (duration.includes('8h') || duration.toLowerCase().includes('journée')) {
        return {
          rateText: '1 900 DH / session',
          totalText: '6 500 DH',
          detailText: language === 'en' ? 'Full day pack (intensive production)' : 'Pack journée complète (production intensive)',
          amountDH: 6500,
        };
      }
      return {
        rateText: '1 900 DH / session',
        totalText: '1 900 DH',
        detailText: language === 'en' ? 'Standard session (up to 10 reels)' : 'Séance standard (jusqu’à 10 reels)',
        amountDH: 1900,
      };
    }

    // Hourly rate services (Brut: 1000, Montage: 1500, Cyclo: 800, Voix-off: 600)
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
        detailText: language === 'en' ? 'Calculated on duration' : 'Calculé selon durée souhaitée',
        amountDH: null,
      };
    }

    const total = base * hours;
    return {
      rateText: `${base.toLocaleString('fr-FR')} DH / heure`,
      totalText: `${total.toLocaleString('fr-FR')} DH`,
      detailText: `${hours}h × ${base.toLocaleString('fr-FR')} DH/h`,
      amountDH: total,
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

  const isSunday = (d: Date) => {
    return d.getDay() === 0;
  };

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
      if (scrollContainerRef.current) {
        scrollContainerRef.current.scrollTo({ top: 0, behavior: 'smooth' });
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

      // Build WhatsApp URL with language support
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
      sessionStorage.removeItem(DRAFT_STORAGE_KEY);
      setView('success');

      // Auto-open WhatsApp
      try {
        window.open(waUrl, '_blank', 'noopener,noreferrer');
      } catch {
        // Fallback to manual button in confirmation view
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

  const getServiceIcon = (iconName: StudioServiceItem['iconName']) => {
    switch (iconName) {
      case 'Mic':
        return <Mic className="w-4 h-4" />;
      case 'Camera':
        return <Camera className="w-4 h-4" />;
      case 'Smartphone':
        return <Smartphone className="w-4 h-4" />;
      case 'Aperture':
        return <Aperture className="w-4 h-4" />;
      case 'Tv':
        return <Tv className="w-4 h-4" />;
      case 'Headphones':
        return <Headphones className="w-4 h-4" />;
      default:
        return <Camera className="w-4 h-4" />;
    }
  };

  const activeServiceName = language === 'en' ? currentServiceItem.nameEn : currentServiceItem.nameFr;
  const activeServiceBadge = language === 'en' ? currentServiceItem.badgeEn : currentServiceItem.badgeFr;
  const activeServiceEquipment = language === 'en' ? currentServiceItem.equipmentEn : currentServiceItem.equipmentFr;
  const activeServiceDeliverables = language === 'en' ? currentServiceItem.deliverablesEn : currentServiceItem.deliverablesFr;

  return (
    <div
      role="dialog"
      aria-modal="true"
      aria-labelledby="booking-drawer-title"
      className="fixed inset-0 z-50 overflow-hidden"
    >
      {/* 1. CINEMATIC BACKDROP */}
      <div
        className={`fixed inset-0 bg-black/80 backdrop-blur-sm transition-opacity duration-500 ease-out cursor-pointer ${
          isAnimating ? 'opacity-100' : 'opacity-0'
        }`}
        onClick={onClose}
        aria-hidden="true"
      />

      {/* 2. SIDE DRAWER */}
      <div className="fixed inset-0 pointer-events-none flex justify-end">
        <div
          ref={panelRef}
          className={`pointer-events-auto relative w-full max-w-xl lg:max-w-2xl h-full bg-white dark:bg-[#09090b] text-zinc-900 dark:text-white border-l border-zinc-200 dark:border-zinc-800/90 shadow-2xl flex flex-col transition-transform duration-500 ease-[cubic-bezier(0.16,1,0.3,1)] ${
            isAnimating ? 'translate-x-0' : 'translate-x-full'
          }`}
          onClick={(e) => e.stopPropagation()}
        >
          {/* HEADER (Sticky) */}
          <div className="flex-shrink-0 px-6 sm:px-8 pt-7 pb-5 border-b border-zinc-200 dark:border-zinc-800/80 bg-white/95 dark:bg-[#09090b]/95 backdrop-blur-md relative z-20">
            <div className="flex items-start justify-between gap-4">
              <div className="space-y-1.5 pr-4 text-start">
                <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-zinc-100 dark:bg-zinc-900 border border-zinc-200 dark:border-zinc-800 text-[10px] font-mono tracking-widest text-zinc-700 dark:text-zinc-300 uppercase shadow-sm">
                  <span className="w-1.5 h-1.5 rounded-full bg-studio-red animate-pulse" />
                  <span>{language === 'en' ? 'TRA Studio • Online Booking' : 'TRA Studio • Réservation & Tarifs'}</span>
                </div>
                <h2
                  id="booking-drawer-title"
                  className="text-2xl sm:text-3xl font-display font-extrabold text-zinc-900 dark:text-white tracking-tight uppercase"
                >
                  {t('booking_modal', 'title')}
                </h2>
                <p className="text-xs sm:text-sm text-zinc-600 dark:text-zinc-400 font-normal leading-relaxed">
                  {language === 'en'
                    ? 'Explore full package inclusions, transparent prices, and book your session in 2 minutes.'
                    : 'Consultez les détails complets de la formule, les tarifs en direct et réservez votre séance.'}
                </p>
              </div>

              {/* Close Button */}
              <button
                type="button"
                onClick={onClose}
                aria-label={t('booking_modal', 'close')}
                className="w-9 h-9 rounded-full bg-zinc-100 dark:bg-zinc-900 hover:bg-zinc-200 dark:hover:bg-zinc-800 border border-zinc-200 dark:border-zinc-800 text-zinc-600 dark:text-zinc-400 hover:text-zinc-900 dark:hover:text-white flex items-center justify-center transition-all cursor-pointer shrink-0 select-none"
              >
                <X className="w-4 h-4" />
              </button>
            </div>
          </div>

          {/* SCROLLABLE BODY */}
          <div
            ref={scrollContainerRef}
            className="flex-1 overflow-y-auto px-6 sm:px-8 py-6 space-y-6 scrollbar-thin"
          >
            {errors.general && (
              <div className="p-4 rounded-2xl bg-studio-red/10 border border-studio-red/40 text-xs text-studio-red flex items-start gap-3">
                <AlertCircle className="w-4 h-4 text-studio-red shrink-0 mt-0.5" />
                <p className="leading-relaxed">{errors.general}</p>
              </div>
            )}

            {view === 'form' && (
              <form id="booking-modern-form" onSubmit={handleSubmit} className="space-y-6 text-start">
                
                {/* =========================================================================
                    1. SERVICE SELECTOR (Interactive Cards / Tabs)
                   ========================================================================= */}
                <div className="space-y-3">
                  <div className="flex items-center justify-between">
                    <label className="text-xs font-mono uppercase tracking-wider text-zinc-900 dark:text-white font-bold flex items-center gap-2">
                      <span className="w-1.5 h-1.5 rounded-full bg-studio-red" />
                      <span>{language === 'en' ? 'Select Production Service' : '1. Choisissez votre prestation'} <span className="text-studio-red">*</span></span>
                    </label>
                    <span className="text-[10px] font-mono text-zinc-500">
                      {STUDIO_CATALOG_SERVICES.length} {language === 'en' ? 'services available' : 'formules disponibles'}
                    </span>
                  </div>

                  {/* Grid of Selectable Services */}
                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-2.5">
                    {STUDIO_CATALOG_SERVICES.map((srv) => {
                      const isSelectedService = selectedServiceId === srv.id;
                      const sName = language === 'en' ? srv.nameEn : srv.nameFr;
                      const sRate = language === 'en' ? srv.priceTypeEn : srv.priceTypeFr;

                      return (
                        <button
                          key={srv.id}
                          type="button"
                          onClick={() => {
                            setSelectedServiceId(srv.id);
                            setIsFormulaDetailsOpen(true);
                          }}
                          className={`p-3 rounded-2xl border text-start transition-all cursor-pointer relative flex flex-col justify-between gap-2 ${
                            isSelectedService
                              ? 'bg-studio-red/10 border-studio-red text-zinc-900 dark:text-white shadow-md shadow-studio-red/15 ring-1 ring-studio-red'
                              : 'bg-zinc-50 dark:bg-zinc-900/60 border-zinc-200 dark:border-zinc-800 text-zinc-700 dark:text-zinc-300 hover:border-zinc-300 dark:hover:border-zinc-700 hover:bg-zinc-100/80 dark:hover:bg-zinc-850'
                          }`}
                        >
                          <div className="flex items-start justify-between gap-2">
                            <div className="flex items-center gap-2">
                              <span className={`w-7 h-7 rounded-lg flex items-center justify-center shrink-0 ${
                                isSelectedService
                                  ? 'bg-studio-red text-white'
                                  : 'bg-zinc-200 dark:bg-zinc-800 text-zinc-600 dark:text-zinc-400'
                              }`}>
                                {getServiceIcon(srv.iconName)}
                              </span>
                              <span className="text-xs font-bold leading-tight line-clamp-1">
                                {sName}
                              </span>
                            </div>

                            {srv.popular && (
                              <span className="px-1.5 py-0.5 rounded text-[9px] font-mono font-bold bg-studio-red text-white uppercase shrink-0">
                                Best
                              </span>
                            )}
                          </div>

                          <div className="flex items-baseline justify-between pt-1 border-t border-zinc-200/60 dark:border-zinc-800/60">
                            <span className="text-[10px] font-mono text-zinc-500">
                              {language === 'en' ? 'Rate' : 'Tarif'}
                            </span>
                            <span className={`text-xs font-bold font-mono ${
                              isSelectedService ? 'text-studio-red' : 'text-zinc-800 dark:text-zinc-200'
                            }`}>
                              {sRate}
                            </span>
                          </div>
                        </button>
                      );
                    })}
                  </div>
                </div>

                {/* =========================================================================
                    2. EXPANDED FORMULA & PRICING BREAKDOWN CARD
                   ========================================================================= */}
                <div className="p-5 rounded-2xl bg-zinc-50 dark:bg-[#0e0f12] border-2 border-zinc-200 dark:border-zinc-800 space-y-4">
                  {/* Top Bar: Title, Badge, Price Total */}
                  <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3 border-b border-zinc-200 dark:border-zinc-800/80 pb-3.5">
                    <div className="space-y-1">
                      <div className="flex items-center gap-2">
                        <span className="px-2 py-0.5 rounded-full text-[10px] font-mono uppercase font-bold bg-studio-red/15 text-studio-red border border-studio-red/30">
                          {activeServiceBadge}
                        </span>
                        <span className="text-xs font-mono text-zinc-500">
                          {priceCalculation?.rateText}
                        </span>
                      </div>
                      <h4 className="text-base sm:text-lg font-display font-extrabold text-zinc-900 dark:text-white">
                        {activeServiceName}
                      </h4>
                    </div>

                    {/* Calculated Price Pill */}
                    {priceCalculation && (
                      <div className="p-2.5 rounded-xl bg-white dark:bg-zinc-900 border border-zinc-200 dark:border-zinc-800/80 text-start sm:text-end shrink-0 shadow-sm">
                        <span className="text-[10px] font-mono uppercase text-zinc-500 block">
                          {language === 'en' ? 'Estimated Total' : 'Total estimé pour la séance'}
                        </span>
                        <span className="text-lg sm:text-xl font-extrabold font-mono text-studio-red leading-none">
                          {priceCalculation.totalText}
                        </span>
                        <span className="text-[10px] text-zinc-400 block font-mono">
                          {priceCalculation.detailText}
                        </span>
                      </div>
                    )}
                  </div>

                  {/* Toggle details button */}
                  <button
                    type="button"
                    onClick={() => setIsFormulaDetailsOpen(!isFormulaDetailsOpen)}
                    className="w-full flex items-center justify-between text-xs font-semibold text-zinc-700 dark:text-zinc-300 hover:text-studio-red transition-colors cursor-pointer py-1 select-none"
                  >
                    <span className="flex items-center gap-1.5">
                      <Sparkles className="w-3.5 h-3.5 text-studio-red" />
                      <span>
                        {isFormulaDetailsOpen
                          ? (language === 'en' ? 'Hide equipment and deliverables breakdown' : 'Masquer le détail de la formule')
                          : (language === 'en' ? 'View included equipment and deliverables' : 'Afficher les équipements inclus & livrables')}
                      </span>
                    </span>
                    {isFormulaDetailsOpen ? <ChevronUp className="w-4 h-4" /> : <ChevronDown className="w-4 h-4" />}
                  </button>

                  {/* Expanded Checklist details */}
                  {isFormulaDetailsOpen && (
                    <div className="space-y-4 pt-1 animate-in fade-in duration-200">
                      {/* 1. Équipements inclus */}
                      <div className="space-y-2">
                        <span className="text-[11px] font-mono font-bold uppercase tracking-wider text-zinc-500 dark:text-zinc-400 block">
                          {language === 'en' ? 'Included Equipment & Studio Crew:' : 'Matériel régie & équipe incluse :'}
                        </span>
                        <div className="space-y-1.5">
                          {activeServiceEquipment.map((item, idx) => (
                            <div key={idx} className="flex items-start gap-2 text-xs leading-snug">
                              {item.included ? (
                                <span className="w-4 h-4 rounded-full bg-emerald-500 text-white flex items-center justify-center shrink-0 mt-0.5 shadow-sm">
                                  <Check className="w-2.5 h-2.5 stroke-[3.5]" />
                                </span>
                              ) : (
                                <span className="w-4 h-4 rounded-full bg-zinc-300 dark:bg-zinc-700 text-zinc-600 dark:text-zinc-400 flex items-center justify-center shrink-0 mt-0.5">
                                  <Minus className="w-2.5 h-2.5 stroke-[3]" />
                                </span>
                              )}
                              <span className={item.included ? 'text-zinc-800 dark:text-zinc-200' : 'text-zinc-400 dark:text-zinc-600 line-through'}>
                                {item.text}
                              </span>
                            </div>
                          ))}
                        </div>
                      </div>

                      {/* 2. Ce que vous recevez */}
                      <div className="space-y-2 pt-2 border-t border-zinc-200 dark:border-zinc-800/60">
                        <span className="text-[11px] font-mono font-bold uppercase tracking-wider text-zinc-500 dark:text-zinc-400 block">
                          {language === 'en' ? 'Deliverables & Handover:' : 'Ce que vous recevez après le tournage :'}
                        </span>
                        <div className="space-y-1.5">
                          {activeServiceDeliverables.map((item, idx) => (
                            <div key={idx} className="flex items-start gap-2 text-xs leading-snug">
                              {item.included ? (
                                <span className="w-4 h-4 rounded-full bg-emerald-500 text-white flex items-center justify-center shrink-0 mt-0.5 shadow-sm">
                                  <Check className="w-2.5 h-2.5 stroke-[3.5]" />
                                </span>
                              ) : (
                                <span className="w-4 h-4 rounded-full bg-zinc-300 dark:bg-zinc-700 text-zinc-600 dark:text-zinc-400 flex items-center justify-center shrink-0 mt-0.5">
                                  <Minus className="w-2.5 h-2.5 stroke-[3]" />
                                </span>
                              )}
                              <span className={item.included ? 'text-zinc-800 dark:text-zinc-200' : 'text-zinc-400 dark:text-zinc-600 line-through'}>
                                {item.text}
                              </span>
                            </div>
                          ))}
                        </div>
                      </div>
                    </div>
                  )}
                </div>

                {/* =========================================================================
                    3. DURÉE DE LA SÉANCE
                   ========================================================================= */}
                <div className="space-y-2.5">
                  <div className="flex items-center justify-between">
                    <label className="text-xs font-mono uppercase tracking-wider text-zinc-900 dark:text-white font-bold flex items-center gap-2">
                      <Clock className="w-3.5 h-3.5 text-studio-red" />
                      <span>{language === 'en' ? '2. Session Duration' : '2. Durée de la séance'}</span>
                    </label>
                  </div>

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

                {/* =========================================================================
                    4. CALENDRIER INTERACTIF & HORAIRE
                   ========================================================================= */}
                <div className="space-y-4 p-5 rounded-2xl bg-zinc-50 dark:bg-zinc-900/40 border border-zinc-200 dark:border-zinc-800/80">
                  <div className="flex items-center justify-between">
                    <div className="flex items-center gap-2 text-xs font-mono uppercase tracking-wider text-zinc-900 dark:text-white font-bold">
                      <span className="w-1.5 h-1.5 rounded-full bg-studio-red" />
                      <span>{language === 'en' ? '3. Date & Availability' : '3. Calendrier des séances'}</span>
                    </div>

                    {/* Month Switcher */}
                    <div className="flex items-center gap-2">
                      <button
                        type="button"
                        onClick={handlePrevMonth}
                        className="w-7 h-7 rounded-lg bg-white dark:bg-zinc-900 border border-zinc-200 dark:border-zinc-800 hover:border-zinc-400 flex items-center justify-center text-zinc-700 dark:text-zinc-400 hover:text-zinc-900 dark:hover:text-white transition-colors cursor-pointer"
                        aria-label="Previous month"
                      >
                        <ChevronLeft className="w-4 h-4" />
                      </button>
                      <span className="text-xs font-mono font-bold text-zinc-900 dark:text-white min-w-[120px] text-center">
                        {currentMonthName} {viewMonth.getFullYear()}
                      </span>
                      <button
                        type="button"
                        onClick={handleNextMonth}
                        className="w-7 h-7 rounded-lg bg-white dark:bg-zinc-900 border border-zinc-200 dark:border-zinc-800 hover:border-zinc-400 flex items-center justify-center text-zinc-700 dark:text-zinc-400 hover:text-zinc-900 dark:hover:text-white transition-colors cursor-pointer"
                        aria-label="Next month"
                      >
                        <ChevronRight className="w-4 h-4" />
                      </button>
                    </div>
                  </div>

                  {/* Calendar Grid */}
                  <div className="space-y-2">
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
                        if (!d) {
                          return <div key={`empty-${index}`} className="h-9" />;
                        }

                        const disabled = isPast(d) || isSunday(d);
                        const active = isSelected(d);
                        const current = isToday(d);

                        return (
                          <button
                            key={d.toISOString()}
                            type="button"
                            disabled={disabled}
                            onClick={() => setSelectedDate(d)}
                            className={`h-9 w-full rounded-xl text-xs font-mono transition-all flex items-center justify-center cursor-pointer select-none relative ${
                              active
                                ? 'bg-studio-red text-white font-bold shadow-lg shadow-studio-red/30 scale-105 z-10'
                                : disabled
                                ? 'text-zinc-300 dark:text-zinc-700 cursor-not-allowed bg-transparent'
                                : 'text-zinc-800 dark:text-zinc-200 hover:bg-zinc-200 dark:hover:bg-zinc-800 hover:text-zinc-900 dark:hover:text-white bg-white dark:bg-zinc-950/60 border border-zinc-200 dark:border-zinc-800/60'
                            } ${current && !active ? 'border-2 border-studio-red text-studio-red font-bold' : ''}`}
                          >
                            <span>{d.getDate()}</span>
                          </button>
                        );
                      })}
                    </div>
                  </div>

                  {/* Selected Date Indicator Banner */}
                  <div className="p-3 rounded-xl bg-white dark:bg-zinc-950/80 border border-zinc-200 dark:border-zinc-800/80 flex items-center justify-between text-xs">
                    <span className="text-zinc-600 dark:text-zinc-400 font-normal">
                      {language === 'en' ? 'Selected Date:' : 'Date sélectionnée :'}
                    </span>
                    <span className="font-semibold text-zinc-900 dark:text-white font-mono flex items-center gap-1.5">
                      <Sparkles className="w-3.5 h-3.5 text-studio-red" />
                      <span>{formattedSelectedDate}</span>
                    </span>
                  </div>
                  {errors.date && (
                    <span className="text-[11px] text-studio-red font-medium block">{errors.date}</span>
                  )}

                  {/* TIME SLOTS SELECTION */}
                  <div className="space-y-2 pt-2 border-t border-zinc-200 dark:border-zinc-800/70">
                    <label className="block text-xs font-semibold text-zinc-700 dark:text-zinc-300">
                      {t('booking_modal', 'time_label')} :
                    </label>
                    <div className="grid grid-cols-3 sm:grid-cols-5 gap-2">
                      {TIME_SLOTS.map((slot) => {
                        const isSlotSelected = selectedTime === slot;
                        return (
                          <button
                            key={slot}
                            type="button"
                            onClick={() => setSelectedTime(slot)}
                            className={`py-2 px-2 rounded-xl border text-xs font-mono transition-all text-center cursor-pointer ${
                              isSlotSelected
                                ? 'bg-studio-red border-studio-red text-white font-bold shadow-md shadow-studio-red/20'
                                : 'bg-white dark:bg-zinc-950/70 border-zinc-200 dark:border-zinc-800 text-zinc-700 dark:text-zinc-300 hover:text-zinc-900 dark:hover:text-white hover:border-zinc-300 dark:hover:border-zinc-700'
                            }`}
                          >
                            {slot}
                          </button>
                        );
                      })}
                    </div>
                  </div>
                </div>

                {/* =========================================================================
                    5. VOS COORDONNÉES
                   ========================================================================= */}
                <div className="space-y-3.5 pt-2">
                  <div className="flex items-center justify-between border-b border-zinc-200 dark:border-zinc-800/70 pb-2">
                    <span className="text-xs font-mono uppercase tracking-wider text-zinc-900 dark:text-white font-bold flex items-center gap-2">
                      <span className="w-1.5 h-1.5 rounded-full bg-studio-red" />
                      <span>{language === 'en' ? '4. Contact Details' : '4. Vos coordonnées'}</span>
                    </span>
                    <span className="text-[10px] font-mono text-zinc-500">
                      {language === 'en' ? '* Required fields' : '* Obligatoire'}
                    </span>
                  </div>

                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                    {/* Nom complet */}
                    <div className="space-y-1">
                      <label className="block text-xs font-medium text-zinc-700 dark:text-zinc-300">
                        {t('booking_modal', 'name_label')} <span className="text-studio-red">*</span>
                      </label>
                      <div className="relative">
                        <User className="w-4 h-4 text-zinc-400 absolute left-3.5 top-1/2 -translate-y-1/2 pointer-events-none" />
                        <input
                          type="text"
                          required
                          placeholder={t('booking_modal', 'name_placeholder')}
                          value={fullName}
                          onChange={(e) => {
                            setFullName(e.target.value);
                            if (errors.fullName) setErrors((prev) => ({ ...prev, fullName: '' }));
                          }}
                          className={`w-full pl-10 pr-3.5 h-11 bg-zinc-50 dark:bg-zinc-900/90 rounded-xl text-xs text-zinc-900 dark:text-white placeholder:text-zinc-400 dark:placeholder:text-zinc-500 focus:outline-none transition-colors ${
                            errors.fullName
                              ? 'border-2 border-studio-red'
                              : 'border border-zinc-200 dark:border-zinc-800 focus:border-studio-red'
                          }`}
                        />
                      </div>
                      {errors.fullName && (
                        <span className="text-[10px] text-studio-red font-medium block">
                          {errors.fullName}
                        </span>
                      )}
                    </div>

                    {/* Téléphone / WhatsApp */}
                    <div className="space-y-1">
                      <label className="block text-xs font-medium text-zinc-700 dark:text-zinc-300">
                        {t('booking_modal', 'phone_label')} <span className="text-studio-red">*</span>
                      </label>
                      <div className="relative">
                        <Phone className="w-4 h-4 text-zinc-400 absolute left-3.5 top-1/2 -translate-y-1/2 pointer-events-none" />
                        <input
                          type="tel"
                          required
                          placeholder={t('booking_modal', 'phone_placeholder')}
                          value={phone}
                          onChange={(e) => {
                            setPhone(e.target.value);
                            if (errors.phone) setErrors((prev) => ({ ...prev, phone: '' }));
                          }}
                          className={`w-full pl-10 pr-3.5 h-11 bg-zinc-50 dark:bg-zinc-900/90 rounded-xl text-xs text-zinc-900 dark:text-white placeholder:text-zinc-400 dark:placeholder:text-zinc-500 font-mono focus:outline-none transition-colors ${
                            errors.phone
                              ? 'border-2 border-studio-red'
                              : 'border border-zinc-200 dark:border-zinc-800 focus:border-studio-red'
                          }`}
                        />
                      </div>
                      {errors.phone && (
                        <span className="text-[10px] text-studio-red font-medium block">
                          {errors.phone}
                        </span>
                      )}
                    </div>
                  </div>

                  {/* E-mail (Optionnel) */}
                  <div className="space-y-1">
                    <label className="block text-xs font-medium text-zinc-700 dark:text-zinc-300">
                      {t('booking_modal', 'email_label')}
                    </label>
                    <div className="relative">
                      <Mail className="w-4 h-4 text-zinc-400 absolute left-3.5 top-1/2 -translate-y-1/2 pointer-events-none" />
                      <input
                        type="email"
                        placeholder={t('booking_modal', 'email_placeholder')}
                        value={email}
                        onChange={(e) => {
                          setEmail(e.target.value);
                          if (errors.email) setErrors((prev) => ({ ...prev, email: '' }));
                        }}
                        className={`w-full pl-10 pr-3.5 h-11 bg-zinc-50 dark:bg-zinc-900/90 rounded-xl text-xs text-zinc-900 dark:text-white placeholder:text-zinc-400 dark:placeholder:text-zinc-500 focus:outline-none transition-colors ${
                          errors.email
                            ? 'border-2 border-studio-red'
                            : 'border border-zinc-200 dark:border-zinc-800 focus:border-studio-red'
                        }`}
                      />
                    </div>
                  </div>

                  {/* Message (Optionnel) */}
                  <div className="space-y-1">
                    <label className="block text-xs font-medium text-zinc-700 dark:text-zinc-300">
                      {t('booking_modal', 'notes_label')}
                    </label>
                    <textarea
                      rows={2}
                      placeholder={t('booking_modal', 'notes_placeholder')}
                      value={message}
                      onChange={(e) => setMessage(e.target.value)}
                      className="w-full p-3 bg-zinc-50 dark:bg-zinc-900/90 border border-zinc-200 dark:border-zinc-800 rounded-xl text-xs text-zinc-900 dark:text-white placeholder:text-zinc-400 dark:placeholder:text-zinc-500 focus:outline-none focus:border-studio-red transition-colors resize-none leading-relaxed font-normal"
                    />
                  </div>
                </div>

                {/* SUMMARY RECAP BAR */}
                <div className="p-4 rounded-2xl bg-zinc-100 dark:bg-zinc-900/80 border border-zinc-200 dark:border-zinc-800 flex flex-col sm:flex-row sm:items-center justify-between gap-3 text-xs">
                  <div className="space-y-0.5">
                    <span className="text-[10px] font-mono uppercase text-zinc-500 block">
                      {language === 'en' ? 'Selected Package & Duration:' : 'Prestation & Durée sélectionnées :'}
                    </span>
                    <span className="font-bold text-zinc-900 dark:text-white">
                      {activeServiceName} • <span className="text-studio-red">{duration}</span>
                    </span>
                  </div>

                  {priceCalculation && (
                    <div className="sm:text-end">
                      <span className="text-[10px] font-mono uppercase text-zinc-500 block">
                        {language === 'en' ? 'Estimated Total:' : 'Total estimé :'}
                      </span>
                      <span className="font-extrabold font-mono text-studio-red text-sm sm:text-base">
                        {priceCalculation.totalText}
                      </span>
                    </div>
                  )}
                </div>

              </form>
            )}

            {/* CONFIRMATION VIEW */}
            {view === 'success' && (
              <div className="py-6 space-y-6 animate-in zoom-in-95 duration-300 text-center">
                <div className="space-y-3">
                  <div className="w-16 h-16 rounded-full bg-studio-red/15 border border-studio-red/40 text-studio-red flex items-center justify-center mx-auto shadow-xl shadow-studio-red/20">
                    <CheckCircle2 className="w-9 h-9" />
                  </div>

                  <div className="space-y-1.5 max-w-md mx-auto">
                    <span className="inline-block px-3 py-1 rounded-full bg-zinc-100 dark:bg-zinc-900 border border-zinc-200 dark:border-zinc-800 text-[10px] font-mono text-zinc-600 dark:text-zinc-400 uppercase tracking-widest">
                      {language === 'en' ? 'Request Registered' : 'Demande enregistrée'}
                    </span>
                    <h3 className="text-2xl font-black text-zinc-900 dark:text-white uppercase tracking-tight">
                      {language === 'en' ? 'Your booking request is sent.' : 'Votre demande est transmise.'}
                    </h3>
                    <p className="text-xs sm:text-sm text-zinc-600 dark:text-zinc-400 font-normal leading-relaxed">
                      {language === 'en'
                        ? 'Our technical team at TRA Studio is reviewing your session requirements and will confirm within 24 hours.'
                        : "L'équipe technique de TRA Studio vérifie la régie et vous répond sous 24h pour confirmer votre créneau."}
                    </p>
                  </div>
                </div>

                {/* Recap Card */}
                <div className="p-5 rounded-2xl bg-zinc-50 dark:bg-zinc-900/60 border border-zinc-200 dark:border-zinc-800/80 space-y-3 text-xs text-start">
                  <div className="border-b border-zinc-200 dark:border-zinc-800 pb-2 flex items-center justify-between">
                    <span className="text-[11px] font-mono uppercase tracking-wider text-zinc-600 dark:text-zinc-400">
                      {language === 'en' ? 'Session Summary:' : 'Récapitulatif de votre séance :'}
                    </span>
                    <span className="text-studio-red font-mono text-[10px] font-bold">
                      TRA STUDIO TÉMARA
                    </span>
                  </div>

                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-3 text-zinc-700 dark:text-zinc-300">
                    <div>
                      <span className="text-zinc-500 font-mono text-[10px] block">
                        {language === 'en' ? 'Package:' : 'Prestation :'}
                      </span>
                      <span className="text-zinc-900 dark:text-white font-semibold">{activeServiceName}</span>
                    </div>

                    <div>
                      <span className="text-zinc-500 font-mono text-[10px] block">
                        {language === 'en' ? 'Duration & Price:' : 'Durée & Tarif :'}
                      </span>
                      <span className="text-studio-red font-semibold">
                        {duration} {priceCalculation ? `• ${priceCalculation.totalText}` : ''}
                      </span>
                    </div>

                    <div>
                      <span className="text-zinc-500 font-mono text-[10px] block">
                        {language === 'en' ? 'Date:' : 'Date :'}
                      </span>
                      <span className="text-zinc-900 dark:text-white font-mono">{formattedSelectedDate}</span>
                    </div>

                    <div>
                      <span className="text-zinc-500 font-mono text-[10px] block">
                        {language === 'en' ? 'Time:' : 'Heure :'}
                      </span>
                      <span className="text-zinc-900 dark:text-white font-mono">{selectedTime}</span>
                    </div>

                    <div>
                      <span className="text-zinc-500 font-mono text-[10px] block">
                        {language === 'en' ? 'Lead Contact:' : 'Responsable :'}
                      </span>
                      <span className="text-zinc-900 dark:text-white font-semibold">{fullName}</span>
                    </div>

                    <div>
                      <span className="text-zinc-500 font-mono text-[10px] block">
                        {language === 'en' ? 'Phone:' : 'Téléphone :'}
                      </span>
                      <span className="text-zinc-900 dark:text-white font-mono">{phone}</span>
                    </div>
                  </div>
                </div>

                {/* Actions */}
                <div className="space-y-3 pt-2">
                  <button
                    type="button"
                    onClick={handleOpenWhatsAppDirectly}
                    className="w-full h-12 sm:h-13 rounded-2xl bg-studio-red hover:bg-studio-redHover text-white font-bold text-xs sm:text-sm uppercase tracking-wider flex items-center justify-center gap-2.5 shadow-xl shadow-studio-red/30 transition-all cursor-pointer active:scale-[0.98]"
                  >
                    <WhatsAppIcon className="w-5 h-5 fill-current" />
                    <span>
                      {language === 'en'
                        ? 'Chat Directly on WhatsApp'
                        : 'Échanger directement sur WhatsApp'}
                    </span>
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

          {/* STICKY FOOTER */}
          {view === 'form' && (
            <div className="flex-shrink-0 px-6 sm:px-8 py-5 border-t border-zinc-200 dark:border-zinc-800/80 bg-white/95 dark:bg-[#09090b]/95 backdrop-blur-md flex items-center justify-between gap-4">
              <button
                type="button"
                onClick={onClose}
                className="px-4 py-2.5 text-xs font-medium text-zinc-500 hover:text-zinc-900 dark:hover:text-zinc-300 transition-colors cursor-pointer"
              >
                {t('booking_modal', 'cancel_btn')}
              </button>

              <button
                type="submit"
                form="booking-modern-form"
                disabled={isSubmitting}
                className="inline-flex items-center gap-2.5 px-6 sm:px-7 py-3 rounded-full bg-studio-red hover:bg-studio-redHover disabled:opacity-50 text-white font-bold text-xs uppercase tracking-wider shadow-lg shadow-studio-red/25 transition-all cursor-pointer active:scale-95"
              >
                {isSubmitting ? (
                  <>
                    <span className="w-3.5 h-3.5 border-2 border-white/30 border-t-white rounded-full animate-spin" />
                    <span>{language === 'en' ? 'Sending...' : 'Transmission...'}</span>
                  </>
                ) : (
                  <>
                    <WhatsAppIcon className="w-4 h-4 fill-current" />
                    <span>{t('booking_modal', 'submit_btn')}</span>
                  </>
                )}
              </button>
            </div>
          )}
        </div>
      </div>
    </div>
  );
};
