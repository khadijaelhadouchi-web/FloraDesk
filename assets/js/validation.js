function validation(plante) {
  try {
    validateNom(["Nom", plante.name]);
    validateNom(["Nom scientifique", plante.scientificName]);
    validateCategorie(plante.categorie);
    validateExposition(plante.exposition);
    validateQuantite(plante.quantity);
    validatePrix(plante.price);
    validateWatering(plante.watering);
    validateImage(plante.image);
    return true;
  } catch (error) {
    errorMessage.innerText = error.message;
    return false;
  }
}

function validateNom(nom) {
  let result = /^[\p{L}\p{N}][\p{L}\p{N}\s'-]{1,49}$/u.test(nom[1]);

  if (!result) throw new Error(`${nom[0]} invalide !`);
}

function validateCategorie(categorie) {
  let result = /^[\p{L}\s-]{2,30}$/u.test(categorie);

  if (!result) throw new Error("Catégorie invalide !");
}

function validateExposition(exposition) {
  let result = /^[\p{L}\s-]{2,30}$/u.test(exposition);

  if (!result) throw new Error("Exposition invalide !");
}

function validateQuantite(quantite) {
  let result = /^[1-9]\d{0,5}$/.test(quantite);

  if (!result) throw new Error("Quantité invalide !");
}

function validatePrix(prix) {
  let result = /^(0|[1-9]\d{0,7})(\.\d{1,2})?$/.test(prix);

  if (!result || Number(prix) <= 0) throw new Error("Prix invalide !");
}
function validateWatering(watering) {
  const result = /^(Faible|Modéré|Fréquent)$/.test(watering);
  if (!result) {
    throw new Error("Arrosage invalide !");
  }
}

function validateImage(image) {
  let result = /^(https?:\/\/[^\s/$.?#].[^\s]*)?$/.test(image);

  if (!result) throw new Error("URL image invalide !");
}
