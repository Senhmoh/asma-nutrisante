import type { NextConfig } from "next";
import { PHASE_PRODUCTION_BUILD } from "next/constants";

const nextConfig: NextConfig = {
  /* Export statique : `npm run build` produit le dossier `out/`. */
  output: "export",
  /* Chaque page devient un dossier avec son index.html : les liens marchent sur tout hébergement statique. */
  trailingSlash: true,
  /* L'optimisation d'images de Next demande un serveur : les images de public/ sont servies telles quelles. */
  images: { unoptimized: true },
};

export default function config(phase: string): NextConfig {
  if (phase === PHASE_PRODUCTION_BUILD && !process.env.NEXT_PUBLIC_SITE_URL) {
    console.warn(
      "\n⚠ NEXT_PUBLIC_SITE_URL n'est pas défini : le sitemap, robots.txt, les URL canoniques et les données structurées pointeront vers http://localhost:3000.\n  Pour la mise en ligne : NEXT_PUBLIC_SITE_URL=https://ton-domaine npm run build\n",
    );
  }
  return nextConfig;
}
