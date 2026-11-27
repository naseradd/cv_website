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
reste utilisable si le stockage navigateur est désactivé. Les illustrations des projets
sont schématiques : elles n’exposent aucune donnée financière ou interne réelle.
Photo Dash est présenté comme un produit personnel en développement.

L’accueil `/` présente les trois mandats et des réalisations de Dany. L’ancienne adresse `/freelance/` affiche aussi l’accueil. L’onglet `/about/` regroupe parcours, projets et CV. Les anciens liens vers les sections du portfolio restent utilisables. Le formulaire envoie le besoin et le courriel du prospect par POST. Les textes et la mise en page sont dans `src/app/freelance/`.

## Réception des demandes

- `npm run dev` démarre Next et le récepteur local. Pour essayer l’export statique, exécuter `npm run build` puis `npm run preview`. L’aperçu écoute sur `127.0.0.1:4194`.
- Chaque demande locale est enregistrée comme fichier `.eml` privé. On peut l’ouvrir dans Mail et répondre au prospect. Le dossier par défaut est `~/Library/Application Support/Dany Freelance/Requests`. L’option `--inbox` permet de le choisir, par exemple `npm run preview -- --inbox "/Users/naseradd/Documents/ChatGPT/Freelance/Demandes reçues"`.
- Pour le site public sur GitHub Pages, renseigner la variable de dépôt `FREELANCE_QUOTE_ENDPOINT` avec l’URL HTTPS d’un récepteur actif associé à `contact@dany-naser.com`. Le workflow l’injecte dans `NEXT_PUBLIC_QUOTE_ENDPOINT` au build. Cette URL sera publique. Un formulaire Formspree fournit par exemple une URL de la forme `https://formspree.io/f/<id>`. Configurer la réception et la notification au destinataire avant publication. [Documentation Formspree](https://help.formspree.io/articles/building-your-form/submit-forms-with-javascript-ajax/)
- Le récepteur doit accepter le POST HTML classique et le POST encodé en formulaire avec `Accept: application/json` depuis le domaine du portfolio. Pour ce dernier, la page attend une réponse 2xx avec `{"ok":true}` ou une réponse de succès Formspree avec `next`. Si la réception échoue, le visiteur garde sa saisie et peut réessayer. Le mode local ne transmet aucun courriel sur Internet.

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
