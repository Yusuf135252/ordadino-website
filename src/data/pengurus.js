/**
 * Data pengurus Ordadino.
 * Edit file ini untuk memperbarui susunan pengurus.
 * - Untuk posisi yang kosong, isi nama dengan string kosong "" atau biarkan "Belum terisi".
 * - Tambah/ubah anggota dengan menyesuaikan objek di array.
 */

export const pengurusInti = [
  { jabatan: "Ketua", nama: "Sidik", tone: "red" },
  { jabatan: "Wakil Ketua", nama: "Diva", tone: "teal" },
  { jabatan: "Sekretaris 1", nama: "Afinda", tone: "yellow" },
  { jabatan: "Sekretaris 2", nama: "Farah", tone: "yellow" },
  { jabatan: "Bendahara 1", nama: "Tasya", tone: "teal" },
  { jabatan: "Bendahara 2", nama: "Umi", tone: "teal" },
];

export const koordinatorDivisi = [
  { jabatan: "Koor Olahraga, Seni, dan Budaya", nama: "Hanafi", divisi: "OSB", tone: "red" },
  { jabatan: "Koor Medinfo", nama: "Galih", divisi: "Medinfo", tone: "teal" },
  { jabatan: "Koor Keagamaan", nama: "Annas", divisi: "Keagamaan", tone: "yellow" },
  { jabatan: "Koor Aset & Kewirausahaan", nama: "Mario", divisi: "Aset & KWU", tone: "red" },
  { jabatan: "Koor Humas", nama: "Ine", divisi: "Humas", tone: "teal" },
  // Ubah nama di bawah ini saat koordinator sudah ada.
  { jabatan: "Koor Sosial Masyarakat", nama: "Belum terisi", divisi: "Sosmas", tone: "yellow", kosong: true },
];
