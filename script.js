fetch("./plants.json")
  .then((reponse) => reponse.json())
  .then((data) => {
    console.log(data.plants);
    affichageData(data.plants);
    referenceStock(data.plants)
     numbreQuantity(data.plants)
     numbreStock(data.plants)
  });


function affichageData(data) {
  let cards = document.getElementById("containerPlant");
  
  data.forEach((element) => {
    
    let article=generateCard(element)
    cards.appendChild(article) ;
  });
}

function creerElement(tagName, classList, content) {
    let tag = document.createElement(tagName)
    tag.classList = classList;
    tag.innerText = content;
    return tag;
}

function transformeClass(text ){
    let result =text.split(",");
    return result
    // return result.join(" ");
    // return text.split(",").join(" ")
    
}
function generateCard(element){
    let article=creerElement("article",transformeClass("bg-white border border-stone-200 rounded-xl p-5"),"");
    
    // console.log( article)
    let divImag=creerElement("div",transformeClass("h-40 bg-green-100 rounded-lg overflow-hidden"),"");
    // article.appendChild(divImag)
    let image=creerElement("img",transformeClass("w-full h-full object-cover"),"");
    image.setAttribute("src",element.image)
    divImag.appendChild(image)
    let h3=creerElement("h3",transformeClass("font-bold text-lg mt-4"),`${element.name}`);
    // article.appendChild(h3)   
    let pScientificName=creerElement("p",transformeClass("text-sm text-stone-500 italic"),`${element.scientificName}`);
    
    let divInformation=creerElement("div",transformeClass("mt-4 space-y-2 text-sm"),"")
    let pCategorie=creerElement("p","",`Categorie:${element.category}`);
    let pPrix=creerElement("p","",`Prix:${element.price}`);
    let pStock=creerElement("p","",`Stock:${element.quantity}`);
    divInformation.append(pCategorie,pPrix,pStock)
    let divBtn=creerElement("div",transformeClass("flex gap-6 mt-4"),"")
    article.append(divImag,h3,pScientificName,divInformation,divBtn)
    let btnSupprimer=creerElement("button",transformeClass("bg-red-800 p-1 text-red-200 rounded-xl"),"supprimer");
    let iconSupprimer=creerElement("i",transformeClass("fa-solid fa-trash"),"");
    btnSupprimer.appendChild(iconSupprimer)
    let btnModfier=creerElement("button",transformeClass("bg-green-800 p-1 text-green-200 rounded-xl"),"Modfier");
    let iconModfier=creerElement("i",transformeClass("fa-regular fa-pen-to-square"),"");
    btnModfier.appendChild(iconModfier)
    divBtn.append(btnSupprimer,btnModfier)
    return article;

}

console.log("ggg jjjj poppop yyy".split(" "));
console.log("ggg jjjj poppop yyy".split(","));
console.log("ggg jjjj poppop yyy".split(" ,").join(" "));
 function referenceStock(data){
    console.log( data.length)
    let pReference=document.getElementById("referenceStock")
    pReference.innerText=data.length;
 }
  function numbreQuantity(data){
    let pDesponibles=document.getElementById("unitesDesponibles")
    let total=0;
    data.forEach(element=>{
        total+=element.quantity
    })
    pDesponibles.innerText= total

  }
  function numbreStock(data){
    let pStock=document.getElementById("valeurStock")
    let total=0;
    data.forEach(element=>{
        total+=element.quantity*element.price 
    })
    pStock.innerText=`${total}DH`
  }

// function affichageData(data) {
//   let cards = document.getElementById("#containerPlant");
//   data.forEach((element) => {
//     cards.innerHTML += `   <article class="bg-white border border-stone-200 rounded-xl p-5">
//           <div class="h-40 bg-green-100 rounded-lg overflow-hidden">
//             <img src="${element.image}"
//               alt="Monstera" class="w-full h-full object-cover">
//           </div>
//           <h3 class="font-bold text-lg mt-4">Monstera</h3>
//           <p class="text-sm text-stone-500 italic">Monstera deliciosa</p>
//           <div class="mt-4 space-y-2 text-sm">
//             <p>Catégorie : <strong>Plante d'intérieur</strong></p>
//             <p>Prix : <strong>185 DH</strong></p>
//             <p>Stock : <strong>42 unités</strong></p>
//           </div>
//           <div class="flex gap-6 mt-4">
//             <button type="button" class="bg-red-800 p-1 text-red-200 rounded-xl">supprimer <i
//                 class="fa-solid fa-trash"></i></button>
//             <button type="button" class="bg-green-800 p-1 text-green-200 rounded-xl">Modfier <i
//                 class="fa-regular fa-pen-to-square"></i></button>
//           </div>
//         </article>
//                 `;
//   });
// }
 
