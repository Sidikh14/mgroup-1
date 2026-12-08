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
La section immersive (`id="t3"`) utilise Three.js r187 pour présenter cinq photos locales de services sur des plans 3D pilotés par le défilement (`assets/scene3d.js`). En cas d'absence de WebGL ou si les animations sont réduites, les mêmes photos restent accessibles dans les fiches de prestations.

## Image de partage (WhatsApp, Facebook…)
L'aperçu utilise une photo Unsplash au format 1200 × 630, cohérente avec le hero. Pour utiliser une image locale, hébergez-la puis renseignez son URL publique absolue dans la balise `og:image` de `index.html`.

## Interactions 3D
La caméra et les détails de la scène suivent le défilement; un léger mouvement de pointeur apporte de la profondeur sur ordinateur. Le rendu se met en pause hors de la visite.

## Direction artistique
Le site associe une typographie éditoriale, une photographie de service et un plateau Three.js sobre. Les informations de commande, tarifs et contenus de conversation restent éditables directement dans `index.html`.
