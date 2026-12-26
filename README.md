# Dany Naser Addin — portfolio

Vitrine freelance bilingue pour le renfort full-stack et architecture, les outils internes et l’intégration d’agents IA.
Next.js / React, export statique, GitHub Pages sur **https://www.dany-naser.com**.

## Développement et validation

```sh
npm ci
npm run dev
npm run build
npm run typecheck
npm run test:e2e
```

Les tests navigateur utilisent Google Chrome installé et le serveur de prévisualisation Python 3, avec une boîte de réception isolée dans `test-results/quote-inbox`.
Ils couvrent FR/EN à 375, 768 et 1440 px, les contrôles clavier, le panneau CV,
le téléchargement et l’intégrité des PDF, la mémorisation de langue, le mode sans
animations, le contenu sans JavaScript et les contrôles automatisés d’accessibilité axe.
Les captures et traces restent dans `test-results/` (ignoré par Git).
Pour contrôler une version publiée : `SITE_URL=https://www.dany-naser.com npm run test:e2e`.

## Contenu

- `src/data/site.ts` : textes FR/EN, expertises, méthode IA, réalisations et adresses des CV.
- `src/data/experience.ts` : expériences professionnelles.
- `src/data/personal.ts` : identité et liens de contact.
- `src/app/globals.css` : styles responsive et effets, avec réduction du mouvement.

Les pages `/fr/` et `/fr/about/` contiennent le HTML et les aperçus de partage français, même sans JavaScript. Le HTML de `/` et `/about/` est en anglais. Les anciens liens `?lang=fr` ouvrent la version française dans le navigateur. Le site
reste utilisable si le stockage navigateur est désactivé. L’accueil propose deux parcours : décrire un projet ou découvrir l’expérience de Dany. Le bouton CV se trouve uniquement dans la navigation de la page Expérience. Sans JavaScript, les liens PDF apparaissent à la fin de cette page. Les écoles mènent aux diplômes sur la page Expérience, et le lien arXiv à la prépublication sur les drones et la réalité augmentée.
Les postes sont regroupés par employeur, du plus récent au plus ancien. Chaque poste se déplie indépendamment.
La galerie présente le [visuel officiel de Rainbow Six Siege X](https://www.ubisoft.com/en-us/game/rainbow-six/siege) (© Ubisoft), des budgets fictifs, une partie de démonstration et le prototype de recherche. Les visuels conservent leurs proportions dans la galerie et en grand format.

L’accueil `/` présente le CV court et le courriel de Dany. « M’écrire » ouvre un formulaire par étapes : nom, sujet, message et courriel. Depuis un service précis, le sujet est présélectionné et le visiteur commence par son message avant de donner son nom et son courriel. Il peut préciser une échéance, relire sa demande et modifier le sujet avant l’envoi. Changer de service conserve le brouillon. L’ancienne adresse `/freelance/` affiche aussi l’accueil. « Profil » mène à `/about/`, qui regroupe expérience, projets, compétences techniques, travail avec des agents IA et CV. Les anciens liens vers les sections du portfolio restent utilisables. Les textes et la mise en page de l’accueil sont dans `src/app/freelance/`.

## Réception des demandes

- `npm run dev` démarre Next et le récepteur local. Pour essayer l’export statique, exécuter `npm run build` puis `npm run preview`. L’aperçu écoute sur `127.0.0.1:4194`.
- Avec le récepteur local, chaque demande est enregistrée comme fichier `.eml` privé. On peut l’ouvrir dans Mail et répondre au prospect. Le dossier par défaut est `~/Library/Application Support/Dany Freelance/Requests`. L’option `--inbox` permet de le choisir, par exemple `npm run preview -- --inbox "/Users/naseradd/Documents/ChatGPT/Freelance/Demandes reçues"`.
- GitHub Pages utilise la variable de dépôt `FREELANCE_QUOTE_ENDPOINT`. Le récepteur choisi est `https://formsubmit.co/contact@dany-naser.com`. Il accepte le POST HTML classique. Le formulaire interactif utilise sa route AJAX et confirme uniquement une réponse positive. [Documentation du récepteur](https://formsubmit.co/documentation)
- Pour essayer la vraie livraison avant publication, définir `NEXT_PUBLIC_QUOTE_ENDPOINT` à cette même adresse dans `.env.production.local`, puis reconstruire l’aperçu. Le destinataire doit activer le formulaire à partir du courriel de FormSubmit. Vérifier la réception d’une demande identifiée dans la boîte cible. [Activation](https://formsubmit.co/help)
- Les notifications viennent de `submissions@formsubmit.co` avec l’objet `Demande de soumission freelance` ou `Freelance quote request`. Si une demande manque, rechercher aussi cet expéditeur dans les indésirables de la boîte qui reçoit les courriels transférés.
- Pour un essai hors ligne, construire avec `NEXT_PUBLIC_QUOTE_ENDPOINT=/api/quote npm run build`. Les tests automatisés interceptent les envois externes.

## Mesure d’audience

GitHub Pages lit la variable de dépôt `GA4_MEASUREMENT_ID` pour le domaine public. La préférence de confidentialité du visiteur commande le chargement de Google Analytics. Les paramètres publicitaires sont désactivés.

- `section_view` enregistre une section par visite de page après deux secondes consécutives au centre de la fenêtre, dans un onglet visible. Les dimensions `page_group`, `section_id` et `site_language` permettent de comparer les sections en français et en anglais.
- `cv_view` et `cv_download` mesurent les clics pour ouvrir ou télécharger le PDF. Sur ces événements, `section_id` indique l’emplacement du lien et `cv_language` la langue du PDF. `profile_section_before_cv_view` et `profile_section_before_cv_download` rattachent chaque clic aux sections déjà consultées sur la page de profil en cours.
- `generate_lead` mesure les confirmations positives du récepteur de soumissions dans le formulaire interactif. Ses paramètres décrivent la page et le formulaire. Les envois HTML sans JavaScript ne sont pas mesurés.

Pour tester hors production, construire puis lancer les tests avec le même `NEXT_PUBLIC_GA4_MEASUREMENT_ID=G-TEST000001`. Le scénario Analytics simule le domaine et les deux services externes.

## Mettre à jour les CV

Remplacer ces fichiers en conservant leurs noms pour ne pas casser les liens partagés :

- `public/cv/dany-naser-addin-fr.pdf`
- `public/cv/dany-naser-addin-en.pdf`

Les PDF V4 de novembre 2026 reprennent la structure de la V3. Une puce dans l’expérience Programmeur Outils chez Ubisoft indique la prise de rôle de Team Lead en mai 2026.
Si la version change, mettre à jour `cvVersion` dans les deux langues de `src/data/site.ts`.
Le site n’accède jamais à iCloud à l’exécution.

## Publication

Le push sur `main` déclenche `.github/workflows/deploy.yml` : installation reproductible,
build statique, puis publication du dossier `out/` avec `actions/deploy-pages`.
GitHub Pages doit utiliser **GitHub Actions** comme source. Le domaine est conservé
par `public/CNAME` dans l’export ; aucun changement DNS n’est requis.

`npm run deploy` redéclenche ce même workflow sur la version déjà poussée de `main`.
Après publication, vérifier la page, les deux URL `/cv/*.pdf` et `/og.png`.

Les cartes sociales anglaise et française sont générées depuis `scripts/social-card.svg` et `scripts/social-card-fr.svg` et publiées sous `public/og.png` et `public/og-fr.png`.
Régénération avec Sharp fourni par l’installation Next.js :

```sh
node -e "for (const suffix of ['', '-fr']) require('sharp')('scripts/social-card' + suffix + '.svg').png().toFile('public/og' + suffix + '.png')"
```
