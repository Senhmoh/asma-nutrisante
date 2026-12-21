import Image from "next/image";
import { isPlaceholder, linkOr, site } from "@/lib/site";
import { Apparition, Bouton } from "./commun";

/* Les deux couvertures sont des aperçus composés en CSS, à remplacer par les vraies. */

export function Ressources() {
  const ebookReady = !isPlaceholder(site.ebookCheckoutUrl);
  const guideReady = !isPlaceholder(site.guideUrl);

  return (
    <section id="ressources" className="section">
      <div className="page">
        <Apparition>
          <p className="repere">À lire</p>
          <h2 className="h2">Pour commencer dès aujourd&apos;hui, depuis ta cuisine.</h2>
        </Apparition>

        <div className="ouvrages">
          {/* Ebook payant */}
          <article className="ouvrage" data-reveal="">
            <div className="livre livre--ebook">
              <div className="livre__couverture">
                <p className="livre__marque" aria-hidden="true">
                  Asma Nutrisanté
                </p>
                <div className="cadre">
                  <Image
                    src="/images/bol-colore.webp"
                    alt="Couverture de l'ebook, illustrée d'un bol coloré d'avocat, de pois chiches et de légumes"
                    fill
                    sizes="130px"
                  />
                </div>
                <p className="titre livre__titre" aria-hidden="true">
                  Épuisement chronique
                </p>
                <p className="livre__sous-titre" aria-hidden="true">
                  L&apos;assiette qui recharge tes batteries
                </p>
              </div>
            </div>

            <div className="ouvrage__texte">
              <p className="ouvrage__genre">Ebook, {site.ebook.pages} pages</p>
              <h3>{site.ebook.title}</h3>
              <p>
                {site.ebook.pages} pages pour comprendre le lien entre ce que tu
                manges et ton énergie, et savoir quoi mettre dans ton assiette
                quand la fatigue s&apos;installe.
              </p>
              <div className="ouvrage__achat">
                <p className="titre ouvrage__prix">{site.ebook.price}</p>
                <Bouton
                  href={linkOr(site.ebookCheckoutUrl, "#ressources")}
                  externe={ebookReady}
                >
                  Acheter l&apos;ebook
                </Bouton>
              </div>
              <p className="ouvrage__mention">Paiement et téléchargement sur systeme.io.</p>
            </div>
          </article>

          {/* Guide gratuit */}
          <article id="guide-gratuit" className="ouvrage" data-reveal="">
            <div className="livre livre--guide">
              <div className="livre__couverture">
                <p className="livre__marque" aria-hidden="true">
                  Guide gratuit
                </p>
                <p className="titre livre__titre" aria-hidden="true">
                  Le bon gras
                </p>
                <p className="livre__sous-titre" aria-hidden="true">
                  L&apos;allié de tes hormones
                </p>
                <div className="cadre">
                  <Image
                    src="/images/huile-olive.webp"
                    alt="Couverture du guide, illustrée d'une carafe d'huile d'olive entourée d'olives"
                    fill
                    sizes="160px"
                  />
                </div>
              </div>
            </div>

            <div className="ouvrage__texte">
              <p className="ouvrage__genre">Guide gratuit, {site.guide.pages} pages</p>
              <h3>{site.guide.title}</h3>
              <ul>
                <li>Comprendre les acides gras</li>
                <li>Choisir les bonnes huiles</li>
                <li>Bien les cuisiner</li>
              </ul>
              <div className="ouvrage__achat">
                <p className="titre ouvrage__prix">Offert</p>
                <Bouton
                  href={linkOr(site.guideUrl, "#guide-gratuit")}
                  couleur="corail"
                  externe={guideReady}
                >
                  Recevoir le guide
                </Bouton>
              </div>
              <p className="ouvrage__mention">
                Inscription sur systeme.io, le guide arrive dans ta boîte mail.
              </p>
            </div>
          </article>
        </div>
      </div>
    </section>
  );
}
