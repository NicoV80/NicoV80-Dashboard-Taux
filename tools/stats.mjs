#!/usr/bin/env node
// Chiffres de référence pour rédiger les commentaires : niveaux, variations, pentes, écarts, régimes, exemples.
// Usage : node tools/stats.mjs [chemin/vers/data.js]
// Tous les chiffres cités dans les textes de data.js doivent venir d'ici ou d'une source citée.
import { loadData, loadApp, DATA } from './lib.mjs';

const D = loadData(process.argv[2] || DATA);
const app = loadApp(D).make();
const d = app.D();
const L = d.last, P = Math.max(0, L - 1);
const rnd = (v, k) => { const m = Math.pow(10, k || 0); return Math.sign(v) * Math.round(Math.abs(v) * m + 1e-7) / m; }; // demi à l'opposé de zéro
const fr = v => (v == null ? 'n.d.' : rnd(v, 2).toFixed(2).replace('.', ','));
const bp = v => { if (v == null || isNaN(v)) return 'n.d.'; const r = rnd(v, 0); return (r > 0 ? '+' : r < 0 ? '−' : '±') + Math.abs(r); };
const pad = (s, n) => String(s).padEnd(n);
const row = (name, a, b, c, unit) => console.log('  ' + pad(name, 26) + pad(fr(a), 8) + pad(fr(b), 8) + pad(fr(c), 8) + pad(bp((c - b) * 100), 7) + pad(bp((c - a) * 100), 7) + (unit || ''));
const head = t => console.log('\n' + t + '\n  ' + pad('', 26) + pad(d.longS[0], 8).slice(0, 8) + pad(d.longS[P], 8).slice(0, 8) + pad(d.longS[L], 8).slice(0, 8) + pad('Δ1m', 7) + pad('Δtot', 7));

console.log('Fenêtre : ' + d.long[0] + ' → ' + d.long[L] + ' (' + (L + 1) + ' dates). Avant-dernière date : ' + d.long[P] + '. Treasuries au ' + d.longOf(d.ustLastDate) + '.');
console.log('Colonnes : premier point, avant-dernier, dernier, variation sur le dernier intervalle et sur la fenêtre (pb).');

head('TAUX DIRECTEURS ET MONÉTAIRE (%)');
row('BCE, taux de dépôt', d.dfr[0], d.dfr[P], d.dfr[L]);
row('Fed funds, borne basse', d.fed[0], d.fed[P], d.fed[L]);
for (const [k, n] of [['estr', '€STR'], ['e3m', 'Euribor 3M'], ['e6m', 'Euribor 6M'], ['e12m', 'Euribor 12M'], ['effr', 'EFFR'], ['sofr', 'SOFR']]) row(n, d[k][0], d[k][P], d[k][L]);
const mv = s => d.moves(s).map(q => q[0] + ' → ' + fr(q[1]) + ' %').join(' ; ') || 'aucun';
console.log('  Paliers BCE dans la fenêtre : ' + mv(d.policy.ecb));
console.log('  Paliers Fed (borne haute) dans la fenêtre : ' + mv(d.policy.fedUpper));

const curves = [['ust', 'UST', d.ustT, [0.25, 2, 5, 10, 30]], ['de', 'Bund zc', d.deT, [2, 5, 10, 30]], ['fr', 'OAT TEC', d.frT, [1, 2, 5, 10, 30]], ['swe', 'Swap EUR', d.swT, [2, 5, 10, 30]], ['swu', 'Swap USD', d.swT, [2, 5, 10, 30]]];
head('COURBES (%)');
for (const [k, n, T, show] of curves) for (const t of show) {
  const j = T.indexOf(t);
  const fl = k === 'swe' ? d.swef : k === 'swu' ? d.swuf : null;
  const e = fl ? ' [' + fl[0][T.indexOf(t)] + fl[P][T.indexOf(t)] + fl[L][T.indexOf(t)] + ']' : '';
  row(n + ' ' + app.tenorName(t), d[k][0][j], d[k][P][j], d[k][L][j], e);
}
row('Bund 10A benchmark', d.de10b[0], d.de10b[P], d.de10b[L]);
if (d.ust10same != null) console.log('  UST 10A au ' + d.longOf(d.dates[L]) + ' (même date que les autres séries) : ' + fr(d.ust10same) + ' %');
console.log('  [ooo] = drapeaux swaps observé/estimé aux trois dates.');

const sp = (name, f) => console.log('  ' + pad(name, 26) + pad(bp(f(0)), 8) + pad(bp(f(P)), 8) + pad(bp(f(L)), 8) + pad(bp(f(L) - f(P)), 7) + pad(bp(f(L) - f(0)), 7));
head('PENTES ET ÉCARTS (pb)');
sp('Pente 2-10 UST', i => (d.ust[i][7] - d.ust[i][3]) * 100);
sp('Pente 2-10 Bund zc', i => (d.de[i][2] - d.de[i][0]) * 100);
sp('Pente 2-10 OAT', i => (d.fr[i][3] - d.fr[i][1]) * 100);
sp('Pente 2-10 swap EUR', i => (d.swe[i][2] - d.swe[i][0]) * 100);
sp('Pente 2-30 Bund zc', i => (d.de[i][3] - d.de[i][0]) * 100);
sp('OAT − Bund 10A (bench.)', i => (d.fr[i][3] - d.de10b[i]) * 100);
sp('OAT − Bund 10A (zc)', i => (d.fr[i][3] - d.de[i][2]) * 100);
sp('OAT − Bund 2A (zc)', i => (d.fr[i][1] - d.de[i][0]) * 100);
sp('OAT − Bund 30A (zc)', i => (d.fr[i][4] - d.de[i][3]) * 100);
sp('UST − Bund 10A (bench.)', i => (d.ust10for(i) - d.de10b[i]) * 100);
sp('Swap EUR − Bund 10A (zc)', i => (d.swe[i][2] - d.de[i][2]) * 100);
sp('Swap USD − UST 10A', i => (d.swu[i][2] - d.ust10for(i)) * 100);
sp('Swap EUR 5A − Euribor 3M', i => (d.swe[i][1] - d.e3m[i]) * 100);
sp('Euribor 3M − €STR', i => (d.e3m[i] - d.estr[i]) * 100);
if (d.ois && d.ois.v) {
  const o10 = d.ois.v[d.ois.T.indexOf(10)], di = d.dates.indexOf(d.ois.date);
  if (di >= 0) console.log('  Décomposition au ' + d.longOf(d.ois.date) + ' : OIS 10A ' + fr(o10) + ' % ; Bund bench. − OIS ' + bp((d.de10b[di] - o10) * 100) + ' ; swap EUR 10A − OIS ' + bp((d.swe[di][2] - o10) * 100));
}

console.log('\nTAUX BANCAIRES (premier et dernier point disponibles)');
for (const [k, n] of [['bdf', 'Crédits nouveaux entreprises FR'], ['cl', 'Immobilier FR'], ['nc', 'Équipement NC (trimestriel)']]) {
  const idx = d[k].map((v, i) => (v == null ? -1 : i)).filter(i => i >= 0);
  if (!idx.length) { console.log('  ' + n + ' : n.d.'); continue; }
  const a = idx[0], b = idx[idx.length - 1];
  console.log('  ' + pad(n, 34) + fr(d[k][a]) + ' % (' + d.long[a] + ') → ' + fr(d[k][b]) + ' % (' + d.long[b] + ') : ' + bp((d[k][b] - d[k][a]) * 100) + ' pb');
}

console.log('\nRÉGIMES DE COURBE (2 et 10 ans)');
const ser = [['ust', 'UST', d.ustT], ['de', 'Bund zc', d.deT], ['fr', 'OAT', d.frT], ['swe', 'Swap EUR', d.swT], ['swu', 'Swap USD', d.swT]];
const reg = (k, T, a, b) => { const i2 = T.indexOf(2), i10 = T.indexOf(10); const d2 = (d[k][b][i2] - d[k][a][i2]) * 100, d10 = (d[k][b][i10] - d[k][a][i10]) * 100; return { d2, d10, sl: d10 - d2, r: app.regime(d2, d10).l }; };
for (const [k, n, T] of ser) {
  const m = reg(k, T, P, L), y = reg(k, T, 0, L);
  console.log('  ' + pad(n, 10) + 'dernier intervalle : ' + pad(m.r, 18) + '(2A ' + bp(m.d2) + ', 10A ' + bp(m.d10) + ')   fenêtre : ' + pad(y.r, 18) + '(2A ' + bp(y.d2) + ', 10A ' + bp(y.d10) + ')');
}

console.log('\nEXEMPLES POUR L\'ONGLET DYNAMIQUES (sur 1 ou 2 intervalles, swaps estimés exclus, classés par ampleur de pente)');
const keyOf = { ust: 'ust', de: 'bund', fr: 'oat', swe: 'sweur', swu: 'swusd' };
const cand = [];
for (const [k, n, T] of ser) for (let a = 0; a < L; a++) for (let b = a + 1; b <= Math.min(a + 2, L); b++) {
  const fl = k === 'swe' ? d.swef : k === 'swu' ? d.swuf : null;
  if (fl && (fl[a] + fl[b]).includes('e')) continue;
  const g = reg(k, T, a, b);
  if (Math.abs(g.sl) < 3 || (g.d2 * g.d10 < 0 && Math.abs(g.d2) >= 5 && Math.abs(g.d10) >= 5)) continue; // twists exclus
  const txt = ((g.d2 + g.d10) / 2 < 0 ? 'Bull ' : 'Bear ') + (g.sl > 0 ? 'steepening' : 'flattening');
  cand.push({ txt, ser: keyOf[k], from: d.dates[a], to: d.dates[b], g, strict: g.r === txt });
}
for (const r of ['Bull steepening', 'Bear flattening', 'Bear steepening', 'Bull flattening']) {
  const c = cand.filter(x => x.txt === r).sort((x, y) => Math.abs(y.g.sl) - Math.abs(x.g.sl)).slice(0, 4);
  console.log('  ' + r + (c.length ? '' : ' : aucun exemple dans la fenêtre'));
  c.forEach(x => console.log('     ser "' + x.ser + '", from "' + x.from + '", to "' + x.to + '" : 2A ' + bp(x.g.d2) + ', 10A ' + bp(x.g.d10) + ', pente ' + bp(x.g.sl) + ' pb' + (x.strict ? '' : ' (faible ampleur)')));
}
let best = null;
for (let a = 0; a < L; a++) for (let b = a + 1; b <= Math.min(a + 2, L); b++) {
  const db = (d.de10b[b] - d.de10b[a]) * 100, dO = (d.fr[b][3] - d.fr[a][3]) * 100;
  const ds = ((d.fr[b][3] - d.de10b[b]) - (d.fr[a][3] - d.de10b[a])) * 100;
  if (!best || ds > best.ds) best = { a, b, db, dO, ds };
}
if (best) console.log('  Choc de spread (plus forte hausse de l\'écart OAT-Bund 10A) : from "' + d.dates[best.a] + '", to "' + d.dates[best.b] + '" : Bund ' + bp(best.db) + ', OAT ' + bp(best.dO) + ', écart ' + bp(best.ds) + ' pb');

console.log('\nEXTRÊMES DE LA FENÊTRE (points de la fenêtre seulement, pas les plus hauts en séance)');
for (const [n, f] of [['UST 10A', i => d.ust10for(i)], ['Bund 10A bench.', i => d.de10b[i]], ['OAT 10A', i => d.fr[i][3]], ['Swap EUR 5A', i => d.swe[i][1]], ['OAT − Bund 10A (pb)', i => (d.fr[i][3] - d.de10b[i]) * 100]]) {
  let mx = 0, mn = 0;
  for (let i = 1; i <= L; i++) { if (f(i) > f(mx)) mx = i; if (f(i) < f(mn)) mn = i; }
  const g = n.includes('pb') ? v => String(rnd(v, 0)) : fr;
  console.log('  ' + pad(n, 22) + 'max ' + g(f(mx)) + ' (' + d.long[mx] + ')   min ' + g(f(mn)) + ' (' + d.long[mn] + ')');
}
