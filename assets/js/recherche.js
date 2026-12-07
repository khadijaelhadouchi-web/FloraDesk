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
 rechercheParNom()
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
