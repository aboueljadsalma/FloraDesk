let plantes = [];
console.log(plantes)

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
async function data() {
    plantes = await recupererPlantes();
    afficherPlantes();
}

data();

const conteneurCartes = document.querySelector('#conteneur-plantes');
const modeleCarte = document.querySelector('#modele-plante');

function afficherPlantes() {
    conteneurCartes.innerHTML = '';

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

const ajout = document.querySelector('#bouton-ajouter');
const formulaire =document.querySelector('#section-formulaire');
const fermeture = document.querySelector('#bouton-fermer');
const add = document.querySelector('#bouton-enregistrer');
const nomP =document.getElementById('nom-plante');
const nomS =document.querySelector('#nom-scientifique');
const catégorie = document.querySelector('#categorie-plante');
const exposition = document.querySelector('#exposition-plante');
const arrosage = document.querySelector('#arrosage-plante');
const quantité = document.querySelector('#quantite-plante');
const prix =document.querySelector('#prix-plante');
const urlIm =document.querySelector('#image-plante')



ajout.addEventListener("click", function(){
    formulaire.classList.remove('hidden');
    formulaire.classList.add('flex');
});

fermeture.addEventListener("click", function(){
    formulaire.classList.add('hidden');
});

add.addEventListener("click",()=>{
    let plante = {
        id: Date.now(),
        name: nomP.value,
        scientificName:nomS.value,
        category: catégorie.value,
        exposition:exposition.value,
        watering :arrosage.value,
        quantity :quantité.value,
        price :prix.value,
        image :urlIm.value,
    };
    plantes.unshift(plante);
    afficherPlantes();
});
