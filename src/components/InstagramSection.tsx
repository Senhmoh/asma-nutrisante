import Image from "next/image";
import type { ReactNode } from "react";
import { site } from "@/lib/site";

type Sujet = { titre: string; visuel: ReactNode };

const sujets: Sujet[] = [
  {
    titre: "Tremper les légumineuses",
    visuel: (
      <Image
        src="/images/bocal-lentilles.webp"
        alt="Bocal de lentilles, tomates et avocat, avec une main qui ajoute des graines de courge"
        fill
        sizes="(min-width: 1024px) 280px, 50vw"
      />
    ),
  },
  {
    titre: "Le lait cru",
    visuel: (
      <Image
        src="/images/lait-cru.webp"
        alt="Lait versé d'une bouteille en verre dans un verre, sur une table en bois"
        fill
        sizes="(min-width: 1024px) 280px, 50vw"
      />
    ),
  },
  {
    titre: "Le profilage alimentaire",
    visuel: (
      <Image
        src="/images/legumes-verts.webp"
        alt="Légumes verts, herbes et rondelles de citron disposés avec soin sur un fond vert pâle"
        fill
        sizes="(min-width: 1024px) 280px, 50vw"
      />
    ),
  },
  {
    titre: "L'assiette équilibrée",
    visuel: (
      <Image
        src="/images/assiette-bleue.webp"
        alt="Assiette bleue garnie de légumes, d'œufs et d'avocat sur une table en bois"
        fill
        sizes="(min-width: 1024px) 280px, 50vw"
      />
    ),
  },
];

export function InstagramSection() {
  return (
    <section className="section">
      <div className="page">
        <div className="insta__tete">
          <div>
            <h2 className="h2">Sur Instagram</h2>
            <p className="chapo">
              Je partage des gestes de cuisine simples et les explications qui
              vont avec, pour {site.instagramFollowers}.
            </p>
          </div>
          <a href={site.instagramUrl} target="_blank" rel="noopener noreferrer" className="lien">
            Suivre @{site.instagramHandle}
          </a>
        </div>

        <ul className="sujets">
          {sujets.map((sujet) => (
            <li key={sujet.titre}>
              <a
                href={site.instagramUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="sujet"
              >
                <div className="cadre sujet__image">{sujet.visuel}</div>
                <p className="titre sujet__titre">{sujet.titre}</p>
              </a>
            </li>
          ))}
        </ul>
      </div>
    </section>
  );
}
