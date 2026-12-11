# M Group — site vitrine

Site statique (HTML/CSS/JS), hébergé sur Vercel. Pour modifier le site, éditez `index.html`.

## Photos
Les photos viennent d'Unsplash (licence gratuite, usage commercial autorisé). Pour utiliser vos propres photos :
1. Mettez-les dans `assets/` (JPG ou WebP, 1200 x 900 px, moins de 300 Ko).
2. Dans `index.html`, remplacez l'adresse dans `src="https://images.unsplash.com/..."` par `src="assets/votre-photo.jpg"` et supprimez l'attribut `srcset` de cette image.

## Informations à compléter
Près de la fin de `index.html`, cherchez `var INFO=` : horaires, zones desservies, moyens de paiement, e-mail, Instagram et mentions légales s'affichent automatiquement dès qu'ils sont remplis.

## Statistiques
Pour compter les visites : activez Web Analytics dans Vercel (onglet Analytics), puis ajoutez avant `</head>` : `<script defer src="/_vercel/insights/script.js"></script>`.

## Visite 3D
La section « visite 3D » (`id="t3"`) est un moteur WebGL maison, sans bibliothèque : le code est dans le bloc `<script id="gl3d">` à la fin de `index.html`. Les décors (machine à laver, repassage, ménage, maison, immeuble) sont construits avec des formes simples. La qualité s'ajuste toute seule sur les appareils lents ; si WebGL est absent ou si l'utilisateur a réduit les animations, la page affiche les 5 prestations sous forme de cartes classiques.

## Image de partage (WhatsApp, Facebook…)
`assets/og.jpg` (1200 × 630) est prête, générée à partir de la scène 3D. Pour l'utiliser, remplacez dans `index.html` l'adresse de la balise `og:image` par `https://VOTRE-DOMAINE/assets/og.jpg` (l'adresse doit être complète, avec votre vrai nom de domaine).

## Interactions 3D
Survolez la machine à laver (ou touchez-la sur mobile) : elle s'éclaire, et un clic lance la visite. Pendant la visite, un clic sur l'objet passe à la prestation suivante. Le rendu reste sous 40 appels de dessin et se met en pause hors de la visite.

## Style inspiré de « Snapa »
Titres terminés par un tiret bas clignotant, liste numérotée des prestations dans la visite 3D (cliquable), très grands chiffres (urgence, pack, tarifs affichés), maquette de téléphone dont la conversation WhatsApp avance au défilement (section Méthode), et grand appel final. Les textes de la conversation sont une illustration : modifiez-les dans les `<div class="msg">` de la section `#methode`.

## Visite 3D pilotée par le défilement (scrub)
Chaque prestation est une scène 3D animée par le scroll : les pièces s'assemblent à l'arrivée, puis une action se déroule au fil du défilement (porte de la machine qui s'ouvre, repassage qui défroisse la chemise, vitre nettoyée par le spray, maison qui s'allume avec ses 5 étoiles, immeuble construit étage par étage). Les tarifs détaillés sont dans les cartes de la visite ; la section « Services » du bas a été supprimée pour éviter le doublon. Réglages : `.t3{height:900vh}` (durée de la visite), et le bloc `<script id="gl3d">` pour les scènes.

## Charte 2026 : bleu roi · crème · fuchsia
Couleurs principales en haut du bloc CSS « THÈME 2026 » (variables `--royal`, `--fu`, `--bg`). Pendant la visite 3D, le fond bascule en bleu roi avec une lueur fuchsia ; les objets 3D reprennent la même palette (constantes `GOLD`, `NAVY`, `BLUE` dans le script `gl3d`). `assets/og.jpg` est régénérée aux nouvelles couleurs.

## Charte noir · beige · bordeaux
Couleurs en haut du bloc CSS « CHARTE NOIR · BEIGE · BORDEAUX » (variables `--bg` beige, `--ink` noir, `--fu` bordeaux). La visite 3D passe sur un fond noir et bordeaux ; les objets sont modélisés dans le script `gl3d` (plinthe noire, métal champagne, verre fumé, éclairage de studio). `assets/og.jpg` est régénérée à ces couleurs.
