let arryData = [];
let errorMessage = document.querySelector("#errorMessage");
console.log(errorMessage);
fetch("./plants.json")
  .then((reponse) => reponse.json())
  .then((data) => {
    console.log(data.plants);
     arryData = data.plants;

    affichageData(arryData);

    referenceStock(arryData);
    numbreQuantity(arryData);
    numbreStock(arryData);
   
  });

function affichageData(data) {
  let cards = document.getElementById("containerPlant");

  cards.replaceChildren();

  data.forEach((element) => {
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
    "",
  );

  let divImag = creerElement(
    "div",
    transformeClass("h-40 bg-green-100 rounded-lg overflow-hidden"),
    "",
  );
  // article.appendChild(divImag)
  let image = creerElement(
    "img",
    transformeClass("w-full h-full object-cover"),
    "",
  );
  image.setAttribute(
    "src",
    element.image !== ""
      ? element.image
      : "https://cdn.vectorstock.com/i/500p/06/30/cute-cartoon-plant-in-brown-pot-vector-62410630.jpg",
  );
  divImag.appendChild(image);
  let h3 = creerElement(
    "h3",
    transformeClass("font-bold text-lg mt-4"),
    `${element.name}`,
  );
  // article.appendChild(h3)
  let pScientificName = creerElement(
    "p",
    transformeClass("text-sm text-stone-500 italic"),
    `${element.scientificName}`,
  );

  let divInformation = creerElement(
    "div",
    transformeClass("mt-4 space-y-2 text-sm"),
    "",
  );
  let pCategorie = creerElement("p", "", `Categorie:${element.category}`);
  let pPrix = creerElement("p", "", `Prix:${element.price}`);
  let pStock = creerElement("p", "", `Stock:${element.quantity}`);
  divInformation.append(pCategorie, pPrix, pStock);
  let divBtn = creerElement("div", transformeClass("flex gap-6 mt-4"), "");
  article.append(divImag, h3, pScientificName, divInformation, divBtn);
  let btnSupprimer = creerElement(
    "button",
    transformeClass("bg-red-800 p-1 text-red-200 rounded-xl"),
    "supprimer",
  );
  btnSupprimer.addEventListener("click",()=>{supprimerPlante(element.id)}
    )
  let iconSupprimer = creerElement(
    "i",
    transformeClass("fa-solid fa-trash"),
    "",
  );
  btnSupprimer.appendChild(iconSupprimer);
  let btnModfier = creerElement(
    "button",
    transformeClass("bg-green-800 p-1 text-green-200 rounded-xl"),
    "Modfier",
  );
  let iconModfier = creerElement(
    "i",
    transformeClass("fa-regular fa-pen-to-square"),
    "",
  );
  btnModfier.appendChild(iconModfier);
  divBtn.append(btnSupprimer, btnModfier);
  return article;
}
 function supprimerPlante(id){
  arryData=arryData.filter(element=>id!==element.id);
  affichageData(arryData)


}

function referenceStock(data) {
  let pReference = document.getElementById("referenceStock");
  let total= data.filter(element=>element.quantity!=0).reduce((acc)=>acc+1,0);
  pReference.innerText = total;
}
function numbreQuantity(data) {
  let pDesponibles = document.getElementById("unitesDesponibles");
  let total = data.reduce((acc,p) => acc + p.quantity, 0);

  pDesponibles.innerText = total;
}
function numbreStock(data) {
  let total = data.reduce((acc, p) => acc +( p.quantity * p.price), 0);

  let pStock = document.getElementById("valeurStock");

  pStock.innerText = `${total}DH`;
}
let form = document.forms["form-ajouter"];

form.addEventListener("submit", (event) => {
  event.preventDefault();
  let plante = {
    id: Date.now(),
    name: form.name.value,
    scientificName: form.scientificName.value,
    category: Number(form.category.value),
    exposition: form.exposition.value,
    watering: form.watering.value,
    quantity: Number(form.quantity.value),
    price: Number(form.price.value),
    image: form.image.value,
  };

  ajouterPlanter(plante);
});

function ajouterPlanter(plante) {
  if (validation(plante)) {
    errorMessage.classList.toggle("hidden");
    arryData.push(plante);
    referenceStock(arryData);
    numbreQuantity(arryData);
    numbreStock(arryData)
    affichageData(arryData);
    console.log(arryData);
    form.reset();
  } else {
    errorMessage.classList.remove("hidden");
  }
}

function validation(plante) {
  try {
    isNotEmpty(["Name", plante.name]);

    prixPositif(plante.price);
    return true;
  } catch (error) {
    errorMessage.innerText = error.message;
    return false;
  }
}

function isNotEmpty(input) {
  if (input[1] == "") throw new Error(`${input[0]} is empty`);
}
function prixPositif(prix) {
  if (prix <= 0) throw new Error("price negative");
}
