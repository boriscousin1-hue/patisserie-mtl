# Configuration à faire soi-même

Tout ce que Claude ne fait pas, parce que cela touche la boutique Shopify, un compte ou l'entreprise.
Ce document grossit à chaque étape. Cocher au fur et à mesure.

---

## 1. Pour démarrer le développement (gratuit, environ 15 minutes)

- [ ] Créer un compte Shopify Partners : <https://www.shopify.com/partners>
- [ ] Ouvrir le **Dev Dashboard** : <https://dev.shopify.com/dashboard/> (aussi accessible depuis le Partner Dashboard : **Stores**, ou ton nom, puis **Dev dashboard**).
- [ ] Barre de gauche : **Stores** > **Create store** > type **Dev**.
- [ ] Nom : `patisserie-mtl-dev`. Il fixe l'adresse `patisserie-mtl-dev.myshopify.com`, qu'on ne peut plus changer.
- [ ] Forfait : **Basic**, celui du lancement, pour tester le B2B dans les mêmes conditions.
- [ ] Ne pas cocher **Test a feature preview** (sinon, pas d'accès aux domaines).
- [ ] **Create store**, puis se connecter à la boutique.
- [ ] Donner l'adresse `xxx.myshopify.com` à Claude (elle remplacera les `[À REMPLACER : boutique]`).
- [ ] Au premier `shopify theme dev`, se connecter dans le navigateur qui s'ouvre.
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

---

Sections à venir : B2B (entreprises, catalogues, règles de quantité, paiement à terme), taxes dans Shopify, cueillette et livraison locale, application de créneaux, Shopify Forms, métachamps et métaobjets, traductions, confidentialité (Loi 25), domaine.
