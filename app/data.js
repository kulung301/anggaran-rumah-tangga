// DompetDapur: data contoh keluarga Pratama (2 dewasa, 1 anak) di Yogyakarta, November 2026.
// Semua angka dalam Rupiah dan dipakai apa adanya oleh halaman-halaman situs.

export const keluarga = {
  nama: "Keluarga Pratama",
  kota: "Yogyakarta",
  bulan: "November 2026",
  anggota: ["Bima (ayah, karyawan swasta)", "Sari (ibu, guru honorer)", "Nadia (anak, 8 tahun)"],
};

export const pemasukan = [
  { sumber: "Gaji Bima", jumlah: 6500000, tanggal: "1 Nov" },
  { sumber: "Honor mengajar Sari", jumlah: 2100000, tanggal: "5 Nov" },
  { sumber: "Jualan kue akhir pekan", jumlah: 850000, tanggal: "12 Nov" },
];

export const kategoriAnggaran = [
  { id: "makan", nama: "Makan & Dapur", ikon: "🍚", batas: 2600000, terpakai: 2185000, warna: "#e07a3f" },
  { id: "rumah", nama: "Rumah & Tagihan", ikon: "🏠", batas: 1750000, terpakai: 1698000, warna: "#4a7fb5" },
  { id: "transport", nama: "Transportasi", ikon: "🛵", batas: 700000, terpakai: 512000, warna: "#7a9e43" },
  { id: "sekolah", nama: "Sekolah Nadia", ikon: "🎒", batas: 650000, terpakai: 650000, warna: "#b565a7" },
  { id: "kesehatan", nama: "Kesehatan", ikon: "💊", batas: 400000, terpakai: 156000, warna: "#d16060" },
  { id: "hiburan", nama: "Hiburan & Jajan", ikon: "🎬", batas: 500000, terpakai: 438000, warna: "#c9a227" },
  { id: "tabungan", nama: "Tabungan & Dana Darurat", ikon: "🐖", batas: 1200000, terpakai: 1200000, warna: "#3f8f7a" },
  { id: "lainnya", nama: "Lainnya", ikon: "🧺", batas: 650000, terpakai: 289000, warna: "#888888" },
];

export const transaksi = [
  { tanggal: "24 Nov", nama: "Belanja pasar: sayur, ayam, tempe", kategori: "makan", jumlah: -186000 },
  { tanggal: "23 Nov", nama: "Token listrik 200 ribu", kategori: "rumah", jumlah: -203500 },
  { tanggal: "23 Nov", nama: "Bensin motor + servis ringan", kategori: "transport", jumlah: -145000 },
  { tanggal: "22 Nov", nama: "Jualan kue akhir pekan", kategori: "pemasukan", jumlah: 275000 },
  { tanggal: "21 Nov", nama: "SPP dan uang kegiatan Nadia", kategori: "sekolah", jumlah: -350000 },
  { tanggal: "20 Nov", nama: "Nonton film bertiga + popcorn", kategori: "hiburan", jumlah: -168000 },
  { tanggal: "19 Nov", nama: "Vitamin dan obat flu apotek", kategori: "kesehatan", jumlah: -86000 },
  { tanggal: "18 Nov", nama: "Transfer ke tabungan darurat", kategori: "tabungan", jumlah: -1200000 },
  { tanggal: "17 Nov", nama: "Gas LPG 3 kg + galon air", kategori: "rumah", jumlah: -68000 },
  { tanggal: "16 Nov", nama: "Beras 10 kg dan minyak goreng", kategori: "makan", jumlah: -214000 },
];

export const tujuanTabungan = [
  { nama: "Dana darurat 3 bulan", target: 18000000, terkumpul: 11400000, perBulan: 1200000 },
  { nama: "Liburan ke Malang, Juni 2027", target: 6000000, terkumpul: 2750000, perBulan: 500000 },
  { nama: "Laptop untuk Sari", target: 7500000, terkumpul: 3900000, perBulan: 400000 },
  { nama: "Dana masuk SMP Nadia", target: 10000000, terkumpul: 5200000, perBulan: 350000 },
];

export const daftarBelanja = [
  { nama: "Beras pandan wangi 5 kg", harga: 74000, jumlah: 1, toko: "Pasar Beringharjo", dibeli: true },
  { nama: "Telur ayam 1 kg", harga: 28000, jumlah: 2, toko: "Pasar Beringharjo", dibeli: true },
  { nama: "Ayam potong 1 ekor", harga: 38500, jumlah: 1, toko: "Pasar Beringharjo", dibeli: false },
  { nama: "Tahu + tempe papan", harga: 15000, jumlah: 2, toko: "Warung Bu Tini", dibeli: false },
  { nama: "Sayur sop + bayam + wortel", harga: 22000, jumlah: 1, toko: "Warung Bu Tini", dibeli: false },
  { nama: "Susu UHT 1 liter", harga: 19500, jumlah: 3, toko: "Minimarket", dibeli: false },
  { nama: "Sabun cuci + deterjen", harga: 33500, jumlah: 1, toko: "Minimarket", dibeli: false },
  { nama: "Buah pisang + pepaya", harga: 26000, jumlah: 1, toko: "Pasar Beringharjo", dibeli: false },
];

export const tipsHemat = [
  {
    judul: "Masak sekali, makan dua kali",
    isi: "Masak lauk dalam porsi dobel di hari Minggu, simpan setengahnya di freezer. Keluarga Pratama memangkas jajan di luar dari Rp640 ribu menjadi Rp438 ribu per bulan.",
  },
  {
    judul: "Amplop digital per kategori",
    isi: "Setiap kategori punya batas keras di halaman Anggaran. Begitu bar berubah merah, pengeluaran kategori itu berhenti sampai bulan berganti, bukan dinegosiasi.",
  },
  {
    judul: "Belanja dengan daftar, bukan dengan mata",
    isi: "Daftar belanja mingguan dibuat dari stok dapur, bukan dari rak toko. Sekali belanja tanpa daftar rata-rata membengkak 23 persen di catatan keluarga ini.",
  },
  {
    judul: "Otomatiskan tabungan di hari gajian",
    isi: "Rp1,2 juta langsung berpindah ke tabungan darurat pada tanggal 1, sebelum sempat terpakai. Menabung dari sisa hampir selalu gagal; menabung di awal selalu jalan.",
  },
];
