/* ============================================================
   ART: everything drawn, as SVG strings
   ============================================================ */

const esc = s => String(s).replace(/[&<>"']/g, c => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' })[c]);
const lum = h => { const [r, g, b] = [1, 3, 5].map(i => parseInt(h.slice(i, i + 2), 16) / 255).map(v => v <= .03928 ? v / 12.92 : ((v + .055) / 1.055) ** 2.4); return .2126 * r + .7152 * g + .0722 * b; };
const contrast = (a, b) => { const x = lum(a), y = lum(b); return (Math.max(x, y) + .05) / (Math.min(x, y) + .05); };
const INK = '#13202b';
const on = h => contrast(h, '#ffffff') >= 3.9 ? '#ffffff' : INK;
/* the second colour if it reads on the first, otherwise black or white */
const second = (c1, c2) => contrast(c1, c2) >= 3 ? c2 : on(c1);
const mix = (a, b, k) => '#' + [1, 3, 5].map(i => Math.round(parseInt(a.slice(i, i + 2), 16) * (1 - k) + parseInt(b.slice(i, i + 2), 16) * k).toString(16).padStart(2, '0')).join('');
const shade = (h, k) => mix(h, k < 0 ? '#000000' : '#ffffff', Math.abs(k));
let uid = 0;

/* ============================================================
   YOUR HEADSHOT. It's taken every fall, and it gets a bit worse
   ============================================================ */
const SKINS = ['#f6d6c1', '#ecbd9a', '#cf9668', '#a0683f', '#6d4229'];
const HAIRS = ['#2b1d16', '#5e3c23', '#a46628', '#d8ab55', '#b1461d', '#15110f'];
const EYES = ['#5b7f95', '#6b4a2a', '#4f7a4d', '#3a2a1e'];
const FACES = 5 * 6 * 5 * 3 * 4;
const lookOf = n => { const skin = n % 5, h = Math.floor(n / 5) % 6, st = Math.floor(n / 30) % 5, brow = Math.floor(n / 150) % 3, eye = Math.floor(n / 450) % 4; return { skin: SKINS[skin], hair: HAIRS[skin > 2 ? [0, 5, 5, 1, 0, 5][h] : skin === 2 && h === 3 ? 0 : h], st: skin > 3 && st === 0 ? 3 : st, brow, eye: EYES[skin > 2 ? [1, 3, 1, 3][eye] : eye] }; };
/* o: look age gaps scars nose eye beard goalie cap c1 c2 letter bg crop */
function face(o) {
  const L = lookOf(o.look || 0), S = L.skin, D = mix(S, '#5a2a18', .3), DD = mix(S, '#3c1810', .5), age = o.age || 16, grey = clamp((age - 31) / 13, 0, .8), H = mix(L.hair, '#c7ccd0', grey), H2 = mix(H, '#000000', .22), id = 'm' + (++uid), g = new Set(o.gaps || []), big = clamp((age - 16) / 8, 0, 1);
  const c1 = o.c1 || '#1f4e79', c2 = second(c1, o.c2 || '#ffffff'), b = o.beard || 0, jaw = 154 + big * 6, w = 40 + big * 2.5;
  const head = `M${100 - w} 90C${99 - w} 50 78 34 100 34S${101 + w} 50 ${100 + w} 90L${99 + w} 113C${97 + w} 136 121 ${jaw} 100 ${jaw}S${103 - w} 136 ${101 - w} 113Z`;
  const tooth = (x, y, tw, th, i) => g.has(i) ? '' : `<rect x="${x.toFixed(1)}" y="${y}" width="${tw}" height="${th}" rx="1.3" fill="#fffdf4"/>`;
  const up = Array.from({ length: 8 }, (_, i) => tooth(76.500 + i * 5.95, 127, 5.5, 10.5, 3 + i)).join(''), lo = Array.from({ length: 6 }, (_, i) => tooth(83.700 + i * 5.5, 145.500, 5, 9, 18 + i)).join('');
  const back = [`<path d="M${93 - w} 84C${84 - w} 128 ${80 - w} 150 ${90 - w} 172c6 5 14 2 18-4l${w * 2 - 16} 0c4 6 12 9 18 4C${120 + w} 150 ${116 + w} 128 ${107 + w} 84Z" fill="${H2}"/>`, '', '', `<path d="M${95 - w} 92c-7-10-6-24 3-31M${105 + w} 92c7-10 6-24-3-31" stroke="${H2}" stroke-width="13" stroke-linecap="round" fill="none"/>`, `<path d="M${97 - w} 100C${92 - w} 140 ${90 - w} 160 ${96 - w} 178c8 5 14 0 18-6l${w * 2 - 28} 0c4 6 10 11 18 6C${110 + w} 160 ${108 + w} 140 ${103 + w} 100Z" fill="${H2}"/>`][L.st];
  const top = [`<path d="M${97 - w} 96C${90 - w} 44 72 21 103 21S${112 + w} 48 ${103 + w} 96C${101 + w} 78 ${93 + w} 66 116 56 100 66 76 68 ${108 - w} 66 ${102 - w} 74 ${100 - w} 82 ${97 - w} 96Z" fill="${H}"/><path d="M84 33c10-6 24-7 34-2" stroke="${H2}" stroke-width="2.500" fill="none" stroke-linecap="round"/>`,
    `<path d="M${98 - w} 88C${95 - w} 46 76 29 100 29S${105 + w} 46 ${102 + w} 88C${99 + w} 70 ${94 + w} 56 100 53 ${106 - w} 56 ${101 - w} 70 ${98 - w} 88Z" fill="${H}"/>`,
    `<path d="M${97 - w} 90C${91 - w} 40 74 22 104 23S${109 + w} 44 ${103 + w} 90C${100 + w} 74 ${96 + w} 66 ${90 + w} 58 112 64 88 62 74 48 72 58 ${103 - w} 66 ${97 - w} 90Z" fill="${H}"/><path d="M74 48C86 58 106 60 124 54" stroke="${H2}" stroke-width="2.500" fill="none"/>`,
    `<g fill="${H}">${[[60, 66, 13], [66, 50, 14], [80, 38, 15], [97, 33, 16], [115, 36, 15], [131, 47, 14], [139, 64, 13], [84, 50, 12], [103, 47, 13], [119, 51, 12]].map(([x, y, r]) => `<circle cx="${x}" cy="${y}" r="${r}"/>`).join('')}</g><g fill="none" stroke="${H2}" stroke-width="2" opacity=".7">${[[70, 48], [90, 38], [110, 40], [128, 52]].map(([x, y]) => `<path d="M${x - 5} ${y + 3}a6 6 0 0 1 11-2"/>`).join('')}</g>`,
    `<path d="M${98 - w} 92C${91 - w} 46 68 28 86 25c10-8 34-6 42 2C142 36 ${108 + w} 56 ${102 + w} 92C${100 + w} 74 ${97 + w} 66 ${91 + w} 60L124 52l-9 8-9-9-10 9-9-8-10 8C70 62 ${101 - w} 70 ${98 - w} 92Z" fill="${H}"/>`][L.st];
  const ext = [0, 0, 4, 14, 32][b], bw = [0, 0, 1, 3, 7][b], beard = !b ? '' : `<path d="M${99 - w - bw} 104C${101 - w - bw} 117 ${104 - w} 122 ${112 - w} 121 82 116 92 119 100 119s18-3 ${w - 12 + 0} 2c${8} 1 ${11 + bw * .5}-4 ${13 + bw}-17L${100 + w + bw} 116C${98 + w + bw} ${140 + ext * .3} ${122 + ext * .25} ${jaw + 2 + ext} 100 ${jaw + 3 + ext}S${102 - w - bw} ${140 + ext * .3} ${100 - w - bw} 116Z" fill="${b === 1 ? mix(S, H, .42) : H}"/>${b > 2 ? `<path d="M88 ${jaw + ext - 14}q4 7 2 13M112 ${jaw + ext - 14}q-4 7-2 13M100 ${jaw + ext - 12}v12" stroke="${H2}" stroke-width="2" fill="none" stroke-linecap="round"/>` : ''}`;
  const ln = (d, sw = 1.8, c = D, op = 1) => `<path d="${d}" fill="none" stroke="${c}" stroke-width="${sw}" stroke-linecap="round" stroke-linejoin="round"${op < 1 ? ` opacity="${op}"` : ''}/>`;
  const nose = [ln('M97 100c-1 8-4 12-5 15-1 4 4 6 8 6s9-2 8-6', 2.4), ln('M96 98c4 5 6 8 1 14-4 4-3 9 3 9 5 0 10-2 9-6', 2.6), ln('M104 97c-8 5-9 8-3 12 5 4-2 5-4 8-1 4 6 6 10 4 4-1 6-3 5-6', 2.8)][Math.min(2, o.nose || 0)];
  const scar = [`${ln('M112 146l11-6', 2, DD)}${ln('M115 141l3 6M119 139l3 6', 1.4, DD)}`, ln('M72 76l7 13', 3, mix(S, '#ffffff', .35)), `${ln('M126 110l12 9', 2, DD)}${ln('M128 115l4-5M132 118l4-5', 1.4, DD)}`, `${ln('M103 60l15 4', 2, DD)}${ln('M106 58l-1 6M111 59l-1 6M115 61l-1 5', 1.4, DD)}`].slice(0, o.scars || 0).join('');
  const lines = (age > 28 ? ln('M66 104l-5-3M66 109l-6 1M134 104l5-3M134 109l6 1', 1.5, D) : '') + (age > 31 ? ln('M82 68c10-3 26-3 36 0', 1.6, D) : '') + (age > 34 ? ln('M85 61c9-2 22-2 30 0M72 118c-3 5-4 8-4 12M128 118c3 5 4 8 4 12', 1.6, D) : '') + (age > 37 ? ln('M73 111c4 3 9 3 13 1M127 111c-4 3-9 3-13 1', 1.5, D) : '');
  const eyeAt = x => `<ellipse cx="${x}" cy="99" rx="8.600" ry="6.300" fill="#fff"/><circle cx="${x + 1}" cy="99.500" r="4.300" fill="${L.eye}"/><circle cx="${x + 1}" cy="99.500" r="2.100" fill="#120d0a"/><circle cx="${x + 2.6}" cy="97.800" r="1.100" fill="#fff"/><path d="M${x - 9} 97.500c3-6 14-6 18 0" fill="none" stroke="${DD}" stroke-width="2.200" stroke-linecap="round"/>`;
  const by = 87 - (age < 18 ? 3 : 0), brow = [`M71 ${by}c5-5 14-5 20-1M129 ${by}c-5-5-14-5-20-1`, `M71 ${by - 1}l20-2M129 ${by - 1}l-20-2`, `M71 ${by - 3}c6-3 14-1 20 3M129 ${by - 3}c-6-3-14-1-20 3`][L.brow];
  const mask = o.goalie ? `<path d="M${95 - w} 74C${88 - w} 24 72 2 100 2S${112 + w} 24 ${105 + w} 74C${90 + w} 58 ${110 - w} 58 ${95 - w} 74Z" fill="${c1}"/><path d="M${95 - w} 74C${90 - w} 48 ${92 - w} 34 ${100 - w} 22L${110 - w} 62ZM${105 + w} 74C${110 + w} 48 ${108 + w} 34 ${100 + w} 22L${90 + w} 62Z" fill="${c2}"/><path d="M74 44C72 22 84 13 100 13s28 9 26 31c-14-5-38-5-52 0Z" fill="#1b232b"/><path d="M80 24h40M75 34h50M86 16v27M100 13v28M114 16v27" stroke="#d5dde3" stroke-width="2.400" fill="none"/>` : '';
  const cap = o.cap ? `<path d="M${98 - w} 74C${96 - w} 34 76 20 100 20S${104 + w} 34 ${102 + w} 74Z" fill="${c1}"/><path d="M100 20v40M76 28c-4 10-5 22-5 34M124 28c4 10 5 22 5 34" stroke="${shade(c1, -.25)}" stroke-width="1.600" fill="none"/><path d="M${91 - w} 76C${100 - w} 60 ${100 + w} 60 ${109 + w} 76 ${112 + w} 86 ${88 + w} 76 100 76S${88 - w} 86 ${91 - w} 76Z" fill="${shade(c1, -.22)}"/><circle cx="100" cy="21" r="3" fill="${c2}"/>` : '';
  const body = `<path d="M-4 236V216C6 190 50 186 74 176l52 0c24 10 68 14 78 40v20Z" fill="${c1}"/><path d="M-4 218C6 191 50 187 74 176l5 12C62 200 24 204-4 230ZM204 218C194 191 150 187 126 176l-5 12c17 12 55 16 83 42Z" fill="${c2}"/><path d="M73 176c4 20 14 30 27 30s23-10 27-30l-6-3c-4 14-10 20-21 20s-17-6-21-20Z" fill="${shade(c1, lum(c1) > .5 ? -.18 : .16)}"/><path d="M91 198l18 10M109 198l-18 10M94 208l12 7" stroke="#fff" stroke-width="2.200" stroke-linecap="round"/>${o.letter ? `<text x="150" y="226" font-family="Bowlby One,Impact,sans-serif" font-size="21" text-anchor="middle" fill="${c2}">${o.letter}</text>` : ''}`;
  return `<svg viewBox="${o.crop || '0 0 200 236'}" width="${o.w || 200}" height="${o.h || 236}" aria-hidden="true" class="face ${o.cls || ''}">${o.bg ? `<rect x="-10" y="-10" width="220" height="260" fill="${o.bg}"/><ellipse cx="100" cy="100" rx="104" ry="112" fill="#fff" opacity=".17"/>` : ''}
  ${o.cap && L.st !== 0 && L.st !== 4 ? '' : back}<path d="M79 140h42v36c0 14-9 20-21 20s-21-6-21-20Z" fill="${S}"/><path d="M79 ${jaw - 4}c10 14 32 14 42 0v14c-12 10-30 10-42 0Z" fill="${D}" opacity=".55"/>${body}
  <ellipse cx="${98 - w}" cy="101" rx="7.500" ry="12" fill="${S}"/><ellipse cx="${102 + w}" cy="101" rx="7.500" ry="12" fill="${S}"/>${ln(`M${95 - w} 96c3 2 3 8 1 11M${105 + w} 96c-3 2-3 8-1 11`, 1.6)}
  <path d="${head}" fill="${S}"/><path d="M${100 + w} 90L${99 + w} 113C${97 + w} 136 121 ${jaw} 100 ${jaw} 122 142 128 112 124 60c8 6 14 18 ${w - 24} 30Z" fill="${D}" opacity=".18"/><ellipse cx="72" cy="117" rx="9" ry="6" fill="#d8563f" opacity=".14"/><ellipse cx="128" cy="117" rx="9" ry="6" fill="#d8563f" opacity=".14"/>
  ${o.eye ? `<path d="M107 100c0 12 6 16 13 15 8-1 12-7 11-16-4-7-20-7-24 1Z" fill="#56306b" opacity=".5"/><path d="M109 106c4 7 14 8 20 1" stroke="#7a3f8f" stroke-width="3" fill="none" opacity=".45" stroke-linecap="round"/>` : ''}
  ${beard}${lines}${age < 18 ? `<g fill="#d0503c" opacity=".55"><circle cx="68" cy="124" r="1.800"/><circle cx="131" cy="121" r="1.600"/><circle cx="109" cy="72" r="1.700"/><circle cx="73" cy="129" r="1.300"/></g>` : ''}
  ${eyeAt(81)}${eyeAt(117)}<path d="${brow}" fill="none" stroke="${H2}" stroke-width="${b > 2 || age > 30 ? 5.4 : 4.6}" stroke-linecap="round"/>${nose}
  <clipPath id="${id}"><path d="M75 127c8 3 42 3 50 0-1 17-11 28-25 28s-24-11-25-28Z"/></clipPath><path d="M75 127c8 3 42 3 50 0-1 17-11 28-25 28s-24-11-25-28Z" fill="#4d1519"/><g clip-path="url(#${id})"><ellipse cx="100" cy="153" rx="14" ry="8" fill="#b5474b"/>${up}${lo}</g>${ln('M75 127c8 3 42 3 50 0-1 17-11 28-25 28s-24-11-25-28Z', 2, b > 1 ? H2 : DD)}${ln('M72 125c1 1 2 2 4 2M128 125c-1 1-2 2-4 2', 2.2, DD)}
  ${scar}${o.goalie || o.cap ? (L.st === 1 || L.st === 2 ? '' : '') + (o.goalie ? top : '') : top}${mask}${cap}</svg>`;
}

/* ============================================================
   BADGES: a tile for the pros and a shield for juniors and colleges, in the team's colours, with its letters on, like a scoreboard.
   They aren't the teams' logos. If you've added a picture of your own for a team, that goes here instead (see ui.js)
   ============================================================ */
const LOGO = {};
const slug = s => s.normalize('NFD').replace(/[\u0300-\u036f’']/g, '').toLowerCase().replace(/œ/g, 'oe').replace(/[^a-z0-9]+/g, '-').replace(/^-|-$/g, '');
const TILE = 'M13 2h22a11 11 0 0 1 11 11v22a11 11 0 0 1-11 11H13A11 11 0 0 1 2 35V13A11 11 0 0 1 13 2Z', SHIELD = 'M5 4h38v21c0 10.500-8.500 16-19 19.700C13.500 41 5 35.500 5 25Z';
const breadth = s => [...s].reduce((w, c) => w + ({ M: 1.07, W: 1.04, I: .41, L: .62, F: .62, E: .64, T: .64, J: .68 }[c] || .78), 0);     // letter widths in Bowlby One
function mark(name, o, size, cls, pro) {
  const own = LOGO[slug(name)], svg = x => `<svg class="crest" width="${size}" height="${size}" viewBox="0 0 48 48" aria-hidden="true">${x}</svg>`;
  if (own) return svg(`<rect width="48" height="48" rx="11" fill="#fff"/><image href="${own}" x="3" y="3" width="42" height="42"/>`);
  const shape = pro ? TILE : SHIELD, base = pro ? 'M2 35h44a11 11 0 0 1-11 11H13A11 11 0 0 1 2 35Z' : 'M10.300 35.500h27.400C34.200 39.900 29.400 42.800 24 44.700 18.600 42.800 13.800 39.900 10.300 35.500Z';
  const f = Math.min(pro ? 18 : 16, (pro ? 38 : 31.500) / breadth(o.abbr)), art = `<path d="${shape}" fill="${o.c1}"/><path d="${base}" fill="${contrast(o.c1, o.c2) > 1.250 ? o.c2 : on(o.c1)}"/><path d="${shape}" fill="none" stroke="#8fa3b0" stroke-opacity=".45"/>${size < 30 ? '' : `<text x="24" y="${(19 + f * .371).toFixed(1)}" text-anchor="middle" class="sh2" font-family="Bowlby One,Impact,Arial Black,sans-serif" font-size="${f.toFixed(1)}" fill="${on(o.c1)}">${o.abbr}</text>`}`;
  return svg(/stick/.test(cls) ? `<path d="${shape}" fill="#fff" stroke="#fff" stroke-width="4"/><g transform="translate(2.400 2.400) scale(.9)">${art}</g>` : art);
}
const crest = (t, size = 40, cls = '') => mark(full(t), TEAMS[t], size, cls, 1);
const farmCrest = (t, size = 40, cls = '') => mark(farmFull(t), TEAMS[t].farm, size, cls, 1);
const shield = (id, size = 40, cls = '') => mark(JUNIORS[id].name + ' ' + JUNIORS[id].nick, JUNIORS[id], size, cls, 0);
const badge = (b, size) => !b ? '' : b[0] === 'team' ? crest(b[1], size) : shield(b[1], size);

/* ============================================================
   YOUR CAREER AS A RINK: from your own goal line to the far net
   ============================================================ */
const feet = l => Math.max(0, Math.round((100 - Math.min(100, l)) * 1.78));
const iceWords = l => l >= 100 ? 'In the net' : l < 1 ? 'Behind your own net' : `${feet(l)} feet to go`;
const RED = '#c8202f', BLUE = '#1b56a8', ORANGE = '#ff6b1a';
function rink(segs, now, opt = {}) {
  const W = opt.w || 390, H = 92, m = 7, w = W - m * 2, h = H - m * 2, gx = m + 34, k = (W - gx * 2) / 100, X = l => +(gx + Math.min(l, 100) * k).toFixed(1), mid = H / 2, next = MARKS.find(q => q[0] > now + .05), R = 33;
  const wave = l => mid + Math.sin(l * .27 + .6) * (17 - Math.max(0, l - 86) * 1.1), path = (a, b) => { let d = ''; const n = Math.max(2, Math.ceil((b - a) * 1.6)); for (let i = 0; i <= n; i++) { const l = a + (b - a) * i / n; d += (i ? 'L' : 'M') + X(l) + ' ' + wave(l).toFixed(1); } return d; };
  const net = (x, s) => `<path d="M${x} ${mid - 8}h${-7 * s}v16h${7 * s}" fill="#e6edf2" stroke="${RED}" stroke-width="1.600"/><path d="M${x} ${mid - 11}a11 11 0 0 ${s > 0 ? 1 : 0} 0 22Z" fill="#a9d4ee" stroke="${RED}" stroke-width="1"/>`;
  const dot = (l, y) => `<circle cx="${X(l)}" cy="${y}" r="11" fill="none" stroke="${RED}" stroke-width="1.200" opacity=".55"/><circle cx="${X(l)}" cy="${y}" r="2" fill="${RED}" opacity=".7"/>`;
  const lines = segs.filter(g => g.b - g.a > .02).map((g, i, all) => `<path${i === all.length - 1 && opt.grow ? ' class="gain" pathLength="1"' : ''} d="${path(g.a, g.b)}" stroke="${g.c1}"/>`).join('');
  return `<svg class="rink" viewBox="0 0 ${W} ${H}" width="${W}" height="${H}" role="img" aria-label="Your career as a trip up the ice. ${iceWords(now)}.${next ? ` The next mark is ${next[1].toLowerCase()}.` : ''}">
  <rect x="${m}" y="${m}" width="${w}" height="${h}" rx="${R}" fill="#fbfdff" stroke="#9fb4c2" stroke-width="2.400"/>
  <clipPath id="bd"><rect x="${m + 1}" y="${m + 1}" width="${w - 2}" height="${h - 2}" rx="${R - 1}"/></clipPath><g clip-path="url(#bd)">
  <path d="M${X(0)} ${m}v${h}M${X(100)} ${m}v${h}" stroke="${RED}" stroke-width="1.500"/><path d="M${X(36)} ${m}v${h}M${X(64)} ${m}v${h}" stroke="${BLUE}" stroke-width="5"/><path d="M${X(50)} ${m}v${h}" stroke="${RED}" stroke-width="5" stroke-dasharray="5 3"/><circle cx="${X(50)}" cy="${mid}" r="13" fill="none" stroke="${BLUE}" stroke-width="1.500"/>
  ${dot(12.5, m + 19)}${dot(12.5, H - m - 19)}${dot(87.5, m + 19)}${dot(87.5, H - m - 19)}${next && next[0] < 100 ? `<path d="M${X(next[0])} ${m}v${h}" stroke="${ORANGE}" stroke-width="3"/>` : ''}</g>${net(X(0), 1)}${net(X(100), -1)}
  <g fill="none" stroke-width="5.500" stroke-linecap="round" stroke-linejoin="round">${lines}</g>
  <circle class="puck" cx="${X(Math.min(now, 101))}" cy="${wave(Math.min(now, 100)).toFixed(1)}" r="6" fill="#0d1318" stroke="#fff" stroke-width="2"/></svg>`;
}

/* ============================================================
   THE LAST PLAY, from above. Their net's at the top, unless it's yours (us)
   ============================================================ */
const PLAYS = {
  C0: { me: [268, 118], mates: [[232, 196], [124, 196], [306, 116], [220, 108]], foes: [[268, 80], [312, 92], [214, 86], [150, 72], [246, 54]], gk: [180, 44], puck: [268, 98], p: [['M266 104L236 184', 'M228 188L186 54'], ['M262 97L194 48'], ['M268 106V90', 'M224 104C238 98 246 94 252 90L192 48']] },
  C1: { me: [252, 188], mates: [[98, 172]], foes: [[178, 126]], gk: [186, 44], puck: [243, 178], p: [['M238 176L112 116', 'M98 160L106 118 170 48'], ['M250 172C252 140 246 118 238 102L196 50'], ['M250 172C252 118 238 84 212 68 190 58 172 60 162 48']] },
  W0: { me: [216, 134], mates: [[118, 152], [250, 188]], foes: [[148, 104], [232, 88]], gk: [180, 44], puck: [184, 96], p: [['M208 124L190 102 200 44'], ['M208 124L186 100C164 94 146 82 152 62L166 46'], ['M212 120C220 94 212 72 198 58', 'M126 146L186 62']] },
  W1: { me: [180, 198], mates: [], foes: [[146, 224], [218, 222]], gk: [180, 56], puck: [180, 178], p: [['M180 172V142L194 38'], ['M180 172C180 126 198 100 178 78 162 66 150 56 162 40'], ['M180 172C170 140 190 112 180 88 174 74 204 68 206 54L194 38']] },
  OD0: { me: [196, 198], mates: [[80, 112], [292, 108], [164, 62]], foes: [[180, 152], [136, 112], [228, 108], [184, 78]], gk: [180, 44], puck: [184, 190], p: [['M186 182L182 48'], ['M180 188L94 122', 'M84 104L168 46'], ['M208 198H266L196 50']] },
  OD1: { me: [180, 220], mates: [[300, 124]], foes: [[118, 146], [242, 146]], gk: [180, 44], puck: [171, 208], p: [['M180 204C180 160 184 130 180 104L194 48'], ['M190 210L292 134', 'M298 114L200 50'], ['M172 206C146 210 118 206 112 186 108 174 120 168 130 176']] },
  DD0: { us: 1, me: [180, 112], mates: [], foes: [[264, 176], [92, 162]], gk: [186, 44], puck: [255, 166], foe: 'M250 160L190 56M248 168L104 160', p: [['M168 114L122 134'], ['M194 118L244 158'], ['M190 106L226 100']] },
  DD1: { us: 1, me: [204, 124], mates: [[128, 124], [254, 150]], foes: [[180, 204], [172, 70], [64, 116], [304, 112]], gk: [184, 44], puck: [170, 192], foe: 'M171 184L180 58', p: [['M196 134L178 164'], ['M192 122H172'], ['M198 112L180 82']] },
  G0: { us: 1, gkme: 1, me: [180, 46], mates: [[136, 216], [230, 214]], foes: [[180, 180]], puck: [180, 162], foe: 'M180 154C188 118 160 96 150 66', p: [['M180 64V112'], ['M160 60C168 70 192 70 200 60'], ['M170 62C160 66 148 58 140 42']] },
  G1: { us: 1, gkme: 1, me: [180, 46], mates: [[160, 88], [204, 90], [132, 56]], foes: [[146, 74], [226, 62], [182, 98], [236, 90]], puck: [194, 74], p: [['M166 58H144M194 58H216'], ['M190 58L202 78'], ['M180 64L188 76']] },
  E0: { me: [186, 74], mates: [[246, 196], [108, 180]], foes: [[156, 92], [220, 84]], gk: [180, 44], puck: [240, 182], foe: 'M236 174L196 88', p: [['M184 62V52'], ['M196 66L206 40'], ['M174 66C166 60 164 56 166 48']] },
  E1: { me: [160, 134], mates: [[70, 104], [250, 196]], foes: [[204, 130], [292, 104], [110, 190]], gk: [180, 44], puck: [262, 184], p: [['M146 136L100 152'], ['M174 134L188 132'], ['M164 120C176 104 198 104 206 116']] },
};
function play(pos, i, sel, c1, c2) {
  const D = PLAYS[pos + i], W = 360, H = 240, me = D.me, foe = '#6d7f8c', ring = (x, y) => `<circle cx="${x}" cy="${y}" r="35" fill="none" stroke="${RED}" stroke-width="2" opacity=".5"/><circle cx="${x}" cy="${y}" r="4" fill="${RED}" opacity=".6"/>`;
  const X = ([x, y]) => `<path d="M${x - 6} ${y - 6}l12 12M${x + 6} ${y - 6}l-12 12" stroke="${foe}" stroke-width="4" stroke-linecap="round"/>`, O = ([x, y]) => `<circle cx="${x}" cy="${y}" r="8" fill="${c1}" stroke="#fff" stroke-width="1.500"/>`, keeper = ([x, y], c) => `<rect x="${x - 11}" y="${y - 6}" width="22" height="12" rx="4" fill="${c}"/>`;
  return `<svg class="play" viewBox="0 0 ${W} ${H}" role="img" aria-label="The play from above. You’re number ${esc(G.p.num)}."><defs>${[['O', ORANGE], ['B', BLUE]].map(([n, c]) => `<marker id="tip${n}" viewBox="0 0 10 10" refX="7" refY="5" markerWidth="4" markerHeight="4" orient="auto-start-reverse"><path d="M0 0L10 5 0 10z" fill="${c}"/></marker>`).join('')}</defs>
  <path d="M0 ${H}V58C0 20 24 2 58 2H302c34 0 58 18 58 56V${H}Z" fill="#f4f9fc"/><path d="M1.500 ${H}V58C1.500 21 25 3.500 58 3.500H302c33 0 56.500 17.500 56.500 54.500V${H}" fill="none" stroke="#9fb4c2" stroke-width="3"/>
  <path d="M12 32H348" stroke="${RED}" stroke-width="2.400"/><path d="M0 226H360" stroke="${BLUE}" stroke-width="8"/>${ring(92, 98)}${ring(268, 98)}<path d="M158 32a22 22 0 0 0 44 0Z" fill="#b5daf0" stroke="${RED}" stroke-width="1.600"/><path d="M168 32V20h24v12" fill="#e3ebf0" stroke="${RED}" stroke-width="2.400"/>
  ${D.foe ? `<path d="${D.foe}" fill="none" stroke="${foe}" stroke-width="2.400" stroke-dasharray="2 6" stroke-linecap="round"/>` : ''}${D.foes.map(X).join('')}${D.mates.map(O).join('')}${D.gk ? keeper(D.gk, D.us ? c1 : foe) : ''}
  ${D.p.map((ds, j) => `<g class="route${sel === j ? ' on' : sel != null ? ' off' : ''}">${ds.map(d => `<path d="${d}" class="line" marker-end="url(#tip${sel === j ? 'O' : 'B'})"/>`).join('')}</g>`).join('')}
  ${D.gkme ? `<rect x="${me[0] - 19}" y="${me[1] - 12}" width="38" height="24" rx="7" fill="${c1}" stroke="#fff" stroke-width="2.500"/>` : `<circle cx="${me[0]}" cy="${me[1]}" r="14" fill="${c1}" stroke="#fff" stroke-width="2.500"/>`}<text x="${me[0]}" y="${me[1] + 5}" text-anchor="middle" class="me" fill="${on(c1)}">${esc(G.p.num)}</text><circle cx="${D.puck[0]}" cy="${D.puck[1]}" r="5" fill="#0d1318" stroke="#fff" stroke-width="1.500"/></svg>`;
}

/* ============================================================
   THE KETTLE, THE PHONE, YOUR TEETH AND SMALL MEDALS
   ============================================================ */
const kettle = (h = 190) => `<svg class="cup" width="${Math.round(h * .8)}" height="${h}" viewBox="0 0 160 200" aria-hidden="true">
  <path d="M22 156h116l7 40H15Z" fill="#5b3a24"/><path d="M22 156h116l2 11H20Z" fill="#78502f"/><path d="M52 172h56v15H52Z" fill="#d9b255"/><path d="M59 177h42M65 182h30" stroke="#8a6a21" stroke-width="1.600"/>
  <path d="M34 134h92v22H34Z" fill="#b9c4cd"/><path d="M34 134h92v6H34Z" fill="#e9eff3"/><path d="M41 146h13M60 146h13M79 146h13M98 146h13M41 151h13M60 151h13M79 151h13M98 151h13" stroke="#7f8d98" stroke-width="1.400"/>
  <path d="M46 62C46 20 122 20 122 62" fill="none" stroke="#39444d" stroke-width="9" stroke-linecap="round"/><path d="M34 84L10 60l8-8 28 20Z" fill="#aab6c0"/><path d="M8 58l12-9" stroke="#39444d" stroke-width="4" stroke-linecap="round"/>
  <path d="M84 56c36 0 52 30 52 54 0 16-12 24-24 24H56c-12 0-24-8-24-24 0-24 16-54 52-54Z" fill="#c9d3db"/><path d="M58 70c-12 10-17 25-16 40 0 10 6 17 14 20-5-22-3-43 2-60Z" fill="#fff" opacity=".8"/><path d="M112 66c14 12 20 28 19 43-1 16-10 23-20 24 7-22 7-46 1-67Z" fill="#8d9ba7" opacity=".7"/>
  <path d="M96 98c6-3 11 0 12 5s-5 9-10 6-7-8-2-11Z" fill="#a3b0bb"/><path d="M97 99c4-2 8 0 9 3" stroke="#fff" stroke-width="1.500" fill="none" opacity=".8"/>
  <path d="M60 58c6-9 42-9 48 0-8 6-40 6-48 0Z" fill="#dfe7ec" stroke="#8d9ba7" stroke-width="1.500"/><circle cx="84" cy="47" r="6" fill="#39444d"/></svg>`;
const phoneArt = () => `<svg width="210" height="170" viewBox="0 0 210 170" aria-hidden="true"><path d="M150 96c30 0 26 20 12 20s-16 18 0 18 16 18-2 18c-14 0-34 0-60 0" fill="none" stroke="#e8edf1" stroke-width="6" stroke-linecap="round"/><path d="M44 74h100c10 0 16 34 16 58 0 8-5 12-12 12H40c-7 0-12-4-12-12 0-24 6-58 16-58Z" fill="#f4efe2"/><path d="M28 126h132v6c0 8-5 12-12 12H40c-7 0-12-4-12-12Z" fill="#d9d0ba"/><circle cx="94" cy="107" r="25" fill="#d9d0ba"/><circle cx="94" cy="107" r="10" fill="#f4efe2"/>${Array.from({ length: 9 }, (_, i) => `<circle cx="${(94 + 17.5 * Math.cos(i * .62 - 2.6)).toFixed(1)}" cy="${(107 + 17.5 * Math.sin(i * .62 - 2.6)).toFixed(1)}" r="3.300" fill="#3b3f43"/>`).join('')}<g class="hs"><path d="M22 62c-6-22 8-34 26-32 20 3 24 14 46 14s26-11 46-14c18-2 32 10 26 32-2 7-8 9-15 8l-22-3c-6-1-9-5-9-11-14 5-38 5-52 0 0 6-3 10-9 11l-22 3c-7 1-13-1-15-8Z" fill="#f4efe2" stroke="#d9d0ba" stroke-width="2"/></g><path d="M8 22l8 10M4 44l12 3M180 22l-8 10M186 44l-12 3" stroke="#ffd84d" stroke-width="4" stroke-linecap="round" class="rings"/></svg>`;
/* all twenty-eight, or what's left of them */
function smile(gaps) {
  const g = new Set(gaps), W = 300, row = (r, y, h, dy) => Array.from({ length: 14 }, (_, i) => { const u = (i - 6.5) / 6.5, w = 17.5 - Math.abs(u) * 5, x = 150 + u * 118 * (1 - .06 * u * u) - w / 2, yy = y + dy * u * u, hh = h - Math.abs(u) * 5; return g.has(r * 14 + i) ? `<path d="M${(x + 3).toFixed(1)} ${(yy + hh / 2).toFixed(1)}h${(w - 6).toFixed(1)}" stroke="#a04048" stroke-width="2.500" stroke-linecap="round"/>` : `<rect x="${x.toFixed(1)}" y="${yy.toFixed(1)}" width="${w.toFixed(1)}" height="${hh.toFixed(1)}" rx="3.500" fill="#fffdf4"/>`; }).join('');
  return `<svg class="smile" viewBox="0 0 ${W} 92" role="img" aria-label="${28 - g.size} teeth left out of 28"><path d="M6 22C60 4 240 4 294 22c-10 46-70 66-144 66S16 68 6 22Z" fill="#4d1519"/><path d="M10 24C62 8 238 8 290 24" stroke="#c4646a" stroke-width="9" fill="none"/><path d="M34 62c44 24 188 24 232 0" stroke="#c4646a" stroke-width="9" fill="none"/>${row(0, 16, 25, 5)}${row(1, 55, 21, -14)}</svg>`;
}
function medal(kind) {
  const g = '#e0a100', d = '#a87400';
  if (kind === 'kettle') return '<svg width="28" height="28" viewBox="0 0 28 28" aria-hidden="true"><path d="M8 10C8 2 21 2 21 10" fill="none" stroke="#4a555e" stroke-width="2.200"/><path d="M5.500 14L1.500 9.500l2-1.700 5 3.700z" fill="#93a1ac"/><path d="M14.500 9c7 0 10 6 10 10.500 0 4-2.500 6-5 6h-10c-2.500 0-5-2-5-6C4.500 15 7.500 9 14.500 9z" fill="#b4c0ca"/><path d="M10 11.500c-2.500 2-3.700 5-3.500 8 .1 2 1 3.500 2.500 4.200-.8-4.700-.3-8.700 1-12.200z" fill="#fff"/></svg>';
  if (kind === 'cup') return `<svg width="28" height="28" viewBox="0 0 26 28" aria-hidden="true"><path d="M7 2h12v9a6 6 0 0 1-12 0z" fill="${g}"/><path d="M13 2h6v9a6 6 0 0 1-6 6z" fill="${d}" opacity=".5"/><path d="M7 4H3c0 5 1.500 7 5 7M19 4h4c0 5-1.500 7-5 7" fill="none" stroke="${g}" stroke-width="2"/><path d="M11.500 16h3v5h-3zM7 21h12v5H7z" fill="${d}"/></svg>`;
  if (kind === 'star') return `<svg width="28" height="28" viewBox="0 0 26 28" aria-hidden="true"><path d="M13 3l3 7.300 7.800.6-6 5 1.900 7.600L13 19.300l-6.700 4.200 1.900-7.600-6-5 7.800-.6z" fill="${g}"/></svg>`;
  return `<svg width="28" height="28" viewBox="0 0 26 28" aria-hidden="true"><path d="M6 1h6l3 9H9zM20 1h-6l-3 9h6z" fill="${BLUE}"/><circle cx="13" cy="18" r="8.500" fill="${g}"/><circle cx="13" cy="18" r="5.500" fill="none" stroke="${d}" stroke-width="1.500"/></svg>`;
}
const medalFor = a => /^Kettle/.test(a) ? 'kettle' : /champion/i.test(a) ? 'cup' : /all-star|all-american|MVP|of the year|valuable/i.test(a) ? 'star' : 'ribbon';
