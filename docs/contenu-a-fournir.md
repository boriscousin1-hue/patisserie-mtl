# Contenu à fournir

Ce dont le site a besoin pour remplacer les dessins provisoires et les marqueurs `[À REMPLACER]`.
Le plus simple : répondre à ce document (ou envoyer les photos et les réponses en vrac), Claude met tout en place.

---

## 1. Photos

Règles pour toutes les photos :

- **Vraies photos de vos pâtisseries** (jamais de banque d'images présentée comme vos produits).
- Format JPG ou WebP, **2400 px de large au plus**, moins de 1 Mo si possible.
- Lumière du jour, sans flash. Fond simple (plan de travail clair, assiette blanche, nappe de lin).
- Un téléphone récent suffit.

| Photo | Où elle va | Cadrage | Format |
| --- | --- | --- | --- |
| **Chaque pâtisserie, entière** (×5) | Fiche produit, carte, collection | De trois quarts, à hauteur de l'assiette, la pâtisserie au centre, un peu d'espace autour | Carré (1:1) |
| **Chaque pâtisserie, coupée** (×5) | 2ᵉ photo de la fiche produit | La coupe bien visible (couches, cœur), même assiette | Carré (1:1) |
| **Photo d'ambiance de l'accueil** | Fond de la grande bannière | Plusieurs pâtisseries sur une table, vues de dessus ou de biais. **Laisser le tiers gauche plus calme** : le texte s'y pose sur ordinateur | Paysage (16:9) |
| **La carte de la semaine** | À côté de la liste des pâtisseries (accueil, Pros, histoire) | Trois ou quatre pâtisseries en quinconce, vue de dessus | Portrait (4:5) |
| **Vous deux en cuisine** | Accueil (« Un couple, une cuisine prêtée… ») et page Notre histoire | Vos mains qui garnissent ou glacent ; visages facultatifs | Carré (1:1) |
| **La boîte pro** | Page Pros et bandeau Pros de l'accueil | Une boîte de 6 ouverte, vue de dessus | Carré (1:1) |
| **Facultatif : le comptoir d'un café partenaire** | Page Où nous trouver | Vos pâtisseries en vitrine chez un client (avec son accord) | Paysage (16:9) |

Remplacer une illustration soi-même : Boutique en ligne > Thèmes > Personnaliser > cliquer sur l'image > « Changer ».

---

## 2. Textes et informations

### L'entreprise

- [ ] **Nom légal** de l'entreprise et **NEQ** (si différent de « Lissy Pâtisserie »).
- [ ] **Adresse** de la cuisine (pour la cueillette) et **code postal**.
- [ ] **Courriel** et **téléphone** de contact.
- [ ] **Numéros de TPS et de TVQ**, une fois inscrits.
- [ ] **Responsable de la protection des renseignements personnels** (Loi 25) : prénom, nom et titre. Par défaut, c'est la personne la plus haut placée de l'entreprise.
- [ ] **Comptes Instagram, Facebook…** (pour les liens du bas de page).

### Notre histoire

- [ ] Vos **prénoms**.
- [ ] **Depuis quand** vous faites des pâtisseries, et **pourquoi** (3 ou 4 phrases suffisent).
- [ ] Le **nom du restaurant** de votre ami, si vous voulez le citer.
- [ ] Ce qui vous **inspire** (une phrase).

### Les pâtisseries (pour chacune des 5)

- [ ] **Prix** (aujourd'hui 9 $ provisoire partout).
- [ ] **Liste complète des ingrédients**.
- [ ] **Allergènes** (liste de Santé Canada : noix, arachides, soya, blé/gluten, sésame, moutarde, sulfites…).
- [ ] **Conservation** : au réfrigérateur, combien de jours ; temps à sortir avant de déguster.
- [ ] **Pour les pros** : livrées fraîches ou surgelées ? Si surgelées, comment décongeler et servir.
- [ ] Facultatif : la **fiche technique** en PDF (pour les pros).

### Commandes, cueillette, livraison

- [ ] **Cueillette** : jour (samedi ?), heures, adresse.
- [ ] **Livraison** : quartiers ou débuts de codes postaux couverts, frais (ou gratuité à partir de quel montant), créneau horaire.
- [ ] **Commande non récupérée** : la gardez-vous un peu plus longtemps ?
- [ ] **Remboursement** : délai habituel (ex. 5 à 10 jours ouvrables).

### Pros

- [ ] **Remise** sur le prix public (aujourd'hui −30 % provisoire).
- [ ] **Taille des boîtes** (aujourd'hui 6) et **palier dégressif** (aujourd'hui −0,50 $ dès 24).
- [ ] **Minimum de commande**, **jour et créneau de la tournée**, **date limite** de commande pro.
- [ ] **Termes de paiement** (aujourd'hui 30 jours).
- [ ] Une ou deux phrases sur ce que vous proposez aux pros.
- [ ] Délai de réponse à une demande de compte (aujourd'hui « 2 jours ouvrables »).

### FAQ

Relire les 9 questions (Contenu > Métaobjets > Question de FAQ) et compléter les `[À REMPLACER]` : heures et adresse de cueillette, zone de livraison, durée de conservation, termes de paiement pro.

---

## 3. Où se trouvent les marqueurs

Pour vérifier qu'il n'en reste aucun avant le lancement, Claude peut lancer :

```
grep -rn "À REMPLACER" templates sections scripts docs/legal
```

Ils sont aussi dans l'admin : produits (métachamps Ingrédients, Conservation, Décongélation), pages (Pros, Notre histoire, Demander un compte pro, Pâtisseries véganes), FAQ et textes légaux.
