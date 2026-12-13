# patisserie-mtl : thème Shopify

Thème Shopify de **Lissy Pâtisserie**, pâtisserie montréalaise 100 % végétale (dépôt : nom de code `patisserie-mtl`). Boutique de test : `patisserie-mtl-dev.myshopify.com`.
Référence complète : `docs/brief.md`. Le relire en cas de doute. Communiquer avec Boris en **français**.

## Pile technique

- Shopify, forfait Basic, avec les fonctions **B2B natives** (entreprises, catalogues, règles de quantité, paiement à terme). Pas de headless.
- Thème basé sur **Horizon 4.5.0** (Shopify). On personnalise sa structure (sections, blocs, réglages), on ne la réécrit pas.
- Liquid, CSS, JavaScript natif et composants web, comme Horizon. Pas de framework, pas de jQuery, pas d'étape de build.
- Panier, paiement, taxes et comptes clients : ceux de Shopify, jamais reconstruits.
- Doc Shopify : serveur **Shopify Dev MCP** (`.mcp.json`). Le consulter avant d'utiliser un objet Liquid, un filtre ou un réglage plutôt que deviner.

## Commandes (PowerShell, une par ligne, jamais `&&`)

```powershell
shopify theme dev --store patisserie-mtl-dev.myshopify.com
shopify theme check --fail-level error
shopify theme push --unpublished
shopify theme list
```

## Règles

1. Une étape = un commit, message en anglais avec préfixe (`feat:`, `fix:`, `chore:`, `docs:`), puis push.
2. `shopify theme check --fail-level error` doit passer sans erreur avant chaque commit.
3. **Jamais** `shopify theme publish`, ni de push sur le thème en ligne. Aperçu partagé : `shopify theme push --unpublished`.
4. Règle levée par Boris le 12/12/2026 : Claude peut créer et modifier lui-même les réglages et les données de la boutique (métachamps, collections, produits, menus, pages…) avec `shopify store execute --allow-mutations` (API Admin GraphQL, après `shopify store auth`). Tout ce qui est fait ainsi reste consigné dans `docs/configuration-admin.md`, pour pouvoir le refaire sur la vraie boutique au lancement.
5. Aucune application payante ni dépendance lourde sans accord.
6. Inconnu → marqueur `[À REMPLACER : …]`, jamais une valeur inventée.
7. Dépôt GitHub **privé** : la licence d'Horizon interdit de redistribuer un thème dérivé.

## Conventions

- **Textes** : jamais en dur. Nos clés vivent sous l'espace de noms `pm` et se modifient **uniquement** dans `scripts/locales-pm.json` (fr, en, et leurs versions `.schema`), puis `node scripts/locales-pm.js` les recopie dans `locales/`. Les autres langues d'Horizon reçoivent l'anglais : theme check exige les mêmes clés partout (sinon 1 000 erreurs `MatchingTranslations`).
- **Contenu des sections** (accroches, titres saisis dans `templates/*.json`) : rédigé en français ; l'anglais se fera avec la traduction de contenu de Shopify (étape 8), pas dans les fichiers `locales/`.
- **Liquid** : `{% doc %}` seulement dans les snippets et les blocs ; dans les sections, `{% comment %}`.
- **Sections maison** : réutiliser le gabarit d'Horizon (`contrast-override` + `.section.section--page-width` + `.section-background`), styles dans `{% stylesheet %}`, couleurs lues dans `settings.color_palette`.
- **Ton** : chaleureux, gourmand, québécois, vouvoiement, phrases courtes. « Végane » n'apparaît jamais dans un titre ou une accroche ; « 100 % végétal » reste discret (badge, FAQ, page Pros).
- **Prix** : toujours depuis Shopify, jamais codés en dur.
- **Contenu structuré** : métachamps et métaobjets plutôt que du texte en dur ; chaque définition est décrite dans `docs/configuration-admin.md`.
- **Fichiers ajoutés** : préfixer nos sections, blocs et snippets par `pm-` pour les distinguer d'Horizon et faciliter ses mises à jour.
- **Mobile d'abord**, WCAG 2.1 AA (contraste, clavier, focus visible, textes alternatifs), Lighthouse mobile ≥ 90.
- Photos : images de remplacement neutres, jamais de banque d'images présentée comme nos produits. Aucun faux avis.

## Identité visuelle : direction B « La carte » (choisie le 09/12/2026)

Maquette de référence : `docs/design/direction-b-carte.html`. Calme, éditoriale, photos d'abord ; élément signature = les produits présentés comme la carte d'un café (prix au bout de pointillés).

| Palette (`settings.color_palette`) | Hex | Rôle |
| --- | --- | --- |
| `background` farine | `#FCFCFA` | fond |
| `foreground` forêt | `#1E3B30` | texte, boutons principaux, bandeaux sombres |
| `color1` forêt doux | `#4C6158` | texte secondaire, bordures de champs (≥ 3:1) |
| `color2` cajou | `#F1E8DC` | fond de section chaude (la carte) |
| `color3` sauge | `#DDE5DC` | fond de photo de remplacement, décor |
| `color4` érable | `#9A5B12` | accent texte sur fond clair (5,4:1) |
| `color5` érable clair | `#E0A23A` | accent sur fond forêt uniquement, jamais en texte sur fond clair |

- Polices : titres **Young Serif** (`young_serif_n4`), texte **Karla** (`karla_n4`, `karla_n7`).
- Formes : arrondis 4 px (boutons, champs), 0 sur les cartes et produits. Pas de transitions de page ni d'effet au survol des cartes.
- Un seul mouvement par page au plus. Pas d'étiquettes en majuscules, pas de « → » dans les boutons.

## Pièges connus

- Les fichiers d'Horizon sont en **CRLF** : un `String.replace` en Node qui cherche un simple saut de ligne échoue sans rien dire. Utiliser l'outil Edit ou normaliser les fins de ligne.
- En JS, le signe dollar dans le texte de remplacement de `String.replace` est interprété (dollar suivi d'un accent grave = tout ce qui précède) : préférer `split/join` ou `slice`.
- Jamais `sed -i` sur le thème pendant que `theme dev` tourne.
- Après un nouveau `shopify store auth`, les identifiants de `theme dev` ne marchent plus : le relancer.
- Clé de traduction construite (`'pm.dates.day_' | append: x`) : l'assigner d'abord, puis `| t` sur une autre ligne (sinon theme check proteste).
- Nom de boutique, format des prix, fuseau horaire et confidentialité « automatique » ne se règlent pas par l'API : section 9 de `docs/configuration-admin.md`.
- Les métaobjets sont listés par handle : handles numérotés (`01-…`) pour fixer l'ordre.

## Scripts

Tableau dans le `README.md`. Lancement sur la vraie boutique : section 10 de `docs/configuration-admin.md`. Ne jamais lancer `illustrations-boutique.js` sur la vraie boutique.

## Mettre à jour Horizon plus tard

Le premier commit est Horizon 4.5.0 intact. Pour une nouvelle version : cloner Horizon à part, comparer avec ce commit, reporter les changements fichier par fichier (nos fichiers `pm-*` ne sont pas concernés).
