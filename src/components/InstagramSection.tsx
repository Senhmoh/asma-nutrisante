import Image from "next/image";
import type { ReactNode } from "react";
import { site } from "@/lib/site";
import { Apparition } from "./commun";
import { Rameau } from "./illustrations";

type Sujet = { titre: string; visuel: ReactNode; dessin?: boolean };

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
    titre: "[POST_INSTAGRAM_4]",
    visuel: <Rameau />,
    dessin: true,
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
        <Apparition className="insta__tete">
          <div>
            <p className="repere">Sur Instagram</p>
            <h2 className="h2">L&apos;alimentation du quotidien, expliquée simplement.</h2>
            <p className="chapo">
              Sur @{site.instagramHandle}, je partage avec {site.instagramFollowers}{" "}
              des gestes simples et les explications qui vont avec.
            </p>
          </div>
          <a href={site.instagramUrl} target="_blank" rel="noopener noreferrer" className="lien">
            Suivre @{site.instagramHandle}{" "}
            <span className="fleche" aria-hidden="true">
              →
            </span>
          </a>
        </Apparition>

        <ul className="sujets">
          {sujets.map((sujet, index) => (
            <li key={sujet.titre} data-reveal="" style={{ transitionDelay: `${index * 80}ms` }}>
              <a
                href={site.instagramUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="sujet"
              >
                <div
                  className={`cadre sujet__image${sujet.dessin ? " sujet__image--dessin" : ""}`}
                >
                  {sujet.visuel}
                </div>
                <p className="titre sujet__titre">{sujet.titre}</p>
                <p className="sujet__suite">À retrouver sur Instagram</p>
              </a>
            </li>
          ))}
        </ul>
      </div>
    </section>
  );
}
