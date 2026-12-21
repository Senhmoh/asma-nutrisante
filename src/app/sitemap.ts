import type { MetadataRoute } from "next";
import { site } from "@/lib/site";

/* Requis par l'export statique : le fichier est généré une fois, au build. */
export const dynamic = "force-static";

export default function sitemap(): MetadataRoute.Sitemap {
  return [
    { url: site.url, changeFrequency: "monthly", priority: 1 },
    { url: `${site.url}/mentions-legales/`, changeFrequency: "yearly", priority: 0.2 },
  ];
}
