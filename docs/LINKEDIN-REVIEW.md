# Accès LinkedIn — 29 novembre 2026

Demande : rendre le profil plus visible et inviter les visiteurs à découvrir le parcours.

## Décisions

- Accueil freelance : invitation et bouton LinkedIn dès le hero. À la demande finale de Dany, le bouton initial de demande de soumission est supprimé ; le formulaire reste plus bas.
- About me : LinkedIn devient l’action principale ; le lien vers les réalisations reste secondaire.
- Section À propos : le petit lien existant est remplacé par le même bouton.
- FR : « Vous voulez en savoir plus sur mon parcours ? » / « Voir mon profil LinkedIn ».
- EN : “Want to know more about my background?” / “View my LinkedIn profile”.
- Contact et footer conservés. Navigation, formulaire, métadonnées et descriptions des réalisations inchangés.

## Relectures

Le skill demandé « marketing council » n’a pas été trouvé dans les skills disponibles ou les dossiers locaux consultés.
Deux agents ont effectué les relectures natives demandées par AGENTS.md : marketing et gpt-6.2-astra.
Les deux valident les textes FR/EN, leur contexte et les captures mobile/desktop sans correction supplémentaire.
Aucune réalisation ni promesse concernant le contenu du profil LinkedIn n’a été ajoutée.

## Validation locale

- Build statique et TypeScript : PASS. Une première tentative a échoué dans le chargement Google Fonts ; la relance a réussi sans modification des polices.
- `npm run test:e2e -- tests/freelance.spec.ts tests/portfolio.spec.ts` : 13 tests réussis.
- Deux pages, deux langues, largeurs 320/768/1440 px : libellé, destination, dimensions et absence de débordement vérifiés.
- Ajustement demandé ensuite par Dany : bouton en pilule, hauteur réduite à 52 px, texte de 16 px (15 px sur mobile), icône de 22 px. Bleu conservé.
- Build relancé : PASS. Huit cas FR/EN sur les deux pages à 320 et 1440 px : hauteur de 52 px, aucun débordement, libellés sur une ligne.
- Activation au clavier : ouverture du bon profil dans un nouvel onglet, page d’origine conservée, `opener` nul. Destination LinkedIn interceptée pendant ce test.
- Aperçu : http://127.0.0.1:4194/ ; publication autorisée par Dany après cette dernière correction.
