import { ChoixRendezVous } from "./ChoixRendezVous";
import { Apparition } from "./commun";

const etapes = [
  {
    titre: "Tu réserves ton créneau",
    texte: "Choisis ton rendez-vous et le lieu, puis ton créneau dans l'agenda ci-dessous.",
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

        <ChoixRendezVous />
      </div>
    </section>
  );
}
