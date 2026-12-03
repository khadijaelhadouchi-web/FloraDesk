let arryData = [];

let errorMessage = document.querySelector("#errorMessage");
console.log(errorMessage);
fetch("./plants.json")
  .then((reponse) => reponse.json())
  .then((data) => {
   
    arryData = data.plants;
    affichageData(arryData);
    referenceStock(arryData);
    numbreQuantity(arryData);
    numbreStock(arryData);
    tri(arryData)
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
  btnSupprimer.addEventListener("click", () => {
    supprimerPlante(element.id);
  });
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

  btnModfier.addEventListener("click", () => {
    remplirForm(element);
  });

  let iconModfier = creerElement(
    "i",
    transformeClass("fa-regular fa-pen-to-square"),
    "",
  );
  btnModfier.appendChild(iconModfier);
  divBtn.append(btnSupprimer, btnModfier);
  return article;
}
function supprimerPlante(id) {
  if (confirm("tu est sure suupremier")) {
    arryData = arryData.filter((element) => id !== element.id);

    referenceStock(arryData);
    numbreStock(arryData);
    numbreQuantity(arryData);
    affichageData(arryData);
  }
}
function remplirForm(plante) {
  form.name.value = plante.name;
  form.scientificName.value = plante.scientificName;
  form.category.value = plante.category;
  form.exposition.value = plante.exposition;
  form.watering.valu = plante.watering;
  form.quantity.value = plante.quantity;
  form.price.value = plante.price;
  form.image.value = plante.image;
  form.id.value = plante.id;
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
  affichageData(arryData);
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
  console.log(form.id.value);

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


function ajouterPlanter(plante) {
  if (validation(plante)) {
    errorMessage.classList.toggle("hidden");
    arryData.push(plante);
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
  });
}
rechercheParNom();
function filterParCategorie() {
  let selectCategory=document.getElementById("selectCategory");
  selectCategory.addEventListener("change",()=>{
    let resultSelect=arryData.filter(plante=>plante.category.includes(selectCategory.value))
    affichageData(resultSelect)
    tri(resultSelect)
  })
}
filterParCategorie();
function tri(data){
  let selectTri=document.getElementById("tri");
  selectTri.addEventListener('change',()=>{

    triPar(selectTri.value,data  );
    // if(selectTri.value=="name-A"){
    //  let sortAtoZ= data.toSorted((a,b)=> a.name.localeCompare(b.name)) 
    //  affichageData(sortAtoZ)
    // }
    //  if(selectTri.value=="name-Z"){
    //  let sortztoa= data.toSorted((a,b)=>b.name.localeCompare(a.name)) 
    //  console.log(sortztoa)
    //  affichageData(sortztoa)
    // }
    //  if(selectTri.value=="inventaire-Prix"){
    //  let sortPrice= data.toSorted((a,b)=> a.price- b.price) 
    //  affichageData(sortPrice)
    // }
    //  if(selectTri.value=="inventaire-Stock"){
    //  let sortStok= data.toSorted((a,b)=> a.quantity- b.quantity) 
    //  affichageData(sortStok)
    // }
    // if(selectTri.value==""){  
    //  affichageData(data)
    // }
    
   
  })

}
function triPar(selectValue,data  ){
  if(selectValue .includes("name")){
       if(selectValue == "name-A" ){  
        console.log("aa")  
         return affichageData(data.toSorted((a,b)=> a.name.localeCompare(b.name)) )
        }else{
          console.log("zz")
          return affichageData(data.toSorted((a,b)=> b.name.localeCompare(a.name)) )
          
        }
  } 
  if(selectValue .includes("inventaire")){
       if(selectValue == "inventaire-Prix" ){    
        console.log("price")
         return affichageData(data.toSorted((a,b)=> a.price- b.price)  )
        }else{
          console.log("qauntity")
          return affichageData(data.toSorted((a,b)=> a.quantity- b.quantity)  )
        }
  } else{
     return affichageData(data)
  }

}






