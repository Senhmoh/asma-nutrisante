import Image from "next/image";
import Link from "next/link";
import { navLinks, site } from "@/lib/site";
import { Bouton } from "./commun";
import { TroisPoints } from "./illustrations";

/** Dernier appel à l'action, juste avant le pied de page. */
export function FinalCta() {
  return (
    <section className="section final">
      <div className="page" data-reveal="">
        <TroisPoints />
        <h2>On fait le point sur ton assiette&nbsp;?</h2>
        <p className="chapo">
          Au cabinet à Bruxelles ou en ligne, {site.consultation.price} la consultation.
          Tu hésites ? Commence par un appel découverte offert de 15 minutes.
        </p>
        <div className="final__actions">
          <Bouton href="/#rendez-vous" couleur="creme">
            Prendre rendez-vous
          </Bouton>
          <Link href="/#guide-gratuit" className="lien">
            Recevoir le guide gratuit
          </Link>
        </div>
      </div>
    </section>
  );
}

export function Footer() {
  return (
    <footer className="pied">
      <div className="page">
        <div className="pied__grille">
          <div className="pied__marque">
            <Link href="/" className="pied__logo" aria-label={`${site.name}, retour à l'accueil`}>
              <Image src="/logo.png" alt={site.name} width={1004} height={274} sizes="250px" />
            </Link>
            <p>Nutrithérapie et profilage alimentaire, au cabinet à Bruxelles et en ligne.</p>
          </div>

          <nav aria-label="Navigation du pied de page">
            <p className="pied__titre">Le site</p>
            <ul>
              {navLinks.map((link) => (
                <li key={link.href}>
                  <Link href={link.href}>{link.label}</Link>
                </li>
              ))}
            </ul>
          </nav>

          <div className="pied__liens">
            <p className="pied__titre">En pratique</p>
            <ul>
              <li>
                <Link href="/#rendez-vous">Prendre rendez-vous</Link>
              </li>
              <li>
                <Link href="/#ressources">L&apos;ebook</Link>
              </li>
              <li>
                <Link href="/#guide-gratuit">Le guide gratuit</Link>
              </li>
              <li>
                <a href={site.conferenceHref}>Conférences et ateliers</a>
              </li>
              <li>
                <a href={site.instagramUrl} target="_blank" rel="noopener noreferrer">
                  Instagram
                </a>
              </li>
              <li>
                <Link href="/mentions-legales">Mentions légales</Link>
              </li>
            </ul>
          </div>
        </div>

        <div className="pied__bas">
          <p>
            La nutrithérapie est un accompagnement complémentaire. Elle ne
            remplace ni un diagnostic ni un suivi médical.
          </p>
          <p>© {site.name}. Tous droits réservés.</p>
        </div>
      </div>
    </footer>
  );
}
