const KEY_CART = "bayiku_cart";
const KEY_ORDERS = "bayiku_orders";

function rupiah(n) { return "Rp " + Number(n).toLocaleString("id-ID"); }
function getProduct(id) { return PRODUCTS.find(function (p) { return p.id === id; }); }
function load(key) { try { return JSON.parse(localStorage.getItem(key)) || []; } catch (e) { return []; } }
function save(key, val) { localStorage.setItem(key, JSON.stringify(val)); }
function getCart() { return load(KEY_CART); }
function saveCart(c) { save(KEY_CART, c); updateBadge(); }

function toast(msg) { $("#toast").stop(true, true).text(msg).fadeIn(200).delay(1800).fadeOut(400); } // jQuery

function addToCart(id, ukuran, qty) {
  const cart = getCart();
  const p = getProduct(id);
  const ada = cart.find(function (i) { return i.id === id && i.ukuran === ukuran; });
  const sudah = ada ? ada.qty : 0;
  if (sudah + qty > p.stok) { toast("Stok " + p.nama + " tidak cukup"); return false; }
  if (ada) { ada.qty += qty; } else { cart.push({ id: id, ukuran: ukuran, qty: qty }); }
  saveCart(cart);
  toast(p.nama + " masuk keranjang");
  return true;
}

function updateBadge() {
  let total = 0;
  for (const item of getCart()) { total += item.qty; }
  document.querySelectorAll(".cart-count").forEach(function (el) { el.textContent = total; });
}

function productCard(p) {
  let opsi = "";
  for (const u of p.ukuran) { opsi += "<option>" + u + "</option>"; }
  return '<article class="card"><div class="thumb"><img src="' + p.gambar + '" alt="' + p.nama + '" loading="lazy"></div><h3>' + p.nama + '</h3>' +
    '<p class="muted">' + p.kategori + ' &middot; stok ' + p.stok + '</p><p class="price">' + rupiah(p.harga) + '</p>' +
    '<label>Ukuran <select data-size>' + opsi + '</select></label>' +
    '<button class="btn" data-add="' + p.id + '">+ Keranjang</button></article>';
}

function bindAddButtons(container) {
  container.addEventListener("click", function (e) {
    const btn = e.target.closest("[data-add]");
    if (!btn) return;
    const ukuran = btn.closest("article").querySelector("[data-size]").value;
    addToCart(Number(btn.dataset.add), ukuran, 1);
  });
}

document.addEventListener("DOMContentLoaded", function () {
  updateBadge();
  const file = location.pathname.split("/").pop() || "index.html";
  document.querySelectorAll("#menu a").forEach(function (a) {
    if (a.getAttribute("href") === file) a.classList.add("active");
  });
  document.getElementById("menuBtn").addEventListener("click", function () {
    document.getElementById("menu").classList.toggle("open");
  });
});
