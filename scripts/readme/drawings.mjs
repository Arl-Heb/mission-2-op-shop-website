// Everything on the drive, drawn as SVG. Buildings stand on the ground line, so y = 0 is the footpath.
export const C = {
  sky: '#8fd6dc', sun: '#fff0b8', hill: '#c8a94e', hillDark: '#b3913f', ink: '#23302f', road: '#4b5358', kerb: '#d9d2c0', path: '#eee3cb',
  green: '#173f35', leaf: '#6fae5b', coral: '#ee4f33', cream: '#fff4dc', pink: '#f4a6a0', mint: '#a5d6b7', lemon: '#f7d774', blue: '#5a9fc7',
  brick: '#b5563f', glass: '#5b7f86', pane: '#d8eef2', sign: '#1f7a4d', fur: '#a8703d',
};

export const n = v => String(Math.round(v * 100) / 100);
export const esc = s => String(s).replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/"/g, '&quot;');
export const box = (x, y, w, h, fill, more = '') => `<rect x="${n(x)}" y="${n(y)}" width="${n(w)}" height="${n(h)}" fill="${fill}" ${more}/>`;
export const shape = (d, fill, more = '') => `<path d="${d}" fill="${fill}" ${more}/>`;
export const line = (d, colour, width, more = '') => `<path d="${d}" fill="none" stroke="${colour}" stroke-width="${width}" ${more}/>`;
export const dot = (x, y, r, fill, more = '') => `<circle cx="${n(x)}" cy="${n(y)}" r="${n(r)}" fill="${fill}" ${more}/>`;
export const text = (x, y, words, size, fill, font = 'plain', more = '') => `<text class="${font}" x="${n(x)}" y="${n(y)}" font-size="${size}" fill="${fill}" ${more}>${esc(words)}</text>`;
export const at = (x, y, inside, more = '') => `<g transform="translate(${n(x)} ${n(y)}) ${more}">${inside}</g>`;
const middle = 'text-anchor="middle"';

// ─── Things you find ──────────────────────────────────────────────────────────
export const FINDS = {
  chair: shape('M-34 0v-8h-6v-34q0-10 10-10V-74q0-12 12-12h36q12 0 12 12v22q10 0 10 10v34h-6v8h-8v-6h-52v6z', '#2f8f86')
    + box(-24, -46, 48, 16, '#4fb3a8', 'rx="6"') + line('M-20 -76h40', '#4fb3a8', 5, 'stroke-linecap="round"'),
  lamp: box(-18, -6, 36, 6, C.ink, 'rx="3"') + box(-3, -70, 6, 66, '#c9962f') + shape('M-26 -66l12 -36h28l12 36z', '#f7b733') + line('M-26 -66h52', C.cream, 5, 'stroke-dasharray="4 5"'),
  bear: dot(0, -20, 20, C.fur) + dot(-15, -60, 9, C.fur) + dot(15, -60, 9, C.fur) + dot(0, -46, 20, C.fur) + '<ellipse cy="-40" rx="10" ry="8" fill="#e6c08f"/>'
    + dot(-7, -50, 2.6, C.ink) + dot(7, -50, 2.6, C.ink) + dot(0, -43, 3.4, C.ink) + dot(0, -18, 11, '#e6c08f') + dot(-16, -4, 8, C.fur) + dot(16, -4, 8, C.fur),
  plant: shape('M-16 0l-5 -26h42l-5 26z', '#c65a3a') + shape('M0 -26q-34 -10 -36 -42q30 2 36 34q-8 -40 4 -58q16 22 2 58q12 -30 34 -30q-6 34 -40 38z', '#2e7d4f'),
  board: at(0, -10, shape('M-92 0q92 -26 184 0q-92 22 -184 0z', C.cream) + line('M-80 -2q80 -12 160 0', C.coral, 6), 'rotate(-4)'),
  record: box(-40, -26, 80, 26, '#8a5a34', 'rx="4"') + shape('M-40 -26l8 -46h80l-8 46z', '#a8703d') + '<ellipse cy="-28" rx="26" ry="7" fill="#23302f"/><ellipse cy="-28" rx="7" ry="2.4" fill="#ee4f33"/>'
    + dot(-26, -12, 4, C.lemon) + dot(-12, -12, 4, C.lemon) + line('M34 -30l-16 2', C.cream, 3),
  teapot: line('M26 -46q28 0 20 22t-24 12', '#e98aa0', 7) + shape('M-28 -22l-24 -22 8 -6 20 12z', '#e98aa0') + dot(0, -28, 29, '#f4a6a0') + box(-16, -4, 32, 5, '#e98aa0', 'rx="2"')
    + shape('M-20 -50q20 -14 40 0z', '#e98aa0') + dot(0, -60, 5, '#e98aa0') + dot(-10, -30, 5, C.cream) + dot(8, -22, 5, C.cream) + dot(9, -39, 5, C.cream),
  clock: shape('M-20 -4l-8 8M20 -4l8 8', C.ink) + line('M-18 -8l-8 9M18 -8l8 9', C.ink, 6, 'stroke-linecap="round"') + dot(-18, -64, 11, C.lemon) + dot(18, -64, 11, C.lemon)
    + dot(0, -34, 32, C.blue) + dot(0, -34, 24, '#fff') + line('M0 -34v-16M0 -34l11 7', C.ink, 4, 'stroke-linecap="round"'),
};

// ─── Shops and streets ────────────────────────────────────────────────────────
export function opShop(colour, roof) {
  const tops = [
    shape('M-118 -168h236v-14h-40q0 -34 -78 -34t-78 34h-40z', colour),
    shape('M-118 -168v-34h60v-20h116v20h60v34z', colour),
    shape('M-118 -168v-16l118 -44 118 44v16z', colour),
  ];
  const awning = Array.from({ length: 8 }, (_, i) => shape(`M${-112 + i * 28} -104h28v20a14 12 0 0 1 -28 0z`, i % 2 ? '#fff' : C.coral)).join('');
  return tops[roof % 3] + box(-118, -170, 236, 170, colour) + box(-118, -170, 236, 6, '#000', 'opacity=".13"')
    + box(-98, -154, 196, 40, C.green, 'rx="5"') + text(0, -125, 'OP SHOP', 30, C.cream, 'big', middle) + awning
    + box(-104, -78, 122, 62, C.pane) + box(36, -84, 58, 84, C.green) + box(43, -76, 44, 46, C.pane) + dot(84, -24, 3.5, C.lemon)
    + at(-78, -16, FINDS.lamp, 'scale(.55)') + shape('M-46 -66l-14 10 6 8 4 -3v32h22v-32l4 3 6 -8 -14 -10q-7 6 -14 0z', C.blue) + at(0, -16, FINDS.bear, 'scale(.5)')
    + box(-104, -16, 122, 16, '#000', 'opacity=".13"');
}

export function roadSign(name, width) {
  const w = width + 34;
  return box(-3, -76, 6, 76, '#8a949a') + box(-w / 2, -104, w, 34, C.sign, 'rx="5" stroke="#fff" stroke-width="3"') + text(0, -80, name, 22, '#fff', 'plain', middle);
}

export const cabbageTree = box(-5, -90, 10, 90, '#7b6a53') + Array.from({ length: 12 }, (_, i) =>
  shape('M0 0q30 -8 48 6q-24 0 -48 2z', i % 2 ? '#5c9a4e' : C.leaf, `transform="translate(0 -96) rotate(${80 - i * 30})"`)).join('');

export const newRegentStreet = [C.mint, C.lemon, C.pink, C.blue].map((colour, i) => at(i * 62, 0,
  shape(`M0 0v-128q31 -${i % 2 ? 34 : 14} 62 0v128z`, colour) + box(12, -112, 38, 30, '#fff') + box(16, -108, 14, 22, C.glass) + box(32, -108, 14, 22, C.glass)
  + box(8, -58, 46, 58, '#fff') + box(13, -52, 36, 46, C.glass) + box(0, -70, 62, 8, ['#d95d4b', '#3f8f86', '#d98a2b', '#fff'][i]))).join('');

export const bridgeOfRemembrance = shape('M-124 0V-96h52V-150h-10v-14h164v14h-10v54h52V0h-30v-50a19 19 0 0 0 -38 0V0h-16v-74a40 40 0 0 0 -80 0V0h-16v-50a19 19 0 0 0 -38 0V0z', '#e9dcc0')
  + line('M-82 -150h164M-124 -96h52M72 -96h52', '#cbb994', 5) + box(-30, -142, 60, 16, '#cbb994') + shape('M-104 -96v-12h12v12M92 -96v-12h12v12', '#cbb994');

export const cardboardCathedral = (() => {
  const colours = ['#e4572e', '#f2b63c', '#3d7ea6', C.leaf, '#8c5aa8', '#e98aa0'];
  const glass = [];
  for (let row = 0; row < 5; row++) for (let i = 0; i <= row; i++) glass.push(shape(`M${(i - row / 2) * 30} ${-176 + row * 28}l13 24h-26z`, colours[glass.length % 6]));
  return shape('M0 -210L132 0H-132z', '#f6efe0') + shape('M0 -210L132 0H112L0 -182L-112 0H-132z', '#c9a877') + glass.join('')
    + box(-46, -30, 92, 30, C.glass) + line('M-23 -30V0M0 -30V0M23 -30V0', '#fff', 4);
})();

export const tannery = box(60, -190, 26, 190, C.brick) + box(56, -196, 34, 10, '#8f3f2c') + shape('M-110 0V-84l40 -30 40 30 40 -30 40 30V0z', C.brick)
  + [-94, -52, -10].map(x => shape(`M${x} -14v-34a14 14 0 0 1 28 0v34z`, '#f7e2b0')).join('');

export const sumnerBeach = box(0, -46, 1500, 46, '#3aa0b8') + line(`M0 -30q20 -8 40 0${'t40 0'.repeat(36)}`, '#fff', 4) + shape('M0 0q200 -26 1500 -14V0z', '#f0d79a')
  // Cave Rock
  + shape('M388 -8q-6 -40 26 -58q14 -34 52 -26q34 -8 46 26q30 14 26 58z', '#7d6a55') + shape('M434 -8q2 -34 22 -34t22 34z', '#3d332a') + box(462, -128, 4, 40, C.ink) + shape('M466 -128l26 8 -26 8z', C.coral);

export const tram = shape('M-84 0h168v-58h-168z', '#b3372b') + box(-84, -62, 168, 8, C.cream) + box(-76, -96, 152, 36, C.cream)
  + [-68, -40, -12, 16, 44].map(x => box(x, -90, 23, 26, C.glass)).join('') + shape('M-88 -96h176q-6 -14 -24 -14h-128q-18 0 -24 14z', '#2f5d50')
  + text(0, -24, 'TRAM', 24, C.lemon, 'big', middle) + line('M0 -110l18 -44', C.ink, 4);

export const houses = Array.from({ length: 38 }, (_, i) => {
  const h = 64 + (i * 37) % 48;
  return at(i * 74, 0, i % 4 === 3
    ? box(36, -50, 8, 50, '#7b6a53') + dot(30, -70, 30, '#6aa37a') + dot(52, -60, 24, '#7cb287')
    : box(0, -h, 64, h, ['#a9c9c4', '#b9d4c9', '#9fc0c4'][i % 3]) + shape(`M-6 ${-h}l38 -24 38 24z`, '#8fb0b0'));
}).join('');

export const portHills = shape('M-60 0V-142Q80 -214 190 -178T420 -226T640 -190T900 -236T1300 -184V0z', C.hill) + shape('M-60 0V-94Q160 -154 330 -114T700 -142T1300 -104V0z', C.hillDark)
  + line('M250 -104L640 -236', C.ink, 2) + box(626, -254, 34, 20, C.cream)
  + `<g class="gondola">${line('M0 0v12', C.ink, 2)}${box(-11, 12, 22, 18, C.coral, 'rx="5"')}${box(-7, 16, 14, 7, '#fff')}</g>`;

// ─── The car ──────────────────────────────────────────────────────────────────
const dog = dot(0, 0, 13, '#f3e4c8') + shape('M-10 -8q-16 2 -14 20q10 2 14 -8z', '#8a5a34', 'class="ear"') + shape('M4 -2h16q4 8 -6 10h-10z', '#f3e4c8')
  + dot(19, -1, 3.4, C.ink) + dot(5, -4, 2.3, C.ink) + shape('M10 8q4 10 -2 12q-6 -2 -2 -12z', C.pink);
const driver = dot(30, -78, 12, '#e7b48c') + shape('M17 -83a13 11 0 0 1 26 0z', C.green) + box(15, -86, 30, 5, C.lemon, 'rx="2"') + dot(37, -77, 1.8, C.ink) + line('M32 -71q4 3 7 0', C.ink, 1.8);
export const carBody = shape('M-98 -20q-8 -36 16 -42l22 -4q14 -44 46 -46h52q28 0 40 46l18 6q14 6 10 40z', C.coral) + shape('M-60 -66q14 -46 46 -46h52q28 0 40 46z', C.cream)
  + shape('M-46 -66q10 -34 32 -36h10v36z', '#bfe3ea') + shape('M6 -66v-36h30q18 0 28 36z', '#bfe3ea') + driver + line('M1 -62v42M-60 -62q-6 20 0 42', '#b8341c', 3)
  + box(-22, -54, 14, 4, C.cream, 'rx="2"') + box(-60, -119, 118, 5, C.ink, 'rx="2"') + line('M-48 -114v-5M46 -114v-5', C.ink, 4) + dot(92, -42, 8, '#fff3b0')
  + box(-104, -26, 212, 9, '#d5dadb', 'rx="4"') + box(-100, -46, 8, 12, '#ffd1c4') + at(-34, -80, dog);
export const wheel = x => at(x, -16, dot(0, 0, 21, C.ink) + `<g class="wheel">${dot(0, 0, 11, '#d5dadb')}${line('M-9 0h18M0 -9v18', '#7c878c', 3)}</g>`);
