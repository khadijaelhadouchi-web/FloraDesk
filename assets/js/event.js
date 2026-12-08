let form = document.forms["form-ajouter"];
const btnSubmit = document.getElementById("btnSubmit");
const btnAnnuler = document.getElementById("btnAnnuler");
const modal = document.getElementById("modal");
const btnOpenModal = document.getElementById("btnOpenModal");

const menuBtn = document.getElementById("menuBtn");
const sidebar = document.getElementById("sidebar");
menuBtn.addEventListener("click", () => {
  sidebar.classList.toggle("hidden");
});
btnOpenModal.addEventListener("click", () => {
  modal.showModal();
  btnSubmit.textContent = " Ajouter à l'inventaire";
});
btnAnnuler.addEventListener("click", () => {
  form.reset();
  modal.close();
});





form.addEventListener("submit", (event) => {
  event.preventDefault();

  if (!form.id.value) {
    form.scientificName.readOnly = false;
    form.name.readOnly = false;
    form.exposition.classList.remove("pointer-events-none");
    form.watering.readOnly = false;
    form.image.readOnly = false;
    let plante = {
      id: Date.now(),
      name: form.name.value,
      scientificName: form.scientificName.value,
      category: form.category.value,
      exposition: form.exposition.value,
      watering: form.watering.value,
      quantity: Number(form.quantity.value),
      price: Number(form.price.value),
      image: form.image.value
    };
    ajouterPlanter(plante);
  } else {
    modifierPlante();
    form.id.value = "";
    // form.reset();
  }
});
