import { isPlaceholder, site } from "@/lib/site";
import { Apparition } from "./commun";

const faq = [
  {
    question: "Je vis au Maroc ou ailleurs, est-ce que je peux consulter ?",
    reponse:
      "Oui. Les consultations en ligne se font à distance, où que tu sois. Une partie des personnes que j'accompagne vit au Maroc.",
  },
  {
    question: "Quelle différence entre le cabinet et la consultation en ligne ?",
    reponse:
      "Aucune sur le fond. C'est le même accompagnement, au même tarif de 80 €. Choisis simplement ce qui est le plus pratique pour toi.",
  },
  {
    question: "Le profilage alimentaire, c'est un régime ?",
    reponse:
      "Non. C'est une méthode, celle de Taty Lauwers, qui cherche la façon de manger qui te correspond, plutôt que d'appliquer les mêmes règles à tout le monde.",
  },
  {
    question: "Est-ce que la nutrithérapie remplace mon médecin ?",
    reponse:
      "Non. C'est un accompagnement complémentaire, qui ne remplace ni un diagnostic ni un traitement médical. Si tu as un suivi en cours, on en tient compte.",
  },
  {
    question: "Comment prendre rendez-vous ?",
    reponse:
      "Directement sur cette page, dans l'agenda Calendly. Tu choisis ton créneau, au cabinet ou en ligne, et c'est réservé.",
  },
];

export function Infos() {
  const emailReady = !isPlaceholder(site.email);

  return (
    <section id="infos" className="section fond-blanc">
      <div className="page infos__grille">
        <Apparition>
          <p className="repere">Infos pratiques</p>
          <h2 className="h2">Où, comment, combien.</h2>

          <dl className="carte">
            <div>
              <dt>Consultation au cabinet</dt>
              <dd>{site.consultation.price}</dd>
            </div>
            <div>
              <dt>Consultation en ligne</dt>
              <dd>{site.consultation.price}</dd>
            </div>
            <div>
              <dt>Ebook « Épuisement chronique »</dt>
              <dd>{site.ebook.price}</dd>
            </div>
            <div>
              <dt>Guide « Le bon gras »</dt>
              <dd>Offert</dd>
            </div>
          </dl>

          <dl className="fiche">
            <div>
              <dt>Cabinet</dt>
              <dd>
                {site.address}
                <br />
                Bruxelles, Belgique
              </dd>
            </div>
            <div>
              <dt>En ligne</dt>
              <dd>Où que tu sois, y compris depuis le Maroc</dd>
            </div>
            <div>
              <dt>Email</dt>
              <dd>
                <a href={emailReady ? `mailto:${site.email}` : "#infos"} className="lien">
                  {site.email}
                </a>
              </dd>
            </div>
            <div>
              <dt>Téléphone</dt>
              <dd>
                <a href={`tel:${site.phoneE164}`} className="lien">
                  {site.phone}
                </a>
              </dd>
            </div>
            <div>
              <dt>Conférences et ateliers</dt>
              <dd>
                <a href={site.conferenceHref} className="lien">
                  Pour une conférence ou un atelier, écris-moi
                </a>
              </dd>
            </div>
            <div>
              <dt>Instagram</dt>
              <dd>
                <a
                  href={site.instagramUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="lien"
                >
                  @{site.instagramHandle}
                </a>
              </dd>
            </div>
          </dl>
        </Apparition>

        <Apparition delai={100}>
          <p className="repere">Questions fréquentes</p>
          <h2 className="h2">Avant de réserver.</h2>

          <div className="faq">
            {faq.map((item) => (
              <details key={item.question}>
                <summary>{item.question}</summary>
                <p>{item.reponse}</p>
              </details>
            ))}
          </div>
        </Apparition>
      </div>
    </section>
  );
}
