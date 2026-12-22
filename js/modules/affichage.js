export const initialiserAide = () => {
    // Récupère les élémrents HTML nécessaires (bouton, modale)
    const boutonAide = document.getElementById("help");
    const aide = document.getElementById("aide");

    boutonAide.addEventListener("click", () => {
        aide.showModal();  // Affiche la modale
    });
};

