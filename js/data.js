/* =====================================================
   data.js — SEMUA DATA WEBSITE ADA DI SINI.
   Pemilik/pengelola cukup mengedit file ini untuk
   mengganti nomor, menu, foto galeri, dan alamat.
   ===================================================== */

const SITE = {
  nama: "Sei Sapi Ngana",
  // TODO: konfirmasi nomor ke pemilik sebelum website dipublikasikan.
  whatsapp: "6285156393547",              // tampil: +62 851-5639-3547
  whatsappTampil: "+62 851-5639-3547",
  instagramAkun: "@seisapingana",
  instagramUrl: "https://www.instagram.com/seisapingana/", // TODO: konfirmasi
  email: "Seisapingana@gmail.com",
  alamat: "Jl. Gg. Benda Padurenan, RT.001/RW.001, Padurenan, Kec. Mustika Jaya, Kota Bekasi, Jawa Barat 17156",
  // TODO: ganti dengan tautan "Bagikan > Sematkan peta" dari Google Maps milik usaha bila sudah ada.
  petaEmbedUrl: "",                       // kosong = peta dibuat otomatis dari alamat
  petaBukaUrl: "",                        // kosong = dibuat otomatis dari alamat
  pesanUmum: "Halo Sei Sapi Ngana, saya ingin memesan nasi kotak. Mohon informasi lebih lanjut mengenai menu dan pemesanan."
};

// Harga belum dikonfirmasi pemilik -> harga: null
const MENU = [
  {
    id: 1,
    nama: "Sei Sapi Black Pepper",
    varian: "Black Pepper",
    deskripsi: "Nasi kotak berisi nasi putih, tumis daun singkong, dan daging se'i sapi dengan saus black pepper yang gurih dan pedas hangat.",
    foto: "assets/images/lada-hitam-hd.webp",
    harga: null
  },
  {
    id: 2,
    nama: "Sei Sapi Sambal Matah",
    varian: "Matah",
    deskripsi: "Nasi kotak berisi nasi putih, tumis daun singkong, dan daging se'i sapi dengan sambal matah yang segar dan aromatik.",
    foto: "assets/images/sambal-matah-hd.webp",
    harga: null
  },
  {
    id: 3,
    nama: "Sei Sapi Balado",
    varian: "Balado",
    deskripsi: "Nasi kotak berisi nasi putih, tumis daun singkong, dan daging se'i sapi dengan sambal balado bercita rasa pedas manis.",
    foto: "assets/images/balado-hd.webp",
    harga: null
  },
  {
    id: 4,
    nama: "Sei Sapi Sambal Cabai Hijau",
    varian: "Cabai Hijau",
    deskripsi: "Nasi kotak berisi nasi putih, tumis daun singkong, dan daging se'i sapi dengan sambal cabai hijau yang segar dan pedas.",
    foto: "assets/images/cabai-hijau-hd.webp",
    harga: null
  }
];

/* -----------------------------------------------------
   DATA GALERI (TERPISAH DARI MENU)
   Menggunakan foto dokumentasi yang tersedia di assets/
   serta slot terstruktur untuk dokumentasi kegiatan
   yang akan ditambahkan kemudian.
   ----------------------------------------------------- */

const GALERI_SOROTAN = [
  {
    id: "sorotan-1",
    kategori: "Kemasan & Sajian",
    judul: "Kotak Kraft Siap Santap",
    deskripsi: "Kemasan kotak kraft berlabel logo resmi menjaga kehangatan nasi, tumis daun singkong, dan daging se'i sapi.",
    foto: "assets/images/lada-hitam-hd.webp",
    alt: "Kemasan nasi kotak kraft Sei Sapi Ngana berisi daging se'i sapi, tumis daun singkong, dan saus black pepper",
    orientasi: "square"
  },
  {
    id: "sorotan-2",
    kategori: "Materi Bazar",
    judul: "Daftar Sajian Kegiatan Bazar",
    deskripsi: "Materi visual daftar sajian dan potret penyajian di piring yang digunakan saat memperkenalkan Sei Sapi Ngana di bazar.",
    foto: "assets/images/menu-bazar-hd.webp",
    alt: "Materi visual daftar menu bazar Sei Sapi Ngana beserta foto penyajian",
    orientasi: "portrait"
  }
];


const GALERI = [
  {
    id: 1,
    kategori: "Produk & Kemasan",
    judul: "Kemasan Kotak Black Pepper",
    keterangan: "Kotak kraft berlabel logo dengan saus black pepper dan daun singkong sebagai pelengkap sajian nasi kotak.",
    foto: "assets/images/lada-hitam-hd.webp",
    posisi: "standard"
  },
  {
    id: 2,
    kategori: "Detail Sajian",
    judul: "Sajian Daging & Balado",
    keterangan: "Irisan daging se'i sapi bersama tumis daun singkong dan sambal balado",
    foto: "assets/images/balado-hd.webp",
    posisi: "standard"
  },
  {
    id: 3,
    kategori: "Detail Sajian",
    judul: "Sajian Sambal Matah",
    keterangan: "Potret sajian nasi kotak dengan irisan cabai dan bawang sambal matah",
    foto: "assets/images/sambal-matah-hd.webp",
    posisi: "standard"
  },
  {
    id: 4,
    kategori: "Detail Sajian",
    judul: "Sajian Sambal Cabai Hijau",
    keterangan: "Porsi nasi kotak dengan tumis daun singkong dan sambal cabai hijau",
    foto: "assets/images/cabai-hijau-hd.webp",
    posisi: "standard"
  },
  {
    id: 5,
    kategori: "Materi Bazar",
    judul: "Papan Menu Bazar Usaha",
    keterangan: "Materi visual daftar sajian untuk kebutuhan promosi bazar",
    foto: "assets/images/menu-bazar-hd.webp",
    posisi: "tall"
  },
  {
    id: 6,
    kategori: "Kegiatan Bazar",
    judul: "Suasana Lapak Bazar",
    keterangan: "Suasana lapak dan aktivitas penjualan Sei Sapi Ngana saat kegiatan bazar.",
    foto: "assets/images/bazar-pelancong.webp",
    posisi: "standard"
  },
  {
    id: 8,
    kategori: "Persiapan Produk",
    judul: "Produk Siap Sajian",
    keterangan: "Dokumentasi potongan daging yang telah dipersiapkan untuk pelanggan.",
    foto: "assets/images/produk-sate.webp",
    posisi: "standard"
  },
{
  id: 9,
  kategori: "Dokumentasi Usaha",
  judul: "Pemilik Sei Sapi Ngana",
  keterangan: "Dokumentasi pemilik usaha Sei Sapi Ngana di stan bazar sebagai bagian dari perjalanan dan perkembangan usaha.",
  foto: "assets/images/pemilik.webp",
  posisi: "standard"
},
{
  id: 10,
  kategori: "Kegiatan Bazar",
  judul: "Pelayanan di Lapak",
  keterangan: "Melayani pelanggan dan menyerahkan pesanan di lapak usaha.",
  foto: "assets/images/bazar-penjual.webp",
  posisi: "tall"
},
  {
    id: 11,
    kategori: "Kegiatan Bazar",
    judul: "Pengunjung dan Lapak",
    keterangan: "Dokumentasi aktivitas pengunjung serta suasana lapak saat bazar.",
    foto: "assets/images/bazar-pengunjung.webp",
    posisi: "standard"
  },
  {
    id: 12,
    kategori: "Materi Bazar",
    judul: "Banner Produk",
    keterangan: "Materi visual produk dan informasi sajian Sei Sapi Ngana di stan.",
    foto: "assets/images/stand-sei.webp",
    posisi: "tall"
  },
  {
    id: 13,
    kategori: "Pesanan Pelanggan",
    judul: "Penyiapan Pesanan Nasi Box",
    keterangan: "Nasi box berisi nasi putih, daging se'i sapi, tumis daun singkong, dan sambal disiapkan untuk pesanan dalam jumlah banyak.",
    foto: "assets/images/lapak-bazar.webp",
    posisi: "standard"
  },
  {
    id: 14,
    kategori: "Dokumentasi Usaha",
    judul: "Kolase Sei Sapi Ngana",
    keterangan: "Para pembeli Sei Sapi Ngana menikmati sajian nasi kotak di lokasi bazar dan di rumah masing-masing.",
    foto: "assets/images/kolase-hd.webp",
    posisi: "tall"
  },
{
  id: 15,
  kategori: "Kegiatan Bazar",
  judul: "Aktivitas Memasak di Stan",
  keterangan: "Saat memasak dan menyiapkan sajian Sei Sapi Ngana di stan bazar.",
  foto: "assets/images/bazar-stand.webp",
  posisi: "standard"
}
];
