/**
 * Konten halaman Ordadino.
 * Ubah teks, agenda, dan galeri di sini tanpa perlu menyentuh komponen.
 */

export const site = {
  nama: "Ordadino",
  kepanjangan: "Organisasi Muda-Mudi Nogosari",
  slogan: "Jaya, Jaya, Jaya!",
  tagline: "Wadah gerak, karya, dan kebersamaan pemuda-pemudi Nogosari.",
  lokasi: "Nogosari, Sidokarto, Godean, Sleman, Yogyakarta",
  instagram: "https://instagram.com/ordadino", // ganti dengan akun resmi
  whatsapp: "https://wa.me/6285741067663", // ganti dengan nomor resmi
  email: "ordadino.nogosari@gmail.com", // ganti dengan email resmi
};

export const navLinks = [
  { label: "Beranda", href: "#beranda" },
  { label: "Agenda", href: "#agenda" },
  { label: "Sorotan", href: "#sorotan" },
  { label: "Showcase", href: "#showcase" },
  { label: "Struktur", href: "#struktur" },
];

export const hero = {
  kicker: "Organisasi Muda-Mudi Nogosari",
  judul: "ORDADINO",
  subjudul:
    "Ruang anak muda Nogosari buat tumbuh bareng, berkarya, dan bikin lingkungan jadi lebih hidup.",
  ctaUtama: { label: "Lihat Agenda", href: "#agenda" },
  ctaSekunder: { label: "Kenal Pengurus", href: "#pengurus" },
  foto: {
    // Ganti file ini di public/images/ (bisa ganti hero.svg dengan foto asli, mis. hero.jpg lalu ubah src di bawah)
    src: `${import.meta.env.BASE_URL}images/sumpah-pemuda.jpg`,
    alt: "Foto kebersamaan anggota muda-mudi Ordadino Nogosari saat kegiatan bersama",
  },
  acaraTerdekat: {
    label: "Acara terdekat",
    judul: "Rapat Koordinasi & Gladi Bersih",
    tanggal: "Minggu, 21 Juni 2026",
    tempat: "Balai Desa Nogosari",
  },
};

export const marqueeItems = [
  "ORDADINO",
  "ORGANISASI MUDA-MUDI NOGOSARI",
  "JAYA, JAYA, JAYA!",
  "OLAHRAGA",
  "SENI & BUDAYA",
  "KEAGAMAAN",
  "SOSIAL MASYARAKAT",
  "KEWIRAUSAHAAN",
];

export const sambutan = {
  label: "Sambutan Ketua",
  nama: "Sidik",
  jabatan: "Ketua Ordadino",
  foto: {
    // Ganti file ini di public/images/ (bisa ganti ketua.svg dengan foto asli, mis. ketua.jpg lalu ubah src di bawah)
    src: `${import.meta.env.BASE_URL}images/mas-sidik.jpg`,
    alt: "Foto Sidik, Ketua Ordadino",
  },
  // Paragraf sambutan — silakan sesuaikan isi pesannya
  paragraf: [
    "Assalamu'alaikum warahmatullahi wabarakatuh. Salam hangat buat seluruh rekan-rekan muda-mudi Nogosari.",
    "Ordadino lahir dari semangat sederhana: pengin punya wadah yang bikin kita kompak, aktif, dan bermanfaat buat lingkungan sekitar. Di sini kita belajar bareng, kerja bareng, sampai ngerayain proses bareng-bareng.",
    "Terima kasih buat semua yang sudah melangkah dan terlibat. Semoga energi kita nggak pernah padam. Mari terus bergerak, berkarya, dan menjaga guyub rukun warga Nogosari.",
  ],
  penutup: "Jaya, Jaya, Jaya!",
};

export const agenda = [
  {
    tanggal: "21 Jun 2026",
    judul: "Rapat Koordinasi & Gladi Bersih",
    deskripsi: "Rapat bareng seluruh pengurus untuk matangkan agenda dan pembagian tugas.",
    lokasi: "Balai Desa Nogosari",
    status: "Segera",
    tone: "red",
  },
  {
    tanggal: "05 Jul 2026",
    judul: "Latihan Voli & Futsal Bareng",
    deskripsi: "Olahraga rutin biar makin kompak, sehat, dan siap tanding antar wilayah.",
    lokasi: "Lapangan Nogosari",
    status: "Rutin",
    tone: "teal",
  },
  {
    tanggal: "17 Agu 2026",
    judul: "Gebyar HUT RI & Pentas Seni",
    deskripsi: "Perayaan kemerdekaan dengan lomba warga dan panggung seni muda-mudi.",
    lokasi: "Lingkungan Nogosari",
    status: "Tahunan",
    tone: "yellow",
  },
];

export const galeri = [
  {
    src: `${import.meta.env.BASE_URL}images/sumpah-pemuda.jpg`,
    alt: "Anggota Ordadino berkumpul bersama setelah kegiatan",
    judul: "Kumpul Bareng",
    span: "wide",
  },
  {
    src: `${import.meta.env.BASE_URL}images/voli.jpg`,
    alt: "Kegiatan olahraga muda-mudi Nogosari di lapangan",
    judul: "Olahraga",
    span: "tall",
  },
  {
    src: `${import.meta.env.BASE_URL}images/jathilan.jpg`,
    alt: "Dokumentasi kegiatan seni dan budaya Ordadino",
    judul: "Seni & Budaya",
    span: "normal",
  },
  {
    src: `${import.meta.env.BASE_URL}images/sinoman.jpg`,
    alt: "Kegiatan sosial dan gotong royong pemuda Nogosari",
    judul: "Aksi Sosial",
    span: "normal",
  },
];

export const showcase = {
  label: "Aftermovie / Sorotan",
  judul: "GERAK YANG TINGGAL JEJAK.",
  deskripsi:
    "Potongan momen dari lapangan, panggung, sampai kerja bareng warga. Ganti video ini dengan dokumentasi Ordadino kapan saja.",
  // Ganti dengan file lokal di public/videos/ (mis. /videos/after-movie.mp4) atau URL video.
  videoSrc: "https://interactive-examples.mdn.mozilla.net/media/cc0-videos/flower.mp4",
  poster: `${import.meta.env.BASE_URL}images/sumpah-pemuda.jpg`,
};

export const brandGridIntro = {
  label: "Program & Gerak",
  judul: "SATU KOMUNITAS, BANYAK CARA GERAK.",
  deskripsi:
    "Dari pengurus inti sampai divisi, tiap peran punya ruangnya sendiri. Semua bergerak dengan irama yang sama: Jaya, Jaya, Jaya!",
};
