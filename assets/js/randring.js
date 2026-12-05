function affichageData(listeDesPlantes) {
  let cards = document.getElementById("containerPlant");

  cards.replaceChildren();

  listeDesPlantes.forEach((element) => {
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
    element.name,
  );
  let pScientificName = creerElement(
    "p",
    transformeClass("text-sm text-stone-500 italic"),
    element.scientificName,
  );

  let divInformation = creerElement(
    "div",
    transformeClass("mt-4 space-y-2 text-sm"),
    "",
  );
  let pCategorie = creerElement("p", "", `Categorie:${element.category}`);
  let pPrix = creerElement("p", "", `Prix:${element.price}`);

  let pStock;
  if (element.quantity <= 5) {
    pStock = creerElement(
      "p",
      transformeClass("border w-1/2 p-2 rounded-2xl text-center bg-[#A45048]"),
      `Stock:${element.quantity}`,
    );
  } else {
    pStock = creerElement(
      "p",
      transformeClass("border w-1/2 p-2 rounded-2xl text-center bg-[#578069]"),
      `Stock:${element.quantity}`,
    );
  }

  divInformation.append(pCategorie, pPrix, pStock);
  let divBtn = creerElement("div", transformeClass("flex gap-6 mt-4"), "");
  article.append(divImag, h3, pScientificName, divInformation, divBtn);
  let btnSupprimer = creerElement(
    "button",
    transformeClass(
      "shadow-lg shadow-[#A45048] border border-[#A45048] py-2 px-4 rounded-3xl",
    ),
    "supprimer",
  );

  btnSupprimer.addEventListener("click", () => {
    supprimerPlante(element.id);
  });

  let iconSupprimer = creerElement(
    "i",
    transformeClass("fa-solid fa-trash text-[#A45048]"),
    "",
  );
  btnSupprimer.appendChild(iconSupprimer);

  let btnModfier = creerElement(
    "button",
    transformeClass(
      "shadow-lg shadow-[#578069] border border-[#1D6B4F] py-2 px-4 rounded-3xl",
    ),
    "Modfier",
  );

  btnModfier.addEventListener("click", () => {
    remplirForm(element);
  });

  let iconModfier = creerElement(
    "i",
    transformeClass("fa-regular fa-pen-to-square text-[#1D6B4F]"),
    "",
  );

  btnModfier.appendChild(iconModfier);
  divBtn.append(btnSupprimer, btnModfier);

  return article;
}
