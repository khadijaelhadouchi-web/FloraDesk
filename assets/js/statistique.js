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