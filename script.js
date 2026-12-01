let arryData=[]
let errorMessage=document.querySelector("#errorMessage")
console.log(errorMessage)
fetch("./plants.json")
  .then((reponse) => reponse.json())
  .then((data) => {
    console.log(data.plants);
    affichageData(data.plants);
    referenceStock(data.plants);
    numbreQuantity(data.plants);
    numbreStock(data.plants);
    arryData=data.plants;
  });

function affichageData(data) {
  let cards = document.getElementById("containerPlant");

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
  //   tag.classList = classList;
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
  image.setAttribute("src", element.image);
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

function referenceStock(data) {
  let pReference = document.getElementById("referenceStock");
  pReference.innerText = data.length;
}
function numbreQuantity(data) {
  let pDesponibles = document.getElementById("unitesDesponibles");
  let total = data.reduce((total, p) => total + p.quantity, 0);
  
  pDesponibles.innerText = total;
}
function numbreStock(data) {
    let  total = data.reduce((total, p) => total + (p.quantity*p.price), 0)
   
  let pStock = document.getElementById("valeurStock");
 
 
  pStock.innerText = `${total}DH`;
}
const form=document.forms["form-ajouter"];
  function ajouterPlanter(name,scientificName,category,exposition,watering,quantity,price,image){
    let plante={
        id:Date.now(),
        name:name,
        scientificName:scientificName,
        category:category,
        exposition:exposition,
        watering:watering,
        quantity:quantity,
        price:price,
        image:image,

    
    }
    validation(plante)
    return plante
   
  }
  form.addEventListener("submit",event=>{
    event.preventDefault();

    console.log(event)
    const name=form.name.value;
    const scientificName=form.scientificName.value;
    const category=form.category.value;
    const exposition=form.exposition.value;
    const watering=form.watering.value;
    const quantity=form.quantity.value;
    const price=form.price.value;
    const image=form.image.value;
//    ajouterPlanter(name,scientificName,category,exposition,watering,quantity,price,image);
   arryData.push(ajouterPlanter(name,scientificName,category,exposition,watering,quantity,price,image))
   console.log(arryData)
  })
   function isNotEmpty(input){
    if(input!==""){
        return true;
    }else{
        return false;
    }
   }
    function validation(plante){
        console.log(plante)
       if(!isNotEmpty(plante.name)) {
         errorMessage.innerText="is empty";
       }else{
        errorMessage.classList.toggle("hidden")
       }
        if(plante.price){
            errorMessage.classList.toggle("hidden")
        }else{
            errorMessage.innerText="prix doit etre positif"
        }
    }
    function prixPositif(prix){
        if(Number(prix)>0){
            return true
        }else{
            return false
        }

    }
    function validQuantite(){
        
    }