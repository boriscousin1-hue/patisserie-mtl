// Configure une boutique Shopify pour ce thème, via l'API Admin (Shopify CLI) :
// définitions de métachamps produit, collections automatiques, pâtisseries.
// On peut le relancer sans risque : ce qui existe déjà est mis à jour, pas dupliqué.
//
// Prérequis (une fois par boutique) :
//   shopify store auth --store <boutique>.myshopify.com --scopes read_products,write_products,read_publications,write_publications,read_online_store_navigation,write_online_store_navigation,read_online_store_pages,read_content
// Usage :
//   node scripts/configurer-boutique.js [<boutique>.myshopify.com]
const { execFileSync } = require('child_process');
const fs = require('fs');
const os = require('os');
const path = require('path');
const { products, PRIX_PROVISOIRE, A_REMPLACER_INGR, A_REMPLACER_CONS, A_REMPLACER_SERV, PRECOMMANDE } = require('./make-produits-csv');

const STORE = (require.main === module ? process.argv[2] : process.env.PM_STORE) || 'patisserie-mtl-dev.myshopify.com';

function gql(query, variables = {}, { mutation = false } = {}) {
  const dir = fs.mkdtempSync(path.join(os.tmpdir(), 'pm-gql-'));
  const q = path.join(dir, 'q.graphql');
  const v = path.join(dir, 'v.json');
  fs.writeFileSync(q, query);
  fs.writeFileSync(v, JSON.stringify(variables));
  const args = ['store', 'execute', '--store', STORE, '--query-file', `"${q}"`, '--variable-file', `"${v}"`, '--json', '--no-input'];
  if (mutation) args.push('--allow-mutations');
  let out;
  try {
    out = execFileSync('shopify', args, { shell: true, encoding: 'utf8', stdio: ['ignore', 'pipe', 'pipe'] });
  } catch (err) {
    throw new Error(`Échec de shopify store execute :\n${err.stdout || ''}\n${err.stderr || ''}`);
  }
  const start = out.indexOf('{');
  const res = JSON.parse(out.slice(start));
  if (res.errors) throw new Error(JSON.stringify(res.errors, null, 2));
  return res.data;
}

function check(payload, label) {
  const errors = payload && payload.userErrors;
  if (errors && errors.length) throw new Error(`${label} : ${JSON.stringify(errors)}`);
}

// 1. Définitions de métachamps produit (espace de noms custom, lisibles par la vitrine).
const DEFINITIONS = [
  { name: 'Accroche', key: 'accroche', type: 'single_line_text_field' },
  { name: 'Ingrédients', key: 'ingredients', type: 'multi_line_text_field' },
  { name: 'Allergènes', key: 'allergenes', type: 'list.single_line_text_field' },
  { name: 'Conservation', key: 'conservation', type: 'multi_line_text_field' },
  { name: 'Décongélation et service', key: 'cuisson', type: 'multi_line_text_field', description: 'Visible seulement des clients pros connectés.' },
  { name: 'Portions', key: 'portions', type: 'number_integer' },
  { name: '100 % végétal', key: 'vegetal', type: 'boolean' },
  { name: 'Fiche technique', key: 'fiche_technique', type: 'file_reference', description: 'PDF téléchargeable par les clients pros connectés.' },
];

function setupDefinitions() {
  const existing = gql(`{ metafieldDefinitions(first: 100, ownerType: PRODUCT, namespace: "custom") { nodes { key type { name } } } }`)
    .metafieldDefinitions.nodes;
  for (const d of DEFINITIONS) {
    const found = existing.find((e) => e.key === d.key);
    if (found) {
      if (found.type.name !== d.type) console.warn(`  ! custom.${d.key} existe déjà avec le type ${found.type.name} (attendu ${d.type})`);
      else console.log(`  = custom.${d.key} existe déjà`);
      continue;
    }
    const data = gql(
      `mutation($d: MetafieldDefinitionInput!) { metafieldDefinitionCreate(definition: $d) { createdDefinition { key } userErrors { field message code } } }`,
      { d: { name: d.name, namespace: 'custom', key: d.key, type: d.type, description: d.description, ownerType: 'PRODUCT', access: { storefront: 'PUBLIC_READ' } } },
      { mutation: true },
    );
    check(data.metafieldDefinitionCreate, `custom.${d.key}`);
    console.log(`  + custom.${d.key}`);
  }
}

// 2. Canal « Boutique en ligne » (pour publier collections et produits).
function onlineStorePublicationId() {
  const pubs = gql(`{ publications(first: 20) { nodes { id name } } }`).publications.nodes;
  const pub = pubs.find((p) => p.name === 'Online Store' || p.name === 'Boutique en ligne');
  if (!pub) throw new Error(`Canal Boutique en ligne introuvable parmi : ${pubs.map((p) => p.name).join(', ')}`);
  return pub.id;
}

function publish(id, publicationId) {
  const data = gql(
    `mutation($id: ID!, $input: [PublicationInput!]!) { publishablePublish(id: $id, input: $input) { userErrors { field message } } }`,
    { id, input: [{ publicationId }] },
    { mutation: true },
  );
  check(data.publishablePublish, `publication ${id}`);
}

// 3. Collections automatiques par balise. L'identifiant (handle) est lu par le thème.
const COLLECTIONS = [
  { title: 'Nos pâtisseries', handle: 'particuliers', tag: 'particuliers' },
  { title: 'Pros', handle: 'pros', tag: 'pros' },
];

function setupCollections(publicationId) {
  for (const c of COLLECTIONS) {
    const found = gql(`query($q: String!) { collections(first: 1, query: $q) { nodes { id handle } } }`, { q: `handle:${c.handle}` })
      .collections.nodes.find((n) => n.handle === c.handle);
    let id = found && found.id;
    if (id) {
      console.log(`  = collection ${c.handle} existe déjà`);
    } else {
      const data = gql(
        `mutation($input: CollectionInput!) { collectionCreate(input: $input) { collection { id } userErrors { field message } } }`,
        { input: { title: c.title, handle: c.handle, ruleSet: { appliedDisjunctively: false, rules: [{ column: 'TAG', relation: 'EQUALS', condition: c.tag }] } } },
        { mutation: true },
      );
      check(data.collectionCreate, `collection ${c.handle}`);
      id = data.collectionCreate.collection.id;
      console.log(`  + collection ${c.handle}`);
    }
    publish(id, publicationId);
  }
}

// 4. Pâtisseries (mêmes données que docs/produits-exemple.csv).
function setupProducts(publicationId) {
  for (const p of products) {
    const found = gql(`query($q: String!) { products(first: 1, query: $q) { nodes { id handle } } }`, { q: `handle:${p.handle}` })
      .products.nodes.find((n) => n.handle === p.handle);
    const metafields = [
      ['accroche', 'single_line_text_field', p.accroche],
      ['ingredients', 'multi_line_text_field', A_REMPLACER_INGR],
      ['conservation', 'multi_line_text_field', A_REMPLACER_CONS],
      ['cuisson', 'multi_line_text_field', A_REMPLACER_SERV],
      ['portions', 'number_integer', '1'],
      ['vegetal', 'boolean', 'true'],
    ].map(([key, type, value]) => ({ namespace: 'custom', key, type, value }));
    const input = {
      title: p.title,
      handle: p.handle,
      descriptionHtml: p.description + PRECOMMANDE,
      productType: 'Pâtisserie individuelle',
      tags: ['particuliers', 'pros', 'individuels'],
      status: 'ACTIVE',
      seo: {
        title: `${p.title} : pâtisserie à Montréal`,
        description: `${p.accroche} Pâtisserie individuelle faite à Montréal, précommande avant mercredi minuit pour le samedi.`,
      },
      metafields,
      productOptions: [{ name: 'Title', values: [{ name: 'Default Title' }] }],
      variants: [{
        optionValues: [{ optionName: 'Title', name: 'Default Title' }],
        price: PRIX_PROVISOIRE,
        taxable: true,
        inventoryItem: { sku: p.sku, tracked: false, requiresShipping: true },
      }],
    };
    if (found) input.id = found.id;
    const data = gql(
      `mutation($input: ProductSetInput!) { productSet(input: $input, synchronous: true) { product { id handle } userErrors { field message code } } }`,
      { input },
      { mutation: true },
    );
    check(data.productSet, `produit ${p.handle}`);
    publish(data.productSet.product.id, publicationId);
    console.log(`  ${found ? '~' : '+'} produit ${p.handle}`);
  }
}

// 5. Pages. templateSuffix = modèle templates/page.<suffixe>.json ; seo = titre et description pour Google.
// Une page existante n'est jamais écrasée : modifiez-la ensuite dans l'admin.
const PAGES = [
  {
    handle: 'pros', title: 'Pour les cafés et les restaurants', templateSuffix: 'pros',
    body: "<p>Des pâtisseries individuelles, préparées chaque semaine à Montréal et livrées chez vous. [À REMPLACER : une ou deux phrases sur ce que vous proposez aux pros.]</p>",
  },
  {
    handle: 'demande-compte-pro', title: 'Demander un compte pro', templateSuffix: 'contact',
    body: "<p>Parlez-nous de votre commerce : son nom, son adresse, le type d'établissement et les quantités approximatives par semaine. Nous vous répondons sous [À REMPLACER : 2 jours ouvrables] avec vos accès.</p>",
  },
  {
    handle: 'ou-nous-trouver', title: 'Où nous trouver', templateSuffix: 'ou-nous-trouver',
    seo: ['Où trouver nos pâtisseries à Montréal', 'Les cafés et restaurants de Montréal qui servent nos pâtisseries individuelles, et la cueillette du samedi.'],
    body: "<p>Vous voulez goûter nos pâtisseries sans attendre samedi ? Elles sont servies dans ces cafés et restaurants de Montréal.</p>",
  },
  {
    handle: 'notre-histoire', title: 'Notre histoire', templateSuffix: 'histoire',
    seo: ['Notre histoire : une pâtisserie de quartier à Montréal', "Un couple, une cuisine prêtée par un ami, une fournée par semaine : l'histoire de nos pâtisseries individuelles."],
    body: [
      "<p>Nous sommes [À REMPLACER : vos prénoms], un couple de Montréal. [À REMPLACER : depuis quand vous faites des pâtisseries, et pourquoi.]</p>",
      "<p>Chaque semaine, nous préparons une seule fournée, dans la cuisine du restaurant d'un ami [À REMPLACER : son nom, si vous voulez le citer]. On cuit seulement ce qui est commandé : rien ne traîne en vitrine, rien ne se perd.</p>",
      "<p>Nos recettes sont 100 % végétales. Ce n'est pas un régime, c'est notre façon de faire : le goût d'abord, et un dessert que tout le monde à table peut manger. [À REMPLACER : ce qui vous inspire.]</p>",
      "<p>Des gâteaux qu'on ne partage qu'à contrecœur.</p>",
    ].join(''),
  },
  {
    handle: 'faq', title: 'Questions fréquentes', templateSuffix: 'faq',
    seo: ['Questions fréquentes : commandes, cueillette, allergies', 'Délais de commande, cueillette du samedi, livraison, allergènes, conservation : toutes les réponses sur nos pâtisseries.'],
    body: '<p>Vous ne trouvez pas votre réponse ? <a href="/pages/contact">Écrivez-nous</a>.</p>',
  },
  {
    handle: 'patisseries-veganes-montreal', title: 'Pâtisseries véganes à Montréal', templateSuffix: 'vegetal',
    seo: ['Pâtisseries véganes à Montréal, à commander en ligne', 'Pâtisseries individuelles 100 % végétales faites à Montréal : chocolat et framboise, pistache et fleur d\'oranger, passion et coco. Cueillette le samedi.'],
    body: [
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
    ].join(''),
  },
];

function setupPages() {
  for (const p of PAGES) {
    const found = gql(`query($q: String!) { pages(first: 1, query: $q) { nodes { id handle } } }`, { q: `handle:${p.handle}` })
      .pages.nodes.find((n) => n.handle === p.handle);
    if (found) { console.log(`  = page ${p.handle}`); continue; }
    const data = gql(
      `mutation($page: PageCreateInput!) { pageCreate(page: $page) { page { id } userErrors { field message code } } }`,
      { page: {
        title: p.title, handle: p.handle, body: p.body, isPublished: true, templateSuffix: p.templateSuffix,
        metafields: p.seo ? [
          { namespace: 'global', key: 'title_tag', type: 'single_line_text_field', value: p.seo[0] },
          { namespace: 'global', key: 'description_tag', type: 'multi_line_text_field', value: p.seo[1] },
        ] : undefined,
      } },
      { mutation: true },
    );
    check(data.pageCreate, `page ${p.handle}`);
    console.log(`  + page ${p.handle}`);
  }
}

// 6. Menus (en-tête et pied de page). Leur titre s'affiche aux clients dans le pied de page.
// Les textes légaux n'y sont pas : le pied de page les affiche tout seul (bloc « Liste des politiques »).
function setupMenus() {
  const data = gql(`{
    menus(first: 20) { nodes { id handle } }
    particuliers: collections(first: 1, query: "handle:particuliers") { nodes { id } }
    pros: collections(first: 1, query: "handle:pros") { nodes { id } }
    contact: pages(first: 1, query: "handle:contact") { nodes { id } }
    prosPage: pages(first: 1, query: "handle:pros") { nodes { id } }
    pages(first: 50) { nodes { id handle } }
  }`);
  const page = (handle, title) => {
    const found = data.pages.nodes.find((n) => n.handle === handle);
    return found ? [{ title, type: 'PAGE', resourceId: found.id }] : [];
  };
  const menu = (handle) => data.menus.nodes.find((m) => m.handle === handle);
  const contact = data.contact.nodes[0];
  const contactItem = contact ? [{ title: 'Contact', type: 'PAGE', resourceId: contact.id }] : [];
  const menus = [
    {
      handle: 'main-menu', title: 'La boutique',
      items: [
        { title: 'Nos pâtisseries', type: 'COLLECTION', resourceId: data.particuliers.nodes[0].id },
        ...page('ou-nous-trouver', 'Où nous trouver'),
        ...page('notre-histoire', 'Notre histoire'),
        data.prosPage.nodes[0]
          ? { title: 'Pros', type: 'PAGE', resourceId: data.prosPage.nodes[0].id }
          : { title: 'Pros', type: 'COLLECTION', resourceId: data.pros.nodes[0].id },
        ...page('faq', 'FAQ'),
      ],
    },
    {
      handle: 'footer', title: 'Infos pratiques',
      items: [
        ...page('faq', 'Questions fréquentes'),
        ...contactItem,
        ...page('ou-nous-trouver', 'Où nous trouver'),
        ...page('patisseries-veganes-montreal', 'Pâtisseries véganes à Montréal'),
        { title: 'Recherche', type: 'SEARCH' },
      ],
    },
  ];
  for (const m of menus) {
    const existing = menu(m.handle);
    if (!existing) { console.warn(`  ! menu ${m.handle} introuvable`); continue; }
    const res = gql(
      `mutation($id: ID!, $title: String!, $handle: String!, $items: [MenuItemUpdateInput!]!) { menuUpdate(id: $id, title: $title, handle: $handle, items: $items) { menu { handle } userErrors { field message } } }`,
      { id: existing.id, title: m.title, handle: m.handle, items: m.items },
      { mutation: true },
    );
    check(res.menuUpdate, `menu ${m.handle}`);
    console.log(`  ~ menu ${m.handle}`);
  }
}

module.exports = { gql, check, onlineStorePublicationId, setupPages, setupMenus, STORE };

if (require.main === module) {
  console.log(`Boutique : ${STORE}`);
  console.log('Métachamps produit');
  setupDefinitions();
  const publicationId = onlineStorePublicationId();
  console.log('Collections');
  setupCollections(publicationId);
  console.log('Pâtisseries');
  setupProducts(publicationId);
  console.log('Pages');
  setupPages();
  console.log('Menus');
  setupMenus();
  console.log('Terminé.');
}
