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

- [x] **Fait automatiquement** (12/12) : français par défaut, anglais publié (adresses en `/en/…`). Shopify ne propose qu'un seul « Français », pas de variante Canada.
- [x] Contenu traduit en anglais par `node scripts/traduire-en.js` : produits, collections, pages, menus, FAQ, accroches. Les textes encore marqués `[À REMPLACER]` ne sont pas traduits : relancer le script (après avoir ajouté les vraies traductions au dictionnaire) une fois les vrais textes écrits.
- [ ] **Textes légaux en anglais** : à traduire une fois validés par le juriste (inutile de traduire un brouillon).
- [ ] **Textes des sections du thème** (accroche de l'accueil, titres de sections) : ils se traduisent sur le thème publié, avec l'application gratuite Translate & Adapt de Shopify. À faire au lancement, sur le thème final.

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

Le thème lit deux menus par leur identifiant. **Fait automatiquement** (12/12, `scripts/configurer-boutique.js`) :

- [x] **Menu principal** (`main-menu`) : Nos pâtisseries, Où nous trouver, Notre histoire, Pros, FAQ.
- [x] **Pied de page** (`footer`, titre « Infos pratiques ») : Questions fréquentes, Contact, Où nous trouver, Pâtisseries véganes à Montréal, Recherche. Les textes légaux s'affichent tout seuls en bas de page.

### Métaobjet « Point de vente partenaire » (Contenu > Métaobjets > Ajouter une définition)

La section « Où nous trouver » de l'accueil reste **masquée** tant qu'il n'y a aucune entrée.

**Définition créée automatiquement** (12/12, `scripts/configurer-contenu.js`). Il ne reste qu'à ajouter les cafés : Contenu > Métaobjets > Point de vente partenaire > Ajouter une entrée.

- [x] Nom : `Point de vente partenaire` ; **type (identifiant) : `point_de_vente`**.
- [x] Champs :

  | Nom | Identifiant | Type |
  | --- | --- | --- |
  | Nom | `nom` | Texte sur une ligne (obligatoire) |
  | Quartier | `quartier` | Texte sur une ligne |
  | Adresse | `adresse` | Texte sur plusieurs lignes |
  | Lien | `lien` | URL |
  | Produits servis | `produits` | Produit (liste) |

- [x] Accès vitrine activé (sinon le thème ne voit pas les entrées) et traduction activée.

### Métachamp produit « Accroche »

Utilisé par la carte de la semaine (sinon, elle affiche le début de la description).

- [ ] Paramètres > Métachamps et métaobjets > Produits > Ajouter une définition : nom `Accroche`, identifiant **`custom.accroche`**, type texte sur une ligne, accès vitrine activé. Exemple : « Ganache chocolat noir, cœur confit de framboise. »

### Réglages dans l'éditeur de thème (après l'import des produits, étape 4)

- [x] Section **Carte de la semaine** et bouton **Commander pour samedi** : déjà reliés à la collection `particuliers` (à créer, voir 5.2).
- [ ] Section **Accueil : photo et accroche** : quand la photo existe, Média d'arrière-plan > Image. Le fond sauge est provisoire.

## 5. Produits, collections et fiche produit (étape 4)

✅ **Fait automatiquement par Claude le 12/12/2026** sur la boutique de test, avec `node scripts/configurer-boutique.js` : les 7 définitions de métachamps (5.1), les 2 collections publiées (5.2) et les 5 pâtisseries publiées (5.3). **Au lancement**, sur la vraie boutique : `shopify store auth --store <vraie-boutique>.myshopify.com --scopes read_products,write_products,read_publications,write_publications`, puis `node scripts/configurer-boutique.js <vraie-boutique>.myshopify.com`. Le script peut être relancé sans risque : il met à jour sans dupliquer.

### Illustrations provisoires (boutique de test seulement)

Les 5 fiches produits de la boutique de test portent une **illustration dessinée** (vue en coupe d'après les croquis), pour voir le rendu en attendant les photos : `docs/illustrations-provisoires/`, envoyées par `node scripts/illustrations-boutique.js`. Le script refuse de tourner ailleurs que sur la boutique de test. Pour les retirer : `node scripts/illustrations-boutique.js --retirer`. **Ne jamais les mettre sur la vraie boutique** : ce ne sont pas des photos des produits.

Les pages ont aussi des **scènes dessinées** (`scene-*.png`, générées par `node scripts/illustrations-scenes.js`, envoyées dans Contenu > Fichiers par le même script) : fond de la bannière d'accueil, carte de la semaine, four (histoire), boîte de 6 (pros), plan (où nous trouver). Les modèles du thème les appellent par leur nom de fichier : pour mettre une vraie photo, la choisir dans Personnaliser à la place de l'illustration.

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

## 6. Précommande, cueillette et livraison (étape 5)

### Ce que fait déjà le thème (rien à faire)

- **Date limite et fournée** : le message « Prochaine fournée : samedi … Commandes jusqu'au mercredi …, 23 h 59 » s'affiche sur l'accueil, sur chaque fiche produit et dans le panier (tiroir et page). Les dates sont calculées à l'heure de Montréal. Les jours se changent dans Boutique en ligne > Thèmes > Personnaliser > Paramètres du thème > **Précommande**.
- **Date de fournée sur chaque commande** : quand le client passe par le panier, la commande porte un attribut **« Fournée : samedi 19 décembre 2026 »**, visible dans l'admin (fiche de la commande, encadré « Attributs supplémentaires »). Testé le 12/12/2026.
- **Pas de bouton « Acheter maintenant »** ni de paiement express (Apple Pay, Google Pay, Shop Pay) avant le panier : sinon le client sauterait le panier, donc le message et la date de fournée. Réglage : Paramètres du thème > Panier > boutons de paiement accéléré (décoché).
- **Emplacements pour une application** : la fiche produit et la page panier acceptent déjà des blocs d'application (Personnaliser > Ajouter un bloc > Applications).

### Cueillette et livraison dans Shopify (à faire quand l'adresse et la zone sont connues)

Shopify gère nativement le choix « cueillette ou livraison » au paiement, gratuitement :

- [ ] Paramètres > **Emplacements** : créer le lieu de cueillette avec son adresse `[À REMPLACER : lieu]`.
- [ ] Paramètres > Expédition et livraison > **Cueillette en magasin** : l'activer pour ce lieu. Dans les instructions de cueillette, écrire les heures : « Le samedi de `[À REMPLACER : heures]` ».
- [ ] Paramètres > Expédition et livraison > **Livraison locale** : l'activer, définir la zone (codes postaux `[À REMPLACER : quartiers ou codes postaux]`), le prix et le minimum de commande.

### Application de créneaux : seulement si nécessaire

Avec une seule fournée par semaine, la date est déjà connue (attribut « Fournée »). Une application ne sert que pour **choisir une heure de cueillette ou de livraison** et **limiter le nombre de commandes par créneau**. Options comparées le 12/12/2026 (tarifs de l'App Store, à revérifier) :

| Application | Gratuit | Payant | Français | Note |
| --- | --- | --- | --- | --- |
| [Pickeasy](https://apps.shopify.com/order-delivery-date-time) | 10 commandes/mois, 1 lieu, créneaux avec limite, heure limite | 9,99 $ US/mois (Starter) | Oui | 5,0 (1 388 avis) |
| [Bird Pickup & Delivery Date](https://apps.shopify.com/store-pickup-and-delivery-date) | 10 commandes/mois, 1 lieu, créneaux, heure limite | 19,99 $ US/mois | Non annoncé | 4,9 (535 avis) |
| [Pickup & Delivery Buddy](https://apps.shopify.com/pickup-and-delivery-buddy) | 100 commandes/mois, date et heure | 9 $ US/mois (heure limite incluse) | Non annoncé | 5,0 (8 avis) |

Recommandation : **commencer sans application** (cueillette et livraison natives + attribut « Fournée »). Si les créneaux deviennent nécessaires, **Pickeasy** (seule à annoncer le français, plan gratuit pour tester). Aucune application n'est installée sans l'accord de Boris.

## 7. Espace Pros et B2B (étape 6)

Le forfait **Basic inclut le B2B natif** depuis avril 2026 (comptes entreprises, prix de gros, quantités, prix dégressifs, paiement à terme). Limite à connaître : sur Basic, un catalogue ne peut pas être rattaché directement à une entreprise (réservé à Plus). On passe donc par un **marché « Pros »** qui s'applique à **toutes** les entreprises clientes : chaque café accepté reçoit automatiquement les prix pros.

### Déjà fait par Claude sur la boutique de test (`node scripts/configurer-b2b.js`)

- Marché **Pros** (toutes les entreprises) + catalogue **Pros** + liste de prix **Prix pros** : **−30 % provisoire** sur le prix public.
- Pour chaque pâtisserie : vente **par 6** (minimum 6, puis de 6 en 6) et **prix dégressif dès 24** (0,50 $ de moins par pièce). **Valeurs provisoires** : à remplacer dans le haut du script (`B2B = { … }`), puis relancer le script.
- Entreprise d'exemple **« Café exemple (test) »**, paiement **à 30 jours**, contact `cafe-exemple@example.com`. **À supprimer avant le lancement.**
- Pages **Pour les cafés et les restaurants** (`/pages/pros`) et **Demander un compte pro** (`/pages/demande-compte-pro`, formulaire de contact du thème). Le menu « Pros » pointe vers la page.
- Métachamp produit **Fiche technique** (`custom.fiche_technique`, fichier) : le lien de téléchargement n'apparaît qu'aux pros connectés.

### Ce que voit chacun

- **Visiteur** : la page Pros présente l'offre, la gamme **sans prix**, et les boutons « Demander un compte pro » et « Déjà client ? Se connecter ».
- **Café connecté** : la même page devient un **bon de commande** : toute la gamme avec ses prix pros, la règle de quantité, les prix dégressifs et un seul bouton « Ajouter au panier ». Le paiement se fait ensuite avec les termes de l'entreprise (30 jours).

### À faire par Boris

- [ ] **Tester l'espace pro** : Clients > Entreprises > Café exemple (test) > contact : remplacer l'adresse `cafe-exemple@example.com` par la vôtre (ex. `vous+cafe@gmail.com`), puis se connecter sur la boutique avec cette adresse (code reçu par courriel) et ouvrir `/pages/pros`. *Claude n'a pas pu tester cette vue lui-même : la connexion demande un code envoyé par courriel.*
- [ ] **Accepter un nouveau café** : quand une demande arrive (courriel du formulaire), Clients > Entreprises > Créer une entreprise, avec le lieu de livraison, les termes de paiement et le contact. Il reçoit les prix pros automatiquement.
- [ ] **Facultatif : Shopify Forms** (application gratuite de Shopify). Son formulaire « demande de compte grossiste » crée directement la fiche client à valider. À installer depuis l'App Store, puis à ajouter sur la page « Demander un compte pro » (Personnaliser > Ajouter une section > Applications). En attendant, le formulaire de contact suffit.
- [ ] **Fiches techniques** : pour chaque produit, champ « Fiche technique » > téléverser le PDF.
- [ ] **Vrais chiffres** : remise de gros, taille des boîtes, palier dégressif, termes de paiement, minimum de commande, jour de livraison (marqueurs `[À REMPLACER]` dans la page Pros).

## 8. Pages de contenu et textes légaux (étape 7)

### Fait automatiquement (12/12)

`node scripts/configurer-boutique.js` (pages, menus) et `node scripts/configurer-contenu.js` (métaobjets, FAQ, textes légaux). Les deux se relancent sans rien écraser.

| Page | Adresse | Modèle | Contenu |
| --- | --- | --- | --- |
| Où nous trouver | `/pages/ou-nous-trouver` | `page.ou-nous-trouver` | Liste des métaobjets « Point de vente partenaire » avec adresse ; message « arrive bientôt » tant qu'il n'y en a aucun |
| Notre histoire | `/pages/notre-histoire` | `page.histoire` | Texte à compléter (`[À REMPLACER]`) + la carte |
| Questions fréquentes | `/pages/faq` | `page.faq` | Métaobjets « Question de FAQ », regroupés par catégorie, repliables, avec données structurées pour Google |
| Pâtisseries véganes à Montréal | `/pages/patisseries-veganes-montreal` | `page.vegetal` | Seule page qui dit « végane » : elle vise cette recherche Google. Liée depuis le pied de page uniquement |
| Contact | `/pages/contact` | `page.contact` | Existait déjà |

Chaque nouvelle page a un titre et une description pour Google (Boutique en ligne > Pages > la page > Aperçu du référencement).

**FAQ** : 9 questions de départ (commandes, cueillette, allergies, conservation, pros). Les modifier : Contenu > Métaobjets > Question de FAQ. La catégorie se choisit dans une liste ; l'ordre des catégories se règle dans la section FAQ (Personnaliser > page FAQ). Dans une catégorie, l'ordre suit l'identifiant de la question (ordre alphabétique).

**Textes légaux** (brouillons dans `docs/legal/`, envoyés dans Paramètres > Politiques) : conditions (TERMS_OF_SERVICE), remboursement adapté aux denrées périssables, livraison, coordonnées. Tous commencent par « BROUILLON À FAIRE VALIDER ».

### À faire par Boris

- [ ] **Politique de confidentialité** : Shopify la gère automatiquement (texte générique, sans responsable Loi 25). Pour mettre notre brouillon Loi 25 : Paramètres > Politiques > Politique de confidentialité > désactiver la gestion automatique, puis dire à Claude de relancer `node scripts/configurer-contenu.js --forcer` (ou coller `docs/legal/confidentialite.html`). Les deux options se valent juridiquement si le texte final nomme le **responsable de la protection des renseignements personnels** (obligatoire au Québec).
- [ ] **Faire valider les 5 textes légaux** par un juriste, puis compléter les `[À REMPLACER]` (nom légal, NEQ, adresse, courriel, heures, zone, frais).
- [ ] **Évaluation des facteurs relatifs à la vie privée** (Loi 25) pour les données conservées hors Québec (Shopify) : un court document interne, à garder.
- [ ] **Notre histoire** : vos prénoms, depuis quand, pourquoi, et une photo de vous deux en cuisine (ajouter une section image avec texte dans Personnaliser).
- [ ] **Partenaires** : ajouter chaque café qui sert vos pâtisseries (Contenu > Métaobjets > Point de vente partenaire). Ils apparaissent sur l'accueil et sur Où nous trouver.

## 9. Traductions, référencement, accessibilité, vitesse (étape 8)

### Fait (12/12)

- **Anglais** : voir section 2.
- **Google** : chaque page a un titre et une description ; l'accueil a une description de repli (traduite) tant que celle de la boutique est vide ; données structurées « Bakery » (pâtisserie, zone desservie : Montréal) sur toutes les pages, « Product » sur les fiches, « FAQPage » sur la FAQ. Un seul titre principal (h1) par page.
- **Accessibilité** (Lighthouse mobile) : 100 sur l'accueil, une fiche produit et la page Pros, 100 sur la FAQ après correction de l'ordre des titres. Corrigé : contraste du bas de page, bouton d'ajout au panier sans nom, chargement des recommandations mal étiqueté.
- **Stabilité** : la page ne « saute » plus au chargement (CLS 0) : la date de fournée est calculée dès l'affichage.
- **Liens sociaux** : les liens d'exemple (facebook.com, instagram.com…) sont vidés ; à remplir avec les vrais comptes (Personnaliser > pied de page > Liens sociaux).
- **Loi 25** : lien « Préférences de témoins » dans le pied de page, visible dès que la bannière de Shopify est active. Le thème ne charge aucun script de suivi.

### À faire par Boris

- [ ] **Nom de la boutique : « Lissy Pâtisserie »** (Paramètres > Détails de la boutique > Nom). Shopify ne permet pas de le changer par l'API. Il apparaît dans l'onglet du navigateur, le bas de page, les courriels et pour Google. Le logo, lui, est déjà en place (`docs/logo/`, envoyé par `node scripts/logo-boutique.js`).
- [ ] **Bannière de consentement** : Paramètres > Confidentialité des clients > Bannière de témoins : l'activer pour le Canada (Québec), avec « Refuser » aussi visible que « Accepter ».
- [ ] **Description de la boutique** (Boutique en ligne > Préférences > titre et description de la page d'accueil) : sinon le texte de repli du thème est utilisé.
- [ ] **Format des prix** (Paramètres > Paramètres généraux > Devise > Formater) : `{{amount_with_comma_separator}} # Configuration à faire soi-même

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

- [x] **Fait automatiquement** (12/12) : français par défaut, anglais publié (adresses en `/en/…`). Shopify ne propose qu'un seul « Français », pas de variante Canada.
- [x] Contenu traduit en anglais par `node scripts/traduire-en.js` : produits, collections, pages, menus, FAQ, accroches. Les textes encore marqués `[À REMPLACER]` ne sont pas traduits : relancer le script (après avoir ajouté les vraies traductions au dictionnaire) une fois les vrais textes écrits.
- [ ] **Textes légaux en anglais** : à traduire une fois validés par le juriste (inutile de traduire un brouillon).
- [ ] **Textes des sections du thème** (accroche de l'accueil, titres de sections) : ils se traduisent sur le thème publié, avec l'application gratuite Translate & Adapt de Shopify. À faire au lancement, sur le thème final.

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

Le thème lit deux menus par leur identifiant. **Fait automatiquement** (12/12, `scripts/configurer-boutique.js`) :

- [x] **Menu principal** (`main-menu`) : Nos pâtisseries, Où nous trouver, Notre histoire, Pros, FAQ.
- [x] **Pied de page** (`footer`, titre « Infos pratiques ») : Questions fréquentes, Contact, Où nous trouver, Pâtisseries véganes à Montréal, Recherche. Les textes légaux s'affichent tout seuls en bas de page.

### Métaobjet « Point de vente partenaire » (Contenu > Métaobjets > Ajouter une définition)

La section « Où nous trouver » de l'accueil reste **masquée** tant qu'il n'y a aucune entrée.

**Définition créée automatiquement** (12/12, `scripts/configurer-contenu.js`). Il ne reste qu'à ajouter les cafés : Contenu > Métaobjets > Point de vente partenaire > Ajouter une entrée.

- [x] Nom : `Point de vente partenaire` ; **type (identifiant) : `point_de_vente`**.
- [x] Champs :

  | Nom | Identifiant | Type |
  | --- | --- | --- |
  | Nom | `nom` | Texte sur une ligne (obligatoire) |
  | Quartier | `quartier` | Texte sur une ligne |
  | Adresse | `adresse` | Texte sur plusieurs lignes |
  | Lien | `lien` | URL |
  | Produits servis | `produits` | Produit (liste) |

- [x] Accès vitrine activé (sinon le thème ne voit pas les entrées) et traduction activée.

### Métachamp produit « Accroche »

Utilisé par la carte de la semaine (sinon, elle affiche le début de la description).

- [ ] Paramètres > Métachamps et métaobjets > Produits > Ajouter une définition : nom `Accroche`, identifiant **`custom.accroche`**, type texte sur une ligne, accès vitrine activé. Exemple : « Ganache chocolat noir, cœur confit de framboise. »

### Réglages dans l'éditeur de thème (après l'import des produits, étape 4)

- [x] Section **Carte de la semaine** et bouton **Commander pour samedi** : déjà reliés à la collection `particuliers` (à créer, voir 5.2).
- [ ] Section **Accueil : photo et accroche** : quand la photo existe, Média d'arrière-plan > Image. Le fond sauge est provisoire.

## 5. Produits, collections et fiche produit (étape 4)

✅ **Fait automatiquement par Claude le 12/12/2026** sur la boutique de test, avec `node scripts/configurer-boutique.js` : les 7 définitions de métachamps (5.1), les 2 collections publiées (5.2) et les 5 pâtisseries publiées (5.3). **Au lancement**, sur la vraie boutique : `shopify store auth --store <vraie-boutique>.myshopify.com --scopes read_products,write_products,read_publications,write_publications`, puis `node scripts/configurer-boutique.js <vraie-boutique>.myshopify.com`. Le script peut être relancé sans risque : il met à jour sans dupliquer.

### Illustrations provisoires (boutique de test seulement)

Les 5 fiches produits de la boutique de test portent une **illustration dessinée** (vue en coupe d'après les croquis), pour voir le rendu en attendant les photos : `docs/illustrations-provisoires/`, envoyées par `node scripts/illustrations-boutique.js`. Le script refuse de tourner ailleurs que sur la boutique de test. Pour les retirer : `node scripts/illustrations-boutique.js --retirer`. **Ne jamais les mettre sur la vraie boutique** : ce ne sont pas des photos des produits.

Les pages ont aussi des **scènes dessinées** (`scene-*.png`, générées par `node scripts/illustrations-scenes.js`, envoyées dans Contenu > Fichiers par le même script) : fond de la bannière d'accueil, carte de la semaine, four (histoire), boîte de 6 (pros), plan (où nous trouver). Les modèles du thème les appellent par leur nom de fichier : pour mettre une vraie photo, la choisir dans Personnaliser à la place de l'illustration.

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

## 6. Précommande, cueillette et livraison (étape 5)

### Ce que fait déjà le thème (rien à faire)

- **Date limite et fournée** : le message « Prochaine fournée : samedi … Commandes jusqu'au mercredi …, 23 h 59 » s'affiche sur l'accueil, sur chaque fiche produit et dans le panier (tiroir et page). Les dates sont calculées à l'heure de Montréal. Les jours se changent dans Boutique en ligne > Thèmes > Personnaliser > Paramètres du thème > **Précommande**.
- **Date de fournée sur chaque commande** : quand le client passe par le panier, la commande porte un attribut **« Fournée : samedi 19 décembre 2026 »**, visible dans l'admin (fiche de la commande, encadré « Attributs supplémentaires »). Testé le 12/12/2026.
- **Pas de bouton « Acheter maintenant »** ni de paiement express (Apple Pay, Google Pay, Shop Pay) avant le panier : sinon le client sauterait le panier, donc le message et la date de fournée. Réglage : Paramètres du thème > Panier > boutons de paiement accéléré (décoché).
- **Emplacements pour une application** : la fiche produit et la page panier acceptent déjà des blocs d'application (Personnaliser > Ajouter un bloc > Applications).

### Cueillette et livraison dans Shopify (à faire quand l'adresse et la zone sont connues)

Shopify gère nativement le choix « cueillette ou livraison » au paiement, gratuitement :

- [ ] Paramètres > **Emplacements** : créer le lieu de cueillette avec son adresse `[À REMPLACER : lieu]`.
- [ ] Paramètres > Expédition et livraison > **Cueillette en magasin** : l'activer pour ce lieu. Dans les instructions de cueillette, écrire les heures : « Le samedi de `[À REMPLACER : heures]` ».
- [ ] Paramètres > Expédition et livraison > **Livraison locale** : l'activer, définir la zone (codes postaux `[À REMPLACER : quartiers ou codes postaux]`), le prix et le minimum de commande.

### Application de créneaux : seulement si nécessaire

Avec une seule fournée par semaine, la date est déjà connue (attribut « Fournée »). Une application ne sert que pour **choisir une heure de cueillette ou de livraison** et **limiter le nombre de commandes par créneau**. Options comparées le 12/12/2026 (tarifs de l'App Store, à revérifier) :

| Application | Gratuit | Payant | Français | Note |
| --- | --- | --- | --- | --- |
| [Pickeasy](https://apps.shopify.com/order-delivery-date-time) | 10 commandes/mois, 1 lieu, créneaux avec limite, heure limite | 9,99 $ US/mois (Starter) | Oui | 5,0 (1 388 avis) |
| [Bird Pickup & Delivery Date](https://apps.shopify.com/store-pickup-and-delivery-date) | 10 commandes/mois, 1 lieu, créneaux, heure limite | 19,99 $ US/mois | Non annoncé | 4,9 (535 avis) |
| [Pickup & Delivery Buddy](https://apps.shopify.com/pickup-and-delivery-buddy) | 100 commandes/mois, date et heure | 9 $ US/mois (heure limite incluse) | Non annoncé | 5,0 (8 avis) |

Recommandation : **commencer sans application** (cueillette et livraison natives + attribut « Fournée »). Si les créneaux deviennent nécessaires, **Pickeasy** (seule à annoncer le français, plan gratuit pour tester). Aucune application n'est installée sans l'accord de Boris.

## 7. Espace Pros et B2B (étape 6)

Le forfait **Basic inclut le B2B natif** depuis avril 2026 (comptes entreprises, prix de gros, quantités, prix dégressifs, paiement à terme). Limite à connaître : sur Basic, un catalogue ne peut pas être rattaché directement à une entreprise (réservé à Plus). On passe donc par un **marché « Pros »** qui s'applique à **toutes** les entreprises clientes : chaque café accepté reçoit automatiquement les prix pros.

### Déjà fait par Claude sur la boutique de test (`node scripts/configurer-b2b.js`)

- Marché **Pros** (toutes les entreprises) + catalogue **Pros** + liste de prix **Prix pros** : **−30 % provisoire** sur le prix public.
- Pour chaque pâtisserie : vente **par 6** (minimum 6, puis de 6 en 6) et **prix dégressif dès 24** (0,50 $ de moins par pièce). **Valeurs provisoires** : à remplacer dans le haut du script (`B2B = { … }`), puis relancer le script.
- Entreprise d'exemple **« Café exemple (test) »**, paiement **à 30 jours**, contact `cafe-exemple@example.com`. **À supprimer avant le lancement.**
- Pages **Pour les cafés et les restaurants** (`/pages/pros`) et **Demander un compte pro** (`/pages/demande-compte-pro`, formulaire de contact du thème). Le menu « Pros » pointe vers la page.
- Métachamp produit **Fiche technique** (`custom.fiche_technique`, fichier) : le lien de téléchargement n'apparaît qu'aux pros connectés.

### Ce que voit chacun

- **Visiteur** : la page Pros présente l'offre, la gamme **sans prix**, et les boutons « Demander un compte pro » et « Déjà client ? Se connecter ».
- **Café connecté** : la même page devient un **bon de commande** : toute la gamme avec ses prix pros, la règle de quantité, les prix dégressifs et un seul bouton « Ajouter au panier ». Le paiement se fait ensuite avec les termes de l'entreprise (30 jours).

### À faire par Boris

- [ ] **Tester l'espace pro** : Clients > Entreprises > Café exemple (test) > contact : remplacer l'adresse `cafe-exemple@example.com` par la vôtre (ex. `vous+cafe@gmail.com`), puis se connecter sur la boutique avec cette adresse (code reçu par courriel) et ouvrir `/pages/pros`. *Claude n'a pas pu tester cette vue lui-même : la connexion demande un code envoyé par courriel.*
- [ ] **Accepter un nouveau café** : quand une demande arrive (courriel du formulaire), Clients > Entreprises > Créer une entreprise, avec le lieu de livraison, les termes de paiement et le contact. Il reçoit les prix pros automatiquement.
- [ ] **Facultatif : Shopify Forms** (application gratuite de Shopify). Son formulaire « demande de compte grossiste » crée directement la fiche client à valider. À installer depuis l'App Store, puis à ajouter sur la page « Demander un compte pro » (Personnaliser > Ajouter une section > Applications). En attendant, le formulaire de contact suffit.
- [ ] **Fiches techniques** : pour chaque produit, champ « Fiche technique » > téléverser le PDF.
- [ ] **Vrais chiffres** : remise de gros, taille des boîtes, palier dégressif, termes de paiement, minimum de commande, jour de livraison (marqueurs `[À REMPLACER]` dans la page Pros).

## 8. Pages de contenu et textes légaux (étape 7)

### Fait automatiquement (12/12)

`node scripts/configurer-boutique.js` (pages, menus) et `node scripts/configurer-contenu.js` (métaobjets, FAQ, textes légaux). Les deux se relancent sans rien écraser.

| Page | Adresse | Modèle | Contenu |
| --- | --- | --- | --- |
| Où nous trouver | `/pages/ou-nous-trouver` | `page.ou-nous-trouver` | Liste des métaobjets « Point de vente partenaire » avec adresse ; message « arrive bientôt » tant qu'il n'y en a aucun |
| Notre histoire | `/pages/notre-histoire` | `page.histoire` | Texte à compléter (`[À REMPLACER]`) + la carte |
| Questions fréquentes | `/pages/faq` | `page.faq` | Métaobjets « Question de FAQ », regroupés par catégorie, repliables, avec données structurées pour Google |
| Pâtisseries véganes à Montréal | `/pages/patisseries-veganes-montreal` | `page.vegetal` | Seule page qui dit « végane » : elle vise cette recherche Google. Liée depuis le pied de page uniquement |
| Contact | `/pages/contact` | `page.contact` | Existait déjà |

Chaque nouvelle page a un titre et une description pour Google (Boutique en ligne > Pages > la page > Aperçu du référencement).

**FAQ** : 9 questions de départ (commandes, cueillette, allergies, conservation, pros). Les modifier : Contenu > Métaobjets > Question de FAQ. La catégorie se choisit dans une liste ; l'ordre des catégories se règle dans la section FAQ (Personnaliser > page FAQ). Dans une catégorie, l'ordre suit l'identifiant de la question (ordre alphabétique).

**Textes légaux** (brouillons dans `docs/legal/`, envoyés dans Paramètres > Politiques) : conditions (TERMS_OF_SERVICE), remboursement adapté aux denrées périssables, livraison, coordonnées. Tous commencent par « BROUILLON À FAIRE VALIDER ».

### À faire par Boris

- [ ] **Politique de confidentialité** : Shopify la gère automatiquement (texte générique, sans responsable Loi 25). Pour mettre notre brouillon Loi 25 : Paramètres > Politiques > Politique de confidentialité > désactiver la gestion automatique, puis dire à Claude de relancer `node scripts/configurer-contenu.js --forcer` (ou coller `docs/legal/confidentialite.html`). Les deux options se valent juridiquement si le texte final nomme le **responsable de la protection des renseignements personnels** (obligatoire au Québec).
- [ ] **Faire valider les 5 textes légaux** par un juriste, puis compléter les `[À REMPLACER]` (nom légal, NEQ, adresse, courriel, heures, zone, frais).
- [ ] **Évaluation des facteurs relatifs à la vie privée** (Loi 25) pour les données conservées hors Québec (Shopify) : un court document interne, à garder.
- [ ] **Notre histoire** : vos prénoms, depuis quand, pourquoi, et une photo de vous deux en cuisine (ajouter une section image avec texte dans Personnaliser).
- [ ] **Partenaires** : ajouter chaque café qui sert vos pâtisseries (Contenu > Métaobjets > Point de vente partenaire). Ils apparaissent sur l'accueil et sur Où nous trouver.

 pour afficher « 9,00 $ » au lieu de « $9.00 ».
- [ ] **Fuseau horaire** : (GMT-05:00) Eastern Time (Toronto), pour que les dates de fournée soient justes dès l'affichage.
- [ ] **Référencement local** (Personnaliser > Paramètres du thème > Référencement local) : téléphone, et adresse seulement si des clients viennent sur place.
- [ ] **Vitesse** : à mesurer au lancement sur la boutique ouverte (https://pagespeed.web.dev, mobile, objectif 90). L'aperçu local donne 61 à 71, mais il sert des fichiers non compressés sans le réseau de Shopify : ce chiffre ne compte pas. Les vraies photos devront être en JPG ou WebP, 2400 px de large au plus.

---

Sections à venir : B2B (entreprises, catalogues, règles de quantité, paiement à terme), taxes dans Shopify, cueillette et livraison locale, application de créneaux, Shopify Forms, métachamps et métaobjets, traductions, confidentialité (Loi 25), domaine.
