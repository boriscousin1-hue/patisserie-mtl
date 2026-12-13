// Génère docs/produits-exemple.csv (format d'import de produits Shopify).
// Usage : node scripts/make-produits-csv.js
// Les prix sont PROVISOIRES et les ingrédients, allergènes et conservation restent à fournir :
// Claude n'invente pas d'information de sécurité alimentaire.
const fs = require('fs');
const path = require('path');

const headers = [
  'Title', 'URL handle', 'Description', 'Vendor', 'Type', 'Tags', 'Published on online store', 'Status',
  'SKU', 'Option1 name', 'Option1 value', 'Price', 'Charge tax', 'Requires shipping',
  'SEO title', 'SEO description',
  'Accroche (product.metafields.custom.accroche)',
  'Ingrédients (product.metafields.custom.ingredients)',
  'Allergènes (product.metafields.custom.allergenes)',
  'Conservation (product.metafields.custom.conservation)',
  'Cuisson (product.metafields.custom.cuisson)',
  'Portions (product.metafields.custom.portions)',
  '100 % végétal (product.metafields.custom.vegetal)',
];

const PRIX_PROVISOIRE = '9.00';
const A_REMPLACER_INGR = '[À REMPLACER : liste complète des ingrédients]';
const A_REMPLACER_CONS = '[À REMPLACER : conservation et durée]';
const A_REMPLACER_SERV = '[À REMPLACER : décongélation et service, pour les pros]';
const PRECOMMANDE = '<p>Pâtisserie individuelle, sur précommande : commandez avant mercredi minuit pour la fournée du samedi.</p>';

// Les compositions viennent des croquis de Boris (11/12/2026). Noms descriptifs, à remplacer s'il en trouve d'autres.
const products = [
  {
    title: 'Pomme, gingembre, vanille', handle: 'pomme-gingembre-vanille', sku: 'IND-POMME-GINGEMBRE',
    accroche: 'Crème vanille, cœur de compotée pomme-gingembre.',
    description: '<p>Une crème à la vanille et, au cœur, une compotée de pomme au gingembre.</p>',
  },
  {
    title: 'Passion, coco, citron vert', handle: 'passion-coco-citron-vert', sku: 'IND-PASSION-COCO',
    accroche: 'Crème coco au citron vert, cœur passion.',
    description: '<p>Une crème coco relevée de citron vert et, au cœur, du fruit de la passion.</p>',
  },
  {
    title: "Pistache, fleur d'oranger", handle: 'pistache-fleur-d-oranger', sku: 'IND-PISTACHE-ORANGER',
    accroche: "Crème fleur d'oranger, cœur praliné pistache.",
    description: "<p>Une crème à la fleur d'oranger et, au cœur, un praliné pistache.</p>",
  },
  {
    title: 'Chocolat noir, framboise', handle: 'chocolat-noir-framboise', sku: 'IND-CHOCOLAT-FRAMBOISE',
    accroche: 'Ganache chocolat noir, cœur confit de framboise.',
    description: '<p>Une ganache au chocolat noir et, au cœur, un confit de framboise.</p>',
  },
  {
    title: 'Tartelette fraise, thé noir', handle: 'tartelette-fraise-the-noir', sku: 'IND-TARTE-FRAISE-THE',
    accroche: 'Fraises pochées au thé noir, crème montée, sésame noir.',
    description: '<p>Une pâte sablée, un biscuit au sésame noir, des fraises pochées au sirop de thé noir, une crème montée au thé noir et des fraises fraîches.</p>',
  },
];

module.exports = { products, PRIX_PROVISOIRE, A_REMPLACER_INGR, A_REMPLACER_CONS, A_REMPLACER_SERV, PRECOMMANDE };

if (require.main === module) {
const rows = products.map((p) => [
  p.title, p.handle, p.description + PRECOMMANDE, '', 'Pâtisserie individuelle', 'particuliers, pros, individuels',
  'TRUE', 'active',
  p.sku, 'Title', 'Default Title', PRIX_PROVISOIRE,
  'TRUE', 'TRUE',
  `${p.title} : pâtisserie à Montréal`,
  `${p.accroche} Pâtisserie individuelle faite à Montréal, précommande avant mercredi minuit pour le samedi.`,
  p.accroche, A_REMPLACER_INGR, '', A_REMPLACER_CONS, A_REMPLACER_SERV, '1', 'TRUE',
]);

const cell = (value) => (/[",\n;]/.test(value) ? '"' + value.replace(/"/g, '""') + '"' : value);
const csv = [headers, ...rows].map((r) => r.map(cell).join(',')).join('\n') + '\n';
fs.writeFileSync(path.join(__dirname, '..', 'docs', 'produits-exemple.csv'), csv);
console.log(`docs/produits-exemple.csv : ${rows.length} produits`);
}
