/**
 * Toutes les informations à compléter du site sont ici.
 * Les valeurs entre crochets sont des emplacements à remplacer :
 * tant qu'elles ne le sont pas, le site les affiche telles quelles
 * et les liens correspondants restent inactifs.
 */
export const site = {
  name: "Asma Nutrisanté",
  /** Adresse publique du site (à définir via NEXT_PUBLIC_SITE_URL). */
  url: process.env.NEXT_PUBLIC_SITE_URL ?? "http://localhost:3000",

  title: "Asma Nutrisanté | Nutrithérapie à Bruxelles et en ligne",
  description:
    "Nutrithérapie à Bruxelles et en ligne : microbiote, fatigue, hormones, grossesse, alimentation anti-inflammatoire. Consultation à 80 €, au cabinet ou à distance",

  calendlyUrl: "[CALENDLY_URL]",
  ebookCheckoutUrl: "[SYSTEMEIO_CHECKOUT_URL]",
  guideUrl: "[SYSTEMEIO_GUIDE_URL]",
  googleProfileUrl: "[GOOGLE_PROFILE_URL]",

  address: "[ADRESSE_CABINET]",
  email: "asmanutrisante@gmail.com",
  phone: "+32 487 97 08 25",
  phoneE164: "+32487970825",
  /** Lien d'email prérempli pour les demandes de conférence ou d'atelier. */
  conferenceHref: "mailto:asmanutrisante@gmail.com?subject=Conf%C3%A9rence%20ou%20atelier",

  instagramHandle: "asma_nutrisante",
  instagramUrl: "https://www.instagram.com/asma_nutrisante/",
  instagramFollowers: "environ 5 700 abonnés",

  /** Chemin d'une photo d'Asma dans /public (ex. "/images/asma.webp"). Vide = cadre illustré. */
  portraitSrc: "/images/asma.webp",

  consultation: { price: "80 €", priceValue: 80 },
  ebook: {
    title: "Épuisement chronique : l'assiette qui recharge tes batteries",
    pages: 31,
    price: "14,90 €",
  },
  guide: {
    title: "Le bon gras, l'allié de tes hormones",
    pages: 10,
  },

  google: { rating: "5,0", count: 16 },
  /** Trois avis Google réels à recopier (texte + prénom et initiale). */
  reviews: [
    { text: "[AVIS_1]", author: "[PRÉNOM I.]" },
    { text: "[AVIS_2]", author: "[PRÉNOM I.]" },
    { text: "[AVIS_3]", author: "[PRÉNOM I.]" },
  ],

  legal: {
    name: "[NOM_COMPLET]",
    address: "[ADRESSE_SIEGE]",
    email: "asmanutrisante@gmail.com",
    bce: "[NUMERO_BCE]",
    host: "[HEBERGEUR_NOM_ET_ADRESSE]",
  },
} as const;

/** Vrai tant qu'une valeur est encore un emplacement du type [A_REMPLACER]. */
export function isPlaceholder(value: string): boolean {
  return /^\[.+\]$/.test(value.trim());
}

/** Renvoie le lien réel, ou un repli sur la page tant que le lien n'est pas renseigné. */
export function linkOr(value: string, fallback: string): string {
  return isPlaceholder(value) ? fallback : value;
}

export const navLinks = [
  { href: "/#approche", label: "L'approche" },
  { href: "/#accompagnements", label: "Accompagnements" },
  { href: "/#ressources", label: "Ressources" },
  { href: "/#avis", label: "Avis" },
  { href: "/#infos", label: "Infos pratiques" },
] as const;
