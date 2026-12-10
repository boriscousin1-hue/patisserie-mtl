// Insère ou remplace l'espace de noms "pm" (nos clés) dans les fichiers de langue d'Horizon,
// sans réécrire le reste du fichier (ils contiennent des commentaires, donc pas du JSON strict).
//
// Usage : node scripts/locales-pm.js
// Source des traductions : scripts/locales-pm.json  →  { "<fichier>": { ...clés pm... } }
const fs = require('fs');
const path = require('path');

const root = path.join(__dirname, '..');
const source = JSON.parse(fs.readFileSync(path.join(__dirname, 'locales-pm.json'), 'utf8'));

function findBlockEnd(text, openIndex) {
  let depth = 0;
  let inString = false;
  for (let i = openIndex; i < text.length; i++) {
    const ch = text[i];
    if (inString) {
      if (ch === '\\') i++;
      else if (ch === '"') inString = false;
      continue;
    }
    if (ch === '"') inString = true;
    else if (ch === '{') depth++;
    else if (ch === '}' && --depth === 0) return i;
  }
  throw new Error('Accolade fermante introuvable');
}

// Les autres langues d'Horizon reçoivent la version anglaise : Shopify exige les mêmes clés
// dans tous les fichiers (vérification MatchingTranslations de theme check).
const targets = { ...source };
for (const file of fs.readdirSync(path.join(root, 'locales'))) {
  if (targets[file] || !file.endsWith('.json')) continue;
  targets[file] = file.endsWith('.schema.json') ? source['en.default.schema.json'] : source['en.default.json'];
}

for (const [file, keys] of Object.entries(targets)) {
  const full = path.join(root, 'locales', file);
  let text = fs.readFileSync(full, 'utf8');
  const block = JSON.stringify(keys, null, 2).replace(/\n/g, '\n  ');
  const marker = '\n  "pm": {';
  const at = text.indexOf(marker);
  if (at !== -1) {
    const open = at + marker.length - 1;
    const end = findBlockEnd(text, open);
    text = text.slice(0, at) + '\n  "pm": ' + block + text.slice(end + 1);
  } else {
    const last = text.lastIndexOf('}');
    const before = text.slice(0, last).replace(/\s*$/, '');
    text = before + ',\n  "pm": ' + block + '\n}\n';
  }
  fs.writeFileSync(full, text);
  console.log('OK', file);
}
