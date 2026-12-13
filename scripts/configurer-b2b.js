// Configure le B2B de la boutique (API Admin) : catalogue « Pros », prix de gros, quantités par boîte,
// prix dégressif, paiement à terme, et une entreprise d'EXEMPLE pour tester l'espace pro.
// Toutes les valeurs ci-dessous sont PROVISOIRES : à remplacer par les vraies conditions de Boris.
// On peut le relancer sans risque.
//
// Prérequis : shopify store auth (portées write_products, write_publications, write_customers).
// Usage : node scripts/configurer-b2b.js [<boutique>.myshopify.com] [--sans-exemple]
//   --sans-exemple : ne crée pas l'entreprise d'exemple (à utiliser sur la vraie boutique).
const storeArg = process.argv.slice(2).find((a) => !a.startsWith('--'));
process.env.PM_STORE = storeArg || process.env.PM_STORE || '';
const SANS_EXEMPLE = process.argv.includes('--sans-exemple');
const { gql, check, STORE } = require('./configurer-boutique');

const B2B = {
  catalogTitle: 'Pros',
  priceListName: 'Prix pros',
  remisePourcent: 30, // [À REMPLACER] remise de gros par rapport au prix public
  boite: 6, // [À REMPLACER] vente par boîtes de 6 : minimum 6, puis de 6 en 6
  palier: { quantite: 24, remiseSupplementaire: 0.5 }, // [À REMPLACER] dès 24 : 0,50 $ de moins par pièce
  termesPaiement: 'Net 30', // [À REMPLACER] 15 ou 30 jours, voir le brief
  exemple: {
    nom: 'Café exemple (test)',
    lieu: 'Café exemple — Plateau',
    contact: { firstName: 'Contact', lastName: 'Exemple', email: 'cafe-exemple@example.com', locale: 'fr' },
    adresse: { address1: '123 rue Exemple', city: 'Montréal', zoneCode: 'QC', zip: 'H2J 1A1', countryCode: 'CA', recipient: 'Café exemple' },
  },
};

const money = (n) => ({ amount: n.toFixed(2), currencyCode: 'CAD' });

function findCompany() {
  return gql(`query($q: String!) { companies(first: 5, query: $q) { nodes { id name locations(first: 5) { nodes { id name } } } } }`, { q: `name:"${B2B.exemple.nom}"` })
    .companies.nodes.find((c) => c.name === B2B.exemple.nom);
}

function paymentTermsId() {
  const t = gql(`{ paymentTermsTemplates { id name paymentTermsType dueInDays } }`).paymentTermsTemplates;
  const found = t.find((x) => x.name === B2B.termesPaiement);
  if (!found) throw new Error(`Termes « ${B2B.termesPaiement} » introuvables : ${t.map((x) => x.name).join(', ')}`);
  return found.id;
}

function setupCompany() {
  let company = findCompany();
  if (company) {
    console.log(`  = entreprise ${company.name}`);
    return company.locations.nodes[0].id;
  }
  const data = gql(
    `mutation($input: CompanyCreateInput!) { companyCreate(input: $input) { company { id locations(first: 1) { nodes { id } } } userErrors { field message code } } }`,
    {
      input: {
        company: { name: B2B.exemple.nom, note: "Entreprise d'exemple créée par Claude pour tester l'espace pro. À supprimer avant le lancement." },
        companyContact: B2B.exemple.contact,
        companyLocation: {
          name: B2B.exemple.lieu,
          locale: 'fr',
          shippingAddress: B2B.exemple.adresse,
          billingSameAsShipping: true,
          buyerExperienceConfiguration: { paymentTermsTemplateId: paymentTermsId(), checkoutToDraft: false, editableShippingAddress: false },
        },
      },
    },
    { mutation: true },
  );
  check(data.companyCreate, 'entreprise');
  console.log(`  + entreprise ${B2B.exemple.nom}`);
  return data.companyCreate.company.locations.nodes[0].id;
}

// Sur le forfait Basic, un catalogue ne peut pas être rattaché directement à une entreprise (réservé à Plus) :
// on passe par un marché « Pros » qui s'applique à toutes les entreprises clientes, et le catalogue vise ce marché.
function setupMarket() {
  const existing = gql(`{ markets(first: 50) { nodes { id name } } }`).markets.nodes.find((m) => m.name === B2B.catalogTitle);
  if (existing) { console.log(`  = marché ${B2B.catalogTitle}`); return existing.id; }
  const data = gql(
    `mutation($input: MarketCreateInput!) { marketCreate(input: $input) { market { id } userErrors { field message code } } }`,
    { input: { name: B2B.catalogTitle, status: 'ACTIVE', conditions: { companyLocationsCondition: { applicationLevel: 'ALL' } } } },
    { mutation: true },
  );
  check(data.marketCreate, 'marché');
  console.log(`  + marché ${B2B.catalogTitle} (toutes les entreprises)`);
  return data.marketCreate.market.id;
}

function setupCatalog(marketId) {
  const existing = gql(`{ catalogs(first: 50, type: MARKET) { nodes { id title priceList { id } } } }`)
    .catalogs.nodes.find((c) => c.title === B2B.catalogTitle);
  if (existing && existing.priceList) {
    console.log(`  = catalogue ${B2B.catalogTitle}`);
    return existing.priceList.id;
  }
  const cat = gql(
    `mutation($input: CatalogCreateInput!) { catalogCreate(input: $input) { catalog { id } userErrors { field message code } } }`,
    { input: { title: B2B.catalogTitle, status: 'ACTIVE', context: { marketIds: [marketId] } } },
    { mutation: true },
  );
  check(cat.catalogCreate, 'catalogue');
  const catalogId = cat.catalogCreate.catalog.id;

  const pub = gql(
    `mutation($input: PublicationCreateInput!) { publicationCreate(input: $input) { publication { id } userErrors { field message } } }`,
    { input: { catalogId, defaultState: 'ALL_PRODUCTS', autoPublish: true } },
    { mutation: true },
  );
  check(pub.publicationCreate, 'publication du catalogue');

  const pl = gql(
    `mutation($input: PriceListCreateInput!) { priceListCreate(input: $input) { priceList { id } userErrors { field message code } } }`,
    { input: { name: B2B.priceListName, currency: 'CAD', catalogId, parent: { adjustment: { type: 'PERCENTAGE_DECREASE', value: B2B.remisePourcent } } } },
    { mutation: true },
  );
  check(pl.priceListCreate, 'liste de prix');
  console.log(`  + catalogue ${B2B.catalogTitle} (−${B2B.remisePourcent} %)`);
  return pl.priceListCreate.priceList.id;
}

function setupQuantities(priceListId) {
  const products = gql(`{ products(first: 50, query: "tag:pros") { nodes { handle variants(first: 10) { nodes { id price } } } } }`).products.nodes;
  const rules = [];
  const breaks = [];
  const prices = [];
  for (const p of products) {
    for (const v of p.variants.nodes) {
      rules.push({ variantId: v.id, minimum: B2B.boite, increment: B2B.boite });
      const pro = Number(v.price) * (1 - B2B.remisePourcent / 100);
      // Le palier exige un prix fixe dans la liste de prix (pas seulement le pourcentage).
      prices.push({ variantId: v.id, price: money(pro) });
      breaks.push({ variantId: v.id, minimumQuantity: B2B.palier.quantite, price: money(pro - B2B.palier.remiseSupplementaire) });
    }
  }
  // Remplace les règles existantes de ces variantes, puis ajoute les nouvelles.
  const ids = rules.map((r) => r.variantId);
  const data = gql(
    `mutation($id: ID!, $input: QuantityPricingByVariantUpdateInput!) { quantityPricingByVariantUpdate(priceListId: $id, input: $input) { userErrors { field message code } } }`,
    {
      id: priceListId,
      input: {
        quantityRulesToDeleteByVariantId: ids,
        quantityPriceBreaksToDeleteByVariantId: ids,
        quantityPriceBreaksToDelete: [],
        pricesToAdd: [],
        pricesToDeleteByVariantId: ids,
        quantityRulesToAdd: [],
        quantityPriceBreaksToAdd: [],
      },
    },
    { mutation: true },
  );
  check(data.quantityPricingByVariantUpdate, 'nettoyage des règles');
  const add = gql(
    `mutation($id: ID!, $input: QuantityPricingByVariantUpdateInput!) { quantityPricingByVariantUpdate(priceListId: $id, input: $input) { userErrors { field message code } } }`,
    {
      id: priceListId,
      input: {
        quantityRulesToAdd: rules,
        quantityPriceBreaksToAdd: breaks,
        quantityPriceBreaksToDelete: [],
        quantityRulesToDeleteByVariantId: [],
        pricesToAdd: prices,
        pricesToDeleteByVariantId: [],
      },
    },
    { mutation: true },
  );
  check(add.quantityPricingByVariantUpdate, 'règles de quantité');
  console.log(`  + ${rules.length} produits : par ${B2B.boite}, palier dès ${B2B.palier.quantite}`);
}

console.log(`Boutique : ${STORE} — B2B`);
if (SANS_EXEMPLE) console.log("Entreprise d'exemple : ignorée (--sans-exemple)");
else setupCompany();
const priceListId = setupCatalog(setupMarket());
setupQuantities(priceListId);
console.log('Terminé.');
