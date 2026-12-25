/**
 * Central Clinic Configuration
 * ---------------------------------------------------------------------------
 * Update the values in this single file to customize SmileCare Dental Studio
 * across the entire website (navbar, hero, doctor profile, appointment form,
 * WhatsApp links, phone calls, contact section, footer, and metadata).
 *
 * NOTE: This project is a portfolio demonstration website. Placeholder values
 * are intentionally left editable so no fabricated medical credentials,
 * patient reviews, awards, or clinic achievements are displayed.
 */

export const clinicConfig = {
  isDemo: true,

  brand: {
    name: 'SmileCare Dental Studio',
    shortName: 'SmileCare',
    nameTa: 'ஸ்மைல்கேர் டென்டல் ஸ்டுடியோ',
    taglineEn: 'Modern Gentle Dental Care',
    taglineTa: 'நவீன மென்மையான பல் மருத்துவம்',
    locationEn: 'Coimbatore, Tamil Nadu',
    locationTa: 'கோயம்புத்தூர், தமிழ்நாடு',
  },

  contact: {
    /** Display phone number (used on buttons & contact cards) */
    phoneDisplay: '+91 98765 43210',
    /** Digits with country code for tel: links */
    phoneHref: '+919876543210',
    /** WhatsApp number in international format without spaces or symbols */
    whatsappNumber: '919876543210',
    /** WhatsApp display string */
    whatsappDisplay: '+91 98765 43210',
    /** Optional email placeholder */
    email: 'hello@smilecaredemo.example',
  },

  address: {
    en: '[Clinic Address], Coimbatore, Tamil Nadu',
    ta: '[கிளினிக் முகவரி], கோயம்புத்தூர், தமிழ்நாடு',
    landmarkEn: '[Landmark Placeholder]',
    landmarkTa: '[அருகிலுள்ள அடையாளம்]',
    /** Replace with real Google Maps directions URL */
    directionsUrl:
      'https://www.google.com/maps/search/?api=1&query=Coimbatore,+Tamil+Nadu',
    /**
     * Leave embedUrl empty string to display the styled interactive demo map
     * placeholder, or paste a verified Google Maps iframe src URL when live.
     */
    embedUrl: '',
  },

  timings: {
    en: '[Clinic Opening Hours]',
    ta: '[கிளினிக் திறக்கும் நேரம்]',
    weekdaysPlaceholderEn: 'Mon – Sat: [Opening Time] – [Closing Time]',
    weekdaysPlaceholderTa: 'திங்கள் – சனி: [திறக்கும் நேரம்] – [மூடும் நேரம்]',
    sundayPlaceholderEn: 'Sunday: [By Appointment / Closed]',
    sundayPlaceholderTa: 'ஞாயிறு: [முன்பதிவு மூலம் / விடுமுறை]',
  },

  doctor: {
    nameEn: 'Dr. [Doctor Name]',
    nameTa: 'டாக்டர் [மருத்துவர் பெயர்]',
    qualificationEn: '[Doctor Qualification]',
    qualificationTa: '[மருத்துவக் கல்வித் தகுதி]',
    specializationEn: '[Specialization Placeholder]',
    specializationTa: '[சிறப்புத் துறை]',
    experienceEn: '[Experience Placeholder]',
    experienceTa: '[அனுபவ விவரம்]',
    registrationNoteEn: '[Dental Council Reg. No. Placeholder]',
    registrationNoteTa: '[பதிவு எண் இடம்]',
  },

  social: {
    instagram: '#instagram-placeholder',
    facebook: '#facebook-placeholder',
    youtube: '#youtube-placeholder',
  },

  treatments: [
    { id: 'cleaning', icon: 'Sparkles' },
    { id: 'root-canal', icon: 'ShieldCheck' },
    { id: 'braces', icon: 'Smile' },
    { id: 'implants', icon: 'Layers' },
    { id: 'whitening', icon: 'Sun' },
    { id: 'kids', icon: 'HeartHandshake' },
  ],
};

export default clinicConfig;
