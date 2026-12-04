let plantes = [];
console.log(plantes);

async function recupererPlantes() {
  try {
    const response = await fetch("data/plants.json");

    if (!response.ok) {
      throw new Error(`http error : ${response.status}`);
    }

    const donnees = await response.json();
    return donnees.plants;
  } catch (error) {
    console.error("failed to fetch JSON:", error);
    return [];
  }
}
async function data() {
  plantes = await recupererPlantes();
  afficherPlantes();
}

data();

const conteneurCartes = document.querySelector("#conteneur-plantes");
const modeleCarte = document.querySelector("#modele-plante");
let plnSupprimer = null;
const modal = document.querySelector("#modal-confirmation");
const btnAnnuler = document.querySelector("#bouton-annuler");
const btnConfirmer = document.querySelector("#bouton-confirmer");

function afficherPlantes() {
  conteneurCartes.innerHTML = "";

  plantes.forEach((plante) => {
    const copieCarte = modeleCarte.content.cloneNode(true);
    const btnSupprimer = copieCarte.querySelector(".bouton-supprimer");
    btnSupprimer.addEventListener("click", () => {
      modal.classList.remove("hidden");
      plnSupprimer = plante.id;
    });

    copieCarte.querySelector(".image-plante").src = plante.image;
    copieCarte.querySelector(".image-plante").alt = plante.name;
    copieCarte.querySelector(".nom-plante").textContent = plante.name;
    copieCarte.querySelector(".nom-scientifique").textContent =
      plante.scientificName;
    copieCarte.querySelector(".categorie-plante").textContent = plante.category;
    copieCarte.querySelector(".exposition-plante").textContent =
      plante.exposition;
    copieCarte.querySelector(".arrosage-plante").textContent = plante.watering;
    copieCarte.querySelector(".quantite-plante").textContent = plante.quantity;
    copieCarte.querySelector(".prix-plante").textContent = `${plante.price} DH`;

    if (plante.quantity <= 5) {
      copieCarte.querySelector(".alerte-stock").classList.remove("hidden");
    }

    conteneurCartes.appendChild(copieCarte);
    kpis();
  });
}
btnAnnuler.addEventListener("click", () => {
  modal.classList.add("hidden");
  plnSupprimer = null;
});

btnConfirmer.addEventListener("click", () => {
  plantes = plantes.filter((pln) => pln.id !== plnSupprimer);
  afficherPlantes();
  modal.classList.add("hidden");
  plnSupprimer = null;
});

const ajout = document.querySelector("#bouton-ajouter");
const formulaire = document.querySelector("#section-formulaire");
const fermeture = document.querySelector("#bouton-fermer");
const add = document.querySelector("#bouton-enregistrer");
const nomP = document.getElementById("nom-plante");
const nomS = document.querySelector("#nom-scientifique");
const catégorie = document.querySelector("#categorie-plante");
const exposition = document.querySelector("#exposition-plante");
const arrosage = document.querySelector("#arrosage-plante");
const quantité = document.querySelector("#quantite-plante");
const prix = document.querySelector("#prix-plante");
const urlIm = document.querySelector("#image-plante");

ajout.addEventListener("click", function () {
  formulaire.classList.remove("hidden");
  formulaire.classList.add("flex");
});

fermeture.addEventListener("click", function () {
  formulaire.classList.add("hidden");
});

const msgError = document.querySelector("#message-error");

add.addEventListener("click", () => {
  if (regex(nomP.value, nomS.value, prix.value, quantité.value) !== true) {
    msgError.textContent = regex(
      nomP.value,
      nomS.value,
      prix.value,
      quantité.value,
    );
  } else {
    msgError.textContent = "";
    let plante = {
      id: Date.now(),
      name: nomP.value,
      scientificName: nomS.value,
      category: catégorie.value,
      exposition: exposition.value,
      watering: arrosage.value,
      quantity: quantité.value,
      price: prix.value,
      image: urlIm.value,
    };
    plantes.unshift(plante);
    afficherPlantes();
    formulaire.classList.add("hidden");
  }
});

function regex(nomP, nomS, prix, quantité) {
  const regexprix = /^\d+([.,]\d{1,2})?$/;
  const regexnom = /^[a-zA-ZÀ-ÿ\s-]+$/;
  const regexquantité = /^[1-9][0-9]*$|^0$/;
  if (!regexnom.test(nomP.trim()) || nomP === "") {
    return "le nom que vous entrez est invalide";
  } else if (!nomS.trim() || !regexnom.test(nomS.trim())) {
    return "le nom scientifique que vous entrez est invalide";
  } else if (!prix.trim() || !regexprix.test(prix.trim())) {
    return "le prix que vous entrez est invalide";
  } else if (!quantité.trim() || !regexquantité.test(quantité.trim())) {
    return "la quntité  que vous entrez est invalide";
  } else {
    return true;
  }
}


const références =document.querySelector('#total-references');
const stock =document.querySelector('#quantite-totale');
const shifr =document.querySelector('#valeur-totale');

function kpis(){
    const ref =plantes.filter(pln => pln.quantity >0 ).length;
    références.textContent=ref;
    const stk =plantes.reduce((total , pln) => total + pln.quantity ,0);
    stock.textContent=stk;
    
    const value = plantes.reduce((total ,pln) => total + (pln.quantity * pln.price),0);
    const formattedMAD = new Intl.NumberFormat("fr-MA", {
        style: "currency",
        currency: "MAD",
    }).format(value);
    shifr.textContent=formattedMAD;
}
