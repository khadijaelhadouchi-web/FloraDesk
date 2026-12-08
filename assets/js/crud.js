function ajouterPlanter(plante) {
  if (validation(plante)) {
    errorMessage.classList.toggle("hidden");
    arryData.unshift(plante);
    localStorage.setItem("plants", JSON.stringify(arryData));
    referenceStock(arryData);
    numbreQuantity(arryData);
    numbreStock(arryData);
    affichageData(arryData);
   

    form.reset();
  } else {
    errorMessage.classList.remove("hidden");
  }
}

function modifierPlante() {
  let plante = arryData.find((plante) => plante.id == form.id.value);
  plante.name = form.name.value;
  ((plante.scientificName = form.scientificName.value),
    (plante.category = form.category.value));
  plante.exposition = form.exposition.value;
  plante.watering = form.watering.value;
  plante.quantity = Number(form.quantity.value);
  plante.price = Number(form.price.value);
  plante.image = form.image.value;
  localStorage.setItem("plants", JSON.stringify(arryData));
  affichageData(arryData);
  numbreQuantity(arryData);
  referenceStock(arryData);
  numbreStock(arryData);
  form.reset();
  modal.close();
}

function supprimerPlante(id) {
  if (confirm("Êtes-vous sûr de vouloir supprimer cette plante ?")) {
    arryData = arryData.filter((element) => id !== element.id);
    localStorage.setItem("plants", JSON.stringify(arryData));
    referenceStock(arryData);
    numbreStock(arryData);
    numbreQuantity(arryData);
    affichageData(arryData);
  }
}
