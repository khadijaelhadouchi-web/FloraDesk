let errorMessage = document.querySelector("#errorMessage");
let arryData = JSON.parse(localStorage.getItem("plants")) || [];

const menuBtn = document.getElementById("menuBtn");
const sidebar = document.getElementById("sidebar");

const btnSubmit = document.getElementById("btnSubmit");
const btnAnnuler = document.getElementById("btnAnnuler");
const modal = document.getElementById("modal");
const btnOpenModal = document.getElementById("btnOpenModal");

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

function getData() {
  if (arryData.length == 0) {
    fetch("assets/data/plants.json")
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
  rechercheParNom();
  filterParCategorie(arryData);
  tri(arryData);
}

getData();

function affichageData(arryData) {
  let cards = document.getElementById("containerPlant");
  console.log("afficher");
  cards.replaceChildren();
  arryData.forEach((element) => {
    let article = generateCard(element);
    cards.appendChild(article);
  });
}

function creerElement(tagName, classList, content) {
  let tag = document.createElement(tagName);

  if (Array.isArray(classList)) {
    classList.forEach((element) => {
      tag.classList.add(element);
    });
  }
  tag.innerText = content;
  return tag;
}

function transformeClass(text) {
  return text.split(" ");
}
function generateCard(element) {
  let article = creerElement(
    "article",
    transformeClass("bg-white border border-stone-200 rounded-xl p-5"),
    ""
  );

  let divImag = creerElement(
    "div",
    transformeClass("h-40 bg-green-100 rounded-lg overflow-hidden"),
    ""
  );
  // article.appendChild(divImag)
  let image = creerElement(
    "img",
    transformeClass("w-full h-full object-cover"),
    ""
  );
  image.setAttribute(
    "src",
    element.image !== ""
      ? element.image
      : "https://cdn.vectorstock.com/i/500p/06/30/cute-cartoon-plant-in-brown-pot-vector-62410630.jpg"
  );
  divImag.appendChild(image);
  let h3 = creerElement(
    "h3",
    transformeClass("font-bold text-lg mt-4"),
    `${element.name}`
  );
  // article.appendChild(h3)
  let pScientificName = creerElement(
    "p",
    transformeClass("text-sm text-stone-500 italic"),
    `${element.scientificName}`
  );

  let divInformation = creerElement(
    "div",
    transformeClass("mt-4 space-y-2 text-sm"),
    ""
  );
  let pCategorie = creerElement("p", "", `Categorie:${element.category}`);
  let pPrix = creerElement("p", "", `Prix:${element.price}`);
  let pStock;
  if (element.quantity <= 5) {
    pStock = creerElement(
      "p",
      transformeClass("border w-1/2 p-2 rounded-2xl text-center bg-[#A45048]"),
      `Stock:${element.quantity}`
    );
  } else {
    pStock = creerElement(
      "p",
      transformeClass("border w-1/2 p-2 rounded-2xl text-center bg-[#578069]"),
      `Stock:${element.quantity}`
    );
  }

  divInformation.append(pCategorie, pPrix, pStock);
  let divBtn = creerElement("div", transformeClass("flex gap-6 mt-4"), "");
  article.append(divImag, h3, pScientificName, divInformation, divBtn);
  let btnSupprimer = creerElement(
    "button",
    transformeClass(
      "shadow-lg shadow-[#A45048] border border-[#A45048] py-2 px-4 rounded-3xl"
    ),
    "supprimer"
  );
  btnSupprimer.addEventListener("click", () => {
    supprimerPlante(element.id);
  });
  let iconSupprimer = creerElement(
    "i",
    transformeClass("fa-solid fa-trash text-[#A45048]"),
    ""
  );
  btnSupprimer.appendChild(iconSupprimer);
  let btnModfier = creerElement(
    "button",
    transformeClass(
      "shadow-lg shadow-[#578069] border border-[#1D6B4F] py-2 px-4 rounded-3xl"
    ),
    "Modfier"
  );

  btnModfier.addEventListener("click", () => {
    remplirForm(element);
  });

  let iconModfier = creerElement(
    "i",
    transformeClass("fa-regular fa-pen-to-square text-[#1D6B4F]"),
    ""
  );
  btnModfier.appendChild(iconModfier);
  divBtn.append(btnSupprimer, btnModfier);
  return article;
}
function supprimerPlante(id) {
  if (confirm("tu est sure suupremier")) {
    arryData = arryData.filter((element) => id !== element.id);
    localStorage.setItem("plants", JSON.stringify(arryData));
    referenceStock(arryData);
    numbreStock(arryData);
    numbreQuantity(arryData);
    affichageData(arryData);
  }
}
function remplirForm(plante) {
  modal.showModal();
  btnSubmit.textContent = "Modifier";
  form.name.value = plante.name;
  form.scientificName.value = plante.scientificName;
  form.category.value = plante.category;
  form.exposition.value = plante.exposition;
  form.watering.valu = plante.watering;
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

function referenceStock(data) {
  let pReference = document.getElementById("referenceStock");
  let total = data
    .filter((element) => element.quantity != 0)
    .reduce((acc) => acc + 1, 0);
  pReference.innerText = total;
}
function numbreQuantity(data) {
  let pDesponibles = document.getElementById("unitesDesponibles");
  let total = data.reduce((acc, p) => acc + p.quantity, 0);

  pDesponibles.innerText = total;
}
function numbreStock(data) {
  let total = data.reduce((acc, p) => acc + p.quantity * p.price, 0);

  let pStock = document.getElementById("valeurStock");

  pStock.innerText = `${total}DH`;
}
let form = document.forms["form-ajouter"];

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

function ajouterPlanter(plante) {
  if (validation(plante)) {
    errorMessage.classList.toggle("hidden");
    arryData.unshift(plante);
    localStorage.setItem("plants", JSON.stringify(arryData));
    referenceStock(arryData);
    numbreQuantity(arryData);
    numbreStock(arryData);
    affichageData(arryData);
    console.log(arryData);

    form.reset();
  } else {
    errorMessage.classList.remove("hidden");
  }
}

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
function rechercheParNom() {
  let inputRecherche = document.getElementById("rechercheName");
  inputRecherche.addEventListener("input", () => {
    let resultRecherche = arryData.filter(
      (plante) =>
        plante.name
          .toUpperCase()
          .includes(inputRecherche.value.toUpperCase()) ||
        plante.scientificName
          .toUpperCase()
          .includes(inputRecherche.value.toUpperCase())
    );
    affichageData(resultRecherche);
    filterParCategorie(resultRecherche);
    tri(resultRecherche);
  });
}
function filterParCategorie(data) {
  let selectCategory = document.getElementById("selectCategory");
  selectCategory.addEventListener("change", () => {
    let resultSelect = data.filter((plante) =>
      plante.category.includes(selectCategory.value)
    );
    affichageData(resultSelect);
    tri(resultSelect);
  });
}
function tri(data) {
  let selectTri = document.getElementById("tri");
  selectTri.addEventListener("change", () => {
    let resultTri = triPar(selectTri.value, data);
    affichageData(resultTri);
    filterParCategorie(resultTri);
    rechercheParNom(resultTri);
  });
}
function triPar(selectValue, data) {
  if (selectValue.includes("name")) {
    if (selectValue == "name-A") {
      return data.toSorted((a, b) => a.name.localeCompare(b.name));
    } else {
      return data.toSorted((a, b) => b.name.localeCompare(a.name));
    }
  }
  if (selectValue.includes("inventaire")) {
    if (selectValue == "inventaire-Prix") {
      return data.toSorted((a, b) => a.price - b.price);
    } else {
      return data.toSorted((a, b) => a.quantity - b.quantity);
    }
  } else {
    return data;
  }
}
