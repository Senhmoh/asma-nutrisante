import { isPlaceholder, linkOr, site } from "@/lib/site";
import { Apparition } from "./commun";

export function Avis() {
  const googleReady = !isPlaceholder(site.googleProfileUrl);

  return (
    <section id="avis" className="section fond-blanc">
      <div className="page avis__grille">
        <Apparition>
          <p className="repere">Avis Google</p>
          <h2 className="h2">Leurs mots, pas les miens.</h2>

          <div className="avis__note">
            <p className="titre avis__chiffre">{site.google.rating}</p>
            <div>
              <p className="etoiles" role="img" aria-label={`Note de ${site.google.rating} sur 5`}>
                ★★★★★
              </p>
              <p>{site.google.count} avis sur Google</p>
            </div>
          </div>

          <a
            href={linkOr(site.googleProfileUrl, "#avis")}
            {...(googleReady ? { target: "_blank", rel: "noopener noreferrer" } : {})}
            className="lien avis__lien"
          >
            Voir tous les avis sur Google{" "}
            <span className="fleche" aria-hidden="true">
              →
            </span>
          </a>
        </Apparition>

        <ul className="avis__liste">
          {site.reviews.map((review, index) => (
            <li key={index} data-reveal="" style={{ transitionDelay: `${index * 90}ms` }}>
              <figure className="temoignage">
                <blockquote>{review.text}</blockquote>
                <figcaption>
                  <span>{review.author}</span>
                  <span className="etoiles" aria-hidden="true">
                    ★★★★★
                  </span>
                </figcaption>
              </figure>
            </li>
          ))}
        </ul>
      </div>
    </section>
  );
}
