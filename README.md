# Courbes des taux · taux.siftlab.net

Site statique sans étape de compilation, publié par Cloudflare (Workers, fichiers statiques) comme le site nickel. Chaque push sur `main` republie le site.

```
wrangler.jsonc      configuration Cloudflare (projet dashboard-taux, sert le dossier public/)
public/index.html   interface : 5 onglets, charte Nickel Monitor ; calcule tout à partir de data.js
public/data.js      données, textes et exemples : SEUL fichier modifié lors d'une mise à jour
tools/check.mjs     contrôle de data.js et rendu à blanc de l'interface (node tools/check.mjs --diff)
tools/stats.mjs     chiffres de référence pour rédiger les commentaires (node tools/stats.mjs)
MAINTENANCE.md      procédure de mise à jour, suivie par la tâche planifiée
JOURNAL.md          historique des mises à jour
```

Pour un aperçu local, ouvrir `public/index.html` dans un navigateur. Les outils demandent Node 18 ou plus, sans dépendance.

## Mise à jour

Les mises à jour sont faites par une tâche planifiée Claude qui suit `MAINTENANCE.md` :

1. collecte des nouvelles valeurs ;
2. révision des textes ;
3. contrôle ;
4. commit sur `main`.

À la main, la procédure est la même : modifier `public/data.js`, lancer `node tools/check.mjs`, puis pousser.

## Points d'attention

- **Diffusion publique.** Les données de la Fed de New York, du Trésor américain, de la Banque de France, de la Bundesbank et de la BCE sont publiques. L'Euribor (EMMI) et les taux de swap (BlueGamma, Investing.com, PCBB) peuvent être soumis à des conditions de rediffusion : il faut les vérifier avant d'ouvrir largement le site.
- **Accès restreint.** Pour réserver l'accès, utiliser Cloudflare Zero Trust, puis Access, puis Applications. Ajouter `taux.siftlab.net` avec une règle sur les adresses e-mail autorisées.
- **Usage.** Outil d'aide à la décision, pas un conseil en investissement.
