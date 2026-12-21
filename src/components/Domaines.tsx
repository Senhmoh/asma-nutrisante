import type { CSSProperties } from "react";
import { Apparition } from "./commun";

type Domaine = {
  phrase: string;
  titre: string;
  texte: string;
  accent: string;
  source?: string;
};

const domaines: Domaine[] = [
  {
    phrase: "« Je me sens à plat, même après une bonne nuit. »",
    titre: "Fatigue, épuisement et burn-out",
    texte:
      "On regarde ce que ton assiette t'apporte au fil de la journée et ce qui peut manquer, pour la rendre plus rechargeante. En cas de burn-out, toujours en complément de ton suivi médical.",
    accent: "var(--framboise)",
  },
  {
    phrase: "« Mon ventre me complique la vie. »",
    titre: "Digestion et microbiote",
    texte:
      "Ballonnements, inconforts, transit capricieux. On s'occupe de ton microbiote et on cherche pas à pas ce qui convient à ton système digestif.",
    accent: "var(--corail)",
  },
  {
    phrase: "« Mon corps change et je ne le reconnais plus. »",
    titre: "Hormones et poids",
    texte:
      "Cycle, préménopause, ménopause, poids qui ne bouge plus. On travaille sur l'équilibre de tes repas, ta glycémie et ton rythme, sans compter les calories et sans régime frustrant.",
    accent: "var(--moutarde)",
  },
  {
    phrase: "« On prépare l'arrivée d'un bébé, ou on veut de bonnes bases pour nos enfants. »",
    titre: "Grossesse, bébé et enfant",
    texte:
      "Préconception, grossesse, après la naissance, puis les repas des enfants. Tes besoins changent, ton assiette aussi. Des repères simples, vivables pour toute la famille, en lien avec ton gynécologue ou ta sage-femme.",
    accent: "var(--framboise)",
  },
  {
    phrase: "« Je cherche une alimentation plus apaisante. »",
    titre: "Alimentation anti-inflammatoire",
    texte:
      "Bons gras, aliments bruts, cuissons adaptées. Une assiette anti-inflammatoire qui reste gourmande.",
    accent: "var(--corail)",
  },
  {
    phrase: "« Je veux mettre toutes les chances de mon côté. »",
    titre: "Alimentation et prévention du cancer",
    texte:
      "On met en place, pas à pas, les habitudes alimentaires que la recherche associe à un risque plus faible : plus de céréales complètes, de légumes, de fruits et de légumineuses, moins de produits ultra-transformés, de viande rouge et transformée, et d'alcool. Sans régime strict, avec des repas que tu aimes.",
    accent: "var(--moutarde)",
    source: "Source : recommandations du World Cancer Research Fund.",
  },
];

export function Domaines() {
  return (
    <section id="accompagnements" className="section fond-blanc">
      <div className="page">
        <Apparition className="domaines__tete">
          <p className="repere">Mes accompagnements</p>
          <h2 className="h2">Tu te reconnais peut-être ici.</h2>
          <p className="chapo">
            Voici les domaines dans lesquels je t&apos;accompagne. Chaque
            consultation part de ta situation à toi, pas d&apos;un protocole
            identique pour tout le monde.
          </p>
        </Apparition>

        <ul className="domaines">
          {domaines.map((domaine) => (
            <li
              key={domaine.titre}
              className="domaine"
              data-reveal=""
              style={{ "--accent": domaine.accent } as CSSProperties}
            >
              <p className="titre domaine__phrase">{domaine.phrase}</p>
              <div>
                <h3>{domaine.titre}</h3>
                <p>{domaine.texte}</p>
                {domaine.source && <p className="domaine__source">{domaine.source}</p>}
              </div>
            </li>
          ))}
        </ul>

        <p className="note note--important">
          <strong>Important.</strong> L&apos;alimentation ne remplace ni les
          dépistages ni le suivi médical. Pour la prévention, parle avec ton
          médecin traitant des dépistages adaptés à ton âge. Si tu as un
          cancer, un symptôme qui t&apos;inquiète ou un doute, consulte ton
          médecin ou un oncologue : c&apos;est lui qui pose le diagnostic et
          décide du traitement. J&apos;interviens uniquement sur
          l&apos;assiette, en complément, et je ne propose aucun complément
          alimentaire dans ce cadre.
        </p>

        <p className="note">
          La nutrithérapie est un accompagnement complémentaire. Elle ne
          remplace ni un diagnostic ni un suivi médical. Si tu as un traitement
          en cours, on en tient compte.
        </p>
      </div>
    </section>
  );
}
