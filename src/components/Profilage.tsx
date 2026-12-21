import { Apparition } from "./commun";

/* Trois assiettes volontairement différentes, pour dire qu'il y a trois profils. */
const assiettes = [
  {
    nom: "Ton assiette",
    contenu:
      "conic-gradient(#2c6850 0 42%, #d0aa4c 42% 64%, #e0857d 64% 86%, #9a415e 86% 100%)",
  },
  {
    nom: "Celle de ta sœur",
    contenu:
      "conic-gradient(#e0857d 0 30%, #2c6850 30% 55%, #9a415e 55% 80%, #d0aa4c 80% 100%)",
  },
  {
    nom: "Celle de ton voisin",
    contenu:
      "conic-gradient(#d0aa4c 0 36%, #9a415e 36% 52%, #2c6850 52% 88%, #e0857d 88% 100%)",
  },
];

const principes = [
  {
    titre: "On part de toi",
    texte:
      "Ton rythme, tes goûts, ta digestion, ton énergie. C'est toi le point de départ, pas une liste d'interdits.",
  },
  {
    titre: "On comprend avant de changer",
    texte:
      "Je t'explique le pourquoi, avec des mots simples. Quand on comprend ce qu'on fait, on le garde dans la durée.",
  },
  {
    titre: "On reste dans le concret",
    texte:
      "Des aliments du quotidien et des gestes de cuisine faciles, comme tremper tes légumineuses ou bien choisir tes huiles.",
  },
];

export function Profilage() {
  return (
    <section className="section">
      <div className="page">
        <Apparition className="profilage__tete">
          <div>
            <p className="repere">Le profilage alimentaire</p>
            <h2 className="h2">Même table, trois assiettes. Et c&apos;est normal.</h2>
          </div>
          <p className="chapo">
            Deux personnes peuvent manger exactement la même chose et le vivre
            très différemment. Le profilage alimentaire part de ce constat.
            Plutôt que d&apos;appliquer un régime tout fait, on cherche la
            façon de manger qui correspond à ton profil, à ton histoire et à
            ton quotidien.
          </p>
        </Apparition>

        <Apparition delai={100}>
          <ul className="assiettes">
            {assiettes.map((assiette, index) => (
              <li key={assiette.nom}>
                <div className="assiette">
                  <div
                    className="assiette__contenu"
                    aria-hidden="true"
                    style={{ background: assiette.contenu, transitionDelay: `${index * 90}ms` }}
                  />
                </div>
                <p className="titre">{assiette.nom}</p>
              </li>
            ))}
          </ul>
        </Apparition>

        <ul className="principes">
          {principes.map((principe, index) => (
            <li key={principe.titre} data-reveal="" style={{ transitionDelay: `${index * 90}ms` }}>
              <h3>{principe.titre}</h3>
              <p>{principe.texte}</p>
            </li>
          ))}
        </ul>
      </div>
    </section>
  );
}
