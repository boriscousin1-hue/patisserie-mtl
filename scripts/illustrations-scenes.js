// Illustrations PROVISOIRES des pages (accueil, carte, histoire, pros, où nous trouver), dans le style des dessins
// de pâtisseries de scripts/illustrations-provisoires.js. À remplacer par de vraies photos avant le lancement.
// Usage : node scripts/illustrations-scenes.js  →  docs/illustrations-provisoires/scene-*.svg
const fs = require('fs');
const path = require('path');

const DIR = path.join(__dirname, '..', 'docs', 'illustrations-provisoires');
const INK = '#1E3B30';
const CREAM = '#F1E8DC';
const SAGE = '#DDE5DC';
const MAPLE = '#B8742A';
const PASTRIES = ['chocolat-noir-framboise', 'pistache-fleur-d-oranger', 'passion-coco-citron-vert', 'pomme-gingembre-vanille', 'tartelette-fraise-the-noir'];

// Contenu d'un dessin de pâtisserie sans son fond, avec des identifiants uniques.
function pastry(name, uid) {
  const svg = fs.readFileSync(path.join(DIR, `${name}.svg`), 'utf8');
  let inner = svg.slice(svg.indexOf('>', svg.indexOf('<rect')) + 1, svg.lastIndexOf('</svg>'));
  inner = inner.replace(/id="([^"]+)"/g, `id="$1-${uid}"`).replace(/url\(#([^)]+)\)/g, `url(#$1-${uid})`);
  return inner;
}
// Pâtisserie centrée en (x, y) ; s = échelle (1 = 1024 px de large).
let uidCounter = 0;
const place = (name, x, y, s) => `<g transform="translate(${x} ${y}) scale(${s}) translate(-512 -600)">${pastry(name, ++uidCounter)}</g>`;

function rng(seed) {
  let s = seed;
  return () => ((s = (s * 16807) % 2147483647) / 2147483647);
}

// Petits ingrédients
const raspberry = (x, y, r = 22) => {
  let g = `<g transform="translate(${x} ${y})"><circle r="${r}" fill="#C2183A"/>`;
  for (const [dx, dy] of [[-0.4, -0.35], [0.35, -0.4], [0, 0.1], [-0.45, 0.35], [0.4, 0.3], [0, -0.6], [0, 0.6]]) g += `<circle cx="${dx * r}" cy="${dy * r}" r="${r * 0.32}" fill="#D8274A" stroke="#8E0F28" stroke-width="1.5"/>`;
  return g + '</g>';
};
const pistachio = (x, y, a) => `<g transform="translate(${x} ${y}) rotate(${a})"><ellipse rx="22" ry="13" fill="#A9C26A" stroke="#6E8540" stroke-width="3"/><ellipse rx="9" ry="5" cx="-4" fill="#C8D98E"/></g>`;
const strawberry = (x, y, a) => `<g transform="translate(${x} ${y}) rotate(${a})"><path d="M0 34 C-30 14 -30 -18 0 -20 C30 -18 30 14 0 34 Z" fill="#D9343F" stroke="#A21D2A" stroke-width="3"/>${[[-9, -4], [8, -6], [0, 8], [-10, 12], [10, 12], [0, -10]].map(([dx, dy]) => `<ellipse cx="${dx}" cy="${dy}" rx="2" ry="3" fill="#F6D36B"/>`).join('')}<path d="M-16 -20 L-6 -14 L0 -26 L6 -14 L16 -20 L10 -10 L-10 -10 Z" fill="#5E9A3A"/></g>`;
const limeSlice = (x, y) => `<g transform="translate(${x} ${y})"><circle r="30" fill="#6FAE3A"/><circle r="25" fill="#D7EBA0"/>${Array.from({ length: 8 }, (_, i) => `<line x1="0" y1="0" x2="${(Math.cos(i * Math.PI / 4) * 23).toFixed(1)}" y2="${(Math.sin(i * Math.PI / 4) * 23).toFixed(1)}" stroke="#A8CC5E" stroke-width="3"/>`).join('')}</g>`;
const vanilla = (x, y, a) => `<g transform="translate(${x} ${y}) rotate(${a})"><path d="M-70 0 C-30 -10 30 -10 70 4" fill="none" stroke="#3A2416" stroke-width="9" stroke-linecap="round"/></g>`;
const teaLeaf = (x, y, a) => `<g transform="translate(${x} ${y}) rotate(${a})"><path d="M-22 0 C-8 -14 14 -12 24 0 C14 12 -8 14 -22 0 Z" fill="#4C6B3C"/><path d="M-20 0 L22 0" stroke="#2F4A26" stroke-width="2"/></g>`;
const blossom = (x, y) => `<g transform="translate(${x} ${y})">${Array.from({ length: 5 }, (_, i) => `<ellipse rx="9" ry="17" cy="-14" fill="#FFFDF6" stroke="#E6DCC6" stroke-width="2" transform="rotate(${i * 72})"/>`).join('')}<circle r="6" fill="#F2C14E"/></g>`;
const passionHalf = (x, y) => `<g transform="translate(${x} ${y})"><circle r="30" fill="#6B2E4A"/><circle r="24" fill="#F2A516"/>${[[-8, -6], [6, -10], [10, 6], [-6, 10], [0, 0], [-12, 4]].map(([dx, dy]) => `<circle cx="${dx}" cy="${dy}" r="3.5" fill="#2A2118"/>`).join('')}</g>`;
const choco = (x, y, a) => `<g transform="translate(${x} ${y}) rotate(${a})"><rect x="-26" y="-18" width="52" height="36" rx="3" fill="#3B2216"/><line x1="0" y1="-18" x2="0" y2="18" stroke="#26150D" stroke-width="3"/><line x1="-26" y1="0" x2="26" y2="0" stroke="#26150D" stroke-width="3"/></g>`;

function svg(w, h, bg, body) {
  return `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 ${w} ${h}" width="${w}" height="${h}"><rect width="${w}" height="${h}" fill="${bg}"/>${body}</svg>`;
}

// 1. Accueil (fond de la grande bannière) : motif de pâtisseries et d'ingrédients, lisible quel que soit le recadrage.
function hero() {
  const W = 2400, H = 1350, r = rng(7);
  const items = [];
  const cols = 8, rows = 5, cw = W / cols, ch = H / rows;
  const smalls = [
    (x, y) => raspberry(x, y), (x, y) => pistachio(x, y, r() * 180), (x, y) => strawberry(x, y, r() * 60 - 30),
    (x, y) => limeSlice(x, y), (x, y) => vanilla(x, y, r() * 180), (x, y) => teaLeaf(x, y, r() * 180),
    (x, y) => blossom(x, y), (x, y) => passionHalf(x, y), (x, y) => choco(x, y, r() * 90),
  ];
  let p = 0;
  for (let row = 0; row < rows; row++) {
    for (let col = 0; col < cols; col++) {
      const x = cw * (col + 0.5) + (r() - 0.5) * cw * 0.35 + (row % 2 ? cw / 2 : 0) - cw / 4;
      const y = ch * (row + 0.5) + (r() - 0.5) * ch * 0.3;
      if ((row + col) % 3 === 0) items.push(place(PASTRIES[p++ % PASTRIES.length], x, y, 0.27));
      else items.push(smalls[Math.floor(r() * smalls.length)](x, y));
    }
  }
  return svg(W, H, SAGE, items.join(''));
}

// 2. Carte de la semaine (portrait 4:5) : trois pâtisseries en quinconce.
function carte() {
  return svg(1200, 1500, CREAM, [
    place('tartelette-fraise-the-noir', 380, 400, 0.62),
    place('chocolat-noir-framboise', 820, 760, 0.62),
    place('pistache-fleur-d-oranger', 400, 1150, 0.62),
    raspberry(960, 330, 30), raspberry(1010, 390, 26), strawberry(170, 760, 20), pistachio(860, 1250, 40), pistachio(930, 1210, 110), blossom(1000, 1120),
  ].join(''));
}

// 3. Notre histoire (carré) : le four de la cuisine et la plaque de la fournée.
function histoire() {
  const W = 1200, H = 1200;
  const oven = `
    <rect x="250" y="170" width="700" height="640" rx="28" fill="#2C4A3E"/>
    <rect x="250" y="170" width="700" height="110" rx="28" fill="#24403A"/>
    ${[350, 470, 590, 710, 830].map((x) => `<circle cx="${x}" cy="225" r="24" fill="${CREAM}"/><rect x="${x - 4}" y="203" width="8" height="22" rx="3" fill="#24403A"/>`).join('')}
    <rect x="300" y="320" width="600" height="420" rx="18" fill="#1A2E27"/>
    <rect x="340" y="360" width="520" height="330" rx="12" fill="#F2A516" opacity="0.85"/>
    <rect x="340" y="360" width="520" height="330" rx="12" fill="url(#glow)"/>
    <rect x="360" y="580" width="480" height="12" rx="6" fill="#7A5A2E"/>
    ${[420, 520, 620, 720].map((x) => `<path d="M${x - 40} 580 C${x - 40} 520 ${x - 20} 500 ${x} 500 C${x + 20} 500 ${x + 40} 520 ${x + 40} 580 Z" fill="#3B2216"/>`).join('')}
    <rect x="280" y="760" width="640" height="28" rx="14" fill="#9AA79E"/>`;
  const counter = `<rect x="0" y="880" width="${W}" height="320" fill="#C9A27A"/><rect x="0" y="880" width="${W}" height="22" fill="#B08560"/>`;
  const tray = `<rect x="200" y="940" width="560" height="26" rx="8" fill="#8F9A93"/>`;
  return svg(W, H, CREAM, `<defs><radialGradient id="glow"><stop offset="0" stop-color="#FFE08A" stop-opacity="0.9"/><stop offset="1" stop-color="#F2A516" stop-opacity="0"/></radialGradient></defs>
    ${oven}${counter}${tray}
    ${place('passion-coco-citron-vert', 330, 930, 0.2)}${place('pomme-gingembre-vanille', 480, 930, 0.2)}${place('pistache-fleur-d-oranger', 630, 930, 0.2)}
    <g transform="translate(940 1010) rotate(-20)"><rect x="-130" y="-16" width="260" height="32" rx="16" fill="#E2C49B" stroke="#B08560" stroke-width="3"/><rect x="-175" y="-9" width="50" height="18" rx="9" fill="#B08560"/><rect x="125" y="-9" width="50" height="18" rx="9" fill="#B08560"/></g>
    ${raspberry(860, 1110, 26)}${blossom(1080, 1120)}${vanilla(170, 1100, 10)}`);
}

// 4. Pros (carré) : une boîte de 6, vue de dessus, prête pour la livraison.
function pros() {
  const W = 1200, H = 1200;
  const top = (name, x, y, uid) => {
    // Vue de dessus : disque de la pâtisserie + décor simplifié
    const colors = {
      'chocolat-noir-framboise': ['#3B2216', '#C2183A'], 'pistache-fleur-d-oranger': ['#FBF1E6', '#8FA65A'],
      'passion-coco-citron-vert': ['#FBF8F1', '#F2A516'], 'pomme-gingembre-vanille': ['#F4ECD8', '#E6C25A'],
      'tartelette-fraise-the-noir': ['#E8C79A', '#D9343F'],
    }[name];
    return `<g transform="translate(${x} ${y})"><circle r="128" fill="#FCFCFA"/><circle r="104" fill="${colors[0]}" stroke="#00000022" stroke-width="3"/><circle r="38" fill="${colors[1]}"/><circle r="104" fill="url(#shine${uid})"/></g>`;
  };
  const cells = [[-290, -150], [0, -150], [290, -150], [-290, 150], [0, 150], [290, 150]];
  const names = [...PASTRIES, 'chocolat-noir-framboise'];
  return svg(W, H, INK, `<defs>${cells.map((_, i) => `<radialGradient id="shine${i}" cx="0.35" cy="0.3"><stop offset="0" stop-color="#fff" stop-opacity="0.35"/><stop offset="1" stop-color="#fff" stop-opacity="0"/></radialGradient>`).join('')}</defs>
    <g transform="translate(600 640) rotate(-6)">
      <rect x="-490" y="-330" width="980" height="660" rx="18" fill="#000" opacity="0.18" transform="translate(16 20)"/>
      <rect x="-490" y="-330" width="980" height="660" rx="18" fill="#C9A27A"/>
      <rect x="-460" y="-300" width="920" height="600" rx="10" fill="#B8915F"/>
      <line x1="-460" y1="0" x2="460" y2="0" stroke="#A47E4E" stroke-width="6"/>
      <line x1="-145" y1="-300" x2="-145" y2="300" stroke="#A47E4E" stroke-width="6"/>
      <line x1="145" y1="-300" x2="145" y2="300" stroke="#A47E4E" stroke-width="6"/>
      ${cells.map(([x, y], i) => top(names[i], x, y, i)).join('')}
      <rect x="-490" y="-410" width="980" height="70" rx="12" fill="#D6B48A"/>
    </g>
    <g transform="translate(960 190) rotate(8)"><rect x="-120" y="-50" width="240" height="100" rx="10" fill="${CREAM}"/><text x="0" y="18" text-anchor="middle" font-family="Georgia, serif" font-size="54" fill="${INK}">× 6</text></g>`);
}

// 5. Où nous trouver (paysage) : plan stylisé, fleuve, mont Royal et épingles.
function carte_montreal() {
  const W = 1600, H = 900;
  let streets = '';
  for (let i = -6; i < 22; i++) streets += `<line x1="${i * 90}" y1="0" x2="${i * 90 + 500}" y2="${H}" stroke="#FCFCFA" stroke-width="${i % 4 ? 6 : 14}" opacity="0.9"/>`;
  for (let j = -4; j < 16; j++) streets += `<line x1="0" y1="${j * 80}" x2="${W}" y2="${j * 80 - 420}" stroke="#FCFCFA" stroke-width="${j % 3 ? 6 : 14}" opacity="0.9"/>`;
  const pin = (x, y, c) => `<g transform="translate(${x} ${y})"><path d="M0 0 C-36 -46 -40 -70 -40 -86 A40 40 0 1 1 40 -86 C40 -70 36 -46 0 0 Z" fill="${c}" stroke="#00000033" stroke-width="2"/><circle cy="-86" r="16" fill="${CREAM}"/></g>`;
  // Une seule épingle : pas de faux points de vente.
  const pins = pin(860, 500, MAPLE);
  return svg(W, H, '#E9E4D6', `${streets}
    <ellipse cx="420" cy="250" rx="230" ry="150" fill="#9FB58E"/><ellipse cx="400" cy="240" rx="150" ry="90" fill="#8AA578"/>
    <path d="M0 ${H - 120} C 300 ${H - 220} 700 ${H - 60} 1000 ${H - 150} S 1450 ${H - 260} ${W} ${H - 200} L ${W} ${H} L 0 ${H} Z" fill="#9CC3CF"/>
    ${pins}`);
}

const scenes = { 'scene-accueil': hero(), 'scene-carte': carte(), 'scene-histoire': histoire(), 'scene-pros': pros(), 'scene-ou-nous-trouver': carte_montreal() };
for (const [name, content] of Object.entries(scenes)) {
  fs.writeFileSync(path.join(DIR, `${name}.svg`), content);
  console.log(`  ${name}.svg`);
}
