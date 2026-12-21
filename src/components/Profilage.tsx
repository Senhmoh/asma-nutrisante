import Image from "next/image";
import { Apparition } from "./commun";

/* Trois assiettes volontairement différentes, pour dire qu'il y a trois profils. */
const assiettes = [
  {
    nom: "Ton assiette",
    profil: "Plus de protéines",
    src: "/images/assiette-proteines.webp",
    alt: "Assiette de poulet rôti avec carottes, brocoli et chou-fleur",
  },
  {
    nom: "Celle de ta sœur",
    profil: "Plus de légumes",
    src: "/images/assiette-legumes.webp",
    alt: "Assiette de crudités : épinards, coriandre, concombre, oignon et tomates cerises",
  },
  {
    nom: "Celle de ton voisin",
    profil: "Plus de glucides",
    src: "/images/assiette-glucides.webp",
    alt: "Assiette de riz blanc et de dal de lentilles",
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
                    style={{ transitionDelay: `${index * 90}ms` }}
                  >
                    <Image
                      src={assiette.src}
                      alt={assiette.alt}
                      fill
                      sizes="(min-width: 1024px) 224px, 30vw"
                    />
                  </div>
                </div>
                <p className="titre">{assiette.nom}</p>
                <p className="assiette__profil">{assiette.profil}</p>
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
