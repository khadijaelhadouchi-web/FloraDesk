fetch("./plants.json")
  .then((reponse) => reponse.json())
  .then((data) => {
    console.log(data.plants);
    affichageData(data.plants);
  });

console.log(cards);
function affichageData(data) {
  let cards = document.getElementById("containerPlant");
  data.forEach((element) => {
    cards.innerHTML += `   <article class="bg-white border border-stone-200 rounded-xl p-5">
          <div class="h-40 bg-green-100 rounded-lg overflow-hidden">
            <img src="${element.image}"
              alt="Monstera" class="w-full h-full object-cover">
          </div>
          <h3 class="font-bold text-lg mt-4">Monstera</h3>
          <p class="text-sm text-stone-500 italic">Monstera deliciosa</p>
          <div class="mt-4 space-y-2 text-sm">
            <p>Catégorie : <strong>Plante d'intérieur</strong></p>
            <p>Prix : <strong>185 DH</strong></p>
            <p>Stock : <strong>42 unités</strong></p>
          </div>
          <div class="flex gap-6 mt-4">
            <button type="button" class="bg-red-800 p-1 text-red-200 rounded-xl">supprimer <i
                class="fa-solid fa-trash"></i></button>
            <button type="button" class="bg-green-800 p-1 text-green-200 rounded-xl">Modfier <i
                class="fa-regular fa-pen-to-square"></i></button>
          </div>
        </article>
                `;
  });
}
