
// plants kpi



export function regex(nomP, nomS, prix, quantité) {
  const regexprix = /^\d+([.,]\d{1,2})?$/;
  const regexnom = /^[a-zA-Z À-ÿ\s-]+$/;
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


