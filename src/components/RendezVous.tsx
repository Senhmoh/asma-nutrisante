import { ChoixRendezVous } from "./ChoixRendezVous";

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
        <div>
          <h2 className="h2">Prendre rendez-vous</h2>
        </div>

        <ol className="etapes">
          {etapes.map((etape, index) => (
            <li key={etape.titre}>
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
