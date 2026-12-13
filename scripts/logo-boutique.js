// Envoie le logo Lissy Pâtisserie (docs/logo/lissy-logo-*.png, source : docs/logo/logo.html) dans Contenu > Fichiers.
// Le thème les appelle par leur nom (config/settings_data.json : logo, logo_inverse, favicon).
// Usage : node scripts/logo-boutique.js [boutique.myshopify.com]
const fs = require('fs');
const path = require('path');
const storeArg = process.argv.slice(2).find((a) => !a.startsWith('--'));
if (storeArg) process.env.PM_STORE = storeArg;
const { gql, check, STORE } = require('./configurer-boutique');

const DIR = path.join(__dirname, '..', 'docs', 'logo');
const FILES = ['lissy-logo-a.png', 'lissy-logo-a-clair.png', 'lissy-logo-favicon.png'];

(async () => {
  console.log(`Boutique : ${STORE}`);
  for (const file of FILES) {
    const existing = gql(`query($q: String!) { files(first: 5, query: $q) { nodes { id } } }`, { q: `filename:${file}` }).files.nodes;
    if (existing.length) { console.log(`  = ${file}`); continue; }
    const bytes = fs.readFileSync(path.join(DIR, file));
    const staged = gql(
      `mutation($input: [StagedUploadInput!]!) { stagedUploadsCreate(input: $input) { stagedTargets { url resourceUrl parameters { name value } } userErrors { field message } } }`,
      { input: [{ filename: file, mimeType: 'image/png', resource: 'IMAGE', httpMethod: 'POST', fileSize: String(bytes.length) }] },
      { mutation: true },
    ).stagedUploadsCreate;
    check(staged, file);
    const target = staged.stagedTargets[0];
    const form = new FormData();
    for (const p of target.parameters) form.append(p.name, p.value);
    form.append('file', new Blob([bytes], { type: 'image/png' }), file);
    const res = await fetch(target.url, { method: 'POST', body: form });
    if (!res.ok) throw new Error(`${file} : HTTP ${res.status}`);
    const data = gql(
      `mutation($files: [FileCreateInput!]!) { fileCreate(files: $files) { files { id } userErrors { field message } } }`,
      { files: [{ originalSource: target.resourceUrl, contentType: 'IMAGE', filename: file, alt: 'Lissy Pâtisserie' }] },
      { mutation: true },
    );
    check(data.fileCreate, file);
    console.log(`  + ${file}`);
  }
})();
