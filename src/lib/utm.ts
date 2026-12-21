const UTM_KEYS = ["utm_source", "utm_medium", "utm_campaign"] as const;
const STORAGE_KEY = "asma-utm";
const DEFAULT_QUERY = "utm_source=site";

/**
 * Lit utm_source, utm_medium et utm_campaign dans l'URL de la page.
 * Les valeurs sont mémorisées pour la session, afin de survivre à un
 * passage par une autre page du site. Sans utm_source : "site".
 */
export function readUtmQuery(): string {
  if (typeof window === "undefined") return DEFAULT_QUERY;

  const incoming = new URLSearchParams(window.location.search);
  const utm = new URLSearchParams();
  for (const key of UTM_KEYS) {
    const value = incoming.get(key)?.trim();
    if (value) utm.set(key, value);
  }

  if ([...utm.keys()].length > 0) {
    if (!utm.has("utm_source")) utm.set("utm_source", "site");
    utm.sort();
    const query = utm.toString();
    try {
      window.sessionStorage.setItem(STORAGE_KEY, query);
    } catch {
      // Stockage indisponible (navigation privée, etc.) : on s'en passe.
    }
    return query;
  }

  try {
    return window.sessionStorage.getItem(STORAGE_KEY) ?? DEFAULT_QUERY;
  } catch {
    return DEFAULT_QUERY;
  }
}

export const serverUtmQuery = () => DEFAULT_QUERY;

/** Ajoute les paramètres de suivi (et d'éventuels extras) à une URL Calendly. */
export function withQuery(
  baseUrl: string,
  utmQuery: string,
  extra: Record<string, string> = {},
): string {
  const params = new URLSearchParams(utmQuery);
  for (const [key, value] of Object.entries(extra)) params.set(key, value);
  const separator = baseUrl.includes("?") ? "&" : "?";
  return `${baseUrl}${separator}${params.toString()}`;
}
