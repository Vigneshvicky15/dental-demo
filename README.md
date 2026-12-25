# SmileCare Dental Studio — Portfolio Demo Website

A mobile-first, bilingual (English & Tamil) dental clinic website demonstration built with **React**, **Vite**, **Tailwind CSS**, **Framer Motion**, and **Lucide React**.

> **Demo Notice:** All clinic contact information, doctor profile placeholders, and sample visuals are intended solely for portfolio demonstration purposes. No fabricated credentials, reviews, awards, or patient counts are included.

## Quick Customization

Edit **one file** to update clinic details everywhere across the website:

- `src/config/clinicConfig.js` — Brand name, phone number, WhatsApp number, clinic address, opening hours, Google Maps URL / embed URL, doctor profile placeholders, and social links.

Edit complete bilingual translations here:

- `src/locales/en.js` — English copy (default)
- `src/locales/ta.js` — Full Tamil translation

## Local Development

```bash
npm install
npm run dev
```

## Production Build

```bash
npm run build
npm run preview
```

## Included Features

- Mobile-first luxury healthcare layout (320px → desktop)
- Sticky mobile bottom action bar (`CALL | WHATSAPP | BOOK`) with safe-area padding
- Complete instant English / Tamil language switcher across every section
- 6 dental treatments with interactive details modals & direct booking pre-selection
- Editable doctor profile with photo placeholder
- Interactive mouse, touch & keyboard Before/After demo comparison slider
- WhatsApp appointment request form with validation & manual send preview
- Accessible FAQ accordion
- Stylized Google Maps embed placeholder + Get Directions link
- Preloader, scroll progress indicator, floating WhatsApp CTA, back-to-top button, custom SVG favicon, SEO & Open Graph metadata, and custom 404 view
