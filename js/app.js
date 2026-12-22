import { initialiserGlisserDeposer, reinitialiserExperience } from "./modules/glisser-deposer.js";
import { initialiserChrono } from "./modules/chronometre.js";
import { initialiserAide } from "./modules/affichage.js";

reinitialiserExperience();  // Gère la réinitialisation de l'expérience
initialiserGlisserDeposer();  // Gère la succession de drag&drop
initialiserChrono();  //Gère l'initialisation du chronomètre
initialiserAide();  // Gère l'initialisation du bouton Aide