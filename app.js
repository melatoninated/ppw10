const externalButton = document.getElementById("externalButton");
const externalResult = document.getElementById("externalResult");

externalButton.addEventListener("click", function () {
  externalResult.innerHTML =
    "Halo, ini adalah pesan dari file app.js. Contoh ini menunjukkan penggunaan JavaScript external pada halaman HTML.";
});
