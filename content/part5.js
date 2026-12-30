// Modules 17 à 19 — titrisation, ABS et MBS.
export default [
{ n: 17, titre: "Titrisation", title: "Fixed-Income Securitization",
e: [
 "**Securitization** : transformer des actifs illiquides (prêts, créances) en titres négociables.",
 "Parties : **originator/seller** (crée et cède les prêts) → **SPE/SPV** (achète les actifs, émet les **ABS**) ; **servicer** (collecte), **trustee** (protège les investisseurs).",
 "La **true sale** à une SPE **bankruptcy remote** isole les actifs : ils ne reviennent pas aux créanciers de l'originator.",
 "Bénéfices : financement moins cher et capital libéré (originator), accès à de nouvelles expositions (investisseurs), liquidité et offre de crédit (économie).",
 "Risques : cash flow incertain, **prepayment**, crédit du collatéral, complexité."
],
t: [
 ["Securitization", "Émission de titres adossés à un pool d'actifs."],
 ["SPE (special purpose entity)", "Entité juridique distincte détenant le collatéral."],
 ["Originator", "Institution qui a accordé les prêts."],
 ["Servicer", "Encaisse les paiements et gère les impayés."],
 ["Trustee", "Gardien des intérêts des investisseurs."],
 ["Bankruptcy remote", "La faillite de l'originator n'affecte pas la SPE."],
 ["True sale", "Cession juridique réelle des actifs."],
 ["Collateral pool", "Ensemble des actifs qui génèrent les flux."]
],
f: [],
u: [
 ["Suivre le flux", "Emprunteurs → **servicer** → **SPE** → **waterfall** → détenteurs de tranches."],
 ["Pourquoi l'ABS peut être mieux noté que l'originator ?", "Parce que les actifs sont isolés dans la SPE et protégés par des rehaussements de crédit."]
],
p: [
 "Le **servicer** est souvent l'originator lui-même, mais le rôle est distinct.",
 "Sans true sale, l'isolement du risque n'est pas assuré."
],
q: [
 ["Qui détient légalement les actifs titrisés ?", "La SPE", "L'originator", "Le servicer", "La SPE les achète et émet les titres."],
 ["Le rôle du servicer est :", "Collecter les paiements des emprunteurs", "Noter les tranches", "Garantir le capital", "Il gère les prêts au quotidien."],
 ["Bankruptcy remoteness signifie :", "La faillite de l'originator ne touche pas les actifs de la SPE", "La SPE ne peut pas subir de pertes", "Les investisseurs ont un recours illimité contre l'originator", "Elle protège contre la faillite, pas contre les défauts du pool."],
 ["Un bénéfice pour la banque originator :", "Libérer du capital pour de nouveaux prêts", "Conserver tout le risque de crédit", "Augmenter l'illiquidité de son bilan", "Les actifs sortent du bilan contre du cash."],
 ["Le gardien des droits des investisseurs est :", "Le trustee", "Le servicer", "L'originator", "Il surveille le respect des engagements."]
]},

{ n: 18, titre: "ABS : instruments et marché", title: "Asset-Backed Security (ABS) Instrument and Market Features",
e: [
 "**Covered bond** : dette de la banque, adossée à un **cover pool** qui reste au bilan → **dual recourse** (émetteur + pool), pool dynamique, généralement sans tranches.",
 "Cover pools : remplacement des actifs défaillants ; structures **hard bullet**, **soft bullet**, **conditional pass-through**.",
 "**Internal credit enhancement** : **subordination** (tranching), **overcollateralization**, **excess spread** / réserves. **External** : garanties, lettres de crédit.",
 "ABS **amortizing** (prêts auto) : le principal revient progressivement. **Non-amortizing** (cartes de crédit) : **lockout/revolving period** puis **amortization period**.",
 "**CDO/CLO** : adossés à de la dette (surtout **leveraged loans**) ; un **collateral manager** actif ; tranches senior, mezzanine, equity."
],
t: [
 ["Covered bond", "Obligation à double recours avec actifs cantonnés au bilan."],
 ["Dual recourse", "Recours sur l'émetteur ET sur le cover pool."],
 ["Subordination", "Les tranches juniors absorbent les pertes en premier."],
 ["Overcollateralization", "Valeur du collatéral supérieure aux titres émis."],
 ["Excess spread", "Intérêts du pool excédant les coupons et frais, gardés en réserve."],
 ["Lockout period", "Le principal encaissé est réinvesti au lieu d'être distribué."],
 ["Early amortization", "Clause qui accélère le remboursement si la qualité se dégrade."],
 ["CLO", "CDO adossé à des leveraged loans."],
 ["Solar ABS", "ABS adossé à des prêts de panneaux solaires."]
],
f: [
 ["Overcollateralization", "(collateral value − titres émis) ÷ titres émis (ou ÷ collateral)", "Coussin avant toute perte pour les investisseurs."],
 ["Allocation des pertes", "Equity → mezzanine → senior", "Pertes de bas en haut ; flux de haut en bas."]
],
u: [
 ["Répartir une perte", "1) Absorber avec l'OC. 2) Puis la tranche la plus junior jusqu'à épuisement. 3) Puis la suivante."],
 ["Covered bond vs ABS", "Actifs restent au bilan et double recours → **covered bond**. Actifs vendus à une SPE, recours limité au pool → **ABS**."]
],
p: [
 "Les covered bonds ont souvent un spread plus faible qu'un ABS comparable.",
 "La période de lockout réduit le risque de prépaiement pour l'investisseur.",
 "Dans un CDO, le gestionnaire peut acheter et vendre le collatéral."
],
q: [
 ["Pool 105, titres émis : senior 80, junior 20. Une perte de 12 touche :", "La junior de 7", "La senior de 12", "La junior de 12", "L'OC de 5 absorbe d'abord ; 7 restent pour la junior."],
 ["La caractéristique propre du covered bond est :", "Dual recourse", "Actifs cédés à une SPE", "Absence totale de collatéral", "Recours sur la banque puis sur le pool."],
 ["Pendant la lockout period d'un ABS de cartes de crédit, le principal remboursé est :", "Réinvesti dans de nouvelles créances", "Distribué aux investisseurs", "Conservé par le servicer comme frais", "La taille du pool est maintenue."],
 ["Lequel est un external credit enhancement ?", "Une lettre de crédit bancaire", "La subordination", "L'excess spread", "Il vient d'un tiers."],
 ["Un CLO est principalement adossé à :", "Des leveraged loans", "Des mortgages résidentiels", "Des obligations souveraines", "Collateralized loan obligation."]
]},

{ n: 19, titre: "MBS", title: "Mortgage-Backed Security (MBS) Instrument and Market Features",
e: [
 "**Prepayment risk** = **contraction risk** (taux ↓ → remboursements accélérés, maturité raccourcie) + **extension risk** (taux ↑ → ralentissement, maturité allongée).",
 "Mesures : **SMM** (mensuel) et **CPR** (annualisé). Le benchmark **PSA** : 100 PSA = CPR 0,2 % le mois 1, +0,2 %/mois jusqu'à 6 % au mois 30, puis constant.",
 "Ratios de prêt : **LTV** (bas = mieux pour le prêteur) et **DTI** (bas = mieux). **Recourse** vs **non-recourse** loans.",
 "**Agency RMBS** (garanties publiques/quasi publiques) vs **non-agency** (rehaussement de crédit nécessaire). **Pass-through** : flux répartis au prorata ; **WAC**, **WAM** ; pass-through rate < WAC (frais).",
 "**CMO** : tranches. **Sequential-pay** : la tranche courte reçoit tout le principal d'abord. **PAC** : calendrier stable protégé par les **support (companion)** tranches. **Z-tranche** : intérêts capitalisés au début.",
 "**CMBS** : prêts commerciaux **non-recourse**, ratios **DSC** et **LTV**, **call protection** (lockout, **defeasance**, pénalités), **balloon risk**."
],
t: [
 ["Contraction risk", "Remboursements plus rapides quand les taux baissent."],
 ["Extension risk", "Remboursements plus lents quand les taux montent."],
 ["SMM (single monthly mortality)", "Taux de prépaiement mensuel."],
 ["CPR (conditional prepayment rate)", "Taux de prépaiement annualisé."],
 ["LTV (loan-to-value)", "Prêt ÷ valeur du bien."],
 ["DTI (debt-to-income)", "Service de la dette ÷ revenu brut."],
 ["Mortgage pass-through", "Titre distribuant les flux du pool au prorata."],
 ["PAC tranche", "Planned amortization class : calendrier protégé."],
 ["Support tranche", "Absorbe la variabilité des prépaiements."],
 ["Defeasance", "L'emprunteur remplace le collatéral par des titres d'État reproduisant les flux."],
 ["Balloon risk", "Risque de ne pas refinancer le solde final (forme d'extension risk)."]
],
f: [
 ["SMM", "prepayment du mois ÷ (solde début de mois − principal programmé)", ""],
 ["CPR", "CPR = 1 − (1 − SMM)^12", "Annualiser."],
 ["LTV", "loan amount ÷ property value", "Risque de perte."],
 ["DTI", "monthly debt payments ÷ monthly gross income", "Capacité de l'emprunteur."],
 ["DSC (commercial)", "NOI ÷ debt service", "> 1 nécessaire."]
],
u: [
 ["Choisir une tranche", "Peur de l'allongement → tranche courte. Peur de la contraction → tranche longue. Veut de la prévisibilité → **PAC**. Cherche du yield et accepte l'incertitude → **support**."],
 ["Scénario de taux", "Taux ↓ → prépaiements ↑ → contraction (negative convexity). Taux ↑ → prépaiements ↓ → extension."]
],
p: [
 "Le tranching redistribue le prepayment risk, il ne le supprime pas.",
 "La protection PAC disparaît si les support tranches sont épuisées.",
 "CPR n'est pas 12 × SMM."
],
q: [
 ["Les taux baissent fortement. L'investisseur en pass-through subit surtout :", "Contraction risk", "Extension risk", "Currency risk", "Les emprunteurs se refinancent."],
 ["SMM = 1 %. Le CPR est environ :", "11,4 %", "12,0 %", "1,0 %", "1 − 0,99^12 = 11,36 %."],
 ["100 PSA au mois 15 correspond à un CPR de :", "3 %", "6 %", "15 %", "0,2 % × 15."],
 ["Prêt 240 000 sur un bien de 300 000. LTV :", "80 %", "125 %", "20 %", "240 ÷ 300."],
 ["Quelle tranche offre le calendrier le plus prévisible ?", "PAC", "Support", "Z-tranche", "Sa stabilité vient des support tranches."],
 ["La pass-through rate par rapport à la WAC est :", "Inférieure", "Supérieure", "Égale", "Les frais de servicing et de garantie sont déduits."]
]}
];
