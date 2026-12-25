export const SITE = {
  name: "PharInd",
  legalName: "PharInd Pharmaceuticals Pvt. Ltd.",
  email: "info@pharind.in",
  phone: "+91 22 4972 5093",
  phoneHref: "tel:+912249725093",
  corporateOffice: {
    title: "Corporate office",
    lines: ["601, Lodha Supremus,", "iThink Techno Campus,", "Kanjurmarg (E), Mumbai 400042, India"],
    map: "https://www.google.com/maps/search/?api=1&query=Lodha+Supremus+iThink+Techno+Campus+Kanjurmarg+East+Mumbai+400042",
  },
  registeredOffice: {
    title: "Registered office",
    lines: ["F-62, Dreams The Mall,", "L.B.S. Road,", "Bhandup (W), Mumbai 400078, India"],
    map: "https://www.google.com/maps/search/?api=1&query=Dreams+The+Mall+LBS+Road+Bhandup+West+Mumbai+400078",
  },
} as const;

export const NAV = [
  { href: "/about-us/", label: "About us" },
  { href: "/products/", label: "Products" },
  { href: "/facilities/", label: "Facilities" },
  { href: "/our-presence/", label: "Our presence" },
] as const;

/** Same seven languages as the current site. */
export const LANGUAGES = [
  { code: "en", label: "English", native: "English" },
  { code: "fr", label: "French", native: "Français" },
  { code: "de", label: "German", native: "Deutsch" },
  { code: "hi", label: "Hindi", native: "हिन्दी" },
  { code: "zh-TW", label: "Mandarin", native: "中文" },
  { code: "ru", label: "Russian", native: "Русский" },
  { code: "es", label: "Spanish", native: "Español" },
] as const;

export const COMPANY = {
  headline: "Global pharmaceutical manufacturing company",
  about:
    "PharInd Pharmaceuticals Pvt. Ltd. is an India-based company with its headquarters in Mumbai, the financial hub of India, catering to a wide range of products across segments and dosage forms. Our portfolio covers various therapeutic segments for various countries.",
  years: 11,
  mission:
    "Control our future through planning, perseverance and a commitment to quality. Anticipate, understand and respond to our customers’ needs quickly and thoroughly.",
  vision: "To be recognized as a hallmark of quality and efficiency.",
  reach: "Making medicines available to every corner of Africa.",
  portfolio: "We have an extensive portfolio of tablets, capsules, liquid orals, dry syrups, dry injections, lozenges, nasal drops, creams and ointments.",
  partner: "We welcome venturing with potential marketing and distribution companies.",
  partnerIntro:
    "PharInd welcomes potential marketing and distribution companies for various partnership agreements to register and market its products in their respective countries across the world.",
} as const;

export const DOSAGE_FORMS = [
  { id: "tablets", label: "Tablets" },
  { id: "capsules", label: "Capsules" },
  { id: "liquid", label: "Liquid orals" },
  { id: "drysyrup", label: "Dry syrups" },
  { id: "injection", label: "Dry injections" },
  { id: "lozenges", label: "Lozenges" },
  { id: "nasal", label: "Nasal drops" },
  { id: "cream", label: "Creams" },
  { id: "ointment", label: "Ointments" },
] as const;

export type FormId = (typeof DOSAGE_FORMS)[number]["id"];
