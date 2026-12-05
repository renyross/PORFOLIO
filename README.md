# Portfolio de Renel Rosené

Site statique en français pour GitHub Pages, sans dépendance ni compilation. Le portrait et le style du hero sont ceux validés dans la conversation. Le dernier CV fourni alimente la page Expérience.

## Ouvrir et publier

Ouvrir `index.html` dans un navigateur, ou lancer `python3 -m http.server 8000` puis ouvrir `http://localhost:8000/`.

Pour GitHub Pages :

1. Créer un dépôt GitHub, par exemple `portfolio`. Un dépôt public convient à une publication avec GitHub Free.
2. Déposer tous les fichiers HTML à la racine, le dossier `assets/` et `.nojekyll`, en conservant les chemins. `scripts/` et le README sont utiles pour la maintenance mais facultatifs pour l’hébergement. Ne pas téléverser l’archive ZIP comme seul fichier : la décompresser d’abord.
3. Dans **Settings → Pages**, choisir **Deploy from a branch**, la branche contenant les fichiers, puis **/ (root)**. Enregistrer.
4. Attendre la fin du déploiement, consulter l’URL affichée dans **Settings → Pages**. En cas d’échec, consulter **Actions**.
5. Tester le site et les téléchargements depuis cette URL, puis l’ajouter comme lien cliquable au CV.

L’adresse habituelle est `https://NOM-UTILISATEUR.github.io/NOM-DU-DEPOT/`. Utiliser celle réellement affichée par GitHub. Tous les liens internes sont relatifs, pour fonctionner sous le nom du dépôt. Le site n’a pas été publié : aucun compte ni dépôt GitHub n’a été fourni.

## Organisation actuelle

L’accueil présente les **trois livrables prioritaires du dernier brief**, dans cet ordre :

| Page | Contenu |
| --- | --- |
| `index.html` | Portrait, trois projets, proposition de candidature, repères d’expérience et contact |
| `realisations.html` | Galerie en quatre rubriques : Catalogues, Visuels, Brochures et Campagnes marketing |
| `projet-catalogue.html` | Mini-catalogue de six pages A4 et deux fiches produits |
| `projet-campagne-b2b.html` | Trois visuels LinkedIn avec leurs textes et une newsletter B2B |
| `projet-refonte-b2b.html` | Maquettes d’accueil et de fiche produit, arborescence, recommandations UX/SEO et coordination |
| `proposition-gis-medical.html` | Proposition personnelle non commandée, liens vers les trois projets, calendrier de 30 jours et suivi des KPI |
| `experience.html` | Quatre postes, compétences, formation, certifications, langues et coordonnées du dernier CV |
| `newsletter-demo.html` | Maquette de newsletter HTML à consulter dans le navigateur |
| `prototype-b2b.html` | Prototype B2B navigable avec familles, références et préparation du besoin |
| `catalogue-impression.html` | Source imprimable du catalogue de six pages |

Les études initiales `projet-fiche-produit.html`, `projet-brochure.html` et `projet-campagne-digitale.html` sont conservées dans « Autres supports et études du portfolio ». La brochure initiale compte quatre pages ; elle est distincte du nouveau catalogue de six pages. `brochure-impression.html` reste sa source imprimable.

Le brief mentionnait aussi une étude de sourcing et un portfolio PDF de candidature de 8 à 12 pages : **ces deux éléments ne sont pas réalisés**. Le sourcing est explicitement indiqué « à compléter ». Les résultats SEO réels sont présentés dans la page Expérience, sans captures d’outils ou chiffres supplémentaires inventés.

## Assets et documents

- `assets/css/style.css` : mise en page, couleurs, adaptations mobiles et focus clavier.
- `assets/js/main.js` : visionneuse accessible des images. Sans JavaScript, les liens ouvrent directement les SVG.
- `assets/images/portrait/renel-rosene.png` : dernière photo fournie, sans retouche. Le cadrage est géré en CSS.
- `assets/images/mockups/catalogue-01.svg` à `catalogue-06.svg` : catalogue A4.
- `assets/images/mockups/fiche-gants.svg` et `fiche-masques.svg` : fiches autonomes, identiques aux pages correspondantes.
- `assets/images/mockups/linkedin-01.svg` à `linkedin-03.svg` : découverte, préparation de la sélection, prise de contact.
- `assets/images/mockups/refonte-accueil.svg` et `refonte-produit.svg` : maquettes de site B2B.
- `assets/docs/catalogue-noma.pdf` : PDF de consultation, six pages illustrées.
- `assets/docs/brochure-commerciale-noma.pdf` : brochure initiale de quatre pages.
- `assets/docs/calendrier-30-jours.csv` : plan éditorial et de production, non exécuté.
- `assets/docs/suivi-actions-kpi.csv` : définitions de suivi, avec résultats « À mesurer » et objectifs « À définir ».

Les CSV utilisent UTF-8 avec BOM et un séparateur point-virgule, pour faciliter l’ouverture dans Excel. Ils n’ont pas été créés avec Excel. Aucun objectif chiffré ni résultat n’est présenté comme réel pour la proposition.

## Modifier textes et visuels

Les textes se modifient directement dans les fichiers HTML. Les missions et dates de la page Expérience sont celles du dernier CV : Amundi, « Chargé Marketing Digital et communication », depuis 2025 ; Crèche Expansion, 2024–2025 ; Le Réveil Digital, janvier à juillet 2024 ; FOKAL, 2019–2022.

Pour un visuel, modifier à la fois le `src` de l’image et le `href` de son lien, puis les champs `alt` et `data-title`. Les SVG sont éditables en texte ou dans un éditeur vectoriel. `scripts/generer_catalogue.py` peut régénérer les six planches du catalogue et les deux fiches ; attention, son exécution écrase ces huit SVG. Modifier le script si vous souhaitez conserver ses modifications à la prochaine génération.

Si une réalisation manque, remplacer le lien-image par un texte clair, par exemple :

```html
<p class="disclosure">Aperçu à compléter — visuel non fourni.</p>
```

Conserver les mentions « Projet de démonstration », marque fictive et données illustratives pour les maquettes. Les créations présentes utilisent Python, SVG, HTML, CSS et JavaScript, avec assistance IA. **Elles ne prouvent pas une utilisation de Canva, Photoshop ou d’un autre logiciel PAO.** Canva et Photoshop sont mentionnés uniquement dans le parcours professionnel fourni par Renel. Les vrais fichiers et autorisations de publication restent à fournir pour présenter des créations professionnelles réalisées avec ces outils.

Les supports NOMA initiaux ne réutilisent pas le logo GIS MEDICAL et ne revendiquent pas de certification, de norme ou d’efficacité médicale. Les quatre créations GIS MEDICAL ajoutées depuis l’archive fournie reprennent les images, logos et textes présents dans ces fichiers ; leur présentation reste celle d’une étude personnelle non commandée, sans validation par l’entreprise. Les allégations visibles dans ces compositions ne sont pas présentées comme des caractéristiques vérifiées. Les données de conditionnement sont illustratives et les contacts commerciaux restent à compléter. Aucune commande, inscription ou demande n’est transmise depuis les prototypes.

Le contexte des familles de produits a été consulté sur le [site officiel GIS MEDICAL](https://www.gismedical.fr/) le 9 novembre 2026 ; il ne constitue pas un audit complet du site. Les images tierces citées comme références dans le brief n’ont pas été reprises.

## Actualiser les PDF

Après modification des planches du catalogue, ouvrir `catalogue-impression.html` dans Chrome et imprimer en PDF : A4, aucune marge, graphiques d’arrière-plan activés, sans en-têtes/pieds de page. Vérifier les six pages, puis remplacer `assets/docs/catalogue-noma.pdf`.

Pour la brochure initiale, procéder de même avec `brochure-impression.html` et vérifier quatre pages. Ces PDF sont destinés à la consultation ; ils ne comportent pas de préparation prépresse CMJN/fonds perdus ni de validation imprimeur.

Les boutons de téléchargement ne doivent apparaître que lorsque le fichier existe. Si un PDF est retiré, retirer son lien et afficher « PDF à fournir ».

## Ajouter le CV

Le CV a été fourni en texte, pas sous forme de PDF définitif. Le site n’affiche aucun bouton de téléchargement du CV.

1. Ajouter le fichier validé `assets/docs/CV-Renel-Rosene.pdf`.
2. Dans `index.html`, remplacer le paragraphe `CV PDF : à fournir.` par :

```html
<a href="./assets/docs/CV-Renel-Rosene.pdf" download>Télécharger mon CV</a>
```

3. Tester son téléchargement après publication.

## Vérifications

Commandes sans dépendance :

```sh
python3 scripts/verifier.py
node --check assets/js/main.js
```

Validation de la dernière extension : 13 pages HTML, 201 liens locaux, SVG valides, brochure PDF de quatre pages et catalogue PDF de six pages. Sept pages nouvelles ou modifiées ont été vérifiées dans Chrome à 320, 390, 768 et 1440 px (28 affichages), sans débordement horizontal ni image manquante. Ouverture de la visionneuse par Entrée, maintien du focus, fermeture par Échap, retour du focus et lien d’évitement vérifiés. Rapport : `scripts/verification-brief.json`. Les rapports antérieurs décrivent les états précédents.

Les tableaux larges défilent dans leur zone sur mobile. Le grand visuel de la visionneuse peut défiler ; « Ouvrir l’original » donne accès au zoom du navigateur.

Après chaque modification, refaire les contrôles pertinents et, après publication, tester sur un téléphone réel. Les liens externes personnels ont été repris tels que fournis : leur disponibilité et leur propriété ne sont pas vérifiées. La newsletter est une maquette web ; sa compatibilité avec les clients e-mail et son expéditeur, son ciblage et son pied de page restent à préparer pour une diffusion réelle. Le prototype web n’est pas une installation WordPress.

## À fournir ou valider avant candidature

- [ ] CV PDF définitif.
- [ ] Relecture et validation des maquettes, textes et contributions, en conservant la mention de l’assistance IA.
- [ ] Fichiers authentiques de créations Canva/Photoshop et autorisations de publication, si disponibles.
- [ ] Exactitude des résultats et du parcours professionnel fournis, notamment la base de comparaison du CTR Amundi.
- [ ] Coordonnées et liens personnels : e-mail, téléphone, LinkedIn et rosseo.com.
- [ ] Validation des données et justificatifs produit pour tout usage au-delà du portfolio.
- [ ] Sources réelles de devis et documents pour une éventuelle étude de sourcing.
- [ ] Sélection des supports pour un éventuel PDF de candidature de 8 à 12 pages.
- [ ] Compte/dépôt GitHub, publication, URL publique et dernier test sur téléphone.

## Page Réalisations

Le menu « Réalisations » et le bouton principal de l’accueil ouvrent `realisations.html`. Cette page regroupe les supports existants en quatre rubriques, avec un sommaire, des aperçus agrandissables et des liens vers les études. Pour ajouter un support, dupliquer un bloc `work-card` dans la rubrique correspondante et modifier ses liens, son image, ses textes alternatifs et sa description. Conserver le statut de démonstration pour les maquettes fictives.

Contrôles de cette mise à jour : 14 pages HTML et 250 liens internes valides. La galerie a été vérifiée à 320, 390, 768 et 1440 px sans débordement ni image manquante. Ouverture des visuels au clavier, focus dans la visionneuse, fermeture par Échap et retour du focus vérifiés. Rapport : `scripts/verification-realisations.json`.

## Créations GIS MEDICAL fournies

Les quatre créations de `GIS_MEDICAL_Portfolio_Codex (1).zip` sont intégrées dans `index.html`, à l’intérieur de `#realisations`, sous l’ancre `#gis-medical`. Les trois projets déjà présents et les études antérieures sont conservés. Un lien sur `realisations.html` permet aussi d’accéder à cette étude.

Les PNG originaux sont copiés sans retouche dans `assets/gis-medical/` :

- `linkedin-institutionnel.png` : présentation institutionnelle ; Canva `https://www.canva.com/d/XIQUrGMt-rFpHJS`.
- `linkedin-anios-500ml.png` : focus produit ; Canva `https://www.canva.com/d/N2b0pDwGlKCLhTO`.
- `linkedin-protection-epi.png` : présentation de gamme ; Canva `https://www.canva.com/d/YzOWsk9xEkTegWQ`.
- `newsletter-b2b.png` : newsletter de sélection professionnelle ; Canva `https://www.canva.com/d/34jM9R0oFESM7w6`.

Les liens et images correspondent exactement à l’archive. Les liens Canva ouvrent un nouvel onglet avec `noopener noreferrer`. L’agrandissement réutilise la visionneuse du site et les animations respectent la préférence de réduction des mouvements. La grille utilise deux colonnes sur ordinateur et une sur mobile. Les styles préfixés `gis-project` se trouvent à la fin de `assets/css/style.css` et reprennent les variables de la charte existante.

Vérifications : 14 pages HTML et 259 liens locaux valides. Accueil contrôlé dans Chrome à 320, 390, 768 et 1440 px : quatre créations présentes, trois projets précédents conservés, aucune image manquante et aucun débordement horizontal. Agrandissement par Entrée, focus, fermeture par Échap et retour au lien initial vérifiés. Rapport : `scripts/verification-gis-medical.json`.

Le contrôle HTTP automatisé des quatre liens Canva renvoie 403 ; leur accessibilité publique et leurs permissions de partage ne sont donc pas confirmées. Les URL fournies ont été conservées sans modification. Vérifier leur ouverture dans un navigateur non connecté avant candidature.

## Images fournies : classement et aperçu de campagne

Les cinq fichiers suivants ont été copiés sans retouche depuis les fichiers fournis dans `assets/gis-medical/versions-fournies/` :

- `Design sans titre.png` → `newsletter-b2b.png` : rubrique Campagnes marketing et aperçu principal « LinkedIn et newsletter » de l’accueil. La carte ouvre maintenant l’étude GIS MEDICAL.
- `Sans titre (1).png` → `linkedin-institutionnel.png` : rubrique Visuels et création institutionnelle de l’étude GIS MEDICAL.
- `Sans titre (2).png` → `linkedin-focus-produit.png` : rubrique Visuels et focus produit de l’étude GIS MEDICAL.
- `Sans titre.png` → `linkedin-protection-epi.png` : rubrique Visuels et création de gamme de l’étude GIS MEDICAL.
- `Sans titre.jpg` → `linkedin-institutionnel-variante.jpg` : version alternative accessible depuis la carte institutionnelle.

Les aperçus Catalogue et Refonte restent associés aux livrables correspondants : les nouveaux fichiers sont des supports de campagne, pas une maquette de site ni un catalogue de six pages. Les précédents supports restent accessibles ; les images de l’archive initiale sont conservées. Les liens Canva fournis sont inchangés, sans nouvelle vérification de leurs permissions.

Vérification : accueil et page Réalisations contrôlés à 320, 390, 768 et 1440 px (huit affichages), sans image manquante ni débordement. Les quatre créations GIS MEDICAL et les trois projets principaux restent présents. Navigation clavier de la visionneuse vérifiée. Rapport : `scripts/verification-images-fournies.json`. Les 272 liens locaux du site ont été contrôlés.

## Cadres de la galerie GIS MEDICAL

Les cadres de cette section suivent désormais les dimensions naturelles des images : largeur de la carte, hauteur automatique, sans marge intérieure ni hauteur imposée. Les publications carrées et la newsletter verticale conservent leurs proportions. Les cartes ne sont pas étirées à la hauteur de leur voisine. Mesures vérifiées à 320, 390, 768 et 1440 px : cadre et image ont les mêmes dimensions, sans recadrage ni débordement. Rapport : `scripts/verification-cadres-gis.json`.

## Menu Proposition pour GIS MEDICAL

Une entrée « Proposition pour GIS MEDICAL » a été ajoutée au menu principal de toutes les pages navigables. Elle ouvre `proposition-gis-medical.html`, qui contient désormais les quatre créations LinkedIn/newsletter de l’étude personnelle. Les éléments déjà présents (plan de communication, calendrier et KPI) sont conservés. L’accueil conserve la section et propose un lien direct vers cette page.

Les cartes GIS MEDICAL réutilisent désormais `works-grid-three`, `work-card`, `work-image`, `work-body` et `work-link`, comme la rubrique « 02 / Visuels » : trois colonnes sur ordinateur, une sur mobile, aperçus contenus sans déformation et mêmes styles de cartes et d’interactions. Cette présentation remplace les cadres à hauteur naturelle de la révision précédente. Les images, liens Canva, variante JPG et mentions d’étude personnelle sont conservés.

Contrôles : 294 liens locaux valides ; Accueil et Proposition vérifiés dans Chrome à quatre largeurs (320 à 1440 px), sans débordement ni image absente. Navigation clavier de la visionneuse vérifiée. Rapport : `scripts/verification-menu-gis.json`.

## Thème blanc

La feuille partagée `assets/css/theme.css` définit maintenant le fond blanc et les textes bleu nuit sur toutes les pages. Les accents sauge et les titres éditoriaux sont conservés. Le hero photographique reste sombre, ainsi que les encarts de contact prévus dans la composition d’origine. Les visuels et documents PDF ne sont pas modifiés. Les liens locaux et la syntaxe JavaScript ont été revérifiés.

## Fond vert sauge

Le fond général et l’en-tête utilisent désormais `#edf3ed`, les cadres des visuels `#dce8dc` et les cartes restent blanches. Les contacts utilisent un vert profond `#203d31`. Le hero photographique est conservé. Ces couleurs sont centralisées dans `assets/css/theme.css`.

## Suppression du doublon sur l’accueil

La section GIS MEDICAL et son bouton suivant ont été retirés de `index.html`. Les créations restent dans la page dédiée `proposition-gis-medical.html`. Les liens qui visaient l’ancienne ancre d’accueil ont été redirigés vers cette page. Les fichiers images et les autres projets sont conservés.
