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
