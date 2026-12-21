import Image from "next/image";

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

export function Profilage() {
  return (
    <section className="section">
      <div className="page">
        <div className="profilage__tete">
          <div>
            <h2 className="h2">Le profilage alimentaire</h2>
          </div>
          <p className="chapo">
            Deux personnes peuvent manger exactement la même chose et le vivre
            très différemment. Avec le profilage alimentaire, on cherche la
            façon de manger qui correspond à ton profil, à ton histoire et à
            ton quotidien, au lieu d&apos;appliquer un régime tout fait.
          </p>
        </div>

        <div>
          <ul className="assiettes">
            {assiettes.map((assiette) => (
              <li key={assiette.nom}>
                <div className="assiette">
                  <div className="assiette__contenu">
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
        </div>

      </div>
    </section>
  );
}
