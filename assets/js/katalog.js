// assets/js/katalog.js
(function () {
  const products = window.SYRELLA_PRODUCTS || [];

  const grid = document.getElementById("productGrid");
  const catalogCount = document.getElementById("catalogCount");
  const year = document.getElementById("year");

  const waFab = document.getElementById("waFab");
  const waCatalogBtn = document.getElementById("waCatalogBtn");

  if (year) year.textContent = new Date().getFullYear();
  if (catalogCount) catalogCount.textContent = `${products.length} Produk`;

  const waNumber = window.WHATSAPP_NUMBER || "";
  const waBase = `https://wa.me/${encodeURIComponent(waNumber)}`;
  const msg = encodeURIComponent("Halo Syrella_Ceramic, saya mau pesan hampers lebaran. Bisa dibantu?");
  const waLink = `${waBase}?text=${msg}`;

  if (waFab) waFab.href = waLink;
  if (waCatalogBtn) waCatalogBtn.href = waLink;

  function formatIDR(n) {
    return new Intl.NumberFormat("id-ID", {
      style: "currency",
      currency: "IDR",
      maximumFractionDigits: 0,
    }).format(n);
  }

  function escapeHtml(str) {
    return String(str)
      .replaceAll("&", "&amp;")
      .replaceAll("<", "&lt;")
      .replaceAll(">", "&gt;")
      .replaceAll('"', "&quot;")
      .replaceAll("'", "&#039;");
  }

  if (!grid) return;

  grid.innerHTML = products
    .map((p) => {
      const img = p.images?.[0] || "";
      const badge = p.badge ? `<div class="badge">${escapeHtml(p.badge)}</div>` : "";

      return `
        <a class="card" href="./product.html?id=${encodeURIComponent(p.id)}">
          <div class="thumb">
            ${badge}
            <img src="${img}" alt="${escapeHtml(p.name)}" />
          </div>
          <div class="card-body">
            <h3 class="card-title">${escapeHtml(p.name)}</h3>
            <div class="price">${formatIDR(p.price)}</div>
          </div>
        </a>
      `;
    })
    .join("");
})();
