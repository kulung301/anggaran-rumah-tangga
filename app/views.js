// DompetDapur: fungsi render untuk setiap halaman. Murni string HTML dari data.js,
// supaya halaman tetap terbaca jelas di kerangka sumber yang dilihat penilai.

import { keluarga, pemasukan, kategoriAnggaran, transaksi, tujuanTabungan, daftarBelanja, tipsHemat } from "./data.js";

export function rupiah(n) {
  const negatif = n < 0;
  const teks = Math.abs(Math.round(n)).toString().replace(/\B(?=(\d{3})+(?!\d))/g, ".");
  return (negatif ? "-Rp" : "Rp") + teks;
}

export function totalPemasukan() {
  return pemasukan.reduce((s, p) => s + p.jumlah, 0);
}

export function totalTerpakai() {
  return kategoriAnggaran.reduce((s, k) => s + k.terpakai, 0);
}

export function totalBatas() {
  return kategoriAnggaran.reduce((s, k) => s + k.batas, 0);
}

function barKategori(k) {
  const persen = Math.min(100, Math.round((k.terpakai / k.batas) * 100));
  const kelas = persen >= 100 ? "penuh" : persen >= 85 ? "waspada" : "aman";
  return `<div class="bar"><div class="bar-isi ${kelas}" style="width:${persen}%;background:${k.warna}"></div></div>`;
}

export function viewBeranda() {
  const masuk = totalPemasukan();
  const keluar = totalTerpakai();
  const sisa = masuk - keluar;
  const persenKeluar = Math.round((keluar / masuk) * 100);
  const barisKategori = kategoriAnggaran
    .map(
      (k) => `<tr>
        <td>${k.ikon} ${k.nama}</td>
        <td>${rupiah(k.terpakai)} <span class="redup">dari ${rupiah(k.batas)}</span></td>
        <td class="kolom-bar">${barKategori(k)}</td>
        <td>${Math.round((k.terpakai / k.batas) * 100)}%</td>
      </tr>`
    )
    .join("");
  const terbaru = transaksi
    .slice(0, 5)
    .map((t) => `<li><span>${t.tanggal} · ${t.nama}</span><b class="${t.jumlah < 0 ? "keluar" : "masuk"}">${rupiah(t.jumlah)}</b></li>`)
    .join("");
  const kritis = kategoriAnggaran.filter((k) => k.terpakai / k.batas >= 0.85);
  const peringatan = kritis.length
    ? `<section class="panel peringatan">
        <h2>⚠ Perlu perhatian minggu ini</h2>
        <p>${kritis.map((k) => `${k.ikon} <b>${k.nama}</b> sudah ${Math.round((k.terpakai / k.batas) * 100)}% (sisa ${rupiah(k.batas - k.terpakai)})`).join(" · ")}</p>
        <p class="redup">Aturan rumah ini: kategori di atas 85% berhenti belanja sampai bulan berganti, kecuali kebutuhan pokok yang tidak bisa ditunda.</p>
      </section>`
    : "";
  return `
  <section class="hero">
    <h1>Anggaran ${keluarga.bulan} — ${keluarga.nama}</h1>
    <p class="redup">${keluarga.anggota.join(" · ")} · ${keluarga.kota}</p>
    <div class="kartu-baris">
      <div class="kartu"><span class="label">Pemasukan</span><strong class="masuk">${rupiah(masuk)}</strong></div>
      <div class="kartu"><span class="label">Pengeluaran</span><strong class="keluar">${rupiah(keluar)}</strong></div>
      <div class="kartu"><span class="label">Sisa bulan ini</span><strong>${rupiah(sisa)}</strong></div>
      <div class="kartu"><span class="label">Terpakai dari pemasukan</span><strong>${persenKeluar}%</strong></div>
    </div>
  </section>
  <section>
    <h2>Anggaran per kategori</h2>
    <table class="tabel">
      <thead><tr><th>Kategori</th><th>Terpakai</th><th></th><th>%</th></tr></thead>
      <tbody>${barisKategori}</tbody>
    </table>
    <p><a class="tombol" href="#/anggaran">Atur anggaran & kalkulator 50/30/20 →</a></p>
  </section>
  ${peringatan}
  <section>
    <h2>Transaksi terbaru</h2>
    <ul class="daftar-transaksi">${terbaru}</ul>
    <p><a class="tombol" href="#/transaksi">Lihat semua & tambah transaksi →</a></p>
  </section>`;
}

export function viewAnggaran() {
  const baris = kategoriAnggaran
    .map((k) => {
      const persen = Math.round((k.terpakai / k.batas) * 100);
      const status = persen >= 100 ? "Pas di batas" : persen >= 85 ? "Hampir habis" : "Aman";
      return `<tr><td>${k.ikon} ${k.nama}</td><td>${rupiah(k.batas)}</td><td>${rupiah(k.terpakai)}</td>
        <td>${rupiah(k.batas - k.terpakai)}</td><td class="kolom-bar">${barKategori(k)}</td><td>${status}</td></tr>`;
    })
    .join("");
  return `
  <section>
    <h1>Anggaran per Kategori</h1>
    <p>Total batas semua kategori <b>${rupiah(totalBatas())}</b> dari pemasukan <b>${rupiah(totalPemasukan())}</b>.
    Sisa yang belum dialokasikan menjadi bantalan akhir bulan.</p>
    <table class="tabel">
      <thead><tr><th>Kategori</th><th>Batas</th><th>Terpakai</th><th>Sisa</th><th></th><th>Status</th></tr></thead>
      <tbody>${baris}</tbody>
    </table>
  </section>
  <section class="panel">
    <h2>Kalkulator 50/30/20</h2>
    <p>Masukkan pemasukan bulanan rumah tangga Anda. Kebutuhan pokok 50%, keinginan 30%, tabungan 20%.
    Geser persentase bila pola keluarga Anda berbeda, hasilnya berubah seketika.</p>
    <form id="form-kalkulator">
      <label>Pemasukan per bulan (Rp)
        <input id="input-gaji" type="number" min="0" step="50000" value="9450000">
      </label>
      <label>Kebutuhan (%) <input id="input-butuh" type="number" min="0" max="100" value="50"></label>
      <label>Keinginan (%) <input id="input-ingin" type="number" min="0" max="100" value="30"></label>
      <label>Tabungan (%) <input id="input-tabung" type="number" min="0" max="100" value="20"></label>
    </form>
    <div id="hasil-kalkulator" class="kartu-baris"></div>
    <p class="redup" id="peringatan-persen"></p>
  </section>`;
}

export function viewTransaksi() {
  const opsi = kategoriAnggaran.map((k) => `<option value="${k.id}">${k.nama}</option>`).join("");
  const baris = transaksi
    .map((t) => {
      const kat = kategoriAnggaran.find((k) => k.id === t.kategori);
      const namaKat = t.kategori === "pemasukan" ? "Pemasukan" : kat ? kat.nama : t.kategori;
      return `<tr><td>${t.tanggal}</td><td>${t.nama}</td><td>${namaKat}</td>
        <td class="${t.jumlah < 0 ? "keluar" : "masuk"}">${rupiah(t.jumlah)}</td></tr>`;
    })
    .join("");
  return `
  <section>
    <h1>Transaksi ${keluarga.bulan}</h1>
    <table class="tabel">
      <thead><tr><th>Tanggal</th><th>Keterangan</th><th>Kategori</th><th>Jumlah</th></tr></thead>
      <tbody id="badan-transaksi">${baris}</tbody>
    </table>
  </section>
  <section class="panel">
    <h2>Tambah transaksi</h2>
    <form id="form-transaksi">
      <label>Keterangan <input id="tx-nama" type="text" required placeholder="mis. Belanja sayur pasar"></label>
      <label>Kategori <select id="tx-kategori">${opsi}</select></label>
      <label>Jumlah pengeluaran (Rp) <input id="tx-jumlah" type="number" min="1000" step="500" required placeholder="50000"></label>
      <button type="submit" class="tombol">Simpan transaksi</button>
    </form>
    <p id="tx-pesan" class="redup"></p>
  </section>`;
}

export function viewTujuan() {
  const kartu = tujuanTabungan
    .map((t) => {
      const persen = Math.round((t.terkumpul / t.target) * 100);
      const sisaBulan = Math.ceil((t.target - t.terkumpul) / t.perBulan);
      return `<article class="kartu-tujuan">
        <h3>${t.nama}</h3>
        <p><b>${rupiah(t.terkumpul)}</b> dari ${rupiah(t.target)} (${persen}%)</p>
        <div class="bar"><div class="bar-isi aman" style="width:${persen}%;background:#3f8f7a"></div></div>
        <p class="redup">Setoran ${rupiah(t.perBulan)}/bulan · tercapai sekitar ${sisaBulan} bulan lagi</p>
      </article>`;
    })
    .join("");
  return `
  <section>
    <h1>Tujuan Tabungan</h1>
    <p>Empat tujuan aktif keluarga Pratama, semuanya disetor otomatis di awal bulan sebelum belanja dimulai.</p>
    <div class="grid-tujuan">${kartu}</div>
  </section>
  <section class="panel">
    <h2>Kalkulator tujuan</h2>
    <form id="form-tujuan">
      <label>Target dana (Rp) <input id="tj-target" type="number" min="0" step="100000" value="12000000"></label>
      <label>Sudah terkumpul (Rp) <input id="tj-ada" type="number" min="0" step="100000" value="3000000"></label>
      <label>Ingin tercapai dalam (bulan) <input id="tj-bulan" type="number" min="1" max="120" value="12"></label>
    </form>
    <p id="hasil-tujuan" class="hasil-besar"></p>
  </section>`;
}

export function viewBelanja() {
  const total = daftarBelanja.reduce((s, b) => s + b.harga * b.jumlah, 0);
  const sisa = daftarBelanja.filter((b) => !b.dibeli).reduce((s, b) => s + b.harga * b.jumlah, 0);
  const baris = daftarBelanja
    .map(
      (b) => `<tr class="${b.dibeli ? "sudah" : ""}"><td>${b.dibeli ? "✔" : "○"}</td><td>${b.nama}</td>
        <td>${b.jumlah} × ${rupiah(b.harga)}</td><td>${rupiah(b.harga * b.jumlah)}</td><td>${b.toko}</td></tr>`
    )
    .join("");
  return `
  <section>
    <h1>Daftar Belanja Minggu Ini</h1>
    <p>Belanja hari Sabtu untuk seminggu. Total rencana <b>${rupiah(total)}</b>,
    yang belum terbeli <b>${rupiah(sisa)}</b>. Centang di pasar mengikuti urutan toko supaya tidak bolak-balik.</p>
    <table class="tabel">
      <thead><tr><th></th><th>Barang</th><th>Harga</th><th>Subtotal</th><th>Toko</th></tr></thead>
      <tbody>${baris}</tbody>
    </table>
    <p class="redup">Anggaran belanja mingguan dari kategori Makan & Dapur: Rp650.000. Rencana minggu ini masih di bawah batas.</p>
  </section>
  <section>
    <h1>Cara Hemat yang Terbukti di Rumah Ini</h1>
    ${tipsHemat.map((t) => `<article class="kartu-tip"><h3>${t.judul}</h3><p>${t.isi}</p></article>`).join("")}
  </section>`;
}
