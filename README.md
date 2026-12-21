# Asma Nutrisanté

Site one page d'Asma Nutrisanté (nutrithérapie et profilage alimentaire, à
Bruxelles et en ligne), avec une page `/mentions-legales`.

Next.js (App Router), TypeScript, CSS écrit à la main dans
`src/app/globals.css`. Pas de framework CSS ni de bibliothèque d'icônes.

## Lancer le site

```bash
npm install
npm run dev      # http://localhost:3000
npm run build    # export statique dans out/
```

## Mise en ligne

Le site est un export statique : `npm run build` produit le dossier `out/`,
à déposer tel quel chez n'importe quel hébergeur de fichiers statiques. Aucun
serveur Node n'est nécessaire.

Lancer le build avec l'adresse définitive du site, sinon le sitemap,
`robots.txt`, les URL canoniques et les données structurées pointent vers
`http://localhost:3000` (le build affiche un avertissement) :

```bash
NEXT_PUBLIC_SITE_URL=https://ton-domaine npm run build
```

Chaque page est exportée comme un dossier (`out/mentions-legales/index.html`),
d'où les adresses terminées par une barre oblique (`/mentions-legales/`).

## Images

L'export statique n'optimise pas les images : les fichiers de `public/images/`
sont servis tels quels. Ils sont donc déjà réduits (WebP, environ deux fois la
taille d'affichage) et recadrés au format de leur cadre. Les originaux sont
dans `design/originaux/`. Pour remplacer une photo, partir d'un original et
l'exporter à la même taille que le fichier qu'elle remplace.

`public/images/partage.jpg` (1200 × 630) est l'image affichée lors d'un partage
sur les réseaux sociaux.

## Ce qu'il reste à renseigner

Tout est regroupé dans `src/lib/site.ts`. Les valeurs entre crochets sont des
emplacements : tant qu'elles ne sont pas remplacées, le site les affiche telles
quelles et les liens correspondants restent inactifs.

| Emplacement | Rôle |
|---|---|
| `[SYSTEMEIO_CHECKOUT_URL]` | Bouton d'achat de l'ebook |
| `[SYSTEMEIO_GUIDE_URL]` | Bouton du guide gratuit |
| `legal.*` | Mentions légales (nom, adresse, BCE, hébergeur) |
| `portraitSrc` | Photo d'Asma, par exemple `/images/asma.webp` |

L'adresse publique du site se règle avec la variable d'environnement
`NEXT_PUBLIC_SITE_URL` (utilisée pour le SEO, le sitemap et les données
structurées).

## Police des titres

Déposer `wild-mango.woff2` dans `public/fonts/`. En attendant, les titres
utilisent Fraunces.

## Logo

- `design/logo-original.png` : fichier d'origine (carré, fond vert, sans
  transparence).
- `public/logo.png` : version détourée et recadrée, utilisée dans l'en-tête et
  le pied de page.
- `public/logo-carre.png`, `src/app/icon.png`, `src/app/apple-icon.png` :
  déclinaisons pour le partage et l'icône du site.

## Prise de rendez-vous (Cal.com)

Les agendas viennent de Cal.com (paquet `@calcom/embed-react`). La section
« Prendre rendez-vous » propose d'abord le type de rendez-vous, puis le lieu,
et n'affiche que l'agenda correspondant. Rien n'est chargé depuis Cal.com avant
ce choix.

Tout se règle dans `src/lib/site.ts` :

- `calUsername` : le compte Cal.com (`asmanutrisante`) ;
- `prestations` : les types de rendez-vous, leur prix et le slug de l'agenda
  Cal.com pour chaque lieu (`cal.com/asmanutrisante/<slug>`) ;
- `lieux` et `cabinets` : les lieux de consultation, adresses et jours.

Un nouvel agenda Cal.com s'ajoute en ajoutant son slug dans `prestations`.

## Suivi des sources

Les paramètres `utm_source`, `utm_medium` et `utm_campaign` de l'URL du site
sont transmis à l'agenda Cal.com (`src/lib/utm.ts`). Sans paramètre, la valeur
envoyée est `utm_source=site`.

## Crédits

Voir `CREDITS.md`.
