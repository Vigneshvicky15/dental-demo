import clinicConfig from '../config/clinicConfig';

/**
 * Generates a pre-filled WhatsApp click-to-chat URL.
 * Always lets the user review and send the message manually.
 */
export function buildWhatsAppUrl(message) {
  const digits = clinicConfig.contact.whatsappNumber.replace(/[^\d]/g, '');
  const encoded = encodeURIComponent(message);
  return `https://wa.me/${digits}?text=${encoded}`;
}

export function buildAppointmentWhatsAppMessage({
  fullName,
  phone,
  date,
  treatment,
  message,
  lang,
}) {
  if (lang === 'ta') {
    const lines = [
      `வணக்கம் ${clinicConfig.brand.name},`,
      `நான் முன்பதிவு கோரிக்கை அனுப்ப விரும்புகிறேன்:`,
      ``,
      `• பெயர்: ${fullName}`,
      `• தொலைபேசி: ${phone}`,
      `• விருப்பமான தேதி: ${date}`,
      `• சிகிச்சை: ${treatment}`,
    ];
    if (message && message.trim()) {
      lines.push(`• குறிப்பு: ${message.trim()}`);
    }
    lines.push(``);
    lines.push(`தயவுசெய்து கிடைக்கும் நேரத்தை உறுதிப்படுத்தவும். நன்றி!`);
    return lines.join('\n');
  }

  const lines = [
    `Hello ${clinicConfig.brand.name},`,
    `I would like to request a dental appointment:`,
    ``,
    `• Name: ${fullName}`,
    `• Phone: ${phone}`,
    `• Preferred Date: ${date}`,
    `• Treatment: ${treatment}`,
  ];
  if (message && message.trim()) {
    lines.push(`• Message: ${message.trim()}`);
  }
  lines.push(``);
  lines.push(`Please share available time slots. Thank you!`);
  return lines.join('\n');
}

export function buildGeneralWhatsAppMessage(lang, treatmentName) {
  if (lang === 'ta') {
    if (treatmentName) {
      return `வணக்கம் ${clinicConfig.brand.name}, "${treatmentName}" சிகிச்சை பற்றி மேலும் விவரங்கள் மற்றும் முன்பதிவு நேரம் அறிய விரும்புகிறேன்.`;
    }
    return `வணக்கம் ${clinicConfig.brand.name}, பல் மருத்துவ ஆலோசனை மற்றும் முன்பதிவு நேரம் குறித்து விசாரிக்க விரும்புகிறேன்.`;
  }

  if (treatmentName) {
    return `Hello ${clinicConfig.brand.name}, I would like to learn more about ${treatmentName} and check available appointment slots.`;
  }
  return `Hello ${clinicConfig.brand.name}, I would like to enquire about a dental consultation and available appointment slots.`;
}
