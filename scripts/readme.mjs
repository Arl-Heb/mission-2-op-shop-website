// Draws the op shop run at the top of the README, and writes the list of shops under it.
// Run with: node scripts/readme.mjs
// The shops come from shops.json, so run it again after changing them.
// GitHub doesn't run scripts in a README, so the whole drive is CSS animation inside one picture.
// It draws a wide version and a narrow one that GitHub swaps in on phones.
import { readFileSync, writeFileSync, mkdirSync } from 'node:fs';
import { C, n, esc, box, shape, line, dot, text, at, FINDS, opShop, roadSign, cabbageTree, newRegentStreet, bridgeOfRemembrance,
  cardboardCathedral, tannery, sumnerBeach, tram, houses, portHills, carBody, wheel } from './readme/drawings.mjs';

mkdirSync('readme', { recursive: true });
const file = name => readFileSync(`scripts/readme/${name}`);
const WIDTHS = JSON.parse(file('letter-widths.json'));
const FONTS = `@font-face{font-family:'Bowlby One';src:url(data:font/woff2;base64,${file('bowlby-one.woff2').toString('base64')}) format('woff2')}
@font-face{font-family:'Barlow';font-weight:700;src:url(data:font/woff2;base64,${file('barlow.woff2').toString('base64')}) format('woff2')}
.big{font-family:'Bowlby One','Arial Black',sans-serif}.plain{font-family:'Barlow',Arial,sans-serif;font-weight:700}`;
const measure = (words, size, font = 'barlow') => [...words].reduce((sum, c) => sum + (WIDTHS[font][c] ?? 0.6), 0) * size;

// ─── Shops, sorted into areas ─────────────────────────────────────────────────
const shops = JSON.parse(readFileSync('shops.json', 'utf8'));
const AREAS = [
  { name: 'Papanui', find: 'chair', says: 'a comfy chair', colour: C.pink, suburbs: ['Papanui'] },
  { name: 'The city', find: 'lamp', says: 'a lamp', colour: C.lemon, suburbs: ['Christchurch Central', 'Central City', ''] },
  { name: 'Sydenham', find: 'bear', says: 'this guy', colour: C.mint, suburbs: ['Sydenham'] },
  { name: 'Woolston', find: 'plant', says: 'a plant', colour: '#e8c39a', suburbs: ['Woolston'] },
  { name: 'Sumner', find: 'board', says: 'a surfboard?!', colour: '#9fd0e8', suburbs: ['Sumner'] },
  // not on the drive, but in the list under it
  { name: 'Out west', find: 'record', suburbs: ['Hornby', 'Hornby South', 'Upper Riccarton', 'Riccarton', 'Ilam', 'Bryndwr', 'Bishopdale', 'Addington', 'Spreydon'] },
  { name: 'Up north', find: 'teapot', suburbs: ['Merivale', 'St Albans', 'Shirley', 'Redwood', 'Richmond', 'Dallington'] },
  { name: 'East and south', find: 'clock', suburbs: ['Linwood', 'Aranui', 'New Brighton', 'Ferrymead', 'Lyttelton', 'Waltham', 'Beckenham'] },
];
// "63 Buchan Street, Sydenham, Christchurch" is in Sydenham. With no suburb it's the city
const suburbOf = shop => { const parts = shop.address.split(',').map(p => p.trim()); return parts.length > 2 ? parts.at(-2) : ''; };
for (const area of AREAS) area.shops = shops.filter(s => area.suburbs.includes(suburbOf(s)));
const missed = shops.filter(s => !AREAS.some(a => a.shops.includes(s)));
if (missed.length) throw new Error(`No area for: ${missed.map(s => `${s.name} (${suburbOf(s)})`).join(', ')}. Add the suburb to AREAS.`);
const STOPS = AREAS.filter(a => a.says);
const count = area => `${area.shops.length} op shops`;

// ─── Timing, in seconds ───────────────────────────────────────────────────────
const DRIVE = 1.7;      // between stops
const STOP = 2.1;       // at each one
const LEG = DRIVE + STOP;
const PACKED = STOPS.length * LEG;   // when the last stop is over
const TOTAL = PACKED + 1.6;          // then the car drives off and it starts again
const GAP = 820;        // distance between shops
const pct = t => `${n(Math.min(100, t / TOTAL * 100))}%`;
const frames = (name, list) => `@keyframes ${name}{${list.map(([t, css]) => `${pct(t)}{${css}}`).join('')}}`;
const run = (name, more = '') => `animation:${name} ${n(TOTAL)}s linear infinite ${more}`;
const EASE = 'animation-timing-function:cubic-bezier(.42,0,.58,1)';

// Shows something between two times and hides it the rest of the loop
const between = (name, from, to) => frames(name, [
  ...(from > 0 ? [[0, 'opacity:0'], [from, 'opacity:0']] : []), [from + 0.01, 'opacity:1'], [to, 'opacity:1'],
  ...(to < TOTAL ? [[to + 0.01, 'opacity:0'], [TOTAL, 'opacity:0']] : [])]);

// ─── The drive ────────────────────────────────────────────────────────────────
// Where each find ends up on the roof: x, y, tilt, size
const ROOF = [[-22, -119, -3, 0.8], [34, -119, 5, 0.86], [-24, -186, -6, 0.72], [-62, -119, -10, 0.62], [2, -226, 3, 1]];

function drive(phone) {
  const w = phone ? 460 : 900;
  const h = phone ? 560 : 540;
  const ground = phone ? 372 : 356;
  const car = phone ? 122 : 270;                         // where the car sits across the picture
  const camera = stop => stop * GAP + 380 - car;         // how far the street has moved at each stop
  const css = [];

  // The street slides past, and the hills and houses follow more slowly
  const slide = (name, speed, from) => {
    const to = stop => `transform:translateX(${n(from - camera(stop) * speed)}px)`;
    css.push(`.${name}{${to(STOPS.length - 1)};${run(name)}}`, frames(name, [
      ...STOPS.flatMap((_, i) => [[i * LEG, `${to(i - 1)};${EASE}`], [i * LEG + DRIVE, to(i)]]), [TOTAL, to(STOPS.length - 1)]]));
  };
  slide('street', 1, 0);
  slide('houses', 0.3, -400);
  slide('hills', 0.06, phone ? -150 : -40);
  slide('tramway', 0.62, 1900);
  css.push(`.tram{animation:tram ${n(TOTAL)}s linear infinite}@keyframes tram{to{transform:translateX(-1900px)}}`);
  css.push('.gondola{transform:translate(445px,-170px);animation:gondola 9s linear infinite}@keyframes gondola{from{transform:translate(250px,-104px)}to{transform:translate(640px,-236px)}}');

  // The car comes in from the left, bounces along, and drives off with everything on the roof
  css.push(`.car{${run('car')}}`, frames('car', [
    [0, `transform:translateX(${-car - 160}px);animation-timing-function:cubic-bezier(.2,.6,.4,1)`], [1.3, 'transform:none'],
    [PACKED, 'transform:none;animation-timing-function:cubic-bezier(.6,0,.9,.6)'], [TOTAL - 0.2, `transform:translateX(${w - car + 160}px)`], [TOTAL, `transform:translateX(${w - car + 160}px)`]]));
  css.push('.bump{animation:bump .24s ease-in-out infinite alternate}@keyframes bump{to{transform:translateY(-2.4px)}}');
  const turn = distance => `transform:rotate(${n(distance * 2.7)}deg)`;
  css.push(`.wheel{${run('wheel')}}`, frames('wheel', [
    ...STOPS.flatMap((_, i) => [[i * LEG, `${turn(i * GAP)};${EASE}`], [i * LEG + DRIVE, turn((i + 1) * GAP)]]),
    [PACKED, `${turn(STOPS.length * GAP)};animation-timing-function:ease-in`], [TOTAL, turn(STOPS.length * GAP + w)]]));
  css.push('.ear{animation:ear .3s ease-in-out infinite alternate}@keyframes ear{from{transform:rotate(4deg)}to{transform:rotate(30deg)}}');

  // Finds hop out of the shop door and onto the roof
  const pile = STOPS.map((stop, i) => {
    const [x, y, tilt, size] = ROOF[i];
    const leaves = i * LEG + DRIVE + 0.3;
    const lands = leaves + 0.65;
    const door = [215, -58];
    const pose = v => `transform:translate(${n(door[0] + (x - door[0]) * v)}px,${n(door[1] + (y - door[1]) * v - 110 * Math.sin(Math.PI * v))}px) rotate(${n(tilt * v - 200 * v * (1 - v))}deg) scale(${size})`;
    const hop = Array.from({ length: 9 }, (_, k) => [leaves + (lands - leaves) * k / 8, `opacity:1;${pose(k / 8)}`]);
    css.push(`.find${i}{${pose(1)};${run(`find${i}`)}}`, frames(`find${i}`, [[0, `opacity:0;${pose(0)}`], [leaves - 0.01, `opacity:0;${pose(0)}`], ...hop, [TOTAL, `opacity:1;${pose(1)}`]]));
    return `<g class="find${i}"><g class="wobble" style="animation-duration:${n(0.5 + i * 0.07)}s">${FINDS[stop.find]}</g></g>`;
  }).join('');
  css.push('.wobble{animation:wobble .5s ease-in-out infinite alternate}@keyframes wobble{from{transform:rotate(-1.6deg)}to{transform:rotate(1.6deg)}}');

  const says = STOPS.map((stop, i) => {
    const from = i * LEG + DRIVE + 1;
    const to = (i + 1) * LEG - 0.02;
    const bw = measure(stop.says, 24) + 36;
    css.push(`.say${i}{opacity:${i === STOPS.length - 1 ? 1 : 0};transform-origin:14px 60px;${run(`say${i}`)}}`, frames(`say${i}`, [
      [0, 'opacity:0;transform:scale(.4)'], [from, 'opacity:0;transform:scale(.4)'], [from + 0.03, 'opacity:1;transform:scale(.6)'], [from + 0.16, 'opacity:1;transform:scale(1.08)'], [from + 0.24, 'opacity:1;transform:none'],
      [to, 'opacity:1;transform:none'], [to + 0.01, 'opacity:0;transform:none'], [TOTAL, 'opacity:0;transform:none']]));
    return at(car + 138, ground - 226, `<g class="say${i}">${shape(`M8 0h${n(bw - 16)}a8 8 0 0 1 8 8v26a8 8 0 0 1 -8 8h-${n(bw - 40)}l-24 18 4 -18a8 8 0 0 1 -4 -8v-26a8 8 0 0 1 8 -8z`, '#fff')}${text(bw / 2, 29, stop.says, 24, C.ink, 'plain', 'text-anchor="middle"')}</g>`);
  }).join('');

  // The sat nav along the bottom
  const navY = h - 104;
  const nameSize = phone ? 23 : 29;
  const noteSize = phone ? 20 : 23;
  const nav = [box(16, navY, w - 32, 88, C.green, 'rx="18"'), dot(phone ? 58 : 64, navY + 44, phone ? 25 : 27, C.lemon)];
  const arrow = [];
  const label = (id, from, to, name, note, moving) => {
    const last = id === `at${STOPS.length - 1}`;
    css.push(`.${id}{opacity:${last ? 1 : 0};${run(id)}}`, between(id, from, to));
    nav.push(`<g class="${id}">${text(phone ? 96 : 110, navY + 39, name, nameSize, '#fff', 'big')}${text(phone ? 96 : 110, navY + 68, note, noteSize, C.mint)}`
      + at(phone ? 58 : 64, navY + 44, moving ? shape('M0 -15L13 12L0 5L-13 12z', C.green, 'transform="rotate(78)"') : box(-9, -9, 18, 18, C.green)) + '</g>');
  };
  STOPS.forEach((stop, i) => {
    label(`to${i}`, i * LEG, i * LEG + DRIVE - 0.01, `To ${stop.name.replace('The', 'the')}`, count(stop), true);
    label(`at${i}`, i * LEG + DRIVE, (i + 1) * LEG - 0.01, stop.name, count(stop), false);
    const x = w - (phone ? 124 : 172) + i * (phone ? 21 : 29);
    css.push(`.done${i}{${run(`done${i}`)}}`, between(`done${i}`, i * LEG + DRIVE, TOTAL));
    arrow.push(dot(x, navY + 44, phone ? 7 : 9, '#2f6354') + dot(x, navY + 44, phone ? 7 : 9, C.lemon, `class="done${i}"`));
  });
  label('home', PACKED, TOTAL, 'Home time', phone ? 'if it fits in the door' : 'if it all fits through the door', true);

  // A quick blink to cover the jump back to the start
  css.push(`.cut{opacity:0;${run('cut')}}`, frames('cut', [[0, 'opacity:1'], [0.3, 'opacity:0'], [TOTAL - 0.35, 'opacity:0'], [TOTAL - 0.05, 'opacity:1'], [TOTAL, 'opacity:1']]));

  const shopX = i => 420 + i * GAP;
  const street = at(0, ground, [
    at(-300, 0, cabbageTree), at(shopX(0) + 330, 0, newRegentStreet), at(shopX(0) + 300, 0, cabbageTree, 'scale(.8)'), at(shopX(1) - 120, 0, bridgeOfRemembrance),
    at(shopX(1) + 430, 0, cardboardCathedral), at(shopX(1) + 280, 0, cabbageTree, 'scale(.9)'), at(shopX(2) - 222, 0, cabbageTree, 'scale(1.05)'), at(shopX(2) + 320, 0, newRegentStreet),
    at(shopX(3) - 130, 0, tannery), at(shopX(3) + 270, 0, cabbageTree), at(shopX(3) + 330, 0, sumnerBeach),
    ...STOPS.map((stop, i) => at(shopX(i) - 112, 0, roadSign(stop.name, measure(stop.name, 22))) + at(shopX(i) + 110, 0, opShop(stop.colour, i))),
  ].join(''));
  const dashes = `<path d="M-900 ${ground + 69}H5000" stroke="#fff" stroke-width="6" stroke-dasharray="50 40"/>`;

  const titleSize = phone ? 36 : 48;
  const button = 'Open the map';
  const buttonW = measure(button, phone ? 19 : 23) + (phone ? 28 : 40);
  const buttonH = phone ? 38 : 46;
  const buttonX = w - buttonW - (phone ? 16 : 24);
  const buttonY = phone ? 18 : 22;
  css.push('.go{transform-box:fill-box;transform-origin:center;animation:go 2.4s ease-in-out infinite}@keyframes go{50%{transform:scale(1.05)}}');

  const body = `<defs><clipPath id="card"><rect width="${w}" height="${h}" rx="18"/></clipPath></defs><g clip-path="url(#card)">`
    + box(0, 0, w, h, C.sky) + dot(phone ? 350 : 640, phone ? 106 : 96, phone ? 32 : 42, C.sun)
    + `<g class="hills">${at(0, ground, portHills)}</g><g class="houses">${at(0, ground, houses)}</g><g class="tramway"><g class="tram">${at(0, ground - 2, tram)}</g></g>`
    + `<g class="street">${street}</g>`
    + box(0, ground, w, 16, C.path) + box(0, ground + 14, w, 7, C.kerb) + box(0, ground + 20, w, h - ground, C.road) + `<g class="street">${dashes}</g>`
    + at(car, ground + 58, `<g class="car"><g class="bump">${pile}${carBody}</g>${wheel(-58)}${wheel(60)}</g>`) + says
    + text(phone ? 18 : 28, phone ? 50 : 66, 'Op shop run', titleSize, '#fff', 'big', `stroke="${C.green}" stroke-width="${titleSize / 4.4}" paint-order="stroke" stroke-linejoin="round"`)
    + `<g class="go">${box(buttonX, buttonY, buttonW, buttonH, C.lemon, `rx="${buttonH / 2}"`)}${text(buttonX + buttonW / 2, buttonY + buttonH * 0.67, button, phone ? 19 : 23, C.green, 'plain', 'text-anchor="middle"')}</g>`
    + nav.join('') + arrow.join('') + box(0, 0, w, h, C.sky, 'class="cut"') + '</g>';

  return `<svg xmlns="http://www.w3.org/2000/svg" width="${w}" height="${h}" viewBox="0 0 ${w} ${h}" role="img">
<title>Op shop run: a car drives round Christchurch, from ${STOPS.map(s => s.name.replace('The', 'the')).join(' to ')}, picking up something at every op shop</title>
<style>${FONTS}
${css.join('\n')}
@media (prefers-reduced-motion:reduce){*{animation:none!important}}
</style>
${body}
</svg>
`;
}

// ─── Buttons that look like road signs, one for each area ─────────────────────
function sign(area) {
  const w = 348;
  const h = 64;
  return `<svg xmlns="http://www.w3.org/2000/svg" width="${w}" height="${h}" viewBox="0 0 ${w} ${h}" role="img"><title>${esc(area.name)}, ${count(area)}</title><style>${FONTS}</style>`
    + box(2, 2, w - 4, h - 4, C.sign, 'rx="10" stroke="#fff" stroke-width="4"') + box(12, 10, 54, 44, area.find === 'board' ? C.sky : C.cream, 'rx="7"')
    + at(39, 50, FINDS[area.find], `scale(${{ lamp: 0.36, board: 0.27, bear: 0.52, plant: 0.4, chair: 0.42, record: 0.5, teapot: 0.5, clock: 0.48 }[area.find]})${area.find === 'board' ? ' translate(0 -46)' : ''}`)
    + text(80, 40, area.name, 23, '#fff') + text(w - 18, 40, `${area.shops.length} shops`, 20, C.mint, 'plain', 'text-anchor="end"') + '</svg>\n';
}

// ─── The list of shops in the README ──────────────────────────────────────────
const mapLink = shop => `https://www.google.com/maps/search/?api=1&query=${encodeURIComponent(shop.address)}`;
const cell = s => s.replace(/\|/g, '\\|');
const slug = name => name.toLowerCase().replace(/ /g, '-');
const lists = AREAS.map(area => `<details>
<summary><picture><img src="./readme/${slug(area.name)}.svg" height="58" align="middle" alt="${esc(area.name)}, ${count(area)}"></picture></summary>
<br>

| Shop | Open |
| --- | --- |
${area.shops.map(s => `| **${cell(s.name)}**<br>[${cell(s.address.replace(/, Christchurch$/, ''))}](${mapLink(s)}) | ${cell(s.hours)} |`).join('\n')}

</details>
`).join('\n');

writeFileSync('readme/drive.svg', drive(false));
writeFileSync('readme/m-drive.svg', drive(true));
for (const area of AREAS) writeFileSync(`readme/${slug(area.name)}.svg`, sign(area));
const readme = readFileSync('README.md', 'utf8');
const [START, END] = ['<!-- shops: written by scripts/readme.mjs -->', '<!-- end of shops -->'];
if (!readme.includes(START) || !readme.includes(END)) throw new Error('README.md is missing the shops markers');
writeFileSync('README.md', `${readme.split(START)[0]}${START}\n${lists}${END}${readme.split(END)[1]}`);
console.log(`Drew the drive and listed ${shops.length} shops: ${AREAS.map(a => `${a.name} ${a.shops.length}`).join(', ')}`);
