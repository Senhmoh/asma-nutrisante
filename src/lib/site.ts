/**
 * Toutes les informations à compléter du site sont ici.
 * Les valeurs entre crochets sont des emplacements à remplacer :
 * tant qu'elles ne le sont pas, le site les affiche telles quelles
 * et les liens correspondants restent inactifs.
 */
export const site = {
  name: "Asma Nutrisanté",
  /** Adresse publique du site (à définir via NEXT_PUBLIC_SITE_URL). */
  url: process.env.NEXT_PUBLIC_SITE_URL || "http://localhost:3000",

  title: "Asma Nutrisanté | Nutrithérapie à Bruxelles et en ligne",
  description:
    "Nutrithérapie à Bruxelles et en ligne : microbiote, fatigue, hormones, grossesse, alimentation anti-inflammatoire. Consultation à 80 €, au cabinet ou à distance",

  /** Compte Cal.com : les agendas sont à l'adresse cal.com/<calUsername>/<slug>. */
  calUsername: "asmanutrisante",
  /** Achat de l'ebook : produit numérique sur la page Linktree d'Asma. */
  ebookCheckoutUrl: "https://tr.ee/K2hZJrWtTC",
  /** Inscription au guide gratuit, sur systeme.io. */
  guideUrl: "https://asmanutrisante.systeme.io/acides-gras?utm_id=97760_v0_s00_e0_tv3",
  googleProfileUrl: "https://maps.app.goo.gl/cMmD46BBUi3Qc6hF6",

  /** Les deux cabinets, tels qu'indiqués dans les agendas Cal.com. */
  cabinets: [
    {
      nom: "Cabinet avenue Louise",
      adresse: "Silversquare Stéphanie, avenue Louise 54, 3e étage",
      rue: "Avenue Louise 54",
      codePostal: "1000",
      ville: "Bruxelles",
      jours: "Le jeudi et le vendredi",
    },
    {
      nom: "Cabinet d'Anderlecht",
      adresse: "Place de Linde 15",
      rue: "Place de Linde 15",
      codePostal: "1070",
      ville: "Anderlecht",
      jours: "Le mardi après-midi",
    },
  ],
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

  consultation: { price: "80 €", priceValue: 80, duree: "1 h" },
  oncologie: { price: "120 €", priceValue: 120, duree: "1 h 30" },
  decouverte: { duree: "15 min" },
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
  /**
   * Trois avis Google réels, recopiés mot pour mot (prénom et initiale).
   * Les coupes sont signalées par (…). Écartés : les avis qui emploient
   * « nutritionniste » ou parlent de diagnostic, de traitement ou de compléments.
   */
  reviews: [
    {
      text: "Asma est une personne vraiment exceptionnelle, qui s’investit pleinement dans son accompagnement. Après plusieurs mois à ses côtés, je me sens beaucoup mieux et je me retrouve petit à petit. Elle est toujours à l’écoute, bienveillante et attentive à mes besoins. Elle m’aide encore aujourd’hui à avancer, à progresser et à me sentir mieux qu’hier. (…)",
      author: "Faiza E.",
    },
    {
      text: "Une personne très compétente et toujours à l'écoute. Elle m'a beaucoup aidé à avoir une alimentation plus saine et équilibrée.",
      author: "Zohra O.",
    },
    {
      text: "Ma chère Asma, merci pour ta bienveillance et ta gentillesse! (…) J ai participé également à un atelier animé par Asma et tout était clair et bien expliqué, elle prend le temps de répondre aux questions.",
      author: "Vic L.",
    },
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

/* Prise de rendez-vous : on choisit le type de rendez-vous, puis le lieu.
   Chaque couple renvoie vers un agenda Cal.com (cal.com/{calUsername}/{slug}). */

export type LieuId = "en-ligne" | "louise" | "anderlecht";

export const lieux: { id: LieuId; titre: string; detail: string }[] = [
  { id: "en-ligne", titre: "En ligne", detail: "En visio, où que tu sois" },
  { id: "louise", titre: "Avenue Louise", detail: "Bruxelles, le jeudi et le vendredi" },
  { id: "anderlecht", titre: "Anderlecht", detail: "Le mardi après-midi" },
];

export type Prestation = {
  id: string;
  titre: string;
  detail: string;
  prix: string;
  /** Slug de l'agenda Cal.com pour chaque lieu proposé. */
  agendas: Partial<Record<LieuId, string>>;
};

export const prestations: Prestation[] = [
  {
    id: "decouverte",
    titre: "Appel découverte",
    detail: `${site.decouverte.duree} en visio, pour faire connaissance`,
    prix: "Offert",
    agendas: { "en-ligne": "appel-decouverte" },
  },
  {
    id: "consultation",
    titre: "Consultation de nutrithérapie",
    detail: `${site.consultation.duree}, au cabinet ou en ligne`,
    prix: site.consultation.price,
    agendas: {
      "en-ligne": "consultation-en-ligne",
      louise: "consultation-louise",
      anderlecht: "consultation-anderlecht",
    },
  },
  {
    id: "oncologie",
    titre: "Consultation d'oncologie fonctionnelle",
    detail: `${site.oncologie.duree}, en complément de ton suivi médical`,
    prix: site.oncologie.price,
    agendas: {
      "en-ligne": "oncologie-en-ligne",
      louise: "oncologie-louise",
      anderlecht: "oncologie-anderlecht",
    },
  },
];
