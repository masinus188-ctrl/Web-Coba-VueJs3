// Dummy data untuk Tugas Praktik 2 Vue.js
// Mengikuti template dataBahanAjar.js + cover gambar dari proyek lama

const upbjjList = ["Jakarta", "Surabaya", "Semarang", "Palangkaraya"];
const kategoriList = ["MK Wajib", "MK Pilihan", "Praktikum", "Problem-Based"];

/* Ini masih belum dipakai 
const pengirimanList = [
  { kode: "REG", nama: "Reguler (3-5 hari)" },
  { kode: "EXP", nama: "Ekspres (1-2 hari)" }
];

const paketList = [
  { kode: "PAKET-UT-001", nama: "PAKET IPS Dasar", isi: ["EKMA4116", "EKMA4115"], harga: 120000 },
  { kode: "PAKET-UT-002", nama: "PAKET IPA Dasar", isi: ["BIOL4201", "FISIP4001"], harga: 140000 }
];
*/

const stokAwal = [
  {
    kode: "ASIP4301",
    judul: "Pengantar Ilmu Komunikasi",
    kategori: "MK Wajib",
    upbjj: "Jakarta",
    lokasiRak: "R1-A1",
    harga: 65000,
    qty: 28,
    safety: 20,
    cover: "img/pengantar_komunikasi.jpg",
    catatanHTML: "<em>Edisi 2024, cetak ulang</em>"
  },
  {
    kode: "EKMA4116",
    judul: "Pengantar Manajemen Keuangan",
    kategori: "MK Wajib",
    upbjj: "Jakarta",
    lokasiRak: "R1-A3",
    harga: 70000,
    qty: 7,
    safety: 15,
    cover: "img/manajemen_keuangan.jpg",
    catatanHTML: "<strong>Cover baru</strong> — prioritaskan distribusi"
  },
  {
    kode: "EKMA4115",
    judul: "Kepemimpinan",
    kategori: "MK Pilihan",
    upbjj: "Surabaya",
    lokasiRak: "R1-A4",
    harga: 60000,
    qty: 35,
    safety: 10,
    cover: "img/kepemimpinan.jpg",
    catatanHTML: "Edisi revisi <u>2023</u>"
  },
  {
    kode: "BIOL4201",
    judul: "Mikrobiologi (Praktikum)",
    kategori: "Praktikum",
    upbjj: "Semarang",
    lokasiRak: "R3-B2",
    harga: 80000,
    qty: 12,
    safety: 10,
    cover: "img/mikrobiologi.jpg",
    catatanHTML: "Butuh <u>pendingin</u> untuk kit basah"
  },
  {
    kode: "FISIP4001",
    judul: "PAUD - Perkembangan Anak",
    kategori: "Problem-Based",
    upbjj: "Semarang",
    lokasiRak: "R2-C1",
    harga: 55000,
    qty: 0,
    safety: 8,
    cover: "img/paud_perkembangan.jpeg",
    catatanHTML: "Stok <i>habis</i>, segera reorder"
  },
  {
    kode: "EKMA4214",
    judul: "Manajemen Sumber Daya Manusia",
    kategori: "MK Wajib",
    upbjj: "Palangkaraya",
    lokasiRak: "R2-D2",
    harga: 68000,
    qty: 3,
    safety: 12,
    cover: "img/manajemen_sdm.png",
    catatanHTML: "Stok <b>menipis</b>"
  }
];

const trackingDB = {
  "DO2025-0001": {
    nomorDO: "DO2025-0001",
    nim: "123456789",
    nama: "Rina Wulandari",
    status: "Dalam Perjalanan",
    ekspedisi: "JNE",
    tanggalKirim: "2025-08-25",
    paket: "PAKET-UT-001",
    total: 120000,
    catatanHTML: "Diteruskan via <strong>JNE REG</strong>",
    perjalanan: [
      { waktu: "2025-08-25 10:12:20", keterangan: "Penerimaan di Loket: TANGSEL" },
      { waktu: "2025-08-25 14:07:56", keterangan: "Tiba di Hub: JAKSEL" },
      { waktu: "2025-08-26 08:44:01", keterangan: "Diteruskan ke Kantor Tujuan" }
    ]
  },
  "DO2025-0002": {
    nomorDO: "DO2025-0002",
    nim: "054797243",
    nama: "Mukhamad Sugiyarto",
    status: "Diterima",
    ekspedisi: "SiCepat",
    tanggalKirim: "2025-08-20",
    paket: "PAKET-UT-002",
    total: 140000,
    catatanHTML: "Sudah <em>diterima</em> oleh penerima",
    perjalanan: [
      { waktu: "2025-08-20 09:00:00", keterangan: "Penerimaan di Loket: PALANGKARAYA" },
      { waktu: "2025-08-21 11:30:00", keterangan: "Tiba di Hub: PALANGKARAYA" },
      { waktu: "2025-08-22 08:00:00", keterangan: "Out for Delivery" },
      { waktu: "2025-08-22 14:25:00", keterangan: "Diterima oleh: MUKHAMAD SUGIYARTO" }
    ]
  },
  "DO2025-0003": {
    nomorDO: "DO2025-0003",
    nim: "555111222",
    nama: "Siti Marlina",
    status: "Diproses",
    ekspedisi: "JNT",
    tanggalKirim: "2025-09-01",
    paket: "PAKET-UT-001",
    total: 120000,
    catatanHTML: "Menunggu <u>pickup</u> kurir",
    perjalanan: [
      { waktu: "2025-09-01 08:00:00", keterangan: "DO dibuat oleh Puslaba" }
    ]
  }
};