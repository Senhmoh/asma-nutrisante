import Image from "next/image";
import Link from "next/link";
import { site } from "@/lib/site";
import { Bouton, retard } from "./commun";
import { Rameau, TroisPoints } from "./illustrations";

export function Hero() {
  return (
    <section className="hero">
      <div className="page hero__grille">
        <div className="hero__texte">
          <p className="hero__lieu entree" style={retard(0)}>
            <TroisPoints />
            Nutrithérapie à Bruxelles et en ligne
          </p>

          <h1 className="entree" style={retard(80)}>
            Et si ton assiette te <em>ressemblait</em> enfin&nbsp;?
          </h1>

          <p className="hero__intro chapo entree" style={retard(160)}>
            Je suis Asma, nutrithérapeute et biochimiste de formation. Je
            t&apos;aide à comprendre ce dont ton corps a besoin et à le mettre
            dans ton assiette, simplement, sans jargon et sans régime tout
            fait.
          </p>

          <div className="hero__actions entree" style={retard(240)}>
            <Bouton href="/#rendez-vous" couleur="creme">
              Prendre rendez-vous
            </Bouton>
            <Link href="/#guide-gratuit" className="lien">
              Recevoir le guide gratuit
            </Link>
          </div>

          <dl className="hero__faits entree" style={retard(320)}>
            <div>
              <dt>Au cabinet</dt>
              <dd>Bruxelles</dd>
            </div>
            <div>
              <dt>En ligne</dt>
              <dd>Où que tu sois</dd>
            </div>
            <div>
              <dt>La consultation</dt>
              <dd>{site.consultation.price}</dd>
            </div>
            <div>
              <dt>{site.google.count} avis Google</dt>
              <dd>
                <Link href="/#avis">
                  {site.google.rating} <span className="etoiles">★</span>
                </Link>
              </dd>
            </div>
          </dl>
        </div>

        <div className="hero__visuel entree" style={retard(200)}>
          <TroisPoints className="hero__points" />
          <div className="cadre hero__photo">
            <Image
              src="/images/hero-salade.webp"
              alt="Grande assiette de crudités colorées, avec carottes, radis, chou rouge, tomates, concombre et avocat"
              fill
              priority
              sizes="(min-width: 1024px) 460px, 400px"
            />
          </div>
        </div>
      </div>
    </section>
  );
}

/** Une phrase en grand, comme une profession de foi. */
export function Manifeste() {
  return (
    <section className="section manifeste">
      <div className="page manifeste__grille" data-reveal="">
        <Rameau />
        <p className="titre">
          Tremper ses légumineuses, bien choisir ses huiles, composer son
          assiette.{" "}
          <span>
            Bien manger se joue dans les gestes de tous les jours, et ça
            s&apos;apprend.
          </span>
        </p>
      </div>
    </section>
  );
}
