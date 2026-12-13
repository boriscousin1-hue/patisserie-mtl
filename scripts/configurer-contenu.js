// Étape 7 : contenu structuré et textes légaux.
// - Métaobjets « Point de vente partenaire » (point_de_vente) et « Question de FAQ » (question_faq).
// - Questions de FAQ de départ (créées seulement si absentes : vos modifications dans l'admin ne sont jamais écrasées).
// - Politiques de la boutique (confidentialité, conditions, remboursement, livraison, coordonnées), depuis docs/legal/*.html,
//   écrites seulement si elles sont vides. Option --forcer pour les remplacer par les brouillons.
// Usage : node scripts/configurer-contenu.js [boutique.myshopify.com] [--forcer]
// Portées requises : write_metaobject_definitions, write_metaobjects, write_legal_policies.

const fs = require('fs');
const path = require('path');

const args = process.argv.slice(2);
const FORCE = args.includes('--forcer');
const storeArg = args.find((a) => !a.startsWith('--'));
if (storeArg) process.env.PM_STORE = storeArg;
const { gql, check, STORE } = require('./configurer-boutique');

const FAQ_CATEGORIES = ['Commandes', 'Cueillette et livraison', 'Ingrédients et allergies', 'Conservation', 'Pros'];

const METAOBJECTS = [
  {
    type: 'point_de_vente',
    name: 'Point de vente partenaire',
    displayNameKey: 'nom',
    fieldDefinitions: [
      { key: 'nom', name: 'Nom', type: 'single_line_text_field', required: true },
      { key: 'quartier', name: 'Quartier', type: 'single_line_text_field' },
      { key: 'adresse', name: 'Adresse', type: 'multi_line_text_field' },
      { key: 'lien', name: 'Lien (site ou Instagram)', type: 'url' },
      { key: 'produits', name: 'Produits servis', type: 'list.product_reference' },
    ],
  },
  {
    type: 'question_faq',
    name: 'Question de FAQ',
    displayNameKey: 'question',
    fieldDefinitions: [
      { key: 'question', name: 'Question', type: 'single_line_text_field', required: true },
      { key: 'reponse', name: 'Réponse', type: 'multi_line_text_field', required: true },
      {
        key: 'categorie', name: 'Catégorie', type: 'single_line_text_field',
        validations: [{ name: 'choices', value: JSON.stringify(FAQ_CATEGORIES) }],
      },
    ],
  },
];

// Réponses vraies au 12/12/2026 ; les inconnues sont marquées [À REMPLACER].
// L'identifiant (01-, 02-…) fixe l'ordre d'affichage ; les catégories suivent l'ordre de leur première question.
const FAQ = [
  ['01-commander-quand', 'Commandes', "Jusqu'à quand puis-je commander ?",
    "Jusqu'au mercredi 23 h 59 pour la fournée du samedi. Après, votre commande passe à la fournée de la semaine suivante : la date s'affiche dans le panier."],
  ['02-modifier-annuler', 'Commandes', 'Puis-je modifier ou annuler ma commande ?',
    "Oui, jusqu'au mercredi 23 h 59 : écrivez-nous et nous vous remboursons au complet. Après, la préparation est lancée et nous ne pouvons plus l'annuler."],
  ['03-grands-formats', 'Commandes', 'Faites-vous des gâteaux pour les fêtes ou les mariages ?',
    'Pas encore. Les grands formats arrivent bientôt : écrivez-nous pour être prévenus.'],
  ['04-cueillette', 'Cueillette et livraison', 'Où et quand récupérer ma commande ?',
    'Le samedi, de [À REMPLACER : heures], au [À REMPLACER : adresse]. Votre courriel de confirmation rappelle l\'adresse.'],
  ['05-livraison', 'Cueillette et livraison', 'Livrez-vous ?',
    'Oui, le samedi, dans [À REMPLACER : quartiers ou codes postaux]. Les frais s\'affichent avant le paiement. Nous n\'expédions pas par la poste : nos pâtisseries sont fraîches.'],
  ['06-allergies', 'Ingrédients et allergies', 'Vos pâtisseries conviennent-elles en cas d\'allergie ?',
    "Nos recettes ne contiennent ni lait, ni œufs, ni aucun ingrédient d'origine animale. Mais nous cuisinons dans la cuisine d'un restaurant où circulent d'autres aliments, dont des allergènes courants : nous ne pouvons pas garantir l'absence de traces. Chaque fiche produit liste ses allergènes. En cas d'allergie grave, écrivez-nous avant de commander."],
  ['07-vegetal', 'Ingrédients et allergies', 'Que veut dire « 100 % végétal » ?',
    "Aucun ingrédient d'origine animale : pas de beurre, de crème, d'œufs, de gélatine ni de miel. Le goût, lui, reste celui d'une vraie pâtisserie."],
  ['08-conservation', 'Conservation', 'Comment conserver mes pâtisseries ?',
    'Au réfrigérateur, [À REMPLACER : combien de jours]. Sortez-les [À REMPLACER : 15 minutes] avant de les déguster.'],
  ['09-pros-commander', 'Pros', 'Je tiens un café ou un restaurant : comment commander ?',
    'Demandez un compte pro sur notre page Pros. Une fois votre compte ouvert, vous voyez vos prix et commandez la fournée de la semaine en ligne. Livraison chaque semaine, paiement à [À REMPLACER : 30] jours.'],
];

// Type de politique Shopify → fichier brouillon.
const POLICIES = [
  ['PRIVACY_POLICY', 'confidentialite.html'],
  ['TERMS_OF_SERVICE', 'conditions-de-vente.html'],
  ['REFUND_POLICY', 'remboursement.html'],
  ['SHIPPING_POLICY', 'livraison.html'],
  ['CONTACT_INFORMATION', 'coordonnees.html'],
];

function setupMetaobjectDefinitions() {
  for (const def of METAOBJECTS) {
    const found = gql(`query($t: String!) { metaobjectDefinitionByType(type: $t) { id } }`, { t: def.type }).metaobjectDefinitionByType;
    if (found) { console.log(`  = ${def.type}`); continue; }
    const data = gql(
      `mutation($d: MetaobjectDefinitionCreateInput!) { metaobjectDefinitionCreate(definition: $d) { metaobjectDefinition { id } userErrors { field message code } } }`,
      { d: { ...def, access: { storefront: 'PUBLIC_READ' }, capabilities: { translatable: { enabled: true } } } },
      { mutation: true },
    );
    check(data.metaobjectDefinitionCreate, `définition ${def.type}`);
    console.log(`  + ${def.type}`);
  }
}

function setupFaq() {
  for (const [handle, categorie, question, reponse] of FAQ) {
    const found = gql(
      `query($h: MetaobjectHandleInput!) { metaobjectByHandle(handle: $h) { id } }`,
      { h: { type: 'question_faq', handle } },
    ).metaobjectByHandle;
    if (found) { console.log(`  = ${handle}`); continue; }
    const data = gql(
      `mutation($m: MetaobjectCreateInput!) { metaobjectCreate(metaobject: $m) { metaobject { id } userErrors { field message code } } }`,
      { m: { type: 'question_faq', handle, fields: [
        { key: 'question', value: question },
        { key: 'reponse', value: reponse },
        { key: 'categorie', value: categorie },
      ] } },
      { mutation: true },
    );
    check(data.metaobjectCreate, `question ${handle}`);
    console.log(`  + ${handle}`);
  }
}

function setupPolicies() {
  const current = gql(`{ shop { shopPolicies { type body } } }`).shop.shopPolicies;
  for (const [type, file] of POLICIES) {
    const existing = current.find((p) => p.type === type);
    if (existing && existing.body && existing.body.trim() && !FORCE) { console.log(`  = ${type} (déjà rempli, --forcer pour remplacer)`); continue; }
    const body = fs.readFileSync(path.join(__dirname, '..', 'docs', 'legal', file), 'utf8');
    const data = gql(
      `mutation($p: ShopPolicyInput!) { shopPolicyUpdate(shopPolicy: $p) { shopPolicy { type url } userErrors { field message code } } }`,
      { p: { type, body } },
      { mutation: true },
    );
    const errors = data.shopPolicyUpdate.userErrors;
    if (errors.some((e) => /automatic management/i.test(e.message))) {
      console.warn(`  ! ${type} : gérée automatiquement par Shopify. Désactivez la gestion automatique (Paramètres > Politiques), puis relancez avec --forcer.`);
      continue;
    }
    check(data.shopPolicyUpdate, `politique ${type}`);
    console.log(`  ~ ${type} → ${data.shopPolicyUpdate.shopPolicy.url}`);
  }
}

console.log(`Boutique : ${STORE}`);
console.log('Métaobjets');
setupMetaobjectDefinitions();
console.log('FAQ');
setupFaq();
console.log('Politiques');
setupPolicies();
console.log('Terminé.');
