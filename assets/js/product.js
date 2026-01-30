// assets/js/product.js
(function () {
  const products = window.SYRELLA_PRODUCTS || [];
  const params = new URLSearchParams(window.location.search);
  const productId = params.get("id");

  if (!productId || !products.length) {
    console.error("Product ID atau data produk tidak ditemukan");
    return;
  }

  const product = products.find(p => p.id === productId);
  if (!product) {
    console.error("Produk tidak ditemukan:", productId);
    return;
  }

  // ✅ ELEMENT (sesuai product.html kamu)
  const crumb = document.getElementById("crumbName");
  const titleEl = document.getElementById("pName");
  const priceEl = document.getElementById("pPrice");
  const descEl  = document.getElementById("pDesc");

  const mainImg = document.getElementById("mainImg");
  const thumbs  = document.getElementById("thumbs");

  const video1 = document.getElementById("video1");
  const video2 = document.getElementById("video2");

  const waBtn = document.getElementById("waOrderBtn");
  const waHeaderBtn = document.getElementById("waHeaderBtn");
  const waFab = document.getElementById("waFab");

  const yearEl = document.getElementById("year");
  if (yearEl) yearEl.textContent = new Date().getFullYear();

  // ✅ ISI DATA
  if (crumb) crumb.textContent = product.name;
  if (titleEl) titleEl.textContent = product.name;

  if (priceEl) {
    priceEl.textContent = new Intl.NumberFormat("id-ID", {
      style: "currency",
      currency: "IDR",
      maximumFractionDigits: 0
    }).format(product.price || 0);
  }

  if (descEl) descEl.textContent = product.description || "";

  // ✅ GAMBAR (maks 4)
  const imgs = Array.isArray(product.images) ? product.images.slice(0, 4) : [];
  if (imgs.length && mainImg) {
    mainImg.src = imgs[0];
    mainImg.alt = product.name;
  }

  if (thumbs) {
    thumbs.innerHTML = imgs.map((img, i) => `
      <div class="dot ${i === 0 ? "active" : ""}" data-i="${i}">
        <img src="${img}" alt="${product.name} ${i + 1}">
      </div>
    `).join("");

    thumbs.querySelectorAll(".dot").forEach(dot => {
      dot.addEventListener("click", () => {
        const i = Number(dot.getAttribute("data-i"));
        if (!Number.isNaN(i) && imgs[i] && mainImg) {
          mainImg.src = imgs[i];
          thumbs.querySelectorAll(".dot").forEach(d => d.classList.remove("active"));
          dot.classList.add("active");
        }
      });
    });
  }

  // ✅ VIDEO (maks 2) — kalau video2 tidak ada, tampilkan "belum tersedia"
  const vids = Array.isArray(product.unboxingVideos) ? product.unboxingVideos.slice(0, 2) : [];

  function renderVideo(container, src) {
    if (!container) return;

    if (!src) {
      container.innerHTML = `<div style="padding:14px;color:rgba(15,23,42,.65);font-size:13px;">
        Video belum tersedia
      </div>`;
      return;
    }

    container.innerHTML = `
      <video controls preload="metadata" playsinline style="width:100%;height:260px;display:block;">
        <source src="${src}" type="video/mp4">
        Browser kamu tidak mendukung video.
      </video>
    `;
  }

  renderVideo(video1, vids[0]);
  renderVideo(video2, vids[1]);

  // ✅ WHATSAPP (pakai nomor dari window.WHATSAPP_NUMBER)
  const waNumber = window.WHATSAPP_NUMBER || "6282311422096";
  const msg = encodeURIComponent(
    `Halo Syrella_Ceramic, saya mau pesan:\n\n${product.name}\nHarga: Rp ${Number(product.price || 0).toLocaleString("id-ID")}\n\nLink: ${location.href}`
  );
  const waLink = `https://wa.me/${waNumber}?text=${msg}`;

  if (waBtn) waBtn.href = waLink;
  if (waHeaderBtn) waHeaderBtn.href = waLink;
  if (waFab) waFab.href = waLink;
})();
