"use client";

import { useEffect, useRef, useState } from "react";
import { type LieuId, lieux, prestations, site } from "@/lib/site";
import { AgendaCal } from "./AgendaCal";
import { Apparition } from "./commun";

/**
 * Choix du rendez-vous puis du lieu, et agenda Cal.com correspondant.
 * L'agenda n'est chargé qu'une fois le choix fait, donc après un clic.
 */
export function ChoixRendezVous() {
  const [prestationId, setPrestationId] = useState<string | null>(null);
  const [lieuId, setLieuId] = useState<LieuId | null>(null);
  const agendaRef = useRef<HTMLDivElement>(null);
  const lieuxRef = useRef<HTMLFieldSetElement>(null);

  const prestation = prestations.find((p) => p.id === prestationId) ?? null;
  const lieuxPossibles = prestation ? lieux.filter((l) => prestation.agendas[l.id]) : [];
  const lieuChoisi =
    lieuxPossibles.length === 1
      ? lieuxPossibles[0].id
      : lieuxPossibles.find((l) => l.id === lieuId)?.id ?? null;
  const slug = prestation && lieuChoisi ? (prestation.agendas[lieuChoisi] ?? null) : null;

  // Le choix du lieu s'ouvre sous le rendez-vous cliqué : on le garde entièrement à l'écran.
  useEffect(() => {
    lieuxRef.current?.scrollIntoView({ block: "nearest" });
  }, [prestationId]);

  // Sur mobile, l'agenda est sous les choix : on l'amène à l'écran une fois le choix complet.
  useEffect(() => {
    const zone = agendaRef.current;
    if (!slug || !zone) return;
    if (zone.getBoundingClientRect().top > window.innerHeight * 0.6) {
      zone.scrollIntoView({ block: "start" });
    }
  }, [slug]);

  return (
    <div className="rdv__bas">
      <Apparition className="choix">
        <fieldset className="choix__groupe">
          <legend className="choix__question">Ton rendez-vous</legend>
          <ul className="choix__options">
            {prestations.map((p) => (
              <li key={p.id}>
                <label className="choix__option">
                  <input
                    type="radio"
                    name="prestation"
                    value={p.id}
                    checked={prestationId === p.id}
                    onChange={() => setPrestationId(p.id)}
                  />
                  <span>
                    <span className="choix__titre">{p.titre}</span>
                    <span className="choix__detail">{p.detail}</span>
                  </span>
                  <span className="titre choix__prix">{p.prix}</span>
                </label>

                {/* Le lieu s'ouvre juste sous le rendez-vous choisi, là où on vient de cliquer. */}
                {p.id === prestationId && lieuxPossibles.length > 1 && (
                  <fieldset ref={lieuxRef} className="choix__lieux">
                    <legend className="choix__sous-question">Où veux-tu me voir&nbsp;?</legend>
                    {lieuxPossibles.map((l) => (
                      <label key={l.id} className="choix__lieu">
                        <input
                          type="radio"
                          name="lieu"
                          value={l.id}
                          checked={lieuChoisi === l.id}
                          onChange={() => setLieuId(l.id)}
                        />
                        <span>
                          <span className="choix__titre">{l.titre}</span>
                          <span className="choix__detail">{l.detail}</span>
                        </span>
                      </label>
                    ))}
                  </fieldset>
                )}
              </li>
            ))}
          </ul>
        </fieldset>

        <p className="choix__note">
          Annulation ou report possible jusqu&apos;à 24&nbsp;h avant le
          rendez-vous. Au cabinet, la consultation se règle sur place.
        </p>
      </Apparition>

      <Apparition className="agenda" delai={100}>
        <div ref={agendaRef}>
          {slug ? (
            <>
              <div className="agenda__cadre">
                <AgendaCal key={slug} slug={slug} />
              </div>
              <p className="agenda__secours">
                L&apos;agenda ne s&apos;affiche pas&nbsp;?{" "}
                <a
                  href={`https://cal.com/${site.calUsername}/${slug}`}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="lien"
                >
                  Ouvrir l&apos;agenda dans un nouvel onglet
                </a>
              </p>
            </>
          ) : (
            <div className="agenda__attente" aria-live="polite">
              <p className="titre">
                {prestation ? "Au cabinet ou en ligne\u00a0?" : "Choisis ton rendez-vous"}
              </p>
              <p>
                {prestation
                  ? "Choisis le lieu, et l'agenda s'affichera ici avec les créneaux disponibles."
                  : "Indique le type de rendez-vous et le lieu, et l'agenda s'affichera ici avec les créneaux disponibles."}
              </p>
            </div>
          )}
        </div>
      </Apparition>
    </div>
  );
}
