// Envoie les illustrations PROVISOIRES (docs/illustrations-provisoires/*.png) sur les fiches produits
// de la boutique de TEST, seulement pour les produits qui n'ont encore aucune image.
// Ne jamais lancer sur la vraie boutique : ce ne sont pas des photos des produits.
// Usage : node scripts/illustrations-boutique.js            (ajoute)
//         node scripts/illustrations-boutique.js --retirer  (supprime les illustrations provisoires)
const fs = require('fs');
const path = require('path');
const { gql, check, STORE } = require('./configurer-boutique');

const DIR = path.join(__dirname, '..', 'docs', 'illustrations-provisoires');
const ALT_PREFIX = 'Illustration provisoire';

if (!STORE.includes('-dev.')) {
  console.error(`Refusé : ${STORE} n'est pas la boutique de test.`);
  process.exit(1);
}

async function upload(file) {
  const bytes = fs.readFileSync(file);
  const filename = path.basename(file);
  const staged = gql(
    `mutation($input: [StagedUploadInput!]!) { stagedUploadsCreate(input: $input) { stagedTargets { url resourceUrl parameters { name value } } userErrors { field message } } }`,
    { input: [{ filename, mimeType: 'image/png', resource: 'PRODUCT_IMAGE', httpMethod: 'POST', fileSize: String(bytes.length) }] },
    { mutation: true },
  ).stagedUploadsCreate;
  check(staged, `envoi ${filename}`);
  const target = staged.stagedTargets[0];
  const form = new FormData();
  for (const p of target.parameters) form.append(p.name, p.value);
  form.append('file', new Blob([bytes], { type: 'image/png' }), filename);
  const res = await fetch(target.url, { method: 'POST', body: form });
  if (!res.ok) throw new Error(`Téléversement ${filename} : HTTP ${res.status} ${await res.text()}`);
  return target.resourceUrl;
}

(async () => {
  const retirer = process.argv.includes('--retirer');
  for (const file of fs.readdirSync(DIR).filter((f) => f.endsWith('.png'))) {
    const handle = file.replace('.png', '');
    const product = gql(
      `query($q: String!) { products(first: 1, query: $q) { nodes { id handle title media(first: 20) { nodes { id alt } } } } }`,
      { q: `handle:${handle}` },
    ).products.nodes.find((n) => n.handle === handle);
    if (!product) { console.warn(`  ! produit ${handle} introuvable`); continue; }

    const provisoires = product.media.nodes.filter((m) => (m.alt || '').startsWith(ALT_PREFIX));
    if (retirer) {
      if (provisoires.length) {
        const data = gql(
          `mutation($productId: ID!, $mediaIds: [ID!]!) { productDeleteMedia(productId: $productId, mediaIds: $mediaIds) { deletedMediaIds mediaUserErrors { field message } } }`,
          { productId: product.id, mediaIds: provisoires.map((m) => m.id) },
          { mutation: true },
        );
        if (data.productDeleteMedia.mediaUserErrors.length) throw new Error(JSON.stringify(data.productDeleteMedia.mediaUserErrors));
        console.log(`  - ${handle}`);
      }
      continue;
    }
    if (product.media.nodes.length) { console.log(`  = ${handle} a déjà une image`); continue; }

    const url = await upload(path.join(DIR, file));
    const data = gql(
      `mutation($product: ProductUpdateInput!, $media: [CreateMediaInput!]) { productUpdate(product: $product, media: $media) { product { id } userErrors { field message } } }`,
      { product: { id: product.id }, media: [{ originalSource: url, mediaContentType: 'IMAGE', alt: `${ALT_PREFIX} : ${product.title}` }] },
      { mutation: true },
    );
    check(data.productUpdate, `image ${handle}`);
    console.log(`  + ${handle}`);
  }
})().catch((e) => { console.error(e.message); process.exit(1); });
