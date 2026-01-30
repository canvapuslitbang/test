// assets/js/home.js
(function () {
  const products = window.SYRELLA_PRODUCTS || [];

  const productCount = document.getElementById("productCount");
  const year = document.getElementById("year");

  const waFab = document.getElementById("waFab");
  const waCatalogBtn = document.getElementById("waCatalogBtn");

  if (year) year.textContent = new Date().getFullYear();
  if (productCount) productCount.textContent = `${products.length} Produk`;

  const waNumber = window.WHATSAPP_NUMBER || "";
  const waBase = `https://wa.me/${encodeURIComponent(waNumber)}`;
  const msg = encodeURIComponent("Halo Syrella_Ceramic, saya mau tanya katalog hampers lebaran.");
  const waLink = `${waBase}?text=${msg}`;

  if (waFab) waFab.href = waLink;
  if (waCatalogBtn) waCatalogBtn.href = waLink;
})();
