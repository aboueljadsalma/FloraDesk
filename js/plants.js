
async function recupererPlantes() {
    try {
        const response = await fetch('data/plants.json');

        if (!response.ok) {
            throw new Error(`http error : ${response.status}`);
        }

        const donnees = await response.json();
        return donnees.plants;

    } catch (error) {
        console.error('failed to fetch JSON:', error);
        return [];
    }
}

const conteneurCartes = document.querySelector('#conteneur-plantes');
const modeleCarte = document.querySelector('#modele-plante');

async function afficherPlantes() {
    const plantes = await recupererPlantes();

    plantes.forEach(plante => {
        const copieCarte = modeleCarte.content.cloneNode(true);

        copieCarte.querySelector('.image-plante').src = plante.image;
        copieCarte.querySelector('.image-plante').alt = plante.name;
        copieCarte.querySelector('.nom-plante').textContent = plante.name;
        copieCarte.querySelector('.nom-scientifique').textContent = plante.scientificName;
        copieCarte.querySelector('.categorie-plante').textContent = plante.category;
        copieCarte.querySelector('.exposition-plante').textContent = plante.exposition;
        copieCarte.querySelector('.arrosage-plante').textContent = plante.watering;
        copieCarte.querySelector('.quantite-plante').textContent = plante.quantity;
        copieCarte.querySelector('.prix-plante').textContent = `${plante.price} DH`;

        if (plante.quantity <= 5) {
            copieCarte.querySelector('.alerte-stock').classList.remove('hidden');
        }

        conteneurCartes.appendChild(copieCarte);
    });
}

afficherPlantes();
