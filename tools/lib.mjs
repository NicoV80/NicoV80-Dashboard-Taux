// Outils partagés : charge public/data.js et la logique de public/index.html dans Node, sans navigateur.
import fs from 'node:fs';
import vm from 'node:vm';
import path from 'node:path';
import { fileURLToPath } from 'node:url';

export const ROOT = path.resolve(path.dirname(fileURLToPath(import.meta.url)), '..');
export const DATA = path.join(ROOT, 'public', 'data.js');
export const HTML = path.join(ROOT, 'public', 'index.html');

// Lit data.js sans l'exécuter : le fichier doit être « window.TAUX_DATA = { ... }; » avec un contenu JSON
// (commentaires // et /* */ admis hors des textes). Lève une erreur explicite sinon.
export function parseData(raw) {
  let out = '', i = 0, inStr = false;
  while (i < raw.length) {
    const c = raw[i], n = raw[i + 1];
    if (inStr) { out += c; if (c === '\\') { out += n; i += 2; continue; } if (c === '"') inStr = false; i++; continue; }
    if (c === '"') { inStr = true; out += c; i++; continue; }
    if (c === '/' && n === '/') { while (i < raw.length && raw[i] !== '\n') i++; continue; }
    if (c === '/' && n === '*') { const j = raw.indexOf('*/', i + 2); i = j < 0 ? raw.length : j + 2; continue; }
    out += c; i++;
  }
  const m = out.trim().match(/^window\.TAUX_DATA\s*=\s*([\s\S]*?);?$/);
  if (!m) throw new Error('le fichier doit commencer par « window.TAUX_DATA = »');
  try { return JSON.parse(m[1]); }
  catch (e) { throw new Error('contenu non conforme (JSON avec commentaires : clés et textes entre guillemets doubles, pas de virgule finale, aucun code) : ' + e.message); }
}

export function loadData(file = DATA) {
  return parseData(fs.readFileSync(file, 'utf8'));
}

// Extrait le gabarit et les scripts de index.html, instancie le composant avec les données fournies.
export function loadApp(data, file = HTML) {
  const html = fs.readFileSync(file, 'utf8');
  const tpl = html.slice(html.indexOf('<template id="tpl">'), html.indexOf('</template>'));
  const scripts = [...html.matchAll(/<script>([\s\S]*?)<\/script>/g)].map(m => m[1]);
  const runtime = scripts.find(s => s.includes('class DCLogic'));
  const comp = scripts.find(s => s.includes('class Component extends DCLogic'));
  if (!runtime || !comp) throw new Error('scripts introuvables dans index.html');
  const ctx = { window: { TAUX_DATA: data }, console };
  vm.createContext(ctx);
  vm.runInContext(runtime + '\n' + comp + '\n;globalThis.__Component = Component;', ctx, { filename: 'index.html' });
  const Component = ctx.__Component;
  const make = () => new Component({});
  return { tpl, make, Component };
}
