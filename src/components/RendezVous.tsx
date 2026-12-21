import { site } from "@/lib/site";
import { CalendlyEmbed } from "./CalendlyEmbed";
import { Apparition } from "./commun";

const etapes = [
  {
    titre: "Tu réserves ton créneau",
    texte: "Au cabinet à Bruxelles ou en ligne, directement dans l'agenda ci-dessous.",
  },
  {
    titre: "On fait le point ensemble",
    texte: "Ton alimentation, ton quotidien, ce qui te pèse et ce que tu aimerais voir changer.",
  },
  {
    titre: "Tu repars avec du concret",
    texte: "Des pistes adaptées à ton profil, à mettre en place à ton rythme.",
  },
];

export function RendezVous() {
  return (
    <section id="rendez-vous" className="section rdv">
      <div className="page">
        <Apparition>
          <p className="repere">Prendre rendez-vous</p>
          <h2 className="h2">Une consultation, et on y voit déjà plus clair.</h2>
        </Apparition>

        <ol className="etapes">
          {etapes.map((etape, index) => (
            <li key={etape.titre} data-reveal="" style={{ transitionDelay: `${index * 90}ms` }}>
              <p className="titre etapes__num">{index + 1}</p>
              <h3>{etape.titre}</h3>
              <p>{etape.texte}</p>
            </li>
          ))}
        </ol>

        <div className="rdv__bas">
          <Apparition className="tarif">
            <p className="tarif__libelle">Consultation de nutrithérapie</p>
            <p className="titre tarif__prix">{site.consultation.price}</p>
            <ul>
              <li>Au cabinet, à Bruxelles</li>
              <li>En ligne, y compris depuis le Maroc</li>
              <li>Même tarif dans les deux cas</li>
            </ul>
          </Apparition>

          <Apparition className="agenda" delai={100}>
            <CalendlyEmbed />
          </Apparition>
        </div>
      </div>
    </section>
  );
}
