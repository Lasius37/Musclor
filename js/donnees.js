export const genererDonneesTest = () => {
    const temps = [0];
    const valeurs = [21];

    let tempsCourant = 0;
    let valeurEnDixiemes = 210;

    while (tempsCourant < 180) {
        const delai = Math.floor(Math.random() * 4) + 5
        tempsCourant = Math.min(tempsCourant + delai, 180);
        valeurEnDixiemes -= 1;

        temps.push(tempsCourant);
        valeurs.push(valeurEnDixiemes / 10);
    }

    return { temps, valeurs }
};