import React, { useState, useEffect, useRef, useMemo } from 'react';
import { StudioPackage, StudioSettings } from '../../types';
import { STUDIO_WHATSAPP_NUMBER, buildWhatsAppBookingUrl } from '../../config/booking';
import { addQuote } from '../../data/storage';
import { useThemeLanguage } from '../../context/ThemeLanguageContext';
import {
  StudioServiceItem,
  findServiceSelection,
  SelectedServicePayload,
  AGENCY_PILLARS,
} from '../../data/servicesCatalog';
import {
  X,
  User,
  ChevronLeft,
  ChevronRight,
  Sparkles,
  Check,
  Calendar,
  ArrowRight,
  ArrowLeft,
  ExternalLink,
  CheckCircle2,
  Layers,
  Plus,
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
  const { language } = useThemeLanguage();
  const [isRendered, setIsRendered] = useState(false);
  const [isAnimating, setIsAnimating] = useState(false);

  // Modal Step:
  // 'category' = Displays all sub-services of the clicked category ("GA3 LES SERVICE DYAL DAK NOU3")
  // 'sur-mesure' = Interactive multi-service picker across all 4 pillars
  // 'form' = Personalized project brief & contact form
  // 'success' = WhatsApp confirmation step
  const [modalStep, setModalStep] = useState<'category' | 'sur-mesure' | 'form' | 'success'>('category');

  // Active Pillar (Category) ID
  const [activePillarId, setActivePillarId] = useState<string>('srv-audiovisual-production');

  // Single Selected Sub-Service
  const [selectedSubService, setSelectedSubService] = useState<SelectedServicePayload | null>(null);

  // Multi-Service Selected IDs (for Sur-Mesure)
  const [selectedServiceIds, setSelectedServiceIds] = useState<string[]>([]);

  // Form Fields
  const [fullName, setFullName] = useState<string>('');
  const [email, setEmail] = useState<string>('');
  const [phone, setPhone] = useState<string>('+212 ');
  const [projectDescription, setProjectDescription] = useState<string>('');
  const [additionalNotes, setAdditionalNotes] = useState<string>('');
  const [isFlexibleDate, setIsFlexibleDate] = useState<boolean>(false);
  
  const [selectedDate, setSelectedDate] = useState<Date | null>(() => {
    const d = new Date();
    d.setDate(d.getDate() + 1);
    if (d.getDay() === 0) d.setDate(d.getDate() + 1);
    return d;
  });
  const [selectedTime, setSelectedTime] = useState<string>('14:00');

  // Calendar month navigation
  const [viewMonth, setViewMonth] = useState<Date>(() => new Date());

  // Validation & Submission
  const [errors, setErrors] = useState<{ [key: string]: string }>({});
  const [isSubmitting, setIsSubmitting] = useState<boolean>(false);
  const [generatedWhatsAppUrl, setGeneratedWhatsAppUrl] = useState<string>('');

  const modalContainerRef = useRef<HTMLDivElement>(null);

  // Active Category Pillar
  const activePillar: StudioServiceItem = useMemo(() => {
    return (
      AGENCY_PILLARS.find((p) => p.id === activePillarId) ||
      AGENCY_PILLARS[2]
    );
  }, [activePillarId]);

  // Helper: Find sub-service by ID across all pillars
  const getSubServiceById = (id: string) => {
    for (const pillar of AGENCY_PILLARS) {
      const sub = pillar.subServices.find((s) => s.id === id);
      if (sub) return { pillar, sub };
    }
    return null;
  };

  // Toggle service selection in Sur-Mesure mode
  const toggleService = (subServiceId: string) => {
    setSelectedServiceIds((prev) => {
      if (prev.includes(subServiceId)) {
        return prev.filter((id) => id !== subServiceId);
      } else {
        return [...prev, subServiceId];
      }
    });
    if (errors.services) {
      setErrors((prev) => ({ ...prev, services: '' }));
    }
  };

  // Sync initialService when modal opens
  useEffect(() => {
    if (initialService) {
      if (initialService === 'sur-mesure') {
        setModalStep('sur-mesure');
        return;
      }

      const matchPillar = AGENCY_PILLARS.find(
        (p) =>
          p.id === initialService ||
          p.nameFr.toLowerCase() === initialService.toLowerCase() ||
          p.nameEn.toLowerCase() === initialService.toLowerCase()
      );

      if (matchPillar) {
        setActivePillarId(matchPillar.id);
        setSelectedSubService(null);
        setSelectedServiceIds([]);
        setModalStep('category');
      } else {
        const matchSub = findServiceSelection(initialService);
        if (matchSub) {
          setActivePillarId(matchSub.pillarId);
          setSelectedSubService(matchSub);
          setSelectedServiceIds([matchSub.subServiceId]);
          setModalStep('form');
        } else {
          setModalStep('category');
        }
      }
    } else {
      setModalStep('category');
    }
  }, [initialService, isOpen]);

  // Open / Close Animation
  useEffect(() => {
    if (isOpen) {
      setIsRendered(true);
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
  }, [isOpen]);

  // Calendar Helpers
  const calendarDays = useMemo(() => {
    const year = viewMonth.getFullYear();
    const month = viewMonth.getMonth();
    const firstDay = new Date(year, month, 1);
    const lastDay = new Date(year, month + 1, 0);

    let startDayOfWeek = firstDay.getDay() - 1;
    if (startDayOfWeek === -1) startDayOfWeek = 6;

    const days: (Date | null)[] = [];
    for (let i = 0; i < startDayOfWeek; i++) {
      days.push(null);
    }
    for (let d = 1; d <= lastDay.getDate(); d++) {
      days.push(new Date(year, month, d));
    }
    return days;
  }, [viewMonth]);

  const weekdays = language === 'en' ? WEEKDAYS_EN : WEEKDAYS_FR;
  const currentMonthName = language === 'en' ? MONTHS_EN[viewMonth.getMonth()] : MONTHS_FR[viewMonth.getMonth()];

  const handlePrevMonth = () => {
    setViewMonth((prev) => new Date(prev.getFullYear(), prev.getMonth() - 1, 1));
  };
  const handleNextMonth = () => {
    setViewMonth((prev) => new Date(prev.getFullYear(), prev.getMonth() + 1, 1));
  };

  const isToday = (d: Date) => {
    const now = new Date();
    return (
      d.getDate() === now.getDate() &&
      d.getMonth() === now.getMonth() &&
      d.getFullYear() === now.getFullYear()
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
    if (isFlexibleDate) {
      return language === 'en' ? 'Flexible timeline (to be aligned)' : 'Période flexible / À définir selon le projet';
    }
    if (!selectedDate) return language === 'en' ? 'No date selected' : 'Aucune date sélectionnée';
    
    if (language === 'en') {
      const dayName = ['Sunday', 'Monday', 'Tuesday', 'Wednesday', 'Thursday', 'Friday', 'Saturday'][selectedDate.getDay()];
      const monthName = MONTHS_EN[selectedDate.getMonth()];
      return `${dayName}, ${monthName} ${selectedDate.getDate()}, ${selectedDate.getFullYear()}`;
    }

    const dayName = ['Dimanche', 'Lundi', 'Mardi', 'Mercredi', 'Jeudi', 'Vendredi', 'Samedi'][selectedDate.getDay()];
    const monthName = MONTHS_FR[selectedDate.getMonth()];
    return `${dayName} ${selectedDate.getDate()} ${monthName} ${selectedDate.getFullYear()}`;
  }, [selectedDate, isFlexibleDate, language]);

  // Validation
  const validate = (): boolean => {
    const errs: { [key: string]: string } = {};

    if (selectedServiceIds.length === 0 && !selectedSubService) {
      errs.services = language === 'en' ? 'Please select at least one service.' : 'Veuillez sélectionner au moins une prestation.';
    }

    if (!projectDescription.trim() || projectDescription.trim().length < 5) {
      errs.projectDescription = language === 'en' ? 'Please describe your project idea and requirements.' : 'Veuillez nous parler de l’idée de votre projet et de vos besoins.';
    }

    if (!fullName.trim() || fullName.trim().length < 3) {
      errs.fullName = language === 'en' ? 'Please enter your full name.' : 'Veuillez saisir votre nom complet.';
    }

    const cleanedPhone = phone.replace(/[^0-9]/g, '');
    if (!cleanedPhone || cleanedPhone.length < 8) {
      errs.phone = language === 'en' ? 'Please enter a valid phone number.' : 'Veuillez renseigner un numéro de téléphone valide.';
    }

    if (!isFlexibleDate && !selectedDate) {
      errs.date = language === 'en' ? 'Please select a preferred date or choose flexible.' : 'Veuillez choisir une date ou cocher date flexible.';
    }

    setErrors(errs);
    return Object.keys(errs).length === 0;
  };

  // Submit Handler -> Builds prestigious, executive WhatsApp Message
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
      // Build selected services names with clean pillar context
      const selectedServiceDescriptions: string[] = [];

      if (selectedServiceIds.length > 0) {
        selectedServiceIds.forEach((id) => {
          const found = getSubServiceById(id);
          if (found) {
            const subName = language === 'en' ? found.sub.nameEn : found.sub.nameFr;
            const pilName = language === 'en' ? found.pillar.nameEn : found.pillar.nameFr;
            selectedServiceDescriptions.push(`${subName} (${pilName})`);
          }
        });
      } else if (selectedSubService) {
        const chosenPillar = language === 'en' ? selectedSubService.pillarNameEn : selectedSubService.pillarNameFr;
        const chosenSub = language === 'en' ? selectedSubService.subServiceNameEn : selectedSubService.subServiceNameFr;
        selectedServiceDescriptions.push(`${chosenSub} (${chosenPillar})`);
      } else {
        const chosenPillar = language === 'en' ? activePillar.nameEn : activePillar.nameFr;
        selectedServiceDescriptions.push(chosenPillar);
      }

      const dateStr = selectedDate ? selectedDate.toISOString().split('T')[0] : '';
      const dateDisplay = isFlexibleDate
        ? (language === 'en' ? 'Flexible timeline' : 'Période flexible / À définir')
        : formattedSelectedDate;

      // Build clean, high-prestige WhatsApp URL
      const targetNumber = settings?.whatsappNumber || STUDIO_WHATSAPP_NUMBER;
      const waUrl = buildWhatsAppBookingUrl(
        {
          fullName: fullName.trim(),
          phone: phone.trim(),
          email: email.trim(),
          services: selectedServiceDescriptions,
          projectIdea: projectDescription.trim(),
          preferredDate: dateDisplay,
          preferredTime: isFlexibleDate ? '' : selectedTime,
          additionalNotes: additionalNotes.trim(),
        },
        targetNumber,
        language === 'en' ? 'en' : 'fr'
      );

      // Save local quote backup
      try {
        addQuote({
          fullName: fullName.trim(),
          phone: phone.trim(),
          email: email.trim(),
          instagram: '',
          projectType: selectedServiceDescriptions.join(', '),
          desiredDate: dateStr,
          peopleCount: 1,
          budgetRange: 'Sur devis',
          description: projectDescription.trim(),
          services: selectedServiceDescriptions,
        });
      } catch (err) {
        console.warn('Quote storage skipped', err);
      }

      setGeneratedWhatsAppUrl(waUrl);
      setModalStep('success');

      // Auto redirect to WhatsApp
      window.open(waUrl, '_blank', 'noopener,noreferrer');
    } catch (err) {
      console.error('Reservation error', err);
    } finally {
      setIsSubmitting(false);
    }
  };

  const handleOpenWhatsAppDirectly = () => {
    if (generatedWhatsAppUrl) {
      window.open(generatedWhatsAppUrl, '_blank', 'noopener,noreferrer');
    }
  };

  // When user clicks "Choisir ce service" inside a specific category
  const handleSelectSubService = (subServiceQuery: string) => {
    const match = findServiceSelection(subServiceQuery);
    if (match) {
      setSelectedSubService(match);
      setActivePillarId(match.pillarId);
      setSelectedServiceIds([match.subServiceId]);
    }
    setModalStep('form');
    if (modalContainerRef.current) {
      modalContainerRef.current.scrollTo({ top: 0, behavior: 'smooth' });
    }
  };

  if (!isRendered) return null;

  const pillarTitle = language === 'en' ? activePillar.nameEn : activePillar.nameFr;

  return (
    <div
      className={`fixed inset-0 z-50 flex items-center justify-center p-3 sm:p-4 md:p-6 transition-all duration-300 ${
        isAnimating ? 'opacity-100' : 'opacity-0'
      }`}
      role="dialog"
      aria-modal="true"
      aria-labelledby="booking-modal-title"
    >
      {/* Backdrop */}
      <div
        className="fixed inset-0 bg-black/85 backdrop-blur-md transition-opacity cursor-pointer"
        onClick={onClose}
      />

      {/* Modal Dialog Card */}
      <div
        ref={modalContainerRef}
        className={`relative w-full max-w-3xl bg-[#0c0d11] text-zinc-100 rounded-3xl border border-zinc-800 shadow-2xl flex flex-col max-h-[92vh] overflow-y-auto transform transition-all duration-300 z-10 ${
          isAnimating ? 'scale-100 translate-y-0' : 'scale-95 translate-y-4'
        }`}
      >
        
        {/* Sticky Header */}
        <div className="sticky top-0 z-20 flex items-center justify-between px-6 py-4 sm:py-5 border-b border-zinc-800/80 bg-[#0c0d11]/95 backdrop-blur-md">
          <div className="text-start">
            <h2 id="booking-modal-title" className="font-display font-extrabold text-2xl sm:text-3xl tracking-wide text-white uppercase">
              {modalStep === 'category'
                ? pillarTitle
                : modalStep === 'sur-mesure'
                ? (language === 'en' ? 'Bespoke Multi-Disciplinary Project' : 'Projet Global Sur-Mesure')
                : modalStep === 'form'
                ? (language === 'en' ? 'Your Project Brief & Reservation' : 'Votre Projet & Réservation')
                : (language === 'en' ? 'Reservation Sent' : 'Réservation Enregistrée')}
            </h2>
          </div>

          <button
            type="button"
            onClick={onClose}
            aria-label="Fermer la modal"
            className="w-9 h-9 rounded-full bg-zinc-900 border border-zinc-800 hover:border-studio-red text-zinc-400 hover:text-white flex items-center justify-center transition-colors cursor-pointer"
          >
            <X className="w-4 h-4" />
          </button>
        </div>

        {/* Modal Body */}
        <div className="p-6 sm:p-7 space-y-6">

          {/* =====================================================================
              STEP 1: LISTE DES PRESTATIONS DU PÔLE SÉLECTIONNÉ
             ===================================================================== */}
          {modalStep === 'category' && (
            <div className="space-y-5 animate-in fade-in duration-300 text-start">
              
              {/* Optional Sur-Mesure Mode Banner */}
              <div className="p-4 rounded-2xl bg-zinc-900/90 border border-zinc-800 flex flex-col sm:flex-row items-start sm:items-center justify-between gap-3 shadow-md">
                <div className="flex items-center gap-2.5">
                  <div className="w-8 h-8 rounded-xl bg-studio-red/20 text-studio-red flex items-center justify-center shrink-0">
                    <Layers className="w-4 h-4" />
                  </div>
                  <div>
                    <h4 className="text-xs font-bold text-white uppercase tracking-wider">
                      {language === 'en' ? 'Need to combine multiple services?' : 'Besoin de combiner plusieurs services ?'}
                    </h4>
                    <p className="text-[11px] text-zinc-400 font-normal">
                      {language === 'en'
                        ? 'Select multiple expertise (video, web, marketing, podcast) in one custom brief.'
                        : 'Sélectionnez plusieurs expertises (vidéo, web, marketing, podcast) en un seul projet.'}
                    </p>
                  </div>
                </div>

                <button
                  type="button"
                  onClick={() => setModalStep('sur-mesure')}
                  className="shrink-0 px-4 py-2 rounded-xl bg-zinc-800 hover:bg-studio-red text-white text-xs font-bold uppercase tracking-wider flex items-center gap-1.5 transition-colors cursor-pointer"
                >
                  <span>{language === 'en' ? 'Bespoke Builder' : 'Passer en Sur-Mesure'}</span>
                  <ArrowRight className="w-3.5 h-3.5" />
                </button>
              </div>

              {/* Grid of sub-services for this category */}
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                {activePillar.subServices.map((sub) => {
                  const subTitle = language === 'en' ? sub.nameEn : sub.nameFr;
                  const subDesc = language === 'en' ? sub.descEn : sub.descFr;

                  return (
                    <div
                      key={sub.id}
                      className="p-5 rounded-2xl bg-zinc-900 border border-zinc-800/90 hover:border-studio-red/70 transition-all duration-200 flex flex-col justify-between gap-4 group hover:-translate-y-0.5 shadow-md"
                    >
                      <div className="space-y-2">
                        <div className="flex items-center justify-between">
                          <h5 className="font-bebas text-xl text-white group-hover:text-studio-red transition-colors tracking-wide">
                            {subTitle}
                          </h5>
                          <span className="w-1.5 h-1.5 rounded-full bg-studio-red" />
                        </div>

                        <p className="font-sans text-xs text-zinc-400 leading-relaxed font-normal">
                          {subDesc}
                        </p>

                        {sub.tags && sub.tags.length > 0 && (
                          <div className="flex flex-wrap gap-1.5 pt-1">
                            {sub.tags.slice(0, 3).map((tag, tIdx) => (
                              <span
                                key={tIdx}
                                className="text-[10px] font-mono px-2 py-0.5 rounded-md bg-zinc-950 border border-zinc-800 text-zinc-400"
                              >
                                {tag}
                              </span>
                            ))}
                          </div>
                        )}
                      </div>

                      <button
                        type="button"
                        onClick={() => handleSelectSubService(sub.nameFr)}
                        className="w-full py-2.5 px-3.5 rounded-xl bg-studio-red hover:bg-studio-redHover text-white font-sans font-bold text-xs uppercase tracking-wider flex items-center justify-center gap-2 transition-all cursor-pointer shadow-md shadow-studio-red/20 active:scale-95"
                      >
                        <span>{language === 'en' ? 'Choose this service' : 'Choisir ce service'}</span>
                        <ArrowRight className="w-3.5 h-3.5" />
                      </button>
                    </div>
                  );
                })}
              </div>

            </div>
          )}

          {/* =====================================================================
              STEP 1-BIS: CONFIGURATEUR SUR-MESURE (MULTI-SERVICES ACROSS 4 PILLARS)
             ===================================================================== */}
          {modalStep === 'sur-mesure' && (
            <div className="space-y-6 animate-in fade-in duration-300 text-start">
              
              {/* Header Description & Count */}
              <div className="p-4 sm:p-5 rounded-2xl bg-zinc-900 border border-zinc-800 flex flex-col sm:flex-row sm:items-center justify-between gap-3">
                <div className="space-y-1">
                  <span className="text-xs font-mono uppercase tracking-wider text-studio-red font-bold">
                    {language === 'en' ? 'Bespoke Multi-Service' : 'Sélection Multi-Services'}
                  </span>
                  <p className="text-xs text-zinc-300">
                    {language === 'en'
                      ? 'Select the expertise you wish to combine for your project:'
                      : 'Cochez les prestations que vous souhaitez combiner pour votre projet :'}
                  </p>
                </div>

                <div className="px-3.5 py-1.5 rounded-xl bg-studio-red/20 border border-studio-red/40 text-studio-red text-xs font-mono font-bold self-start sm:self-center">
                  {selectedServiceIds.length} {language === 'en' ? 'selected' : 'sélectionnée(s)'}
                </div>
              </div>

              {errors.services && (
                <p className="text-xs text-studio-red font-medium">{errors.services}</p>
              )}

              {/* The 4 Pillars in Exact Order */}
              <div className="space-y-6">
                {AGENCY_PILLARS.map((pillar) => {
                  const pillarName = language === 'en' ? pillar.nameEn : pillar.nameFr;

                  return (
                    <div key={pillar.id} className="space-y-3">
                      <div className="flex items-center gap-2 pb-1 border-b border-zinc-800">
                        <span className="font-mono text-xs font-bold text-studio-red">
                          PÔLE {pillar.number}
                        </span>
                        <span className="text-zinc-600">//</span>
                        <h4 className="font-display font-bold text-sm uppercase tracking-wider text-white">
                          {pillarName}
                        </h4>
                      </div>

                      <div className="grid grid-cols-1 sm:grid-cols-2 gap-2.5">
                        {pillar.subServices.map((sub) => {
                          const isChecked = selectedServiceIds.includes(sub.id);
                          const subName = language === 'en' ? sub.nameEn : sub.nameFr;
                          const subDesc = language === 'en' ? sub.descEn : sub.descFr;

                          return (
                            <div
                              key={sub.id}
                              onClick={() => toggleService(sub.id)}
                              className={`p-3.5 rounded-xl border transition-all cursor-pointer flex items-start gap-3 select-none ${
                                isChecked
                                  ? 'bg-studio-red/15 border-studio-red text-white shadow-lg shadow-studio-red/20'
                                  : 'bg-zinc-900/80 border-zinc-800 text-zinc-300 hover:border-zinc-700 hover:bg-zinc-900'
                              }`}
                            >
                              <div
                                className={`mt-0.5 w-5 h-5 rounded-lg border flex items-center justify-center shrink-0 transition-colors ${
                                  isChecked
                                    ? 'bg-studio-red border-studio-red text-white'
                                    : 'border-zinc-700 bg-zinc-950'
                                }`}
                              >
                                {isChecked && <Check className="w-3.5 h-3.5 stroke-[3]" />}
                              </div>

                              <div className="space-y-0.5 min-w-0 flex-1">
                                <h5 className="font-bebas text-lg tracking-wide text-white leading-tight">
                                  {subName}
                                </h5>
                                <p className="font-sans text-[11px] text-zinc-400 leading-snug line-clamp-2">
                                  {subDesc}
                                </p>
                              </div>
                            </div>
                          );
                        })}
                      </div>
                    </div>
                  );
                })}
              </div>

              {/* Bottom Sticky Action Bar */}
              <div className="sticky bottom-0 z-20 -mx-6 -mb-6 p-4 sm:p-5 bg-[#0c0d11]/95 backdrop-blur-md border-t border-zinc-800 flex items-center justify-between gap-4">
                <div className="text-start">
                  <span className="text-xs text-white font-mono font-bold block">
                    {selectedServiceIds.length === 0
                      ? (language === 'en' ? 'Select at least 1 service' : 'Sélectionnez au moins 1 prestation')
                      : `${selectedServiceIds.length} ${language === 'en' ? 'prestation(s) selected' : 'prestation(s) sélectionnée(s)'}`}
                  </span>
                  <span className="text-[11px] text-zinc-400 hidden sm:block">
                    {language === 'en'
                      ? 'You can describe your project idea in the next step.'
                      : 'Vous parlerez de l’idée de votre projet à l’étape suivante.'}
                  </span>
                </div>

                <button
                  type="button"
                  disabled={selectedServiceIds.length === 0}
                  onClick={() => {
                    setModalStep('form');
                    if (modalContainerRef.current) {
                      modalContainerRef.current.scrollTo({ top: 0, behavior: 'smooth' });
                    }
                  }}
                  className="px-6 py-3 rounded-2xl bg-studio-red hover:bg-studio-redHover disabled:opacity-40 disabled:cursor-not-allowed text-white font-sans font-bold text-xs sm:text-sm uppercase tracking-wider flex items-center gap-2 transition-all shadow-xl shadow-studio-red/30 cursor-pointer active:scale-95"
                >
                  <span>{language === 'en' ? 'Continue with My Selection' : 'Continuer avec ma sélection'}</span>
                  <ArrowRight className="w-4 h-4" />
                </button>
              </div>

            </div>
          )}

          {/* =====================================================================
              STEP 2: FORMULAIRE DE PROJET (PROJET IDÉE + COORDONNÉES)
             ===================================================================== */}
          {modalStep === 'form' && (
            <form onSubmit={handleSubmit} className="space-y-6 animate-in fade-in duration-300 text-start">
              
              {/* Back to selection button */}
              <button
                type="button"
                onClick={() => setModalStep(selectedServiceIds.length > 1 ? 'sur-mesure' : 'category')}
                className="inline-flex items-center gap-2 text-xs font-mono text-zinc-400 hover:text-studio-red transition-colors cursor-pointer group"
              >
                <ArrowLeft className="w-3.5 h-3.5 transition-transform group-hover:-translate-x-0.5" />
                <span>
                  {selectedServiceIds.length > 1
                    ? (language === 'en' ? 'Modify selected services' : 'Modifier ma sélection de prestations')
                    : (language === 'en' ? 'Back to services list' : 'Revoir la liste des prestations')}
                </span>
              </button>

              {/* SELECTED SERVICES CARD */}
              <div className="p-4 sm:p-5 rounded-2xl bg-gradient-to-r from-zinc-900 via-[#141419] to-zinc-900 border border-studio-red/50 shadow-xl space-y-3">
                <div className="flex items-center justify-between">
                  <div className="flex items-center gap-2">
                    <span className="px-2.5 py-0.5 rounded-full text-[10px] font-mono font-bold uppercase tracking-wider bg-studio-red/20 text-studio-red border border-studio-red/40">
                      {selectedServiceIds.length > 1
                        ? (language === 'en' ? 'Bespoke Project' : 'Projet Sur-Mesure')
                        : pillarTitle}
                    </span>
                    <span className="text-[10px] font-mono text-emerald-400 flex items-center gap-1 font-bold">
                      <Check className="w-3 h-3 stroke-[3]" />
                      <span>{selectedServiceIds.length > 1 ? `${selectedServiceIds.length} expertises` : (language === 'en' ? 'Pre-Selected' : 'Sélectionné')}</span>
                    </span>
                  </div>

                  <button
                    type="button"
                    onClick={() => setModalStep('sur-mesure')}
                    className="shrink-0 px-3 py-1.5 rounded-xl bg-white/10 hover:bg-studio-red text-white font-mono text-xs transition-colors cursor-pointer flex items-center gap-1.5 border border-white/15"
                  >
                    <Plus className="w-3.5 h-3.5" />
                    <span>{language === 'en' ? 'Combine More' : 'Combiner / Modifier'}</span>
                  </button>
                </div>

                {/* Chips of all chosen services */}
                {selectedServiceIds.length > 0 ? (
                  <div className="flex flex-wrap gap-2 pt-1">
                    {selectedServiceIds.map((id) => {
                      const found = getSubServiceById(id);
                      if (!found) return null;
                      const subName = language === 'en' ? found.sub.nameEn : found.sub.nameFr;

                      return (
                        <div
                          key={id}
                          className="px-3 py-1.5 rounded-xl bg-zinc-950 border border-zinc-800 text-xs font-bold text-white flex items-center gap-2 shadow-sm"
                        >
                          <span>{subName}</span>
                          {selectedServiceIds.length > 1 && (
                            <button
                              type="button"
                              onClick={() => toggleService(id)}
                              className="text-zinc-500 hover:text-studio-red transition-colors ml-0.5"
                              title="Retirer cette prestation"
                            >
                              <X className="w-3 h-3" />
                            </button>
                          )}
                        </div>
                      );
                    })}
                  </div>
                ) : (
                  <h3 className="font-bebas text-2xl tracking-wide text-white leading-tight">
                    {selectedSubService
                      ? (language === 'en' ? selectedSubService.subServiceNameEn : selectedSubService.subServiceNameFr)
                      : pillarTitle}
                  </h3>
                )}
              </div>

              {/* 1. IDÉE DU PROJET & OBJECTIFS (CORE SECTION REQUESTED BY USER) */}
              <div className="space-y-3.5 p-4 sm:p-5 rounded-2xl bg-zinc-900/70 border border-zinc-800 shadow-md">
                <span className="text-xs font-mono uppercase tracking-wider text-white font-bold flex items-center gap-2">
                  <Sparkles className="w-3.5 h-3.5 text-studio-red" />
                  <span>
                    {language === 'en' ? '1. Project Vision & Goals' : '1. Idée du Projet & Ce Que Vous Souhaitez'} <span className="text-studio-red">*</span>
                  </span>
                </span>

                <div className="space-y-1.5">
                  <label className="block text-xs font-medium text-zinc-300">
                    {language === 'en'
                      ? 'Tell us about your project idea, goals, format, and what you want to create:'
                      : 'Parlez-nous de l’idée de votre projet, vos objectifs et vos attentes :'} <span className="text-studio-red">*</span>
                  </label>
                  <textarea
                    rows={4}
                    required
                    placeholder={
                      language === 'en'
                        ? 'Describe your project idea: what are your goals, required formats, target audience, preferred style, or deadlines...'
                        : 'Décrivez l’idée de votre projet : quel est votre objectif, le style ou format souhaité, votre audience cible, vos inspirations ou délais...'
                    }
                    value={projectDescription}
                    onChange={(e) => {
                      setProjectDescription(e.target.value);
                      if (errors.projectDescription) setErrors((prev) => ({ ...prev, projectDescription: '' }));
                    }}
                    className={`w-full p-3.5 bg-zinc-950 rounded-xl text-xs text-white placeholder:text-zinc-500 focus:outline-none transition-colors resize-none leading-relaxed ${
                      errors.projectDescription ? 'border-2 border-studio-red' : 'border border-zinc-800 focus:border-studio-red'
                    }`}
                  />
                  {errors.projectDescription && <p className="text-[11px] text-studio-red">{errors.projectDescription}</p>}
                </div>
              </div>

              {/* 2. VOS COORDONNÉES */}
              <div className="space-y-3.5 p-4 sm:p-5 rounded-2xl bg-zinc-900/60 border border-zinc-800">
                <span className="text-xs font-mono uppercase tracking-wider text-white font-bold flex items-center gap-2">
                  <User className="w-3.5 h-3.5 text-studio-red" />
                  <span>{language === 'en' ? '2. Your Contact Information' : '2. Vos Coordonnées'}</span>
                </span>

                <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                  {/* Nom complet */}
                  <div className="space-y-1">
                    <label className="block text-xs font-medium text-zinc-300">
                      {language === 'en' ? 'Full Name' : 'Nom complet'} <span className="text-studio-red">*</span>
                    </label>
                    <input
                      type="text"
                      required
                      placeholder="Ex: Mehdi Bennani"
                      value={fullName}
                      onChange={(e) => {
                        setFullName(e.target.value);
                        if (errors.fullName) setErrors((prev) => ({ ...prev, fullName: '' }));
                      }}
                      className={`w-full px-3.5 h-11 bg-zinc-950 rounded-xl text-xs text-white placeholder:text-zinc-500 focus:outline-none transition-colors ${
                        errors.fullName ? 'border-2 border-studio-red' : 'border border-zinc-800 focus:border-studio-red'
                      }`}
                    />
                    {errors.fullName && <p className="text-[11px] text-studio-red">{errors.fullName}</p>}
                  </div>

                  {/* Téléphone / WhatsApp */}
                  <div className="space-y-1">
                    <label className="block text-xs font-medium text-zinc-300">
                      {language === 'en' ? 'Phone / WhatsApp' : 'Téléphone / WhatsApp'} <span className="text-studio-red">*</span>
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
                      className={`w-full px-3.5 h-11 bg-zinc-950 rounded-xl text-xs font-mono text-white placeholder:text-zinc-500 focus:outline-none transition-colors ${
                        errors.phone ? 'border-2 border-studio-red' : 'border border-zinc-800 focus:border-studio-red'
                      }`}
                    />
                    {errors.phone && <p className="text-[11px] text-studio-red">{errors.phone}</p>}
                  </div>
                </div>

                {/* Email */}
                <div className="space-y-1">
                  <label className="block text-xs font-medium text-zinc-300">
                    {language === 'en' ? 'Email Address (optional)' : 'Adresse Email (facultatif)'}
                  </label>
                  <input
                    type="email"
                    placeholder="contact@exemple.com"
                    value={email}
                    onChange={(e) => setEmail(e.target.value)}
                    className="w-full px-3.5 h-11 bg-zinc-950 rounded-xl text-xs text-white placeholder:text-zinc-500 focus:outline-none border border-zinc-800 focus:border-studio-red transition-colors"
                  />
                </div>
              </div>

              {/* 3. DATE SOUHAITÉE & HEURE */}
              <div className="space-y-3 p-4 sm:p-5 rounded-2xl bg-zinc-900/60 border border-zinc-800">
                <div className="flex items-center justify-between">
                  <div className="flex items-center gap-2 text-xs font-mono uppercase tracking-wider text-white font-bold">
                    <Calendar className="w-3.5 h-3.5 text-studio-red" />
                    <span>{language === 'en' ? '3. Preferred Timeline' : '3. Période ou Date Souhaitée'}</span>
                  </div>

                  {/* Flexible Toggle */}
                  <label className="flex items-center gap-2 cursor-pointer select-none">
                    <input
                      type="checkbox"
                      checked={isFlexibleDate}
                      onChange={(e) => setIsFlexibleDate(e.target.checked)}
                      className="w-4 h-4 rounded text-studio-red focus:ring-0 bg-zinc-900 border-zinc-700"
                    />
                    <span className="text-xs text-zinc-300 font-mono">
                      {language === 'en' ? 'Flexible timeline' : 'Date flexible / À définir'}
                    </span>
                  </label>
                </div>

                {!isFlexibleDate && (
                  <div className="space-y-3 pt-2">
                    {/* Month Switcher */}
                    <div className="flex items-center justify-between border-b border-zinc-800 pb-2">
                      <span className="text-xs font-mono font-bold text-white">
                        {currentMonthName} {viewMonth.getFullYear()}
                      </span>
                      <div className="flex items-center gap-1.5">
                        <button
                          type="button"
                          onClick={handlePrevMonth}
                          className="w-7 h-7 rounded-lg bg-zinc-900 border border-zinc-800 hover:border-zinc-500 flex items-center justify-center text-zinc-300 transition-colors cursor-pointer"
                          aria-label="Mois précédent"
                        >
                          <ChevronLeft className="w-4 h-4" />
                        </button>
                        <button
                          type="button"
                          onClick={handleNextMonth}
                          className="w-7 h-7 rounded-lg bg-zinc-900 border border-zinc-800 hover:border-zinc-500 flex items-center justify-center text-zinc-300 transition-colors cursor-pointer"
                          aria-label="Mois suivant"
                        >
                          <ChevronRight className="w-4 h-4" />
                        </button>
                      </div>
                    </div>

                    {/* Weekday headers */}
                    <div className="grid grid-cols-7 gap-1 text-center">
                      {weekdays.map((wd, i) => (
                        <span key={i} className="text-[10px] font-mono text-zinc-500 font-bold uppercase py-1">
                          {wd}
                        </span>
                      ))}
                    </div>

                    {/* Days grid */}
                    <div className="grid grid-cols-7 gap-1">
                      {calendarDays.map((day, idx) => {
                        if (!day) return <div key={`empty-${idx}`} className="h-8" />;

                        const past = isPast(day);
                        const sunday = isSunday(day);
                        const disabled = past || sunday;
                        const selected = isSelected(day);
                        const today = isToday(day);

                        return (
                          <button
                            key={`day-${idx}`}
                            type="button"
                            disabled={disabled}
                            onClick={() => {
                              setSelectedDate(day);
                              if (errors.date) setErrors((prev) => ({ ...prev, date: '' }));
                            }}
                            className={`h-8 rounded-lg text-xs font-mono transition-all flex items-center justify-center relative cursor-pointer ${
                              selected
                                ? 'bg-studio-red text-white font-bold shadow-md shadow-studio-red/40'
                                : disabled
                                ? 'text-zinc-600 bg-transparent cursor-not-allowed opacity-40'
                                : today
                                ? 'border border-studio-red text-white hover:bg-zinc-800'
                                : 'text-zinc-300 hover:bg-zinc-800 hover:text-white'
                            }`}
                          >
                            <span>{day.getDate()}</span>
                          </button>
                        );
                      })}
                    </div>

                    {/* Time Slots */}
                    <div className="space-y-1.5 pt-2 border-t border-zinc-800">
                      <span className="text-[11px] font-mono text-zinc-400 uppercase block">
                        {language === 'en' ? 'Preferred Starting Hour:' : 'Créneau horaire souhaité :'}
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
                                  ? 'bg-studio-red border-studio-red text-white font-bold shadow-md shadow-studio-red/30'
                                  : 'bg-zinc-950 border-zinc-800 text-zinc-300 hover:text-white hover:border-zinc-700'
                              }`}
                            >
                              {slot}
                            </button>
                          );
                        })}
                      </div>
                    </div>
                  </div>
                )}
              </div>

              {/* 4. DÉTAILS ADDITIONNELS (OPTIONNEL) */}
              <div className="space-y-1.5">
                <label className="block text-xs font-medium text-zinc-400">
                  {language === 'en' ? 'Additional Notes / Equipment (Optional)' : 'Remarques ou besoins particuliers (Optionnel)'}
                </label>
                <textarea
                  rows={2}
                  placeholder={
                    language === 'en'
                      ? 'Any specific equipment requirements, guest count, reference links...'
                      : 'Besoins techniques particuliers, nombre d’intervenants, liens de référence...'
                  }
                  value={additionalNotes}
                  onChange={(e) => setAdditionalNotes(e.target.value)}
                  className="w-full p-3 bg-zinc-950 border border-zinc-800 rounded-xl text-xs text-white placeholder:text-zinc-500 focus:outline-none focus:border-studio-red transition-colors resize-none leading-relaxed"
                />
              </div>

              {/* ACTION BUTTON: CONFIRM VIA WHATSAPP */}
              <div className="pt-2 space-y-3">
                <button
                  type="submit"
                  disabled={isSubmitting}
                  className="w-full h-13 rounded-2xl bg-studio-red hover:bg-studio-redHover text-white font-sans font-bold text-sm uppercase tracking-wider flex items-center justify-center gap-3 shadow-xl shadow-studio-red/30 transition-all cursor-pointer active:scale-[0.98] disabled:opacity-50"
                >
                  <WhatsAppIcon className="w-5 h-5 fill-current" />
                  <span>
                    {language === 'en'
                      ? 'Send Request via WhatsApp'
                      : 'Envoyer ma demande sur WhatsApp'}
                  </span>
                  <ArrowRight className="w-4 h-4 ml-1" />
                </button>

                <p className="text-[11px] text-zinc-500 text-center font-normal">
                  {language === 'en'
                    ? 'Your project brief will open formatted directly in WhatsApp for instant review by TRA Agency.'
                    : 'Votre demande sera transmise directement sur WhatsApp avec l’ensemble de vos prestations et votre vision.'}
                </p>
              </div>

            </form>
          )}

          {/* =====================================================================
              STEP 3: SUCCESS (Direct WhatsApp Link Ready)
             ===================================================================== */}
          {modalStep === 'success' && (
            <div className="text-center py-6 space-y-6 animate-in fade-in zoom-in-95 duration-300">
              <div className="w-16 h-16 rounded-full bg-emerald-500/20 text-emerald-400 border border-emerald-500/30 flex items-center justify-center mx-auto shadow-xl">
                <CheckCircle2 className="w-8 h-8" />
              </div>

              <div className="space-y-2">
                <h3 className="font-bebas text-3xl tracking-wide text-white">
                  {language === 'en' ? 'Project Brief Prepared!' : 'Demande de Projet Prête !'}
                </h3>
                <p className="font-sans text-xs sm:text-sm text-zinc-400 max-w-md mx-auto leading-relaxed">
                  {language === 'en'
                    ? 'Your project details have been professionally formatted. Click below if WhatsApp did not open automatically.'
                    : 'Votre demande a été mise en page avec soin. Cliquez ci-dessous si la conversation WhatsApp ne s’est pas ouverte automatiquement.'}
                </p>
              </div>

              {/* Summary Card */}
              <div className="p-4 rounded-2xl bg-zinc-900 border border-zinc-800 text-xs text-start space-y-2 font-mono">
                <div className="flex justify-between border-b border-zinc-800 pb-2">
                  <span className="text-zinc-500">Prestation(s) :</span>
                  <span className="text-white font-bold">
                    {selectedServiceIds.length > 1
                      ? `${selectedServiceIds.length} expertises sélectionnées`
                      : selectedSubService
                      ? (language === 'en' ? selectedSubService.subServiceNameEn : selectedSubService.subServiceNameFr)
                      : pillarTitle}
                  </span>
                </div>
                <div className="flex justify-between border-b border-zinc-800 pb-2">
                  <span className="text-zinc-500">Période :</span>
                  <span className="text-white">{formattedSelectedDate} {isFlexibleDate ? '' : `(${selectedTime})`}</span>
                </div>
                <div className="flex justify-between">
                  <span className="text-zinc-500">Contact :</span>
                  <span className="text-white">{fullName} • {phone}</span>
                </div>
              </div>

              <div className="space-y-3 pt-2">
                <button
                  type="button"
                  onClick={handleOpenWhatsAppDirectly}
                  className="w-full h-12 rounded-2xl bg-studio-red hover:bg-studio-redHover text-white font-sans font-bold text-xs sm:text-sm uppercase tracking-wider flex items-center justify-center gap-2.5 shadow-xl shadow-studio-red/30 transition-all cursor-pointer active:scale-[0.98]"
                >
                  <WhatsAppIcon className="w-5 h-5 fill-current" />
                  <span>{language === 'en' ? 'Open WhatsApp Chat' : 'Ouvrir la discussion WhatsApp'}</span>
                  <ExternalLink className="w-4 h-4 ml-1 opacity-80" />
                </button>

                <button
                  type="button"
                  onClick={onClose}
                  className="w-full py-3 rounded-xl bg-zinc-900 hover:bg-zinc-800 border border-zinc-800 text-xs font-semibold text-zinc-400 hover:text-white transition-colors cursor-pointer"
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
