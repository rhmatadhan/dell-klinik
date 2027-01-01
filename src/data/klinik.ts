import type { NamaIkon } from "@/components/Ikon";

// Ganti data di sini, seluruh halaman ikut berubah.
// Alamat baru sampai tingkat kota. Harga, dokter, dan testimoni masih contoh.
export const klinik = {
  nama: "Dell Klinik",
  tahun: 2027,
  alamat: "Kota Tanjungpinang",
  kota: "Kepulauan Riau",
  // Format internasional tanpa tanda + dan tanpa 0 di depan, misalnya 6281234567890.
  whatsapp: "6283168774940",
  whatsappTampil: "0831-6877-4940",
  petaUrl: "https://www.google.com/maps/search/?api=1&query=Tanjungpinang%2C+Kepulauan+Riau",
};

export function linkWhatsapp(pesan: string) {
  return `https://wa.me/${klinik.whatsapp}?text=${encodeURIComponent(pesan)}`;
}

export const linkTanya = linkWhatsapp(
  `Halo ${klinik.nama}, saya mau tanya tentang layanan gigi.`,
);

// Fase 2: ganti menjadi "/booking" setelah halaman booking selesai.
export const linkJanji = linkWhatsapp(
  `Halo ${klinik.nama}, saya ingin membuat janji.\nNama:\nLayanan:\nHari dan jam:`,
);

export const jamBuka = [
  { hari: "Senin", jam: "09.00–17.00" },
  { hari: "Selasa", jam: "09.00–17.00" },
  { hari: "Rabu", jam: "09.00–17.00" },
  { hari: "Kamis", jam: "09.00–17.00" },
  { hari: "Jumat", jam: "09.00–17.00" },
  { hari: "Sabtu", jam: "09.00–17.00" },
  { hari: "Minggu", jam: null },
];

export const layanan: {
  ikon: NamaIkon;
  nama: string;
  penjelasan: string;
  harga: string;
}[] = [
  {
    ikon: "periksa",
    nama: "Pemeriksaan gigi",
    penjelasan: "Cek kondisi gigi dan gusi, lalu susun rencana perawatan.",
    harga: "Mulai Rp150.000",
  },
  {
    ikon: "kilau",
    nama: "Bersihkan karang gigi",
    penjelasan: "Mengangkat karang dan plak yang tidak hilang dengan sikat gigi.",
    harga: "Mulai Rp300.000",
  },
  {
    ikon: "perisai",
    nama: "Tambal gigi",
    penjelasan: "Menutup gigi berlubang dengan bahan sewarna gigi.",
    harga: "Mulai Rp350.000",
  },
  {
    ikon: "gigi",
    nama: "Cabut gigi",
    penjelasan: "Pencabutan dengan bius lokal dan panduan perawatan di rumah.",
    harga: "Mulai Rp300.000",
  },
  {
    ikon: "senyum",
    nama: "Gigi anak",
    penjelasan: "Kunjungan yang santai supaya anak tidak takut ke dokter gigi.",
    harga: "Mulai Rp200.000",
  },
  {
    ikon: "behel",
    nama: "Konsultasi behel",
    penjelasan: "Cek susunan gigi dan pilihan perawatan untuk merapikannya.",
    harga: "Mulai Rp200.000",
  },
];

export const dokter = [
  {
    nama: "drg. Anin",
    spesialisasi: "Dokter gigi umum dan anak",
    hari: "Praktik Senin–Rabu",
    foto: "/gambar/drg-anin.png",
  },
  {
    nama: "drg. Bagas, Sp.Ort",
    spesialisasi: "Spesialis ortodonti (behel)",
    hari: "Praktik Kamis–Sabtu",
    foto: "/gambar/drg-bagas.png",
  },
];

export const testimoni = [
  {
    isi: "Dokternya menjelaskan dulu sebelum mulai, jadi saya tidak tegang.",
    nama: "Pasien contoh A",
  },
  {
    isi: "Pilih jadwal dari HP, datang, dan tidak menunggu lama.",
    nama: "Pasien contoh B",
  },
  {
    isi: "Anak saya yang biasanya takut malah minta kontrol lagi.",
    nama: "Pasien contoh C",
  },
];

export const faq = [
  {
    tanya: "Apakah harus buat janji dulu?",
    jawab:
      "Sebaiknya iya, supaya kamu tidak menunggu lama. Kalau sedang sakit gigi, hubungi kami lewat WhatsApp dulu.",
  },
  {
    tanya: "Bagaimana cara mengubah jadwal?",
    jawab: "Kirim pesan lewat WhatsApp, lalu sebutkan nama dan jadwal barunya.",
  },
  {
    tanya: "Apakah bisa bayar dengan QRIS?",
    jawab: "Bisa. Kamu juga bisa membayar dengan tunai atau kartu debit.",
  },
  {
    tanya: "Mulai umur berapa anak diperiksa?",
    jawab:
      "Sejak gigi pertamanya tumbuh, atau paling lambat saat berumur satu tahun.",
  },
  {
    tanya: "Berapa lama waktu pemeriksaan?",
    jawab: "Biasanya sekitar 30 menit, tergantung kondisi gigi.",
  },
];
