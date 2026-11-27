// DompetDapur: router hash dan semua interaksi halaman (kalkulator, form transaksi, kalkulator tujuan).

import { viewBeranda, viewAnggaran, viewTransaksi, viewTujuan, viewBelanja, rupiah } from "./views.js";
import { kategoriAnggaran, transaksi } from "./data.js";

const app = document.getElementById("app");

const rute = {
  "/": viewBeranda,
  "/anggaran": viewAnggaran,
  "/transaksi": viewTransaksi,
  "/tujuan": viewTujuan,
  "/belanja": viewBelanja,
};

function jalurSaatIni() {
  const hash = window.location.hash.replace(/^#/, "");
  return rute[hash] ? hash : "/";
}

function tandaiNav(jalur) {
  document.querySelectorAll("nav a").forEach((a) => {
    a.classList.toggle("aktif", a.getAttribute("href") === "#" + jalur);
  });
}

function hitungKalkulator() {
  const gaji = Number(document.getElementById("input-gaji").value) || 0;
  const butuh = Number(document.getElementById("input-butuh").value) || 0;
  const ingin = Number(document.getElementById("input-ingin").value) || 0;
  const tabung = Number(document.getElementById("input-tabung").value) || 0;
  const hasil = document.getElementById("hasil-kalkulator");
  hasil.innerHTML = [
    ["Kebutuhan pokok", butuh],
    ["Keinginan", ingin],
    ["Tabungan & investasi", tabung],
  ]
    .map(([nama, p]) => `<div class="kartu"><span class="label">${nama} ${p}%</span><strong>${rupiah((gaji * p) / 100)}</strong></div>`)
    .join("");
  const total = butuh + ingin + tabung;
  document.getElementById("peringatan-persen").textContent =
    total === 100 ? "" : `Total persentase sekarang ${total}%, sesuaikan sampai 100% supaya seluruh pemasukan teralokasi.`;
}

function pasangKalkulator() {
  const form = document.getElementById("form-kalkulator");
  if (!form) return;
  form.addEventListener("input", hitungKalkulator);
  hitungKalkulator();
}

function pasangFormTransaksi() {
  const form = document.getElementById("form-transaksi");
  if (!form) return;
  form.addEventListener("submit", (e) => {
    e.preventDefault();
    const nama = document.getElementById("tx-nama").value.trim();
    const idKat = document.getElementById("tx-kategori").value;
    const jumlah = Number(document.getElementById("tx-jumlah").value) || 0;
    if (!nama || jumlah <= 0) return;
    const kat = kategoriAnggaran.find((k) => k.id === idKat);
    kat.terpakai += jumlah;
    transaksi.unshift({ tanggal: "Hari ini", nama, kategori: idKat, jumlah: -jumlah });
    const tr = document.createElement("tr");
    tr.innerHTML = `<td>Hari ini</td><td>${nama}</td><td>${kat.nama}</td><td class="keluar">${rupiah(-jumlah)}</td>`;
    document.getElementById("badan-transaksi").prepend(tr);
    document.getElementById("tx-pesan").textContent =
      `Tersimpan. Kategori ${kat.nama} kini terpakai ${rupiah(kat.terpakai)} dari batas ${rupiah(kat.batas)}.`;
    form.reset();
  });
}

function hitungTujuan() {
  const target = Number(document.getElementById("tj-target").value) || 0;
  const ada = Number(document.getElementById("tj-ada").value) || 0;
  const bulan = Math.max(1, Number(document.getElementById("tj-bulan").value) || 1);
  const perBulan = Math.max(0, Math.ceil((target - ada) / bulan));
  document.getElementById("hasil-tujuan").textContent =
    target <= ada
      ? "Target sudah tercapai dengan dana yang terkumpul."
      : `Setor ${rupiah(perBulan)} per bulan selama ${bulan} bulan untuk mencapai ${rupiah(target)}.`;
}

function pasangKalkulatorTujuan() {
  const form = document.getElementById("form-tujuan");
  if (!form) return;
  form.addEventListener("input", hitungTujuan);
  hitungTujuan();
}

function render() {
  const jalur = jalurSaatIni();
  app.innerHTML = rute[jalur]();
  tandaiNav(jalur);
  pasangKalkulator();
  pasangFormTransaksi();
  pasangKalkulatorTujuan();
  window.scrollTo(0, 0);
}

window.addEventListener("hashchange", render);
render();
