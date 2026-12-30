// Modules 14 à 16 — risque et analyse de crédit.
export default [
{ n: 14, titre: "Risque de crédit", title: "Credit Risk",
e: [
 "**Expected loss** = **probability of default (POD)** × **loss given default (LGD)**. LGD = **expected exposure** × (1 − **recovery rate**).",
 "**Credit spread** ≈ POD × LGD (en %) : si le spread dépasse la perte attendue, l'investisseur est rémunéré pour le risque.",
 "Les **5 Cs** : **capacity, capital, collateral, covenants, character** ; plus conditions, country, currency côté macro.",
 "**Ratings** (S&P/Fitch AAA→D ; Moody's Aaa→C) : utiles mais limités — en retard sur le marché, risques difficiles à prévoir, split ratings, erreurs possibles.",
 "Spreads s'écartent en récession, quand la liquidité se raréfie ou quand l'émetteur se détériore. High yield bouge plus que investment grade.",
 "Risques associés : **default**, **downgrade/credit migration**, **spread**, **market liquidity** risk."
],
t: [
 ["Probability of default (POD)", "Probabilité que l'émetteur manque à ses paiements sur une période."],
 ["Loss given default (LGD)", "Montant perdu en cas de défaut."],
 ["Recovery rate", "Part récupérée après défaut."],
 ["Loss severity", "1 − recovery rate."],
 ["Expected exposure", "Montant à risque au moment du défaut (moins la garantie)."],
 ["Credit migration risk", "Risque de dégradation de la notation."],
 ["Spread risk", "Risque d'élargissement du credit spread."],
 ["Market liquidity risk", "Risque de vendre à un prix dégradé ; bid–offer large."],
 ["Cross-default clause", "Propage le défaut à l'ensemble des dettes."]
],
f: [
 ["Expected loss", "EL = POD × LGD = POD × EE × (1 − RR)", "Comparer au spread."],
 ["Spread d'équilibre approximatif", "Credit spread ≈ POD × (1 − RR)", "Annuel ; sens du « est-on bien payé ? »."],
 ["Impact d'un changement de spread", "%ΔPV ≈ −ModDur × ΔSpread + ½ Conv × ΔSpread²", "Downgrade ou stress."],
 ["Liquidity spread", "Yield (bid) − yield (offer)", "Décomposer le spread : liquidité vs crédit."]
],
u: [
 ["Décider si le spread suffit", "Calcule POD × (1 − RR). Spread > EL → rémunération excédentaire ; spread < EL → insuffisant."],
 ["Effet d'un downgrade", "Appliquer l'élargissement de spread avec la duration (et convexity). Long duration = perte plus forte."]
],
p: [
 "POD annualisée : sur plusieurs années, le risque cumulé augmente.",
 "Recovery rate dépend surtout du rang et de la garantie, pas de la POD.",
 "Les notations sont un point de départ, pas une analyse."
],
q: [
 ["POD 2 %, recovery rate 40 %. Perte attendue en % :", "1,2 %", "0,8 %", "2,0 %", "2 % × (1 − 40 %) = 1,2 %."],
 ["Spread 300 bp, POD 4 %, RR 50 %. L'investisseur est :", "Bien rémunéré (EL = 200 bp)", "Sous-rémunéré", "Exactement à l'équilibre", "EL = 4 % × 50 % = 2 % < 3 %."],
 ["ModDur 5, spread +60 bp (sans convexity). Variation :", "−3,0 %", "−0,3 %", "+3,0 %", "−5 × 0,006."],
 ["Lequel fait partie des 5 Cs ?", "Capacity", "Convexity", "Coupon", "Capacity = capacité à payer à partir des flux."],
 ["En récession, les spreads high yield par rapport à investment grade :", "S'écartent davantage", "S'écartent moins", "Se resserrent", "Le crédit fragile est plus sensible au cycle."]
]},

{ n: 15, titre: "Analyse de crédit : États", title: "Credit Analysis for Government Issuers",
e: [
 "Facteurs **qualitatifs** : institutions et politique, **fiscal flexibility**, **monetary effectiveness**, **economic flexibility**, **external status** (monnaie de réserve).",
 "Facteurs **quantitatifs** : **fiscal strength** (dette/PIB, dette/recettes, intérêts/recettes), **economic growth and stability** (PIB par habitant, taille, volatilité), **external stability** (réserves, dette externe).",
 "La **willingness to pay** compte autant que la **ability to pay** : **sovereign immunity** empêche de saisir facilement un État.",
 "Signaux favorables : banque centrale indépendante, monnaie de réserve, économie diversifiée, institutions solides.",
 "Non-souverains : **agencies** souvent proches du souverain ; **GO bonds** (base fiscale) ; **revenue bonds** (analyse du projet, **DSCR**)."
],
t: [
 ["Sovereign immunity", "Protection juridique d'un État contre les poursuites des créanciers."],
 ["Fiscal flexibility", "Capacité à augmenter les recettes ou couper les dépenses."],
 ["Monetary effectiveness", "Capacité de la banque centrale à stabiliser (indépendance, crédibilité)."],
 ["Reserve currency", "Monnaie détenue largement par les banques centrales."],
 ["Debt service coverage ratio (DSCR)", "Revenus nets disponibles ÷ service de la dette."],
 ["Contingent liabilities", "Engagements potentiels (retraites, garanties, banques à sauver)."]
],
f: [
 ["Dette / PIB", "government debt ÷ GDP", "Charge de la dette : plus bas = mieux."],
 ["Intérêts / recettes", "interest payments ÷ government revenue", "Capacité à payer."],
 ["Dette / recettes", "debt ÷ revenue", ""],
 ["DSCR", "net revenues ÷ debt service", "> 1 indispensable ; plus élevé = mieux."]
],
u: [
 ["Comparer deux pays", "Regarde d'abord dette/PIB et intérêts/recettes (plus bas = mieux), puis institutions, monnaie et dépendance externe."]
],
p: [
 "Un faible dette/PIB ne suffit pas si les institutions sont faibles ou la dette en devise étrangère.",
 "Un État qui émet dans sa propre monnaie peut créer de la monnaie, avec un risque d'inflation."
],
q: [
 ["Qu'est-ce qui distingue le crédit souverain ?", "La willingness to pay est essentielle", "Il n'y a jamais de défaut", "Les créanciers saisissent facilement les actifs", "L'immunité souveraine limite les recours."],
 ["Toutes choses égales, un ratio intérêts/recettes plus faible indique :", "Une meilleure qualité de crédit", "Une moins bonne qualité", "Aucune information", "Moins de recettes absorbées par les intérêts."],
 ["La monetary effectiveness est renforcée par :", "Une banque centrale indépendante et crédible", "Une dette en devise étrangère", "Des contrôles de capitaux stricts", "Elle peut agir sans pression politique."],
 ["Les revenue bonds s'analysent surtout avec :", "La couverture du service de la dette par les revenus du projet", "La dette/PIB nationale", "Le conversion ratio", "Le remboursement vient du projet."],
 ["Un pays dont la monnaie est une reserve currency :", "Supporte généralement une dette plus élevée", "A automatiquement la notation AAA", "Ne peut pas avoir de déficit", "La demande étrangère de ses titres est soutenue."]
]},

{ n: 16, titre: "Analyse de crédit : entreprises", title: "Credit Analysis for Corporate Issuers",
e: [
 "**Qualitatif** : **business model**, industrie, concurrence, stratégie, gouvernance (traitement des créanciers, comptabilité agressive).",
 "**Quantitatif** : **profitability** (EBIT margin), **coverage** (EBIT/interest), **leverage** (debt/EBITDA, RCF/net debt).",
 "Meilleur crédit : marge ↑, couverture ↑, leverage ↓, RCF/dette ↑.",
 "Priorité : first lien > senior secured > junior secured > senior unsecured > senior subordinated > subordinated > equity.",
 "**Issuer rating** = généralement la dette senior unsecured ; **issue rating** ajusté par **notching** selon le rang (**structural/contractual subordination**).",
 "La priorité théorique n'est pas toujours respectée en faillite (négociations)."
],
t: [
 ["EBIT margin", "Résultat d'exploitation ÷ revenus."],
 ["Interest coverage", "EBIT ÷ charge d'intérêts."],
 ["Leverage ratio", "Debt ÷ EBITDA."],
 ["RCF (retained cash flow)", "Cash flow opérationnel après dividendes."],
 ["Seniority ranking", "Ordre de priorité de remboursement."],
 ["Notching", "Ajustement de la notation d'une émission par rapport à l'émetteur."],
 ["Structural subordination", "Les créanciers de la holding passent après ceux des filiales."],
 ["Loss severity", "Part perdue après défaut, plus forte pour la dette junior."]
],
f: [
 ["EBIT margin", "EBIT ÷ revenue", "Rentabilité : ↑ mieux."],
 ["Interest coverage", "EBIT ÷ interest expense", "↑ mieux."],
 ["Leverage", "debt ÷ EBITDA", "↓ mieux."],
 ["RCF / net debt", "RCF ÷ (debt − cash)", "↑ mieux."]
],
u: [
 ["Comparer deux émetteurs", "Calcule les trois familles (profitability, coverage, leverage) puis regarde la tendance et le secteur. Vérifie le sens de chaque ratio avant de conclure."],
 ["Répartir en cas de défaut", "Servir les créances par rang ; à rang égal (**pari passu**), au prorata, quelle que soit la maturité."]
],
p: [
 "Pour le leverage, plus BAS est meilleur ; pour la coverage, plus HAUT.",
 "La **maturité** ne change pas le rang en faillite.",
 "Le notching est plus important pour les notations basses."
],
q: [
 ["Debt 600, EBITDA 150, EBIT 120, intérêts 30. Coverage EBIT/interest :", "4,0×", "5,0×", "0,25×", "120 ÷ 30."],
 ["Debt 600, EBITDA 150. Leverage :", "4,0×", "0,25×", "5,0×", "600 ÷ 150."],
 ["Quel profil a le meilleur crédit ?", "Coverage élevée et debt/EBITDA faible", "Coverage faible et debt/EBITDA élevé", "Marge faible et leverage élevé", "Capacité de paiement forte, endettement modéré."],
 ["Deux dettes senior unsecured, l'une à 2 ans, l'autre à 20 ans, en faillite :", "Elles sont pari passu", "Celle à 2 ans est prioritaire", "Celle à 20 ans est prioritaire", "Le rang ne dépend pas de la maturité."],
 ["Une holding émet de la dette alors que les actifs sont dans des filiales endettées. C'est :", "Structural subordination", "Contractual seniority", "Negative pledge", "Les filiales servent d'abord leurs propres créanciers."]
]}
];
