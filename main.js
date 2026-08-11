// **********************************************************************
// Projet 1: Compteur
// **********************************************************************

// Sélection des éléments HTML du compteur par leur ID ou sélecteur CSS
const counterSpan = document.getElementById("counter-span"); // Zone d'affichage du nombre
const buttonDec = document.getElementById("btn-decrement"); // Bouton de diminution (-)
const buttonReset = document.querySelector("#btn-reset"); // Bouton de réinitialisation
const buttonInc = document.getElementById("btn-increment"); // Bouton d'augmentation (+)

// Initialisation de la variable globale du compteur
let count = 0;

// Fonction qui gère la couleur du texte selon la valeur du compteur
const changeCountColor = () => {
  // On nettoie d'abord les anciennes classes CSS pour éviter les conflits
  counterSpan.classList.remove("danger", "success");

  // Si le nombre est négatif, on applique la classe rouge (danger)
  if (count < 0) {
    counterSpan.classList.add("danger");
  }
  // Si le nombre est positif, on applique la classe verte (success)
  else if (count > 0) {
    counterSpan.classList.add("success");
  }
  // Note : Si count vaut 0, aucune classe n'est ajoutée (couleur par défaut)
};

// Fonction pour incrémenter (augmenter) le compteur
const countIncrement = () => {
  count++; // On ajoute 1 à la variable
  changeCountColor(); // On vérifie et met à jour la couleur
  counterSpan.textContent = count; // On affiche le nouveau nombre dans le HTML
};

// Fonction pour réinitialiser le compteur à zéro
const countReset = () => {
  count = 0; // On remet la variable à 0
  changeCountColor(); // On met à jour la couleur (elle redevient normale)
  counterSpan.textContent = count; // On affiche le 0 dans le HTML
};

// Fonction pour décrémenter (diminuer) le compteur
const countDecrement = () => {
  count--; // On retire 1 à la variable
  changeCountColor(); // On vérifie et met à jour la couleur
  counterSpan.textContent = count; // On affiche le nouveau nombre dans le HTML
};

// Écouteurs d'événements au clic avec vérification d'existence (sécurité multi-pages)
// Le "if" évite que le script ne plante si l'utilisateur est sur la page du générateur de couleurs
if (buttonInc) buttonInc.addEventListener("click", countIncrement);
if (buttonReset) buttonReset.addEventListener("click", countReset);
if (buttonDec) buttonDec.addEventListener("click", countDecrement);

// **********************************************************************
// Projet 2: Générateur de couleurs
// **********************************************************************

// Sélection des éléments HTML du projet de couleur
const buttonColor = document.getElementById("btn-color"); // Bouton pour changer de couleur
const hexaDiv = document.getElementById("hexa-code"); // Zone de texte affichant le code hexadécimal
const headingDiv = document.getElementById("heading"); // Titre de la page

// Tableau listant tous les caractères possibles pour composer un code couleur hexadécimal (0-9 et a-f)
let letterArr = ["a", "b", "c", "d", "e", "f", 1, 2, 3, 4, 5, 6, 7, 8, 9, 0];

// Fonction pour générer une couleur hexadécimale de manière aléatoire
const getColor = () => {
  let color = "#"; // Un code hexadécimal commence toujours par un hashtag

  // Une boucle qui tourne 6 fois pour obtenir les 6 caractères du code couleur
  for (let i = 1; i <= 6; i++) {
    // Choix d'un index au hasard situé entre 0 et la taille maximale du tableau
    let randomIndex = Math.floor(Math.random() * letterArr.length);
    // Ajout du caractère tiré au sort à la suite de notre chaîne de texte
    color += letterArr[randomIndex];
  }
  return color; // Renvoie le code couleur final (Exemple: #ff33aa)
};

// Fonction mathématique pour calculer le contraste (Algorithme YIQ recommandé par le W3C)
const getContrastColor = (hexColor) => {
  // On retire le caractère "#" pour ne garder que les lettres et chiffres
  const hex = hexColor.replace("#", "");

  // Découpage et conversion des paires hexadécimales en valeurs numériques RGB (0 à 255)
  const r = parseInt(hex.substr(0, 2), 16); // Rouge
  const g = parseInt(hex.substr(2, 2), 16); // Vert
  const b = parseInt(hex.substr(4, 2), 16); // Bleu

  // Formule mathématique qui calcule la luminosité perçue par l'œil humain
  // Le résultat YIQ obtenu se situe toujours entre 0 (très sombre) et 255 (très clair)
  const yiq = (r * 299 + g * 587 + b * 114) / 1000;

  // Si la luminosité dépasse la moitié (128), le fond est clair -> texte Noir (#000000)
  // Sinon, le fond est considéré comme sombre -> texte Blanc (#ffffff)
  return yiq >= 128 ? "#000000" : "#ffffff";
};

// Fonction principale déclenchée au clic sur le bouton de couleur
const handleChangeColor = () => {
  const changedColor = getColor(); // Appel de la fonction de génération de couleur

  // Application de la couleur générée sur le fond d'écran du site
  document.body.style.backgroundColor = changedColor;

  // Affichage écrit du code couleur obtenu dans la balise correspondante
  if (hexaDiv) hexaDiv.textContent = changedColor;

  // Calcul de la couleur de texte idéale (noir ou blanc) pour le contraste
  const contrastColor = getContrastColor(changedColor);

  // Application de cette couleur contrastée sur tout le texte du body
  document.body.style.color = contrastColor;
};

// Fonction d'initialisation du projet couleur
const init = () => {
  // Sécurité : On ajoute l'écouteur d'événement uniquement si le bouton existe sur la page actuelle
  if (buttonColor) {
    buttonColor.addEventListener("click", handleChangeColor);
  }
};

// Lancement automatique de l'initialisation au chargement du script
init();
