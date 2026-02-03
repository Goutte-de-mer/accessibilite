## Projet d’accessibilité – Site EEMI

Ce projet a pour objectif d’améliorer l’accessibilité d’une interface web existante, en appliquant les bonnes pratiques recommandées par les WCAG (Web Content Accessibility Guidelines) et par le RGAA.  
L’accent a été mis sur :

- **la sémantique HTML** (bon usage des balises et de la hiérarchie des titres),
- **la navigation clavier**,
- **les aides techniques** (lecteurs d’écran),
- **le contraste des contenus textuels**,
- **la responsivité**.

---

## Problèmes d’accessibilité identifiés

- **Problèmes de contraste sur les écritures**
  - Couleurs de texte trop claires sur fond clair.
  - Difficultés de lecture pour les personnes malvoyantes ou en environnement lumineux.

- **Boutons en `div` ou `p` au lieu de `button`**
  - Éléments censés être cliquables déclarés en simples containers (`div`, `p`).
  - Non focusables et non activables au clavier (touche Entrée/Espace), donc inaccessibles aux utilisateurs ne naviguant qu’au clavier.

- **Mauvaise hiérarchie des titres**
  - Utilisation désordonnée des balises de titre (`h1`, `h2`, `h3`, …).
  - Sauts de niveaux ou absence de `h1`, compliquant la compréhension de la structure de la page par les lecteurs d’écran.

- **Formulaire sans balise `<form>` et `input` sans `label` ni `aria-label`**
  - Champs de saisie isolés, non regroupés dans un conteneur de type `form`.
  - Absence de libellés explicitement associés aux champs, empêchant de comprendre leur fonction via un lecteur d’écran.

- **Boutons avec icônes sans attributs ARIA**
  - Boutons ne contenant qu’une icône (ex. menu, fermeture, navigation) sans texte accessible.
  - Manque d’information pour décrire l’action déclenchée.

- **Images sans attribut `alt`**
  - Images décoratives ou informatives sans texte alternatif.
  - Perte d’information pour les utilisateurs de lecteurs d’écran.

- **Mauvaise utilisation ou absence des balises `header`, `footer`, `aside`**
  - Sections structurelles du site non balisées correctement.
  - Difficulté pour les technologies d’assistance à repérer les zones principales de la page (en-tête, pied de page, contenus complémentaires).

---

## Corrections appliquées

- **Renforcement du contraste des textes**
  - Couleurs de texte revues afin de respecter un contraste suffisant avec le fond.
  - Objectif : atteindre au minimum un ratio de contraste conforme aux WCAG pour le texte normal et le texte large.

- **Remplacement des `div` / `p` cliquables par de vrais `button`**
  - Tous les éléments ayant un comportement de bouton ont été remplacés par des balises `button`.
  - Support natif de la navigation clavier (focus, activation avec Entrée/Espace).

- **Amélioration de la hiérarchie des titres**
  - Ajout d’un unique `h1` par page.
  - Réorganisation des niveaux de titres (`h2`, `h3`, …) pour suivre une structure logique et linéaire.

- **Encapsulation des champs dans une balise `<form>`**
  - Création de véritables formulaires avec la balise `form`.

- **Ajout de `label` ou `aria-label` sur les champs de formulaire**
  - Association systématique de chaque `input` avec un `label` explicite ou `aria`.
  - Utilisation d’attributs ARIA (`aria-label`, `aria-labelledby`) lorsque aucun texte visible n’est adapté.

- **Ajout d’attributs ARIA sur les boutons à icônes**
  - Ajout d’un libellé accessible (`aria-label`) décrivant l’action (ex. “Ouvrir le menu”, “Fermer la fenêtre”, “Aller à la slide suivante”).

- **Ajout de textes alternatifs (`alt`) sur les images**
  - Pour les images informatives : texte alternatif descriptif.
  - Pour les images purement décoratives : `alt=""` pour les ignorer dans les lecteurs d’écran.

- **Utilisation correcte de `header`, `footer` et `aside`**
  - Utilisation de `header` pour l’en-tête du site.
  - Utilisation d’un `footer` pour les informations de bas de page.
  - Ajout d’`aside` pour la sidebar.

- **Amélioration de la responsivité**
  - Ajustement des styles pour garantir une bonne lisibilité et utilisabilité sur mobile, tablette et desktop.
  - Vérification de l’absence de défilement horizontal inutile.

- **Utilisation de `Link` (ou équivalent) pour les liens**
  - Remplacement des éléments non adaptés par de vraies balises de lien (`a` / `Link`).

- **Modale accessible**
  - Rôle `dialog` et `aria-modal="true"` pour que les lecteurs d’écran annoncent correctement la fenêtre modale.
  - Focus trap : le focus reste à l’intérieur de la modale au clavier (Tab / Shift+Tab fait boucler entre les éléments focusables).
  - Fermeture avec la touche Échap.
  - Retour du focus sur l’élément qui a ouvert la modale à la fermeture.

---

## Tester l’accessibilité : clavier et lecteur d’écran

Ce qui a été mis en place dans le projet pour que les tests au clavier et au lecteur d’écran soient possibles et pertinents.

### Pour le test clavier

- Tous les éléments interactifs sont des `button` ou des liens, focusables avec **Tab** / **Shift+Tab**, activables avec **Entrée** ou 
- États de focus visibles sur les éléments interactifs
- Dans la modale : navigation complète au clavier (**Tab** / **Shift+Tab** fait boucler le focus à l’intérieur)
- Fermeture de la modale avec **Échap**
- Retour du focus sur le bouton d’ouverture à la fermeture de la modale
- Formulaires : champs dans des `<form>` avec `<label>`, parcours Tab cohérent, soumission au clavier


---

## Critères WCAG visés / respectés

Les corrections apportées contribuent au respect d’un certain nombre de critères des WCAG 2.1, notamment :

- **Perceptible**
  - **1.1.1 Contenu non textuel** : ajout de textes alternatifs (`alt`) appropriés sur les images.
  - **1.3.1 Information et relations** : meilleure structure de la page grâce à une hiérarchie correcte des titres et à l’utilisation de balises sémantiques (`header`, `footer`, `aside`, `form`).
  - **1.4.3 Contraste (minimum)** : augmentation du contraste des textes par rapport à leur arrière-plan.
  - **1.4.4 Redimensionnement du texte / 1.4.10 Réflux (Reflow)** : amélioration de la responsivité pour faciliter la lecture sur différents écrans.

- **Utilisable**
  - **2.1.1 Clavier** : remplacement des `div` cliquables par des `button`, assurant l’accès complet aux fonctionnalités via le clavier.
  - **2.4.1 Contourner des blocs** (en partie) : meilleure structuration en zones (`header`, `main`, `footer`, `aside`) pour faciliter la navigation par région.
  - **2.4.6 En-têtes et étiquettes** : utilisation de titres pertinents et de `label` explicites pour les champs de formulaire.

- **Compréhensible**
  - **3.3.2 Étiquettes ou instructions** : ajout de labels clairs et/ou d’`aria-label` pour expliquer la fonction des champs de formulaire et des boutons d’icônes.

- **Robuste**
  - **4.1.2 Nom, rôle, valeur** : usage approprié des rôles natifs (boutons, liens, formulaires) et des attributs ARIA pour que les composants interactifs soient correctement interprétés par les technologies d’assistance.
