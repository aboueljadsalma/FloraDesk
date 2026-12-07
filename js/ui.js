export function afficherPlantes(arr) {
  const conteneurCartes = document.querySelector("#conteneur-plantes");
  conteneurCartes.innerHTML = "";
  arr.forEach((plante) => {
    const copieCarte = document.createElement("article")
    copieCarte.className = "carte-plante bg-white border border-gray-200 rounded-xl overflow-hidden shadow-sm";
    copieCarte.innerHTML=`<img src="${plante.image}" alt="${plante.name}" class="image-plante w-full h-48 object-cover">

            <div class="p-5">

                <div class="flex items-center justify-between mb-2">
                    <span class="categorie-plante text-sm bg-green-100 text-green-800 px-3 py-1 rounded-full">${plante.category}</span>

                    <span class="alerte-stock hidden text-sm bg-red-100 text-red-700 px-3 py-1 rounded-full">
                        Stock critique
                    </span>
                </div>

                <h3 class="nom-plante text-xl font-bold text-green-950">${plante.name}</h3>

                <p class="nom-scientifique text-sm text-gray-500 italic mt-1">${plante.scientificName}</p>

                <div class="mt-4 space-y-2 text-sm text-gray-600">
                    <p>Exposition : <span class="exposition-plante font-medium">${plante.exposition}</span></p>
                    <p>Arrosage : <span class="arrosage-plante font-medium">${plante.watering}</span></p>
                    <p>Quantité : <span class="quantite-plante font-medium">${plante.quantity}</span></p>
                </div>

                <div class="flex items-center justify-between mt-5">
                    <p class="prix-plante text-lg font-bold text-green-800">${plante.price}</p>

                    <div class="flex gap-2">

                        <button type="button"
                            data-action="bouton-modifier"
                            data-id="${plante.id}"
                            class=" bg-blue-100 text-blue-700 px-3 py-2 rounded-lg">
                            Modifier
                        </button>

                        <button type="button"
                            data-action="bouton-supprimer"
                            data-id="${plante.id}"
                            class="  bg-red-100 text-red-700 px-3 py-2 rounded-lg">
                            Supprimer
                        </button>

                    </div>
                </div>

            </div>`

    if (plante.quantity <= 5) {
      copieCarte.querySelector(".alerte-stock").classList.remove("hidden");
    }
    conteneurCartes.append(copieCarte)
     
  })
}