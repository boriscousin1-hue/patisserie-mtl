// Envoie les illustrations PROVISOIRES (docs/illustrations-provisoires/*.png) dans la boutique de TEST :
// - les pâtisseries sur leur fiche produit, seulement pour les produits qui n'ont encore aucune image ;
// - les scènes (scene-*.png) dans Contenu > Fichiers, où les modèles du thème les appellent
//   (shopify://shop_images/scene-….png) : accueil, carte, histoire, pros, où nous trouver.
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

async function upload(file, resource = 'PRODUCT_IMAGE') {
  const bytes = fs.readFileSync(file);
  const filename = path.basename(file);
  const staged = gql(
    `mutation($input: [StagedUploadInput!]!) { stagedUploadsCreate(input: $input) { stagedTargets { url resourceUrl parameters { name value } } userErrors { field message } } }`,
    { input: [{ filename, mimeType: 'image/png', resource, httpMethod: 'POST', fileSize: String(bytes.length) }] },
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
  // Scènes des pages → Fichiers de la boutique
  for (const file of fs.readdirSync(DIR).filter((f) => f.startsWith('scene-') && f.endsWith('.png'))) {
    const existing = gql(`query($q: String!) { files(first: 5, query: $q) { nodes { id alt } } }`, { q: `filename:${file}` }).files.nodes;
    if (retirer) {
      const ids = existing.filter((n) => (n.alt || '').startsWith(ALT_PREFIX)).map((n) => n.id);
      if (ids.length) {
        check(gql(`mutation($ids: [ID!]!) { fileDelete(fileIds: $ids) { userErrors { field message } } }`, { ids }, { mutation: true }).fileDelete, file);
        console.log(`  - ${file}`);
      }
      continue;
    }
    if (existing.length) { console.log(`  = ${file} déjà dans Fichiers`); continue; }
    const url = await upload(path.join(DIR, file), 'IMAGE');
    const data = gql(
      `mutation($files: [FileCreateInput!]!) { fileCreate(files: $files) { files { id } userErrors { field message } } }`,
      { files: [{ originalSource: url, contentType: 'IMAGE', filename: file, alt: `${ALT_PREFIX} : ${file.replace('scene-', '').replace('.png', '').replace(/-/g, ' ')}` }] },
      { mutation: true },
    );
    check(data.fileCreate, file);
    console.log(`  + ${file}`);
  }

  // Pâtisseries → fiches produits
  for (const file of fs.readdirSync(DIR).filter((f) => f.endsWith('.png') && !f.startsWith('scene-'))) {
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
