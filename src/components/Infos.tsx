import { isPlaceholder, prestations, site } from "@/lib/site";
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
      "Aucune sur le fond. C'est le même accompagnement, au même tarif. En ligne, on se voit en visio. Au cabinet, tu as le choix entre l'avenue Louise, à Bruxelles, et Anderlecht.",
  },
  {
    question: "C'est quoi, l'appel découverte ?",
    reponse:
      "15 minutes offertes, en visio, pour faire connaissance, parler de ta demande et voir si l'accompagnement te correspond. Ce n'est pas une consultation.",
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
      "Directement sur cette page. Tu choisis ton rendez-vous et le lieu, puis ton créneau dans l'agenda, et c'est réservé.",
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
            {prestations.map((p) => (
              <div key={p.id}>
                <dt>{p.titre}</dt>
                <dd>{p.prix}</dd>
              </div>
            ))}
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
            {site.cabinets.map((cabinet) => (
              <div key={cabinet.nom}>
                <dt>{cabinet.nom}</dt>
                <dd>
                  {cabinet.adresse}
                  <br />
                  {cabinet.codePostal} {cabinet.ville}
                  <span className="infos__jours">{cabinet.jours}</span>
                </dd>
              </div>
            ))}
            <div>
              <dt>En ligne</dt>
              <dd>En visio, où que tu sois, y compris depuis le Maroc</dd>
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
