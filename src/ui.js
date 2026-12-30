/* ============================================================
   SCREENS
   Every screen is a function that returns HTML. render() picks one.
   ============================================================ */

const app = document.getElementById('app');
const qs = (s, r = document) => r.querySelector(s);
const SAVE = 'shift-work-save', PAST = 'shift-work-past';
const UI = { screen: 'start', f: null, told: false, ask: null, toast: 0, at: null, open: {} };
const store = {
  get(k) { try { return JSON.parse(localStorage.getItem(k)); } catch { return null; } },
  set(k, v) { try { localStorage.setItem(k, JSON.stringify(v)); } catch { /* private browsing: play on without a save */ } },
  del(k) { try { localStorage.removeItem(k); } catch { /* nothing saved */ } },
};
const calm = () => matchMedia('(prefers-reduced-motion:reduce)').matches, wide = () => matchMedia('(min-width:940px)').matches;
const nth = n => n + (n % 100 > 10 && n % 100 < 14 ? 'th' : ['th', 'st', 'nd', 'rd'][n % 10] || 'th');
const count = n => n >= 1e6 ? (n / 1e6).toFixed(n >= 1e7 ? 0 : 1) + 'm' : n >= 1e4 ? Math.round(n / 1e3) + 'k' : num(n);
const brief = v => '$' + (v >= 9.95 ? Math.round(v) + 'm' : v >= .9995 ? v.toFixed(1).replace('.0', '') + 'm' : v >= .001 ? Math.round(v * 1000) + 'k' : Math.round(v * 1e6));
const lastName = n => (n.trim().split(/\s+/).pop() || n);
const stop = s => /[.!?]”?$/.test(s) ? s : s + '.';
const season = y => ssn(y).slice(2);

/* ---------- colours follow the team ---------- */
const NEUTRAL = { c1: '#1f4e79', c2: '#ffffff' };
const inJuniors = () => G.lvl === 'J' || (G.step === 'mid' && G.S && G.S.jr);
const onTheFarm = () => G.step === 'mid' && G.tier === 6;
function side(h) { return h ? (h.lvl !== 'P' ? JUNIORS[h.t] : h.farm ? TEAMS[h.t].farm : TEAMS[h.t]) : !inJuniors() && G.team != null ? (onTheFarm() ? TEAMS[G.team].farm : TEAMS[G.team]) : G.jr ? JUNIORS[G.jr.id] : NEUTRAL; }
function paint(t) {
  const s = document.documentElement.style, o = on(t.c1);
  const m = getComputedStyle(document.body).backgroundColor.match(/\d+/g) || [255, 255, 255], bg = '#' + m.slice(0, 3).map(v => (+v).toString(16).padStart(2, '0')).join('');
  const clash = contrast(t.c1, bg) < 1.75; s.setProperty('--bar', !clash ? t.c1 : contrast(t.c2, bg) >= 1.9 ? t.c2 : on(bg)); s.setProperty('--ring', clash ? second(t.c1, t.c2) : 'transparent');
  s.setProperty('--c1', t.c1); s.setProperty('--on1', o); s.setProperty('--c2', second(t.c1, t.c2));
}
/* you, as you look now. Some people keep the beard */
const me = (t, o = {}) => face({ look: G.p.look, age: G.p.age, gaps: G.gaps, scars: G.face.scars, nose: G.face.nose, beard: G.p.age > 26 && G.p.look % 3 === 0 ? 2 : 0, goalie: isG(), c1: t.c1, c2: t.c2, letter: G.fl.C && G.lvl === 'P' ? 'C' : '', ...o });
const snap = (t, o) => `<div class="snap">${me(t, { crop: isG() ? '14 -6 172 186' : '20 14 160 173', ...o })}</div>`;

/* ---------- shapes used everywhere: a line of numbers, a row that opens, something that happened, a season's results ---------- */
const stats = (l, cls = '') => `<dl class="stats ${cls}">${l.map(([k, v, hot]) => `<div${hot ? ' class="hot"' : ''}><dt>${k}</dt><dd>${v}</dd></div>`).join('')}</dl>`;
const row = (id, label, value, body) => `<details class="row" data-row="${id}"${UI.open[id] ?? (id === 'ratings' && wide()) ? ' open' : ''}><summary><span>${label}</span><b>${value}</b></summary><div class="in">${body}</div></details>`;
const said = (title, choice, result, i) => `<section class="said"${i == null ? '' : ` data-card="${i}" tabindex="-1"`}>${title ? `<h3>${esc(title)}</h3>` : ''}<p>${choice ? `<b>${esc(stop(choice))}</b> ` : ''}${esc(result)}</p></section>`;
const bars = r => { const n = c => r.split(c).length - 1; return `<svg class="bars" viewBox="0 0 ${r.length * 4 - 1} 26" preserveAspectRatio="none" fill="currentColor" role="img" aria-label="Every game in order: won ${n('W')}, lost ${n('L')}, lost ${n('O')} in overtime">${[...r].map((c, i) => { const h = c === 'W' ? 26 : c === 'O' ? 13 : 6; return `<rect x="${i * 4}" y="${26 - h}" width="2.900" height="${h}"${c === 'W' ? '' : ' opacity=".42"'}/>`; }).join('')}</svg>`; };
const rec = h => `${h.w}–${h.l}–${h.o}`;

/* ============================================================
   START
   ============================================================ */
const newFace = () => Math.floor(Math.random() * FACES);
const blankForm = () => ({ name: RANDOM_PLAYERS[Math.floor(Math.random() * RANDOM_PLAYERS.length)], num: [7, 9, 11, 14, 17, 19, 21, 27][Math.floor(Math.random() * 8)], pos: 'C', look: newFace() });
const heroArt = () => { const f = UI.f; return `${face({ look: f.look, age: 17, goalie: f.pos === 'G', gaps: f.pos === 'E' ? [6] : [], c1: '#c8202f', c2: '#ffffff', bg: '#a9c7da', crop: '4 0 192 214' })}<div class="plate"><b>${esc(lastName(f.name || ' '))}</b><span>${esc(f.num || '')}</span></div>`; };
function startScreen() {
  const f = UI.f || (UI.f = blankForm()), save = store.get(SAVE), past = store.get(PAST) || [];
  const live = save && save.p, done = live && save.step === 'hall';
  return `<div class="start"><div class="stage"><h1>Shift Work</h1><div class="hcard"><div id="hero">${heroArt()}</div><button class="reface" type="button" data-do="face">New face</button></div></div>
  <main class="form"><div class="wrap">
  ${live ? `<section class="resume"><p>${done ? `${esc(save.p.name)} has retired, and the phone’s about to ring.` : `${esc(save.p.name)} is ${save.p.age}, has ${28 - save.gaps.length} teeth, and is waiting for you.`}</p><button class="btn" data-do="resume">${done ? 'See how it ended' : 'Carry on'}</button></section>` : ''}
  <p class="lead">One hockey career, from the junior bus to the Hall of Fame call. You start with ${f.pos === 'E' ? '27' : '28'} teeth.</p>
  <form id="new" autocomplete="off">
    <div class="row2"><label class="fld"><span>Name</span><input id="f-name" name="name" maxlength="24" value="${esc(f.name)}" required></label>
    <label class="fld"><span>Number</span><input id="f-num" name="num" type="number" inputmode="numeric" min="1" max="98" value="${esc(f.num)}" required></label></div>
    <fieldset class="group"><legend>Position</legend><div class="tiles">${POSKEYS.map(k => `<label class="tile"><input type="radio" name="pos" value="${k}" ${f.pos === k ? 'checked' : ''}>${POS[k].name}</label>`).join('')}</div><p class="blurb" id="blurb">${POS[f.pos].blurb}</p></fieldset>
  </form>
  ${past.length ? `<section class="past"><h2>Past careers</h2><ul>${past.slice(0, 6).map(c => `<li><span><b>${esc(c.name)}</b><small>${POS[c.pos].name}, ${plur(c.yrs, 'season')}${c.rings ? `, ${plur(c.rings, 'Kettle')}` : ''}, ${c.teeth} teeth</small></span><span>${c.in ? 'Hall of Fame' : `${feet(c.leg)} feet short`}</span></li>`).join('')}</ul></section>` : ''}
  <details class="row"><summary><span>New to hockey?</span></summary><div class="in"><dl class="words">${WORDS.map(w => `<div><dt>${w[0]}</dt><dd>${w[1]}</dd></div>`).join('')}</dl></div></details>
  ${logoRow()}
  <p class="fine">The teams are real. Everything else is made up: the players, the coaches, the trophies and the moose. It’s got nothing to do with the leagues, the clubs or the schools.</p><p class="fine" id="offline"${offline ? '' : ' hidden'}>There’s a copy on this device, so it works without a connection.</p>${shareTag}
  </div><div class="go"><div class="wrap"><button class="btn${live && !done ? ' quiet' : ''}" type="submit" form="new" id="begin">${live && !done ? 'Start a new career' : 'Start your career'}</button></div></div></main></div>`;
}
const WORDS = [['Juniors', 'Teenagers’ leagues, a long way from home. You live with a local family and see the country from a bus.'],
  ['College', 'It’s half as many games as juniors, against grown men with essays due. You have to wear a cage, so your teeth are safe.'], ['The farm team', 'Every big club owns a smaller one, in a smaller town, where you wait and get better.'], ['Two-way contract', 'You’re paid a lot when you’re up with the big club, and about a tenth of that when you’re on the farm.'],
  ['Waivers', 'If they want to send an experienced player down, every other team gets a day to take him first.'], ['48–27–9', 'Wins, losses, and losses in overtime. You get two points for a win and one for an overtime loss.'],
  ['Healthy scratch', 'You’re fit, but you’re not picked. You watch in a suit.'], ['Plus-minus', 'Goals scored while you were on the ice, minus goals let in. People argue about whether it means anything.'],
  ['No-trade clause', 'They can’t send you anywhere unless you say so.'], ['Enforcer', 'His job is to fight. There’s less of it every year.'], ['The Kettle', 'The league trophy. It’s a kettle.'],
  ['Wear', 'How battered you are. It brings on injuries and makes you age faster.'], ['Your rink', 'The ice at the top of the screen is your whole career. Good seasons move you up it, and the far net’s the Hall of Fame.']];
/* on claude.ai this button opens the share menu; anywhere else it sends the link */
const shareTag = window.claude ? '<claude-share hidden><button class="link" type="button">Share the game</button></claude-share>' : '<button class="link" type="button" data-do="share">Share the game</button>';

/* ---------- your own logo files. They're matched to teams by name, shrunk, and kept on the device ---------- */
const CLUBS = [...TEAMS.map(t => ({ lg: 'NHL', name: t.city, nick: t.name, abbr: t.abbr })), ...TEAMS.map(t => ({ lg: 'AHL', name: t.farm.name, nick: t.farm.nick, abbr: t.farm.abbr })), ...JUNIORS.map(j => ({ lg: j.lg, name: j.name, nick: j.nick, abbr: j.abbr }))].map(c => ({ ...c, key: slug(c.name + ' ' + c.nick) }));
const shelf = (mode, f) => new Promise((ok, no) => {
  const q = indexedDB.open('shift-work-logos', 1); q.onupgradeneeded = () => q.result.createObjectStore('logos'); q.onerror = () => no(q.error);
  q.onsuccess = () => { const db = q.result, t = db.transaction('logos', mode), r = f(t.objectStore('logos')); t.oncomplete = () => { db.close(); ok(r && r.result); }; t.onerror = t.onabort = () => { db.close(); no(t.error); }; };
});
async function fetchLogos() { try { const [keys, pics] = await Promise.all([shelf('readonly', s => s.getAllKeys()), shelf('readonly', s => s.getAll())]); keys.forEach((k, i) => { LOGO[k] = pics[i]; }); if (keys.length) render(); } catch { /* no storage here: the built-in logos will do */ } }
/* a nickname counts for most, then the place, then the letters. Two teams level means that it can't tell, so it asks */
function whose(file) {
  const has = slug(file.replace(/\.\w+$/, '').replace(/([a-z])([A-Z])/g, '$1 $2')).split('-'), all = x => { const w = slug(x).split('-'); return w.every(y => has.includes(y)) ? w.length : 0; }, lg = has.includes('lhjmq') ? 'QMJHL' : ['NHL', 'AHL', 'OHL', 'WHL', 'QMJHL', 'NCAA'].find(l => has.includes(l.toLowerCase()));
  const l = CLUBS.map(c => { const n = all(c.nick), p = all(c.name), hit = (n && 10 + n) + (p && 5 + p) + (all(c.abbr) && 3); return [hit && hit + (c.lg === lg ? 4 : 0) + ({ NHL: .5, AHL: .2 }[c.lg] || 0), c]; }).sort((a, b) => b[0] - a[0]);
  return l[0][0] > l[1][0] ? l[0][1] : null;
}
const shrink = file => new Promise((ok, no) => { const r = new FileReader(); r.onerror = no; r.onload = () => { const i = new Image(); i.onerror = no; i.onload = () => { const c = document.createElement('canvas'), z = 192, a = i.naturalWidth || z, b = i.naturalHeight || z, k = z / Math.max(a, b); c.width = c.height = z; c.getContext('2d').drawImage(i, (z - a * k) / 2, (z - b * k) / 2, a * k, b * k); ok(c.toDataURL('image/png')); }; i.src = r.result; }; r.readAsDataURL(file); });
async function addLogos(files) {
  let n = 0, bad = 0; UI.lost = UI.lost || [];
  for (const f of files) { try { const pic = await shrink(f), c = whose(f.name); if (c) { await giveLogo(c.key, pic); n++; } else UI.lost.push({ name: f.name, pic }); } catch { bad++; } }
  UI.added = [n ? `Added ${plur(n, 'logo')}.` : '', bad ? `${plur(bad, 'file')} couldn’t be opened.` : '', UI.lost.length ? 'I couldn’t tell whose these are:' : ''].filter(Boolean).join(' '); showLogos();
}
async function giveLogo(key, pic) { LOGO[key] = pic; try { await shelf('readwrite', s => s.put(pic, key)); } catch { /* it'll last until the page closes */ } }
function showLogos() { UI.open.logos = true; const d = qs('[data-row=logos]'); if (d) d.outerHTML = logoRow(); }
function logoRow() {
  const n = Object.keys(LOGO).length, lost = UI.lost || [], pickTeam = i => `<select data-lost="${i}" aria-label="Whose logo is ${esc(lost[i].name)}?"><option value="">Pick a team</option>${['NHL', 'AHL', 'OHL', 'WHL', 'QMJHL', 'NCAA'].map(l => `<optgroup label="${l}">${CLUBS.filter(c => c.lg === l).sort((a, b) => a.key < b.key ? -1 : 1).map(c => `<option value="${c.key}">${esc(c.name)} ${esc(c.nick)}</option>`).join('')}</optgroup>`).join('')}</select>`;
  return row('logos', 'Team logos', n ? `${n} of yours` : 'Built in', `<p>Every team’s logo is included, even offline. If you’ve got logo files of your own, add them here and you’ll see those instead. Pick as many as you like at once.</p><p class="note">It goes by the file names, so “toronto-maple-leafs.png” is perfect. They stay on this device.</p>
  <label class="btn quiet pickfile"><input type="file" id="logos" accept="image/*" multiple>Add logo files</label>${UI.added ? `<p class="added" role="status">${UI.added}</p>` : ''}${lost.map((x, i) => `<div class="lost"><img src="${x.pic}" width="44" height="44" alt=""><span>${esc(x.name)}</span>${pickTeam(i)}</div>`).join('')}${n ? '<button class="link" type="button" data-do="nologos">Restore built-in logos</button>' : ''}`);
}

/* ============================================================
   THE TOP OF THE GAME
   ============================================================ */
function segments() { let a = 0; return G.hist.map(h => { const t = side(h), s = { a, b: a + h.yd, c1: contrast(t.c1, '#fbfdff') > 1.5 ? t.c1 : t.c2 }; a += h.yd; return s; }); }
function strip(grow) {
  const S = segments(), off = G.leg - S.reduce((s, x) => s + x.b - x.a, 0), leg = G.step === 'hall' && G.hall.in ? Math.max(100, G.leg) : G.leg;
  if (off > .01) S.forEach(s => { s.a += off; s.b += off; });
  if (leg > G.leg) S.push({ a: G.leg, b: leg, c1: side().c1 });                                // the voters carried you the rest of the way
  const next = MARKS.find(m => m[0] > leg + .05);
  return `<div class="strip">${rink(S, leg, { w: clamp(document.documentElement.clientWidth, 320, 1160), grow })}</div>
  <div class="where"><div class="wrap"><span>${iceWords(leg)}</span>${next ? `<span class="next">${next[1]} in ${Math.max(1, Math.ceil((next[0] - leg) * 1.78))} feet</span>` : ''}</div></div>`;
}
function hud(when) {
  const p = G.p, J = G.jr && JUNIORS[G.jr.id];
  let club = '', logo = '';
  if (!inJuniors() && G.team != null) {
    const farm = onTheFarm();
    club = farm ? `${farmFull(G.team)}, on the farm` : full(G.team);
    logo = (farm ? farmCrest : crest)(G.team, 74);
  } else if (J) {
    club = `${J.name} ${J.nick}`;
    logo = shield(G.jr.id, 74);
  }
  return `<header class="hud"><div class="wrap"><div class="who">${logo}<div><h1 id="top" tabindex="-1">${esc(p.name)}</h1>${club ? `<p>${club}</p>` : ''}<p>${P().name === 'Attacking defence' || P().name === 'Shutdown defence' ? 'Defence' : P().name}, ${p.age}, ${when}</p></div><div class="rate"><b>${Math.round(ovr())}</b>Rating</div></div>
  ${G.step === 'offer' ? '' : stats([[G.bank < 0 ? 'Owed' : 'Saved', brief(Math.abs(G.bank))], ['Coach', Math.round(G.coach)], ['Team', Math.round(G.room)], ['Family', Math.round(G.fam)], ['Wear', Math.round(G.mil), G.mil > 55]])}</div></header>${strip()}`;
}

/* ============================================================
   DECISIONS: one card open at a time
   ============================================================ */
const chipHTML = c => c && c.length ? `<span class="chips">${c.map(([k, t]) => `<span class="${k}">${esc(t)}</span>`).join('')}</span>` : '';
const left = () => G.cards.some(endsIt) ? 0 : G.cards.filter(c => c.pick == null).length;
/* the card asked for, else the first without an answer, else the last one that can still be changed */
function openCard() {
  const C = G.cards; if (UI.at != null && C[UI.at] && !C[UI.at].done) return;
  const e = C.findIndex(endsIt), n = C.findIndex(c => c.pick == null);
  UI.at = e >= 0 ? e : n >= 0 ? n : C.map(c => !c.done).lastIndexOf(true);
}
function cardHTML(c, i) {
  if (c.done) return said(c.told[0], c.told[1], c.said, i);
  const v = view(c);
  if (i !== UI.at) return c.pick == null ? '' : `<button type="button" class="did" data-do="reopen" data-c="${i}" data-card="${i}"><span>${esc(v.title)}<b>${esc(v.opts[c.pick].t)}</b></span><i>Change</i></button>`;
  return `<section class="card" data-card="${i}" aria-labelledby="t${i}"><h2 id="t${i}">${esc(v.title)}</h2>${v.scene ? `<div id="play">${play(G.p.pos, c.i, c.pick, side().c1, side().c2)}</div>` : ''}<p>${esc(v.text)}</p><div class="opts">${v.opts.map((o, j) => `<button type="button" class="opt" data-do="pick" data-c="${i}" data-o="${j}" aria-pressed="${c.pick === j}">${badge(o.badge, 42)}<span><b>${esc(o.t)}</b>${o.sub ? `<small>${esc(o.sub)}</small>` : ''}${o.sub2 ? `<small>${esc(o.sub2)}</small>` : ''}${chipHTML(o.chips)}</span></button>`).join('')}</div></section>`;
}
function cardsHTML() { const e = G.cards.findIndex(endsIt); return G.cards.map((c, i) => e >= 0 && i > e ? '' : cardHTML(c, i)).join(''); }
const newsHTML = () => G.news.map(x => typeof x === 'string' ? said('', '', x) : x.r ? said(x.t, x.c, x.r) : '').join('');
const PLAN = [[-1, 'Rest', 'Your body heals, but you’ll improve more slowly.'], [0, 'Normal', 'Turn up and do the work.'], [1, 'Push', 'You’ll improve faster, and it’ll wear you down.']];
const planHTML = () => `<fieldset class="plan"><legend>How hard will you train?</legend><div class="seg">${PLAN.map(([v, t]) => `<label><input type="radio" name="plan" value="${v}" ${G.plan === v ? 'checked' : ''}>${t}</label>`).join('')}</div><p id="planwords">${PLAN.find(p => p[0] === G.plan)[2]}</p></fieldset>`;
function goBar() {
  const s = G.step, e = G.cards.map(endsIt).find(Boolean), play_ = `Play the ${ssn(G.yr)} season`;
  const label = e === 'retire' ? 'Retire' : e === 'swiss' ? 'Move to Switzerland' : { offer: 'Get on the bus', junior: play_, undrafted: 'Go to camp', summer: play_, combine: 'Go to the draft', mid: 'Play the rest of the season', final: 'Drop the puck' }[s];
  return `<div class="go"><div class="wrap"><button class="btn" id="go" data-do="next">${label}</button></div></div>`;
}
function decideScreen() {
  const s = G.step, yr = G.yr, ends = G.cards.some(endsIt), trains = s === 'summer' || s === 'junior';
  const when = { offer: `summer ${yr}`, junior: `summer ${yr}`, combine: `June ${yr}`, undrafted: `June ${yr}`, summer: `summer ${yr}`, mid: G.S && G.S.jr ? `Christmas ${yr}` : `January ${yr + 1}` }[s];
  return `${hud(when)}<main class="wrap cols"><div class="main">${s === 'mid' ? halfway() : ''}${newsHTML()}${cardsHTML()}${trains && !left() && !ends ? planHTML() : ''}</div><aside class="side">${sideHTML()}</aside></main>${left() ? '' : goBar()}`;
}
function halfway() {
  const S = G.S, farm = G.tier === 6, r = farm ? S.fres : S.res, x = { res: r }; tally(x); const T = TEAMS[G.team], big = S.gp ? `${plur(S.gp, 'game')}: ${shortStat(S.st)}` : '', small = S.gpF ? `${plur(S.gpF, 'game')} for ${farmShort(G.team)}` : '';
  const words = S.jr ? `You’ve played ${big}.` : farm ? (small ? `You’ve played ${small}: ${shortStat(S.stF)}.` : 'You haven’t played yet.') : G.tier === 5 && small ? `You’ve been up and down. That’s ${plur(S.gp, 'game')} for the ${T.name}${S.gp ? ` (${shortStat(S.st)})` : ''}, and ${small} (${shortStat(S.stF)}).` : big ? `You’ve played ${big}.` : 'You haven’t played yet.';
  return `<section class="half"><h2>${rec(x)}</h2>${bars(r)}<p>${words} ${S.note.map(esc).join(' ')}</p></section>`;
}

/* ---------- the rest of it, folded away ---------- */
function ratings(ch) {
  return `<ul class="att">${P().at.map(([k, l]) => { const v = Math.round(G.p.at[k]), d = ch ? ch[k] || 0 : 0; return `<li>${l}<i style="--v:${v}%"></i><b>${v}</b><em class="${d > 0 ? 'up' : d < 0 ? 'dn' : ''}">${d ? (d > 0 ? '+' : '−') + Math.abs(d) : ''}</em></li>`; }).join('')}</ul>`;
}
const RANK = [/^Kettle/, /^Playoff MVP/, /^Most valuable/, /^(Defence|Goalie|Defensive)/, /^First-team/, /^Olympic gold/, /^All-Star/, /^Rookie/, /^(Led|Top)/, /^Olympic/, /^Fan/, /^Comeback/, /^Most gent/, /^World Junior/, /^(Thermos|Flask)/, /^(Junior|College|All-American)/];
const rankOf = a => { const i = RANK.findIndex(r => r.test(a)); return i < 0 ? 99 : i; };
const trophies = () => Object.entries(G.aw).sort((a, b) => rankOf(a[0]) - rankOf(b[0]));
const trophyHTML = () => { const t = trophies(); return t.length ? `<ul class="tro">${t.map(([a, n]) => `<li>${medal(medalFor(a))}<span>${a}</span>${n > 1 ? `<b>×${n}</b>` : ''}</li>`).join('')}</ul>` : ''; };
const list = l => `<dl class="sums">${l.map(([k, v]) => `<div${k === 'Saved' ? ' class="tot"' : ''}><dt>${k}</dt><dd>${v}</dd></div>`).join('')}</dl>`;
const finList = f => list(f.filter(x => Math.abs(x[1]) > .0004).map(([k, v]) => [k, money(v)]));
function historyHTML() {
  return `<table><thead><tr><th>Season</th><th>Team</th><th>Record</th><th>You</th><th>Grade</th></tr></thead><tbody>${[...G.hist].reverse().map(h => `<tr><td class="nw">${season(h.yr)}</td><td><span class="tm">${h.lvl === 'P' ? (h.farm ? farmCrest(h.t, 22) + 'Farm' : crest(h.t, 22) + TEAMS[h.t].abbr) : shield(h.t, 22) + JUNIORS[h.t].abbr}</span></td><td class="nw">${rec(h)}</td><td>${h.farm ? shortStat(h.stF) : h.gp ? shortStat(h.st) : h.role}</td><td>${h.gr || '–'}</td></tr>`).join('')}</tbody></table>`;
}
const trophyRow = () => { const t = trophies(); return t.length ? row('trophies', 'Trophies', t.reduce((s, x) => s + x[1], 0), trophyHTML()) : ''; };
const seasonsRow = () => G.hist.length ? row('seasons', 'Every season', G.hist.length, historyHTML()) : '';
const TEETH = n => n === 28 ? 'They’re all your own. The team’s taken a photo, for later.' : n > 25 ? 'You can still eat an apple, if you go in from the side.' : n > 21 ? 'You’ve started ordering the soup.' : n > 16 ? 'You whistle when you say “assist”.' : 'You’ve got a favourite tooth now.';
const teethRow = () => row('teeth', 'Teeth', `${teethLeft()} of 28`, smile(G.gaps) + `<p class="note">${TEETH(teethLeft())}</p>`);
const SUPPER = 'None, but supper’s included';
function sideHTML() {
  const h = lastSeason(), c = G.con, isPro = !inJuniors() && c, gone = G.cards.some(x => ['cut', 'quiet'].includes(x.k) && !x.done), out = [];
  out.push(row('ratings', 'Ratings', Math.round(ovr()), ratings(h && !['offer', 'combine'].includes(G.step) ? h.ch : null)));
  if (G.step !== 'offer') out.push(teethRow());
  if (isPro && ['summer', 'mid'].includes(G.step)) out.push(row('contract', 'Contract', gone || c.left <= 0 ? 'None' : `${yrsOf(c.left)}, ${money(c.aav)}`, agentHTML()));
  if (G.step !== 'offer') out.push(row('money', 'Money', `${money(Math.abs(G.bank))} ${G.bank < 0 ? 'owed' : 'saved'}`, list([['Fans', count(G.fame)], ...(inJuniors() && G.jr ? [['Allowance', isCol(G.jr) ? SUPPER : `$${G.jr.wk} a week`]] : []), ...(G.fund > .01 ? [['In the binder', money(G.fund)]] : [])]) + (h && h.fin && G.step === 'summer' ? `<h3>Last season</h3>${finList(h.fin)}` : '')));
  return out.join('') + trophyRow() + seasonsRow() + '<p class="foot"><button class="link" data-do="home">Title screen</button><span>Saved automatically</span></p>';
}
function agentHTML() {
  const c = G.con, gone = G.cards.some(x => ['cut', 'quiet'].includes(x.k) && !x.done), rights = G.cards.some(x => x.k === 'rfa' && !x.done), h = lastSeason();
  const says = gone ? 'You don’t have a contract.' : c.left <= 0 ? (rights ? 'Your contract’s up, but they still own the rights to you.' : 'Your contract’s up.') : `You’ve got ${yrsOf(c.left)} left. It’s ${money(c.aav)} a year${c.type === 'one' ? '' : `, or ${money(c.farm)} while you’re on the farm`}.${c.ntc ? ' They can’t trade you unless you say so.' : ''}`;
  const canAsk = G.step === 'summer' && G.proY >= 1 && c.left > 0 && c.type === 'one' && G.fl.askYr !== G.yr && !G.cards.some(x => ['trade', 'cut', 'sign', 'quiet', 'rfa'].includes(x.k));
  const quit = G.step === 'summer' && canRetire();
  return `<div class="agent"><p>${says}</p>
  ${UI.ask === 'quit' ? `<div class="ask"><p>Retire at ${G.p.age}? There’s no way back from this one.</p><div><button class="btn" data-do="quit">Yes, retire</button><button class="btn quiet" data-do="ask" data-v="">Not yet</button></div></div>`
    : UI.ask === 'trade' ? `<div class="ask"><p>If they say no, the coach won’t forget it.</p><div><button class="btn" data-do="trade">Ask anyway</button><button class="btn quiet" data-do="ask" data-v="">Leave it</button></div></div>`
    : `${canAsk ? '<button class="link" data-do="ask" data-v="trade">Ask for a trade</button>' : ''}${quit ? '<button class="link" data-do="ask" data-v="quit">Retire</button>' : ''}`}</div>`;
}

/* ============================================================
   GAME SEVEN
   ============================================================ */
function finalScreen() {
  const S = G.S, c = G.cards[0], [us, them] = c.s;
  return `<header class="big-game"><div class="wrap"><h1 id="top" tabindex="-1">${TITLE} final, game seven, overtime</h1><div class="vs"><div>${crest(G.team, 58, 'stick')}<b>${us}</b><span>${TEAMS[G.team].name}</span></div><div>${crest(S.opp, 58, 'stick')}<b>${them}</b><span>${TEAMS[S.opp].name}</span></div></div></div></header>
  <main class="wrap lastplay">${cardHTML(c, 0)}</main>${left() ? '' : goBar()}`;
}

/* ============================================================
   THE SEASON REPORT
   ============================================================ */
const paper = () => `<div class="paper" aria-hidden="true">${Array.from({ length: 22 }, (_, i) => `<i style="left:${(i * 37) % 100}%;--d:${(i * 53) % 90 / 30}s;--t:${2.6 + (i * 29) % 20 / 10}s;--r:${(i * 71) % 360}deg;background:${['var(--on1)', 'var(--c2)', '#ffd84d'][i % 3]}"></i>`).join('')}</div>`;
function gamesLine(h) {
  if (h.lvl === 'J') return h.gp ? `You played ${plur(h.gp, 'game')}, ${h.tier === 5 ? 'in and out of the team' : kind() === 'G' ? `as the ${h.role.toLowerCase()}` : `on the ${h.role.toLowerCase()}`}.` : 'You didn’t play.';
  const up = h.gp ? `${plur(h.gp, 'game')} for the ${TEAMS[h.t].name}` : '', dn = h.gpF ? `${plur(h.gpF, 'game')} for ${farmShort(h.t)}` : '';
  if (h.farm) return `You played ${dn}${up ? `, and ${up}` : ''}.`;
  if (!up) return 'You didn’t play a game.';
  if (h.tier === 5) return dn ? `You played ${up}, and ${dn}.` : `You played ${plur(h.gp, 'game')}. You watched a lot of the others in a suit.`;
  return isG() ? `You played ${plur(h.gp, 'game')} as the ${h.role.toLowerCase()}.` : `You played ${plur(h.gp, 'game')}, mostly on the ${h.role.toLowerCase()}.`;
}
function reportScreen() {
  const h = lastSeason(), pr = h.lvl === 'P', t = side(h), won = h.aw.includes(TITLE + ' champion'), s = h.farm ? h.stF : h.st, hl = headline(s), dv = pr && !h.farm && G.S.oth ? divTable(h.t) : null, spot = dv ? dv.indexOf(h.t) + 1 : h.place;
  const name = pr && !h.farm ? full(h.t) : `${t.name} ${t.nick}`, place = h.farm ? `farm team of the ${full(h.t)}` : pr ? `${nth(spot)} in the ${divName(h.t)}` : t.col ? 'college' : 'juniors', best = [...h.aw].sort((a, b) => rankOf(a) - rankOf(b)), grew = (h.yd * 1.78).toFixed(0);
  return `<header class="rep"><div class="wrap"><div class="top">${(pr ? h.farm ? farmCrest : crest : shield)(h.t, 58, 'stick')}<div><h1 id="top" tabindex="-1">${name}</h1><p>${ssn(h.yr)}, ${place}</p></div>${h.gr ? `<span class="stamp"><span class="vh">Your grade: </span>${h.gr}</span>` : ''}</div>
  ${won ? `<div class="champ"><div><p class="rec">Kettle!</p><p class="end">You went ${rec(h)}, and then you won the lot.</p></div>${kettle(190)}</div>${paper()}` : `<p class="rec">${rec(h)}</p><p class="end">${h.end}</p>`}
  ${bars(h.res)}
  ${pr && h.po.length ? `<ul class="po">${h.po.map((g, i) => `<li style="--i:${i}"><span>${g.r}</span><b>${g.won ? 'Beat' : 'Lost to'} ${TEAMS[g.o].short}</b><b>${g.us}–${g.them}</b></li>`).join('')}</ul>` : ''}</div></header>
  ${strip(true)}
  <main class="wrap cols"><div class="main">
  ${h.moment ? said('Overtime, game seven', h.moment.pick, h.moment.r) : ''}
  <section><h2 class="vh">Your season</h2>${s.gp ? stats(hl.map(x => [x[1], x[0]]), 'lg') : ''}</section>
  <section class="you">${snap(t, { age: h.age, beard: Math.max(G.face.beard, h.age > 26 && G.p.look % 3 === 0 ? 2 : 0), eye: G.face.eye })}<p>${gamesLine(h)} ${h.note.map(esc).join(' ')}${h.farm && h.champ === h.t ? ' The big club won the Kettle without you. You watched it on a bus.' : ''}</p></section>
  ${best.length ? `<p class="hon">${medal(medalFor(best[0]))}<span>${best.join(', ')}</span></p>` : ''}
  ${newsHTML()}
  </div><aside class="side">${row('ratings', 'Rating', h.o0 === h.o1 ? h.o1 : `${h.o0} to ${h.o1}`, ratings(h.ch))}${teethRow()}
  ${dv ? row('division', divName(h.t), nth(spot), `<table><tbody>${dv.map(x => `<tr${x === h.t ? ' class="us"' : ''}><td><span class="tm">${crest(x, 24)}${TEAMS[x].short}</span></td><td class="nw">${recOf(x).join('–')}</td><td>${ptsOf(x)}</td></tr>`).join('')}</tbody></table>${won ? '' : `<p class="note">The ${full(h.champ)} won the ${TITLE}.</p>`}`) : ''}
  ${row('money', 'Money', `${money(Math.abs(h.net))} ${h.net < 0 ? 'lost' : 'saved'}`, h.fin ? finList(h.fin) : list(t.col ? [['Allowance', SUPPER]] : [['Allowance', money(h.pay)], ['Saved', money(h.net)]]))}</aside></main>
  <div class="go"><div class="wrap"><button class="btn" id="go" data-do="next">On to summer ${h.yr + 1}</button></div></div>`;
}

/* ============================================================
   DRAFT WEEKEND
   ============================================================ */
let clock = 0;
const ROUND = ['', 'one', 'two', 'three', 'four', 'five', 'six', 'seven'], day = k => `Round ${ROUND[roundOf(k)]}, ${roundOf(k) === 1 ? 'Friday night' : 'Saturday'}`;
function draftScreen() {
  if (UI.told) return pickedScreen();
  return `<main class="draft"><div class="wrap"><h1 id="top" tabindex="-1">The draft, June ${G.yr}</h1><p class="rd" id="rd">${day(1)}</p></div>
  <div class="wrap"><p class="pk" id="pk">1<small id="who">&nbsp;</small></p><div class="tick" id="tick" aria-hidden="true"></div></div>
  <div class="wrap"><p class="room" id="room" aria-live="polite"></p><div id="ph"><div class="stagebar"><p>Not you yet<small>There’s a man on a stage with a microphone.</small></p><button class="link" data-do="skip">Skip</button></div></div></div></main>`;
}
function runClock() {
  clearInterval(clock); if (G.step !== 'draft' || UI.told) return;
  const end = G.pick || 224, order = TEAMS.map(t => t.id).sort((a, b) => G.L.s[a] - G.L.s[b]), legs = DRAFTROOM.map((d, i) => ({ a: d[0], b: Math.min(end, (DRAFTROOM[i + 1] || [225])[0] - 1), t: d[1][(Math.abs(G.r) >> i) % d[1].length] })).filter(l => l.a <= end);
  const steps = []; for (const l of legs) { const n = Math.min(9, l.b - l.a + 1); for (let i = 0; i < n; i++) steps.push({ k: Math.round(l.a + (l.b - l.a) * (n > 1 ? i / (n - 1) : 1)), t: l.t, hold: n < 6 ? 3 : 2 }); }
  let i = calm() ? steps.length - 1 : 0, wait = 0;
  const show = () => {
    const s = steps[i], T = order[(s.k - 1) % 32], mine = G.pick && s.k === G.pick;
    qs('#pk').firstChild.data = s.k; qs('#rd').textContent = day(s.k); if (qs('#room').textContent !== s.t) qs('#room').textContent = s.t;
    qs('#who').textContent = full(mine ? G.team : T); qs('#tick').innerHTML = crest(mine ? G.team : T, 92, 'stick');
  };
  show();
  clock = setInterval(() => {
    if (!qs('#pk')) return clearInterval(clock);
    if (++wait < steps[i].hold) return; wait = 0;
    if (++i >= steps.length) { clearInterval(clock); return called(); }
    show();
  }, 95);
}
function called() {
  clearInterval(clock); if (!qs('#ph')) return;
  if (G.pick) {
    qs('#pk').firstChild.data = G.pick; qs('#rd').textContent = day(G.pick); qs('#who').textContent = full(G.team); qs('#tick').innerHTML = crest(G.team, 92, 'stick');
    qs('#room').textContent = `“From the ${JUNIORS[G.jr.id].name} ${JUNIORS[G.jr.id].nick}…”`;
    qs('#ph').innerHTML = `<div class="stagebar ring"><p>That’s you<small>Your mom got there before you did.</small></p><button class="btn" data-do="answer">Stand up</button></div>`;
  } else {
    qs('#pk').firstChild.data = 224; qs('#rd').textContent = day(224); qs('#who').textContent = 'That was the last one';
    qs('#room').textContent = 'That’s all of them. Your mom says it’s a silly way to pick a hockey team.';
    qs('#ph').innerHTML = `<div class="stagebar ring"><p>Three missed calls<small>None of them are from the rental car place.</small></p><button class="btn" data-do="next">Call back</button></div>`;
  }
  const b = qs('#ph .btn'); if (b) b.focus({ preventScroll: true });
}
function pickedScreen() {
  const T = TEAMS[G.team], pr = G.fl.proj, k = G.pick, d = k - pr;
  const words = d > 25 ? `The scouts had you going around pick ${pr}. Your dad’s still got the list. He’s folded it very small.` : d < -20 ? 'Nobody thought that you’d go this early, except your dad, who’s telling the row behind.' : 'It’s about where they said. Your mom’s crying into the program.';
  return `<main class="picked"><div class="wrap sh">${me(T, { cap: 1, goalie: 0, bg: '#d7e6ef', w: 190, h: 206, crop: '6 6 188 204' })}<h1 id="top" tabindex="-1">With pick ${k}, the ${full(G.team)} take ${esc(G.p.name)}</h1><p>${conText(G.con)}. ${words}</p></div><div class="wrap"><button class="btn" data-do="next">Go and shake some hands</button></div></main>`;
}

/* ============================================================
   THE END
   ============================================================ */
function verdictTitle() {
  const h = G.hall, gp = careerGP();
  return h.in ? (h.ballot === 1 ? 'The Hall of Fame, first try' : `The Hall of Fame, class of ${h.yr}`) : G.leg >= 62 ? 'They never quite called' : G.leg >= 30 ? 'A very good career' : G.leg >= 14 ? 'A real career' : gp ? 'You played in the big league' : 'You played for a living';
}
const WHY = { chose: 'You’ve hung up your skates', quiet: 'The phone stopped ringing', cut: 'They bought you out, and you took the hint', swiss: 'You’ve gone to Switzerland' };
function phoneScreen() {
  const it = G.fl.why === 'swiss' ? 'You played two more winters by a lake. ' : '';
  return `<main class="picked"><div class="wrap sh">${phoneArt()}<h1 id="top" tabindex="-1">${WHY[G.fl.why] || 'You’ve retired'}</h1><p>${it}${G.leg >= 30 ? 'You have to wait three years. Then, one afternoon in June, the phone rings.' : 'Three years later, one afternoon in June, the phone rings. It might be the Hall of Fame. It might be about duct cleaning.'}</p></div><div class="wrap"><button class="btn" data-do="answer">Pick it up</button></div></main>`;
}
function overScreen() {
  if (!UI.told) return phoneScreen();
  const ps = proSeasons(), big = ps.filter(h => !h.farm).length;
  return `<header class="rep"><div class="wrap verdict"><h1 id="top" tabindex="-1">${verdictTitle()}</h1><p>${hallText()}</p></div></header>${strip()}
  <main class="wrap over"><div class="pic"><canvas id="card" class="cardpic" width="840" height="1200" role="img" aria-label="${esc(cardWords())}"></canvas><p id="hold" hidden>Press and hold the card to save it.</p></div>
  <div class="after"><p class="epi">${esc(epilogue())}</p>
  <div class="acts"><button class="btn" id="savecard" hidden>Save the card</button><button class="btn quiet" data-do="again">Start another career</button><div><button class="link" data-do="copy">Copy it as text</button>${shareTag}</div></div>
  <div class="side">${row('career', 'Career numbers', careerWords(), list([['Seasons', `${ps.length}${ps.length > big ? `, ${ps.length - big} on the farm` : ''}`], ...headline(careerTot()).map(x => [x[1], x[0]]), ['Best rating', Math.round(G.peak)], ['Earned', money(G.earn)], ['Kept', money(G.bank + G.fund)], ['Hall of Fame votes', `${G.hall.vote} of 18, needs 14`]]))}${teethRow()}${trophyRow()}${seasonsRow()}</div></div></main>`;
}
/* careers that never left the farm still get their numbers */
const careerTot = () => careerGP() ? G.tot : G.totF, careerWords = () => careerGP() ? plur(careerGP(), 'game') : `${plur(G.totF.gp || 0, 'game')} on the farm`;
const spanOf = () => { const l = G.hist; return `${l.length ? l[0].yr : G.yr}–${l.length ? l[l.length - 1].yr + 1 : G.yr}`; };
function cardWords() {
  const h = G.hall, a = trophies().slice(0, 4).map(([k, n]) => n > 1 ? `${k} ×${n}` : k);
  return `${G.p.name}, ${P().name.toLowerCase()}, ${spanOf()}. ${careerWords()}. ${headline(careerTot()).map(x => `${x[0]} ${x[1].toLowerCase()}`).join(', ')}.${a.length ? ' ' + a.join(', ') + '.' : ''} ${h.in ? `Hall of Fame, ${h.yr}.` : `Finished ${feet(G.leg)} feet from the net.`} ${plur(teethLeft(), 'tooth').replace('tooths', 'teeth')} left.`;
}
/* the hockey card, drawn so it can be saved as a picture: the first photo, and the last */
async function drawCard() {
  const cv = qs('#card'); if (!cv) return; const x = cv.getContext('2d'), W = 840, H = 1200, ps = proSeasons(), T = ps.length ? TEAMS[mainTeam()] : side(), c2 = second(T.c1, T.c2), o1 = on(T.c1);
  try { await Promise.all([document.fonts.load('90px "Bowlby One"'), document.fonts.load('700 30px "Work Sans"'), document.fonts.load('500 30px "Work Sans"')]); } catch { /* use the fallbacks */ }
  const load = src => new Promise(r => { const i = new Image(); i.onload = () => r(i); i.onerror = () => r(null); i.src = src; }), img = svg => load('data:image/svg+xml;charset=utf-8,' + encodeURIComponent(svg.replace('<svg ', '<svg xmlns="http://www.w3.org/2000/svg" ')));
  const NUM = '"Bowlby One",Impact,sans-serif', TXT = '"Work Sans",Arial,sans-serif', fit = (t, f, max, font) => { do { x.font = font(f); f -= 2; } while (x.measureText(t).width > max && f > 12); };
  x.fillStyle = '#fff'; x.fillRect(0, 0, W, H); x.fillStyle = T.c1; x.fillRect(26, 26, 788, 696);
  x.fillStyle = o1; x.textAlign = 'left'; fit(G.p.name, 62, 600, f => `${f}px ${NUM}`); x.fillText(G.p.name, 56, 116); x.font = `600 26px ${TXT}`; x.fillText(`${P().name}, ${spanOf()}`, 58, 158);
  x.textAlign = 'right'; x.fillStyle = c2; x.font = `78px ${NUM}`; x.fillText(G.p.num, 786, 128);
  // the first photo and the last
  const first = G.hist[0] ? JUNIORS[G.hist[0].t] : side(), last = G.hist.length ? side(lastSeason()) : side(), pic = async (o, px, y, cap) => {
    const im = await img(face({ look: G.p.look, goalie: isG(), bg: '#d7e6ef', crop: isG() ? '8 -6 184 214' : '12 8 176 205', w: 552, h: 642, ...o })); x.save(); x.beginPath(); x.roundRect ? x.roundRect(px, y, 356, 414, 18) : x.rect(px, y, 356, 414); x.clip(); if (im) x.drawImage(im, px, y, 356, 414); x.restore();
    x.fillStyle = o1; x.textAlign = 'left'; x.font = `600 25px ${TXT}`; x.fillText(cap, px + 2, y + 452);
  };
  await pic({ age: 16, gaps: isE() ? [6] : [], c1: first.c1, c2: first.c2 }, 56, 196, `${G.hist[0] ? G.hist[0].yr : G.yr}, ${isE() ? 27 : 28} teeth`);
  await pic({ age: G.p.age, gaps: G.gaps, scars: G.face.scars, nose: G.face.nose, beard: G.p.look % 3 === 0 ? 2 : G.p.age > 33 ? 1 : 0, c1: last.c1, c2: last.c2 }, 428, 196, `${G.hist.length ? lastSeason().yr + 1 : G.yr}, ${teethLeft()} teeth`);
  const teams = [...new Set(ps.map(h => h.t))].slice(0, 9); let hx = 56; for (const t of teams) { const own = teamLogo(slug(full(t))), im = await (own ? load(own) : img(crest(t, 132, 'stick').replace(/class="crest"/, '').replace('<text ', '<text font-weight="900" '))); if (own) { x.fillStyle = '#fff'; x.beginPath(); x.roundRect ? x.roundRect(hx, 664, 46, 46, 10) : x.rect(hx, 664, 46, 46); x.fill(); } if (im) own ? x.drawImage(im, hx + 3, 667, 40, 40) : x.drawImage(im, hx, 664, 46, 46); hx += 56; }
  const st_ = headline(careerTot()); st_.forEach((s, i) => { const cx = 26 + 788 / 4 * (i + .5); x.textAlign = 'center'; x.fillStyle = INK; fit(s[0], 50, 176, f => `700 ${f}px ${TXT}`); x.fillText(s[0], cx, 800); x.font = `500 21px ${TXT}`; x.fillStyle = '#54646f'; x.fillText(s[1], cx, 832); });
  x.fillStyle = '#dfe7eb'; x.fillRect(56, 860, 728, 2);
  x.textAlign = 'left'; x.fillStyle = INK; const tr = trophies().slice(0, 6).map(([a, n]) => (n > 1 ? `${n} × ` : '') + a); if (tr.length < 6) tr.push(careerWords()); if (tr.length < 6) tr.push(`${money(G.earn)} earned`);
  tr.forEach((s, i) => { fit(s, 25, tr.length > 1 ? 350 : 728, f => `650 ${f}px ${TXT}`); x.fillText(s, 56 + (i % 2) * 376, 902 + (i >> 1) * 39); });
  // how far you got
  const ry = 1034, rx0 = 56, rw = 728, lx = l => rx0 + 30 + Math.min(100, l) / 100 * (rw - 60); x.lineWidth = 4; x.strokeStyle = '#9fb4c2'; x.fillStyle = '#f4f9fc'; x.beginPath(); x.roundRect ? x.roundRect(rx0, ry - 26, rw, 52, 26) : x.rect(rx0, ry - 26, rw, 52); x.fill(); x.stroke();
  [[36, BLUE], [64, BLUE], [50, RED]].forEach(([l, c]) => { x.fillStyle = c; x.fillRect(lx(l) - 3, ry - 24, 6, 48); }); x.fillStyle = RED; x.fillRect(lx(100), ry - 24, 2, 48); x.lineWidth = 8; x.lineCap = 'round'; x.strokeStyle = T.c1; x.beginPath(); const end = G.hall.in ? 100 : G.leg; x.moveTo(lx(0), ry); x.lineTo(lx(end), ry); x.stroke(); x.fillStyle = '#0d1318'; x.beginPath(); x.arc(lx(end), ry, 11, 0, 7); x.fill();
  x.fillStyle = '#13202b'; x.fillRect(26, 1086, 788, 88); x.fillStyle = '#fff'; const vt = G.hall.in ? `Hall of Fame, ${G.hall.yr}` : `${feet(G.leg)} feet from the net`; fit(vt, 32, 460, f => `${f}px ${NUM}`); x.fillText(vt, 56, 1142);
  x.textAlign = 'right'; x.font = `600 24px ${TXT}`; x.fillText('Shift Work', 784, 1139);
  // swap in a real picture, so a phone can save it with a long press
  UI.card = cv; try { const im = new Image(); im.className = 'cardpic'; im.alt = cardWords(); im.src = cv.toDataURL('image/png'); await im.decode(); cv.replaceWith(im); } catch { /* the drawing stays */ }
}
async function cardSaver() {
  const btn = qs('#savecard'); if (!btn) return; let dl = null;
  if (window.claude && window.claude.use) { try { dl = await window.claude.use('downloads'); } catch { dl = null; } if (!dl) { const h = qs('#hold'); if (h && matchMedia('(pointer:coarse)').matches) h.hidden = false; return; } }
  btn.hidden = false;
  btn.onclick = () => (UI.card || qs('#card')).toBlob(async b => {
    const filename = `${G.p.name.replace(/[^\w ]/g, '').replace(/\s+/g, '-').toLowerCase() || 'career'}.png`;
    try {
      if (dl) return void await dl.save({ filename, data: b });
      const file = new File([b], filename, { type: 'image/png' });
      if (navigator.canShare && navigator.canShare({ files: [file] }) && matchMedia('(pointer:coarse)').matches) return void await navigator.share({ files: [file] });
      const a = document.createElement('a'); a.href = URL.createObjectURL(b); a.download = filename; a.click(); setTimeout(() => URL.revokeObjectURL(a.href), 4000);
    } catch { /* they changed their mind */ }
  }, 'image/png');
}
function toast(t) { clearTimeout(UI.toast); const o = qs('.toast'); if (o) o.remove(); const d = document.createElement('div'); d.className = 'toast'; d.setAttribute('role', 'status'); d.textContent = t; document.body.append(d); UI.toast = setTimeout(() => d.remove(), 2600); }

/* ============================================================
   RENDER AND EVENTS
   ============================================================ */
function render(move) {
  clearInterval(clock); clearTimeout(UI.wait);
  if (UI.screen === 'start' || !G) { paint(NEUTRAL); app.innerHTML = startScreen(); }
  else {
    const s = G.step, h = lastSeason(), rep = s === 'report' || s === 'jreport';
    openCard();
    paint(rep ? side(h) : s === 'hall' ? (proSeasons().length ? TEAMS[mainTeam()] : side()) : side());
    app.innerHTML = s === 'draft' ? draftScreen() : s === 'final' ? finalScreen() : rep ? reportScreen() : s === 'hall' ? overScreen() : decideScreen();
    if (s === 'draft') runClock();
    if (s === 'hall' && UI.told) { drawCard(); cardSaver(); }
  }
  app.className = move ? 'fresh' : '';
  if (move) { scrollTo(0, 0); requestAnimationFrame(() => scrollTo(0, 0)); const f = qs('.form'); if (f) f.scrollTop = 0; const t = qs('#top'); if (t) t.focus({ preventScroll: true }); }
}
/* after a choice, put what happened (and what's next) where the eye already is */
function look(i) {
  const el = qs(`[data-card="${i}"]`); if (!el) return;
  el.focus({ preventScroll: true }); const y = el.getBoundingClientRect().top;
  if (y < 0 || y > innerHeight * .4) scrollTo({ top: Math.max(0, scrollY + y - 16), behavior: calm() ? 'auto' : 'smooth' });
}
/* and don't let the button sit on top of the choice */
function clear() { const o = qs('.opt[aria-pressed=true]'), g = qs('.go'); if (!o || !g) return; const d = o.getBoundingClientRect().bottom + 12 - g.getBoundingClientRect().top; if (d > 0) scrollBy({ top: d, behavior: calm() ? 'auto' : 'smooth' }); }
function keep() { if (G) store.set(SAVE, G); }
/* careers saved before the teams were real, or before a story was taken out of the game, should still open. The first kind get a copy kept, just in case */
function mend(s) { if (!(s.v > 1)) { store.set(SAVE + '-before', s); renamed(s); } s.cards = (s.cards || []).filter(c => c.k !== 'ev' || CARD[c.id]); s.due = (s.due || []).filter(d => CARD[d[0]]); return s; }
function remember() {
  if (G.fl.kept) return; G.fl.kept = 1;
  const l = store.get(PAST) || []; l.unshift({ name: G.p.name, pos: G.p.pos, yrs: proSeasons().length, leg: Math.round(G.leg * 10) / 10, in: G.hall.in, rings: G.rings, teeth: teethLeft() }); store.set(PAST, l.slice(0, 20));
}
function go(step) { UI.told = false; UI.ask = null; UI.at = null; if (step) step(); if (G.step === 'hall') remember(); keep(); render(true); }
const DO = {
  resume() { const s = store.get(SAVE); if (!s) return; G = mend(s); UI.screen = 'game'; UI.told = false; UI.at = null; render(true); },
  home() { UI.screen = 'start'; UI.f = null; UI.sure = false; render(true); },
  again() { store.del(SAVE); G = null; DO.home(); },
  face() { const o = UI.f.look; do UI.f.look = newFace(); while (UI.f.look % 30 === o % 30); qs('#hero').innerHTML = heroArt(); },
  next() {
    if (G.step !== 'draft' && !/report/.test(G.step)) { if (left()) return; G.cards = G.cards.filter(c => c.pick != null); }
    go(advance);
  },
  pick(b) {
    const i = +b.dataset.c, c = G.cards[i]; if (!c || c.done) return;
    c.pick = +b.dataset.o; if (!waits(c)) playOut(i); keep();
    b.parentNode.querySelectorAll('.opt').forEach(o => o.setAttribute('aria-pressed', o === b));
    if (c.k === 'final') { render(); return clear(); }
    clearTimeout(UI.wait); UI.wait = setTimeout(() => { UI.at = null; render(); if (UI.at !== i) look(i); else clear(); }, calm() ? 0 : 220);
  },
  reopen(b) { UI.at = +b.dataset.c; render(); look(UI.at); },
  answer() { UI.told = true; render(true); },
  skip() { called(); },
  async nologos() { for (const k in LOGO) delete LOGO[k]; UI.lost = []; UI.added = ''; try { await shelf('readwrite', s => s.clear()); } catch { /* nothing kept */ } showLogos(); },
  ask(b) { UI.ask = b.dataset.v || null; qs('.agent').outerHTML = agentHTML(); const f = qs('.agent button'); if (f) f.focus(); },
  quit() { go(() => { G.fl.quit = 'chose'; retire('chose'); }); },
  trade() { go(() => { const r = askTrade(); if (r) G.news.push({ t: 'You asked for a trade', c: '', r }); }); },
  async share() {
    const d = { title: 'Shift Work', text: 'One hockey career, from the junior bus to the Hall of Fame call.', url: location.href.split(/[?#]/)[0] };
    try { if (navigator.share) await navigator.share(d); else { await navigator.clipboard.writeText(d.url); toast('Link copied'); } } catch (e) { if (e.name !== 'AbortError') toast('Your browser wouldn’t let us share that'); }
  },
  async copy() { const t = `Shift Work: ${cardWords()}`; try { await navigator.clipboard.writeText(t); toast('Copied'); } catch { toast('Your browser wouldn’t let us copy that'); } },
};
app.addEventListener('click', e => { const b = e.target.closest('[data-do]'); if (b && DO[b.dataset.do]) DO[b.dataset.do](b); });
app.addEventListener('toggle', e => { const id = e.target.dataset && e.target.dataset.row; if (id) UI.open[id] = e.target.open; }, true);
app.addEventListener('submit', e => {
  e.preventDefault(); const old = store.get(SAVE);
  if (old && old.p && old.step !== 'hall' && !UI.sure) { UI.sure = true; const b = qs('#begin'); b.textContent = `Give up on ${old.p.name.split(' ')[0]}’s career?`; b.className = 'btn sure'; return; }
  UI.sure = false; const f = UI.f;
  newGame({ name: f.name.trim() || 'Danny Marsh', num: clamp(Math.round(+f.num) || 1, 1, 98), pos: f.pos, look: f.look });
  UI.screen = 'game'; go();
});
app.addEventListener('input', e => {
  const t = e.target, f = UI.f; if (UI.screen !== 'start' || !f) return;
  if (t.name === 'name') f.name = t.value;
  if (t.name === 'num') f.num = t.value.replace(/\D/g, '').slice(0, 2);
  if (t.name === 'name' || t.name === 'num') qs('#hero').innerHTML = heroArt();
});
app.addEventListener('change', e => {
  const t = e.target;
  if (t.id === 'logos' && t.files.length) { UI.added = 'Having a look…'; addLogos([...t.files]); showLogos(); return; }
  if (t.dataset.lost != null && t.value) { const [x] = UI.lost.splice(+t.dataset.lost, 1); giveLogo(t.value, x.pic); UI.added = UI.lost.length ? 'Got it. Who are these?' : 'Got it.'; showLogos(); return; }
  if (t.name === 'pos') { UI.f.pos = t.value; qs('#blurb').textContent = POS[t.value].blurb; qs('#hero').innerHTML = heroArt(); qs('.lead').textContent = `One hockey career, from the junior bus to the Hall of Fame call. You start with ${t.value === 'E' ? 27 : 28} teeth.`; }
  if (t.name === 'plan') { G.plan = +t.value; keep(); qs('#planwords').textContent = PLAN.find(p => p[0] === G.plan)[2]; }
});
let rw = document.documentElement.clientWidth;
addEventListener('resize', () => { const w = document.documentElement.clientWidth; if (w === rw) return; rw = w; const s = qs('.strip'); if (s && G) { const d = document.createElement('div'); d.innerHTML = strip(); s.innerHTML = d.firstElementChild.innerHTML; } });

/* on the web, keep a copy on the device so that the game opens without a connection (sw.js). Pages on claude.ai can't */
let offline = false;
if (!window.claude && 'serviceWorker' in navigator && location.protocol !== 'file:') navigator.serviceWorker.register('sw.js').then(() => navigator.serviceWorker.ready).then(() => { offline = true; const l = qs('#offline'); if (l) l.hidden = false; }).catch(() => { /* it still plays online */ });

/* a new version of the page can arrive mid-career: hand the save across */
const hot = window.claude && window.claude.hot;
if (hot && hot.snapshot) hot.snapshot(() => ({ G, UI: { screen: UI.screen, f: UI.f, told: UI.told } }));
const boot = d => { if (d && d.G && d.G.p) { G = mend(d.G); Object.assign(UI, d.UI || {}); } render(); };
if (hot && hot.ready) hot.ready(boot); else boot(hot && hot.data);
fetchLogos();
