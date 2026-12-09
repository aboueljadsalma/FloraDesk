import { recupererPlantes } from "./data.js";
import { getcoorednn, getweather } from "./meteo.js";
import { afficherPlantes, kpis, displayMeteo } from "./ui.js";
import { regex } from "./validation.js";
import {combineFilters} from "./filters.js"



const nameOfcity = document.querySelector("#ville");
const submit = document.querySelector("#btnrechrche");
// buttons
const btnAnnuler = document.querySelector("#bouton-annuler");
const btnConfirmer = document.querySelector("#bouton-confirmer");

// formulaire
const ajout = document.querySelector("#bouton-ajouter");
const formulaire = document.querySelector("#section-formulaire");
const form = document.querySelector(`#formulaire-plante`);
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
const msgError = document.querySelector("#message-error");
//containers & form
const conteneurCartes = document.querySelector("#conteneur-plantes");
const modal = document.querySelector("#modal-confirmation");
const titreFormulaire = document.querySelector("#titre-formulaire");

// variables
let plnSupprimer = null;
let ismodifie = false;
let idPlantModifier = null;




// meteo
submit.addEventListener("click", async () => {
  const resultat = document.querySelector("#resultatMeteo");

  if (!nameOfcity.value.trim()) {
    resultat.textContent = "Veuillez entrer une ville";
    return;
  }

  resultat.textContent = "Chargement...";

  const city = await getcoorednn(nameOfcity.value.trim());

  if (!city) {
    resultat.textContent = "Ville introuvable";
    return;
  }

  const data = await getweather(city.latitude, city.longitude);

  if (!data) {
    resultat.textContent = "Erreur de récupération des données";
    return;
  }

 const meteodata = {
  temperature: data.current.temperature_2m,
  wind: data.current.wind_speed_10m,
  precipitation: data.current.precipitation,
};

displayMeteo(meteodata, city.name);
});



//import data
let plantes = await recupererPlantes();
// creation plantes
afficherPlantes(plantes);
kpis(plantes);

ajout.addEventListener("click", function () {
  form.reset();
  idPlantModifier = null;
  ismodifie = false;
  titreFormulaire.textContent = "Ajouter une plante";
  add.textContent = "Ajouter";
  msgError.textContent = "";
  formulaire.classList.remove("hidden");
  formulaire.classList.add("flex");
});

fermeture.addEventListener("click", function () {
  formulaire.classList.add("hidden");
  form.reset();
  idPlantModifier = null;
  ismodifie = false;
  titreFormulaire.textContent = "Ajouter une plante";
  add.textContent = "Ajouter";
  msgError.textContent = "";
});

// // modification & supprission avec delegration
conteneurCartes.addEventListener("click", (e) => {
  const btnclick = e.target.closest("button");
  if (!btnclick) return;
  e.stopPropagation();
  let action = btnclick.dataset.action;
  // supprimer action
  if (action === "bouton-supprimer") {
    modal.classList.remove("hidden");
    let id = btnclick.dataset.id;
    plnSupprimer = id;
  }
  // modifier action
  if (action === "bouton-modifier") {
    let id = btnclick.dataset.id;
    const plante = plantes.find((pl) => String(pl.id) === String(id));
    if (!plante) return;
    nomP.value = plante.name;
    nomS.value = plante.scientificName;
    catégorie.value = plante.category;
    exposition.value = plante.exposition;
    arrosage.value = plante.watering;
    quantité.value = plante.quantity;
    prix.value = plante.price;
    urlIm.value = plante.image;
    titreFormulaire.textContent = "Modifier une plante";
    formulaire.classList.remove("hidden");
    formulaire.classList.add("flex");
    add.textContent = "Enregistrer";
    idPlantModifier = plante.id;
    ismodifie = true;
  }
});
btnAnnuler.addEventListener("click", () => {
  modal.classList.add("hidden");
  plnSupprimer = null;
  return;
});
btnConfirmer.addEventListener("click", () => {
  plantes = plantes.filter((pln) => String(pln.id) !== String(plnSupprimer));
  afficherPlantes(plantes);
  kpis(plantes);
  modal.classList.add("hidden");
  plnSupprimer = null;
  return;
});

// ajoute et modifier plante event 
form.addEventListener("submit", (e) => {
  e.preventDefault();

  if (regex(nomP.value, nomS.value, prix.value, quantité.value) !== true) {
    msgError.textContent = regex(
      nomP.value,
      nomS.value,
      prix.value,
      quantité.value,
    );
    return;
  }

  msgError.textContent = "";

  if (ismodifie && idPlantModifier !== null) {
    const indexPl = plantes.findIndex(
      (pl) => String(pl.id) === String(idPlantModifier),
    );

    if (indexPl === -1) return;

    const obj = {
      id: plantes[indexPl].id,
      name: nomP.value,
      scientificName: nomS.value,
      category: catégorie.value,
      exposition: exposition.value,
      watering: arrosage.value,
      quantity: Number(quantité.value),
      price: Number(prix.value),
      image: urlIm.value,
    };

    plantes[indexPl] = obj;
  } else {
    const nouvellePlante = {
      id: Date.now(),
      name: nomP.value,
      scientificName: nomS.value,
      category: catégorie.value,
      exposition: exposition.value,
      watering: arrosage.value,
      quantity: Number(quantité.value),
      price: Number(prix.value),
      image: urlIm.value,
    };

    plantes.unshift(nouvellePlante);
  }

  afficherPlantes(plantes);
  kpis(plantes);

  formulaire.classList.add("hidden");
  form.reset();

  idPlantModifier = null;
  ismodifie = false;

  titreFormulaire.textContent = "Ajouter une plante";
  add.textContent = "Ajouter";
});



/// events filters recherche
const searchInput = document.querySelector("#recherche");
const categorySelect = document.querySelector("#filtre-categorie");
const sortSelect = document.querySelector("#tri");
let searchValue = "";
let category = "";
let sortvalue = "";
searchInput.addEventListener("input", (event) => {
    searchValue = event.target.value.trim();
    afficherPlantes(combineFilters(plantes,category,searchValue,sortvalue));
});
categorySelect.addEventListener("change", (event) => {
    category = event.target.value;
   afficherPlantes(combineFilters(plantes,category,searchValue,sortvalue));
});
sortSelect.addEventListener("change", (event) => {
    sortvalue = event.target.value;
    afficherPlantes(combineFilters(plantes,category,searchValue,sortvalue));
});