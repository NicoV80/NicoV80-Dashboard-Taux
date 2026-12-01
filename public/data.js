/* Courbes des taux : données du site taux.siftlab.net (format 2).
   SEUL FICHIER À MODIFIER lors d'une mise à jour : suivre MAINTENANCE.md, puis lancer « node tools/check.mjs ».
   Unités : % pour les taux. Dates ISO (AAAA-MM-JJ), ordre chronologique.
   Chaque tableau « par date » a une ligne par élément de « dates », dans le même ordre ; null = non disponible.
   swef / swuf : une lettre par maturité de swT (2, 5, 10, 30 ans) ; o = observé, e = estimé. */
window.TAUX_DATA = {
  "version": 2,
  "meta": {
    "collected": "2026-12-01",      // date de la collecte
    "ustLastDate": "2026-11-27"     // date du dernier point Treasuries s'il est postérieur à la dernière date, sinon identique
  },

  // Fins de mois (dernier jour ouvré) puis, éventuellement, un dernier point en cours de mois.
  "dates": ["2025-10-31", "2025-11-28", "2025-12-31", "2026-01-30", "2026-02-27", "2026-03-31", "2026-04-30", "2026-05-29", "2026-06-30", "2026-07-31", "2026-08-31", "2026-09-30", "2026-10-30", "2026-11-27"],

  // ---------- Treasuries : par yields, US Treasury ----------
  "ustT": [0.25, 0.5, 1, 2, 3, 5, 7, 10, 20, 30],
  "ust": [ // 3M 6M 1A 2A 3A 5A 7A 10A 20A 30A
    [3.89, 3.79, 3.7, 3.6, 3.6, 3.71, 3.89, 4.11, 4.65, 4.67],
    [3.88, 3.74, 3.61, 3.47, 3.49, 3.59, 3.78, 4.02, 4.62, 4.67],
    [3.67, 3.59, 3.48, 3.47, 3.55, 3.73, 3.94, 4.18, 4.79, 4.84],
    [3.67, 3.61, 3.48, 3.52, 3.6, 3.79, 4.01, 4.26, 4.82, 4.87],
    [3.67, 3.6, 3.48, 3.38, 3.39, 3.51, 3.72, 3.97, 4.57, 4.64],
    [3.7, 3.72, 3.68, 3.79, 3.81, 3.92, 4.11, 4.3, 4.88, 4.88],
    [3.68, 3.71, 3.72, 3.88, 3.91, 4.02, 4.2, 4.4, 4.97, 4.98],
    [3.69, 3.78, 3.79, 3.98, 4.06, 4.13, 4.27, 4.45, 4.98, 4.99],
    [3.87, 4.01, 3.98, 4.14, 4.15, 4.19, 4.3, 4.44, 4.93, 4.91],
    [3.83, 3.98, 4.08, 4.28, 4.34, 4.45, 4.59, 4.75, 5.28, 5.27],
    [3.91, 3.99, 4.16, 4.34, 4.4, 4.49, 4.62, 4.75, 5.24, 5.25],
    [4.2, 4.33, 4.54, 4.88, 5, 5.09, 5.19, 5.29, 5.68, 5.64],
    [4.16, 4.25, 4.36, 4.56, 4.65, 4.71, 4.8, 4.94, 5.34, 5.31],
    [4.35, 4.46, 4.61, 4.69, 4.72, 4.74, 4.82, 4.94, 5.36, 5.33]
  ],

  // ---------- Bund : zéro-coupon Bundesbank ; de10b = benchmark 10 ans ----------
  "deT": [2, 5, 10, 30],
  "de": [ // 2A 5A 10A 30A
    [1.97, 2.24, 2.71, 3.25],
    [2.01, 2.28, 2.77, 3.37],
    [2.11, 2.44, 2.94, 3.54],
    [2.07, 2.38, 2.92, 3.58],
    [2.02, 2.25, 2.76, 3.44],
    [2.62, 2.72, 3.1, 3.57],
    [2.71, 2.8, 3.18, 3.7],
    [2.53, 2.64, 3.04, 3.62],
    [2.5, 2.57, 2.93, 3.52],
    [2.76, 2.86, 3.21, 3.76],
    [2.89, 3.02, 3.37, 3.9],
    [3.24, 3.36, 3.64, 3.99],
    [3.06, 3.14, 3.4, 3.78],
    [3.08, 3.1, 3.36, 3.79]
  ],
  "de10b": [2.64, 2.69, 2.86, 2.84, 2.65, 3.01, 3.04, 2.93, 2.91, 3.2, 3.32, 3.58, 3.32, 3.27], // Bund 10 ans benchmark

  // ---------- OAT : TEC Banque de France ----------
  "frT": [1, 2, 5, 10, 30],
  "fr": [ // 1A 2A 5A 10A 30A
    [2.06, 2.16, 2.66, 3.42, 4.28],
    [2.12, 2.21, 2.68, 3.41, 4.32],
    [2.14, 2.29, 2.81, 3.56, 4.46],
    [2.1, 2.2, 2.71, 3.47, 4.41],
    [2.08, 2.15, 2.57, 3.3, 4.23],
    [2.67, 2.83, 3.17, 3.8, 4.51],
    [2.74, 2.88, 3.2, 3.83, 4.55],
    [2.59, 2.7, 2.99, 3.63, 4.44],
    [2.6, 2.68, 2.95, 3.59, 4.41],
    [2.788, 2.922, 3.265, 3.9, 4.689],
    [2.894, 3.07, 3.455, 4.114, 4.896],
    [3.302, 3.605, 4.081, 4.751, 5.351],
    [3.364, 3.681, 4.29, 4.93, 5.427],
    [3.332, 3.525, 4.104, 4.741, 5.325]
  ],

  // ---------- Swaps EUR (fixe annuel contre Euribor 6M) et USD (SOFR OIS) ----------
  "swT": [2, 5, 10, 30],
  "swe": [ // EUR 2A 5A 10A 30A
    [2.13, 2.34, 2.65, 2.88],
    [2.18, 2.42, 2.76, 3.09],
    [2.294, 2.589, 2.934, 3.24],
    [2.266, 2.538, 2.917, 3.261],
    [2.227, 2.415, 2.761, 3.104],
    [2.841, 2.894, 3.104, 3.214],
    [2.943, 2.983, 3.188, 3.325],
    [2.775, 2.831, 3.051, 3.227],
    [2.758, 2.769, 2.945, 3.107],
    [3.031, 3.068, 3.229, 3.328],
    [3.174, 3.237, 3.392, 3.45],
    [3.536, 3.585, 3.666, 3.523],
    [3.37, 3.4, 3.45, 3.3],
    [3.31, 3.29, 3.33, 3.26]
  ],
  "swef": ["oooo", "oooo", "eeee", "eeee", "eeee", "eeee", "eeee", "eeee", "eeee", "eeeo", "eeee", "oooe", "oooo", "oooo"],
  "swu": [ // USD 2A 5A 10A 30A
    [3.385, 3.399, 3.663, 3.931],
    [3.257, 3.283, 3.578, 3.941],
    [3.259, 3.428, 3.745, 4.123],
    [3.311, 3.492, 3.83, 4.164],
    [3.173, 3.216, 3.545, 3.944],
    [3.586, 3.631, 3.881, 4.196],
    [3.678, 3.735, 3.987, 4.307],
    [3.78, 3.849, 4.043, 4.327],
    [3.942, 3.914, 4.039, 4.259],
    [4.084, 4.178, 4.355, 4.63],
    [4.146, 4.223, 4.36, 4.621],
    [4.689, 4.827, 4.906, 5.022],
    [4.422, 4.446, 4.55, 4.67],
    [4.5, 4.45, 4.54, 4.67]
  ],
  "swuf": ["oooo", "eeee", "eeee", "eeee", "eeee", "eeee", "eeee", "eeee", "eeee", "eeee", "eeee", "eeee", "eeee", "oooo"],

  // ---------- Marché monétaire (fixation de la date) ----------
  "estr": [1.921, 1.925, 1.921, 1.926, 1.93, 1.929, 1.93, 1.93, 2.182, 2.184, 2.185, 2.437, 2.44, 2.443],
  "e3m": [2.04, 2.06, 2.026, 2.031, 2.013, 2.079, 2.199, 2.268, 2.324, 2.484, 2.593, 2.617, 2.676, 2.791],
  "e6m": [2.138, 2.11, 2.107, 2.158, 2.128, 2.475, 2.524, 2.547, 2.568, 2.706, 2.77, 3.074, 2.992, 3.063],
  "e12m": [2.196, 2.209, 2.243, 2.226, 2.222, 2.87, 2.848, 2.804, 2.728, 2.964, 3.003, 3.329, 3.306, 3.341],
  "effr": [3.86, 3.89, 3.64, 3.64, 3.64, 3.64, 3.64, 3.62, 3.63, 3.63, 3.63, 3.88, 3.88, 3.88],
  "sofr": [4.22, 4.12, 3.87, 3.68, 3.68, 3.68, 3.66, 3.63, 3.68, 3.66, 3.68, 3.9, 3.95, 3.98],

  // ---------- Taux bancaires (crédits nouveaux) : bdf = entreprises FR (BdF), cl = immobilier FR (Crédit Logement), nc = équipement NC (IEOM, moyenne trimestrielle placée au dernier mois du trimestre) ----------
  "bdf": [3.45, 3.46, 3.54, 3.5, 3.53, 3.56, 3.58, 3.54, 3.69, 3.75, 3.66, 3.78, null, null],
  "cl": [3.14, 3.12, 3.17, 3.2, 3.25, 3.23, 3.23, 3.25, 3.26, 3.3, 3.31, 3.4, 3.49, null],
  "nc": [null, null, null, null, null, 4.22, null, null, 4.36, null, null, null, null, null],

  // ---------- Taux directeurs : paliers [date d'effet, taux] (le dernier palier antérieur au début de la fenêtre est requis) ----------
  "policy": {
    "ecb": [["2025-06-11", 2.00], ["2026-06-17", 2.25], ["2026-09-16", 2.50]],
    "fedUpper": [["2025-10-30", 4.00], ["2025-12-11", 3.75], ["2026-09-17", 4.00]]
  },

  // ---------- OIS €STR à la date de décomposition (onglet Dynamiques, section 3) ----------
  "ois": { "date": "2026-11-27", "T": [2, 5, 10, 30], "v": [2.95, 2.98, 3.1, 3.16] },

  // ---------- Onglet Dynamiques, section 1 : exemples réels de déformations ----------
  // ser : ust, bund, oat, sweur, swusd, ou spread (Bund et OAT ensemble). from / to : dates présentes dans "dates".
  // Le titre doit correspondre au régime calculé (contrôlé par tools/check.mjs).
  "dyn": [
    {
      "title": "Bull steepening",
      "fr": "Baisse des taux, menée par le court terme",
      "ser": "ust",
      "from": "2025-10-31",
      "to": "2025-11-28",
      "mech": "Le marché anticipe des baisses de taux directeurs : le 2 ans recule plus que le 10 ans, la courbe se pentifie.",
      "period": "Treasuries en novembre 2025, avant la troisième baisse de la Fed (10 déc.). Mouvement modeste (pente +4 pb) : la période, surtout haussière, n'offre que des exemples de faible ampleur (au plus +7 pb sur deux mois : OAT du 30 sept. au 27 nov. 2026)."
    },
    {
      "title": "Bear flattening",
      "fr": "Hausse des taux, menée par le court terme",
      "ser": "bund",
      "from": "2026-02-27",
      "to": "2026-03-31",
      "mech": "Le marché intègre des hausses de taux directeurs : le court terme monte plus vite, la courbe s'aplatit.",
      "period": "Bund en mars 2026 : choc pétrolier après les frappes sur l'Iran, environ 75 pb de hausses BCE intégrées fin mars (rapporté)."
    },
    {
      "title": "Bear steepening",
      "fr": "Hausse des taux, menée par le long terme",
      "ser": "ust",
      "from": "2026-06-30",
      "to": "2026-07-31",
      "mech": "Les investisseurs exigent une prime de terme plus élevée (inflation durable, offre de titres longs) : le long terme monte plus.",
      "period": "Treasuries en juillet 2026 : rupture de la trêve, Ormuz refermé, trois votes pour une hausse au FOMC. Prime de terme : lecture probable."
    },
    {
      "title": "Bull flattening",
      "fr": "Baisse des taux, menée par le long terme",
      "ser": "ust",
      "from": "2026-09-30",
      "to": "2026-11-27",
      "mech": "Fuite vers la qualité ou anticipation de ralentissement : le long terme baisse plus que le court terme.",
      "period": "Treasuries du 30 sept. au 27 nov. 2026 : reflux après les plus hauts du 5-7 oct., accentué le 20 nov. (2 ans −13 pb dans la séance, chute des valeurs technologiques), puis léger rebond fin novembre."
    },
    {
      "title": "Choc de spread",
      "fr": "Le risque souverain se découple du taux sans risque",
      "ser": "spread",
      "from": "2026-09-30",
      "to": "2026-10-30",
      "mech": "Le taux de référence baisse (fuite vers la qualité) pendant que l'émetteur jugé plus risqué voit son taux monter.",
      "period": "France en octobre 2026 : budget 2027, émissions record, mouvements sociaux. Écart au plus haut le 22 oct. (174,6 pb, rapporté), puis détente après le maintien de la note par Moody's le 23 oct."
    }
  ],

  // ---------- Commentaires (à relire et réécrire à chaque mise à jour) ----------
  // Étiquettes autorisées : Fait, Rapporté, Estimation, Inférence, Lecture, Hypothèse.
  // Les chiffres cités doivent provenir de node tools/stats.mjs ou d'une source citée. Pas de tiret cadratin.
  // Chronologie : "at" (date ISO) place un repère numéroté sur les graphiques de l'onglet Historique.
  "texts": {
    "lastNote": "",
    "simRepere": "Repère, inférence non vérifiée : l'IEOM relève 4,36 % au T2 2026 sur les crédits d'équipement calédoniens (3,57 % en métropole). Rapporté au swap 5 ans estimé de fin juin (2,77 %), cela suggère une marge d'environ 160 pb, à affiner selon maturités et part de variable.",
    "margeRepere": "Repère indicatif : environ 160 pb sur l'équipement en Nouvelle-Calédonie au T2 2026, environ 80 pb en métropole (inférence).",
    "histTitle": [
      "Du dernier assouplissement au choc pétrolier, puis au ",
      "stress souverain français"
    ],
    "histNotes": {
      "t10": "Bund en benchmark, OAT en TEC 10, Treasuries en par yield. Swaps EUR contre Euribor 6M, swaps USD contre SOFR : observés au premier et au dernier point, estimés pour la plupart des fins de mois (points creux).",
      "t2": "Bund 2 ans en zéro-coupon Bundesbank. Mars 2026 : +60 pb sur le Bund 2 ans quand le marché intègre des hausses BCE.",
      "eur": "L'Euribor 12 mois a anticipé dès mars 2026 les hausses de juin et septembre (2,22 % → 2,87 % en un mois). Du 30 oct. au 27 nov., l'Euribor 3 mois prend 12 pb (2,676 → 2,791 %) avant la réunion BCE du 17 déc.",
      "usd": "SOFR en fixation de fin de mois, au-dessus de l'EFFR fin 2025 (+36 pb fin oct., +23 pb fin nov. et fin déc. : tensions sur le repo). Fed inchangée le 28 oct. 2026 (vote 10-2, deux voix pour une hausse).",
      "spreads": "L'écart OAT-Bund à 2 ans est passé de 19 à 45 pb (zéro-coupon) : le marché tarifie un risque français à court terme, pas seulement à long terme (lecture probable). À 10 ans, pic à 174,6 pb le 22 oct. (rapporté), 147 pb le 27 nov. (benchmark)",
      "slopes": "Bund, swap EUR et Treasuries se sont aplatis (2-10 ans : −46, −50 et −26 pb) ; la pente OAT est quasi inchangée (−4 pb), la prime de risque française ayant renchéri toutes les maturités. Bund en zéro-coupon.",
      "bank": "Crédits entreprises : Banque de France (dernier point sept. 2026, provisoire). Immobilier : Crédit Logement/CSA (oct. 2026). Équipement NC : IEOM, T1 et T2 2026 (T3 annoncé, non publié au 1er déc.)."
    },
    "histLecture": [
      {
        "tag": "Fait",
        "txt": "Inversion du cycle : la BCE (+50 pb en juin et septembre) et la Fed (+25 pb en septembre) sont passées de l'assouplissement au resserrement après le choc pétrolier ouvert par la guerre avec l'Iran (28 févr. 2026). Les deux banques centrales ont marqué une pause fin octobre (Fed le 28, BCE le 29)."
      },
      {
        "tag": "Fait",
        "txt": "En zone euro, la hausse reste concentrée sur le court terme : Bund 2 ans +111 pb, 10 ans +65 pb, 30 ans +54 pb (zéro-coupon, 31 oct. 2025 → 27 nov. 2026). Aplatissement haussier, typique d'un resserrement anticipé."
      },
      {
        "tag": "Fait",
        "txt": "L'OAT 10 ans a pris 132 pb et l'écart avec le Bund est passé de 78 à 147 pb (benchmark). Après un pic à 174,6 pb le 22 oct. (rapporté), il s'est détendu, alors même que Fitch (30 oct.) puis S&P (27 nov.) ont abaissé leur perspective sur la France à négative (rapporté)."
      },
      {
        "tag": "Fait",
        "txt": "Aux États-Unis, le 10 ans est revenu de 5,29 % (30 sept.) à 4,94 % (27 nov.) et le 2 ans de 4,88 % à 4,69 % ; le 20 nov., le 2 ans a perdu 13 pb en une séance avant de remonter (4,74 % le 30 nov.). Pente 2-10 ans : de 41 à 25 pb depuis le 30 sept. (51 pb au 31 oct. 2025)."
      },
      {
        "tag": "Inférence",
        "txt": "Les crédits nouveaux aux entreprises ont pris 33 pb d'oct. 2025 à sept. 2026 (provisoire), quand le swap 5 ans en prenait 125 sur la même période ; l'immobilier +35 pb à oct. 2026. Transmission différée ou compression des marges ; rattrapage probable si les taux de marché restent à ce niveau."
      }
    ],
    "timeline": [
      {
        "at": "2025-12-10",
        "date": "10 déc. 2025",
        "txt": "Fed −25 pb (3,50-3,75 %), troisième baisse consécutive."
      },
      {
        "date": "2 févr. 2026",
        "txt": "Budget 2026 adopté (article 49.3), déficit visé 5,0 % du PIB."
      },
      {
        "at": "2026-02-28",
        "date": "28 févr. 2026",
        "txt": "Frappes américano-israéliennes sur l'Iran. Ormuz fermé le 4 mars, Brent au-dessus de 100 $ le 8 mars."
      },
      {
        "date": "mars 2026",
        "txt": "Le marché intègre des hausses BCE : Euribor 12M de 2,22 % à 2,87 %, Bund 2 ans +60 pb."
      },
      {
        "at": "2026-06-11",
        "date": "11 juin 2026",
        "txt": "BCE +25 pb (dépôt 2,25 %), première hausse depuis 2023. L'IEOM suit le 25 juin (facilité de dépôt 2,25 %)."
      },
      {
        "at": "2026-07-13",
        "date": "13 juil. 2026",
        "txt": "Rupture de la trêve, Ormuz de nouveau fermé (date approximative, rapportée)."
      },
      {
        "at": "2026-09-13",
        "date": "10 et 16 sept. 2026",
        "txt": "BCE +25 pb (dépôt 2,50 %), puis Fed +25 pb (3,75-4,00 %), première hausse américaine depuis 2023."
      },
      {
        "date": "18 sept. 2026",
        "txt": "Écart OAT-Bund au-dessus de 100 pb, une première depuis 2012 (rapporté)."
      },
      {
        "at": "2026-10-01",
        "date": "1er oct. 2026",
        "txt": "Projet de budget 2027 : déficit visé 5,0 %, 340 Md€ d'émissions. Inflation zone euro de septembre : 3,8 %. L'IEOM relève ses taux de 25 pb (facilité de dépôt 2,50 %, décision du 16 sept.)."
      },
      {
        "date": "5-7 oct. 2026",
        "txt": "Treasuries 10 ans à 5,31 % et 30 ans à 5,67 % en clôture, plus hauts de la période."
      },
      {
        "at": "2026-10-22",
        "date": "22-23 oct. 2026",
        "txt": "OAT 10 ans à 5,13 % (TEC) et écart de 174,6 pb le 22 oct. (rapporté). Moody's maintient Aa3 perspective négative le 23. Brent à 116,72 $."
      },
      {
        "date": "28-29 oct. 2026",
        "txt": "Fed inchangée à 3,75-4,00 % (vote 10-2, Cook et Hammack pour +25 pb). BCE inchangée (dépôt 2,50 %) ; une hausse a été débattue."
      },
      {
        "date": "30 oct. 2026",
        "txt": "Fitch maintient la France à A+ et abaisse la perspective à négative (rapporté). Croissance zone euro au T3 : +0,4 % (rapporté)."
      },
      {
        "at": "2026-11-04",
        "date": "4-6 nov. 2026",
        "txt": "Inflation zone euro d'octobre : 4,0 %, plus haut depuis 2023 ; Brent en baisse d'environ 9 % le 4 nov. ; emplois américains d'octobre : +165 000 (rapporté). L'Assemblée rejette la partie recettes du budget 2027 (458 voix contre)."
      },
      {
        "date": "10 nov. 2026",
        "txt": "Inflation américaine d'octobre : +0,4 % sur un mois, sous-jacente +0,3 % (rapporté). Le gouverneur Waller évoque une hausse de 50 pb."
      },
      {
        "date": "18 nov. 2026",
        "txt": "Compte rendu du FOMC : presque tous les participants jugent une hausse probablement appropriée."
      },
      {
        "date": "20 nov. 2026",
        "txt": "Chute des valeurs technologiques et repli des anticipations d'inflation (rapporté) : le 2 ans américain perd 13 pb (4,76 → 4,63 %, Trésor américain)."
      },
      {
        "date": "25 nov. 2026",
        "txt": "États-Unis : prix du PCE d'octobre +3,8 % sur un an, sous-jacent +3,3 % ; croissance du T3 révisée à +4,3 % en rythme annualisé (BEA)."
      },
      {
        "date": "26-27 nov. 2026",
        "txt": "Compte rendu de la BCE d'octobre : risques d'inflation orientés à la hausse, plus qu'en septembre. S&P confirme la France à A+ et abaisse la perspective à négative (rapporté). Inflation française de novembre : 2,9 % (IPCH 3,2 %) ; PIB du T3 révisé à −0,2 % (rapporté)."
      },
      {
        "date": "29-30 nov. 2026",
        "txt": "Le Sénat adopte la partie recettes du budget 2027 (194 voix pour, 119 contre). Lagarde, devant le Parlement européen : décisions réunion par réunion, sans engagement sur la trajectoire. Brent vers 90-96 $, en baisse d'environ 19 % sur novembre (rapporté)."
      },
      {
        "date": "à venir (au 1er déc.)",
        "txt": "Inflation zone euro de novembre (1er déc.), emploi américain (4 déc.), FOMC les 8-9 déc. (hausse de 25 pb tarifée à près de 99 %, rapporté), inflation américaine (10 déc.), BCE le 17 déc. (hausse tarifée entre 94 et 98 %, rapporté). Sénat : vote du budget 2027 prévu le 9 déc. ; délai constitutionnel le 17 déc."
      }
    ],
    "chainLead": "La hausse s'amplifie le long de la chaîne de marché, puis s'atténue fortement au niveau des crédits bancaires.",
    "chainIeom": [
      "2,00 % → 2,50 %",
      "+25 pb le 25 juin et le 1er oct. 2026"
    ],
    "chainNcMetro": "métropole : 3,57 % (T2)",
    "chainNotes": [
      {
        "tag": "Fait",
        "txt": "Sur la période, +50 pb de taux directeur se traduisent par +52 pb sur l'€STR, +115 pb sur l'Euribor 12 mois et +95 pb sur le swap 5 ans : le marché intègre des hausses futures, au-delà des hausses réalisées."
      },
      {
        "tag": "Inférence",
        "txt": "Les taux bancaires (+33 pb pour les entreprises à sept. 2026, +35 pb pour l'immobilier à oct. 2026) ont peu suivi. Délai de transmission et compression des marges sont les explications probables ; les statistiques de crédit ont un à deux mois de retard."
      }
    ],
    "decomp": {
      "ois": "Anticipations d'€STR plus prime de terme ; les séparer exige un modèle, non fait ici.",
      "bundOis": "Offre abondante de titres allemands, rareté moindre du collatéral (lecture probable).",
      "oatBund": "Prime de risque France : crédit, liquidité, incertitude politique et budgétaire.",
      "base": "Risque bancaire à 6 mois, payé par tout emprunteur indexé sur l'Euribor.",
      "src": "OIS et swap : BlueGamma ; Bund benchmark : investing.com ; OAT TEC 10 : Banque de France."
    },
    "spreadComment": "La courbe des écarts s'est relevée sur toutes les maturités, surtout entre 5 et 10 ans, et s'est aplatie au-delà de 10 ans. Depuis fin octobre, l'écart se resserre de 11 à 18 pb selon la maturité, davantage à 2 ans : la prime de risque à court terme reflue en premier. Lecture probable, non une certitude.",
    "reperes": [
      {
        "tag": "Fait",
        "txt": "Au 27 nov., fixer 5 ans coûte 3,29 % hors marge (swap EUR), contre 2,79 % pour l'Euribor 3 mois : 50 pb de prime pour se protéger d'une hausse, contre 72 pb fin octobre."
      },
      {
        "tag": "Rapporté",
        "txt": "Les marchés tarifent une hausse BCE de 25 pb le 17 déc. avec une probabilité de 94 à 98 % (Bloomberg, LSEG, 27-30 nov.), puis un taux de dépôt vers 2,9 % en mars 2027 et 3,1 % à l'automne 2027. Côté Fed, une hausse le 9 déc. est presque entièrement tarifée (CME FedWatch, 29 nov.)."
      },
      {
        "tag": "Inférence",
        "txt": "Si la BCE s'arrête vers 2,75-3,00 %, le variable redeviendra moins cher que le fixe d'aujourd'hui ; si l'inflation (4,0 % en octobre) s'installe, le fixe protège. En XPF, la marge locale (de l'ordre de 160 pb sur l'équipement) pèse autant que ce choix."
      }
    ],
    "sources": [
      {
        "k": "Treasuries",
        "txt": ": US Treasury, Daily Treasury Par Yield Curve Rates, dernier jour ouvré du mois et 27 nov. 2026."
      },
      {
        "k": "Bund",
        "txt": ": Deutsche Bundesbank, taux zéro-coupon (méthode Svensson), fins de mois et 27 nov. 2026 (fichier quotidien du 27 nov.). Benchmark 10 ans : investing.com."
      },
      {
        "k": "OAT",
        "txt": ": Banque de France, taux de l'échéance constante (TEC 1 à 30 ans)."
      },
      {
        "k": "Swaps EUR",
        "txt": "(fixe annuel contre Euribor 6M) : BlueGamma (24 oct. et 28 nov. 2025 ; 23 et 30 oct., 16, 20 et 27 nov. 2026), ING Think (10 ans, 31 oct. 2025), Investing.com (2 à 10 ans au 30 sept. 2026, 30 ans au 31 juil. 2026). OIS €STR : BlueGamma (27 nov. 2026)."
      },
      {
        "k": "Swaps USD",
        "txt": "(SOFR OIS) : PCBB (30 oct. 2025), BlueGamma (21, 23 et 28 oct., 12, 20 et 27 nov. 2026)."
      },
      {
        "k": "Monétaire",
        "txt": ": €STR, BCE et global-rates.com ; Euribor, global-rates.com (fixation de la date). EFFR et SOFR : Federal Reserve Bank of New York."
      },
      {
        "k": "Taux directeurs",
        "txt": ": communiqués BCE (via Banco de España), Federal Reserve, IEOM."
      },
      {
        "k": "Taux bancaires",
        "txt": ": Banque de France (crédits nouveaux aux sociétés non financières, septembre 2026 provisoire) ; Observatoire Crédit Logement/CSA (immobilier, hors assurance) ; IEOM (crédits d'équipement en Nouvelle-Calédonie, moyenne trimestrielle)."
      },
      {
        "k": "Anticipations et contexte",
        "txt": ": communiqués, comptes rendus et discours de la Fed et de la BCE ; BEA (PCE, PIB américain) ; Bloomberg WIRP, LSEG et CME FedWatch cités par la presse (27-30 nov.) ; presse financière (Reuters, AFP) pour l'inflation, les notations et les événements de marché."
      }
    ],
    "method": [
      {
        "k": "Points estimés",
        "txt": ": l'écart swap moins souverain de même maturité est interpolé linéairement dans le temps entre les deux observations les plus proches, puis ajouté à la courbe souveraine du mois. Les estimations sont recalculées à chaque nouvelle observation (1er déc. 2026 : swaps EUR observés au 28 nov. 2025 et au 30 oct. 2026). Contrôles ponctuels (déc. 2025, févr. et août 2026) : écarts de 0 à 6 pb."
      },
      {
        "k": "Bund en zéro-coupon",
        "txt": ": de 1 à 14 pb au-dessus du benchmark à 10 ans sur la fenêtre (9 pb au 27 nov. 2026). L'écart OAT-Bund lu sur la courbe est donc un peu inférieur à la convention de marché des indicateurs."
      },
      {
        "k": "Chocs",
        "txt": ": taux directeur pondéré par e^(−t/3), 100 % au jour le jour ; pente pivotant sur le 5 ans, normalisée sur l'écart 2-30 ans ; courbure gaussienne en log-maturité centrée sur 5 ans ; choc de spread OAT réparti selon la structure par terme des écarts OAT-Bund du mois. Outil pédagogique, pas un modèle d'évaluation."
      },
      {
        "k": "Emprunt",
        "txt": ": taux fixe = swap à la durée de vie moyenne + marge ; variable projeté sur les taux à terme tirés de la courbe swap ; base 3M/6M ignorée."
      }
    ],
    "toConfirm": "taux des crédits d'équipement en Nouvelle-Calédonie au T3 2026 (annoncé par l'IEOM, non publié au 1er déc.) ; marge calédonienne d'environ 160 pb, calcul indicatif."
  }
};
