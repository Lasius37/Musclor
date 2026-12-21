export const initialiserGlisserDeposer = () => {
    // Ensemble des objets déplaçables et des zones de dépôt ; ce ne sont pas des Array
    const objets = document.querySelectorAll("#materiel [data-type]");
    const zones = document.querySelectorAll(".montage [data-accepte]");

    let objetEnCours = null;  // Objet en cours de déplacement


    for (const objet of objets) {
        objet.addEventListener("dragstart", function (event) {  // Au début du déplacement
            objetEnCours = objet;  // Récupère l'objet déplacé
            event.dataTransfer.setData("text/plain", objet.dataset.type);  // Récupère le data-type de l'objet
        });
    }

    for (const zone of zones) {
        zone.addEventListener("dragover", function (event) {  // Au passage d'un objet déplacé sur la zone
            event.preventDefault();  // Annule toute action non prévue
        });

        zone.addEventListener("drop", function (event) {  // Au dépôt d'un objet déplacé
            event.preventDefault();  // Annule toute action non prévue

            const typeObjet = event.dataTransfer.getData("text/plain");  // Récupère le type de l'objet
            const typeAccepte = zone.dataset.accepte;  // Récupère le data-accepte de la zone

            if (typeObjet === typeAccepte) {  // Si l'objet et la zone sont 'compatibles' et si la zone n'est pas occupée
                positionnerObjet(objetEnCours, zone);  // Affiche l'objet et gère la zone
            }
        });
    }
};

const positionnerObjet = (objet, zone) => {
    const copie = objet.cloneNode(true);  // Clone l'objet déplacé
    const section = zone.closest("section");  // Récupère la section parent.
    const materielDepose = section.querySelector(".materiel-depose");  // Récupère le matériel déposé

    copie.removeAttribute("id");  // Enlève son id pour éviter les doublons
    copie.draggable = false;  // Le rend non déplaçable
    copie.style.cursor = "default";  // Rend le curseur standard

    materielDepose.appendChild(copie);  // Le copie dans la zone prévue
    zone.dataset.libre = false;  // Marque la zone comme étant occupée
    zone.hidden = true;  // Cache la zone

    if (zone.nextElementSibling) {
        zone.nextElementSibling.hidden = false;  // Rend la prochaine zone de dépôt active s'il y en a une
    } else {
        afficherValidation(zone);  // Affiche la validation du montage
        afficherBoutonDemarrer(); //
    }
};

const afficherValidation = (zone) => {
    const section = zone.closest("section");  // Récupère la section parente de la zone
    const check = section.querySelector(".check");  // Récupère l'élément .check contenu
    check.hidden = false;  // L'affiche
};


const afficherBoutonDemarrer = () => {
    const checks = document.querySelectorAll(".check");  // Récupère tous les .check
    const demarrer = document.getElementById("demarrer");  // Récupère l'élément #demarrer

    const checksArray = Array.from(checks);  // Transforme l'ensemble des éléments .check en Array
    const tousMontagesCorrects = checksArray.every(check => check.hidden === false);  // Vérifie que tous les éléments ne sont pas cachés

    if (tousMontagesCorrects) {
        demarrer.disabled = false;  // Active le bouton démarrer
    }
}


export const reinitialiserExperience = () => {
    const boutonReinitialiser = document.getElementById("reinitialiser");  // Récupère le bouton Réinitialiser

    boutonReinitialiser.addEventListener("click", function(event) {  // Ajoute un écouteur au clic
        const montages = document.querySelectorAll(".montage");  // Récupère les zones de montage
        const checks = document.querySelectorAll(".check");  // Récupère les messages de validation

        for (const montage of montages) {  // Pour chaque zone de montage
            const materielDepose = montage.querySelector(".materiel-depose");  // Récupère la div de matériel déposé
            materielDepose.replaceChildren();  // Vide le matériel déposé

            const zonesDeDepot = montage.querySelector(".zones-de-depot");;
            for (const zone of zonesDeDepot.children) {
                zone.hidden = true;  // Cache toutes les zones de dépôt
                zone.dataset.libre = true;  // La rend libre
            }
            zonesDeDepot.firstElementChild.hidden = false;  // Affiche la première zone de dépôt
            montage.querySelector(".digital").hidden = true  // Cache l'affichage de l'oxymètre
        }

        for (const check of checks) {  // Pour tous les message de validation
            check.hidden = "true";  // Cache les messages de validation
        }

        const demarrer = document.getElementById("demarrer");  // Récupère l'élément #demarrer
        demarrer.disabled = true;  // Désactiver le bouton démarrer
    });
};

