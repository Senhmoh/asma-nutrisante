import Image from "next/image";
import { site } from "@/lib/site";
import { Rameau } from "./illustrations";

const formations = [
  { dates: "2026", intitule: "DU Microbiote thérapeutique (en cours)" },
  { dates: "2022-2024", intitule: "Cursus de nutrithérapie, CFNA (Dr Curtay)" },
  {
    dates: "2023-2024",
    intitule: "Oncologie fonctionnelle et nutrition du cancer (Pr Castronovo, Dr Mouysset)",
  },
  { dates: "2020", intitule: "Profilage alimentaire métabolique, approche de Taty Lauwers" },
];

export function About() {
  return (
    <section id="approche" className="section fond-blanc">
      <div className="page apropos__grille">
        <div className="apropos__portrait">
          <figure>
            <div className="apropos__rond">
              <div className="cadre apropos__cadre">
                {site.portraitSrc ? (
                  <Image
                    src={site.portraitSrc}
                    alt="Portrait d'Asma, nutrithérapeute à Bruxelles"
                    fill
                    sizes="(min-width: 1024px) 210px, 150px"
                  />
                ) : (
                  <div className="apropos__vide">
                    <Rameau />
                  </div>
                )}
              </div>
              <span className="apropos__point apropos__point--moyen" aria-hidden="true" />
              <span className="apropos__point apropos__point--petit" aria-hidden="true" />
            </div>
            <figcaption>
              <span className="titre apropos__nom">Asma</span>
              <span className="apropos__role">Nutrithérapeute</span>
            </figcaption>
          </figure>
        </div>

        <div className="apropos__texte">
          <h2 className="h2">Biochimiste devenue nutrithérapeute</h2>
          <p className="chapo">
            Biochimiste de formation, j&apos;ai passé plus de dix ans en
            recherche et développement dans l&apos;industrie biopharmaceutique.
            Aujourd&apos;hui nutrithérapeute, je t&apos;explique quoi mettre
            dans ton assiette, comment le préparer et à quoi ça sert.
          </p>
          <p>
            Je me suis spécialisée dans{" "}
            <strong>
              le microbiote, l&apos;alimentation fonctionnelle et le profilage
              alimentaire selon la méthode de Taty Lauwers
            </strong>
            . Il n&apos;existe pas une façon de manger valable pour tout le
            monde : on cherche ensemble celle qui te convient.
          </p>
          <p>
            Je travaille en collaboration avec un médecin fonctionnel. Quand
            c&apos;est utile, il peut prescrire un bilan sanguin approfondi.
            Le médecin pose le diagnostic, je m&apos;occupe de
            l&apos;assiette.
          </p>
          <p>
            Je te reçois au cabinet à Bruxelles ou en ligne. Une partie des
            personnes que j&apos;accompagne vit au Maroc et me consulte à
            distance.
          </p>
        </div>

        <div className="apropos__fiche">
          <dl className="fiche">
            <div>
              <dt>Formation</dt>
              <dd>Biochimiste, plus de 10 ans en R&amp;D biopharmaceutique</dd>
            </div>
            <div>
              <dt>Spécialités</dt>
              <dd>
                Microbiote, alimentation fonctionnelle, profilage alimentaire
                (méthode Taty Lauwers)
              </dd>
            </div>
            <div>
              <dt>Consultations</dt>
              <dd>Au cabinet à Bruxelles, et en ligne</dd>
            </div>
          </dl>
        </div>
      </div>
    </section>
  );
}

/** Bandeau court des formations, dans la continuité de « Qui je suis ». */
export function Formations() {
  return (
    <section className="section fond-blanc formations">
      <div className="page formations__grille">
        <div>
          <h2 className="formations__titre">Mes formations</h2>
        </div>

        <div>
          <dl className="fiche">
            {formations.map((formation) => (
              <div key={formation.intitule}>
                <dt>{formation.dates}</dt>
                <dd>{formation.intitule}</dd>
              </div>
            ))}
          </dl>
          <p className="formations__aussi">
            Et aussi : naturopathie, microbiote et immunité (Dr Gasmi, Dr Boyer,
            Dr Hertoghe), cuisine anti-inflammatoire en Crète, congrès
            internationaux de micronutrition à Casablanca.
          </p>
        </div>
      </div>
    </section>
  );
}
