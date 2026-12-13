// Illustrations PROVISOIRES des pâtisseries (vues en coupe, d'après les croquis de Boris).
// Servent uniquement à voir le rendu du site avant les vraies photos. À retirer avant le lancement.
// Usage : node scripts/illustrations-provisoires.js  →  docs/illustrations-provisoires/*.svg
const fs = require('fs');
const path = require('path');

const OUT = path.join(__dirname, '..', 'docs', 'illustrations-provisoires');
const BG = '#F1E8DC';
const PLATE = '#FCFCFA';
const INK = '#1E3B30';

// Graine pseudo-aléatoire : mêmes dessins à chaque exécution.
function rng(seed) {
  let s = seed;
  return () => ((s = (s * 16807) % 2147483647) / 2147483647);
}

function specks(r, { cx, cy, rx, ry, n, color, w = 6, h = 2.4, clipId }) {
  let out = `<g clip-path="url(#${clipId})">`;
  for (let i = 0; i < n; i++) {
    const a = r() * Math.PI * 2;
    const d = Math.sqrt(r());
    const x = cx + Math.cos(a) * rx * d;
    const y = cy + Math.sin(a) * ry * d;
    out += `<rect x="${x.toFixed(1)}" y="${y.toFixed(1)}" width="${w}" height="${h}" rx="1" fill="${color}" transform="rotate(${Math.round(r() * 180)} ${x.toFixed(1)} ${y.toFixed(1)})"/>`;
  }
  return out + '</g>';
}

function frame(body) {
  return `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 1024 1024" width="1024" height="1024">
  <rect width="1024" height="1024" fill="${BG}"/>
  <ellipse cx="512" cy="780" rx="380" ry="92" fill="#000" opacity="0.06"/>
  <ellipse cx="512" cy="760" rx="380" ry="92" fill="${PLATE}" stroke="#E4DBCD" stroke-width="3"/>
  <ellipse cx="512" cy="752" rx="300" ry="64" fill="none" stroke="#EDE6DA" stroke-width="2"/>
  ${body}
</svg>`;
}

// Dôme vu en coupe : enveloppe de crème, insert au cœur, décor au sommet.
function dome({ seed, cream, creamEdge, core, coreEdge, speck, topping }) {
  const r = rng(seed);
  const clip = `dome${seed}`;
  const d = 'M232 742 C232 470 362 352 512 352 C662 352 792 470 792 742 Z';
  return frame(`
  <defs><clipPath id="${clip}"><path d="${d}"/></clipPath></defs>
  <path d="${d}" fill="${cream}" stroke="${creamEdge}" stroke-width="4"/>
  ${speck ? specks(r, { cx: 512, cy: 560, rx: 270, ry: 190, n: speck.n, color: speck.color, clipId: clip }) : ''}
  <ellipse cx="512" cy="600" rx="150" ry="118" fill="${core}" stroke="${coreEdge}" stroke-width="4"/>
  ${topping(r)}`);
}

const illustrations = {
  'pomme-gingembre-vanille': dome({
    seed: 11, cream: '#F4ECD8', creamEdge: '#E3D6B8', core: '#E9B949', coreEdge: '#C99A2E',
    speck: { n: 70, color: '#2A2118' },
    topping: () => [0, 1, 2, 3, 4].map((i) =>
      `<path d="M${430 + i * 34} 360 q 30 -70 70 -40" fill="none" stroke="#E6C25A" stroke-width="14" stroke-linecap="round" opacity="${0.75 + i * 0.05}"/>`).join(''),
  }),
  'passion-coco-citron-vert': dome({
    seed: 23, cream: '#FBF8F1', creamEdge: '#E7E0D2', core: '#F2A516', coreEdge: '#CF8606',
    speck: { n: 45, color: '#6FAE3A' },
    topping: (r) => `<ellipse cx="512" cy="356" rx="88" ry="26" fill="#F2A516" stroke="#CF8606" stroke-width="3"/>`
      + Array.from({ length: 9 }, () => `<circle cx="${(462 + r() * 100).toFixed(0)}" cy="${(346 + r() * 20).toFixed(0)}" r="4" fill="#2A2118"/>`).join('')
      + Array.from({ length: 10 }, () => `<rect x="${(400 + r() * 230).toFixed(0)}" y="${(372 + r() * 30).toFixed(0)}" width="16" height="4" rx="2" fill="#6FAE3A" transform="rotate(${Math.round(r() * 180)} 512 380)"/>`).join(''),
  }),
  'pistache-fleur-d-oranger': dome({
    seed: 37, cream: '#FBF1E6', creamEdge: '#EADBC8', core: '#8FA65A', coreEdge: '#6E8540',
    speck: null,
    topping: (r) => `<circle cx="512" cy="350" r="34" fill="#8FA65A" stroke="#6E8540" stroke-width="3"/>`
      + Array.from({ length: 9 }, (_, i) => {
        const a = (i / 9) * Math.PI * 2;
        return `<ellipse cx="${(512 + Math.cos(a) * 120).toFixed(0)}" cy="${(390 + Math.sin(a) * 22).toFixed(0)}" rx="13" ry="8" fill="#A9C26A" stroke="#7E9548" stroke-width="2" transform="rotate(${Math.round(r() * 90)} ${(512 + Math.cos(a) * 120).toFixed(0)} ${(390 + Math.sin(a) * 22).toFixed(0)})"/>`;
      }).join(''),
  }),
  'chocolat-noir-framboise': dome({
    seed: 41, cream: '#3B2216', creamEdge: '#26150D', core: '#C2183A', coreEdge: '#8E0F28',
    speck: null,
    topping: () => [[452, 350], [512, 330], [572, 350], [482, 300], [542, 300]].map(([x, y]) =>
      `<circle cx="${x}" cy="${y}" r="34" fill="#4A2C1D" stroke="#26150D" stroke-width="4"/><circle cx="${x}" cy="${y}" r="16" fill="none" stroke="#2E1A10" stroke-width="3"/>`).join('')
      + '<circle cx="512" cy="270" r="22" fill="#D3264A" stroke="#8E0F28" stroke-width="3"/>',
  }),
};

// Tartelette vue en coupe : pâte sablée, biscuit sésame noir, fraises pochées, crème au thé, fraises fraîches.
{
  const r = rng(53);
  const strawberries = Array.from({ length: 5 }, (_, i) => {
    const x = 300 + i * 58;
    return `<path d="M${x} 560 q 28 -70 56 0 z" fill="#D3263F" stroke="#9C1328" stroke-width="3"/>`
      + Array.from({ length: 4 }, () => `<circle cx="${(x + 14 + r() * 28).toFixed(0)}" cy="${(530 + r() * 24).toFixed(0)}" r="2.5" fill="#F6D86B"/>`).join('');
  }).join('');
  illustrations['tartelette-fraise-the-noir'] = frame(`
  <defs><clipPath id="cream"><path d="M512 560 C 560 470 700 470 742 560 Z"/></clipPath></defs>
  <path d="M262 560 L762 560 L742 700 L282 700 Z" fill="#C8914A" stroke="#9E6B2C" stroke-width="4"/>
  <rect x="296" y="640" width="432" height="44" fill="#2B2B2B"/>
  <rect x="296" y="606" width="432" height="34" fill="#C62D42"/>
  <rect x="296" y="578" width="432" height="28" fill="#EDE3D3"/>
  <path d="M512 560 C 560 470 700 470 742 560 Z" fill="#EDE3D3" stroke="#D8CBB5" stroke-width="3"/>
  ${specks(r, { cx: 627, cy: 530, rx: 110, ry: 40, n: 25, color: '#2A2118', w: 5, h: 2, clipId: 'cream' })}
  ${strawberries}`);
}

fs.mkdirSync(OUT, { recursive: true });
for (const [handle, svg] of Object.entries(illustrations)) {
  fs.writeFileSync(path.join(OUT, `${handle}.svg`), svg);
  console.log('OK', handle);
}
module.exports = { OUT };
