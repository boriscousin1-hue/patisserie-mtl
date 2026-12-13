# patisserie-mtl

Thème Shopify de **Lissy Pâtisserie**, pâtisserie 100 % végétale à Montréal.
Basé sur [Horizon](https://github.com/Shopify/horizon) 4.5.0, le thème officiel gratuit de Shopify.

> Dépôt privé : la licence d'Horizon (`LICENSE.md`) autorise ce thème pour notre propre boutique, mais interdit de le redistribuer.

## Installation

Prérequis : Node.js 20 ou plus récent, Git, et un accès à la boutique Shopify.

```powershell
npm install -g @shopify/cli
git clone https://github.com/boriscousin1-hue/patisserie-mtl.git
cd patisserie-mtl
```

## Commandes

| Commande | Rôle |
| --- | --- |
| `shopify theme dev --store patisserie-mtl-dev.myshopify.com` | Aperçu local, rechargé à chaque modification. La première fois, la CLI ouvre le navigateur pour se connecter. |
| `shopify theme check --fail-level error` | Vérifie le thème. Doit passer sans erreur avant chaque commit. |
| `shopify theme push --unpublished` | Envoie le thème comme **nouveau thème non publié**, pour partager un aperçu. |
| `shopify theme list` | Liste les thèmes de la boutique. |

## Mise en ligne

1. `shopify theme push --unpublished` pour créer une copie non publiée.
2. Dans l'admin Shopify (Boutique en ligne > Thèmes), vérifier cette copie avec l'aperçu et l'éditeur.
3. Publier depuis l'admin, à la main. On ne publie jamais depuis la ligne de commande.

## Scripts de configuration de la boutique

Ils remplissent la boutique par l'API (après `shopify store auth`, voir `docs/configuration-admin.md`). Ils acceptent l'adresse de la boutique en premier argument et peuvent être relancés sans créer de doublons.

| Script | Rôle |
| --- | --- |
| `node scripts/configurer-boutique.js` | Métachamps, produits, collections, pages, menus |
| `node scripts/configurer-contenu.js` | Points de vente, FAQ, politiques (`--forcer` pour réécrire les politiques) |
| `node scripts/configurer-b2b.js` | Marché et catalogue pros, règles de quantité (`--sans-exemple` : sans l'entreprise de test) |
| `node scripts/traduire-en.js` | Traductions anglaises du contenu |
| `node scripts/logo-boutique.js` | Envoie le logo et le favicon |
| `node scripts/illustrations-boutique.js` | Illustrations provisoires, **boutique de test seulement** (`--retirer` pour les enlever) |
| `node scripts/locales-pm.js` | Recopie nos textes (`scripts/locales-pm.json`) dans `locales/` |

## Documentation

- `docs/brief.md` : le cahier des charges.
- `docs/configuration-admin.md` : tout ce qui se règle dans l'admin Shopify ; **section 10 : passer à la vraie boutique**.
- `docs/contenu-a-fournir.md` : photos et textes à fournir.
- `docs/tests.md` : parcours à tester à la main avant le lancement.
- `docs/legal/` : brouillons des politiques, à faire valider.
- `docs/logo/` : logo (source `logo.html` et PNG).
- `CLAUDE.md` : règles de travail pour Claude Code.
