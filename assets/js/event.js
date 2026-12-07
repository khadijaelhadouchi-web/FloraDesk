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
// function ajouterLesEvenements() {
//   let inputRecherche = document.getElementById("rechercheName");
//   inputRecherche.addEventListener("input", rechercheParNom);

//   let selectCategory = document.getElementById("selectCategory");
//   selectCategory.addEventListener("change", filterParCategorie);

//   let selectTri = document.getElementById("tri");
//   selectTri.addEventListener("change", tri);
// }

// let arryData = JSON.parse(localStorage.getItem("plants")) || [];

// let errorMessage = document.querySelector("#errorMessage");
// let newData = [];
// ajouterLesEvenements();
// donne fechie rechere 
// function rechercheParNom(event) {
//   console.log(event);
//   newData = arryData.filter(
//     (plante) =>
//       plante.name.toUpperCase().includes(event.target.value.toUpperCase()) ||
//       plante.scientificName
//         .toUpperCase()
//         .includes(event.target.value.toUpperCase()),
//   );

//   affichageData(newData);
//   filterParCategorie(event);
//   // tri(resultatDeRecherche);
// }

// function filterParCategorie(evente) {
//   console.log(newData);
//   newData = newData.filter((plante) =>
//     plante.category.includes(event.target.value),
//   );
//   affichageData(newData);
//   // tri(resultSelect);
// }

// function tri() {
//   // let resultTri = triPar(selectTri.value, data);
//   // affichageData(resultTri);
//   // filterParCategorie(resultTri);
//   // rechercheParNom(resultTri);
// }

// function triPar(selectValue, data) {
//   if (selectValue.includes("name")) {
//     if (selectValue == "name-A") {
//       console.log("aa");
//       return data.toSorted((a, b) => a.name.localeCompare(b.name));
//     } else {
//       console.log("zz");
//       return data.toSorted((a, b) => b.name.localeCompare(a.name));
//     }
//   }
//   if (selectValue.includes("inventaire")) {
//     if (selectValue == "inventaire-Prix") {
//       console.log("price");
//       return data.toSorted((a, b) => a.price - b.price);
//     } else {
//       console.log("qauntity");
//       return data.toSorted((a, b) => a.quantity - b.quantity);
//     }
//   } else {
//     return data;
//   }
// }

