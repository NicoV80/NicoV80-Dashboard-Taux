#!/usr/bin/env node
// Contrôle de public/data.js avant publication, puis rendu à blanc de public/index.html avec ces données.
// Usage : node tools/check.mjs [chemin/vers/data.js] [--diff]
// Code de sortie 1 si au moins une ERREUR (à corriger avant tout commit). Les AVERTISSEMENTS sont à examiner.
import fs from 'node:fs';
import { execSync } from 'node:child_process';
import { loadData, loadApp, DATA, ROOT } from './lib.mjs';

const errors = [], warns = [], notes = [];
const E = m => errors.push(m), W = m => warns.push(m);
const ISO = /^\d{4}-\d{2}-\d{2}$/;
const isIso = s => typeof s === 'string' && ISO.test(s) && !isNaN(Date.parse(s + 'T00:00:00Z')) && new Date(s + 'T00:00:00Z').toISOString().slice(0, 10) === s;
const num = v => typeof v === 'number' && isFinite(v);
const dayN = s => Date.parse(s + 'T00:00:00Z') / 86400000;
const isMonthEnd = s => {
  const t = new Date(s + 'T00:00:00Z');
  for (let k = 1; k <= 4; k++) {
    const x = new Date(t.getTime() + k * 86400000);
    if (x.getUTCMonth() !== t.getUTCMonth()) return true;
    if (x.getUTCDay() !== 0 && x.getUTCDay() !== 6) return false;
  }
  return true;
};
const finish = () => {
  for (const n of notes) console.log('NOTE           ' + n);
  for (const w of warns) console.log('AVERTISSEMENT  ' + w);
  for (const e of errors) console.log('ERREUR         ' + e);
  console.log(errors.length ? '\nÉCHEC : ' + errors.length + ' erreur(s), ' + warns.length + ' avertissement(s). Ne pas publier.' : '\nOK : aucune erreur, ' + warns.length + ' avertissement(s).');
  process.exit(errors.length ? 1 : 0);
};

// ---------- 1. Lecture ----------
const args = process.argv.slice(2);
const file = args.find(a => !a.startsWith('--')) || DATA;
let D;
try { D = loadData(file); } catch (e) { E('data.js : ' + e.message); }
// Option --diff : seuls public/data.js et JOURNAL.md peuvent avoir changé par rapport au dernier commit.
if (args.includes('--diff')) {
  try {
    const run = c => execSync(c, { cwd: ROOT, encoding: 'utf8' }).split('\n').filter(Boolean);
    const changed = [...new Set(run('git diff --name-only HEAD').concat(run('git ls-files --others --exclude-standard')))];
    const extra = changed.filter(f => f !== 'public/data.js' && f !== 'JOURNAL.md');
    if (extra.length) E('fichiers modifiés hors périmètre (seuls public/data.js et JOURNAL.md sont autorisés) : ' + extra.join(', '));
  } catch (e) { E('contrôle git impossible : ' + e.message); }
}
if (!D || errors.length) finish();
if (D.version !== 2) E('version attendue : 2');

// ---------- 2. Dates ----------
const dates = D.dates;
if (!Array.isArray(dates) || dates.length < 2) { E('dates : au moins 2 dates requises'); finish(); }
const N = dates.length, L = N - 1;
dates.forEach((s, k) => { if (!isIso(s)) E('dates[' + k + '] invalide : ' + s); });
for (let k = 1; k < N; k++) if (!(dates[k] > dates[k - 1])) E('dates non strictement croissantes à l\'indice ' + k);
for (let k = 0; k < L; k++) if (!isMonthEnd(dates[k])) W('dates[' + k + '] = ' + dates[k] + ' n\'est pas le dernier jour ouvré du mois (attendu sauf jour férié)');
for (let k = 1; k < L; k++) {
  const a = new Date(dates[k - 1] + 'T00:00:00Z'), b = new Date(dates[k] + 'T00:00:00Z');
  const gap = (b.getUTCFullYear() - a.getUTCFullYear()) * 12 + b.getUTCMonth() - a.getUTCMonth();
  if (gap !== 1) W('fins de mois non consécutives entre ' + dates[k - 1] + ' et ' + dates[k]);
}
const span = dayN(dates[L]) - dayN(dates[0]);
if (span < 330 || span > 420) W('la fenêtre couvre ' + span + ' jours (attendu : environ 12 mois, 330 à 420 jours)');
if (L >= 1 && !isMonthEnd(dates[L]) && !isMonthEnd(dates[L - 1])) W('l\'avant-dernière date devrait être une fin de mois');

// ---------- 3. Méta ----------
const meta = D.meta || {};
if (!isIso(meta.collected)) E('meta.collected doit être une date ISO');
else if (meta.collected < dates[L]) E('meta.collected antérieure à la dernière date');
if (meta.ustLastDate != null) {
  if (!isIso(meta.ustLastDate)) E('meta.ustLastDate invalide');
  else if (meta.ustLastDate < dates[L]) E('meta.ustLastDate antérieure à la dernière date (mettre la dernière date ou supprimer)');
  else if (meta.ustLastDate > dates[L] && !num(D.ust10Same)) E('ust10Same requis (UST 10 ans au ' + dates[L] + ') car meta.ustLastDate est postérieure');
  else if (meta.ustLastDate > dates[L] && dayN(meta.ustLastDate) - dayN(dates[L]) > 7) W('Treasuries plus de 7 jours après les autres séries');
}

// ---------- 4. Séries de marché ----------
const expectT = { ustT: [0.25, 0.5, 1, 2, 3, 5, 7, 10, 20, 30], deT: [2, 5, 10, 30], frT: [1, 2, 5, 10, 30], swT: [2, 5, 10, 30] };
for (const k in expectT) if (JSON.stringify(D[k]) !== JSON.stringify(expectT[k])) E(k + ' doit valoir ' + JSON.stringify(expectT[k]) + ' (le code lit les maturités par position)');
const rate = (v, where, nullable) => {
  if (v == null) { if (!nullable) E(where + ' manquant'); return; }
  if (!num(v)) { E(where + ' non numérique : ' + v); return; }
  if (v < -1 || v > 12) E(where + ' hors plage plausible (−1 % à 12 %) : ' + v);
};
const matrix = (k, T) => {
  if (!Array.isArray(D[k]) || D[k].length !== N) { E(k + ' : ' + N + ' lignes attendues (une par date), ' + (D[k] || []).length + ' trouvées'); return false; }
  D[k].forEach((r, i) => {
    if (!Array.isArray(r) || r.length !== D[T].length) { E(k + '[' + i + '] : ' + D[T].length + ' valeurs attendues'); return; }
    r.forEach((v, j) => rate(v, k + '[' + i + '][' + j + '] (' + dates[i] + ', ' + D[T][j] + ' ans)', false));
  });
  return true;
};
const okM = ['ust', 'de', 'fr', 'swe', 'swu'].map(k => matrix(k, { ust: 'ustT', de: 'deT', fr: 'frT', swe: 'swT', swu: 'swT' }[k])).every(Boolean);
const vector = (k, nullable) => {
  if (!Array.isArray(D[k]) || D[k].length !== N) { E(k + ' : ' + N + ' valeurs attendues, ' + (D[k] || []).length + ' trouvées'); return; }
  D[k].forEach((v, i) => rate(v, k + '[' + i + '] (' + dates[i] + ')', nullable));
};
['de10b', 'estr', 'e3m', 'e6m', 'e12m', 'effr', 'sofr'].forEach(k => vector(k, false));
['bdf', 'cl', 'nc'].forEach(k => vector(k, true));
['bdf', 'cl'].forEach(k => { if (Array.isArray(D[k]) && D[k][0] == null) W(k + ' : pas de valeur à la première date, la chaîne de transmission partira du premier point disponible'); });
for (const k of ['swef', 'swuf']) {
  if (!Array.isArray(D[k]) || D[k].length !== N) E(k + ' : ' + N + ' drapeaux attendus');
  else D[k].forEach((s, i) => { if (!/^[oe]{4}$/.test(s)) E(k + '[' + i + '] doit faire 4 lettres o/e : ' + s); });
}
if (Array.isArray(D.swef) && D.swef[L] && D.swef[L].includes('e')) W('swaps EUR estimés au dernier point (' + D.swef[L] + ') : chercher une valeur observée');
if (Array.isArray(D.swuf) && D.swuf[L] && D.swuf[L].includes('e')) W('swaps USD estimés au dernier point (' + D.swuf[L] + ')');
if (D.ust10Same != null) rate(D.ust10Same, 'ust10Same', false);

if (okM) {
  // Variations mensuelles inhabituelles (à vérifier, pas forcément fausses)
  const jumps = [['ust', 'UST', D.ustT], ['de', 'Bund', D.deT], ['fr', 'OAT', D.frT], ['swe', 'Swap EUR', D.swT], ['swu', 'Swap USD', D.swT]];
  for (const [k, name, T] of jumps) for (let i = 1; i < N; i++) T.forEach((t, j) => {
    const dv = (D[k][i][j] - D[k][i - 1][j]) * 100;
    if (Math.abs(dv) > 75) W(name + ' ' + t + ' ans : ' + Math.round(dv) + ' pb entre ' + dates[i - 1] + ' et ' + dates[i] + ' (vérifier)');
  });
  for (const [k, name] of [['de10b', 'Bund 10A benchmark'], ['estr', '€STR'], ['e3m', 'Euribor 3M'], ['e12m', 'Euribor 12M'], ['effr', 'EFFR'], ['sofr', 'SOFR']])
    for (let i = 1; i < N; i++) if (num(D[k][i]) && num(D[k][i - 1]) && Math.abs(D[k][i] - D[k][i - 1]) > 0.75) W(name + ' : saut de ' + Math.round((D[k][i] - D[k][i - 1]) * 100) + ' pb au ' + dates[i]);
  // Cohérences entre séries
  for (let i = 0; i < N; i++) {
    const s1 = (D.swe[i][2] - D.de[i][2]) * 100; if (s1 < -40 || s1 > 80) W('swap EUR 10A − Bund 10A = ' + Math.round(s1) + ' pb au ' + dates[i] + ' (habituellement 0 à 60 pb)');
    const s2 = (D.swu[i][2] - (i === L && num(D.ust10Same) && meta.ustLastDate > dates[L] ? D.ust10Same : D.ust[i][7])) * 100; if (s2 < -120 || s2 > 30) W('swap USD 10A − UST 10A = ' + Math.round(s2) + ' pb au ' + dates[i] + ' (habituellement −80 à 0 pb)');
    const s3 = (D.fr[i][3] - D.de10b[i]) * 100; if (s3 < 0 || s3 > 300) W('OAT 10A − Bund 10A = ' + Math.round(s3) + ' pb au ' + dates[i]);
    const s4 = (D.de[i][2] - D.de10b[i]) * 100; if (Math.abs(s4) > 25) W('Bund 10A zéro-coupon − benchmark = ' + Math.round(s4) + ' pb au ' + dates[i] + ' (habituellement 0 à 10 pb)');
    if (num(D.e3m[i]) && num(D.estr[i]) && (D.e3m[i] - D.estr[i] < -0.3 || D.e3m[i] - D.estr[i] > 0.9)) W('Euribor 3M − €STR atypique au ' + dates[i]);
  }
}

// ---------- 5. Taux directeurs, OIS ----------
const pol = D.policy || {};
for (const k of ['ecb', 'fedUpper']) {
  const st = pol[k];
  if (!Array.isArray(st) || !st.length) { E('policy.' + k + ' manquant'); continue; }
  st.forEach((q, i) => { if (!Array.isArray(q) || !isIso(q[0]) || !num(q[1])) E('policy.' + k + '[' + i + '] doit être ["AAAA-MM-JJ", taux]'); });
  for (let i = 1; i < st.length; i++) if (!(st[i][0] > st[i - 1][0])) E('policy.' + k + ' : dates non croissantes');
  if (st[0][0] > dates[0]) E('policy.' + k + ' : le premier palier (' + st[0][0] + ') doit être antérieur ou égal à ' + dates[0] + ' (taux en vigueur au début de la fenêtre)');
  if (st[st.length - 1][0] > meta.collected) E('policy.' + k + ' : palier postérieur à la collecte');
}
const ois = D.ois;
if (!ois || !isIso(ois.date) || !Array.isArray(ois.T) || !Array.isArray(ois.v) || ois.T.length !== ois.v.length || ois.T.indexOf(10) < 0) E('ois : {date, T (avec 10), v} requis');
else {
  ois.v.forEach((v, j) => rate(v, 'ois.v[' + j + ']', false));
  if (!dates.includes(ois.date)) E('ois.date (' + ois.date + ') doit figurer dans dates');
  else if (ois.date !== dates[L]) W('ois.date (' + ois.date + ') différente de la dernière date : la décomposition ne porte pas sur le dernier point');
}

// ---------- 6. Textes ----------
const tx = D.texts || {};
const TAGS = ['Fait', 'Rapporté', 'Estimation', 'Inférence', 'Lecture', 'Hypothèse'];
const str = (v, where, empty) => { if (typeof v !== 'string') E(where + ' : texte requis'); else if (!empty && !v.trim()) E(where + ' vide'); };
const noteList = (v, where) => {
  if (!Array.isArray(v) || !v.length) { E(where + ' : liste de {tag, txt} requise'); return; }
  v.forEach((q, i) => { if (!TAGS.includes(q && q.tag)) E(where + '[' + i + '].tag doit être : ' + TAGS.join(', ')); str(q && q.txt, where + '[' + i + '].txt'); });
};
str(tx.lastNote, 'texts.lastNote', true);
str(tx.simRepere, 'texts.simRepere', true);
str(tx.margeRepere, 'texts.margeRepere', true);
if (!Array.isArray(tx.histTitle) || tx.histTitle.length !== 2) E('texts.histTitle : [début, fin en couleur]');
for (const k of ['t10', 't2', 'eur', 'usd', 'spreads', 'slopes', 'bank']) str((tx.histNotes || {})[k], 'texts.histNotes.' + k, true);
noteList(tx.histLecture, 'texts.histLecture');
if (!Array.isArray(tx.timeline) || !tx.timeline.length) E('texts.timeline requise');
else tx.timeline.forEach((e, i) => {
  str(e.date, 'texts.timeline[' + i + '].date'); str(e.txt, 'texts.timeline[' + i + '].txt');
  if (e.at != null) {
    if (!isIso(e.at)) E('texts.timeline[' + i + '].at invalide');
    else if (e.at < dates[0]) W('chronologie : « ' + e.date + ' » est antérieur à la fenêtre (repère non affiché) ; à retirer ou à garder sans « at »');
  }
});
if (Array.isArray(tx.timeline)) { const ats = tx.timeline.filter(e => e.at).map(e => e.at); for (let i = 1; i < ats.length; i++) if (ats[i] < ats[i - 1]) W('chronologie : repères « at » non chronologiques'); }
str(tx.chainLead, 'texts.chainLead', true);
if (!Array.isArray(tx.chainIeom)) E('texts.chainIeom : liste de lignes');
str(tx.chainNcMetro, 'texts.chainNcMetro', true);
noteList(tx.chainNotes, 'texts.chainNotes');
for (const k of ['ois', 'bundOis', 'oatBund', 'base', 'src']) str((tx.decomp || {})[k], 'texts.decomp.' + k, true);
str(tx.spreadComment, 'texts.spreadComment', true);
noteList(tx.reperes, 'texts.reperes');
for (const k of ['sources', 'method']) {
  if (!Array.isArray(tx[k]) || !tx[k].length) E('texts.' + k + ' : liste de {k, txt}');
  else tx[k].forEach((q, i) => { str(q.k, 'texts.' + k + '[' + i + '].k'); str(q.txt, 'texts.' + k + '[' + i + '].txt'); });
}
str(tx.toConfirm, 'texts.toConfirm', true);
const allText = JSON.stringify({ texts: tx, dyn: D.dyn });
if (allText.includes('—')) E('tiret cadratin (—) interdit dans les textes : reformuler');
if (/undefined|NaN/.test(allText)) E('« undefined » ou « NaN » dans les textes');

// ---------- 7. Exemples de déformation (onglet Dynamiques) ----------
const SER = ['ust', 'bund', 'oat', 'sweur', 'swusd', 'spread'];
let app;
try { app = loadApp(D); } catch (e) { E('index.html : ' + e.message); finish(); }
const probe = app.make();
if (!Array.isArray(D.dyn) || !D.dyn.length) E('dyn : au moins un exemple requis');
else D.dyn.forEach((c, i) => {
  const w = 'dyn[' + i + '] (' + c.title + ')';
  ['title', 'fr', 'mech', 'period'].forEach(k => str(c[k], w + '.' + k));
  if (!SER.includes(c.ser)) { E(w + '.ser doit être : ' + SER.join(', ')); return; }
  const a = dates.indexOf(c.from), b = dates.indexOf(c.to);
  if (a < 0 || b < 0) { E(w + ' : from/to doivent figurer dans dates (sinon l\'exemple disparaît). Remplacer l\'exemple.'); return; }
  if (a >= b) E(w + ' : from doit précéder to');
  if (c.ser !== 'spread' && okM) {
    const k = { ust: 'ust', bund: 'de', oat: 'fr', sweur: 'swe', swusd: 'swu' }[c.ser];
    const T = { ust: D.ustT, bund: D.deT, oat: D.frT, sweur: D.swT, swusd: D.swT }[c.ser];
    const d2 = (D[k][b][T.indexOf(2)] - D[k][a][T.indexOf(2)]) * 100, d10 = (D[k][b][T.indexOf(10)] - D[k][a][T.indexOf(10)]) * 100;
    // Définition usuelle : bull = baisse moyenne, bear = hausse ; steepening = pente 2-10 ans en hausse.
    const sl = d10 - d2, av = (d2 + d10) / 2;
    const twist = d2 * d10 < 0 && Math.abs(d2) >= 5 && Math.abs(d10) >= 5;
    const txt = twist ? 'Twist' : (av < 0 ? 'Bull ' : 'Bear ') + (sl > 0 ? 'steepening' : 'flattening');
    const tag = ' (2A ' + Math.round(d2) + ' pb, 10A ' + Math.round(d10) + ' pb, pente ' + Math.round(sl) + ' pb)';
    if (Math.abs(sl) < 3 || txt !== c.title) W(w + ' : le mouvement observé ne correspond pas au titre' + tag + ' ; choisir d\'autres dates (voir node tools/stats.mjs)');
    else if (probe.regime(d2, d10).l !== c.title) notes.push(w + ' : exemple conforme mais de faible ampleur' + tag + ' ; le signaler dans « period »');
  }
});

// ---------- 8. Rendu à blanc ----------
const bad = [];
const scan = (v, p, depth) => {
  if (depth > 9 || bad.length > 20) return;
  if (typeof v === 'number' && !isFinite(v)) bad.push(p + ' = ' + v);
  else if (typeof v === 'string' && /NaN|undefined|Infinity/.test(v)) bad.push(p + ' = « ' + v.slice(0, 90) + ' »');
  else if (Array.isArray(v)) v.forEach((x, i) => scan(x, p + '[' + i + ']', depth + 1));
  else if (v && typeof v === 'object') for (const k in v) scan(v[k], p + '.' + k, depth + 1);
};
const render = (st, label) => {
  const c = app.make();
  Object.assign(c.state, st);
  try { const v = c.renderVals(); scan(v, label, 0); return v; } catch (e) { E('rendu impossible (' + label + ') : ' + e.message); return null; }
};
let base = null;
for (let i = 0; i < N; i++) for (const cmp of ['none', 'y', 'm']) {
  const v = render({ di: i, cmp: cmp }, 'date ' + dates[i] + ', comparaison ' + cmp);
  if (i === L && cmp === 'y') base = v;
}
render({ di: L, P: 50, L: 20, S: -20, C: 10, X: 15, zone: 'both', hover: 8 }, 'choc + survol');
for (let hv = 0; hv < 11; hv++) render({ di: L, hover: hv }, 'survol ' + hv);
for (let h = 0; h < N; h++) render({ h: h }, 'historique survol ' + h);
for (const lProf of ['lin', 'ann', 'inf']) for (const lView of ['fix', 'var']) for (const lProj of ['fwd', 'flat'])
  render({ lProf, lView, lProj, lYears: lProf === 'inf' ? 5 : 15, lGrace: 1, lShock: true, P: 25, lCur: 'XPF' }, 'emprunt ' + [lProf, lView, lProj].join('/'));
render({ di: 0, lYears: 30, lFreq: 12 }, 'emprunt 30 ans mensuel');
if (bad.length) E('valeurs invalides à l\'affichage :\n    ' + bad.slice(0, 12).join('\n    '));

// ---------- 9. Gabarit : chaque {{...}} doit se résoudre ----------
if (base) {
  const get = (scopes, p) => {
    const parts = p.trim().split('.');
    if (/^(true|false|-?\d+(\.\d+)?)$/.test(p.trim())) return true;
    for (let s = scopes.length - 1; s >= 0; s--) if (Object.prototype.hasOwnProperty.call(scopes[s], parts[0])) {
      let v = scopes[s][parts[0]];
      for (let k = 1; k < parts.length && v != null; k++) v = v[parts[k]];
      return v;
    }
    return undefined;
  };
  const scopes = [base], stack = [];
  const re = /<sc-for\b[^>]*?list="\{\{\s*([^{}]+?)\s*\}\}"[^>]*?as="([^"]+)"[^>]*>|<\/sc-for>|\{\{\s*([^{}]+?)\s*\}\}/g;
  const miss = new Set();
  let m, skip = 0;
  while ((m = re.exec(app.tpl))) {
    if (m[1]) {
      const list = skip ? null : get(scopes, m[1]);
      if (!skip && list === undefined) miss.add(m[1]);
      const ok = !skip && Array.isArray(list) && list.length;
      stack.push(ok ? 'scope' : 'skip');
      if (ok) { const o = {}; o[m[2]] = list[0]; o.$index = 0; scopes.push(o); } else skip++;
    } else if (m[0] === '</sc-for>') {
      const t = stack.pop();
      if (t === 'scope') scopes.pop(); else skip--;
    } else if (!skip && get(scopes, m[3]) === undefined) miss.add(m[3]);
  }
  if (miss.size) E('gabarit : champs non résolus : ' + [...miss].join(', '));
}

console.log('Données : ' + N + ' dates, du ' + dates[0] + ' au ' + dates[L] + (meta.ustLastDate && meta.ustLastDate > dates[L] ? ' (Treasuries ' + meta.ustLastDate + ')' : '') + ', collecte du ' + meta.collected + '.');
finish();
