function remplirForm(plante) {
   modal.showModal();
  btnSubmit.textContent = "Modifier";
  form.name.value = plante.name;
  form.scientificName.value = plante.scientificName;
  form.category.value = plante.category;
  form.exposition.value = plante.exposition;
  form.watering.value = plante.watering;
  form.quantity.value = plante.quantity;
  form.price.value = plante.price;
  form.image.value = plante.image;
  form.id.value = plante.id;
  form.name.readOnly = true;
  form.scientificName.readOnly = true;
  form.exposition.classList.add("pointer-events-none");
  form.watering.readOnly = true;
  form.image.readOnly = true;
  
}