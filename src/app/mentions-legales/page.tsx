import type { Metadata } from "next";
import Link from "next/link";
import { Footer } from "@/components/Footer";
import { Header } from "@/components/Header";
import { site } from "@/lib/site";

export const metadata: Metadata = {
  title: "Mentions légales",
  description:
    "Mentions légales du site Asma Nutrisanté, nutrithérapie à Bruxelles et en ligne. Éditeur, hébergeur et traitement des données personnelles.",
  alternates: { canonical: "/mentions-legales" },
};

export default function MentionsLegales() {
  const { legal } = site;

  return (
    <>
      <Header />
      <main className="legal">
        <Link href="/" className="lien">
          ← Retour à l&apos;accueil
        </Link>

        <h1>Mentions légales</h1>
        <p className="legal__intro chapo">
          Les informations entre crochets sont à compléter avant la mise en
          ligne.
        </p>

        <section>
          <h2>Éditeur du site</h2>
          <dl className="fiche">
            <div>
              <dt>Nom</dt>
              <dd>{legal.name}</dd>
            </div>
            <div>
              <dt>Activité</dt>
              <dd>Nutrithérapie et profilage alimentaire, sous le nom « Asma Nutrisanté »</dd>
            </div>
            <div>
              <dt>Adresse</dt>
              <dd>{legal.address}</dd>
            </div>
            <div>
              <dt>Email</dt>
              <dd>
                <a href={`mailto:${legal.email}`} className="lien">
                  {legal.email}
                </a>
              </dd>
            </div>
            <div>
              <dt>Numéro d&apos;entreprise (BCE)</dt>
              <dd>{legal.bce}</dd>
            </div>
          </dl>
        </section>

        <section>
          <h2>Hébergeur</h2>
          <dl className="fiche">
            <div>
              <dt>Hébergeur du site</dt>
              <dd>{legal.host}</dd>
            </div>
          </dl>
        </section>

        <section>
          <h2>Nature de l&apos;accompagnement</h2>
          <p>
            La nutrithérapie est un accompagnement complémentaire. Les contenus
            de ce site et les consultations ne remplacent ni un diagnostic, ni
            un avis, ni un traitement médical. En cas de problème de santé,
            consulte ton médecin.
          </p>
        </section>

        <section>
          <h2>Traitement des données personnelles</h2>
          <p>
            Ce site ne contient pas de formulaire propre. Tes données sont
            collectées uniquement lorsque tu utilises l&apos;un des services
            ci-dessous, intégrés ou liés au site. Le responsable du traitement
            est {legal.name}.
          </p>

          <h3>Prise de rendez-vous avec Cal.com</h3>
          <p>
            L&apos;agenda de réservation est fourni par Cal.com. Il ne se
            charge que lorsque tu choisis un rendez-vous sur le site. Les
            informations que tu y saisis (nom, adresse email, créneau choisi et
            éventuelles précisions) sont traitées par Cal.com pour organiser
            le rendez-vous. L&apos;origine de ta visite (paramètres de suivi
            « utm ») est transmise à Cal.com afin de savoir par quel canal
            les rendez-vous arrivent.
          </p>
          <p>
            Les rendez-vous en ligne ont lieu en visio sur Google Meet. Le lien
            est envoyé dans l&apos;email de confirmation.
          </p>

          <h3>Guide gratuit avec systeme.io</h3>
          <p>
            L&apos;inscription pour recevoir le guide gratuit se fait sur
            systeme.io. Ton adresse email est traitée par systeme.io pour
            t&apos;envoyer le guide et, si tu l&apos;as accepté, d&apos;autres
            emails. Tu peux te désinscrire à tout moment via le lien présent
            dans chaque email.
          </p>

          <h3>Achat de l&apos;ebook avec Linktree</h3>
          <p>
            L&apos;achat et le téléchargement de l&apos;ebook se font sur
            Linktree. Les données saisies (adresse email et données de
            paiement) sont traitées par Linktree et son prestataire de paiement
            pour encaisser la commande et te livrer l&apos;ebook.
          </p>

          <h3>Tes droits</h3>
          <p>
            Conformément au RGPD, tu peux demander l&apos;accès à tes données,
            leur rectification ou leur suppression en écrivant à{" "}
            <a href={`mailto:${legal.email}`} className="lien">
              {legal.email}
            </a>
            . Tu peux aussi introduire une réclamation auprès de l&apos;Autorité
            de protection des données (Belgique).
          </p>
          <p className="note">
            À compléter avec [DUREE_DE_CONSERVATION_DES_DONNEES] et
            [LIENS_VERS_LES_POLITIQUES_DE_CONFIDENTIALITE_CAL_COM_SYSTEME_IO_ET_LINKTREE].
          </p>
        </section>

        <section>
          <h2>Propriété intellectuelle et crédits</h2>
          <p>
            Les textes, le logo et les documents proposés sur ce site
            appartiennent à {site.name}. Les photographies proviennent
            d&apos;Unsplash et sont utilisées sous licence Unsplash.
          </p>
        </section>
      </main>
      <Footer />
    </>
  );
}
