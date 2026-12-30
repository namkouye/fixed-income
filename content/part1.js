// Modules 1 à 5 — contenu original rédigé pour la révision.
// t: [terme EN, définition FR] · f: [nom, formule, quand l'utiliser]
// u: [situation, comment faire] · q: [question, BONNE réponse, faux, faux, explication]
export default [
{ n: 1, titre: "Caractéristiques d'un instrument obligataire", title: "Fixed-Income Instrument Features",
e: [
 "Une **bond** est un prêt négociable : l'**issuer** (emprunteur) promet à l'**investor** des intérêts (**coupons**) et le remboursement du **principal** (= **par value** / **face value**) à l'échéance (**maturity**).",
 "Cinq caractéristiques à identifier en premier : **issuer**, **maturity**, **principal**, **coupon rate and frequency**, **seniority**.",
 "**Tenor** = temps restant jusqu'à l'échéance. À l'émission : **money market** si ≤ 1 an, **capital market** au-delà.",
 "**Senior debt** est remboursée avant **junior (subordinated) debt**. Une dette **secured** s'appuie sur un actif précis, une dette **unsecured** seulement sur les cash flows généraux.",
 "La **bond indenture** est le contrat : droits, obligations, sources de remboursement, **collateral**, **covenants**.",
 "**Affirmative covenants** = ce que l'émetteur DOIT faire ; **negative covenants** = ce qu'il NE PEUT PAS faire (restrictions coûteuses)."
],
t: [
 ["Issuer", "Entité qui emprunte : gouvernement, entreprise, SPE, organisme supranational."],
 ["Tenor", "Durée restant à courir jusqu'à l'échéance."],
 ["Coupon rate", "Taux appliqué au principal pour calculer les intérêts contractuels."],
 ["Yield-to-maturity (YTM)", "Taux d'actualisation unique qui égalise le prix et la valeur actuelle des flux promis."],
 ["Current yield", "Coupon annuel divisé par le prix actuel."],
 ["Yield curve", "Yields d'émetteurs comparables selon la maturité."],
 ["Bond indenture", "Contrat juridique décrivant les termes de l'obligation."],
 ["Collateral", "Actifs ou garanties donnant aux prêteurs une source de remboursement supplémentaire."],
 ["Negative pledge", "Covenant interdisant de donner à d'autres prêteurs une priorité sur les mêmes actifs."],
 ["Cross-default", "Un défaut sur une autre dette entraîne le défaut sur celle-ci."],
 ["Pari passu", "Traitement à égalité de rang entre dettes."]
],
f: [
 ["Coupon périodique", "Coupon = (coupon rate ÷ périodes par an) × par value", "Pour déterminer chaque flux d'intérêt."],
 ["Current yield", "Current yield = coupon annuel ÷ bond price", "Mesure de revenu immédiat ; ignore le gain ou la perte jusqu'au remboursement."]
],
u: [
 ["On te donne un coupon annuel, semestriel et un prix", "Flux par période = taux ÷ 2 × par. **Current yield** = flux ANNUEL total ÷ prix (jamais le coupon semestriel seul)."],
 ["Classer un covenant", "Verbe d'obligation courante (publier les comptes, payer les impôts, assurer les actifs) → **affirmative**. Interdiction ou limite (dette, dividendes, cessions d'actifs, fusions) → **negative**."]
],
p: [
 "**Coupon rate** (contractuel, fixe) ≠ **yield** (dépend du prix de marché).",
 "Les **negative covenants** protègent les créanciers mais limitent la flexibilité de l'émetteur.",
 "Un **zero-coupon bond** a un coupon nul : son rendement vient uniquement de la décote."
],
q: [
 ["Une obligation de par 100, coupon 6 % semestriel, cote 96. Son current yield est :", "6,25 %", "3,13 %", "6,00 %", "Coupon annuel 6 ÷ prix 96 = 6,25 %."],
 ["Lequel est un negative covenant ?", "Limiter le montant de dette supplémentaire", "Publier des états financiers audités", "Payer ses impôts à temps", "Une limite d'endettement restreint l'émetteur ; les deux autres sont des obligations courantes (affirmative)."],
 ["Une clause selon laquelle un défaut sur une autre dette déclenche un défaut sur cette obligation est :", "Cross-default", "Pari passu", "Negative pledge", "Cross-default. Pari passu = égalité de rang ; negative pledge = pas de priorité donnée à d'autres sur les actifs."],
 ["Un émetteur est en difficulté. Quelle dette est généralement remboursée en premier ?", "Senior secured", "Senior unsecured", "Subordinated", "La garantie (secured) et le rang senior donnent la priorité."],
 ["Le titre est dit money market security si sa maturité à l'émission est :", "D'un an ou moins", "De cinq ans ou moins", "De trois mois exactement", "La frontière money market / capital market est d'un an à l'émission."]
]},

{ n: 2, titre: "Flux et types d'obligations", title: "Fixed-Income Cash Flows and Types",
e: [
 "**Bullet** : principal remboursé en une fois à l'échéance. **Fully amortizing** : chaque paiement contient intérêt + principal, solde nul à la fin. **Partially amortizing** : il reste un **balloon payment**.",
 "**Sinking fund** : l'émetteur retire progressivement une partie de l'émission. **Waterfall** : ordre de distribution des flux entre tranches (ABS/MBS).",
 "**FRN** : coupon = **market reference rate (MRR)** + **spread**. **Step-up** : coupon qui monte selon un calendrier ou un événement. **PIK** : intérêts payés en titres ou ajoutés au principal.",
 "**Inflation-linked** : **capital-indexed** (le principal suit l'inflation, ex. TIPS), **interest-indexed** (seul le coupon suit).",
 "Options : **callable** (avantage **issuer**, yield plus élevé), **putable** (avantage **investor**, yield plus faible), **convertible** (droit d'échanger contre des actions).",
 "**Domestic** (émetteur local), **foreign** (émetteur étranger sur un marché national), **Eurobond** (hors juridiction d'une monnaie), **global bond** (simultanément sur plusieurs marchés)."
],
t: [
 ["Balloon payment", "Gros remboursement final d'un prêt partiellement amorti."],
 ["Market reference rate (MRR)", "Taux court de référence d'un FRN (ex. SOFR, €STR)."],
 ["Callable bond", "L'émetteur peut racheter avant l'échéance à un prix fixé."],
 ["Putable bond", "L'investisseur peut revendre à l'émetteur à un prix fixé."],
 ["Convertible bond", "Obligation échangeable contre des actions ordinaires."],
 ["Conversion ratio", "Nombre d'actions obtenues par obligation."],
 ["Warrant", "Option d'achat d'actions attachée, souvent détachable."],
 ["CoCo (contingent convertible)", "Titre bancaire converti ou déprécié automatiquement si les fonds propres passent sous un seuil."],
 ["Make-whole call", "Call dont le prix = valeur actuelle des flux restants à un faible spread : coûteux pour l'émetteur."],
 ["Deferred coupon bond", "Aucun coupon pendant une période initiale, puis coupons."]
],
f: [
 ["Paiement d'un prêt entièrement amorti", "A = (r × PV) ÷ [1 − (1 + r)^−N]", "Mensualité d'un mortgage ou d'une amortizing bond (r = taux par période)."],
 ["Conversion", "Conversion ratio = par value ÷ conversion price\nConversion value = conversion ratio × prix de l'action", "Savoir s'il vaut mieux convertir ou garder l'obligation."]
],
u: [
 ["Calculer un tableau d'amortissement", "Intérêt = solde × r ; principal = paiement − intérêt ; nouveau solde = solde − principal."],
 ["Qui profite de l'option ?", "Qui détient le droit ? Émetteur (**call**) → l'investisseur exige un **yield** plus haut / paie un prix plus bas. Investisseur (**put**, **conversion**) → yield plus bas / prix plus haut."]
],
p: [
 "Les taux baissent → l'émetteur **call** ; les taux montent → l'investisseur **put**.",
 "Fiscalité : les **zero-coupon** peuvent générer un impôt sur des intérêts théoriques non encaissés (**original issue discount**).",
 "Un **Eurobond** n'est pas forcément en euros ni émis en Europe."
],
q: [
 ["À caractéristiques égales, le yield d'une callable bond par rapport à une option-free bond est :", "Plus élevé", "Plus faible", "Identique", "Le call favorise l'émetteur ; l'investisseur exige une compensation."],
 ["Conversion price 25, par 1 000, action à 28. La conversion value est :", "1 120", "1 000", "892,86", "Ratio = 1 000 ÷ 25 = 40 ; 40 × 28 = 1 120."],
 ["Une structure qui laisse un solde important à payer à l'échéance est :", "Partially amortizing", "Fully amortizing", "Zero-coupon", "Le solde restant est le balloon payment."],
 ["Dans une capital-indexed bond, l'inflation ajuste :", "Le principal, et donc le montant des coupons", "Uniquement le coupon rate", "Uniquement la maturité", "Le taux de coupon reste fixe mais s'applique à un principal indexé."],
 ["Une obligation en USD émise à Londres par une entreprise japonaise et vendue internationalement est typiquement :", "Un Eurobond", "Une domestic bond", "Une foreign bond japonaise", "Émise hors de la juridiction de la monnaie (USD) : Eurobond."]
]},

{ n: 3, titre: "Émission et négociation", title: "Fixed-Income Issuance and Trading",
e: [
 "Les marchés se segmentent par **issuer type**, **credit quality** (**investment grade** ≥ BBB−/Baa3 ; **high yield** en dessous) et **maturity**.",
 "Les **bond indexes** contiennent bien plus de titres que les indices actions et se renouvellent souvent (échéances, nouvelles émissions) : **rebalancing** fréquent, généralement mensuel.",
 "Pondération des indices obligataires souvent par la valeur de marché de la dette : les émetteurs les plus endettés pèsent plus.",
 "**Primary market** : **underwritten offering** (la banque garantit le prix et porte le risque), **best efforts**, **auction**, **private placement**, **shelf registration**.",
 "**Secondary market** : surtout **over-the-counter (OTC)** via des **dealers** ; liquidité mesurée par le **bid–offer spread**.",
 "**On-the-run** = émission souveraine la plus récente, la plus liquide. **Off-the-run** = les anciennes."
],
t: [
 ["Investment grade", "Notation BBB−/Baa3 ou mieux."],
 ["High yield", "Speculative grade : notation inférieure à BBB−/Baa3."],
 ["Fallen angel", "Émetteur passé de investment grade à high yield."],
 ["Underwritten offering", "La banque achète l'émission et assume le risque de placement."],
 ["Shelf registration", "Un prospectus unique permettant plusieurs émissions dans le temps."],
 ["Private placement", "Vente à un petit nombre d'investisseurs, documentation allégée, peu liquide."],
 ["Bid–offer spread", "Écart entre prix d'achat et de vente du dealer ; faible = liquide."],
 ["Distressed debt", "Dette d'émetteurs proches ou en situation de défaut."]
],
f: [["Bid–offer spread en yield", "Spread = bid yield − offer yield", "Comparer la liquidité (le bid yield est plus élevé car le bid price est plus bas)."]],
u: [
 ["Associer investisseur et maturité", "Court terme : **money market funds**, trésoriers. Intermédiaire : **bond funds**, banques. Long terme : **pension funds**, **insurers** (passifs longs)."]
],
p: [
 "Le marché obligataire secondaire est majoritairement OTC, pas sur des bourses organisées.",
 "Des milliers d'obligations ne se traitent presque jamais : d'où le **matrix pricing**."
],
q: [
 ["Dans quelle modalité la banque porte-t-elle le risque d'invendus ?", "Underwritten offering", "Best-efforts offering", "Private placement", "En underwritten, la banque s'engage à acheter l'émission."],
 ["Par rapport à un indice actions, un indice obligataire a généralement :", "Plus de titres et plus de turnover", "Moins de titres et moins de turnover", "Le même nombre de titres", "Un émetteur a plusieurs obligations, qui arrivent à échéance."],
 ["Un fallen angel est :", "Un ancien investment grade dégradé en high yield", "Un high yield remonté en investment grade", "Une obligation souveraine off-the-run", "La dégradation fait sortir le titre de la catégorie investment grade."],
 ["Un fonds de pension à passif long privilégie généralement :", "Les obligations long terme", "Le commercial paper", "Les repos overnight", "Il aligne la maturité des actifs sur ses engagements."],
 ["Le titre souverain le plus liquide est généralement :", "On-the-run", "Off-the-run", "Une ancienne émission à 30 ans", "La dernière émission concentre les échanges."]
]},

{ n: 4, titre: "Financement des entreprises", title: "Fixed-Income Markets for Corporate Issuers",
e: [
 "Court terme, non-financières : **uncommitted** et **committed lines of credit**, **revolving credit**, prêts garantis, **factoring**, **commercial paper (CP)**.",
 "Fiabilité croissante : uncommitted < committed < **revolver**.",
 "**CP** : non garanti, court, renouvelé à l'échéance → **rollover risk** ; couvert par une **backup line of credit**.",
 "Institutions financières : **deposits** (dépôts à vue, **certificates of deposit**), **interbank market**, **central bank funds**, **ABCP**, **repo**.",
 "**Repo** : vente d'un titre avec engagement de rachat = prêt garanti. Le **lender of cash** fait un **reverse repo**.",
 "**Investment grade** : coûts faibles, peu de covenants, maturités variées. **High yield** : spreads élevés, covenants stricts, dette **secured**, **callable**, maturités plus courtes ; **leveraged loans** à taux variable."
],
t: [
 ["Committed line of credit", "Engagement de la banque à prêter, contre une commission."],
 ["Revolving credit agreement", "Ligne pluriannuelle, la plus fiable, avec covenants."],
 ["Factoring", "Vente des créances clients à un tiers avec une décote."],
 ["Commercial paper", "Billet court non garanti d'émetteurs de bonne qualité."],
 ["Repo rate", "Taux implicite du prêt garanti."],
 ["Initial margin (haircut)", "Excédent de garantie exigé par rapport au cash prêté."],
 ["Variation margin", "Ajustement de garantie quand la valeur du titre change."],
 ["General collateral", "Repo acceptant n'importe quel titre d'une catégorie."],
 ["Special collateral", "Titre très recherché : son repo rate est plus bas."],
 ["Triparty repo", "Un tiers gère garantie et règlement."]
],
f: [
 ["Initial margin", "Initial margin = prix du collatéral ÷ prix d'achat (cash prêté)\nHaircut = (prix − prix d'achat) ÷ prix", "Passer de la valeur du titre au montant prêté."],
 ["Prix de rachat d'un repo", "Repurchase price = purchase price × (1 + repo rate × jours/360)", "Calculer ce que l'emprunteur rembourse."],
 ["Variation margin", "VM = (initial margin × purchase price courant) − valeur du collatéral", "Appel de marge : VM > 0 → l'emprunteur de cash ajoute du collatéral."]
],
u: [
 ["Résoudre un repo", "1) Cash prêté = valeur du titre ÷ initial margin. 2) Rachat = cash × (1 + taux × jours/360). 3) Si le titre chute, recalculer la garantie requise."],
 ["Facteurs qui font monter le repo rate", "Durée plus longue, collatéral de moindre qualité, pas de livraison du collatéral, taux de marché plus élevés. Forte demande pour le titre → taux PLUS BAS."]
],
p: [
 "Repo vu du vendeur du titre = emprunt de cash ; **reverse repo** = l'autre côté de la même opération.",
 "Les **money market** utilisent souvent une base 360 jours.",
 "Le CP n'est pas un financement permanent : le risque de refinancement est réel."
],
q: [
 ["Un titre vaut 10 200 000 et l'initial margin est 102 %. Le cash prêté est :", "10 000 000", "10 404 000", "9 996 000", "10 200 000 ÷ 1,02 = 10 000 000."],
 ["Cash 10 000 000, repo rate 3,6 %, 30 jours (base 360). Le prix de rachat est :", "10 030 000", "10 360 000", "10 003 000", "10 000 000 × (1 + 0,036 × 30/360) = 10 030 000."],
 ["Quelle source de liquidité bancaire est la plus fiable ?", "Revolving credit agreement", "Uncommitted line", "Committed line à 364 jours", "Le revolver est pluriannuel et contractuellement engagé."],
 ["Un collatéral très demandé (special) entraîne :", "Un repo rate plus bas", "Un repo rate plus élevé", "Un haircut obligatoirement nul", "Le prêteur de cash accepte un taux réduit pour obtenir ce titre."],
 ["Par rapport à l'investment grade, la dette high yield a souvent :", "Des covenants plus restrictifs et un call", "Des maturités plus longues et sans covenants", "Un rang toujours subordonné à l'equity", "Plus de risque → protections pour les prêteurs ; le call permet à l'émetteur de refinancer s'il s'améliore."]
]},

{ n: 5, titre: "Financement des États et entités publiques", title: "Fixed-Income Markets for Government Issuers",
e: [
 "Un **sovereign** emprunte en s'appuyant sur son pouvoir de taxation (et, en monnaie locale, sur sa banque centrale).",
 "**Developed market sovereigns** : monnaie de réserve, base fiscale stable. **Emerging market sovereigns** : économie moins diversifiée, parfois dette en devise forte (**external debt**).",
 "La théorie de la **Ricardian equivalence** dit que, sous des hypothèses strictes, la maturité de la dette publique serait indifférente ; en pratique elle compte (liquidité, **benchmark** curve).",
 "**Bills** courts et **notes/bonds** à intervalles réguliers créent la courbe de référence.",
 "**Non-sovereign** : **agencies**, **quasi-government**, **local/regional governments** (**general obligation** vs **revenue bonds**), **supranational** (ex. World Bank).",
 "Émission souveraine par **auction** : **competitive bids** (prix/yield précisé) et **non-competitive bids** (acceptent le résultat, servis en premier)."
],
t: [
 ["Single-price auction", "Tous les gagnants paient le même prix (celui du cut-off)."],
 ["Multiple-price auction", "Chaque gagnant paie le prix qu'il a proposé."],
 ["Primary dealer", "Intermédiaire agréé, participe aux enchères et aux opérations de la banque centrale."],
 ["General obligation (GO) bond", "Remboursée par les impôts de la collectivité."],
 ["Revenue bond", "Remboursée par les revenus d'un projet précis."],
 ["Supranational", "Organisme détenu par plusieurs États."],
 ["External debt", "Dette envers des créanciers étrangers."],
 ["Original sin", "Incapacité d'un pays émergent à emprunter à l'étranger dans sa propre monnaie."]
],
f: [],
u: [
 ["Déterminer le résultat d'une enchère", "1) Retirer les **non-competitive** du montant offert. 2) Classer les offres competitive du yield le plus bas au plus haut. 3) Servir jusqu'à épuisement : le dernier yield servi = **cut-off yield**. 4) En **single-price**, tout le monde obtient ce yield."],
 ["GO vs revenue bond", "La **revenue bond** dépend d'un seul flux de revenus : plus risquée, yield plus élevé. L'analyse ressemble à celle d'une entreprise (**DSCR**)."]
],
p: [
 "Les non-competitive bidders sont toujours servis mais ne fixent pas le prix.",
 "Une dette en devise étrangère expose le souverain au risque de change."
],
q: [
 ["Dans une single-price auction, le prix payé par les gagnants est :", "Identique pour tous, fixé au cut-off", "Celui que chacun a proposé", "La moyenne des offres", "Tous reçoivent le même cut-off yield/prix."],
 ["Quelle obligation est remboursée par les péages d'un pont ?", "Revenue bond", "General obligation bond", "Sovereign bill", "La source de remboursement est le projet."],
 ["Une offre non-competitive :", "Est servie au prix issu de l'enchère", "Fixe le cut-off yield", "Est servie seulement s'il reste des titres", "Elle est servie en priorité et accepte le résultat."],
 ["Un risque spécifique des emprunts souverains émergents en devise forte est :", "Une dépréciation de la monnaie locale alourdit la dette", "L'impossibilité de lever des impôts", "L'absence de toute notation", "Les recettes sont en monnaie locale, la dette en devise."],
 ["La Banque mondiale est un émetteur :", "Supranational", "Sovereign", "Municipal", "Détenue par de nombreux États membres."]
]}
];
