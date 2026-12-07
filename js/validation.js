
// plants kpi
const références = document.querySelector("#total-references");
const stock = document.querySelector("#quantite-totale");
const shifr = document.querySelector("#valeur-totale");
const statue = document.querySelector("#P-references");


export function regex(nomP, nomS, prix, quantité) {
  const regexprix = /^\d+([.,]\d{1,2})?$/;
  const regexnom = /^[a-zA-ZÀ-ÿ\s-]+$/;
  const regexquantité = /^[1-9][0-9]*$|^0$/;
  if (!regexnom.test(nomP.trim()) || nomP.trim() === "") {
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

export function kpis(plantes) {
  const ref = plantes.reduce((pln, type) => {
    if (!pln.includes(type.category)) {
      pln.push(type.category);
    }
    return pln;
  }, []);
  statue.textContent = ref.length;

  const refT = plantes.filter((pln) => pln.quantity > 0).length;
  références.textContent = refT;
  const stk = plantes.reduce((total, pln) => total + pln.quantity, 0);
  stock.textContent = stk;

  const value = plantes.reduce((total, pln) => total + pln.quantity * pln.price,0,);
  const formattedMAD = new Intl.NumberFormat("fr-MA", {
    style: "currency",
    currency: "MAD",
  }).format(value);
  shifr.textContent = formattedMAD;
}
