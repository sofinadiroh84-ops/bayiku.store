let diskonPersen = 0;
const $id = function (i) { return document.getElementById(i); };

function hitung() {
  let sub = 0;
  for (const it of getCart()) { sub += getProduct(it.id).harga * it.qty; }
  const diskon = Math.round(sub * diskonPersen);
  const wil = $id("wilayah").value;
  const ongkir = (sub > 0 && wil) ? ONGKIR[wil] : 0;
  $id("subtotal").textContent = rupiah(sub);
  $id("diskon").textContent = "- " + rupiah(diskon);
  $id("ongkir").textContent = rupiah(ongkir);
  $id("total").textContent = rupiah(sub - diskon + ongkir);
  return { sub: sub, diskon: diskon, ongkir: ongkir, total: sub - diskon + ongkir };
}

function render() {
  const cart = getCart();
  const box = $id("isiKeranjang");
  if (cart.length === 0) {
    box.innerHTML = '<p>Keranjang kosong. <a href="produk.html">Belanja dulu</a></p>';
  } else {
    box.innerHTML = cart.map(function (it, i) {
      const p = getProduct(it.id);
      return '<article class="item"><span class="thumb sm"><img src="' + p.gambar + '" alt="' + p.nama + '"></span><div class="grow"><h3>' + p.nama + '</h3>' +
        '<p class="muted">Ukuran: ' + it.ukuran + ' &middot; ' + rupiah(p.harga) + '</p></div>' +
        '<div class="qty"><button data-act="min" data-i="' + i + '">-</button><span>' + it.qty + '</span><button data-act="plus" data-i="' + i + '">+</button></div>' +
        '<strong>' + rupiah(p.harga * it.qty) + '</strong><button class="x" data-act="del" data-i="' + i + '" aria-label="Hapus">&times;</button></article>';
    }).join("");
  }
  hitung();
}

function setErr(input, msg) {
  input.nextElementSibling.textContent = msg;
  input.classList.toggle("invalid", msg !== "");
  return msg === "";
}

function validasi() {
  const nama = $id("nama"), email = $id("email"), telp = $id("telp"), alamat = $id("alamat"), wil = $id("wilayah"), bayar = $id("bayar");
  const hasil = [
    setErr(nama, nama.value.trim().length < 3 ? "Nama minimal 3 karakter" : ""),
    setErr(email, /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email.value) ? "" : "Format email tidak valid"),
    setErr(telp, /^08\d{8,11}$/.test(telp.value) ? "" : "No. HP harus diawali 08 (10-13 digit)"),
    setErr(alamat, alamat.value.trim().length < 10 ? "Alamat minimal 10 karakter" : ""),
    setErr(wil, wil.value === "" ? "Pilih wilayah" : ""),
    setErr(bayar, bayar.value === "" ? "Pilih metode pembayaran" : "")
  ];
  return !hasil.includes(false);
}

document.addEventListener("DOMContentLoaded", function () {
  for (const w in ONGKIR) { $id("wilayah").innerHTML += "<option value='" + w + "'>" + w + " (" + rupiah(ONGKIR[w]) + ")</option>"; }

  $id("isiKeranjang").addEventListener("click", function (e) {
    const b = e.target.closest("[data-act]");
    if (!b) return;
    const cart = getCart(), i = Number(b.dataset.i), act = b.dataset.act;
    if (act === "plus") {
      if (cart[i].qty < getProduct(cart[i].id).stok) cart[i].qty++; else toast("Stok maksimal tercapai");
    } else if (act === "min") {
      cart[i].qty--; if (cart[i].qty <= 0) cart.splice(i, 1);
    } else { cart.splice(i, 1); }
    saveCart(cart); render();
  });

  $id("btnPromo").addEventListener("click", function () {
    const kode = $id("kodePromo").value.trim().toUpperCase();
    if (PROMO[kode]) { diskonPersen = PROMO[kode]; toast("Promo " + kode + " dipakai"); }
    else { diskonPersen = 0; toast("Kode promo tidak valid"); }
    hitung();
  });
  $id("wilayah").addEventListener("change", hitung);

  $id("formCheckout").addEventListener("submit", function (e) {
    e.preventDefault();
    if (getCart().length === 0) { toast("Keranjang masih kosong"); return; }
    if (!validasi()) { toast("Periksa kembali isian form"); return; }
    const h = hitung();
    const orders = load(KEY_ORDERS);
    orders.unshift({
      id: "ORD-" + Date.now(),
      tanggal: new Date().toLocaleString("id-ID"),
      pembeli: { nama: $id("nama").value.trim(), telp: $id("telp").value, alamat: $id("alamat").value.trim(), wilayah: $id("wilayah").value },
      pembayaran: $id("bayar").value,
      items: getCart().map(function (it) { const p = getProduct(it.id); return { nama: p.nama, ukuran: it.ukuran, qty: it.qty, harga: p.harga }; }),
      total: h.total,
      status: "Diproses"
    });
    save(KEY_ORDERS, orders);
    saveCart([]);
    location.href = "pesanan.html";
  });
  render();
});
