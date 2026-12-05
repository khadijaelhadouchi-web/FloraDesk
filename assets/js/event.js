let form = document.forms["form-ajouter"];

form.addEventListener("submit", (event) => {
  event.preventDefault();

  if (!form.id.value) {
    let plante = {
      id: Date.now(),
      name: form.name.value,
      scientificName: form.scientificName.value,
      category: form.category.value,
      exposition: form.exposition.value,
      watering: form.watering.value,
      quantity: Number(form.quantity.value),
      price: Number(form.price.value),
      image: form.image.value,
    };

    ajouterPlanter(plante);
  } else {
    modifierPlante();
    form.id.value = "";
    form.reset();
  }
});

function ajouterLesEvenements() {
  let inputRecherche = document.getElementById("rechercheName");
  inputRecherche.addEventListener("input", rechercheParNom);

  let selectCategory = document.getElementById("selectCategory");
  selectCategory.addEventListener("change", filterParCategorie());

  let selectTri = document.getElementById("tri");
  selectTri.addEventListener("change", tri);
}

let arryData = JSON.parse(localStorage.getItem("plants")) || [];

let errorMessage = document.querySelector("#errorMessage");
let newData = [];

function getData() {
  if (arryData.length == 0) {
    fetch("./plants.json")
      .then((reponse) => reponse.json())
      .then((data) => {
        arryData = data.plants;

        main(arryData);
        localStorage.setItem("plants", JSON.stringify(arryData));
      });
  } else {
    main(arryData);
  }
}

function main(arryData) {
  affichageData(arryData);
  referenceStock(arryData);
  numbreQuantity(arryData);
  numbreStock(arryData);
}

getData();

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
ajouterLesEvenements();

function rechercheParNom(event) {
  console.log(event);
  newData = arryData.filter(
    (plante) =>
      plante.name.toUpperCase().includes(event.target.value.toUpperCase()) ||
      plante.scientificName
        .toUpperCase()
        .includes(event.target.value.toUpperCase()),
  );

  affichageData(newData);
  filterParCategorie(event);
  // tri(resultatDeRecherche);
}

function filterParCategorie(evente) {
  console.log(newData);
  newData = newData.filter((plante) =>
    plante.category.includes(event.target.value),
  );
  affichageData(newData);
  // tri(resultSelect);
}

function tri() {
  // let resultTri = triPar(selectTri.value, data);
  // affichageData(resultTri);
  // filterParCategorie(resultTri);
  // rechercheParNom(resultTri);
}

function triPar(selectValue, data) {
  if (selectValue.includes("name")) {
    if (selectValue == "name-A") {
      console.log("aa");
      return data.toSorted((a, b) => a.name.localeCompare(b.name));
    } else {
      console.log("zz");
      return data.toSorted((a, b) => b.name.localeCompare(a.name));
    }
  }
  if (selectValue.includes("inventaire")) {
    if (selectValue == "inventaire-Prix") {
      console.log("price");
      return data.toSorted((a, b) => a.price - b.price);
    } else {
      console.log("qauntity");
      return data.toSorted((a, b) => a.quantity - b.quantity);
    }
  } else {
    return data;
  }
}
