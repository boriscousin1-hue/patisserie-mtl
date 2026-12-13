// Traduction anglaise du contenu de la boutique (produits, collections, pages, menus, FAQ, accroches).
// Les textes du thème (boutons, messages) sont déjà traduits dans locales/en.default.json.
// Principe : chaque texte français connu (dictionnaire ci-dessous) reçoit sa traduction ; les textes inconnus sont listés
// à la fin, sans rien casser. Les textes encore marqués [À REMPLACER] ne sont pas traduits (on traduira le vrai texte).
// Les politiques légales ne sont pas traduites tant qu'elles ne sont pas validées par un juriste.
// Usage : node scripts/traduire-en.js [boutique.myshopify.com]
// Portées requises : write_translations, write_locales.

const storeArg = process.argv.slice(2).find((a) => !a.startsWith('--'));
if (storeArg) process.env.PM_STORE = storeArg;
const { gql, check, STORE } = require('./configurer-boutique');

const LOCALE = 'en';
const norm = (v) => String(v).replace(/>\s+</g, '><').replace(/\s+/g, ' ').trim();

const LIGNE = 'Pâtisserie individuelle, préparée à la commande.';
const LIGNE_EN = 'Individual pastry, made to order.';
const SEO_FR = 'Pâtisserie individuelle faite à Montréal, précommande avant mercredi minuit pour le samedi.';
const SEO_EN = 'Individual pastry made in Montreal. Pre-order by Wednesday midnight for Saturday.';

const PRODUITS = [
  ['Pomme, gingembre, vanille', 'Apple, ginger, vanilla',
    'Une crème à la vanille et, au cœur, une compotée de pomme au gingembre.', 'A vanilla cream with an apple and ginger compote at its heart.',
    'Crème vanille, cœur de compotée pomme-gingembre.', 'Vanilla cream, apple-ginger compote centre.'],
  ['Passion, coco, citron vert', 'Passion fruit, coconut, lime',
    'Une crème coco relevée de citron vert et, au cœur, du fruit de la passion.', 'A coconut cream lifted with lime, with passion fruit at its heart.',
    'Crème coco au citron vert, cœur passion.', 'Coconut-lime cream, passion fruit centre.'],
  ["Pistache, fleur d'oranger", 'Pistachio, orange blossom',
    "Une crème à la fleur d'oranger et, au cœur, un praliné pistache.", 'An orange blossom cream with a pistachio praline at its heart.',
    "Crème fleur d'oranger, cœur praliné pistache.", 'Orange blossom cream, pistachio praline centre.'],
  ['Chocolat noir, framboise', 'Dark chocolate, raspberry',
    'Une ganache au chocolat noir et, au cœur, un confit de framboise.', 'A dark chocolate ganache with a raspberry confit at its heart.',
    'Ganache chocolat noir, cœur confit de framboise.', 'Dark chocolate ganache, raspberry confit centre.'],
  ['Tartelette fraise, thé noir', 'Strawberry and black tea tartlet',
    'Une pâte sablée, un biscuit au sésame noir, des fraises pochées au sirop de thé noir, une crème montée au thé noir et des fraises fraîches.',
    'A shortcrust base, a black sesame sponge, strawberries poached in black tea syrup, a whipped black tea cream and fresh strawberries.',
    'Fraises pochées au thé noir, crème montée, sésame noir.', 'Strawberries poached in black tea, whipped cream, black sesame.'],
];

const DICT = new Map();
const add = (fr, en) => DICT.set(norm(fr), en);

for (const [titre, title, desc, descEn, accroche, accrocheEn] of PRODUITS) {
  add(titre, title);
  add(`<p>${desc}</p><p>${LIGNE}</p>`, `<p>${descEn}</p><p>${LIGNE_EN}</p>`);
  add(`${titre} : pâtisserie à Montréal`, `${title}: pastry in Montreal`);
  add(`${accroche} ${SEO_FR}`, `${accrocheEn} ${SEO_EN}`);
  add(accroche, accrocheEn);
}
add('Pâtisserie individuelle', 'Individual pastry');

// Collections et menus
add('Nos pâtisseries', 'Our pastries');
add('La boutique', 'Shop');
add('Infos pratiques', 'Good to know');
add('Où nous trouver', 'Where to find us');
add('Notre histoire', 'Our story');
add('Questions fréquentes', 'FAQ');
add('Pâtisseries véganes à Montréal', 'Vegan pastries in Montreal');
add('Recherche', 'Search');

// Pages
add('Pour les cafés et les restaurants', 'For cafés and restaurants');
add('Demander un compte pro', 'Request a wholesale account');
add('<p>Vous voulez goûter nos pâtisseries sans attendre samedi ? Elles sont servies dans ces cafés et restaurants de Montréal.</p>',
  "<p>Can't wait until Saturday? These Montreal cafés and restaurants serve our pastries.</p>");
add('Où trouver nos pâtisseries à Montréal', 'Where to find our pastries in Montreal');
add('Les cafés et restaurants de Montréal qui servent nos pâtisseries individuelles, et la cueillette du samedi.',
  'The Montreal cafés and restaurants that serve our individual pastries, plus Saturday pickup.');
add('Notre histoire : une pâtisserie de quartier à Montréal', 'Our story: a neighbourhood pastry shop in Montreal');
add("Un couple, une cuisine prêtée par un ami, une fournée par semaine : l'histoire de nos pâtisseries individuelles.",
  "A couple, a kitchen lent by a friend, one bake a week: the story of our individual pastries.");
add('<p>Vous ne trouvez pas votre réponse ? <a href="/pages/contact">Écrivez-nous</a>.</p>',
  `<p>Can't find your answer? <a href="/${LOCALE}/pages/contact">Write to us</a>.</p>`);
add('Questions fréquentes : commandes, cueillette, allergies', 'FAQ: orders, pickup, allergies');
add('Délais de commande, cueillette du samedi, livraison, allergènes, conservation : toutes les réponses sur nos pâtisseries.',
  'Order deadlines, Saturday pickup, delivery, allergens, storage: everything about our pastries.');
add('Pâtisseries véganes à Montréal, à commander en ligne', 'Vegan pastries in Montreal, ordered online');
add("Pâtisseries individuelles 100 % végétales faites à Montréal : chocolat et framboise, pistache et fleur d'oranger, passion et coco. Cueillette le samedi.",
  '100% plant-based individual pastries made in Montreal: chocolate and raspberry, pistachio and orange blossom, passion fruit and coconut. Saturday pickup.');
add([
  "<p>Vous cherchez des pâtisseries véganes à Montréal qui ont le goût des vraies ? C'est ce que nous faisons : des pâtisseries individuelles sans lait, sans œufs et sans beurre, préparées chaque semaine à Montréal.</p>",
  '<h2>Nos pâtisseries</h2><ul>',
  '<li>Chocolat noir et framboise : ganache au chocolat noir, cœur confit de framboise.</li>',
  "<li>Pistache et fleur d'oranger : crème à la fleur d'oranger, cœur praliné pistache.</li>",
  '<li>Passion, coco et citron vert : crème coco et citron vert, cœur passion.</li>',
  '<li>Pomme, gingembre et vanille : crème vanille, cœur de compotée pomme et gingembre.</li>',
  '<li>Tartelette fraise et thé noir : pâte sablée, biscuit au sésame noir, fraises pochées au thé noir et crème montée au thé.</li>',
  '</ul>',
  '<h2>Comment commander</h2>',
  '<p>Commandez en ligne avant le mercredi 23 h 59. Récupérez votre commande le samedi à [À REMPLACER : lieu et heures], ou faites-vous livrer dans [À REMPLACER : quartiers].</p>',
  '<h2>Allergies</h2>',
  "<p>Nos recettes ne contiennent aucun ingrédient d'origine animale, mais elles sont préparées dans une cuisine où circulent d'autres aliments. Si vous avez une allergie, <a href=\"/pages/faq\">lisez notre FAQ</a> avant de commander.</p>",
  '<p>Vous tenez un café ou un restaurant ? <a href="/pages/pros">Découvrez notre offre pro</a>.</p>',
].join(''), [
  "<p>Looking for vegan pastries in Montreal that taste like the real thing? That's what we make: individual pastries with no milk, no eggs and no butter, baked every week in Montreal.</p>",
  '<h2>Our pastries</h2><ul>',
  '<li>Dark chocolate and raspberry: dark chocolate ganache, raspberry confit centre.</li>',
  '<li>Pistachio and orange blossom: orange blossom cream, pistachio praline centre.</li>',
  '<li>Passion fruit, coconut and lime: coconut-lime cream, passion fruit centre.</li>',
  '<li>Apple, ginger and vanilla: vanilla cream, apple-ginger compote centre.</li>',
  '<li>Strawberry and black tea tartlet: shortcrust, black sesame sponge, strawberries poached in black tea and whipped tea cream.</li>',
  '</ul>',
  '<h2>How to order</h2>',
  '<p>Order online by Wednesday, 11:59 p.m. Pick up your order on Saturday at [TO REPLACE: place and hours], or get it delivered in [TO REPLACE: neighbourhoods].</p>',
  '<h2>Allergies</h2>',
  `<p>Our recipes contain no animal ingredients, but they are made in a kitchen that handles other foods. If you have an allergy, <a href="/${LOCALE}/pages/faq">read our FAQ</a> before ordering.</p>`,
  `<p>Run a café or a restaurant? <a href="/${LOCALE}/pages/pros">See our wholesale offer</a>.</p>`,
].join(''));

// FAQ (métaobjets question_faq)
add('Commandes', 'Orders');
add('Cueillette et livraison', 'Pickup and delivery');
add('Ingrédients et allergies', 'Ingredients and allergies');
add('Conservation', 'Storage');
add("Jusqu'à quand puis-je commander ?", 'When is the order deadline?');
add("Jusqu'au mercredi 23 h 59 pour la fournée du samedi. Après, votre commande passe à la fournée de la semaine suivante : la date s'affiche dans le panier.",
  "Wednesday, 11:59 p.m. for Saturday's bake. After that, your order moves to the following week's bake: the date is shown in your cart.");
add('Puis-je modifier ou annuler ma commande ?', 'Can I change or cancel my order?');
add("Oui, jusqu'au mercredi 23 h 59 : écrivez-nous et nous vous remboursons au complet. Après, la préparation est lancée et nous ne pouvons plus l'annuler.",
  "Yes, until Wednesday, 11:59 p.m.: write to us and we'll refund you in full. After that, baking has started and we can no longer cancel it.");
add('Faites-vous des gâteaux pour les fêtes ou les mariages ?', 'Do you make cakes for parties or weddings?');
add('Pas encore. Les grands formats arrivent bientôt : écrivez-nous pour être prévenus.',
  "Not yet. Larger cakes are coming soon: write to us and we'll let you know.");
add('Où et quand récupérer ma commande ?', 'Where and when do I pick up my order?');
add('Livrez-vous ?', 'Do you deliver?');
add('Vos pâtisseries conviennent-elles en cas d\'allergie ?', 'Are your pastries safe for people with allergies?');
add("Nos recettes ne contiennent ni lait, ni œufs, ni aucun ingrédient d'origine animale. Mais nous cuisinons dans la cuisine d'un restaurant où circulent d'autres aliments, dont des allergènes courants : nous ne pouvons pas garantir l'absence de traces. Chaque fiche produit liste ses allergènes. En cas d'allergie grave, écrivez-nous avant de commander.",
  "Our recipes contain no milk, no eggs and no animal ingredients at all. But we bake in a restaurant kitchen that handles other foods, including common allergens, so we can't guarantee our pastries are free of traces. Each product page lists its allergens. If you have a severe allergy, please write to us before ordering.");
add('Que veut dire « 100 % végétal » ?', 'What does “100% plant-based” mean?');
add("Aucun ingrédient d'origine animale : pas de beurre, de crème, d'œufs, de gélatine ni de miel. Le goût, lui, reste celui d'une vraie pâtisserie.",
  'No animal ingredients: no butter, cream, eggs, gelatin or honey. The taste is still that of a real pastry.');
add('Comment conserver mes pâtisseries ?', 'How should I store my pastries?');
add('Je tiens un café ou un restaurant : comment commander ?', 'I run a café or a restaurant: how do I order?');
add('Demandez un compte pro sur notre page Pros. Une fois votre compte ouvert, vous voyez vos prix et commandez la fournée de la semaine en ligne. Livraison chaque semaine, paiement à [À REMPLACER : 30] jours.',
  "Request a wholesale account on our Pros page. Once your account is open, you'll see your prices and order the week's bake online. Weekly delivery, payment in [TO REPLACE: 30] days.");

const TYPES = ['PRODUCT', 'COLLECTION', 'PAGE', 'MENU', 'LINK', 'METAOBJECT', 'METAFIELD'];
const SKIP_KEYS = new Set(['handle']);

function resources(type) {
  const all = [];
  let after = null;
  do {
    const r = gql(
      `query($t: TranslatableResourceType!, $after: String) { translatableResources(first: 100, resourceType: $t, after: $after) {
        nodes { resourceId translatableContent { key value digest locale } }
        pageInfo { hasNextPage endCursor } } }`,
      { t: type, after },
    ).translatableResources;
    all.push(...r.nodes);
    after = r.pageInfo.hasNextPage ? r.pageInfo.endCursor : null;
  } while (after);
  return all;
}

console.log(`Boutique : ${STORE}`);
const shopLocales = gql(`{ shopLocales { locale published } }`).shopLocales;
if (!shopLocales.some((l) => l.locale === LOCALE)) {
  check(gql(`mutation { shopLocaleEnable(locale: "${LOCALE}") { userErrors { field message } } }`, {}, { mutation: true }).shopLocaleEnable, 'langue');
}
// Publier l'anglais ET le rattacher à tous les sites (web presences) : sans ça, /en répond 404.
const presences = gql(`{ webPresences(first: 20) { nodes { id } } }`).webPresences.nodes.map((n) => n.id);
check(gql(
  `mutation($ids: [ID!]) { shopLocaleUpdate(locale: "${LOCALE}", shopLocale: { published: true, marketWebPresenceIds: $ids }) { shopLocale { marketWebPresences { id } } userErrors { field message } } }`,
  { ids: presences },
  { mutation: true },
).shopLocaleUpdate, 'publication langue');

const missing = [];
let done = 0;
for (const type of TYPES) {
  for (const node of resources(type)) {
    const translations = [];
    for (const c of node.translatableContent) {
      if (!c.value || SKIP_KEYS.has(c.key)) continue;
      const en = DICT.get(norm(c.value));
      if (en) translations.push({ key: c.key, value: en, locale: LOCALE, translatableContentDigest: c.digest });
      else if (!c.value.includes('[À REMPLACER')) missing.push(`${type} ${c.key} : ${c.value.slice(0, 80)}`);
    }
    if (!translations.length) continue;
    const data = gql(
      `mutation($id: ID!, $t: [TranslationInput!]!) { translationsRegister(resourceId: $id, translations: $t) { userErrors { field message code } } }`,
      { id: node.resourceId, t: translations },
      { mutation: true },
    );
    check(data.translationsRegister, `${type} ${node.resourceId}`);
    done += translations.length;
  }
  console.log(`  ${type} ok`);
}
console.log(`${done} textes traduits.`);
if (missing.length) console.log(`Sans traduction (à ajouter au dictionnaire si besoin) :\n  ${missing.join('\n  ')}`);
