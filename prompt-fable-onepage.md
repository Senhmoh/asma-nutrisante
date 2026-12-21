Tu vas coder le site one page d'Asma Nutrisanté. C'est un aperçu : on itérera ensuite. Je te laisse une liberté créative totale sur la structure, la mise en page, les sections, les composants, les icônes, les illustrations et les animations. Surprends-moi : je veux un site magnifique, chaleureux et crédible, qui donne envie de prendre rendez-vous. Tu peux chercher sur le web toute l'inspiration et toutes les ressources dont tu as besoin.

Les seules contraintes de design sont la palette et la police des titres (plus bas). Le reste est à toi.

---

## Qui est Asma

- Asma est nutrithérapeute, biochimiste de formation.
- Elle est spécialisée en profilage alimentaire selon la méthode de Taty Lauwers.
- Elle exerce comme indépendante, en consultation dans un cabinet à Bruxelles et en ligne. Une partie de sa clientèle vit au Maroc et la consulte en ligne.
- Sa marque s'appelle "Asma Nutrisanté". Instagram : @asma_nutrisante (environ 5 700 abonnés). Ses contenus parlent d'alimentation du quotidien : tremper les légumineuses, le lait cru, le profilage alimentaire, l'assiette équilibrée.
- Ton de la marque : proche, pédagogique, bienveillant, sans jargon. Elle tutoie sa communauté sur Instagram.

## Ce qu'elle propose

1. **Consultation de nutrithérapie** : 80 €, au cabinet à Bruxelles ou en ligne. Prise de rendez-vous via Calendly.
2. **Domaines d'accompagnement** (ce que tu peux afficher) :
   - Accompagnement préconceptionnel, alimentation prénatale et postnatale
   - Alimentation de l'enfant
   - Alimentation anti-inflammatoire
   - Confort digestif et équilibre intestinal
   - Fatigue et épuisement chronique
3. **Ebook payant** : "Épuisement chronique : l'assiette qui recharge tes batteries", 31 pages, 14,90 €. L'achat se fait sur systeme.io (bouton qui renvoie vers `[SYSTEMEIO_CHECKOUT_URL]`).
4. **Guide gratuit** : "Le bon gras, l'allié de tes hormones", 10 pages pour comprendre les acides gras, choisir les bonnes huiles et bien les cuisiner. L'inscription se fait sur systeme.io (bouton ou lien vers `[SYSTEMEIO_GUIDE_URL]`).
5. **Avis Google** : 16 avis, note 5,0. N'invente aucun avis. Prévois un emplacement pour 3 avis réels (placeholders `[AVIS_1]`, `[AVIS_2]`, `[AVIS_3]` avec prénom + initiale), plus un lien "Voir tous les avis sur Google" vers `[GOOGLE_PROFILE_URL]`.

## Ce qu'on veut voir sur le site

- **Calendly intégré** pour prendre rendez-vous (`[CALENDLY_URL]`). C'est l'action principale du site.
- La possibilité d'acheter l'ebook et de recevoir le guide gratuit.
- Les informations pratiques : cabinet à Bruxelles (`[ADRESSE_CABINET]`), consultation en ligne possible (y compris depuis le Maroc), prix, contact (`[EMAIL]`), lien Instagram.
- Une page séparée `/mentions-legales` avec des placeholders : nom, adresse, email, numéro d'entreprise BCE, hébergeur, traitement des données (Calendly, systeme.io).
- Le reste, libre à toi de mettre ce que tu penses d'intéressant

## Contraintes de design (les seules)

**Police des titres : Wild Mango.** Charge-la depuis `public/fonts/` (fichier `[WILD_MANGO_WOFF2]` fourni plus tard) avec `@font-face`, et prévois une police de secours élégante en attendant. Pour le texte courant et les sous titres, choisis librement.

**Palette (utilise celles que tu veux, comme tu veux) :**

| Nom | Hex |
|---|---|
| Vert sapin | `#2C6850` |
| Vieux rose / corail | `#E0857D` |
| Vert sauge très pâle | `#E7EDDE` |
| Prune / aubergine | `#44203D` |
| Moutarde / or | `#D0AA4C` |
| Framboise | `#9A415E` |
| Blanc | `#FFFFFF` |

Tu as le droit de choisir la combinaison de couleurs que tu veux.

## Images et ressources

- Tu peux utiliser des photos et illustrations libres de droits (Unsplash, Pexels, ou équivalent à licence libre) et des bibliothèques d'icônes open source. Note les crédits dans un fichier `CREDITS.md`.


## Contraintes de contenu (obligatoires, réglementaires)


- N'écris ni "diététicienne" ni "nutritionniste" : utilise "nutrithérapeute" ou "profilage alimentaire".


## Contraintes techniques

- Next.js et le reste je te laisse choisir
- **Suivi des sources** : lis `utm_source`, `utm_medium` et `utm_campaign` dans l'URL et transmets-les à l'URL Calendly. Valeur par défaut : `utm_source=site`.
- **SEO** : `lang="fr"`, title et meta description avec "nutrithérapie" et "Bruxelles", une seule balise `h1`, `alt` sur toutes les images, JSON-LD de type `LocalBusiness` (pas `MedicalBusiness`).
- Fais la version mobile également

