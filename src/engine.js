/* ============================================================
   ENGINE: all the rules, no screens.
   G is the whole save. Every random number comes from G.r, so
   a saved career reloads to exactly the same future.
   ============================================================ */

let G = null;

/* ---------- small helpers ---------- */
const clamp = (x, a, b) => x < a ? a : x > b ? b : x;
function rnd() {
  let t = (G.r = (G.r + 0x6D2B79F5) | 0);
  t = Math.imul(t ^ (t >>> 15), t | 1);
  t ^= t + Math.imul(t ^ (t >>> 7), t | 61);
  return ((t ^ (t >>> 14)) >>> 0) / 4294967296;
}
const chance = p => rnd() < p;
const ri = (a, b) => a + Math.floor(rnd() * (b - a + 1));
const pickOf = a => a[Math.floor(rnd() * a.length)];
function gauss(m = 0, s = 1) { let u = 0; while (!u) u = rnd(); return m + s * Math.sqrt(-2 * Math.log(u)) * Math.cos(6.283185307 * rnd()); }
function pois(l) { if (l <= 0) return 0; if (l > 60) return Math.max(0, Math.round(gauss(l, Math.sqrt(l)))); const L = Math.exp(-l); let k = 0, p = 1; do { k++; p *= rnd(); } while (p > L); return k - 1; }
function shuffle(a) { for (let i = a.length - 1; i > 0; i--) { const j = Math.floor(rnd() * (i + 1)); [a[i], a[j]] = [a[j], a[i]]; } return a; }
const logi = x => 1 / (1 + Math.exp(-x));
function interp(tbl, x) {
  if (x <= tbl[0][0]) return tbl[0][1];
  for (let i = 1; i < tbl.length; i++) if (x <= tbl[i][0]) {
    const [a, b] = tbl[i - 1], [c, d] = tbl[i];
    return b + (d - b) * (x - a) / (c - a);
  }
  return tbl[tbl.length - 1][1];
}
const num = x => Math.round(x).toLocaleString('en-GB');
const ssn = y => `${y}–${String(y + 1).slice(2)}`;

const P = () => POS[G.p.pos];
const isG = () => G.p.pos === 'G', isE = () => G.p.pos === 'E', isD = () => /D/.test(G.p.pos);
const ovrOf = at => P().at.reduce((s, a) => s + at[a[0]] * a[3], 0);
const ovr = () => ovrOf(G.p.at);
const pro = () => G.lvl === 'P';
const regular = () => pro() && G.tier && G.tier <= 4;         // plays every night in the big league
const farmhand = () => pro() && G.tier >= 5 && G.tier <= 6;
const lastSeason = () => G.hist[G.hist.length - 1];
const teethLeft = () => 28 - G.gaps.length;

/* ---------- lines, pairs and the farm. tier 1-4 is the big team, 5 is in and out, 6 the farm, 7 juniors ---------- */
const KIND = { C: 'F', W: 'F', OD: 'D', DD: 'D', G: 'G', E: 'E' };
const kind = () => KIND[G.p.pos];
const BASE = 71.8;                                               // what it takes to hold a place on an ordinary team
const LINE = { F: [[14, 1], [9, 2], [4.5, 3], [0, 4], [-3, 5]], D: [[11, 1], [5, 2], [0, 3], [-3, 5]], G: [[8, 1], [.5, 4]], E: [[1.5, 4], [-2.5, 5]] };
const SHARE = { F: [0, 1, .82, .62, .42, .2, 0, 0], D: [0, 1, .8, .6, .6, .2, 0, 0], G: [0, .72, .72, .72, .26, 0, 0, 0], E: [0, 1, 1, 1, 1, .45, 0, 0] };
const ROLE = {
  F: ['', 'First line', 'Second line', 'Third line', 'Fourth line', 'Extra forward', 'Farm team', 'Juniors'], D: ['', 'First pair', 'Second pair', 'Third pair', 'Third pair', 'Extra defenceman', 'Farm team', 'Juniors'],
  G: ['', 'Starter', 'Starter', 'Starter', 'Backup', 'Third goalie', 'Farm team', 'Juniors'], E: ['', 'Fourth line', 'Fourth line', 'Fourth line', 'Fourth line', 'In and out', 'Farm team', 'Juniors'] };
const roleName = t => ROLE[kind()][t];
const share = t => SHARE[kind()][t] || 0;
const tierFor = d => { for (const [x, t] of LINE[kind()]) if (d >= x) return t; return 6; };
const roleWords = t => ({ F: ['', 'first line', 'second line', 'third line', 'fourth line', 'in and out of the team', 'starting on the farm'], D: ['', 'first pair', 'second pair', 'third pair', 'third pair', 'in and out of the team', 'starting on the farm'],
  G: ['', 'starter', 'starter', 'starter', 'backup', 'third goalie', 'starting on the farm'], E: ['', 'they’d like someone hit', 'they’d like someone hit', 'they’d like someone hit', 'they’d like someone hit', 'in and out of the team', 'starting on the farm'] })[kind()][t];

/* ---------- a nickname nobody asked for ---------- */
function nickname(name) {
  const last = name.trim().split(/\s+/).pop(), s = (/^(st|ste|de|la|le|al|el)[-.]/i.test(last) ? last : last.split('-')[0]).replace(/[^A-Za-z\u00C0-\u024F'’]/g, ''), V = 'aeiouyàáâãäåæèéêëìíîïòóôõöøœùúûüý', isV = c => !!c && V.includes(c.toLowerCase());
  const big = () => /^d/i.test(s) ? 'Deke' : s ? 'Big ' + s[0].toUpperCase() : 'Rook', known = { nguyen: 'Winner', singh: 'Singer', stpierre: 'Saint' }[s.toLowerCase()];
  if (known) return known;
  if (/^ste?[A-Z]/.test(s) || /^St-/i.test(last)) return 'Saint';
  if (/^(mc|mac)[A-Z]/i.test(s) && s.length > 5) return 'Macker';
  if (/^o['’]/i.test(s)) return 'Obie';
  if (s.length < 3 && ![...s].some(isV)) return big();
  const quiet = /[^aeiouy]e$/i.test(s) && s.length > 3, groups = (quiet ? s.slice(0, -1) : s.replace(/([^aeiouy])es$/i, '$1s')).toLowerCase().split(new RegExp(`[^${V}]+`)).filter(Boolean).length, z = s.slice(-1).toLowerCase(), y = s.slice(-2, -1); let w;
  if (!groups) return big();
  if (groups === 1) w = quiet ? s + 'y' : /[sxz]$/i.test(s) ? s + 'y' : isV(z) ? (/oy$|ay$|ey$/i.test(s) ? s + 'sy' : s + 'zy') : z === 'w' ? s + 'zy'          // one syllable: keep the whole name
    : /(sh|th|ch|ck|tt|dd|pp|dt|ff|gg|rk|lk)$/i.test(s) ? s + 'y' : /[klrbvg]/.test(z) ? s + 'sy' : /[nm]/.test(z) ? (isV(y) && !isV(s.slice(-3, -2)) ? s + z + 'er' : s + 'er') : isV(y) && !isV(s.slice(-3, -2)) ? s + z + 'y' : s + 'sy';
  else {                                                                                       // longer: just the front of it
    const m = s.match(new RegExp(`^([^${V}]*[${V}]+)([^${V}]*)`, 'i')); if (!m) return big();
    let [, a, b] = m; const two = b.slice(0, 2).toLowerCase(); b = /^(ck|sh|ch|th|ss|ll|tt|pp|rr|dd|st|sk|rk|lk|mp|nk|nd|nt|rt|lt|rd|ld|ff|zz|ht)$/.test(two) ? b.slice(0, 2) : b.slice(0, 1); w = a + b;
    const e = w.slice(-1).toLowerCase(); w = !b ? w + 'zy' : b.length === 2 ? w + 'y' : e === 'w' ? w + 'zy' : /[sxz]/.test(e) ? w + 'y' : /[tdpbf]/.test(e) ? w + e + 'y' : /[nm]/.test(e) ? w + e + 'er' : w + 'sy';
  }
  // some of these come out as something nobody should be called
  if (/n[iy]g|nger|negr|fag|tra+n|paki|spic|kike|kyk|gook|coon|dyk|chink|cunt|twat|jap|jew|hym|gyp|wop|dago|rap[ey]|nazi|cum|slut|whor|dick|cock|puss|tit+[sy]|shit|fuck|homo|poof|mong|spas|squaw|slant|bitch|arse|ass(y|er)|butt|anus|pis+[ye]|boob|kunt|gash|stoner|^blacky|^whitey|^yello/i.test(w)) w = big();
  return w[0].toUpperCase() + w.slice(1);
}

/* ---------- teeth: 0-13 along the top, 14-27 along the bottom. The front ones go first ---------- */
function loseTeeth(n) {
  let lost = 0;
  while (n-- > 0 && G.gaps.length < 24) {
    const list = Array.from({ length: 28 }, (_, i) => i).filter(i => !G.gaps.includes(i)), wt = i => (i < 14 ? 1 : .55) * Math.exp(-Math.pow(((i % 14) - 6.5) / 2.3, 2)) + .01;
    let r = rnd() * list.reduce((s, i) => s + wt(i), 0), t = list[0]; for (const i of list) if ((r -= wt(i)) <= 0) { t = i; break; }
    G.gaps.push(t); lost++;
  }
  return lost;
}

/* ---------- a new career ---------- */
function newGame(o) {
  G = {
    v: 2, r: (o.seed == null ? Math.floor(Math.random() * 2147483647) : o.seed) | 0,
    step: 'offer', yr: 2027, lvl: 'J',
    p: { name: o.name, num: o.num, pos: o.pos, age: 16, at: {}, cap: {}, stars: 3, look: o.look || 0 },
    coach: 50, room: 50, fam: 64, mil: 2, fame: 240, bank: .0003, fund: 0,
    form: 0, inj: 1, miss: 0, plan: 0, stock: 0,
    jr: null, team: null, tier: 0, con: null, pick: null, proY: 0, jrY: 0,
    hist: [], aw: {}, leg: 0, fl: {}, used: [], due: [], news: [], cards: [], earn: 0, peak: 0, tot: {}, totF: {}, rings: 0, L: null, S: null, nm: {},
    gaps: [], face: { scars: 0, nose: 0, eye: 0, beard: 0 },
  };
  const nm = G.nm, N = NAMES, p = G.p;
  nm.partner = pickOf(N.partner); nm.job = pickOf(N.job); nm.kids = shuffle([...N.kid]).slice(0, 3); nm.dog = pickOf(N.dog); nm.host = pickOf(N.host);
  nm.mate = pickOf(N.last); nm.heir = pickOf(N.last.filter(x => x !== nm.mate)); nm.coach = pickOf(N.first) + ' ' + pickOf(N.last); nm.nick = nickname(o.name);
  const top = clamp(gauss(o.pos === 'E' ? 77 : 80, 6.9), 60, 98);
  p.stars = clamp(Math.round((top + gauss(0, 4.5) - 62.5) / 6), 1, 5);
  const now = 47 + (top - 80) * .42 + gauss(0, 2);
  for (const [k, , t] of P().at) {
    if (t === 'X') { p.at[k] = ri(6, 12); p.cap[k] = 30; continue; }
    p.cap[k] = clamp(top + gauss(0, 4), 56, 99);
    p.at[k] = clamp(now + gauss(0, 4.5), 30, 68);
    if (t === 'T') { p.at[k] = clamp(gauss(56, 7), 38, 76); p.cap[k] = clamp(Math.max(p.at[k] + 14, top - 4), 60, 97); }
  }
  if (o.pos === 'E') loseTeeth(1);
  G.peak = ovr();
  G.cards = [juniorCard()];
  return G;
}

/* ---------- growing, ageing, wearing out ---------- */
const effAge = () => G.p.age + G.mil / 26;
function addAt(k, v) {               // past your natural limit, extra work only gets you half as far
  const p = G.p, a = p.at[k]; if (a == null) return;
  p.at[k] = clamp(v > 0 ? a + Math.min(v, Math.max(0, p.cap[k] - a)) + Math.max(0, v - Math.max(0, p.cap[k] - a)) * .5 : a + v, 5, 99); p.cap[k] = Math.max(p.cap[k], p.at[k]);
}
function addType(t, v) {            // a bump to one attribute of a kind, favouring the ones that matter
  const list = P().at.filter(a => a[2] === t && a[3] >= .05);
  if (!list.length) return;
  let r = rnd() * list.reduce((s, a) => s + a[3], 0);
  for (const a of list) if ((r -= a[3]) <= 0) return addAt(a[0], v);
  addAt(list[0][0], v);
}
const GROW = [[16.5, .235], [17.5, .215], [18.5, .195], [19.5, .185], [20.5, .175], [21.5, .165], [22.5, .15], [23.5, .13], [24.5, .115], [25.5, .1]];
function grow(q, sh) {
  const p = G.p, D = P(), e = effAge(), before = { ...p.at }, o0 = ovr();
  let f = e < 25.5 ? interp(GROW, e) : e < D.pk1 ? .1 : e <= D.pk2 ? .055 : .015;
  f *= isG() ? .88 : .95;
  let m = .4 + .6 * sh + clamp((q - o0) * .035, -.18, .2) + (G.plan > 0 ? .2 : G.plan < 0 ? -.22 : 0) + (G.fl.dev || 0);
  m = Math.max(.15, m);
  const over = Math.max(0, e - D.pk2);
  for (const [k, , t] of D.at) {
    if (t === 'X') { p.at[k] = clamp(p.at[k] + ri(-1, 1), 4, 24); continue; }
    const gap = Math.max(0, p.cap[k] - p.at[k]);
    let d = gap * f * m * (t === 'T' ? .6 : 1) + gauss(0, .7);
    if (over > 0) {
      if (t === 'P') d -= (1.6 + .9 * over) * (.75 + rnd() * .5);
      if (t === 'S') d -= .45 + .55 * over;
      if (t === 'T') d -= .6;
      if (t === 'M') d -= Math.max(-.1, .3 * (over - 2));
    }
    p.at[k] = clamp(p.at[k] + d, 5, 99);
  }
  G.peak = Math.max(G.peak, ovr());
  const ch = {};
  for (const [k] of D.at) ch[k] = Math.round(p.at[k]) - Math.round(before[k]);
  return { o0: Math.round(o0), o1: Math.round(ovr()), ch };
}
const formMod = () => clamp((G.room - 50) * .045 + (G.fam - 50) * .045 + G.form, -7, 7);

/* ---------- stats. rel is how good you were for that league, where 76 is ordinary ---------- */
const PPG = [[55, .06], [62, .12], [68, .18], [72, .26], [76, .42], [80, .62], [84, .84], [88, 1.06], [92, 1.29], [96, 1.54], [99, 1.76]];
const TOI = { F: [0, 20.4, 17.6, 14.4, 10.6, 9.4], D: [0, 24.6, 21, 17.4, 17.4, 15], E: [0, 7, 7, 7, 6.2, 5.2] };
function statLine(rel, gp, t, lvl) {
  const n = (m, s = .1) => Math.max(0, m * (1 + gauss(0, s))), pos = G.p.pos;
  if (gp <= 0) return {};
  if (pos === 'G') {
    const sa = Math.round(n(gp * (lvl === 'J' ? 30 : 28.4), .04)), pc = clamp(.9 + (rel - 74) * .00135 + gauss(0, .0032), .85, .945);
    return { gp, gs: gp, sa, sv: Math.round(sa * pc), so: pois(gp * clamp(.045 + (rel - 76) * .0036, .004, .16)) };
  }
  const k = { C: 1, W: .97, OD: .72, DD: .27, E: .085 }[pos], gs = { C: .37, W: .52, OD: .2, DD: .16, E: .5 }[pos], sh = lvl === 'P' ? share(t) : 1;
  const tot = interp(PPG, rel) * k * (.55 + .45 * sh) * (lvl === 'J' ? 1.42 : lvl === 'C' ? 1.2 : lvl === 'F' ? 1.08 : 1) * gp;
  const min = lvl === 'P' ? TOI[kind()][Math.min(t, 5)] : { F: 18, D: 22, E: 8 }[kind()];
  return { gp, g: pois(n(tot * gs, .08)), a: pois(n(tot * (1 - gs), .06)), pm: Math.round(gauss((rel - 76.5) * .85 * sh + ((G.S && G.S.str || 50) - 50) * .7, 6) * gp / 84),
    pim: Math.round(n(gp * { C: .34, W: .42, OD: .5, DD: .78, E: 2.35 }[pos], .15)), ft: pois(gp * { C: .008, W: .018, OD: .014, DD: .05, E: .19 }[pos] * (lvl === 'C' ? .1 : 1)),
    blk: Math.round(n(gp * ({ C: .6, W: .45, OD: 1.25, DD: 2.05, E: .3 }[pos] + (pos === 'DD' ? (G.p.at.tough - 70) * .018 : 0)), .1)), toi: Math.round(gp * (min + gauss(0, .5) + (rel - 78) * (kind() === 'E' ? .02 : .06))) };
}
function addStats(a, b) { const o = { ...a }; for (const k in b) o[k] = (o[k] || 0) + b[k]; return o; }
const signed = n => (n > 0 ? '+' : n < 0 ? '−' : '') + Math.abs(n);
const svp = s => s.sa ? '.' + String(Math.round(s.sv / s.sa * 1000)).padStart(3, '0') : '.000';
const ice = s => { const m = s.gp ? s.toi / s.gp : 0; return `${Math.floor(m)}:${String(Math.floor(m % 1 * 60)).padStart(2, '0')}`; };
function headline(s, pos = G.p.pos) {
  s = s || {}; const z = k => s[k] || 0;
  switch (pos) {
    case 'G': return [[num(z('w')), 'Wins'], [svp(s), 'Save rate'], [z('gs') ? ((z('sa') - z('sv')) / z('gs')).toFixed(2) : '0.00', 'Goals against'], [num(z('so')), 'Shutouts']];
    case 'OD': return [[num(z('g')), 'Goals'], [num(z('g') + z('a')), 'Points'], [signed(z('pm')), 'Plus-minus'], [ice(s), 'Ice time']];
    case 'DD': return [[num(z('blk')), 'Shots blocked'], [num(z('g') + z('a')), 'Points'], [signed(z('pm')), 'Plus-minus'], [ice(s), 'Ice time']];
    case 'E': return [[num(z('ft')), 'Fights'], [num(z('pim')), 'Penalty minutes'], [num(z('g')), 'Goals'], [ice(s), 'Ice time']];
    default: return [[num(z('g')), 'Goals'], [num(z('a')), 'Assists'], [num(z('g') + z('a')), 'Points'], [signed(z('pm')), 'Plus-minus']];
  }
}
/* one line for the history table */
function shortStat(s, pos = G.p.pos) {
  s = s || {}; const z = k => s[k] || 0;
  return pos === 'G' ? `${z('w')}\u00A0wins, ${svp(s)}` : pos === 'DD' ? `${z('blk')}\u00A0blocks, ${z('pm') ? signed(z('pm')) : 'even'}` : pos === 'E' ? `${z('ft')}\u00A0fights, ${z('g')}\u00A0G` : `${z('g')}\u00A0G, ${z('a')}\u00A0A`;
}
const GRADES = [[92.5, 'A+'], [88.5, 'A'], [85, 'A−'], [81.5, 'B+'], [78, 'B'], [74.5, 'B−'], [71, 'C+'], [67, 'C'], [63, 'C−'], [57, 'D'], [0, 'F']];
const gradeOf = q => GRADES.find(g => q >= g[0])[1];

/* ============================================================
   JUNIORS, AND COLLEGE. A college is the same thing with half the games, a cage on your helmet and some very old opponents
   ============================================================ */
const isCol = c => !!JUNIORS[c.id].col;
const halfOf = c => isCol(c) ? 17 : 34;                         // games before Christmas, and the same again after
const jrBase = c => [39.5, 44.5, 49.5][c.tier] + (isCol(c) ? 4 : 0);   // what it takes to hold a place
const jrBar = c => isCol(c) ? 56 : 52.5;                        // and what's ordinary in that league
function makeJunior(tier, avoid = [], col = 0, lg = '') {
  const c = pickOf(JUNIORS.filter(c => c.col === col && c.tier === tier && (!lg || c.lg === lg) && !avoid.includes(c.id))), s = clamp(gauss([44, 50, 58][tier], 5), 34, 70);
  return col ? { id: c.id, tier, s, bus: ri(2, 6), wk: 0, essay: ri(4, 12) * 500 } : { id: c.id, tier, s, bus: ri([10, 7, 5][tier], [17, 13, 11][tier]), wk: [60, 90, 150][tier] + ri(0, 4) * 10 };
}
const jrTier = c => tierFor(ovr() + (G.jr && G.jr.id === c.id ? (G.coach - 50) * .05 : 0) - jrBase(c));
function juniorOpt(c, verb) {
  const C = JUNIORS[c.id], t = Math.min(5, jrTier(c));
  return { t: `${C.col ? 'Go to college at' : verb} ${C.name}`, sub: `${(C.col ? TIERC : TIER)[c.tier]}, ${roleWords(t)}`, sub2: C.col ? `Longest essay: ${num(c.essay)} words` : `Longest bus ride: ${c.bus} hours`, a: 'jr', c, badge: ['jr', c.id] };
}
/* the colleges that would have you: the best one where you'd get a game, then one a step down. They've no use for a fighter */
function colleges(n) {
  const best = isE() ? -1 : [2, 1, 0].find(t => tierFor(ovr() - [43.5, 48.5, 53.5][t]) <= 4) ?? -1, out = [];
  if (best >= 0) for (const t of [best, Math.max(0, best - 1)].slice(0, n)) out.push(makeJunior(t, out.map(c => c.id), 1));
  return out;
}
function brochures(l) {
  const seen = G.used.includes('brochure') || G.fl.brochure; G.fl.brochure = 1;
  if (l.length > 1) return seen ? 'The man with the brochure’s back, and he’s brought another man with another brochure.' : 'Two men have been by with brochures. Your mom’s got two new mugs.';
  return seen ? `The man with the brochure’s back. It’s a new brochure, and it’s for ${JUNIORS[l[0].id].name}.` : `There’s a man here from ${JUNIORS[l[0].id].name}, with a brochure. He’s given your mom a mug.`;
}
function juniorCard() {
  const tiers = G.p.stars >= 5 ? [2, 2, 1] : [2, 1, 0], got = [];
  const opts = tiers.map(t => { const c = makeJunior(t, got); got.push(c.id); return juniorOpt(c, 'Go to'); });
  return { k: 'move', title: 'Three junior teams want you', text: starLine(), opts, pick: null };
}
function starLine() {
  return ['You’re sixteen. The scouting report says “willing”.', 'You’re sixteen. The scouting report says “good hands, bad skates, nice parents”.', 'You’re sixteen. Your mom’s already sewn your name into everything you own.',
    'You’re sixteen, and three grown men in windbreakers know your birthday.', 'You’re sixteen, and there’s been a piece about you on the national news. They pronounced the town wrong.'][G.p.stars - 1];
}
function nextJuniorCard() {
  const c = G.jr, h = lastSeason(), got = [c.id], opts = [];
  c.s = clamp(c.s * .6 + [44, 50, 58][c.tier] * .4 + gauss(0, 4.5), 34, 72);
  opts.push({ t: `Stay in ${JUNIORS[c.id].name}`, sub: `${cap1(roleWords(Math.min(5, jrTier(c))))}, same bed`, a: 'stay', badge: ['jr', c.id] });
  const want = c.tier < 2 && h.q >= 77 ? [c.tier + 1, c.tier] : h.tier >= 4 && c.tier > 0 ? [c.tier - 1, c.tier] : [c.tier];
  for (const t of want) { const n = makeJunior(t, got, 0, JUNIORS[c.id].lg); got.push(n.id); opts.push(juniorOpt(n, 'Ask to go to')); }     // trades stay inside the league
  const col = h.q >= 72 ? colleges(1) : []; for (const n of col) opts.push(juniorOpt(n));
  return { k: 'move', col: col.length, title: col.length ? 'Stay, ask for a trade or go to college?' : 'Stay or ask for a trade?', text: 'Juniors get traded all the time. It’s mostly for other juniors, and once for a photocopier.' + (col.length ? ' ' + brochures(col) : ''), opts, pick: null };
}
/* you can't play on the farm until you're twenty, so you need somewhere to go if the big club sends you back */
function fallbackCard() {
  const c = G.jr, cols = c && !isCol(c) && tierFor(campScore(G.team, G.con) - 1.5) >= 5 ? colleges(2) : []; if (!cols.length) return null;
  return { k: 'move', title: 'Where will you play if you don’t make it?', text: `They’ll send you back if you’re not ready, and you’re too young for the farm. ${brochures(cols)}`, pick: null,
    opts: [{ t: `Go back to ${JUNIORS[c.id].name}`, sub: `${cap1(roleWords(Math.min(5, jrTier(c))))}, same bed`, a: 'stay', badge: ['jr', c.id] }, ...cols.map(n => juniorOpt(n))] };
}
function jrSummer() {
  G.step = 'junior'; G.cards = [];
  if (G.jrY > 0) G.cards.push(nextJuniorCard());
  G.cards.push(...draw('jr', G.jrY === 0 ? 2 : 1));
}
/* the first half, up to Christmas */
function jrStart() {
  const c = G.jr;
  G.S = { jr: 1, me: 0, str: c.s, res: '', w: 0, l: 0, o: 0, st: {}, note: G.S && G.S.note2 || [], form2: 0, sit: 0, qs: 0, qw: 0, gp: 0 };
  if (isCol(c)) G.S.note.push(line('campus'));
  G.tier = Math.min(5, jrTier(c)); if (G.tier === 5 && kind() !== 'E' && chance(.5)) G.tier = kind() === 'D' ? 3 : 4;
  jrPart(halfOf(c));
  const o = ovr(), good = o >= (G.p.age >= 19 ? 68.5 : G.p.age === 18 ? 66 : 64.5) && !isE();
  if (good && G.p.age >= 17 && !G.S.hurt && !(G.fl.wj >= 2)) { G.fl.wj = (G.fl.wj || 0) + 1; G.cards = draw('xmas', 1); if (G.cards.length) { G.step = 'mid'; return; } }
  jrEnd();
}
function jrPart(n) {
  const S = G.S, c = G.jr, col = isCol(c), q = ovr() + formMod() + S.form2 + gauss(0, 2.6), rel = q - (c.tier + jrBar(c)) + 76;
  let gp = n - Math.min(n, (S.first ? 0 : Math.round(G.miss * .8)) + S.sit); S.sit = 0;
  if (!S.hurt && chance(P().hurt * 1.05 * G.inj * (col ? .6 : 1))) { const h = rollInjury(); S.hurt = h; const out = Math.min(gp, h.sev === 2 ? gp : Math.round(h.g * .8)); gp -= out; if (out) S.note.push(`Missed ${out} game${out > 1 ? 's' : ''} with ${h.n}.`); G.mil += [1, 2, 7][h.sev]; }
  S.first = 1;
  const sh = isG() ? (G.tier <= 3 ? .72 : .4) : G.tier === 5 ? .7 : 1, mine = Math.round(gp * sh);
  S.str = c.s + (rel - 76) * P().boost * (isG() ? sh : 1) * (gp / n);
  const r = results(n, S.str); S.res += r;
  let st = statLine(rel - (G.tier >= 4 ? 2 : 0), mine, 1, col ? 'C' : 'J'); if (isG()) st = { ...st, ...starts(r, mine) };
  S.st = addStats(S.st, st); S.gp += mine; S.qs += rel * mine; S.qw += mine;
}
function jrEnd() {
  const S = G.S, c = G.jr, col = isCol(c), n = halfOf(c), par = ovr() - jrBar(c) + 76;
  jrPart(n); tally(S);
  const q = S.qw ? S.qs / S.qw : par, aw = [], pts = S.w * 2 + S.o; let end = '', won = 0, r = 0;
  if (col) {                                                     // the best of them play one-night knockouts for it
    if (pts >= 41) { while (r < 4 && chance(logi((S.str - 53) / 10))) r++; won = r === 4; end = won ? 'Won the Flask, which is what the colleges play for. It’s the chemistry kind.' : ['Out of the national tournament in one night.', 'Won a game at the national tournament, and then lost one.', 'Lost in the final four.', 'Lost the final. The Flask’s got measurements up the side, so you know how close you got.'][r]; }
    else end = 'Didn’t make the national tournament. You had an exam that week anyway.';
  } else if (pts >= 62) { while (r < 4 && chance(logi((S.str - 54.5) / 6.5))) r++; won = r === 4; end = won ? 'Won the Thermos, which is what juniors play for.' : ['Out in the first round.', 'Out in the second round.', 'Lost in the third round.', 'Lost the final. You could see your reflection in the Thermos.'][r]; }
  else end = 'Missed the playoffs. Home by Easter.';
  if (won) aw.push(col ? 'Flask champion' : 'Thermos champion');
  if (S.gp > n * 1.18) { if (q >= 86 && chance(.7)) aw.push(col ? 'All-American' : 'Junior all-star'); if (q >= 92 && chance(.5)) aw.push(col ? 'College player of the year' : 'Junior player of the year'); }
  if (S.wj) aw.push(S.wj);
  aw.forEach(a => G.aw[a] = (G.aw[a] || 0) + 1);
  const pay = c.wk * 34 / 1e6; G.bank += pay * .4; G.earn += pay;
  G.fame = Math.round(G.fame * (1.3 + clamp((q - 74) * .035, -.1, 1)) + (S.wj ? 26000 : 0));
  let yd = Math.min(Math.max(0, 7 - G.leg), .7 + (q >= 82 ? .5 : 0) + (won ? .7 : 0) + (aw.some(a => /player of the year/.test(a)) ? .8 : 0) + (S.wj ? 1.2 : 0));
  G.leg += yd;
  const lost = seasonTeeth(S.gp / 68 * (col ? .15 : .8), S);     // colleges make you wear a cage
  G.fl.dev = [-.04, 0, .07][c.tier];
  const gr = grow(ovr() + (q - par), Math.min(1, S.gp / (n * 1.65)) * (G.tier >= 4 ? .8 : 1)); G.fl.dev = 0;
  G.mil = clamp(G.mil + P().wear * (col ? .22 : .4) + c.bus * .05 + (G.plan > 0 ? 2 : G.plan < 0 ? -3 : 0) - 1.4, 0, 100);
  G.face.beard = 0;
  G.hist.push({ yr: G.yr, age: G.p.age, lvl: 'J', t: c.id, tier: G.tier, role: roleName(G.tier), gp: S.gp, st: S.st, q, gr: S.gp > 8 ? gradeOf(q) : null, ...gr, w: S.w, l: S.l, o: S.o, res: S.res, end, aw, note: S.note, yd, pay, net: pay * .4, lost, champ: won });
  if (S.hurt && S.hurt.sev === 2) G.fl.rehab = S.hurt.n;
  G.jrY++; settle(); G.step = 'jreport';
}
/* people forget the good and the bad a little every summer */
function settle() { G.form = 0; G.inj = 1; G.miss = 0; G.plan = 0; G.coach = Math.round(G.coach); G.room = 50 + (G.room - 50) * .84; G.fam = 54 + (G.fam - 54) * .86; }

/* ---------- results: W, L, or O for an overtime loss ---------- */
function results(n, str) { let r = ''; const p = clamp(logi((str - 50) * .062), .16, .84); for (let i = 0; i < n; i++) r += chance(p) ? 'W' : chance(.23) ? 'O' : 'L'; return r; }
function tally(S) { S.w = S.l = S.o = 0; for (const c of S.res) c === 'W' ? S.w++ : c === 'O' ? S.o++ : S.l++; }
/* a goalie's own record from the nights he started */
function starts(r, n) { const a = shuffle([...r]).slice(0, n), c = x => a.filter(y => y === x).length; return { w: c('W'), l: c('L'), ol: c('O') }; }
/* what the season did to your face */
const awayRink = S => !S.jr ? pickOf(TEAMS).at : isCol(G.jr) ? pickOf(['Michigan', 'Maine', 'North Dakota', 'Vermont', 'Wisconsin', 'Alaska', 'Ohio', 'Minnesota']) : pickOf(JUNIORS.filter(j => !j.col)).name;
function seasonTeeth(load, S) {
  const n = loseTeeth(pois(P().teeth * load)), f = G.face;
  if (n) S.note.push(n === 1 ? line('tooth', awayRink(S)) : line('teeth', ['', '', 'Two', 'Three', 'Four', 'Five'][Math.min(5, n)]));
  if (f.scars < 4 && chance({ C: .11, W: .11, OD: .11, DD: .17, G: .02, E: .34 }[G.p.pos] * load)) f.scars++;
  if (f.nose < 2 && chance({ C: .04, W: .04, OD: .04, DD: .07, G: .005, E: .17 }[G.p.pos] * load)) { f.nose++; S.note.push(line('nose')); }
  f.eye = isE() ? (chance(.6) ? 1 : 0) : chance(.07 * load) ? 1 : 0;
  return n;
}

/* ============================================================
   THE DRAFT: seven rounds, 224 names
   ============================================================ */
const capOf = () => P().at.reduce((s, a) => s + G.p.cap[a[0]] * a[3], 0);
function draftScore() {
  const h = lastSeason();
  return ovr() * .62 + capOf() * .38 + (h && h.gp ? clamp((h.q - 76) * .12, -2, 2.6) : -1) + P().val + G.stock;
}
const SCORE2PICK = [[64, 320], [67.2, 225], [69.4, 150], [71.7, 90], [73.5, 52], [75, 31], [77, 12], [79.3, 5], [81.2, 2], [82.5, 1]];
const pickFrom = s => Math.round(interp(SCORE2PICK, s));
const roundOf = k => Math.min(7, Math.ceil(k / 32));
const ORD = ['', 'first', 'second', 'third', 'fourth', 'fifth', 'sixth', 'seventh'];
function projection() {
  const k = pickFrom(draftScore());
  return k > 224 ? 'You’re not on anybody’s list yet.' : k <= 3 ? 'You’re down to go in the top three.' : k <= 10 ? 'You’re down to go in the top ten.' : `You’re down as a ${ORD[roundOf(k)]}-rounder, at about pick ${k}.`;
}
function runDraft() {
  initLeague();
  G.fl.sc = draftScore() - P().val; G.fl.proj = pickFrom(draftScore());
  let k = pickFrom(draftScore() + gauss(0, 1.1));
  if (k <= 5) k = clamp(k + ri(-1, 2), 1, 8); else k = Math.round(k * (1 + gauss(0, .1)));
  G.lvl = 'P'; G.tier = 7;
  if (k > 224) { G.pick = null; G.fl.undrafted = 1; }
  else {
    G.pick = clamp(k, 1, 224);
    G.team = [...TEAMS.keys()].sort((a, b) => G.L.s[a] - G.L.s[b])[(G.pick - 1) % 32];
    G.con = firstDeal(interp(FIRSTPAY, G.pick));
    G.leg += roundOf(G.pick) === 1 ? 1.6 : .8;
    G.fame = Math.round(G.fame * 1.3 + (G.pick <= 3 ? 90000 : roundOf(G.pick) === 1 ? 26000 : 3500) * P().fame);
  }
  G.step = 'draft';
}
const firstDeal = aav => ({ type: 'first', yrs: 3, left: 3, aav, farm: FARMPAY, paid: 0 });
function undraftedCard() {
  const ids = shuffle([...TEAMS.keys()]).sort((a, b) => G.L.d[a] - G.L.d[b]), three = [ids[0], ids[ri(2, 8)], ids[ri(12, 24)]].sort((a, b) => G.L.s[b] - G.L.s[a]);
  return { k: 'move', title: 'Nobody took you. Three teams called anyway', text: 'Two hundred and twenty-four names, none of them yours. But somebody has to fill out training camp, and you own your own skates.', pick: null,
    opts: three.map(t => ({ t: `Try out for the ${full(t)}`, sub: G.L.d[t] < -1 ? 'Short of bodies' : G.L.d[t] < 1.2 ? 'A few people ahead of you' : 'A lot of people ahead of you', sub2: `Farm team: ${farmFull(t)}`, a: 'join', team: t, badge: ['team', t] })) };
}

/* ============================================================
   THE LEAGUE
   ============================================================ */
function initLeague() {
  const L = { s: [], d: [], co: [], job: [] };
  for (let i = 0; i < 32; i++) { L.s.push(clamp(gauss(50, 5.6), 35, 65)); L.d.push(clamp(gauss(0, 2), -4.5, 4.5)); L.co.push(pickOf(NAMES.first) + ' ' + pickOf(NAMES.last)); L.job.push(1); }
  for (const i of shuffle([...TEAMS.keys()]).slice(0, 9)) L.job[i] = 0;                       // teams with no use for an enforcer
  G.L = L;
}
function ageLeague() {
  const L = G.L;
  for (let i = 0; i < 32; i++) { L.s[i] = clamp(50 + (L.s[i] - 50) * .7 + gauss(0, 4.1), 34, 66); L.d[i] = clamp(L.d[i] * .55 + gauss(0, 1.7), -5, 5); }
  if (chance(.62)) { const w = [...TEAMS.keys()].filter(i => L.job[i] && (i !== G.team || chance(.3))); if (w.length > 7) L.job[pickOf(w)] = 0; }
}
const strength = t => G.L.s[t] + (t === G.team ? G.S.me : 0);
/* everybody else's season, worked out in one go */
function restOfLeague() {
  return TEAMS.map(t => { const w = clamp(Math.round(gauss(41.5 + (G.L.s[t.id] - 50) * 1.05, 3.6)), 14, 64), o = clamp(ri(5, 13), 0, 84 - w); return [w, 84 - w - o, o]; });
}
const recOf = t => t === G.team ? [G.S.w, G.S.l, G.S.o] : G.S.oth[t];
const ptsOf = t => { const r = recOf(t); return r[0] * 2 + r[2]; };
const byPts = (a, b) => ptsOf(b) - ptsOf(a) || recOf(b)[0] - recOf(a)[0] || a - b;
const divTable = (t = G.team) => TEAMS.filter(x => x.dv === TEAMS[t].dv).map(x => x.id).sort(byPts);
function seedsOf(conf) {
  const all = TEAMS.filter(t => t.conf === conf).map(t => t.id), win = [0, 1].map(d => divTable(TEAMS.find(t => t.dv === conf * 2 + d).id)[0]).sort(byPts);
  return [...win, ...all.filter(t => !win.includes(t)).sort(byPts).slice(0, 6)];
}
function series(a, b) { const p = clamp(logi((strength(a) - strength(b)) * .06), .2, .8); let x = 0, y = 0; while (x < 4 && y < 4) chance(p) ? x++ : y++; return [x, y]; }
const ROUNDS = ['First round', 'Second round', 'Conference final'];
function runPlayoffs() {
  const S = G.S; S.po = []; const last = [];
  for (const conf of [0, 1]) {
    const sd = seedsOf(conf); if (sd.includes(G.team)) S.seed = sd.indexOf(G.team) + 1;
    let alive = sd;
    for (let r = 0; r < 3; r++) {
      alive = [...alive].sort((a, b) => sd.indexOf(a) - sd.indexOf(b)); const next = [];
      for (let i = 0; i < alive.length / 2; i++) {
        const a = alive[i], b = alive[alive.length - 1 - i], [x, y] = series(a, b), w = x > y ? a : b; next.push(w);
        if (a === G.team || b === G.team) S.po.push({ r: ROUNDS[r], o: a === G.team ? b : a, us: a === G.team ? x : y, them: a === G.team ? y : x, won: w === G.team });
      }
      alive = next;
    }
    last.push(alive[0]);
  }
  S.fin = last;
}

/* ---------- injuries ---------- */
const HURTS = [
  [['a bruised foot', 3], ['a jammed thumb', 3], ['a tight groin', 5], ['a stiff neck', 2], ['a charley horse', 4]],
  [['a broken hand', 15], ['a high ankle sprain', 17], ['a cracked rib', 10], ['a separated shoulder', 19], ['a broken jaw', 14], ['a broken toe', 8]],
  [['a torn knee ligament', 60], ['a torn shoulder', 60], ['a ruptured Achilles', 60], ['a broken leg', 60]]];
function rollInjury() { const r = rnd(), sev = r < .5 ? 0 : r < .83 ? 1 : 2, h = pickOf(HURTS[sev]); return { n: h[0], g: h[1], sev }; }

/* ============================================================
   A PRO SEASON, IN PARTS
   ============================================================ */
function capital() {                                            // teams are patient with their own high picks
  if (G.proY >= 3) return 0;
  const k = G.pick, b = !k ? 0 : k <= 3 ? 7.5 : k <= 10 ? 5 : k <= 32 ? 2.8 : k <= 64 ? 1 : 0;
  return b * [1, .7, .35][G.proY];
}
const campScore = (t, con) => ovr() + (t === G.team ? (G.coach - 50) * .05 : 0) + (t === G.team ? capital() : 0) + Math.min(2.5, Math.max(0, (con ? con.aav : 0) - 1.4) * .3) - BASE - G.L.d[t] - (isE() && !G.L.job[t] ? 7 : 0);
function startSeason() {
  const age = G.p.age, notes = [];
  let t = tierFor(campScore(G.team, G.con) + gauss(0, 1.1));
  if (t >= 5 && age < 20 && !(age === 19 && ovr() >= 66 && chance(.5))) {       // too young for the farm
    const next = G.fl.next; delete G.fl.next;                                   // once you've been paid to play, no college will have you back, but your old junior team will
    G.fl.back = (G.fl.back || 0) + 1; if (next) { G.fl.old = G.jr; G.jr = next; } else { if (!G.jr || (G.proY && isCol(G.jr))) G.jr = G.fl.old || makeJunior(1); G.jr.s = clamp(G.jr.s * .7 + 16 + gauss(0, 4), 36, 72); }
    G.S = { note2: [line(next ? 'sentcol' : 'sentback', JUNIORS[G.jr.id].name)] }; return jrStart();
  }
  delete G.fl.next;
  if (t === 6 && G.con.type === 'one' && G.proY >= 3) {                           // to get to the farm you have to clear waivers
    const want = [...TEAMS.keys()].filter(x => x !== G.team && tierFor(campScore(x, G.con)) <= 4);
    if (want.length && G.con.aav < 3 && chance(.45)) { const x = pickOf(want), c = G.con; arrive(x); G.con = c; notes.push(line('claimed', 'the ' + full(x))); t = tierFor(campScore(x, c)); }
    else notes.push(line('cleared', farmShort(G.team)));
  } else if (t === 6 && G.fl.wasUp) notes.push(line('down', farmShort(G.team)));
  else if (t <= 4 && !G.fl.wasUp) { notes.push(line('madeit', TEAMS[G.team].at)); G.fl.wasUp = 1; if (!G.fl.debut) G.fl.debut = G.yr; }
  G.tier = t;
  G.S = { me: 0, str: 50, res: '', fres: '', w: 0, l: 0, o: 0, oth: restOfLeague(), gp: 0, gpF: 0, st: {}, stF: {}, qs: 0, qw: 0, qf: 0, note: notes, po: [], seed: 0, form2: 0, out: false, sit: 0, tier0: t, team0: G.team, load: 0, fs: clamp(gauss(50, 6), 36, 64) };
  const S = G.S; let gp = 50 - Math.min(50, G.miss);
  if (gp > 0 && chance(P().hurt * G.inj * (.7 + G.mil / 90) * (t === 5 ? .7 : 1))) { S.hurt = rollInjury(); G.mil += [1, 3, 8][S.hurt.sev]; gp = Math.max(1, gp - ri(0, 8)); if (S.hurt.sev === 2) S.out = true; }
  part(gp, 50, formMod());
  G.cards = midCards();
  G.step = 'mid';
}
/* a stretch of the schedule: how you played, and what it did for the team */
function part(gp, of, form) {
  const S = G.S, t = G.tier, sh = share(t), q = ovr() + form + gauss(0, 2.5), two = t === 5;
  const mine = Math.round(gp * (isG() ? sh : two ? (isE() ? .6 : .42) : t === 6 ? 0 : 1)), away = t === 6 ? Math.round(gp * .86 * (isG() ? .7 : 1)) : two && G.con.type !== 'one' ? Math.round(gp * .38) : 0;
  S.me = (q - 76) * P().boost * sh * (gp / of); S.str = strength(G.team);
  const r = results(of, S.str); S.res += r; tally(S);
  if (mine > 0) {
    let st = statLine(q, mine, t, 'P'); if (isG()) st = { ...st, ...starts(r, mine) };
    S.st = addStats(S.st, st); S.gp += mine; S.qs += q * mine; S.qw += mine;
  }
  const fr = results(Math.round(of * .86), S.fs + (away ? (q - 66) * .35 : 0)); S.fres += fr;
  if (away > 0) { let st = statLine(q + 8.5, away, 1, 'F'); if (isG()) st = { ...st, ...starts(fr, away) }; S.stF = addStats(S.stF, st); S.gpF += away; S.qf += q * away; }
  S.lastq = q; S.load += (mine * (isG() ? 1.35 : 1) + away * .8) / 84;
}
const olympics = () => (G.yr + 1) % 4 === 2;
function midCards() {
  const S = G.S, t = G.tier, city = TEAMS[G.team].city;
  if (S.hurt && S.hurt.sev === 2) return [{ k: 'ir', title: 'Your season’s over', text: `It’s ${S.hurt.n}. The team’s announced it as “${/knee|leg|Achilles/.test(S.hurt.n) ? 'lower' : 'upper'} body”, as if there’s a mystery.`, pick: null, opts: [
    { t: 'Stay around the team', fx: { room: 7, fam: -2 }, r: 'You sat in the press box in a suit and ate popcorn in a leadership role.' },
    { t: 'Go home and heal', fx: { fam: 9, mil: -3 }, r: 'Your mom set up the pull-out couch and has been calling it “the ward”.' },
    { t: 'Do some television', fx: { fame: 1.3, coach: -3 }, r: 'They gave you a pen that draws on the screen. They’ve asked for the pen back.' }] }];
  if (S.hurt && chance(.2)) { S.head = 1; return [{ k: 'ev', id: 'head', pick: null }]; }
  if (S.hurt) {
    const h = S.hurt; return [{ k: 'hurt', title: `You’ve got ${h.n}`, text: line(h.sev ? 'hurt1' : 'hurt0'), pick: null, opts: [
      { t: 'Tape it and play', a: 'thru', sub: 'Miss nothing. You won’t be at your best', chips: [['bad', 'More wear'], ['bad', 'Form'], ['good', 'Coach']] },
      { t: 'Sit until it’s nearly right', a: 'sit', sub: `Miss about ${Math.max(1, Math.ceil(h.g / 2))} games`, chips: [['bad', 'A little wear']] },
      { t: 'Wait until it’s properly healed', a: 'full', sub: `Miss about ${h.g + 2} games`, chips: [['good', 'No extra wear'], ['bad', 'Coach']] }] }];
  }
  if (t === 6) { const d = campScore(G.team, G.con); if (chance(d > -4.5 ? .56 : d > -7 ? .3 : d > -10 ? .1 : .015)) return [callUp()]; return draw('midf', 1); }
  if (t === 5 && chance(.4)) return [nextIn()];
  if (olympics() && ovr() >= 84.5 && !isE() && S.lastq > 82) return draw('oly', 1);
  if (S.team0 === G.team && !G.con.ntc && G.proY >= 1 && !G.fl.traded && chance(t <= 2 ? .075 : .11)) return [traded()];
  if (t >= 2 && t <= 4 && !isG() && !(G.pick && G.pick <= 10 && G.proY < 2) && S.lastq < ovr() + .5 && chance(.2)) return [scratched()];
  if (isG() && t === 1 && S.lastq < ovr() - 1 && chance(.36)) return [scratched()];
  return draw('mid', 1);
}
function callUp() {
  const T = TEAMS[G.team], w = T.farm.trip;
  return { k: 'call', title: 'It’s ten to two, and the phone’s ringing', text: w ? line('call', T.at) : line('callnear', 'the ' + T.name), pick: null, opts: [
    { t: ['Go there right now', 'Drive there right now', 'Get on the first flight'][w], fx: { coach: 5, mil: 1 }, f2: 1.2, r: line(['walked', 'drove', 'flew'][w], T.at) },
    { t: 'Phone your parents first', fx: { fam: 8 }, f2: .5, r: 'Your dad said “good, good, good” and hung up. They beat you to the rink.' },
    { t: 'Ask who’s hurt', fx: { room: 7, coach: -1 }, f2: 0, r: `It was the guy whose stall you got. He’d left you a note. It said “the tap on the left is hot”.` }] };
}
function nextIn() {
  return { k: 'next', title: 'Somebody’s hurt, and you’re in', text: line('next'), pick: null, opts: [
    { t: 'Be dressed before they’ve finished asking', fx: { coach: 5 }, f2: 1.5, r: 'You had one skate on already. You’d had it on since breakfast.' },
    { t: 'Ask the coach to keep it simple', fx: { coach: 3, mind: 2 }, f2: .6, r: '“Get it out, get it in, get off,” he said. You’ve had it printed on a mug.' },
    { t: 'Check on the guy who’s hurt', fx: { room: 9, coach: -1 }, f2: 0, r: 'He told you which of their guys to watch out for. It was all of them.' }] };
}
function scratched() {
  const n = pickOf(NAMES.last), g = isG();
  return { k: 'bench', title: g ? 'You’ve lost the net' : 'You’re a healthy scratch', text: line(g ? 'net' : 'scratch', n), pick: null, opts: [
    { t: 'Skate with the kids after practice', p: .55, fx: { room: 5, coach: 4 }, back: 1, yr: `${n} lasted eight days. You’re back in, and you’ve got soup on one good suit.`, nr: `You worked like a rookie. ${n} scored on Tuesday, which was rude.` },
    { t: 'Ask what he wants from you', p: .45, fx: { mind: 2, coach: 2 }, back: 1, yr: 'He drew it on the back of a receipt. It made sense. You’ve kept the receipt.', nr: 'He said “more”. You asked more what. He said “exactly”.' },
    { t: 'Mention it to a reporter', p: .22, fx: { coach: -11, room: -4, fame: 1.15 }, back: 1, yr: 'It worked. Everybody hates that it worked.', nr: 'He’s read it. He’s read it out, in a voice.' }] };
}
function traded() {
  const S = G.S, me = ptsNow(), ids = shuffle([...TEAMS.keys()].filter(t => t !== G.team && (me > 1.15 ? G.L.s[t] < 51 : G.L.s[t] > 49))), t = ids[0], T = TEAMS[t], n = pickOf(NAMES.last);
  return { k: 'traded', team: t, title: `You’ve been traded to the ${full(t)}`, text: line('traded', `${n} and a ${pickOf(['second', 'third', 'fourth', 'sixth'])}-round pick`), pick: null, opts: [
    { t: 'Get on the next flight', fx: { coach: 5, fam: -5 }, f2: .8, r: `You landed at five and played at seven. You passed it to somebody on the other team, out of habit.` },
    { t: 'Take a day to say goodbye', fx: { fam: 3, room: -2 }, f2: -.4, r: 'It took nineteen minutes. You spent the rest of the day in a parking lot.' },
    { t: 'Drive, with everything you own', fx: { fam: 5, coach: -4 }, f2: 0, r: 'It was eleven hundred kilometres with a barbecue on the back seat. You had a really nice time.' }] };
}
const ptsNow = () => (G.S.w * 2 + G.S.o) / Math.max(1, G.S.res.length);
function secondHalf() {
  const S = G.S; let gp = 34 - Math.min(34, S.sit); if (S.out) gp = 0;
  if (gp > 4 && chance(P().hurt * .75 * G.inj * (.7 + G.mil / 90) * (S.hurt ? 1.2 : 1))) {
    const h = rollInjury(), out = Math.min(gp, h.sev === 2 ? gp - ri(0, 12) : h.g); gp -= out; G.mil += [1, 3, 8][h.sev];
    if (h.sev === 2) { S.out = true; S.hurt = h; S.note.push(`Your season ended early with ${h.n}.`); } else S.note.push(`Missed ${out} game${out > 1 ? 's' : ''} late on with ${h.n}.`);
  }
  part(gp, 34, formMod() + S.form2);
  if (S.out) S.me = 0;
  runPlayoffs();
  if (S.fin.includes(G.team)) {
    S.opp = S.fin[0] === G.team ? S.fin[1] : S.fin[0];
    if (!S.out && G.tier <= (isG() ? 1 : 5)) { G.cards = [finalCard()]; G.step = 'final'; return; }
    const [x, y] = series(G.team, S.opp); S.po.push({ r: 'Final', o: S.opp, us: x, them: y, won: x > y }); S.champ = x > y ? G.team : S.opp;
  } else { const [x, y] = series(S.fin[0], S.fin[1]); S.champ = x > y ? S.fin[0] : S.fin[1]; }
  endSeason();
}

/* ---------- game seven, overtime ---------- */
function finalCard() {
  const list = FINALS[G.p.pos], seen = G.fl.finals || [], left = list.map((_, i) => i).filter(i => !seen.includes(i)), i = pickOf(left.length ? left : list.map((_, i) => i));
  G.fl.finals = left.length ? [...seen, i] : [i];
  const n = pickOf([1, 2, 2, 3, 3, 4]); return { k: 'final', i, s: [n, n], pick: null };
}
const finalOdds = k => clamp(.17 + (G.p.at[k] - 50) * .0092 + formMod() * .008, .2, .74);
function settleFinal(card) {
  const S = G.S, sc = FINALS[G.p.pos][card.i], o = sc.o[card.pick], win = chance(finalOdds(o.k)), n = card.s[0];
  S.po.push({ r: 'Final', o: S.opp, us: win ? 4 : 3, them: win ? 3 : 4, won: win, ot: [n + (win ? 1 : 0), n + (win ? 0 : 1)] }); S.champ = win ? G.team : S.opp;
  S.moment = { t: sc.t, pick: o.t, win, r: win ? o.y : o.n };
  if (win && chance({ C: .4, W: .36, OD: .3, DD: .2, G: .6, E: .12 }[G.p.pos])) S.mvp = 1;
}

/* ---------- awards, money, growth, history ---------- */
function endSeason() {
  const S = G.S, p = G.p, t = G.team, pos = p.pos, tier = G.tier, won = S.champ === t && S.gp + S.gpF > 0 && (tier <= 5), full_ = isG() ? 48 : 60, reg = S.gp >= (isG() ? 22 : 34), farm = S.gpF > S.gp;
  const q = S.qw > 2 ? S.qs / S.qw : S.gpF ? S.qf / S.gpF : ovr(), jq = q + gauss(0, 1.1), aw = [], st = S.st, z = k => st[k] || 0, pts = z('g') + z('a');
  if (S.gp >= full_ && tier <= 4) {
    const bar = { C: 0, W: 0, OD: .6, DD: .8, G: 1.4, E: 0 }[pos];                              // fewer places for some jobs
    if (chance(logi((jq - bar - 85.6) / 1.3))) aw.push('All-Star');
    if (chance(logi((jq - bar - 90.4) / 1.1))) aw.push('First-team all-star');
    if (chance(logi((jq - 93.2) / 1) * { C: .36, W: .28, OD: .1, DD: .02, G: .14, E: 0 }[pos])) aw.push('Most valuable player');
    if (isD() && chance(logi((jq - 91.6) / 1.1) * .55)) aw.push('Defenceman of the year');
    if (isG() && chance(logi((jq - 91) / 1.1) * .55)) aw.push('Goalie of the year');
    if (pos === 'C' && chance(logi((jq - 88) / 1.6) * .13)) aw.push('Defensive forward of the year');
    if (/C|W/.test(pos) && pos !== 'OD' && z('pim') < 16 && jq > 81 && chance(.14)) aw.push('Most gentlemanly player');
    if (!G.fl.rook && chance(logi((jq - 80) / 1.4) * .6)) aw.push('Rookie of the year');
    const h = lastSeason(); if (h && h.lvl === 'P' && h.gp <= 25 && G.proY > 2 && jq > 80 && chance(.4)) aw.push('Comeback player of the year');
    const lead = /^(C|W)$/.test(pos) ? (pts >= 118 ? 'Led the league in points' : z('g') >= 52 ? 'Led the league in goals' : '') : pos === 'G' ? (z('w') >= 41 ? 'Led the league in wins' : '') : pos === 'DD' ? (z('blk') >= 214 ? 'Led the league in blocked shots' : '') : pos === 'E' ? (z('ft') >= 21 ? 'Led the league in fights' : '') : pts >= 84 ? 'Top-scoring defenceman' : '';
    if (lead) aw.push(lead);
    if (pos === 'E' && chance(.12 + G.room * .002)) aw.push('Fan favourite award');
  }
  if (reg) G.fl.rook = 1;
  if (aw.includes('Most valuable player') && !aw.includes('First-team all-star')) aw.push('First-team all-star');
  if (aw.includes('First-team all-star') && !aw.includes('All-Star')) aw.unshift('All-Star');
  if (S.oly) aw.push(S.oly);
  if (won) { aw.push(TITLE + ' champion'); G.rings++; G.fl.kettle = G.yr + 1; }
  if (won && S.mvp) aw.push('Playoff MVP');
  // the farm team has a cup of its own
  let mug = ''; tally(S); const fr = { res: S.fres }; tally(fr);
  if (farm) { const good = fr.w * 2 + fr.o; if (good >= 74) { let r = 0; while (r < 4 && chance(logi((S.fs - 49) / 7))) r++; mug = r === 4 ? 'Won the Mug, which is what the farm teams play for.' : ['Out in the first round.', 'Out in the second round.', 'Lost in the third round.', 'Lost the final. The Mug was right there. It’s an ordinary size.'][r]; if (r === 4) aw.push('Mug champion'); } else mug = 'Missed the playoffs.'; }
  aw.forEach(a => G.aw[a] = (G.aw[a] || 0) + 1);

  // how far up the ice it took you
  let yd = reg ? { 1: 1.7, 2: 1.4, 3: 1.05, 4: .7, 5: .45 }[tier] || .3 : S.gp > 8 ? .35 : .12;
  if (reg) yd += q >= 92.5 ? 3.3 : q >= 88.5 ? 2.3 : q >= 85 ? 1.5 : q >= 81.5 ? .85 : q >= 78 ? .3 : 0;
  const PT = { 'All-Star': 1.1, 'First-team all-star': 3.6, 'Most valuable player': 7, 'Defenceman of the year': 5, 'Goalie of the year': 5, 'Defensive forward of the year': 2.5, 'Most gentlemanly player': .8, 'Rookie of the year': 2, 'Comeback player of the year': 1.2, 'Fan favourite award': 1.6, 'Olympic gold': 3, 'Olympic silver': 1.2, 'Olympic bronze': .8 };
  aw.forEach(a => yd += PT[a] || (/^(Led|Top)/.test(a) ? 2 : 0));
  if (won) yd += tier <= 2 || (isG() && tier === 1) ? 5 : tier <= 4 ? 3.2 : 1;
  if (won && S.mvp) yd += 3.5;
  yd *= { C: 1.27, W: 1.27, OD: 1.02, DD: 1.05, G: .73, E: 1.85 }[pos];

  // money
  const con = G.con, T = TEAMS[t], away = tier === 6 ? 1 : tier === 5 && con.type !== 'one' ? .4 : 0, sal = con.aav * (1 - away) + (con.farm || FARMPAY) * away, bonus = (won ? .14 : S.po.length && tier <= 5 ? .025 * S.po.length : 0) + (aw.includes('First-team all-star') ? .2 : 0);
  G.fame = Math.round(G.fame * (reg ? 1 : .97) + Math.pow(Math.max(0, q - 60), 2) * T.mkt * (farm ? .05 : share(tier)) * P().fame * 62 + (won ? 170000 * P().fame : 0) + (aw.includes('Most valuable player') ? 700000 : aw.includes('First-team all-star') ? 120000 * P().fame : 0) + 700);
  const ends = Math.pow(G.fame / 1e6, .85) * .7 * (.8 + T.mkt * .07) * (homeIsCanada(t) ? 1.25 : 1), escrow = sal > .5 ? sal * .06 : 0;
  const gross = sal + bonus + ends, rate = (gross > 1 ? .345 : gross > .3 ? .29 : .22) + T.tax * (gross > .6 ? .95 : .6);
  const taxd = (gross - escrow) * rate, agent = (sal + bonus) * .03 + ends * .12, live = Math.min(gross * .6, .035) + gross * .1 + (G.fl.kids || 0) * .035 + (G.fl.cottage ? .05 : 0);
  if (G.fund > 0) G.fund *= 1 + clamp(gauss(.072, .11), -.3, .32);
  const net = gross - taxd - agent - live - escrow; G.bank += net; G.earn += gross; con.paid += sal;
  const fin = [['Salary', sal], ['Bonuses', bonus], ['Endorsements', ends], ['Escrow', -escrow], ['Tax', -taxd], ['Agent', -agent], ['Living costs', -live], ['Saved', net]];

  const lost = seasonTeeth((S.gp + S.gpF * .9) / 78, S);
  const gr = grow(q, clamp(farm ? S.gpF / 62 * .92 : S.gp / (isG() ? 44 : 70) * (tier <= 3 ? 1 : isE() ? 1 : .86), .2, 1));
  G.mil = clamp(G.mil + P().wear * S.load * (tier <= 2 ? 1.1 : 1) + S.po.length * .5 + (G.plan > 0 ? 3 : G.plan < 0 ? -6 : 0) - 1.7, 0, 100);
  G.leg += yd; G.tot = addStats(G.tot, st); G.totF = addStats(G.totF, S.stF);
  const place = divTable(t).indexOf(t) + 1, out = S.po.find(x => !x.won), end = farm ? mug : won ? `Won the ${TITLE}.` : !S.seed ? 'Missed the playoffs.' : out && out.r === 'Final' ? `Lost the final in seven.`.replace('in seven', out.them + out.us === 7 ? 'in seven' : `in ${out.them + out.us === 6 ? 'six' : out.them + out.us === 5 ? 'five' : 'four'}`) : out ? `Out in the ${out.r.toLowerCase()}.` : '';
  G.face.beard = p.age < 19 ? 0 : farm ? 0 : tier <= 5 ? Math.min(4, S.po.length) : 0;
  G.hist.push({ yr: G.yr, age: p.age, lvl: 'P', t, tier, role: S.gp + S.gpF === 0 ? 'Injured' : roleName(tier), farm, gp: S.gp, gpF: S.gpF, st, stF: S.stF, q, gr: S.gp >= 10 ? gradeOf(q) : S.gpF >= 15 ? gradeOf(q + 7) : null, ...gr,
    ...(farm ? { w: fr.w, l: fr.l, o: fr.o, res: S.fres } : { w: S.w, l: S.l, o: S.o, res: S.res }), place, seed: S.seed, po: farm ? [] : S.po, end, aw, note: S.note, yd, pay: gross, net, fin, moment: S.moment || null, champ: S.champ, lost, moved: S.team0 !== t ? S.team0 : null });
  if (S.out && S.hurt && S.hurt.sev === 2) { G.fl.rehab = S.hurt.n; for (const a of P().at) if (a[2] === 'P') { p.cap[a[0]] -= ri(1, 4); p.at[a[0]] = Math.min(p.at[a[0]], p.cap[a[0]]); } }
  if (won) { G.room = clamp(G.room + 6, 0, 100); G.coach = clamp(G.coach + 5, 0, 100); }
  G.coach = clamp(G.coach + (q > 84 ? 3 : q > 74 ? 1 : -2) * (reg ? 1 : .4), 0, 100);
  settle();
  G.step = 'report';
}

/* ============================================================
   CONTRACTS. Money is in millions. The league gets a bit richer every year
   ============================================================ */
const infl = () => Math.pow(1.033, Math.max(0, G.yr - 2029));
const minPay = () => infl();
const RATES = [60, 65, 70, 75, 80, 85, 90, 95, 99];
function market(o = ovr()) {
  const old = Math.max(0, G.p.age - P().pk2);
  return Math.max(minPay(), interp(RATES.map((x, i) => [x, PAY[G.p.pos][i]]), o) * infl() * Math.max(.3, 1 - .1 * old));
}
const hope = () => ovr() + (G.p.age < 25 ? clamp((capOf() - ovr()) * .28, 0, 4) : 0);          // they pay a bit for what you might become
function term() { const a = G.p.age - (isG() ? 3 : 0); return a < 27 ? ri(5, 7) : a < 30 ? ri(4, 7) : a < 32 ? ri(3, 5) : a < 34 ? ri(1, 3) : 1; }
function deal(mult, yrs, stay) {
  let y = clamp(yrs || term() + (stay ? 1 : 0), 1, stay ? 7 : 6);              // seven years if you stay, six if you go
  const v = Math.max(minPay(), market(hope()) * mult); if (v < 1.25 * minPay()) y = Math.min(y, 2);
  return { type: 'one', yrs: y, left: y, aav: v, paid: 0, ntc: ovr() >= 79 && G.p.age >= 27 && y > 2 ? 1 : 0 };
}
const twoWay = (yrs = 1) => ({ type: 'two', yrs, left: yrs, aav: minPay(), farm: interp([[58, .08], [63, .1], [66, .17], [69, .33], [72, .5]], ovr()) * infl(), paid: 0 });
function money(m) {
  const a = Math.abs(m), s = m < 0 ? '−' : '';
  if (a >= 100) return s + '$' + Math.round(a) + 'm';
  if (a >= .9995) return s + '$' + (a >= 10 ? a.toFixed(a % 1 < .05 || a % 1 > .95 ? 0 : 1) : a.toFixed(1)).replace(/\.0$/, '') + 'm';
  if (a >= .01) return s + '$' + Math.round(a * 1000) + 'k';
  return s + '$' + num(Math.round(a * 1e6 / 50) * 50);
}
const yrsOf = n => `${n} year${n === 1 ? '' : 's'}`;
const conText = c => c.type === 'one' ? `${yrsOf(c.yrs)} at ${money(c.aav)} a year${c.ntc ? ', with a no-trade clause' : ''}` : `${yrsOf(c.yrs)}. ${money(c.aav)} a year if you’re up, ${money(c.farm)} if you’re on the farm`;
/* until you're 27, or seven seasons in, your team owns the rights to you */
const owned = () => G.p.age < 27 && G.proY < 7;
const cap1 = s => s.replace(/^./, c => c.toUpperCase());
function offerOpt(t, con, verb) {
  const tags = [], k = tierFor(campScore(t, con)); if (G.fl.rec) tags.push(G.fl.rec[t] + ' last season');
  tags.push(k >= 5 && con.type === 'two' ? `farm team is the ${farmFull(t)}` : roleWords(k)); if (TEAMS[t].tax === 0) tags.push('no state tax');
  return { t: `${verb} the ${full(t)}`, sub: conText(con), sub2: cap1(tags.join(', ')), a: 'sign', team: t, con, badge: ['team', t] };
}
function freeAgency(title, text, stay) {
  const o = ovr(), age = G.p.age, L = G.L, opts = [], cur = G.team, old = age - P().pk2, E = isE();
  let n = o < 70 ? 0 : o < 72.5 ? (chance(.55) ? 1 : 0) : o < 75.5 ? (chance(.5) ? 2 : 1) : 3;
  if (old > 1 && o < 79) n--; if (old > 4 && o < 82) n--; n = clamp(n, 0, E ? 2 : 3);
  if (stay && G.coach >= 28 && o >= 70 && (!E || L.job[cur]) && (campScore(cur, null) >= (old > 1 ? 0 : -2.5) || chance(.1))) opts.push(offerOpt(cur, deal(clamp(.94 + (G.coach - 50) * .003, .86, 1.06), 0, true), 'Stay with'));
  const others = TEAMS.map(t => t.id).filter(t => t !== cur && (!E || L.job[t])), need = t => campScore(t, null), used = [];
  const take = (list, mult) => { const t = list.find(t => !used.includes(t)); if (t == null) return; used.push(t); opts.push(offerOpt(t, deal(mult), 'Join')); };
  if (n >= 1) take(shuffle(others.filter(t => L.s[t] < 50)).sort((a, b) => need(b) - need(a)).slice(0, 5), 1.12);
  if (n >= 2) take(shuffle(others.filter(t => L.s[t] > 53 && need(t) > -2)).slice(0, 4), .86);
  if (n >= 3) take(shuffle(others.filter(t => need(t) > 3)).slice(0, 6), .98);
  // the edges of the league run on two-way deals
  if (opts.length < 2 && o >= (age < 24 ? 55 : age < 30 ? 61 : 66) && !(E && o < 64 && G.proY > 3)) {
    const f = shuffle(others.filter(t => !used.includes(t))).sort((a, b) => L.d[a] - L.d[b]);
    if (stay && !opts.some(x => x.team === cur)) opts.push(offerOpt(cur, twoWay(), 'Another year with'));
    while (opts.length < 2 && f.length) opts.push(offerOpt(f.shift(), twoWay(o > 66 && chance(.4) ? 2 : 1), 'Join'));
  }
  if (!opts.length) return { k: 'quiet', title: E ? 'Nobody needs one of you any more' : 'Nobody’s calling', text: line(E ? 'quietE' : 'quiet'), pick: null, opts: [
    { t: 'Go to a training camp anyway', a: 'wait', sub: 'No contract. You bring your own tape', p: [.45, .2, .06][Math.min(2, G.fl.waits || 0)] },
    { t: 'Play in Switzerland', a: 'swiss', sub: 'Two winters, a lake and no more buses', chips: [['bad', 'Ends your career here']] },
    { t: 'Retire', a: 'retire', sub: 'On your own terms, more or less' }] };
  if (canRetire()) opts.push({ t: 'Retire', sub: 'Walk away now', a: 'retire' });
  return { k: 'sign', title, text, opts, pick: null };
}
const canRetire = () => pro() && (G.proY >= 4 || G.p.age >= 28);
const faOnly = () => { const c = freeAgency('', '', false); return { opts: c.opts, quiet: c.k === 'quiet' ? c : null }; };

/* the contract's up, but they still own you */
function rightsCard() {
  const o = ovr(), city = TEAMS[G.team].city, fringe = campScore(G.team, null) < 0 || o < 71.5;
  if (fringe) return { k: 'rfa', title: 'They’ve sent a qualifying offer', text: line('qualify'), pick: null, opts: [
    { t: 'Sign it', a: 'sign', con: twoWay(1), sub: conText(twoWay(1)) },
    { t: 'Ask for two years', a: 'more', con: twoWay(2), con1: twoWay(1), p: .55, sub: 'So you can sign a lease', chips: [['flat', 'Could go either way']] },
    { t: 'Turn it down and look around', a: 'walk', sub: 'You’d be a free agent, for whatever that’s worth' }] };
  const short = deal(.8, 2, true), long = deal(.93, ri(6, 7), true), later = G.proY > 3; short.ntc = long.ntc = 0;
  const opts = [{ t: `Sign for ${yrsOf(long.yrs)}`, a: 'sign', con: long, sub: `${money(long.aav)} a year. Good now, maybe a bargain later`, chips: [['good', 'Family']] },
    { t: 'Sign for two and bet on yourself', a: 'sign', con: short, sub: `${money(short.aav)} a year, then do this again` },
    later ? { t: 'Go to arbitration', a: 'arb', con: deal(1.03, 1, true), con1: deal(.82, 1, true), p: .55, sub: 'A stranger picks the number, after your team explain what’s wrong with you', chips: [['flat', 'Could go either way'], ['bad', 'Coach']] }
      : { t: 'Stay home until they pay more', a: 'hold', con: deal(1.08, ri(5, 7), true), con1: short, p: .5, sub: 'They can’t fine you for staying home if you don’t have a contract', chips: [['flat', 'Could go either way'], ['bad', 'Coach']] }];
  if (o >= 79 && chance(.22)) {
    const t = pickOf(TEAMS.filter(t => t.id !== G.team && campScore(t.id, null) > 6 && (!isE() || G.L.job[t.id]))); if (t) { const c = deal(1.2, ri(4, 6)); c.ntc = 0; opts.push({ t: `Sign ${t.short}’s offer sheet`, a: 'sheet', team: t.id, con: c, sub: `${conText(c)}. ${city} have a week to match it`, badge: ['team', t.id] }); }
  }
  return { k: 'rfa', title: 'Your contract’s up, but you can’t leave', text: line('owned', city), opts, pick: null };
}
function contractCard() {
  const C = G.con, o = ovr(), v = market(), h = lastSeason(), T = TEAMS[G.team], city = T.city;
  if (C.left <= 0) {
    if (owned()) return o >= 67 || (o >= 62 && G.p.age <= 23) ? rightsCard() : freeAgency('They’ve let you go', line('noqual', city), false);
    return freeAgency('Your contract’s up', line(o >= 80 ? 'upBig' : 'up'), true);
  }
  // on the books, and too dear. They can pay you two-thirds of what's left to go away
  if (C.type === 'one' && G.proY > 2 && C.aav > v * 1.5 && C.aav > 2 && chance(clamp((C.aav / v - 1.3) * .5, 0, .85))) return { k: 'cut', keep: C.aav * C.left * 2 / 3, title: 'They’ve bought you out', text: `${line('buyout')} You get ${money(C.aav * C.left * 2 / 3)}, which is two-thirds of what was left.`, ...faOnly(), pick: null };
  // a no-trade clause means they have to ask
  if (C.ntc && G.fl.askYr !== G.yr && h.lvl === 'P' && chance(G.L.s[G.team] < 46 ? .3 : .09)) {
    const o2 = movers(2); if (o2.length > 1) return { k: 'trade', waive: 1, title: 'They’d like you to waive your no-trade clause', text: line('waive'), pick: null, opts: [{ t: `Stay in ${city}`, a: 'no', sub: 'That’s what the clause is for', chips: [['bad', 'Coach'], ['good', 'Family']], badge: ['team', G.team] }, ...o2] };
  }
  if (C.left === 1 && C.type !== 'two' && h.lvl === 'P' && h.q >= 77.5 && o >= 74.5 && G.coach >= 35 && chance(.7)) {
    const con = deal(owned() ? .9 : .95, 0, true); if (owned()) con.ntc = 0;
    return { k: 'extend', con, title: 'They want to extend your contract', text: `${city} ${line('extend')} You’ve got a year left at ${money(C.aav)}.`, pick: null, opts: [
      { t: 'Sign it', a: 'sign', sub: conText(con), chips: [['good', 'Family'], ['good', 'Coach']] },
      { t: 'Play out the year and bet on yourself', a: 'bet', sub: 'More next summer, if your knees agree', chips: [['good', 'Form']] },
      { t: 'Ask for more', a: 'hold', p: .45, sub: `They might go to ${money(con.aav * 1.15)} a year`, chips: [['flat', 'Could go either way'], ['bad', 'Coach']] }] };
  }
  return null;
}
/* teams that would take you on the contract you've got */
function movers(n) {
  const con = G.con, l = shuffle(TEAMS.map(t => t.id).filter(t => t !== G.team && campScore(t, con) > -1 && (!isE() || G.L.job[t]))).sort((a, b) => G.L.s[b] - G.L.s[a]).filter((_, i) => i % 4 === 0).slice(0, n);
  return l.map(t => { const x = offerOpt(t, { ...con }, 'Go to'); return { ...x, sub: `Same contract, ${yrsOf(con.left)} left at ${money(con.aav)}` }; });
}

/* ---------- each summer. slid means you spent last winter back in juniors, so the pro contract hasn't started ---------- */
function proSummer(slid) {
  const f = G.fl; G.step = 'summer'; G.cards = [];
  if (!slid) {
    f.rec = TEAMS.map(t => recOf(t.id).join('–'));
    const w = ptsOf(G.team);
    if (chance(w < 70 ? .5 : w < 84 ? .25 : w > 104 ? .015 : .08)) {
      const old = G.L.co[G.team]; G.L.co[G.team] = pickOf(NAMES.first) + ' ' + pickOf(NAMES.last);
      G.news.push(line('fired', old).replace('{y}', G.L.co[G.team])); G.coach = clamp(50 + (G.coach - 50) * .2 + gauss(0, 4), 35, 65); f.newCoach = G.yr;
    }
    ageLeague(); G.con.left--;
    const c = contractCard(); if (c) G.cards.push(c.quiet || c);
    if (c && c.quiet) { G.news.push('They’ve bought you out.'); G.bank += c.keep * .55; }
  } else {
    if (f.back) ageLeague();
    const c = G.p.age < 20 && fallbackCard(); if (c) G.cards.push(c);
  }
  if (f.rehab) G.cards.push(rehabCard(f.rehab));
  else if (canRetire() && !G.cards.some(c => c.opts && c.opts.some(o => o.a === 'retire')) && f.asked !== G.yr - 1 && (G.p.age >= P().pk2 + 4 || G.mil > 74)) { f.asked = G.yr; G.cards.push({ k: 'ev', id: 'onemore', pick: null }); }
  G.cards.push(...draw('pro', G.cards.length > 1 ? 1 : 2));
}
function rehabCard(n) {
  const c = pro() ? clamp(G.con.aav * .02, .03, .4) : .004;
  return { k: 'rehab', cost: c, title: `Coming back from ${n}`, text: line('rehab'), pick: null, opts: [
    { t: 'The team’s doctor', a: 'team', sub: 'Miss about ten games' },
    { t: 'Your own specialist', a: 'own', sub: 'Miss three or four', chips: [['bad', '−' + money(c)]] },
    { t: 'Be ready for opening night', a: 'rush', sub: 'Miss nothing, lose a step', chips: [['bad', 'Fitness'], ['bad', 'More wear'], ['bad', 'Injury risk']] }] };
}
/* from the contract row */
function askTrade() {
  if (G.fl.askYr === G.yr) return; G.fl.askYr = G.yr;
  if (!chance(clamp(.34 + (ovr() - 74) * .03, .15, .8))) { G.coach = clamp(G.coach - 8, 0, 100); G.room = clamp(G.room - 4, 0, 100); return 'They said no. By lunch it was on the radio, with callers.'; }
  const l = movers(3); if (!l.length) return 'Bev phoned around for you. It was a short list, and most of it was on vacation.';
  G.cards = G.cards.filter(c => c.k === 'ev' || c.k === 'rehab');
  G.cards.unshift({ k: 'trade', title: 'Some teams are interested', text: 'Bev, your agent, has faxed you a list. She owns the last fax machine in Ontario.', pick: null, opts: [{ t: `Stay with the ${full(G.team)}`, sub: 'Forget you asked', a: 'stay', badge: ['team', G.team] }, ...l] });
  return null;
}

/* ============================================================
   APPLYING CHOICES
   ============================================================ */
function fx(e) {
  if (!e) return;
  for (const k in e) {
    const v = e[k];
    switch (k) {
      case 'coach': case 'room': case 'fam': G[k] = clamp(G[k] + v, 0, 100); break;
      case 'fame': G.fame = Math.round(G.fame * (1 + (v - 1) * (G.fame > 2e6 ? .35 : G.fame > 3e5 ? .65 : 1))); break;
      case 'c': G.bank -= v; if (v < 0) G.earn -= v; break;
      case 'mil': G.mil = clamp(G.mil + v, 0, 100); break;
      case 'form': if (G.step === 'mid' || G.step === 'final') G.S.form2 += v; else G.form += v; break;
      case 'phys': addType('P', v); break;
      case 'skill': addType('S', v); break;
      case 'mind': addType('M', v); break;
      case 'tough': addAt('tough', v); break;
      case 'at': for (const a in v) addAt(a, v[a]); break;
      case 'inj': G.inj *= v; break;
      case 'miss': if (G.step === 'mid') G.S.sit += v; else G.miss += v; break;
      case 'stock': G.stock += v; break;
      case 'tooth': loseTeeth(v); break;
      case 'rival': if (G.L) G.L.d[G.team] += v; break;
      case 'wj': if (v) G.S.wj = 'World Junior ' + v; break;
      case 'oly': if (v) G.S.oly = 'Olympic ' + v; break;
      case 'flag': for (const f in v) G.fl[f] = v[f] === 'yr' ? G.yr : v[f]; break;
      case 'num': G.p.num = newNumber(); break;
      case 'kid': G.fl.kids = (G.fl.kids || 0) + 1; G.fl['kid' + G.fl.kids] = G.yr; break;
      case 'due': G.due.push([v[0], G.yr + v[1]]); break;
      case 'invest': { const m = Math.max(0, G.bank * v); G.bank -= m; G.fund += m; break; }
      case 'fund': { const m = G.fund * v; G.fund -= m; G.bank += m; break; }
      case 'fundx': G.fund *= v; break;
      case 'retire': G.fl.quit = v; break;
    }
  }
}
function newNumber() { let n; do n = isG() ? pickOf([1, 30, 31, 32, 33, 35, 37, 39, 40, 41, 60, 70]) : ri(2, 98); while (n === G.p.num); return n; }
const oddsOf = o => typeof o.p === 'function' ? o.p() : o.p;
function resolve(card) {
  const f = G.fl;
  if (card.k === 'ev') {
    // words first: some choices change the names they mention
    const E = CARD[card.id], o = E.o[card.pick], news = { t: say(E.t), c: say(o.t), r: '' };
    const y = o.p != null && chance(clamp(oddsOf(o), .03, .97));
    news.r = say(o.p == null ? o.r : y ? o.yr : o.nr);
    fx(o.fx); if (o.p != null) fx(y ? o.y : o.n);
    G.news.push(news);
    if (!E.rep) G.used.push(card.id);
    return;
  }
  if (card.k === 'final') return settleFinal(card);
  const o = card.opts[card.pick], S = G.S, log = r => r && G.news.push({ t: card.title, c: o.t, r }), up = (k, v) => G[k] = clamp(G[k] + v, 0, 100);
  const sign = (t, con) => { if (t !== G.team) arrive(t); G.con = { ...con, paid: 0 }; };
  switch (card.k) {
    case 'move':
      if (o.a === 'jr' && pro()) f.next = o.c;                    // only if they send you back
      else if (o.a === 'jr') { const first = !G.jr; if (isCol(o.c)) f.old = G.jr; G.jr = o.c; if (!first) { G.coach = 50; G.room = 46; } }
      if (o.a === 'join') { G.team = o.team; G.con = firstDeal(.97); G.coach = 50; G.room = 48; }
      break;
    case 'sign': case 'cut':
      if (card.k === 'cut') { G.bank += card.keep * .55; G.earn += card.keep; }
      if (o.a === 'retire') { f.quit = card.k === 'cut' ? 'cut' : 'chose'; break; }
      sign(o.team, o.con); break;
    case 'trade':
      if (o.a === 'sign') { const c = G.con; arrive(o.team); G.con = c; if (card.waive) log(line('waived')); }
      if (o.a === 'no') { up('coach', -7); up('fam', 5); log('They said they respected it. They’ve said it so many times now.'); }
      break;
    case 'quiet':
      if (o.a === 'retire') { f.quit = 'quiet'; break; } if (o.a === 'swiss') { f.quit = 'swiss'; break; }
      f.waits = (f.waits || 0) + 1;
      if (chance(o.p)) { const l = TEAMS.filter(t => t.id !== G.team && (!isE() || G.L.job[t.id])), t = pickOf(l.length ? l : TEAMS).id; sign(t, twoWay()); G.miss = 6; log(`You went to ${TEAMS[t].short}’s camp with your own tape and your own towel. In October somebody broke a wrist, and they handed you his locker.`); }
      else f.quit = 'quiet';
      break;
    case 'rfa':
      if (o.a === 'sign') { G.con = o.con; if (o.con.yrs > 5) up('fam', 4); log(line(o.con.type === 'two' ? 'signedq' : o.con.yrs > 5 ? 'long' : 'short')); }
      if (o.a === 'more') { const y = chance(o.p); G.con = y ? o.con : o.con1; log(y ? 'They said yes so quickly that you wish you’d said three.' : 'They said no, and slid the first one back across the table with one finger.'); }
      if (o.a === 'arb') { const y = chance(o.p); G.con = y ? o.con : o.con1; up('coach', -6); up('room', 2); log(`${line('arb')} ${y ? 'The stranger liked you anyway' : 'The stranger agreed with them'}. ${conText(G.con)}.`); }
      if (o.a === 'hold') { const y = chance(o.p); G.con = y ? o.con : o.con1; up('coach', y ? -3 : -8); if (!y) G.miss += 12; log(y ? `They blinked in September. ${conText(G.con)}.` : 'Nobody blinked. You skated with a men’s league in the mornings until November, and a dentist hip-checked you.'); }
      if (o.a === 'sheet') { if (chance(.5)) { G.con = o.con; up('coach', -7); up('room', -3); log(`They matched it with an hour to go, through gritted teeth. You’re very rich and nobody’s saved you a seat.`); } else { const c = TEAMS[G.team].short; sign(o.team, o.con); log(`${c} didn’t match. They got some draft picks for you, and a grudge, which they’ll keep.`); } }
      if (o.a === 'walk') return 'refa';
      break;
    case 'extend':
      if (o.a === 'sign') { G.con = card.con; up('fam', 4); up('coach', 4); log(line('extended')); }
      if (o.a === 'bet') G.form += 1.5;
      if (o.a === 'hold') { if (chance(o.p)) { const c = { ...card.con }; c.aav *= 1.15; G.con = c; log(`They found some more. ${conText(c)}.`); } else { up('coach', -9); log('They took the offer back, and then the fruit basket.'); } }
      break;
    case 'rehab':
      delete f.rehab;
      if (o.a === 'team') G.miss += 10; if (o.a === 'own') { G.miss += ri(3, 4); G.bank -= card.cost; }
      if (o.a === 'rush') { addType('P', -4); G.mil += 7; G.inj *= 1.4; } else addType('P', -1.5);
      log(line({ team: 'rehabT', own: 'rehabO', rush: 'rehabR' }[o.a])); break;
    case 'ir': fx(o.fx); log(o.r); break;
    case 'call': fx(o.fx); S.form2 += o.f2; G.tier = 5; S.up = 1; S.note.push(f.debut ? 'You got called up in January.' : `You played your first game in the big league, in ${TEAMS[G.team].at}.`); if (!f.debut) { f.debut = G.yr; G.leg += .6; up('fam', 3); } f.wasUp = 1; log(o.r); break;
    case 'next': fx(o.fx); S.form2 += o.f2; G.tier = kind() === 'D' ? 3 : 4; log(o.r); break;
    case 'bench': { fx(o.fx); const y = chance(o.p); if (y) { S.form2 += 1.5; S.sit += 3; } else { G.tier = isG() ? 4 : 5; G.L.d[G.team] += .8; } log(y ? o.yr : o.nr); break; }
    case 'traded': {
      const t = card.team, old = G.team, c = G.con, r = results(34, G.L.s[old]), n = x => (S.res + r).split(x).length - 1; fx(o.fx);
      S.oth[old] = [n('W'), n('L'), n('O')]; arrive(t); G.con = c; f.traded = 1; S.me = 0; S.res = results(50, G.L.s[t]); tally(S);
      G.tier = clamp(tierFor(campScore(t, c)), 1, G.con.type === 'one' ? 5 : 6); if (G.tier > 4 && chance(.6)) G.tier = kind() === 'D' ? 3 : isG() ? 4 : 4; S.form2 += o.f2; S.note.push(`Traded from the ${TEAMS[old].name} in January.`); log(o.r); break;
    }
    case 'hurt': {
      const h = S.hurt;
      if (o.a === 'thru') { S.form2 -= h.sev ? 6.5 : 3; G.mil = clamp(G.mil + (h.sev ? 7 : 3.5), 0, 100); up('coach', 4); log(line(h.sev ? 'thru1' : 'thru')); }
      if (o.a === 'sit') { S.sit += Math.max(1, Math.ceil(h.g / 2)); G.mil += 1.5; S.form2 -= 1; log(line('sit')); }
      if (o.a === 'full') { S.sit += h.g + 2; up('coach', -3); log(line('full')); }
      break;
    }
  }
}
function arrive(t) {
  G.team = t; G.coach = 50; G.room = 47; G.fl.newTeam = G.yr; delete G.fl.C;
  if (G.fl.partner && !G.fl.married && !G.due.some(d => d[0] === 'distance')) G.due.push(['distance', G.yr + 1]);
}

/* ============================================================
   THE BIG BUTTON: move the career on one step
   ============================================================ */
const ready = () => G.cards.every(c => c.pick != null);
/* Contracts, moves and anything that ends a career wait for the big button, so they can be changed.
   Everything else plays out the moment it's chosen. */
const WAITS = ['move', 'sign', 'cut', 'trade', 'quiet', 'rfa', 'extend', 'final'];
const retires = o => !!(o.fx && o.fx.retire);
const waits = c => c.k === 'ev' ? CARD[c.id].o.some(retires) : WAITS.includes(c.k);
/* does this choice end things here? */
const endsIt = c => c.pick == null || c.done ? '' : c.k === 'ev' ? (retires(CARD[c.id].o[c.pick]) ? (CARD[c.id].o[c.pick].fx.retire === 'swiss' ? 'swiss' : 'retire') : '') : c.opts && ['retire', 'swiss'].includes(c.opts[c.pick].a) ? c.opts[c.pick].a : '';
/* play out every answered card up to number n, in order, and keep what happened on the card */
function playOut(n) {
  for (const c of G.cards.slice(0, n + 1)) {
    if (c.pick == null || c.done) continue;
    const at = G.news.length, v = view(c); c.told = [v.title, v.opts[c.pick].t]; c.out = resolve(c) || ''; c.done = 1;
    c.said = G.news.splice(at).map(x => typeof x === 'string' ? x : x.r).filter(Boolean).join(' ');
  }
}
function advance() {
  if (!['report', 'jreport', 'draft'].includes(G.step) && !ready()) return;
  const S0 = G.step;
  G.news = [];
  const out = ['offer', 'junior', 'combine', 'undrafted', 'summer', 'mid', 'final'].includes(S0) ? G.cards.map(c => c.done ? c.out : resolve(c)) : [];
  if (G.fl.quit) return retire(G.fl.quit);
  switch (S0) {
    case 'offer': jrSummer(); break;
    case 'junior': jrStart(); break;
    case 'jreport': G.p.age++; G.yr++;
      if (pro()) proSummer(true);
      else if (G.p.age >= 18) { G.step = 'combine'; G.cards = [{ k: 'ev', id: 'combine', pick: null }]; }
      else jrSummer();
      break;
    case 'combine': runDraft(); break;
    case 'draft': if (G.team == null) { G.cards = [undraftedCard()]; G.step = 'undrafted'; } else proSummer(true); break;
    case 'undrafted': G.leg += .4; proSummer(true); break;
    case 'summer':
      if (out.includes('refa')) { const kept = G.news.slice(); G.cards = [freeAgency('You’re a free agent', line('up'), false)]; G.news = kept; break; }
      startSeason(); break;
    case 'mid': if (G.S.jr) jrEnd(); else secondHalf(); break;
    case 'final': endSeason(); break;
    case 'report': G.proY++; G.p.age++; G.yr++; G.fl.traded = 0; proSummer(); break;
  }
}

/* ============================================================
   THE END: eighteen voters, and fourteen of them have to want you
   ============================================================ */
function retire(why) {
  G.step = 'hall'; G.cards = []; G.fl.why = why;
  const L = G.leg, first = L >= 100, p = first ? 1 : L >= 86 ? .93 : L >= 74 ? .58 : L >= 62 ? .16 : 0, inn = chance(p);
  const ballot = !inn ? 0 : first ? 1 : L >= 86 ? ri(1, 5) : ri(4, 16);
  G.hall = { in: inn, ballot, vote: inn ? clamp(Math.round(14 + (L - 76) / 7 + gauss(0, .7)), 14, 18) : clamp(Math.round((L - 24) / 4.6 + gauss(0, .8)), 0, 13), yr: G.yr + 2 + (ballot || 1) };
  if (G.fund > 0) G.fl.fundEnd = G.fund;
}
function proSeasons() { return G.hist.filter(h => h.lvl === 'P'); }
function mainTeam() { const c = {}; let best = G.team; proSeasons().forEach(h => { c[h.t] = (c[h.t] || 0) + 1 + (h.farm ? -.5 : 0); if (best == null || c[h.t] > (c[best] || 0)) best = h.t; }); return best; }
const careerGP = () => G.tot.gp || 0;

/* ============================================================
   DEALING CARDS
   ============================================================ */
function draw(ph, n) {
  const out = [], cats = new Set(), ok = c => !c.if || c.if(), mine = CARDS.filter(c => (c.ph === ph || c.also === ph) && !c.held);
  G.due = G.due.filter(([id, y]) => {
    const c = CARD[id]; if (!c || y > G.yr || out.length >= n || (c.ph !== ph && c.also !== ph)) return true;
    if (!ok(c)) return y > G.yr - 2; out.push(id); cats.add(c.cat); return false;
  });
  while (out.length < n) {
    let pool = mine.filter(c => !out.includes(c.id) && !cats.has(c.cat) && !G.used.includes(c.id) && ok(c));
    if (!pool.length) pool = mine.filter(c => !out.includes(c.id) && !G.used.includes(c.id) && ok(c));
    if (!pool.length) {
      // been through them all: start again, but only with the ones that make sense twice
      if (!mine.some(c => !out.includes(c.id) && ok(c))) break;
      G.used = G.used.filter(id => CARD[id].once || !mine.includes(CARD[id])); if (!mine.some(c => !out.includes(c.id) && !G.used.includes(c.id) && ok(c))) break; continue;
    }
    let r = rnd() * pool.reduce((s, c) => s + (c.w || 3), 0), c = pool[0];
    for (const x of pool) if ((r -= x.w || 3) <= 0) { c = x; break; }
    out.push(c.id); cats.add(c.cat);
  }
  return out.map(id => ({ k: 'ev', id, pick: null }));
}
const line = (k, x) => say(pickOf(LINES[k]).replace(/\{x\}/g, x || ''));
/* fill in the names */
function say(s) {
  if (!s) return '';
  const f = G.fl, T = G.team != null ? TEAMS[G.team] : null, J = G.jr ? JUNIORS[G.jr.id] : null, nm = G.nm, kid = nm.kids[f.kids ? Math.min(2, f.kids - 1) : 0], inJr = !T || (G.S && G.S.jr && G.step === 'mid');
  const w = { pn: nm.partner, job: nm.job, kid, kid1: nm.kids[0], age: G.p.age, nkid: nm.kids[f.kids || 0] || 'Pat', dog: nm.dog, host: nm.host, nick: nm.nick, mate: nm.mate, heir: nm.heir, num: G.p.num, teeth: teethLeft(), last: G.p.name.trim().split(/\s+/).pop(), first: G.p.name.trim().split(/\s+/)[0],
    city: T ? T.at : J ? J.name : '', team: inJr && J ? J.nick : T ? T.name : '', farm: T ? T.farm.town : '', town: inJr && J ? J.name : T ? (G.tier === 6 ? T.farm.town : T.at) : '', jr: J ? J.name : '', jrs: J ? J.nick : '', coach: G.L && T && !inJr ? G.L.co[G.team] : nm.coach };
  return s.replace(/\{(\w+)\}/g, (m, k) => w[k] ?? m);
}
/* what the player is told before choosing */
const CHIP = { coach: 'Coach', room: 'Team', fam: 'Family', fame: 'Following', form: 'Form', phys: 'Fitness', skill: 'Skill', mind: 'Hockey sense', tough: 'Toughness', stock: 'Draft stock' };
function chipsOf(o) {
  if (o.chips) return o.chips;
  const out = [], add = e => {
    for (const k in e || {}) {
      const v = e[k];
      if (k === 'c') out.push(v > 0 ? ['bad', '−' + money(v)] : ['good', '+' + money(-v)]);
      else if (k === 'fame') out.push([v >= 1 ? 'good' : 'bad', 'Following']);
      else if (CHIP[k]) out.push([v > 0 ? 'good' : 'bad', k === 'tough' ? (P().at.find(a => a[0] === 'tough') || [])[1] || 'Toughness' : CHIP[k]]);
      else if (k === 'mil') out.push(v > 0 ? ['bad', 'More wear'] : ['good', 'Less wear']);
      else if (k === 'inj') out.push([v > 1 ? 'bad' : 'good', 'Injury risk']);
      else if (k === 'miss') out.push(['bad', `Miss ${v} game${v > 1 ? 's' : ''}`]);
      else if (k === 'tooth') out.push(['bad', v > 1 ? 'Teeth' : 'A tooth']);
      else if (k === 'at') for (const a in v) { const A = P().at.find(x => x[0] === a); if (A) out.push([v[a] > 0 ? 'good' : 'bad', A[1]]); }
      else if (k === 'invest') out.push(['flat', `Puts ${money(G.bank * v)} away`]);
      else if (k === 'fund') out.push(['flat', 'Cashes it in']);
      else if (k === 'retire') out.push(['bad', 'Ends your career']);
    }
  };
  add(o.fx);
  if (o.p != null) { const p = oddsOf(o); out.push(['flat', p >= .66 ? 'Likely to work' : p <= .34 ? 'A long shot' : 'Could go either way']); }
  return out;
}
/* one shape for the screen, whatever kind of card it is */
function view(card) {
  if (card.k === 'ev') { const E = CARD[card.id]; return { title: say(E.t), text: say(typeof E.x === 'function' ? E.x() : E.x), opts: E.o.map(o => ({ t: say(o.t), sub: '', chips: chipsOf(o) })) }; }
  if (card.k === 'final') { const F = FINALS[G.p.pos][card.i]; return { title: F.t, text: F.x, scene: F, opts: F.o.map(o => { const a = P().at.find(x => x[0] === o.k); return { t: o.t, sub: `${a[1]} ${Math.round(G.p.at[o.k])}`, chips: [] }; }) }; }
  return { title: card.title, text: card.text, opts: card.opts.map(o => ({ t: o.t, sub: o.sub || '', sub2: o.sub2 || '', badge: o.badge, chips: chipsOf(o) })) };
}

/* a career saved before the teams were real. The numbers still line up, so only the words that were already written down need changing */
function renamed(s) {
  const to = {}, T = OLD.teams.split('|').map(x => x.split('/')), J = OLD.juniors.split('|').map(x => x.split('/'));
  T.forEach(([, , f], i) => { to[f] = TEAMS[i].farm.town; });
  J.forEach(([c, n], i) => { const j = JUNIORS[i]; if (s.lvl === 'J' || !to[c]) to[c] = j.name; to[`${c} ${n}`] = `${j.name} ${j.nick}`; });
  T.forEach(([c, n], i) => { to[c] = TEAMS[i].city; to[`${c} ${n}`] = full(i); });
  const re = new RegExp(Object.keys(to).sort((a, b) => b.length - a.length).map(k => k.replace(/\./g, '\\.')).join('|'), 'g');
  const fix = x => { if (typeof x === 'string') return x.replace(re, m => to[m]); if (x && typeof x === 'object') for (const k in x) x[k] = fix(x[k]); return x; };
  fix(s.cards); fix(s.news); for (const h of s.hist || []) fix(h.note); if (s.S) { fix(s.S.note); fix(s.S.note2); }
  s.v = 2; return s;
}
