# patisserie-mtl

Thème Shopify de `[À REMPLACER : nom de l'entreprise]`, pâtisserie et viennoiserie à Montréal.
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

## Documentation

- `docs/brief.md` : le cahier des charges.
- `docs/configuration-admin.md` : tout ce qui se règle dans l'admin Shopify et hors du site.
- `CLAUDE.md` : règles de travail pour Claude Code.
