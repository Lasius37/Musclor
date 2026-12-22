import {genererDonneesTest } from "../donnees.js"


export const initialiserChrono = () => {
    // Récupère les boutons Démarrer, Réinitialiser et l'élement d'affichage du chrono, ainsi que la modale de fin
    const demarrer = document.getElementById("demarrer");
    const reinitialiser = document.getElementById("reinitialiser");
    const valeurChrono = document.getElementById("valeur-chrono");
    const finExperience = document.getElementById("fin-experience");

    // Initialise les valeurs du chrono (départ, intervalle de temps écoulé depuis)
    let depart = null;
    let intervalle = null;

    demarrer.addEventListener("click", function () {
        if (intervalle !== null) {
            return;  // Si l'intervalle n'est pas nul, ne rien faire ; évite que Démarrer s'enclenche plusieurs fois
        }

        const { temps, valeurs } = genererDonneesTest();  // Génère les deux Arrays pour le coupe temps/oxymètre.
        let indiceMesure = 0;;  // indice dans les deux Array, initialisé à 0
        const valeurTest = document.getElementById("valeur-test");  // Récupère la zone d'affichage de l'oxymètre test
        const valeurTemoin = document.getElementById("valeur-temoin");  // Récupère la zone d'affichage de l'oxymètre témoin

        valeurTest.hidden = false;
        valeurTemoin.hidden = false;  // Affiche la valeur de l'oxymètre témoin
        valeurChrono.hidden = false;  // Afficher la valeur du chrono
        demarrer.disabled = true;  // Rendre le bouton inactif
        depart = performance.now()  // Top départ !

        intervalle = setInterval(() => {  // Calcule l'intervalle de temps (toutes les 60ms, voir plus bas)
            const tempsEcoule = performance.now() - depart;  // calcul de l'intervalle en ms
            const secondesEcoulees = Math.min(
                Math.floor(tempsEcoule / 1000),  // Conversion en s
                180  // plafonné à 180 (durée max du chrono)
            );

            // Tant que la liste n'est pas terminée et chaque fois que le temps écoulé dépasse le temps à l'indice correspondant
            while (indiceMesure < temps.length - 1 && secondesEcoulees >= temps[indiceMesure + 1]) {
                indiceMesure++;  // Augmente l'indice
            }

            valeurChrono.textContent = tempsPourAffichage(secondesEcoulees);  // Affiche la valeur formatée
            valeurTest.textContent = `${valeurs[indiceMesure].toFixed(1)}%`  // affiche la version formatée au dixième de la valeur de l'oxymètre test.

            if (tempsEcoule >= 180000) {  // 180 s
                clearInterval(intervalle);  // Réinitialise si le chrono est échu
                intervalle = null;  // idem
                finExperience.showModal();  // Affiche la modale de fin
            }
        }, 60);  // Mise à jour toutes les 60 ms
    });

    reinitialiser.addEventListener("click", function () {
        if (intervalle !== null) {  // Réinitialise l'intervalle si besoin
            clearInterval(intervalle);
            intervalle = null;
        }

        depart = null;  // Réinitialise encore
        valeurChrono.textContent = tempsPourAffichage(0);  // Réinitialise l'affichage à 0:00
        valeurChrono.hidden = true;  // Cache la valeur du chrono
    })
}

const tempsPourAffichage = (secondes) => {
    const min = Math.floor(secondes / 60);  // Arrondit à l'entier inférieur
    const sec = (secondes % 60).toString().padStart(2, "0");  // Calcule le reste avec modulo, puis formate sous forme 05

    return `${min}:${sec}`;  // Renvoie la chaîne complète : 0:00
}