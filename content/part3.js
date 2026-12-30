// Modules 10 à 13 — risque de taux : duration et convexity.
export default [
{ n: 10, titre: "Risque de taux et rendement", title: "Interest Rate Risk and Return",
e: [
 "Trois sources de rendement : **coupons**, **reinvestment** des coupons, **capital gain/loss** à la vente.",
 "Deux risques opposés quand les taux bougent : **price risk** (taux ↑ → prix ↓) et **reinvestment risk** (taux ↑ → réinvestissement meilleur).",
 "**Macaulay duration** = temps moyen pondéré de réception des flux ; c'est l'horizon où les deux risques se compensent.",
 "**Duration gap** = Macaulay duration − investment horizon. Gap > 0 : risque de hausse des taux ; gap < 0 : risque de baisse.",
 "Si le yield ne change pas et que la position est conservée jusqu'à l'échéance avec réinvestissement au YTM, le **horizon yield** = YTM."
],
t: [
 ["Horizon yield", "Rendement annualisé réalisé sur la période de détention."],
 ["Carrying value", "Prix sur la trajectoire à yield constant."],
 ["Reinvestment risk", "Risque de réinvestir les coupons à un taux plus faible."],
 ["Price risk", "Risque de baisse de prix si les taux montent."],
 ["Macaulay duration", "Maturité moyenne pondérée par la valeur actuelle des flux."],
 ["Duration gap", "Macaulay duration moins horizon d'investissement."],
 ["Immunization", "Aligner la duration sur l'horizon pour verrouiller un rendement."]
],
f: [
 ["Horizon yield", "r = (Total return ÷ PV₀)^(1/T) − 1\nTotal return = coupons réinvestis + prix de vente (ou FV)", "Mesurer le rendement réellement obtenu."],
 ["Valeur future des coupons", "FV = PMT × [(1+i)^n − 1] / i", "Coupons réinvestis au taux i."],
 ["Duration gap", "gap = MacDur − horizon", "Savoir quel risque domine."]
],
u: [
 ["Calculer un horizon yield", "1) FV des coupons au nouveau taux. 2) Prix de vente : revaloriser le titre restant au nouveau yield. 3) Additionner, diviser par le prix d'achat, puissance 1/T."],
 ["Lire le duration gap", "Horizon court (< MacDur) → tu crains une hausse des taux. Horizon long (> MacDur) → tu crains une baisse."]
],
p: [
 "L'immunisation suppose un choc unique et parallèle, avant le premier coupon ; elle doit être rééquilibrée.",
 "Le gain en capital se mesure par rapport à la **carrying value**, pas au prix d'achat."
],
q: [
 ["MacDur 7 ans, horizon 4 ans. Le duration gap est :", "+3, risque dominant : hausse des taux", "−3, risque dominant : baisse des taux", "+3, risque dominant : baisse des taux", "Gap positif → price risk domine."],
 ["Une hausse immédiate des taux, horizon très long, conservation jusqu'à l'échéance :", "Augmente le horizon yield", "Diminue le horizon yield", "Ne change rien", "Pas de vente avant l'échéance ; seul le réinvestissement joue, favorablement."],
 ["Les deux risques de taux se compensent quand l'horizon égale :", "La Macaulay duration", "La maturité", "La modified duration", "C'est la propriété clé de la MacDur."],
 ["La Macaulay duration d'un zero-coupon à 8 ans est :", "8", "Inférieure à 8", "Supérieure à 8", "Un seul flux, à l'échéance."],
 ["Laquelle n'est PAS une source de rendement obligataire ?", "Les dividendes", "Le réinvestissement des coupons", "Le gain ou la perte à la vente", "Une obligation ne verse pas de dividendes."]
]},

{ n: 11, titre: "Duration basée sur le yield", title: "Yield-Based Bond Duration Measures and Properties",
e: [
 "**Modified duration** = MacDur ÷ (1 + r) ; estime %ΔPrix pour une variation de yield.",
 "**Money duration** = ModDur × full price ; variation en unités monétaires. **PVBP** = variation de prix pour 1 bp.",
 "Sans les formules exactes : **approximate modified duration** par choc de yield à la hausse et à la baisse.",
 "La duration AUGMENTE quand : coupon ↓, yield ↓, maturité ↑ (en général). Exception : certains **discount bonds** à très longue maturité.",
 "**FRN** et money market : la duration est liée au temps restant jusqu'au prochain reset.",
 "Entre deux coupons, la MacDur diminue au fil des jours puis remonte au paiement (profil en dents de scie)."
],
t: [
 ["Modified duration", "Sensibilité en % du prix à 1 (100 %) de variation de yield."],
 ["Money duration (dollar duration)", "Variation monétaire du prix pour une variation de yield."],
 ["PVBP (price value of a basis point)", "Variation de prix pour ±1 bp."],
 ["Basis point", "0,01 % = 0,0001."],
 ["Perpetuity", "Flux sans échéance ; MacDur = (1+r)/r."]
],
f: [
 ["Modified duration", "ModDur = MacDur / (1 + r)", "r = yield PAR PÉRIODE ; puis annualiser."],
 ["Variation de prix", "%ΔPV ≈ − AnnModDur × Δyield", "Estimation linéaire."],
 ["Approximate ModDur", "(PV− − PV+) / (2 × Δy × PV0)", "PV− = prix quand le yield baisse."],
 ["Approximate MacDur", "ApproxModDur × (1 + r)", ""],
 ["Money duration", "MoneyDur = AnnModDur × PV full\nΔPV ≈ −MoneyDur × Δy", "Perte ou gain en euros/dollars."],
 ["PVBP", "(PV− − PV+) / 2  (choc de 1 bp)", "Couverture et risque."],
 ["Perpetuity MacDur", "(1 + r) / r", ""]
],
u: [
 ["Estimer une perte", "%ΔPV = −ModDur × Δy. Ex. ModDur 6, +50 bp → −3 %. Multiplier par la valeur de la position."],
 ["Classer des durations", "Sans calcul : longue maturité > faible coupon > faible yield → duration la plus élevée."]
],
p: [
 "Δy en décimal : 50 bp = 0,005.",
 "La money duration se calcule sur le **full price** et la taille de position, pas sur le par.",
 "Semestriel : diviser la duration en périodes par 2 pour l'annualiser."
],
q: [
 ["ModDur 8, yield +25 bp. Variation de prix estimée :", "−2,00 %", "−0,20 %", "+2,00 %", "−8 × 0,0025 = −2 %."],
 ["MacDur 5,25, yield annuel 5 %. La ModDur est :", "5,00", "5,51", "5,25", "5,25 ÷ 1,05 = 5."],
 ["Position valant 2 000 000, ModDur 4. Money duration :", "8 000 000", "500 000", "2 000 004", "4 × 2 000 000."],
 ["Toutes choses égales, une hausse du coupon :", "Diminue la duration", "Augmente la duration", "Ne change rien", "Plus de poids sur les flux proches."],
 ["PV+ = 98, PV− = 102, PV0 = 100, Δy = 0,005. ApproxModDur :", "4", "8", "2", "(102 − 98) ÷ (2 × 0,005 × 100) = 4."],
 ["MacDur d'une perpétuité à yield 5 % :", "21", "20", "5", "(1,05)/0,05 = 21."]
]},

{ n: 12, titre: "Convexity et duration de portefeuille", title: "Yield-Based Bond Convexity and Portfolio Properties",
e: [
 "La duration est la pente ; la **convexity** mesure la courbure et corrige l'estimation.",
 "%ΔPV ≈ −ModDur × Δy + ½ × Convexity × Δy². La correction de convexity est toujours POSITIVE pour une option-free bond.",
 "Plus de convexity = meilleur : plus de gain quand les yields baissent, moins de perte quand ils montent.",
 "Convexity ↑ quand maturité ↑, coupon ↓, yield ↓ ; à duration égale, plus les flux sont dispersés, plus la convexity est élevée.",
 "Portefeuille : duration et convexity = **moyennes pondérées par la valeur de marché**. Limite : suppose un **parallel shift** de la courbe."
],
t: [
 ["Convexity", "Effet de second ordre du yield sur le prix."],
 ["Money convexity", "Convexity × full price."],
 ["Weighted average", "Pondération par les valeurs de marché (full price)."],
 ["Cash flow yield", "IRR des flux agrégés du portefeuille (méthode théorique, peu utilisée)."],
 ["Parallel shift", "Tous les yields bougent de la même quantité."]
],
f: [
 ["Approximate convexity", "(PV− + PV+ − 2 × PV0) / (Δy² × PV0)", "Avec les prix choqués."],
 ["Variation de prix complète", "%ΔPV ≈ (−ModDur × Δy) + (½ × Conv × Δy²)", "Chocs importants."],
 ["Portefeuille", "Dur_p = Σ wᵢ × Durᵢ", "wᵢ = poids en valeur de marché."]
],
u: [
 ["Estimer un gros choc", "1) Terme duration. 2) Terme convexity ½ × C × Δy². 3) Additionner (le 2e est positif même si Δy < 0)."],
 ["Limiter les erreurs", "Vérifie l'ordre de grandeur : le terme de convexity doit rester petit devant le terme duration."]
],
p: [
 "Ne pas oublier le **½**.",
 "Poids en **market value**, jamais en par value."
],
q: [
 ["ModDur 7, convexity 60, yield +100 bp. %ΔPV ≈", "−6,70 %", "−7,30 %", "−6,40 %", "−7 % + ½ × 60 × 0,0001 = −6,70 %."],
 ["Même bond, yield −100 bp. %ΔPV ≈", "+7,30 %", "+6,70 %", "+7,60 %", "+7 % + 0,30 %."],
 ["À duration et yield égaux, l'investisseur préfère :", "La convexity la plus élevée", "La convexity la plus faible", "Cela n'a pas d'effet", "Elle améliore le résultat dans les deux sens."],
 ["Deux positions : 40 % duration 3, 60 % duration 8. Duration du portefeuille :", "6,0", "5,5", "5,0", "0,4×3 + 0,6×8 = 6."],
 ["La principale limite de la duration moyenne d'un portefeuille :", "Elle suppose un parallel shift", "Elle ignore les coupons", "Elle n'existe que pour les zero-coupons", "Les mouvements de courbe réels ne sont pas parallèles."]
]},

{ n: 13, titre: "Duration effective, key rate, empirique", title: "Curve-Based and Empirical Fixed-Income Risk Measures",
e: [
 "Obligations avec option (flux incertains) : pas de YTM fiable → **effective duration** et **effective convexity**, basées sur un choc de la **benchmark curve**.",
 "**Callable** : quand les taux baissent, le prix est plafonné → duration réduite et **negative convexity** possible.",
 "**Putable** : le put crée un plancher ; convexity toujours positive, duration réduite quand les taux montent.",
 "**Key rate duration** : sensibilité à un seul point de la courbe → risque de **shaping** (mouvements non parallèles). Leur somme = effective duration.",
 "**Analytical duration** : formules. **Empirical duration** : estimée statistiquement sur données historiques ; utile quand taux et spreads bougent en sens opposés (crises, crédit risqué)."
],
t: [
 ["Effective duration", "Sensibilité à un déplacement parallèle de la courbe benchmark."],
 ["Effective convexity", "Courbure correspondante."],
 ["Negative convexity", "Le prix monte moins qu'il ne baisse ; typique des callable et MBS."],
 ["Key rate duration (partial duration)", "Sensibilité à un taux d'une maturité précise."],
 ["Shaping risk", "Risque lié à un changement de forme de la courbe."],
 ["Empirical duration", "Duration estimée par régression sur l'historique."]
],
f: [
 ["Effective duration", "(PV− − PV+) / (2 × ΔCurve × PV0)", "PV issus d'un modèle de valorisation d'options."],
 ["Effective convexity", "(PV− + PV+ − 2 PV0) / (ΔCurve² × PV0)", ""],
 ["Variation de prix", "%ΔPV ≈ −EffDur × ΔCurve + ½ EffCon × ΔCurve²", ""]
],
u: [
 ["Quelle duration utiliser ?", "Option ou prépaiement → **effective**. Scénario de pentification/aplatissement → **key rate**. Corporate high yield en période de stress → **empirical** (souvent plus faible que l'analytique)."],
 ["Scénario key rate", "%ΔPV ≈ −Σ (KeyRateDurᵢ × Δrᵢ), maturité par maturité."]
],
p: [
 "Ne pas utiliser la modified duration pour un MBS ou une callable.",
 "Pour un government bond, analytique ≈ empirique ; l'écart apparaît avec le risque de crédit."
],
q: [
 ["Pour une callable bond, la mesure de risque adaptée est :", "Effective duration", "Macaulay duration", "Modified duration", "Les flux dépendent de l'exercice de l'option."],
 ["La negative convexity est typique :", "D'une callable quand les taux sont bas", "D'une putable quand les taux sont élevés", "D'un zero-coupon", "Le prix est plafonné vers le call price."],
 ["Pour mesurer l'effet d'une pentification de la courbe :", "Key rate durations", "Une seule effective duration", "La money convexity", "Elles isolent chaque maturité."],
 ["Pour un high yield en crise, la duration empirique est généralement :", "Plus faible que l'analytique", "Plus élevée que l'analytique", "Identique", "Les taux souverains baissent pendant que les spreads s'écartent : effets opposés."],
 ["La somme des key rate durations égale :", "L'effective duration", "La convexity", "La maturité", "Choquer tous les points revient à un parallel shift."]
]}
];
