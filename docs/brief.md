# Brief pour Claude Code : site vitrine et boutique de la pâtisserie

Ce fichier est ta référence pour tout le projet. Lis-le en entier avant de commencer, et relis-le quand tu as un doute.

## 1. Ta mission

Tu es un développeur Shopify senior doublé d'un designer web. Construis le thème Shopify d'une petite entreprise montréalaise de pâtisseries et viennoiseries 100 % végétales.

Le site doit faire trois choses :

1. **Donner envie** : une vitrine chaleureuse, centrée sur les photos et le goût.
2. **Vendre aux particuliers** : précommande en ligne de gâteaux et de la boîte du week-end, avec cueillette ou livraison le samedi.
3. **Vendre aux pros** : les cafés et restaurants commandent eux-mêmes dans un espace réservé, aux prix de gros.

## 2. Règles de travail, à respecter à chaque étape

1. Commence en mode plan : lis ce brief, explore le dossier, puis propose un plan découpé en étapes. N'écris aucun code avant mon accord.
2. Pose-moi en une seule fois les questions qui bloquent vraiment (nom de l'entreprise, domaine, couleurs si j'en ai). Pour tout le reste, avance avec des marqueurs `[À REMPLACER : …]`.
3. Crée un `CLAUDE.md` court : pile technique, commandes utiles, conventions et règles de cette section. Range ce brief dans `docs/brief.md`.
4. Une étape = un commit Git au message clair. À la fin de chaque étape, dis-moi quoi regarder dans l'aperçu `shopify theme dev`.
5. Mon environnement : Windows sur processeur ARM, PowerShell, VS Code. Une commande par ligne, sans `&&`.
6. Ne publie jamais sur le thème en ligne. Pour partager un aperçu, utilise `shopify theme push --unpublished`.
7. ~~Ne modifie ni les réglages ni les données de la boutique.~~ Règle levée le 12/12/2026 : Claude configure la boutique lui-même et consigne tout dans `docs/configuration-admin.md`.
8. Avant chaque commit, `shopify theme check` doit passer sans erreur.
9. Vérifie la documentation Shopify à jour avec le Shopify AI Toolkit (ou le serveur Shopify Dev MCP) au lieu de deviner un objet Liquid, un filtre ou un réglage.
10. N'installe aucune application payante et n'ajoute aucune dépendance lourde sans me demander.

## 3. L'entreprise

- Pâtisseries et viennoiseries 100 % végétales, faites à Montréal par un couple, dans la cuisine du restaurant d'un ami.
- **Positionnement : le goût d'abord.** On vend des pâtisseries gourmandes qui se trouvent être végétales.
  - « Végane » n'apparaît jamais dans les titres, l'accroche ni le nom de l'entreprise.
  - « 100 % végétal » reste discret : un badge sur la fiche produit, la FAQ, et la page Pros, où c'est un argument pratique (un seul dessert pour toute la table, allergies au lait et aux œufs comprises).
  - Une seule page d'atterrissage peut cibler la recherche « pâtisseries véganes Montréal », pour le référencement.
- Ton des textes : chaleureux, gourmand, simple, québécois. Vouvoiement. Phrases courtes.
- Langue : français d'abord, comme l'exige la loi au Québec ; anglais en deuxième langue.

### Gamme de lancement

Les prix sont gérés dans l'admin Shopify, jamais codés en dur dans le thème.

| Produit | Client | Format | Prix visé |
| --- | --- | --- | --- |
| Gâteau de fête, chocolat ou carottes | Particuliers | 20 cm, 12 portions, sur précommande | 60 à 65 $ |
| Boîte du week-end | Particuliers | 3 croissants et 3 chocolatines, le samedi | 26 $ |
| Croissant | Pros | Caisse de 24 pâtons surgelés | 1,50 $ la pièce |
| Chocolatine | Pros | Caisse de 24 pâtons surgelés | 1,80 $ la pièce |
| Biscuit aux pépites | Pros | Caisse de 48 boules surgelées | 1,30 $ la pièce |
| Brownie | Pros | Plaque de 24 carrés | 2,25 $ la pièce |
| Gâteau façon fromage, cajou et érable | Pros | 12 portions coupées et surgelées | 4,00 $ la portion |

### Fonctionnement des commandes

- **Particuliers** : commande avant le mercredi minuit pour le samedi. Cueillette le samedi `[À REMPLACER : lieu et heures]` ou livraison dans une zone limitée `[À REMPLACER : quartiers ou codes postaux]`.
- **Pros** : une tournée de livraison par semaine, minimum de commande `[À REMPLACER]`, paiement à 15 ou 30 jours.

## 4. Pile technique, déjà décidée

- **Shopify, forfait Basic**, avec les fonctions B2B natives : comptes entreprises, catalogues de prix de gros, règles de quantité, prix dégressifs, paiement à terme.
- **Thème personnalisé basé sur Horizon**, le thème gratuit officiel de Shopify, qui affiche déjà les prix dégressifs, les règles de quantité et la liste de commande rapide.
  - Récupération : j'ajoute Horizon depuis le Theme Store à ma boutique de développement, puis tu lances `shopify theme pull` pour obtenir sa dernière version.
  - Garde la structure d'Horizon (sections, blocs, réglages de l'éditeur) : personnalise plutôt que réécrire.
- **Pas de site headless** : le B2B en headless exige Shopify Plus.
- Panier, paiement, taxes et comptes clients restent ceux de Shopify. Ne reconstruis jamais le panier ni le passage en caisse.
- **Créneaux de cueillette et de livraison** : une application tierce, choisie avec moi. Prévois sa place (bloc d'application) sur la fiche produit et dans le panier.
- **Demande de compte pro** : le formulaire de demande de compte entreprise de l'application gratuite Shopify Forms, si mon forfait le permet ; sinon le formulaire de contact du thème.
- JavaScript natif et composants web, comme dans Horizon. Pas de framework ni de jQuery.

## 5. Pages et sections

1. **Accueil**
   - Grande photo, accroche sur le goût, bouton « Commander pour samedi », lien secondaire « Vous êtes un café ou un restaurant ? ».
   - Produits vedettes : la boîte du week-end et les gâteaux.
   - « Comment ça marche » en trois étapes : commander avant mercredi minuit, choisir cueillette ou livraison, déguster samedi.
   - Notre histoire en quelques lignes, cafés partenaires, bandeau vers l'espace Pros, inscription à l'infolettre.
2. **Boutique particuliers** : collections « Gâteaux de fête » et « Boîte du week-end ».
3. **Fiche produit** : photos, description gourmande, prix, choix de la date, puis ingrédients, allergènes, conservation, badge discret « 100 % végétal » et mention de contamination croisée.
4. **Pros**
   - Page publique : les avantages (un dessert pour toute la table, surgelé prêt à cuire ou à servir, livraison chaque semaine, fiches d'allergènes), la gamme sans prix publics, le bouton de demande de compte.
   - Espace connecté : catalogue de gros, quantités par caisse, prix dégressifs, liste de commande rapide, nouvelle commande en un clic, fiches techniques à télécharger.
5. **Où nous trouver** : la liste des cafés et restaurants qui servent nos produits.
6. **Notre histoire**.
7. **FAQ** : délais, zones de livraison, cueillette, allergènes, contamination croisée, conservation, végétal.
8. **Contact**.
9. **Pages légales** : confidentialité (Loi 25), conditions de vente, remboursement adapté aux denrées périssables, livraison. Rédige des brouillons marqués clairement « à faire valider ».

## 6. Contenu structuré

Utilise des métachamps et des métaobjets plutôt que du texte en dur. Décris leurs définitions dans `docs/configuration-admin.md` pour que je les crée dans l'admin.

- **Produit** : ingrédients, allergènes (liste), conservation, instructions de cuisson pour les pros, nombre de portions, badge « 100 % végétal » (oui ou non).
- **Métaobjet « Point de vente partenaire »** : nom, quartier, adresse, lien, produits servis.
- **Métaobjet « Question de FAQ »** : question, réponse, catégorie.

## 7. Design

- Direction : artisanal et chaleureux, beaucoup d'espace, photos en vedette (gros plans de feuilletage, coupes de gâteaux).
- Avant de tout styliser, propose-moi deux directions (palette, paire de polices, exemple de section d'accueil) et attends mon choix.
- Mobile d'abord : la plupart des commandes se feront sur téléphone.
- Photos : images de remplacement neutres tant que je n'ai pas les miennes. Jamais de photo de banque d'images présentée comme nos produits.
- Aucun faux avis ni faux témoignage : la section avis reste masquée tant qu'il n'y en a pas de vrais.

## 8. Exigences de qualité

- **Langues** : français du Canada par défaut, anglais en second. Tous les textes du thème passent par les fichiers de traduction, aucun en dur.
- **Accessibilité** : WCAG 2.1 niveau AA (contrastes, navigation au clavier, textes alternatifs, focus visible).
- **Performance** : Lighthouse mobile d'au moins 90 en performance, accessibilité et référencement, sur l'accueil et une fiche produit.
- **Référencement local** : titre et description pour chaque page, données structurées JSON-LD (Bakery avec zone desservie à Montréal, Product), adresses de pages lisibles en français.
- **Confidentialité (Loi 25)** : la bannière de consentement de Shopify est activée, et aucun script de suivi ne se charge avant le consentement.

## 9. Livrables

1. Le thème dans un dépôt Git propre, avec un `README.md` : installation, commandes, mise en ligne.
2. `CLAUDE.md`.
3. `docs/configuration-admin.md` : B2B (entreprises, catalogues, règles de quantité, paiement à terme), taxes TPS et TVQ avec les produits détaxés, cueillette et livraison locale, application de créneaux, Shopify Forms, métachamps, traductions, confidentialité, domaine.
4. `docs/contenu-a-fournir.md` : les photos (formats, cadrages) et les textes que je dois te fournir.
5. `docs/produits-exemple.csv` : les 7 produits de la gamme au format d'import de Shopify, pour remplir ma boutique de développement.
6. `docs/tests.md` : les parcours à tester à la main (particulier sur téléphone, pro connecté, visiteur anglophone).

## 10. Étapes proposées, à affiner dans ton plan

1. Mise en place : Horizon récupéré, Git, `CLAUDE.md`, aperçu qui fonctionne.
2. Identité visuelle : deux propositions, puis application de celle que je choisis.
3. Accueil et navigation.
4. Collections et fiche produit : métachamps, badge, allergènes.
5. Parcours de précommande : heure limite, place de l'application de créneaux, messages clairs.
6. Espace Pros : page publique, demande de compte, affichage B2B.
7. Pages de contenu et pages légales.
8. Traductions, référencement, accessibilité, performance.
9. Vérification finale et documentation.

---

## Écarts décidés avec Boris (09/12/2026)

Ces écarts priment sur le brief ci-dessus.

- **Gamme réelle : 5 pâtisseries individuelles de Boris (11/12/2026).** Elles remplacent toute la gamme du brief ci-dessus (gâteaux de fête, boîte du week-end, viennoiseries, biscuits, brownies, gâteau façon fromage), qui avait été imaginée avec l'IA. Pas de viennoiserie.

  | Pâtisserie (nom provisoire) | Composition (d'après les croquis) |
  | --- | --- |
  | Pomme, gingembre, vanille | Crème vanille, cœur de compotée pomme-gingembre |
  | Passion, coco, citron vert | Crème coco-citron vert, cœur passion |
  | Pistache, fleur d'oranger | Crème fleur d'oranger, cœur praliné pistache |
  | Chocolat noir, framboise | Ganache chocolat noir, cœur confit de framboise |
  | Tartelette fraise, thé noir | Pâte sablée, biscuit sésame noir, fraises pochées au sirop de thé noir, crème montée au thé noir, fraises fraîches |

  - **Format** : individuel, pour les particuliers **et** pour les pros (mêmes produits ; prix et minimums pros au catalogue B2B, étape 6).
  - **Plus tard** : grands formats pour les fêtes et les mariages, chez les particuliers comme chez les pros.
  - **Prix** : pas encore fixés.
  - **Saisonnalité** : pas encore décidée (la tartelette dépend des fraises du Québec). La section « carte de la semaine » permet déjà de faire tourner la carte.
  - Accroche de l'accueil conservée : « Des gâteaux qu'on ne partage qu'à contrecœur. » Photos : coupes montrant l'insert, textures des crèmes, décors.

- **Nom : « Lissy Pâtisserie »** (décidé le 12/12/2026), logo dans `docs/logo/` (variante A). Nom de code du dépôt : `patisserie-mtl`. Le site affiche le nom de la boutique Shopify (réglage de l'admin). Domaine pas encore choisi.
- **Horizon récupéré depuis le dépôt officiel GitHub** (`shopify theme init --clone-url https://github.com/Shopify/horizon.git`) au lieu de `shopify theme pull`, faute de boutique au départ. Version de base : Horizon 4.5.0 (commit `c531fd5`).
- **Dépôt GitHub privé, obligatoire** : la licence d'Horizon interdit de redistribuer un thème dérivé.
- **Modèle** : Sonnet par défaut ; Opus pour l'étape 2 (design) et l'étape 6 (B2B).
- **Identité visuelle** : direction B « La carte » retenue (vert forêt, érable, Young Serif + Karla). Détails dans `CLAUDE.md`, maquettes dans `docs/design/`.
