"use client";

import { useEffect, useRef, useState, useSyncExternalStore } from "react";
import { isPlaceholder, site } from "@/lib/site";
import { readUtmQuery, serverUtmQuery, withQuery } from "@/lib/utm";

const noopSubscribe = () => () => {};

/**
 * Agenda Calendly intégré dans la page.
 * - Les paramètres utm_source, utm_medium et utm_campaign de l'URL du site
 *   sont transmis à Calendly (par défaut, utm_source=site).
 * - L'agenda n'est chargé que lorsqu'il approche de l'écran.
 */
export function CalendlyEmbed() {
  const utmQuery = useSyncExternalStore(noopSubscribe, readUtmQuery, serverUtmQuery);
  const zoneRef = useRef<HTMLDivElement>(null);
  const [near, setNear] = useState(false);
  const [height, setHeight] = useState(720);

  const ready = !isPlaceholder(site.calendlyUrl);
  const directUrl = withQuery(site.calendlyUrl, utmQuery);

  useEffect(() => {
    const zone = zoneRef.current;
    if (!zone || !ready) return;
    const observer = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) {
          setNear(true);
          observer.disconnect();
        }
      },
      { rootMargin: "600px 0px" },
    );
    observer.observe(zone);
    return () => observer.disconnect();
  }, [ready]);

  // Calendly indique la hauteur de son contenu, on ajuste le cadre en conséquence.
  useEffect(() => {
    if (!ready) return;
    const onMessage = (event: MessageEvent) => {
      if (event.origin !== "https://calendly.com") return;
      const data = event.data as { event?: string; payload?: { height?: string } };
      if (data?.event === "calendly.page_height" && data.payload?.height) {
        const value = Number.parseInt(data.payload.height, 10);
        if (Number.isFinite(value) && value > 300) setHeight(value);
      }
    };
    window.addEventListener("message", onMessage);
    return () => window.removeEventListener("message", onMessage);
  }, [ready]);

  if (!ready) {
    return (
      <div className="agenda__attente">
        <p className="titre">L&apos;agenda s&apos;affichera ici</p>
        <p>
          Dès que le lien Calendly sera renseigné, tu pourras choisir ton
          créneau directement sur cette page.
        </p>
        <p className="agenda__url">{directUrl}</p>
      </div>
    );
  }

  const embedUrl = withQuery(site.calendlyUrl, utmQuery, {
    embed_type: "Inline",
    embed_domain: typeof window === "undefined" ? "" : window.location.hostname,
    primary_color: "2c6850",
    text_color: "44203d",
    background_color: "ffffff",
  });

  return (
    <div ref={zoneRef}>
      <div className="agenda__cadre" style={{ minHeight: height }}>
        {near && (
          <iframe
            key={embedUrl}
            src={embedUrl}
            title="Agenda Calendly pour choisir un créneau de consultation"
            style={{ height }}
            loading="lazy"
          />
        )}
      </div>
      <p className="agenda__secours">
        L&apos;agenda ne s&apos;affiche pas&nbsp;?{" "}
        <a href={directUrl} target="_blank" rel="noopener noreferrer" className="lien">
          Ouvrir Calendly dans un nouvel onglet
        </a>
      </p>
    </div>
  );
}
