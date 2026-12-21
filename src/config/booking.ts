/**
 * Central booking & WhatsApp configuration for TRA Agency.
 * Format for STUDIO_WHATSAPP_NUMBER: international digits only (no '+', spaces, or dashes).
 */
export const STUDIO_WHATSAPP_NUMBER = '212663706437';

export interface BookingFormData {
  fullName: string;
  phone: string;
  email?: string;
  service?: string;
  services?: string[];
  preferredDate?: string;
  preferredTime?: string;
  duration?: string;
  projectIdea?: string;
  message?: string;
  additionalNotes?: string;
}

/**
 * Builds a clean, prestigious, and highly professional Click-to-Chat WhatsApp URL.
 * Formatted with clear sections, visual separators, and bullet points.
 */
export function buildWhatsAppBookingUrl(
  data: BookingFormData,
  customNumber?: string,
  lang: 'fr' | 'en' = 'fr'
): string {
  const targetNumber = (customNumber || STUDIO_WHATSAPP_NUMBER).replace(/[^0-9]/g, '');

  // Extract selected services list
  const servicesList: string[] = [];
  if (data.services && data.services.length > 0) {
    servicesList.push(...data.services);
  } else if (data.service && data.service.trim()) {
    servicesList.push(data.service.trim());
  }

  const projectText = (data.projectIdea || data.message || '').trim();
  const notesText = (data.additionalNotes || '').trim();

  if (lang === 'en') {
    const lines: string[] = [
      '✨ *NEW PROJECT INQUIRY — TRA AGENCY*',
      '━━━━━━━━━━━━━━━━━━━━━━━━━━',
      '',
      '👤 *CLIENT INFORMATION*',
      `• *Full Name:* ${data.fullName.trim()}`,
      `• *Phone / WhatsApp:* ${data.phone.trim()}`,
    ];

    if (data.email && data.email.trim()) {
      lines.push(`• *Email:* ${data.email.trim()}`);
    }

    lines.push('');
    if (servicesList.length > 1) {
      lines.push(`🎯 *REQUESTED SERVICES (Bespoke Project - ${servicesList.length} items)*`);
      servicesList.forEach((s) => lines.push(`• ${s}`));
    } else if (servicesList.length === 1) {
      lines.push('🎯 *REQUESTED SERVICE*');
      lines.push(`• ${servicesList[0]}`);
    }

    if (projectText) {
      lines.push('');
      lines.push('💡 *PROJECT VISION & BRIEF*');
      lines.push(`« ${projectText} »`);
    }

    if (data.preferredDate && data.preferredDate.trim()) {
      lines.push('');
      lines.push('📅 *DESIRED TIMELINE*');
      const timeStr = data.preferredTime && data.preferredTime.trim() ? ` at ${data.preferredTime.trim()}` : '';
      lines.push(`• ${data.preferredDate.trim()}${timeStr}`);
    }

    if (notesText) {
      lines.push('');
      lines.push('📝 *ADDITIONAL SPECIFICATIONS*');
      lines.push(`• ${notesText}`);
    }

    lines.push('');
    lines.push('━━━━━━━━━━━━━━━━━━━━━━━━━━');
    lines.push('📍 _Sent via TRA Agency Official Website (tra-agency.ma)_');

    return `https://wa.me/${targetNumber}?text=${encodeURIComponent(lines.join('\n'))}`;
  }

  // French (Default)
  const lines: string[] = [
    '✨ *NOUVELLE DEMANDE DE PROJET — TRA AGENCY*',
    '━━━━━━━━━━━━━━━━━━━━━━━━━━',
    '',
    '👤 *INFORMATIONS CLIENT*',
    `• *Nom complet :* ${data.fullName.trim()}`,
    `• *Téléphone / WhatsApp :* ${data.phone.trim()}`,
  ];

  if (data.email && data.email.trim()) {
    lines.push(`• *Email :* ${data.email.trim()}`);
  }

  lines.push('');
  if (servicesList.length > 1) {
    lines.push(`🎯 *PRESTATIONS SÉLECTIONNÉES (Projet Sur-Mesure - ${servicesList.length} expertises)*`);
    servicesList.forEach((s) => lines.push(`• ${s}`));
  } else if (servicesList.length === 1) {
    lines.push('🎯 *PRESTATION SOUHAITÉE*');
    lines.push(`• ${servicesList[0]}`);
  }

  if (projectText) {
    lines.push('');
    lines.push('💡 *IDÉE DU PROJET & OBJECTIFS*');
    lines.push(`« ${projectText} »`);
  }

  if (data.preferredDate && data.preferredDate.trim()) {
    lines.push('');
    lines.push('📅 *DATE / PÉRIODE ENVISAGÉE*');
    const timeStr = data.preferredTime && data.preferredTime.trim() ? ` (Créneau : ${data.preferredTime.trim()})` : '';
    lines.push(`• ${data.preferredDate.trim()}${timeStr}`);
  }

  if (notesText) {
    lines.push('');
    lines.push('📝 *DÉTAILS ADDITIONNELS*');
    lines.push(`• ${notesText}`);
  }

  lines.push('');
  lines.push('━━━━━━━━━━━━━━━━━━━━━━━━━━');
  lines.push('📍 _Message transmis via le site officiel tra-agency.ma_');

  return `https://wa.me/${targetNumber}?text=${encodeURIComponent(lines.join('\n'))}`;
}
