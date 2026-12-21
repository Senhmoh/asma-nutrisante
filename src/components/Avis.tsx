import { isPlaceholder, linkOr, site } from "@/lib/site";

export function Avis() {
  const googleReady = !isPlaceholder(site.googleProfileUrl);

  return (
    <section id="avis" className="section fond-blanc">
      <div className="page avis__grille">
        <div>
          <h2 className="h2">Avis Google</h2>

          <p className="avis__note">
            <span className="etoiles" aria-hidden="true">
              ★★★★★
            </span>
            {site.google.rating} sur 5, {site.google.count} avis
          </p>

          <a
            href={linkOr(site.googleProfileUrl, "#avis")}
            {...(googleReady ? { target: "_blank", rel: "noopener noreferrer" } : {})}
            className="lien avis__lien"
          >
            Voir tous les avis sur Google
          </a>
        </div>

        <ul className="avis__liste">
          {site.reviews.map((review, index) => (
            <li key={index}>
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
