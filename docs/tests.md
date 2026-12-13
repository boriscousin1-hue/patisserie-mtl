# Parcours à tester à la main

À faire sur la boutique de test, puis une dernière fois sur la vraie boutique avant d'enlever le mot de passe.
Cocher chaque ligne ; noter ce qui cloche à côté.

Paiements de test : dans la boutique de test, Shopify propose une « passerelle factice » (Paramètres > Paiements > « (pour les tests) Bogus Gateway ») ; numéro de carte `1`, n'importe quelle date et code.

---

## 1. Particulier sur téléphone (le parcours le plus important)

- [ ] Ouvrir l'accueil sur un téléphone : l'accroche, le bouton « Commander pour samedi » et la date de la prochaine fournée sont visibles sans faire défiler.
- [ ] Le bandeau du haut et le message de fournée donnent la **bonne date** (mercredi minuit → samedi qui suit).
- [ ] Toucher « Commander pour samedi » → la liste des 5 pâtisseries s'affiche.
- [ ] Ouvrir une pâtisserie : photo, prix, ingrédients, allergènes, conservation, badge « 100 % végétal », mention de contamination croisée.
- [ ] Ajouter 2 pâtisseries au panier. Il n'y a **pas** de bouton « Acheter maintenant » (paiement accéléré coupé exprès).
- [ ] Dans le panier : la phrase « Pour la fournée du samedi … » est là.
- [ ] Passer la commande (cueillette). Dans l'admin, la commande porte l'attribut **« Fournée : samedi … »**.
- [ ] Le courriel de confirmation arrive, en français, au bon nom (Lissy Pâtisserie).
- [ ] Refaire une commande **jeudi** (ou changer la date du téléphone) : la fournée proposée est celle de la semaine suivante.
- [ ] Menu ☰ : toutes les pages s'ouvrent (Nos pâtisseries, Où nous trouver, Notre histoire, Pros, FAQ).
- [ ] FAQ : chaque question s'ouvre et se referme.
- [ ] Bas de page : inscription à l'infolettre (avec une adresse à vous), liens, « Conditions générales et politiques ».

## 2. Café ou restaurant connecté (compte pro)

Préparer : Clients > Entreprises > Café exemple (test) > contact → mettre **votre adresse** (ex. `vous+cafe@gmail.com`).

- [ ] Sans être connecté, la page **Pros** n'affiche **aucun prix** et propose « Demander un compte pro ».
- [ ] Envoyer le formulaire « Demander un compte pro » : le message arrive dans votre boîte.
- [ ] Se connecter (icône compte, code reçu par courriel) avec l'adresse du café.
- [ ] La page Pros devient un **bon de commande** : « Bonjour Café exemple », prix pros, règle « par boîtes de 6 », prix dégressif à partir de 24.
- [ ] Taper 5 pour une pâtisserie → message d'erreur clair (minimum / multiple de 6).
- [ ] Taper 6 et 12 → « Ajouter au panier » → le panier contient les bonnes quantités aux prix pros.
- [ ] Payer : le paiement à **30 jours** est proposé (pas de carte demandée).
- [ ] Sur une fiche produit, connecté : le lien **fiche technique** apparaît (si un PDF est téléversé) et la ligne « Décongélation et service » est visible.
- [ ] Compte client > Commandes : la commande est là (et, si Shopify propose « Racheter », il remet les mêmes quantités dans le panier).

## 3. Visiteur anglophone

- [ ] Sélecteur de langue (en haut à droite sur ordinateur, dans le menu sur téléphone) → English. L'adresse devient `/en/…`.
- [ ] Menus, noms et descriptions des pâtisseries, pages, FAQ, panier et date de fournée (« Saturday, December 19 ») sont en anglais.
- [ ] À savoir : l'accroche de l'accueil et les titres de sections restent en français tant qu'ils ne sont pas traduits avec Translate & Adapt (au lancement). Les textes légaux aussi, tant qu'ils ne sont pas validés.
- [ ] Passer une commande en anglais : l'attribut « Fournée » reste en français dans l'admin (voulu, pour la cuisine).

## 4. Accessibilité, en 5 minutes

- [ ] Sur ordinateur, naviguer **uniquement au clavier** (Tab, Entrée, Échap) : menu, ajout au panier, panier, FAQ. Le contour de focus est toujours visible.
- [ ] Zoomer à 200 % : rien ne se chevauche.
- [ ] Les images ont un texte alternatif (clic droit > Inspecter, attribut `alt`), y compris les vraies photos une fois ajoutées.

## 5. Confidentialité (Loi 25)

- [ ] Première visite en navigation privée (depuis le Canada) : la bannière « Un petit témoin avec ça ? » s'affiche, celle de Shopify non ; « Refuser » est aussi visible que « Accepter ».
- [ ] « Choisir en détail » ouvre les préférences détaillées ; après un choix, la bannière ne revient pas au rechargement.
- [ ] Après « Refuser », aucun outil de mesure ne se charge (aucune application de suivi installée à ce jour).
- [ ] Le lien « Préférences de témoins » du bas de page rouvre la bannière.
- [ ] La politique de confidentialité nomme le responsable des renseignements personnels.

## 6. Juste avant le lancement

- [ ] Plus aucun `[À REMPLACER]` (voir `docs/contenu-a-fournir.md`, section 3).
- [ ] Plus aucune « Illustration provisoire » : `node scripts/illustrations-boutique.js --retirer` sur la boutique de test ; jamais envoyées sur la vraie.
- [ ] Entreprise « Café exemple (test) » absente de la vraie boutique.
- [ ] Prix en « 9,00 $ », fuseau horaire Toronto.
- [ ] Vitesse mesurée sur https://pagespeed.web.dev (mobile) : objectif 90 sur l'accueil et une fiche produit.
