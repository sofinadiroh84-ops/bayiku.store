const STATUS = ["Diproses", "Dikemas", "Dikirim", "Selesai"];
const box = document.getElementById("daftarPesanan");

function render() {
  const orders = load(KEY_ORDERS);
  if (orders.length === 0) { box.innerHTML = '<p>Belum ada pesanan. <a href="produk.html">Mulai belanja</a></p>'; return; }
  box.innerHTML = orders.map(function (o, i) {
    let daftar = "";
    for (const it of o.items) { daftar += "<li>" + it.nama + " (" + it.ukuran + ") x" + it.qty + " - " + rupiah(it.harga * it.qty) + "</li>"; }
    const final = o.status === STATUS[STATUS.length - 1];
    return '<article class="order"><header><h3>' + o.id + '</h3><span class="badge s' + STATUS.indexOf(o.status) + '">' + o.status + '</span></header>' +
      '<p class="muted">' + o.tanggal + ' &middot; ' + o.pembeli.nama + ' (' + o.pembeli.telp + ') &middot; ' + o.pembayaran + '</p>' +
      '<p class="muted">' + o.pembeli.alamat + ', ' + o.pembeli.wilayah + '</p><ul>' + daftar + '</ul>' +
      '<p><strong>Total: ' + rupiah(o.total) + '</strong></p>' +
      '<button class="btn small" data-next="' + i + '"' + (final ? " disabled" : "") + '>Perbarui Status</button> ' +
      '<button class="btn small danger" data-del="' + i + '">Hapus</button></article>';
  }).join("");
}

document.addEventListener("DOMContentLoaded", function () {
  box.addEventListener("click", function (e) {
    const orders = load(KEY_ORDERS);
    if (e.target.dataset.next !== undefined) {
      const o = orders[Number(e.target.dataset.next)];
      o.status = STATUS[Math.min(STATUS.indexOf(o.status) + 1, STATUS.length - 1)];
    } else if (e.target.dataset.del !== undefined) {
      orders.splice(Number(e.target.dataset.del), 1);
    } else { return; }
    save(KEY_ORDERS, orders); render();
  });
  document.getElementById("hapusSemua").addEventListener("click", function () {
    if (confirm("Hapus semua riwayat pesanan?")) { save(KEY_ORDERS, []); render(); }
  });
  render();
});
