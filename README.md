### JavaScript Mini-Projects Portfolio

Ce dépôt regroupe deux mini-projets développés en JavaScript Vanille (Vanilla JS). L'objectif est de mettre en pratique des concepts clés du développement web : la manipulation du DOM, la gestion des événements et la logique algorithmique. 

### Sommaire

- [ 1. Le Compteur (Counter App)](#1-le-compteur-counter-app)
- [ 2. Le Générateur de Couleur (Hex Color Generator)](#2-le-générateur-de-couleur-hex-color-generator)
- [Technologies utilisées](#-technologies-utilisées)
- [Installation et Lancement](#-installation-et-lancement)

### 1. Le Compteur (Counter App)

Une application simple qui permet d'incrémenter, décrémenter ou réinitialiser un compteur numérique. 

### Concepts JavaScript clés

- **Délégation d'événements (Event Delegation)** : Utilisation d'un seul écouteur sur le parent pour gérer tous les boutons grâce aux attributs data-action.
- **Gestion de l'état (State Management)** : Centralisation de la donnée (count) et séparation de la logique de calcul et de l'affichage.

### 2. Le Générateur de Couleur (Hex Color Generator)

Un outil qui modifie dynamiquement la couleur d'arrière-plan de la page avec un code couleur hexadécimal généré de manière totalement aléatoire à chaque clic. 

### Concepts JavaScript clés

- **Fonctions pures (Pure Functions)** : La fonction de génération réinitialise ses variables à chaque appel pour éviter les effets de bord.
- **Algorithme d'échantillonnage** : Utilisation de Math.random() et Math.floor() pour piocher 6 caractères au hasard dans une chaîne hexadécimale standard (0123456789abcdef).

### Technologies utilisées

- **HTML5** : Structure sémantique et utilisation des attributs data-\*.
- **CSS3** : Design et mise en page de base (optionnel).
- **JavaScript (ES6+)** : Logique métier, manipulation du DOM, fonctions fléchées, et objets.

### Installation et Lancement

Pour tester ces projets localement sur votre machine : 

1. **Cloner le projet** : 

bash

git clone https://github.com/valpedro59/random-color.git

Use code with caution. 2. **Ouvrir le projet** : 

- Naviguez dans le dossier du projet.
- Ouvrez le fichier index.html directement dans votre navigateur internet préféré.
- _Alternative_ : Utilisez l'extension **Live Server** sur VS Code pour un rechargement automatique.
