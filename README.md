# DompetDapur — Situs Anggaran Rumah Tangga

Situs anggaran rumah tangga berbahasa Indonesia untuk satu keluarga contoh,
Keluarga Pratama di Yogyakarta (2 dewasa, 1 anak), dengan angka nyata dalam
Rupiah untuk November 2026. Situs statis murni: buka `app/index.html` lewat
server statis apa pun, tanpa jaringan dan tanpa langkah build.

## Halaman

- **Beranda** — ringkasan bulan: pemasukan, pengeluaran, sisa, persentase
  terpakai, tabel anggaran per kategori dengan bar pemakaian, dan lima
  transaksi terbaru.
- **Anggaran** — batas, terpakai, sisa, dan status tiap kategori, plus
  **kalkulator 50/30/20 interaktif**: masukkan pemasukan dan geser persentase
  kebutuhan/keinginan/tabungan, hasil dalam Rupiah berubah seketika.
- **Transaksi** — daftar transaksi bulan berjalan dan **form tambah transaksi**
  yang langsung memperbarui total kategori.
- **Tujuan** — empat tujuan tabungan dengan bar kemajuan dan perkiraan bulan
  tercapai, plus kalkulator tujuan (target, terkumpul, tenggat → setoran per bulan).
- **Belanja & Tips** — daftar belanja mingguan per toko dengan total rencana
  dan sisa belum terbeli, serta empat cara hemat yang dipakai keluarga ini.

## Menjalankan

```sh
node serve.ts            # http://localhost:8080
mkdir -p out && MAKEFUN_OUTPUT_DIR=out node main.ts   # menyerahkan situs + dossier.json
```

Struktur: `app/` isi situs (index.html, style.css, data.js, views.js, main.js),
`main.ts` program penyerahan (Node 22), `vendor/makefun-frontend.ts` pustaka
make.fun apa adanya, `screenshots/` tangkapan layar situs yang berjalan.

Lisensi MIT.
