/**
 * =========================================================================
 * TRA STUDIO — CENTRAL BOOKING & WHATSAPP CONFIGURATION
 * =========================================================================
 * 
 * To update the official WhatsApp number for TRA Studio:
 * 1. Change the value of `STUDIO_WHATSAPP_NUMBER` below.
 * 2. FORMAT: Pure international digits ONLY (no '+', no spaces, no dashes).
 *    Example: '212663706437' for (+212 663-706437)
 * 
 * =========================================================================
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
 * Builds the official Click-to-Chat WhatsApp URL
 * Uses clean markdown bullets to prevent encoding corruption across devices.
 * Format: https://wa.me/NUMBER?text=ENCODED_MESSAGE
 */
export function buildWhatsAppBookingUrl(
  data: BookingFormData,
  customNumber?: string,
  lang: 'fr' | 'en' = 'fr'
): string {
  const targetNumber = (customNumber || STUDIO_WHATSAPP_NUMBER).replace(/[^0-9]/g, '');

  if (lang === 'en') {
    const lines: string[] = [
      '*NEW BOOKING REQUEST — TRA STUDIO*',
      '',
      `• *Full Name:* ${data.fullName.trim()}`,
      `• *Phone / WhatsApp:* ${data.phone.trim()}`,
    ];

    if (data.email && data.email.trim()) {
      lines.push(`• *Email Address:* ${data.email.trim()}`);
    }

    lines.push(`• *Requested Package:* ${data.service}`);

    if (data.preferredDate && data.preferredDate.trim()) {
      lines.push(`• *Desired Date:* ${data.preferredDate.trim()}`);
    }

    if (data.preferredTime && data.preferredTime.trim()) {
      lines.push(`• *Start Time:* ${data.preferredTime.trim()}`);
    }

    if (data.duration && data.duration.trim()) {
      lines.push(`• *Duration:* ${data.duration.trim()}`);
    }

    if (data.message && data.message.trim()) {
      lines.push('');
      lines.push(`• *Project Details / Notes:*`);
      lines.push(data.message.trim());
    }

    lines.push('');
    lines.push('___');
    lines.push('*TRA Studio — Témara, Morocco*');
    lines.push('_Sent via official website booking portal_');

    const fullText = lines.join('\n');
    return `https://wa.me/${targetNumber}?text=${encodeURIComponent(fullText)}`;
  }

  // Default French format
  const lines: string[] = [
    '*NOUVELLE DEMANDE DE RÉSERVATION — TRA STUDIO*',
    '',
    `• *Nom complet :* ${data.fullName.trim()}`,
    `• *Téléphone :* ${data.phone.trim()}`,
  ];

  if (data.email && data.email.trim()) {
    lines.push(`• *Email :* ${data.email.trim()}`);
  }

  lines.push(`• *Prestation :* ${data.service}`);

  if (data.preferredDate && data.preferredDate.trim()) {
    lines.push(`• *Date prévue :* ${data.preferredDate.trim()}`);
  }

  if (data.preferredTime && data.preferredTime.trim()) {
    lines.push(`• *Heure de début :* ${data.preferredTime.trim()}`);
  }

  if (data.duration && data.duration.trim()) {
    lines.push(`• *Durée souhaitée :* ${data.duration.trim()}`);
  }

  if (data.message && data.message.trim()) {
    lines.push('');
    lines.push(`• *Précisions / Projet :*`);
    lines.push(data.message.trim());
  }

  lines.push('');
  lines.push('___');
  lines.push('*TRA Studio — Témara, Maroc*');
  lines.push('_Demande transmise depuis le site web_');

  const fullText = lines.join('\n');
  return `https://wa.me/${targetNumber}?text=${encodeURIComponent(fullText)}`;
}
