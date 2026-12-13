# Configuration à faire soi-même

Tout ce que Claude ne fait pas, parce que cela touche la boutique Shopify, un compte ou l'entreprise.
Ce document grossit à chaque étape. Cocher au fur et à mesure.

---

## 1. Pour démarrer le développement (gratuit, environ 15 minutes)

- [x] Compte Shopify Partners créé (organisation « MTL-Pâtisserie »).
- [x] Boutique de développement créée via le Dev Dashboard (<https://dev.shopify.com/dashboard/>) : **patisserie-mtl-dev.myshopify.com**, type Dev (09/12/2026).
- [x] Premier `shopify theme dev` : connexion faite, aperçu fonctionnel sur http://127.0.0.1:9292 (09/12/2026). Garder le terminal ouvert pendant le travail ; si la boutique demande un mot de passe, ajouter `--store-password` (mot de passe dans Online Store > Preferences > Store access).
- [ ] Ne pas payer l'« App Store registration » (19 $ US) proposée dans les réglages de l'organisation : elle sert à publier des applications, pas à faire un thème.
- [x] Dépôt GitHub privé `patisserie-mtl` créé (09/12/2026).

À savoir sur la boutique de développement (doc Shopify, déc. 2026) :

- Elle est gratuite, toujours protégée par un mot de passe et sert uniquement aux tests : pas de vraies ventes, seulement des commandes test (passerelle « Bogus »).
- **Elle ne pourra pas devenir la vraie boutique** : Shopify ne permet pas de la convertir. Au lancement, on ouvre une vraie boutique au forfait Basic, on y envoie le thème depuis Git, puis on recrée produits, métachamps et réglages à partir de `docs/produits-exemple.csv` et de ce document. C'est pour ça que tout est consigné ici.
- Pour installer une application tierce (par exemple, les créneaux de livraison), Shopify demande de vérifier ton identité.

## 2. Langues de la boutique

- [ ] Paramètres > Langues : **français** comme langue par défaut, **anglais** en seconde langue publiée.
- [ ] Vérifier dans la liste des langues si « Français (Canada) » est proposé séparément ; Claude le confirmera à l'étape 8 avec la doc Shopify.

## 3. Avant d'ouvrir les ventes (hors du site, à vérifier avec les bons interlocuteurs)

Ces points ne bloquent pas la construction du site, mais ils viennent avant la première vente.

- [ ] **Immatriculation de l'entreprise** au Registraire des entreprises du Québec (NEQ), selon la forme choisie.
- [ ] **Permis alimentaire du MAPAQ** : vérifier quel permis s'applique quand on produit dans la cuisine du restaurant d'un ami et qu'on vend en ligne et aux commerces.
- [ ] **TPS et TVQ** : vérifier avec un comptable le moment où l'inscription devient obligatoire, et quels produits sont détaxés. En principe, les pâtisseries vendues par lots de 6 ou plus sont détaxées et l'unité est taxée, mais c'est à confirmer pour chaque produit de la gamme.
- [ ] **Assurance responsabilité** pour les produits alimentaires.
- [ ] **Nom de l'entreprise et domaine** : vérifier la disponibilité du nom au registre et du domaine `.ca` / `.com`.

## 4. Accueil et navigation (étape 3)

### Nom de la boutique

- [ ] Paramètres > Général > **Nom de la boutique** : il s'affiche au centre de l'en-tête tant qu'il n'y a pas de logo. Pour l'instant : `patisserie-mtl-dev`.
- [ ] Plus tard, un logo : Boutique en ligne > Thèmes > Personnaliser > Paramètres du thème > Logo.

### Menus (Contenu > Menus)

Le thème lit deux menus par leur identifiant. Les pages Pros, Où nous trouver, etc. seront créées à l'étape 7 : on pourra compléter les liens à ce moment-là.

- [ ] **Menu principal** (identifiant `main-menu`, existe déjà) : Nos pâtisseries (lien vers la collection `particuliers`), Où nous trouver, Pros, Notre histoire.
- [ ] **Pied de page** (identifiant `footer`, existe déjà) : FAQ, Cueillette et livraison, Notre histoire, Contact.

### Métaobjet « Point de vente partenaire » (Contenu > Métaobjets > Ajouter une définition)

La section « Où nous trouver » de l'accueil reste **masquée** tant qu'il n'y a aucune entrée.

- [ ] Nom : `Point de vente partenaire` ; **type (identifiant) : `point_de_vente`**, exactement.
- [ ] Champs (identifiants exacts) :

  | Nom | Identifiant | Type |
  | --- | --- | --- |
  | Nom | `nom` | Texte sur une ligne (obligatoire) |
  | Quartier | `quartier` | Texte sur une ligne |
  | Adresse | `adresse` | Texte sur plusieurs lignes |
  | Lien | `lien` | URL |
  | Produits servis | `produits` | Produit (liste) |

- [ ] Options : activer l'**accès vitrine** (« Storefronts ») et la **publication**, sinon le thème ne voit pas les entrées.

### Métachamp produit « Accroche »

Utilisé par la carte de la semaine (sinon, elle affiche le début de la description).

- [ ] Paramètres > Métachamps et métaobjets > Produits > Ajouter une définition : nom `Accroche`, identifiant **`custom.accroche`**, type texte sur une ligne, accès vitrine activé. Exemple : « Ganache chocolat noir, cœur confit de framboise. »

### Réglages dans l'éditeur de thème (après l'import des produits, étape 4)

- [x] Section **Carte de la semaine** et bouton **Commander pour samedi** : déjà reliés à la collection `particuliers` (à créer, voir 5.2).
- [ ] Section **Accueil : photo et accroche** : quand la photo existe, Média d'arrière-plan > Image. Le fond sauge est provisoire.

## 5. Produits, collections et fiche produit (étape 4)

✅ **Fait automatiquement par Claude le 12/12/2026** sur la boutique de test, avec `node scripts/configurer-boutique.js` : les 7 définitions de métachamps (5.1), les 2 collections publiées (5.2) et les 5 pâtisseries publiées (5.3). **Au lancement**, sur la vraie boutique : `shopify store auth --store <vraie-boutique>.myshopify.com --scopes read_products,write_products,read_publications,write_publications`, puis `node scripts/configurer-boutique.js <vraie-boutique>.myshopify.com`. Le script peut être relancé sans risque : il met à jour sans dupliquer.

### Réglages que l'API ne permet pas de changer (à faire à la main)

- [ ] **Format des prix** : Paramètres > Général > Devise de la boutique > **Modifier le format de la devise**. Les prix s'affichent aujourd'hui « $9.00 » ; au Québec on écrit « 9,00 $ ». Mettre `{{amount_with_comma_separator}} $` dans les deux champs « HTML » et `{{amount_with_comma_separator}} $ CAD` dans les deux champs « avec devise ».
- [ ] **Fuseau horaire** : Paramètres > Général > Valeurs par défaut de la boutique > Fuseau horaire : **(GMT-05:00) Heure de l'Est (Toronto/Montréal)**. Il est aujourd'hui réglé sur Johannesburg, ce qui fausserait les heures des commandes. (Le message « commandez avant mercredi minuit » du site utilise déjà l'heure de Montréal, quoi qu'il arrive.)

Le détail ci-dessous reste la référence de ce qui a été créé.

### 5.1 Définitions de métachamps produit

Paramètres > Métachamps et métaobjets > Produits > Ajouter une définition. Pour chacune : **accès vitrine activé**. L'identifiant doit être exact (espace de noms `custom`).

| Nom | Identifiant | Type | Utilisé par |
| --- | --- | --- | --- |
| Accroche | `custom.accroche` | Texte sur une ligne | Carte de la semaine (déjà décrit en 4) |
| Ingrédients | `custom.ingredients` | Texte sur plusieurs lignes | Fiche produit |
| Allergènes | `custom.allergenes` | Texte sur une ligne, **liste de valeurs** | Fiche produit (« Contient : … ») |
| Conservation | `custom.conservation` | Texte sur plusieurs lignes | Fiche produit |
| Décongélation et service | `custom.cuisson` | Texte sur plusieurs lignes | Fiche produit, **visible seulement des clients pros connectés** (l'identifiant reste `cuisson`) |
| Portions | `custom.portions` | Nombre entier | Fiche produit (« 1 portion ») |
| 100 % végétal | `custom.vegetal` | Vrai ou faux | Badge discret de la fiche produit |

Conseil pour **Allergènes** : dans la définition, ajouter une validation « choix prédéfinis » avec les allergènes prioritaires de Santé Canada qui peuvent vous concerner, écrits toujours de la même façon (ex. : `Blé (gluten)`, `Soya`, `Noix de cajou`, `Amandes`, `Arachides`, `Sésame`, `Moutarde`, `Sulfites`). La liste exacte est à valider avec vos recettes.

### 5.2 Collections automatisées (Produits > Collections > Créer une collection)

Type **automatisée**, condition « Balise du produit est égale à ». L'identifiant (handle, en bas de page dans « Référencement ») doit être exact : l'accueil s'en sert déjà.

| Collection | Identifiant | Balise |
| --- | --- | --- |
| Commander pour samedi | `particuliers` | `particuliers` |
| Pros | `pros` | `pros` |

Dès que `particuliers` existe, la carte de la semaine et le bouton « Commander pour samedi » de l'accueil fonctionnent.

### 5.3 Import des produits (5 pâtisseries individuelles)

- [x] Produits créés par le script (le fichier `docs/produits-exemple.csv` reste disponible pour un import manuel : Produits > Importer).
- [ ] **Remplacer tous les `[À REMPLACER]`** : ingrédients, conservation, décongélation et service. Ce sont des informations de sécurité alimentaire : Claude ne les invente pas.
- [ ] **Renseigner les allergènes** de chaque produit (laissés vides volontairement).
- [ ] Vérifier la mention de contamination croisée affichée sur chaque fiche produit : « Préparé dans une cuisine partagée où l'on manipule aussi du lait, des œufs, des noix, des arachides et du gluten. Des traces peuvent être présentes. » **À adapter à la réalité de la cuisine** (thème > fiche produit > bloc Informations produit, ou demander à Claude de changer le texte par défaut).
- [ ] Ajouter les photos (voir `docs/contenu-a-fournir.md`, à venir).

Ce qui a été créé :

- Les 5 pâtisseries de vos croquis : Pomme, gingembre, vanille ; Passion, coco, citron vert ; Pistache, fleur d'oranger ; Chocolat noir, framboise ; Tartelette fraise, thé noir. Les noms sont descriptifs : changez-les si vous en trouvez de plus jolis.
- Chacune porte les balises `particuliers` et `pros` : elle apparaît dans les deux collections. Les prix et les quantités minimales pour les pros viendront du catalogue B2B (étape 6).
- **Prix provisoire de 9,00 $ partout**, seulement pour voir la mise en page. **À remplacer** par vos vrais prix.
- Textes de description et de référencement : propositions à relire.

À savoir :

- **Taxes** : le fichier met « Facturer la taxe » à **oui**. En règle générale, les pâtisseries vendues à l'unité (moins de 6) sont taxables, alors qu'un lot de 6 et plus ou un gâteau entier est détaxé. Une commande de 6 pâtisseries ou plus, fréquente chez les pros, pourrait donc ne pas être taxable : Shopify ne fait pas cette distinction tout seul. **À régler avec un comptable avant le lancement.**
- **Produits pros visibles par tous pour l'instant** : leur visibilité réservée aux comptes entreprise sera réglée à l'étape 6. D'ici là, c'est sans conséquence sur une boutique de développement.

---

Sections à venir : B2B (entreprises, catalogues, règles de quantité, paiement à terme), taxes dans Shopify, cueillette et livraison locale, application de créneaux, Shopify Forms, métachamps et métaobjets, traductions, confidentialité (Loi 25), domaine.
