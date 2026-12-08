 let arryData = JSON.parse(localStorage.getItem("plants")) || [];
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
  filterParCategorie(arryData)
  tri(arryData)
}

getData();