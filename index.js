document.addEventListener("DOMContentLoaded", function () {
  const kategori = {};
  for (const p of PRODUCTS) { kategori[p.kategori] = (kategori[p.kategori] || 0) + 1; }
  let html = "";
  for (const nama in kategori) {
    html += '<a class="card cat" href="produk.html?kategori=' + encodeURIComponent(nama) + '"><h3>' + nama + '</h3><p class="muted">' + kategori[nama] + ' produk</p></a>';
  }
  document.getElementById("kategoriList").innerHTML = html;

  const box = document.getElementById("unggulan");
  box.innerHTML = PRODUCTS.slice(0, 4).map(productCard).join("");
  bindAddButtons(box);

  // jQuery: accordion FAQ
  $(".faq article p").hide();
  $(".faq article h3").on("click", function () { $(this).next("p").slideToggle(200); });
});
