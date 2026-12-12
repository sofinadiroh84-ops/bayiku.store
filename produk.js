let kategoriAktif = "Semua";
const grid = document.getElementById("daftarProduk");

function tampil() {
  const kata = $("#cari").val().toLowerCase().trim(); // jQuery: live search
  let hasil = PRODUCTS.filter(function (p) {
    const cocokKat = kategoriAktif === "Semua" || p.kategori === kategoriAktif;
    return cocokKat && p.nama.toLowerCase().includes(kata);
  });
  const urut = document.getElementById("urut").value;
  if (urut === "murah") hasil.sort(function (a, b) { return a.harga - b.harga; });
  else if (urut === "mahal") hasil.sort(function (a, b) { return b.harga - a.harga; });
  else if (urut === "nama") hasil.sort(function (a, b) { return a.nama.localeCompare(b.nama); });

  grid.innerHTML = hasil.length ? hasil.map(productCard).join("") : "<p>Produk tidak ditemukan.</p>";
  document.getElementById("info").textContent = hasil.length + " produk ditampilkan";
}

document.addEventListener("DOMContentLoaded", function () {
  const daftar = ["Semua"];
  for (const p of PRODUCTS) { if (!daftar.includes(p.kategori)) daftar.push(p.kategori); }
  const chips = document.getElementById("filterKategori");
  const param = new URLSearchParams(location.search).get("kategori");
  if (param && daftar.includes(param)) kategoriAktif = param;

  function buatChips() {
    chips.innerHTML = daftar.map(function (k) {
      return '<button class="chip' + (k === kategoriAktif ? " active" : "") + '" data-k="' + k + '">' + k + "</button>";
    }).join("");
  }
  chips.addEventListener("click", function (e) {
    const b = e.target.closest("[data-k]");
    if (!b) return;
    kategoriAktif = b.dataset.k; buatChips(); tampil();
  });
  $("#cari").on("input", tampil);
  document.getElementById("urut").addEventListener("change", tampil);
  bindAddButtons(grid);
  buatChips(); tampil();
});
