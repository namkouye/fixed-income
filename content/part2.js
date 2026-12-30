// Modules 6 à 9 — prix, yields, spreads et structure par terme.
export default [
{ n: 6, titre: "Valorisation : prix et yields", title: "Fixed-Income Bond Valuation: Prices and Yields",
e: [
 "Prix = valeur actuelle des coupons et du principal actualisés au **market discount rate** (= **required yield**).",
 "Coupon > yield → **premium** ; coupon = yield → **par** ; coupon < yield → **discount**.",
 "**Inverse effect** : yield ↑ → prix ↓. **Convexity effect** : la hausse de prix (yield ↓) dépasse la baisse (yield ↑) de même ampleur.",
 "**Coupon effect** : plus le coupon est faible, plus le prix est sensible. **Maturity effect** : en général, plus la maturité est longue, plus le prix est sensible.",
 "Entre deux dates de coupon : **full price (dirty)** = **flat price (clean)** + **accrued interest**. Les dealers cotent le flat price.",
 "**Matrix pricing** : estimer le yield d'un titre peu liquide par interpolation linéaire de yields comparables (même notation, maturités voisines)."
],
t: [
 ["Flat price (clean price)", "Prix coté, sans intérêt couru."],
 ["Full price (dirty price)", "Prix effectivement payé, intérêt couru inclus."],
 ["Accrued interest", "Part du prochain coupon acquise par le vendeur."],
 ["Premium bond", "Prix supérieur au par."],
 ["Discount bond", "Prix inférieur au par."],
 ["Pull to par", "Le prix converge vers le par à l'approche de l'échéance (yield constant)."],
 ["Matrix pricing", "Interpolation à partir d'obligations comparables."],
 ["Required yield spread", "Spread d'un nouvel émetteur au-dessus du benchmark."]
],
f: [
 ["Prix d'une obligation", "PV = Σ PMT/(1+r)^t + FV/(1+r)^N", "r = yield par période, N = nombre de périodes."],
 ["Accrued interest", "AI = (t/T) × PMT", "t = jours écoulés depuis le dernier coupon, T = jours de la période (30/360 souvent corporates, actual/actual souverains)."],
 ["Full price entre coupons", "PV full = PV (dernière date de coupon) × (1+r)^(t/T)\nFlat = Full − AI", "Valoriser en cours de période."],
 ["Interpolation linéaire", "r = r₁ + (m − m₁)/(m₂ − m₁) × (r₂ − r₁)", "Matrix pricing d'une maturité intermédiaire."]
],
u: [
 ["Calculatrice (BA II Plus)", "N = périodes, I/Y = YTM ÷ périodicité, PMT = coupon par période, FV = 100 → CPT PV (signe négatif). Semestriel : N = années × 2, I/Y = YTM/2."],
 ["Vérification rapide", "Avant de calculer, prédis : coupon vs yield → premium ou discount. Élimine les réponses incohérentes."]
],
p: [
 "Ne pas oublier de diviser yield ET coupon par la périodicité.",
 "L'**accrued interest** utilise le coupon, pas le yield.",
 "Le **full price** se calcule avec (1+r)^(t/T), pas en ajoutant AI au prix de la date précédente."
],
q: [
 ["Coupon 4 %, yield 5 %. L'obligation cote :", "Sous le par", "Au par", "Au-dessus du par", "Coupon inférieur au yield → discount."],
 ["Quel bond est le plus sensible à une variation de yield ?", "Zero-coupon 20 ans", "Coupon 8 %, 20 ans", "Coupon 8 %, 5 ans", "Faible coupon et longue maturité = sensibilité maximale."],
 ["Coupon annuel 6, 90 jours écoulés sur 360. L'accrued interest (par 100) est :", "1,50", "6,00", "4,50", "6 × 90/360 = 1,50."],
 ["Yields 3 ans 4 % et 5 ans 5 %. Par matrix pricing, le 4 ans vaut :", "4,50 %", "4,25 %", "9,00 %", "Milieu des deux maturités → milieu des yields."],
 ["2 ans, coupon annuel 5 %, YTM 5 %. Le prix est :", "100", "95,24", "105", "Coupon = yield → au par."],
 ["Pour une variation égale de ±100 bp, la variation de prix en valeur absolue d'une option-free bond est :", "Plus grande quand le yield baisse", "Plus grande quand le yield monte", "Identique dans les deux sens", "C'est la convexité."]
]},

{ n: 7, titre: "Mesures de yield et spread (taux fixe)", title: "Yield and Yield Spread Measures for Fixed-Rate Bonds",
e: [
 "Comparer des yields exige la même **periodicity** (nombre de capitalisations par an). **Semiannual bond basis** = périodicité 2.",
 "**Street convention** : ignore les week-ends/jours fériés. **True yield** : dates de paiement réelles. **Government equivalent yield** : convertit du 30/360 en actual/actual.",
 "**Yield-to-call** : yield si rappel à une date de call. **Yield-to-worst** = le plus bas des YTC et du YTM.",
 "**Option-adjusted price** = prix option-free : pour une callable, prix observé + valeur du call. Le **option-adjusted yield** en découle.",
 "**G-spread** : au-dessus d'un government bond. **I-spread** : au-dessus du taux **swap**. **Z-spread** : spread constant ajouté à chaque **spot rate**. **OAS** = Z-spread − valeur de l'option (en bp)."
],
t: [
 ["Periodicity", "Nombre de périodes de capitalisation par an."],
 ["Yield-to-worst", "Le yield le plus faible parmi YTM et tous les YTC."],
 ["Benchmark spread", "Écart de yield avec un titre de référence."],
 ["G-spread", "Yield du bond − yield souverain de même maturité (interpolé)."],
 ["I-spread (interpolated spread)", "Yield du bond − swap rate de même maturité."],
 ["Z-spread (zero-volatility spread)", "Spread constant sur toute la spot curve qui redonne le prix."],
 ["Option-adjusted spread (OAS)", "Z-spread retiré de l'effet de l'option."]
],
f: [
 ["Conversion de périodicité", "(1 + APRₘ/m)^m = (1 + APRₙ/n)^n", "Comparer des obligations aux fréquences différentes."],
 ["Current yield", "coupon annuel ÷ flat price", "Revenu seul."],
 ["Z-spread", "PV = Σ CF_t / (1 + z_t + Z)^t", "Isoler la prime crédit/liquidité sur toute la courbe."],
 ["OAS", "OAS = Z-spread − option value (bp)", "Obligations avec option : callable → OAS < Z-spread."]
],
u: [
 ["Convertir un yield", "1) Calculer le taux annuel effectif : (1 + APR/m)^m − 1. 2) Retourner à n : n × [(1+EAR)^(1/n) − 1]. Plus de périodes → APR équivalent plus faible."],
 ["Choisir le bon spread", "Obligation sans option, courbe plate → G ou I-spread suffit. Courbe pentue ou flux étalés → **Z-spread**. Obligation avec option → **OAS**."]
],
p: [
 "Le YTM suppose : détention jusqu'à l'échéance, pas de défaut, coupons réinvestis au YTM.",
 "Pour une putable bond, l'OAS est supérieur au Z-spread (l'option a une valeur négative dans la formule)."
],
q: [
 ["Un yield de 6 % en semestriel équivaut, en annuel effectif, à :", "6,09 %", "6,00 %", "5,91 %", "(1,03)² − 1 = 6,09 %."],
 ["Une callable a YTM 6 %, YTC1 5,4 %, YTC2 5,8 %. Le yield-to-worst est :", "5,4 %", "5,8 %", "6,0 %", "Le plus bas des trois."],
 ["Z-spread 180 bp, valeur du call 40 bp. L'OAS est :", "140 bp", "220 bp", "180 bp", "OAS = 180 − 40."],
 ["Le spread calculé par rapport à la courbe swap est :", "I-spread", "G-spread", "Quoted margin", "I-spread = interpolated swap spread."],
 ["Pour comparer deux bonds, l'un trimestriel et l'autre semestriel, il faut :", "Les convertir à la même periodicity", "Comparer les current yields", "Comparer les coupon rates", "Sans base commune, les yields ne sont pas comparables."]
]},

{ n: 8, titre: "Taux variable et money market", title: "Yield and Yield Spread Measures for Floating-Rate Instruments",
e: [
 "FRN : coupon = **MRR** + **quoted margin (QM)**, fixé en début de période et payé en fin (**in arrears**).",
 "**Discount margin (DM)** = marge exigée par le marché. DM = QM → prix au **par** à la date de reset ; DM > QM → **discount** ; DM < QM → **premium**.",
 "La DM change surtout avec la qualité de crédit ; le reset protège contre le risque de taux mais pas contre le risque de spread.",
 "Money market : **discount rate basis** (sur la face value, ex. T-bills US) vs **add-on rate basis** (sur le montant investi, ex. CD).",
 "Le discount rate SOUS-ESTIME le rendement réel. Le **bond equivalent yield** = add-on rate sur 365 jours."
],
t: [
 ["Quoted margin", "Spread contractuel ajouté au MRR."],
 ["Discount margin (required margin)", "Spread exigé par le marché pour coter au par."],
 ["Discount rate", "Taux exprimé par rapport à la valeur faciale."],
 ["Add-on rate", "Taux exprimé par rapport au montant investi."],
 ["Bond equivalent yield", "Add-on yield annualisé sur 365 jours."]
],
f: [
 ["Prix d'un FRN (simplifié)", "Flux = (MRR + QM) × FV / m\nActualisation à (MRR + DM) / m", "Valoriser un FRN à une date de reset."],
 ["Discount basis", "PV = FV × (1 − jours/année × DR)", "T-bills, commercial paper."],
 ["Add-on basis", "PV = FV ÷ (1 + jours/année × AOR)", "CD, repo."],
 ["AOR équivalent", "AOR = (année/jours) × (FV − PV)/PV", "Comparer : passer tout en add-on 365."]
],
u: [
 ["Comparer des money market", "1) Calculer le prix (PV) avec la convention de chaque titre (360 ou 365). 2) Recalculer l'AOR sur 365 jours. 3) Comparer."],
 ["Sens du prix d'un FRN", "Crédit dégradé → DM ↑ au-dessus de QM → prix < par. Crédit amélioré → prix > par."]
],
p: [
 "Ne jamais comparer directement un **discount rate** 360 jours avec un **add-on** 365.",
 "Dans la formule discount, on multiplie ; dans add-on, on divise."
],
q: [
 ["Un T-bill 180 jours, discount rate 5 % (base 360), face 100. Prix :", "97,50", "97,56", "95,00", "100 × (1 − 180/360 × 5 %) = 97,50."],
 ["Un FRN a QM = 80 bp et DM = 120 bp. À la date de reset il cote :", "Sous le par", "Au par", "Au-dessus du par", "Le marché exige plus que ce que paie le titre."],
 ["Par rapport au add-on yield équivalent, le discount rate est :", "Plus faible", "Plus élevé", "Égal", "Il est rapporté à la face value, plus grande que l'investissement."],
 ["La quoted margin d'un FRN :", "Est fixée à l'émission", "Change à chaque reset", "Est égale à la discount margin en permanence", "C'est le MRR qui change."],
 ["Prix 98, face 100, 180 jours, base 365. Le bond equivalent yield est environ :", "4,14 %", "4,00 %", "2,04 %", "(365/180) × (2/98) = 4,14 %."]
]},

{ n: 9, titre: "Structure par terme : spot, par, forward", title: "The Term Structure of Interest Rates: Spot, Par, and Forward Curves",
e: [
 "**Spot rate** = yield d'un zero-coupon pour une maturité donnée. Le prix **no-arbitrage** actualise chaque flux à son propre spot rate.",
 "**Par rate** = coupon (= YTM) qui fait coter au pair, déduit de la spot curve.",
 "**Forward rate** = taux fixé aujourd'hui pour un prêt futur ; notation 2y1y = prêt d'1 an dans 2 ans.",
 "Courbe **upward sloping** : forward > spot > par. Courbe **inversée** : par > spot > forward. Courbe plate : les trois égales.",
 "Le forward est le **breakeven rate** : investir long ou renouveler donne le même résultat s'il se réalise."
],
t: [
 ["Spot rate (zero rate)", "Yield d'un zero-coupon."],
 ["Spot curve", "Spot rates selon la maturité ; la courbe « pure »."],
 ["Par curve", "Coupons d'obligations au pair par maturité."],
 ["Forward rate", "Taux implicite entre deux dates futures."],
 ["Implied forward rate", "Forward déduit des spot rates."],
 ["Breakeven reinvestment rate", "Taux de réinvestissement qui égalise deux stratégies."]
],
f: [
 ["Prix avec spot rates", "PV = PMT/(1+z₁) + PMT/(1+z₂)² + … + (PMT+FV)/(1+z_N)^N", "Valeur sans arbitrage."],
 ["Par rate", "100 = PMT × Σ 1/(1+z_t)^t + 100/(1+z_N)^N", "Résoudre PMT."],
 ["Forward rate", "(1+z_A)^A × (1+f)^(B−A) = (1+z_B)^B", "f = taux de A à B (noté Ay(B−A)y)."]
],
u: [
 ["Trouver un forward", "1y1y : (1+z₂)² ÷ (1+z₁) − 1. Approximation mentale : 2 × z₂ − z₁."],
 ["Décider d'investir", "Si tu crois que les taux futurs seront INFÉRIEURS au forward implicite → investir long. Supérieurs → rester court et réinvestir."]
],
p: [
 "Les forwards ne sont pas une prévision garantie, seulement des taux d'équilibre.",
 "Attention aux périodicités : des spot rates semestriels s'utilisent en z/2 et en nombre de semestres."
],
q: [
 ["z1 = 3 %, z2 = 4 %. Le 1y1y forward est environ :", "5,01 %", "3,50 %", "4,00 %", "1,04² ÷ 1,03 − 1 = 5,01 %."],
 ["Courbe spot croissante. L'ordre correct est :", "Forward > spot > par", "Par > spot > forward", "Spot > forward > par", "Le forward tire la moyenne vers le haut ; le par est une moyenne pondérée incluant les taux courts."],
 ["2y1y désigne :", "Un taux à 1 an commençant dans 2 ans", "Un taux à 2 ans commençant dans 1 an", "Un taux spot à 3 ans", "D'abord le départ, puis la durée."],
 ["Un prix calculé avec la spot curve est dit :", "No-arbitrage price", "Flat price", "Matrix price", "Tout autre prix permettrait un arbitrage par stripping/reconstitution."],
 ["Si tu anticipes des taux futurs plus bas que les forwards, tu préfères :", "Les maturités longues", "Rouler des placements courts", "Aucune différence", "Le long verrouille un taux supérieur à ce que donnerait le renouvellement."]
]}
];
