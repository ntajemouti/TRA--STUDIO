/**
 * Central booking & WhatsApp configuration for TRA Agency.
 * Format for STUDIO_WHATSAPP_NUMBER: international digits only (no '+', spaces, or dashes).
 */
export const STUDIO_WHATSAPP_NUMBER = '212663706437';

export interface BookingFormData {
  fullName: string;
  phone: string;
  email?: string;
  service: string;
  preferredDate?: string;
  preferredTime?: string;
  duration?: string;
  message?: string;
}

/**
 * Builds a clean, professional Click-to-Chat WhatsApp URL.
 */
export function buildWhatsAppBookingUrl(
  data: BookingFormData,
  customNumber?: string,
  lang: 'fr' | 'en' = 'fr'
): string {
  const targetNumber = (customNumber || STUDIO_WHATSAPP_NUMBER).replace(/[^0-9]/g, '');

  if (lang === 'en') {
    const lines: string[] = [
      'BOOKING REQUEST - TRA AGENCY',
      '',
      'Client Details:',
      `Full Name: ${data.fullName.trim()}`,
      `Phone: ${data.phone.trim()}`,
    ];

    if (data.email && data.email.trim()) {
      lines.push(`Email: ${data.email.trim()}`);
    }

    lines.push('');
    lines.push('Session Summary:');
    lines.push(`Service: ${data.service}`);

    if (data.preferredDate && data.preferredDate.trim()) {
      lines.push(`Date: ${data.preferredDate.trim()}`);
    }

    if (data.preferredTime && data.preferredTime.trim()) {
      lines.push(`Start Time: ${data.preferredTime.trim()}`);
    }

    if (data.duration && data.duration.trim()) {
      lines.push(`Duration: ${data.duration.trim()}`);
    }

    if (data.message && data.message.trim()) {
      lines.push('');
      lines.push('Additional Notes:');
      lines.push(data.message.trim());
    }

    lines.push('');
    lines.push('TRA Agency - Temara');

    return `https://wa.me/${targetNumber}?text=${encodeURIComponent(lines.join('\n'))}`;
  }

  const lines: string[] = [
    'DEMANDE DE RESERVATION - TRA AGENCY',
    '',
    'Coordonnees du client :',
    `Nom complet : ${data.fullName.trim()}`,
    `Telephone : ${data.phone.trim()}`,
  ];

  if (data.email && data.email.trim()) {
    lines.push(`Email : ${data.email.trim()}`);
  }

  lines.push('');
  lines.push('Details de la seance :');
  lines.push(`Prestation : ${data.service}`);

  if (data.preferredDate && data.preferredDate.trim()) {
    lines.push(`Date souhaitee : ${data.preferredDate.trim()}`);
  }

  if (data.preferredTime && data.preferredTime.trim()) {
    lines.push(`Heure de debut : ${data.preferredTime.trim()}`);
  }

  if (data.duration && data.duration.trim()) {
    lines.push(`Duree : ${data.duration.trim()}`);
  }

  if (data.message && data.message.trim()) {
    lines.push('');
    lines.push('Precisions sur le projet :');
    lines.push(data.message.trim());
  }

  lines.push('');
  lines.push('TRA Agency - Temara');

  return `https://wa.me/${targetNumber}?text=${encodeURIComponent(lines.join('\n'))}`;
}
