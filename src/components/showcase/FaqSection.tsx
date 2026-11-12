import React, { useState } from 'react';
import { ArrowUpRight, MessageCircle } from 'lucide-react';
import { ScrollReveal } from '../ui/ScrollReveal';
import { STUDIO_WHATSAPP_NUMBER } from '../../config/booking';
import { useThemeLanguage } from '../../context/ThemeLanguageContext';

interface FaqItem {
  id: string;
  number: string;
  questionFr: string;
  answerFr: string;
  questionEn: string;
  answerEn: string;
}

interface FaqSectionProps {
  onStartBooking?: () => void;
}

const FAQS: FaqItem[] = [
  {
    id: 'faq-1',
    number: '01',
    questionFr: 'Quels types de prestations propose TRA Studio ?',
    answerFr:
      "Nous accompagnons créateurs, entreprises et marques à travers plusieurs expertises : l'enregistrement de podcasts multicaméras 4K (avec micros broadcast Shure), la production de formats courts verticaux pour les réseaux sociaux (Reels, TikTok, Shorts), les interviews de fond, ainsi que les shootings photo et vidéo sur notre cyclorama blanc. Selon vos objectifs, vous pouvez opter pour une formule avec rushs bruts remis immédiatement, ou pour une prise en charge complète avec montage, étalonnage et mastering sonore.",
    questionEn: 'What types of production services does TRA Studio offer?',
    answerEn:
      'We support creators, brands, and agencies across multiple production tiers: multi-camera 4K podcast recording (powered by Shure SM7B broadcast microphones), high-impact short-form vertical video production (Reels, TikTok, Shorts), executive interviews, and photoshoots on our seamless white cyclorama. Depending on your goals, you can choose raw footage delivery immediately after shooting, or full post-production with editing, color grading, and audio mastering.',
  },
  {
    id: 'faq-2',
    number: '02',
    questionFr: 'Comment réserver une séance au studio ?',
    answerFr:
      "La réservation s'effectue directement en ligne en toute simplicité : parcourez nos formules dans la section Services, choisissez votre prestation et sélectionnez votre date et votre créneau horaire parmi nos disponibilités du lundi au samedi (de 10h à 18h). Dès validation, notre équipe prépare le plateau technique pour votre venue. Vous pouvez également échanger directement avec nous via WhatsApp.",
    questionEn: 'How can I book a session at the studio?',
    answerEn:
      'Booking is straightforward through our online platform: explore our packages in the Services section, select your preferred formula, and choose your preferred date and time slot from Monday to Saturday (10:00 AM to 6:00 PM). Upon confirmation via WhatsApp, our technical team prepares the studio set and calibration for your session.',
  },
  {
    id: 'faq-3',
    number: '03',
    questionFr: 'Puis-je venir avec mon propre concept ou scénario ?',
    answerFr:
      "Absolument. Vous conservez l'entière direction artistique et éditoriale de vos contenus. Que vous arriviez avec un conducteur détaillé, un script ou simplement une idée directrice, nous adaptons le plateau (disposition des micros, cadrages, ambiance lumineuse et néons) pour sublimer votre univers sans jamais le dénaturer.",
    questionEn: 'Can I bring my own creative concept or script?',
    answerEn:
      'Absolutely. You maintain complete creative and editorial ownership over your content. Whether you arrive with a detailed storyboard, a full script, or an outline concept, we adapt the studio setup (microphone placement, camera framing, lighting atmosphere, and accent colors) to elevate your identity.',
  },
  {
    id: 'faq-4',
    number: '04',
    questionFr: 'Comment obtenir un devis personnalisé ?',
    answerFr:
      "Pour les projets d'envergure, les besoins de tournage sur une demi-journée ou journée complète, ou les formats nécessitant des décors et configurations sur mesure, contactez-nous par WhatsApp. Nous analysons vos contraintes techniques et vous transmettons un devis précis sous 24 à 48 heures.",
    questionEn: 'How can I request a customized quote for large projects?',
    answerEn:
      'For extensive projects, full-day filming, recurring series, or custom set design requirements, please reach out to us directly on WhatsApp. We assess your technical specifications and provide a detailed, transparent proposal within 24 to 48 hours.',
  },
  {
    id: 'faq-5',
    number: '05',
    questionFr: 'Combien de temps à l’avance faut-il réserver ?',
    answerFr:
      "Nous vous conseillons de réserver entre 3 et 7 jours à l'avance afin de vous assurer de la disponibilité du créneau qui vous convient le mieux. Pour les demandes urgentes ou les opportunités de dernière minute, écrivez-nous directement sur WhatsApp : nous faisons le maximum pour vous proposer une solution selon le planning du jour.",
    questionEn: 'How far in advance should I book my session?',
    answerEn:
      'We recommend booking 3 to 7 days in advance to secure your preferred date and time slot. For urgent or last-minute opportunities, text us directly on WhatsApp and we will do our best to accommodate your production based on studio availability.',
  },
  {
    id: 'faq-6',
    number: '06',
    questionFr: 'Puis-je demander des modifications après la production ?',
    answerFr:
      'Oui. Toutes nos formules incluant la post-production comprennent un tour de révision complet. Vous recevez une première version de travail pour vérifier le rythme, les coupes, le mixage voix et le titrage. Nous appliquons vos retours avec soin avant de vous livrer la version finale masterisée en très haute définition.',
    questionEn: 'Can I request edits and revisions after the video is produced?',
    answerEn:
      'Yes. All our post-production packages include a full revision round. You receive a first review cut to verify pacing, cuts, audio balancing, and animated captions. We apply your feedback diligently before delivering your mastered 4K final files.',
  },
];

export const FaqSection: React.FC<FaqSectionProps> = ({ onStartBooking }) => {
  const { t, language } = useThemeLanguage();
  const [openId, setOpenId] = useState<string | null>('faq-1');

  const toggleItem = (id: string) => {
    setOpenId((prev) => (prev === id ? null : id));
  };

  const whatsappHref = `https://wa.me/${STUDIO_WHATSAPP_NUMBER.replace(/[^0-9]/g, '')}?text=${encodeURIComponent(
    language === 'en'
      ? 'Hello TRA Studio, I would like to inquire about your production packages and studio availability.'
      : 'Bonjour TRA Studio, je souhaite échanger à propos de vos prestations et disponibilités.'
  )}`;

  return (
    <section
      id="faq"
      className="py-16 sm:py-24 lg:py-28 bg-zinc-50 dark:bg-studio-bg text-zinc-900 dark:text-white scroll-mt-20 relative overflow-hidden border-t border-zinc-200 dark:border-zinc-900/80 transition-colors duration-250"
    >
      {/* Ambient background glow */}
      <div
        className="absolute top-1/2 left-1/3 -translate-y-1/2 w-[600px] h-[500px] bg-studio-red/5 rounded-full blur-[170px] pointer-events-none"
        aria-hidden="true"
      />

      <div className="w-full max-w-[1920px] mx-auto px-4 sm:px-6 md:px-10 lg:px-12 xl:px-16 2xl:px-20 relative z-10">
        
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-14 xl:gap-20 items-start">
          
          {/* LEFT COLUMN: Section Title & WhatsApp Card */}
          <div className="lg:col-span-5 space-y-6 lg:sticky lg:top-28 text-start">
            
            <ScrollReveal animation="fade-down" duration={600}>
              <div className="space-y-4 sm:space-y-5">
                <div className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full bg-white dark:bg-zinc-900/90 border border-zinc-200 dark:border-zinc-800 text-[11px] font-mono tracking-widest text-zinc-600 dark:text-zinc-400 uppercase shadow-sm">
                  <span className="w-1.5 h-1.5 rounded-full bg-studio-red" />
                  <span>{t('faq', 'badge')}</span>
                </div>

                <h2 className="text-3xl sm:text-4xl md:text-5xl font-display font-extrabold uppercase tracking-normal text-zinc-900 dark:text-white leading-snug">
                  {t('faq', 'title')}
                </h2>

                <p className="text-sm sm:text-base md:text-lg text-zinc-600 dark:text-zinc-400 font-normal leading-relaxed pt-1">
                  {t('faq', 'subtitle')}
                </p>
              </div>
            </ScrollReveal>

            {/* Desktop WhatsApp Card */}
            <div className="hidden lg:block pt-4">
              <ScrollReveal animation="fade-up" delay={120} duration={600}>
                <div className="p-6 rounded-3xl bg-white dark:bg-zinc-900/60 border border-zinc-200 dark:border-zinc-800/80 backdrop-blur-sm shadow-md dark:shadow-xl space-y-4">
                  <h3 className="text-base font-bold text-zinc-900 dark:text-white tracking-tight">
                    {language === 'en'
                      ? 'Have a specific project in mind? Let’s talk.'
                      : 'Vous avez un projet en tête ? Parlons-en.'}
                  </h3>
                  <p className="text-xs text-zinc-600 dark:text-zinc-400 font-normal leading-relaxed">
                    {language === 'en'
                      ? 'Our team is at your service to review your technical requirements, calibrate the studio set, and schedule your next session.'
                      : 'Notre équipe est à votre écoute pour évaluer vos besoins, adapter le plateau et planifier votre prochaine session.'}
                  </p>
                  <div className="pt-2 flex flex-col sm:flex-row items-stretch gap-3">
                    <a
                      href={whatsappHref}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="inline-flex items-center justify-center gap-2 px-5 py-3 rounded-full bg-studio-red hover:bg-studio-redHover text-white text-xs font-bold tracking-wide shadow-lg shadow-studio-red/25 transition-all active:scale-95 cursor-pointer"
                    >
                      <MessageCircle className="w-4 h-4" />
                      <span>{t('faq', 'contact_btn')}</span>
                      <ArrowUpRight className="w-3.5 h-3.5 opacity-90" />
                    </a>
                  </div>
                </div>
              </ScrollReveal>
            </div>

          </div>

          {/* RIGHT COLUMN: Interactive Accordion */}
          <div className="lg:col-span-7 space-y-3 text-start">
            <div className="divide-y divide-zinc-200 dark:divide-zinc-800/90 border-y border-zinc-200 dark:border-zinc-800/90">
              {FAQS.map((item) => {
                const isOpen = openId === item.id;
                const question = language === 'en' ? item.questionEn : item.questionFr;
                const answer = language === 'en' ? item.answerEn : item.answerFr;

                return (
                  <div key={item.id} className="transition-colors duration-200">
                    <button
                      type="button"
                      onClick={() => toggleItem(item.id)}
                      className="w-full py-5 sm:py-6 flex items-start justify-between gap-4 text-start cursor-pointer group focus:outline-none select-none"
                    >
                      <div className="flex items-start gap-3 sm:gap-4 flex-1">
                        <span className="font-mono text-xs font-bold text-studio-red shrink-0 pt-0.5">
                          {item.number}
                        </span>
                        <h3
                          className={`text-sm sm:text-base md:text-lg font-bold tracking-tight transition-colors duration-200 ${
                            isOpen
                              ? 'text-studio-red'
                              : 'text-zinc-900 dark:text-zinc-100 group-hover:text-studio-red'
                          }`}
                        >
                          {question}
                        </h3>
                      </div>

                      <div
                        className={`w-6 h-6 rounded-full flex items-center justify-center shrink-0 transition-colors duration-200 mt-0.5 ${
                          isOpen ? 'text-studio-red' : 'text-zinc-400 group-hover:text-zinc-600 dark:group-hover:text-zinc-200'
                        }`}
                      >
                        <span className="relative w-3.5 h-3.5 flex items-center justify-center">
                          <span className="absolute w-3.5 h-[2px] bg-current rounded-full transition-transform duration-300" />
                          <span
                            className={`absolute h-3.5 w-[2px] bg-current rounded-full transition-transform duration-300 ${
                              isOpen ? 'scale-y-0 opacity-0' : 'scale-y-100 opacity-100'
                            }`}
                          />
                        </span>
                      </div>
                    </button>

                    {/* Accordion Body */}
                    <div
                      className={`grid transition-[grid-template-rows,opacity] duration-300 ease-out overflow-hidden ${
                        isOpen ? 'grid-rows-[1fr] opacity-100' : 'grid-rows-[0fr] opacity-0'
                      }`}
                    >
                      <div className="overflow-hidden">
                        <div className="pb-6 sm:pb-7 pl-7 sm:pl-10 pr-2 sm:pr-8 text-xs sm:text-sm lg:text-base text-zinc-600 dark:text-zinc-300 font-normal leading-relaxed">
                          {answer}
                        </div>
                      </div>
                    </div>
                  </div>
                );
              })}
            </div>

            {/* Mobile Contact CTA */}
            <div className="lg:hidden pt-4">
              <ScrollReveal animation="fade-up" delay={150} duration={600}>
                <div className="p-6 rounded-2xl bg-white dark:bg-zinc-900/60 border border-zinc-200 dark:border-zinc-800/80 shadow-md space-y-3">
                  <h3 className="text-base font-bold text-zinc-900 dark:text-white tracking-tight">
                    {language === 'en'
                      ? 'Have a specific project in mind? Let’s talk.'
                      : 'Vous avez un projet en tête ? Parlons-en.'}
                  </h3>
                  <p className="text-xs text-zinc-600 dark:text-zinc-400 font-normal leading-relaxed">
                    {language === 'en'
                      ? 'Our team is at your service to review your technical requirements, calibrate the studio set, and schedule your next session.'
                      : 'Notre équipe est à votre écoute pour évaluer vos besoins, adapter le plateau et planifier votre prochaine session.'}
                  </p>
                  <div className="pt-2">
                    <a
                      href={whatsappHref}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="inline-flex items-center justify-center gap-2 px-5 py-2.5 rounded-full bg-studio-red hover:bg-studio-redHover text-white text-xs font-bold tracking-wide shadow-lg shadow-studio-red/25 transition-all active:scale-95 cursor-pointer w-full"
                    >
                      <MessageCircle className="w-3.5 h-3.5" />
                      <span>{t('faq', 'contact_btn')}</span>
                      <ArrowUpRight className="w-3 h-3 opacity-80" />
                    </a>
                  </div>
                </div>
              </ScrollReveal>
            </div>

          </div>

        </div>

      </div>
    </section>
  );
};
