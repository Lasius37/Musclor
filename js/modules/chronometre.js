export const initialiserChrono = () => {
    // Récupère les boutons Démarrer, Réinitialiser et l'élement d'affichage du chrono
    const demarrer = document.getElementById("demarrer");
    const reinitialiser = document.getElementById("reinitialiser");
    const valeurChrono = document.getElementById("valeur-chrono");

    // Initialise les valeurs du chrono (départ, intervalle de temps écoulé depuis)
    let depart = null;
    let intervalle = null;

    demarrer.addEventListener("click", function () {
        if (intervalle !== null) {
            return;  // Si l'intervalle n'est pas nul, ne rien faire ; évite que Démarrer s'enclenche plusieurs fois
        }

        valeurChrono.hidden = false;  // Afficher la valeur du chrono
        demarrer.disabled = true;  // Rendre le bouton inactif
        depart = performance.now()  // Top départ !

        intervalle = setInterval(() => {  // Calcule l'intervalle de temps (toutes les 60ms, voir plus bas)
            const tempsEcoule = performance.now() - depart;  // calcul de l'intervalle en ms
            const secondesEcoulees = Math.min(
                Math.floor(tempsEcoule / 1000),  // Conversion en s
                180  // plafonné à 180 (durée max du chrono)
            );

            valeurChrono.textContent = tempsPourAffichage(secondesEcoulees);  // Affiche la valeur formatée

            if (tempsEcoule >= 180000) {
                clearInterval(intervalle);  // Réinitialise si le chrono est échu
                intervalle = null;  // idem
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