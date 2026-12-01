# Journal des mises à jour

Entrées les plus récentes en tête. Une entrée par exécution : fenêtre, sources, estimations, avertissements, points en suspens.

## 2026-12-01 · mise à jour (collecte manuelle)

- **Fenêtre inchangée et point courant au 27 nov. 2026.** Au moment de la collecte, la Bundesbank n'avait pas encore publié le 30 nov. (fichier arrêté au 27 nov.), de même que l'€STR, l'EFFR et le SOFR de cette date. Conformément à la procédure, la fenêtre n'a pas glissé : fins de mois du 31 oct. 2025 au 30 oct. 2026, puis le 27 nov. (remplace le 20 nov.). Toutes les séries sont au 27 nov.
- **Sources consultées (1er déc.).**
  - Treasuries : US Treasury.
  - OAT TEC : Banque de France.
  - Bund zéro-coupon : Bundesbank (fichier du 27 nov.).
  - Bund 10 ans benchmark : investing.com (3,2683).
  - Swaps EUR et USD, OIS €STR : BlueGamma.
  - €STR : BCE (2,443).
  - Euribor : global-rates.com.
  - EFFR et SOFR : Fed de New York.
- **Nouvelles observations de swaps.**
  - EUR au 28 nov. 2025 (2,18 / 2,42 / 2,76 / 3,09) et au 30 oct. 2026 (3,37 / 3,40 / 3,45 / 3,30). Ces points passent d'estimés à observés.
  - USD observés les 21 et 28 oct. 2026, utilisés comme ancres.
- **Estimations recalculées** avec ces ancres, selon la méthode documentée :
  - swaps EUR 30 ans de fin 2025 et début 2026 relevés de 4 à 8 pb ;
  - EUR 5 et 10 ans relevés de 1 à 4 pb ;
  - USD relevés de 0 à 4 pb ;
  - USD 2 ans au 30 oct. : 4,422, contre 4,357.
- **Textes revus.** Chronologie jusqu'au 30 nov. :
  - PCE américain ;
  - compte rendu de la BCE ;
  - S&P et perspective négative (rapporté) ;
  - inflation et PIB français (rapporté) ;
  - Sénat ;
  - Lagarde.

  Lectures, repères et anticipations de marché ont été mis à jour.
- **Contrôle.** `node tools/check.mjs` : 0 erreur, 0 avertissement. Relecture indépendante des chiffres : un écart de formulation corrigé (exemple « Bull steepening »).
- **En suspens.**
  - IEOM T3 2026 : annoncé, non publié.
  - BdF octobre 2026 : prévu le 15 déc.
  - Crédit Logement novembre : non publié.
  - Fin de mois du 30 nov. : à intégrer à la prochaine mise à jour.

## 2026-11-24 · mise à jour (collecte manuelle)

- **Fenêtre.** 13 fins de mois du 31 oct. 2025 au 30 oct. 2026, puis le point courant du 20 nov. 2026, soit 14 dates. Le point du 23 oct. est remplacé par la fin de mois du 30 oct. Toutes les séries sont au 20 nov., y compris les Treasuries.
- **Sources consultées (24 nov.).**
  - Treasuries : US Treasury, Daily Par Yield Curve, oct. et nov. 2026. Le 26 oct. concorde avec l'ancien point.
  - Bund zéro-coupon : Bundesbank, fichier quotidien du 20 nov. Les fins de mois d'oct. 2025 à sept. 2026 concordent avec les données existantes.
  - Bund 10 ans benchmark : investing.com, clôture du 30 oct. (3,3185) et du 20 nov. (3,3026).
  - OAT TEC : Banque de France, 30 oct. et 20 nov.
  - Swaps et OIS : BlueGamma.
    - EUR observés les 23 oct., 16 et 20 nov.
    - USD observés les 21 oct., 12 et 20 nov.
    - OIS €STR au 20 nov.
  - €STR : BCE (20 nov. : 2,444) et global-rates.com (octobre).
  - Euribor : global-rates.com.
  - EFFR et SOFR : Fed de New York.
  - Taux directeurs : BCE (inchangés le 29 oct.), Fed (inchangés le 28 oct.), IEOM (2,50 % depuis le 1er oct.).
  - Taux bancaires : Banque de France (sept. 2026 : 3,78 %, provisoire) et Crédit Logement/CSA (oct. 2026 : 3,49 %). IEOM T3 2026 non publié.
- **Estimations.** Swaps EUR et USD au 30 oct. : écart swap moins souverain interpolé entre le 23 oct. et le 16 nov. (EUR) ou le 12 nov. (USD).
- **Corrections.**
  - Euribor 12 mois de février 2026 cité à 2,23 % dans deux textes, au lieu de 2,22 %.
  - Écart Bund zéro-coupon moins benchmark : « 5 à 8 pb » remplacé par « 1 à 14 pb » sur la fenêtre.
  - Niveau IEOM avant juin 2026 (2,00 % depuis le 12 juin 2025) désormais sourcé (rapport annuel IEOM 2025).
  - Arrondis : le site et `tools/stats.mjs` arrondissent désormais au demi à l'opposé de zéro, comme les textes.
  - Exemple « Choc de spread » : la variation du Bund est désormais en benchmark, cohérente avec l'écart affiché.
- **Contrôle.** `node tools/check.mjs` : 0 erreur, 0 avertissement. Une note signale que l'exemple « Bull steepening » est de faible ampleur, ce que la carte indique.
- **En suspens.** IEOM T3 2026 (annoncé). BdF octobre 2026 (publication prévue le 15 déc.).

## 2026-10-29 · passage au format 2 (mise en place manuelle)

- **Changement de structure.** Toutes les données, tous les textes et tous les exemples sont désormais dans `public/data.js`. `public/index.html` calcule les libellés, axes, repères, la chaîne de transmission, la décomposition et la courbe des écarts.
- **Fenêtre.**
  - Fins de mois du 31 oct. 2025 au 30 sept. 2026, puis le point courant du 23 oct. 2026.
  - Pour les Treasuries, le point courant est au 26 oct. 2026.
  - Collecte du 27 oct. 2026.
- **Estimations.**
  - Swaps EUR et USD estimés entre les dates observées (drapeaux `e`).
  - Taux IEOM avant juin 2026 déduit.
- **Contrôle.** `tools/check.mjs` a relevé que l'exemple « Bull steepening » (Treasuries, nov. 2025 : 2 ans −13 pb, 10 ans −9 pb) est de faible ampleur. La période ne contient pas d'exemple plus net, ce qui est désormais indiqué sur la carte.
- **À traiter à la première exécution automatique.**
  - Remplacer le point du 23 oct. par la fin de mois du 30 oct. 2026.
  - Mettre à jour la chronologie : la ligne « à venir (au 27 oct.) » concerne le FOMC du 28 oct. et la BCE du 29 oct.
