# CFA Fixed Income — PWA de révision

Application de révision du CFA Level I, volume Fixed Income (19 Learning Modules) :
explications en français, termes clés en anglais.

## Utilisation quotidienne (environ 8 minutes)
Bouton **Commencer** : une mini-fiche, les cartes à réviser (répétition espacée),
quelques cartes nouvelles, 3 QCM à 3 choix et 1 calcul à valeurs aléatoires.

## Mettre en ligne et installer
Une PWA doit être servie en HTTPS (ouvrir `index.html` par double-clic ne fonctionne pas).
Aucun build : on publie le dossier tel quel.

- **Netlify Drop** (app.netlify.com/drop) : glisser le dossier, créer un compte pour conserver le site.
- **GitHub Pages** : pousser le dépôt, puis Settings → Pages → branche `main`.
  Avec un compte gratuit, le dépôt doit être public (voir la note sur le contenu).
- **En local** : `python3 -m http.server 8000`, puis http://localhost:8000

Installation : iPhone (Safari) → Partager → Sur l'écran d'accueil.
Android (Chrome) → menu → Installer l'application. Après une première ouverture, l'app marche hors ligne.

La progression est stockée sur l'appareil ; Progrès → Exporter pour la sauvegarder.

## Publier une nouvelle version
1. Modifier le contenu (`content/part*.js`) ou le code.
2. Changer le numéro dans `js/version.js` **et** `package.json`, compléter `CHANGELOG.md`.
3. `npm test`
4. `git commit -am "vX.Y.Z" && git tag vX.Y.Z`, puis republier.

L'app affiche alors « Nouvelle version disponible ». Sans changement de numéro, les appareils gardent l'ancien cache.
Modifier le titre d'une carte ou d'une question remet à zéro sa progression (l'identifiant vient de ce texte).

## Note sur le contenu
Fiches et questions rédigées pour une révision personnelle à partir du programme CFA 2026,
qui est protégé par le droit d'auteur : le document source n'est pas inclus dans le dépôt.
Évite de diffuser l'application publiquement. Ce n'est pas un produit du CFA Institute
et il ne remplace pas le curriculum ni ses questions d'entraînement.
