"use client";

import Cal, { getCalApi } from "@calcom/embed-react";
import { useEffect, useSyncExternalStore } from "react";
import { site } from "@/lib/site";
import { readUtmQuery, serverUtmQuery, utmParams } from "@/lib/utm";

const noopSubscribe = () => () => {};

/* Couleurs de la marque appliquées à l'agenda (le thème clair est imposé). */
const couleurs = {
  "cal-brand": "#2c6850",
  "cal-brand-emphasis": "#21513e",
  "cal-brand-text": "#ffffff",
  "cal-text-emphasis": "#44203d",
};

/**
 * Agenda Cal.com d'un type de rendez-vous.
 * Monté seulement après le choix du rendez-vous : rien n'est chargé depuis
 * Cal.com avant. Les paramètres utm de la visite sont transmis à l'agenda.
 */
export function AgendaCal({ slug }: { slug: string }) {
  const utmQuery = useSyncExternalStore(noopSubscribe, readUtmQuery, serverUtmQuery);

  useEffect(() => {
    let actif = true;
    (async () => {
      const cal = await getCalApi({ namespace: slug });
      if (!actif) return;
      cal("ui", {
        theme: "light",
        hideEventTypeDetails: false,
        layout: "month_view",
        cssVarsPerTheme: { light: couleurs, dark: couleurs },
      });
    })();
    return () => {
      actif = false;
    };
  }, [slug]);

  return (
    <Cal
      namespace={slug}
      calLink={`${site.calUsername}/${slug}`}
      style={{ width: "100%", height: "100%", minHeight: "650px", overflow: "auto" }}
      config={{
        ...utmParams(utmQuery),
        layout: "month_view",
        theme: "light",
        useSlotsViewOnSmallScreen: "true",
      }}
    />
  );
}
