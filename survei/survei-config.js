/* =====================================================================
   Survei Pengalaman Belajar Alpro · Ganjil 2026 · konfigurasi (versi 2)
   Semua pertanyaan, pilihan, percabangan, dan pengaturan per kelas ada di
   file ini. ID setiap butir menjadi nama kolom di Google Sheet.
   Rancangan dan alasan setiap butir: ../SURVEI-AKHIR-SEMESTER-DESAIN.md
   ===================================================================== */

const SURVEY = {
  meta: {
    title: 'Survei Pengalaman Belajar Alpro',
    term: 'Semester Ganjil 2026',
    version: 'ganjil2026-v2',
    minutes: '8–10',
    // URL Web App Apps Script (lihat apps-script.gs). Kosong = mode pratinjau:
    // jawaban tidak dikirim, hanya ditampilkan di akhir.
    endpoint: 'https://script.google.com/macros/s/AKfycbzZm0oCOKJrbUVYb97oZ-Krjy4BJ9FWHmglumm1g5jENzXvBIF2z7KUoKiu7KRMAwpPjQ/exec',
  },

  // Daftar kelas untuk dropdown. Link ?kelas=SI-50-03 memilih kelas otomatis.
  classList: [
    'SI-50-01', 'SI-50-02', 'SI-50-03', 'SI-50-04', 'SI-50-05', 'SI-50-06', 'SI-50-07',
    'SI-50-08', 'SI-50-09', 'SI-50-10', 'SI-50-11', 'SI-50-12', 'SI-50-13', 'SI-50-INT',
  ],
  // Opsional: bahan yang TIDAK dipakai di kelas tertentu, misalnya
  // 'SI-50-INT': { off: ['C4'] }. Bahan yang dimatikan tidak ditanyakan.
  classes: {},
  defaultOff: [],
  // Opsional: jumlah mahasiswa per kelas, untuk persentase di progres.html.
  // Contoh: enrol: { 'SI-50-01': 32, 'SI-50-02': 30 }. Kosong = hanya jumlah pengisi.
  enrol: {},

  sections: [
    { id: 'A', title: 'Tentang kamu', icon: 'person', desc: 'Tiga pertanyaan singkat tentang latar belakang dan kebiasaan belajarmu. Hanya untuk mengelompokkan jawaban.' },
    { id: 'B', title: 'Materi per topik', icon: 'book', desc: 'Seberapa paham kamu dengan setiap topik sekarang, dan topik mana yang paling sulit.' },
    { id: 'C', title: 'Bahan belajar', icon: 'worksheet', desc: 'Empat bahan utama Alpro: slide, worksheet, coding practice, dan catatan interaktif. Seberapa sering kamu menggunakannya, dan seberapa membantu?' },
    { id: 'D', title: 'Cara belajar di kelas', icon: 'tutor', desc: 'Pendapatmu tentang cara belajar, kuis, dan aturan di kelas.' },
    { id: 'E', title: 'Kemampuan dan AI', icon: 'trend', desc: 'Seberapa yakin kamu dengan kemampuanmu sekarang, dan bagaimana kamu menggunakan AI.' },
    { id: 'F', title: 'Prioritas dan ceritamu', icon: 'chat', desc: 'Bagian terakhir: apa yang paling perlu diubah, dan ceritakan pengalamanmu dengan kata-katamu sendiri.' },
  ],
};

const TOPIK = [
  { id: 'W01', label: 'W01 Pengenalan Alpro dan berpikir komputasional' },
  { id: 'W02', label: 'W02 Variabel, tipe data, operator, ekspresi' },
  { id: 'W03', label: 'W03 Kondisional (if/elif/else)' },
  { id: 'W04', label: 'W04 Fungsi I (parameter, fungsi void)' },
  { id: 'W05', label: 'W05 Fungsi II (fungsi ber-return)' },
  { id: 'W06', label: 'W06 Perulangan (for dan while)' },
  { id: 'W09', label: 'W09 Perulangan lanjutan (ekstrem, pencarian, bersarang)' },
  { id: 'W10', label: 'W10 String' },
  { id: 'W11', label: 'W11 List dan tuple' },
  { id: 'W12', label: 'W12 Dictionary dan set' },
  // W13 (file data) tidak diajarkan di Ganjil 2026, jadi tidak ditanyakan.
];

const PAHAM = [
  { v: 1, label: 'Belum paham' },
  { v: 2, label: 'Paham sedikit' },
  { v: 3, label: 'Paham, sering salah' },
  { v: 4, label: 'Bisa sendiri' },
  { v: 5, label: 'Bisa menjelaskan' },
];

const SETUJU5 = [
  { v: 1, label: 'Sangat tidak setuju' },
  { v: 2, label: 'Tidak setuju' },
  { v: 3, label: 'Netral' },
  { v: 4, label: 'Setuju' },
  { v: 5, label: 'Sangat setuju' },
];

// Pertanyaan lanjutan sebuah bahan hanya muncul jika bahan itu pernah dipakai.
const PAKAI = id => a => ['1-2_kali', 'separuh', 'hampir_tiap_pekan'].includes((a[id] || {}).use);

// Empat bahan yang dievaluasi. img = path screenshot (opsional), misalnya
// 'img/c1-slide.png'; jika kosong, ikon yang tampil.
const BAHAN = [
  { id: 'C1', name: 'Slide perkuliahan', desc: 'Slide yang ditampilkan dosen di kelas dan diunggah ke Moodle.', icon: 'slides' },
  { id: 'C2', name: 'Worksheet', desc: 'Soal bertingkat di Moodle (CodeRunner) yang dimulai di kelas, dengan umpan balik otomatis.', icon: 'worksheet' },
  { id: 'C3', name: 'Coding practice', desc: 'Latihan mandiri di Moodle yang tidak dinilai.', icon: 'practice' },
  { id: 'C4', name: 'Catatan interaktif (mini tutoring)', desc: 'Halaman catatan di Moodle berisi simulasi kode langkah demi langkah dan pertanyaan "Tebak dulu".', icon: 'notebook' },
];

SURVEY.screens = [
  // ---------- Pembuka ----------
  { id: 'welcome', type: 'welcome' },
  { id: 'consent', type: 'consent' },

  // ---------- A. Tentang kamu ----------
  { id: 'A1', sec: 'A', type: 'kelas', q: 'Kelas kamu', help: 'Pilih kelasmu dari daftar.' },
  { id: 'A2', sec: 'A', type: 'single', q: 'Sebelum kuliah ini, seberapa banyak pengalamanmu dalam pemrograman?', opts: [
    'Belum pernah sama sekali',
    'Pernah mencoba sedikit (tutorial, video, sekolah)',
    'Pernah membuat program sederhana sendiri',
    'Sudah cukup sering memrogram',
  ] },
  { id: 'A4', sec: 'A', type: 'single', q: 'Dari semua pertemuan, kira-kira berapa yang kamu hadiri?', opts: [
    'Hampir semua (lebih dari 90%)', 'Sebagian besar (70–90%)', 'Sekitar setengah', 'Kurang dari setengah',
  ] },
  { id: 'A5', sec: 'A', type: 'single', q: 'Dalam satu pekan biasa, berapa jam kamu belajar Alpro di luar kelas?', help: 'Termasuk mengerjakan worksheet, latihan, dan membaca ulang materi.', opts: [
    'Kurang dari 1 jam', '1–2 jam', '3–4 jam', '5–6 jam', 'Lebih dari 6 jam',
  ] },

  // ---------- B. Materi per topik ----------
  { id: 'B1', sec: 'B', type: 'ratinglist', q: 'Seberapa paham kamu dengan topik berikut sekarang?',
    help: 'Pilih satu tingkat untuk setiap topik. Jawab sesuai keadaanmu sekarang, bukan saat topik itu diajarkan.',
    rows: TOPIK, cols: PAHAM },
  { id: 'B2', sec: 'B', type: 'multi', max: 3, q: 'Topik mana yang paling sulit bagimu?', help: 'Pilih paling banyak 3.',
    opts: TOPIK.map(t => ({ v: t.id, label: t.label })) },
  { id: 'B3', sec: 'B', type: 'reasons', q: 'Apa yang membuat topik ini sulit?', help: 'Pilih semua yang sesuai untuk setiap topik.',
    from: 'B2', topics: TOPIK, opts: [
      'Konsepnya abstrak atau sulit dibayangkan', 'Tempo terlalu cepat', 'Contoh di kelas kurang', 'Latihan kurang',
      'Soal latihan jauh lebih sulit dari contoh', 'Materi sebelumnya belum kuat', 'Penjelasan kurang jelas',
    ] },
  { id: 'B4', sec: 'B', type: 'scale', q: 'Secara keseluruhan, tempo materi di kelas terasa…', min: 1, max: 5, labels: ['Terlalu lambat', 'Terlalu cepat'], mid: 'Pas' },

  // ---------- C. Bahan belajar: kartu + pertanyaan lanjutan ----------
  { id: 'C1', sec: 'C', type: 'resource', res: BAHAN[0] },
  { id: 'C1S', sec: 'C', type: 'ratinglist', showIf: PAKAI('C1'), q: 'Tentang struktur slide',
    help: 'Slide Alpro disusun mengikuti alur: pertanyaan pembuka, eksplorasi kode, penjelasan, contoh langkah demi langkah, lalu latihan. Seberapa setuju kamu?',
    cols: SETUJU5, rows: [
      { id: 'alur', label: 'Urutan slide (pembuka → eksplorasi → penjelasan → latihan) memudahkan saya mengikuti materi.' },
      { id: 'tebak', label: 'Slide "tebak dulu" sebelum jawaban ditampilkan membuat saya lebih paham cara kode bekerja.' },
      { id: 'contoh', label: 'Contoh langkah demi langkah di slide (pahami → pecah → rancang → kode → uji) membantu saya menyelesaikan soal baru.' },
      { id: 'ulang', label: 'Slide bisa saya pahami saat dibaca ulang tanpa penjelasan dosen.' },
      { id: 'padat', label: 'Jumlah informasi di setiap slide pas, tidak terlalu padat.' },
    ] },
  { id: 'C2', sec: 'C', type: 'resource', res: BAHAN[1] },
  { id: 'C2S', sec: 'C', type: 'ratinglist', showIf: PAKAI('C2'), q: 'Tentang worksheet', help: 'Seberapa setuju kamu?',
    cols: SETUJU5, rows: [
      { id: 'tingkat', label: 'Soal worksheet naik tingkat kesulitannya secara bertahap dan wajar.' },
      { id: 'umpan', label: 'Umpan balik otomatis CodeRunner membantu saya menemukan letak kesalahan.' },
      { id: 'waktu', label: 'Waktu mengerjakan worksheet di kelas cukup.' },
      { id: 'siap', label: 'Worksheet membantu saya siap menghadapi kuis dan ujian.' },
    ] },
  { id: 'C3', sec: 'C', type: 'resource', res: BAHAN[2] },
  { id: 'C3S', sec: 'C', type: 'ratinglist', showIf: PAKAI('C3'), q: 'Tentang coding practice', help: 'Seberapa setuju kamu?',
    cols: SETUJU5, rows: [
      { id: 'tingkat', label: 'Tingkat kesulitan soal coding practice sesuai dengan kemampuan saya.' },
      { id: 'jumlah', label: 'Jumlah soal coding practice pas.' },
      { id: 'siap', label: 'Coding practice membantu saya siap menghadapi kuis dan ujian.' },
    ] },
  { id: 'C4', sec: 'C', type: 'resource', res: BAHAN[3] },
  { id: 'C4S', sec: 'C', type: 'ratinglist', showIf: PAKAI('C4'), q: 'Tentang catatan interaktif', help: 'Seberapa setuju kamu?',
    cols: SETUJU5, rows: [
      { id: 'simulasi', label: 'Simulasi kode langkah demi langkah membantu saya memahami jalannya program.' },
      { id: 'tebak', label: 'Pertanyaan "Tebak dulu" membuat saya berpikir sebelum melihat jawaban.' },
      { id: 'vs_slide', label: 'Catatan interaktif lebih membantu daripada membaca slide saja.' },
      { id: 'mandiri', label: 'Saya membuka catatan interaktif lagi saat belajar mandiri atau sebelum kuis.' },
    ] },

  // ---------- D. Cara belajar di kelas ----------
  { id: 'D1', sec: 'D', type: 'single', q: 'Mana yang lebih membantumu memahami konsep baru?', opts: [
    { v: 'Explore dulu', label: 'Mencoba kode dulu, lalu dijelaskan', desc: 'Seperti urutan eksplorasi → penjelasan di kelas' },
    { v: 'Explain dulu', label: 'Dijelaskan dulu, lalu mencoba', desc: 'Dosen menjelaskan konsep sebelum kamu mencoba' },
    { v: 'Sama saja', label: 'Sama saja' },
  ] },
  { id: 'D4', sec: 'D', type: 'single', q: 'Kuis (5 kali dalam semester) menilai setiap skill tuntas atau belum, dan skill yang belum tuntas bisa diulang di remedial. Jika boleh memilih:', opts: [
    { v: 'Mastery', label: 'Tuntas/belum per skill, bisa diulang', desc: 'Seperti sekarang' },
    { v: 'Rata-rata', label: 'Nilai angka biasa yang dirata-rata', desc: 'Setiap kuis dapat nilai 0–100, lalu dirata-rata' },
    { v: 'Tidak ada preferensi', label: 'Tidak ada preferensi' },
  ] },
  { id: 'D6', sec: 'D', type: 'single', q: 'Aturan AI di kelas menurutmu…', help: 'Aturannya: AI tidak boleh digunakan saat kuis dan ujian, dan boleh digunakan sebagai tutor saat mengerjakan worksheet.', opts: [
    'Terlalu ketat', 'Pas', 'Terlalu longgar', 'Saya tidak tahu aturannya',
  ] },
  { id: 'D7', sec: 'D', type: 'single', q: 'Satu sesi berisi dua lesson (±200 menit dengan istirahat). Di lesson kedua, fokusmu biasanya…', opts: [
    'Masih baik', 'Mulai menurun', 'Sudah jauh menurun',
  ] },
  { id: 'E', sec: 'D', type: 'ratinglist', shuffleRows: true, q: 'Seberapa setuju kamu dengan pernyataan berikut?', cols: SETUJU5, rows: [
    { id: 'tujuan', label: 'Saya tahu apa yang harus saya kuasai setiap pekan.' },
    { id: 'beban', label: 'Beban tugas dan latihan setiap pekan masih wajar.' },
    { id: 'kesesuaian', label: 'Soal kuis dan UTS sesuai dengan yang dipelajari dan dilatih di kelas.' },
    { id: 'bertanya', label: 'Saya nyaman bertanya kepada dosen atau asisten saat bingung.' },
    { id: 'minat', label: 'Minat saya pada pemrograman meningkat sejak awal semester.' },
    { id: 'cek', label: 'Untuk baris ini, pilih "Tidak setuju" (angka 2).', check: 2 },
  ] },

  // ---------- E. Kemampuan dan AI ----------
  { id: 'F1', sec: 'E', type: 'beforenow', q: 'Seberapa yakin kamu bisa melakukan hal berikut?',
    help: 'Untuk setiap baris, nilai dirimu di awal semester dan sekarang. 1 = sama sekali tidak yakin, 5 = sangat yakin.',
    rows: [
      { id: 'a', label: 'Menelusuri program ±15 baris dan menuliskan outputnya dengan tepat' },
      { id: 'b', label: 'Menulis fungsi dari deskripsi soal dan contohnya' },
      { id: 'c', label: 'Menemukan dan memperbaiki error di kodeku sendiri' },
      { id: 'e', label: 'Menyelesaikan soal pemrograman BARU (yang belum pernah dilihat) sendirian' },
    ] },
  { id: 'G1', sec: 'E', type: 'single', q: 'Di luar kelas, seberapa sering kamu menggunakan AI (ChatGPT, Gemini, Copilot, dll.) untuk belajar Alpro?',
    help: 'Banyak mahasiswa menggunakan AI. Kami ingin tahu bagaimana sebenarnya, supaya aturan dan bahan semester depan lebih tepat. Jawaban ini anonim.',
    opts: ['Tidak pernah', 'Jarang', 'Kadang-kadang', 'Sering', 'Hampir selalu'] },
  { id: 'G2', sec: 'E', type: 'multi', q: 'Untuk apa biasanya kamu menggunakan AI?', help: 'Pilih semua yang sesuai.', other: true,
    showIf: a => a.G1 && a.G1 !== 'Tidak pernah', opts: [
      'Meminta penjelasan konsep', 'Mencari tahu kenapa kode error', 'Meminta contoh soal atau latihan tambahan',
      'Memeriksa jawaban yang sudah saya buat', 'Meminta AI menuliskan kode untuk latihan', 'Meminta AI menuliskan kode untuk tugas yang dinilai',
    ] },

  // ---------- F. Prioritas dan ceritamu ----------
  { id: 'H1', sec: 'F', type: 'points', total: 10, q: 'Kamu punya 10 poin. Bagikan ke hal yang paling ingin kamu ubah untuk semester depan.',
    help: 'Semakin penting, semakin banyak poinnya. Boleh semua poin di satu pilihan.', opts: [
      { v: 'contoh', label: 'Lebih banyak contoh soal langkah demi langkah' },
      { v: 'latihan', label: 'Lebih banyak soal latihan' },
      { v: 'tempo', label: 'Tempo lebih lambat' },
      { v: 'waktu_ws', label: 'Waktu worksheet di kelas lebih lama' },
      { v: 'slide', label: 'Slide yang lebih jelas atau ringkas' },
      { v: 'catatan', label: 'Lebih banyak catatan interaktif dan simulasi' },
      { v: 'asisten', label: 'Lebih banyak pendampingan asisten atau tutor' },
      { v: 'umpan_balik', label: 'Umpan balik lebih cepat dan jelas' },
      { v: 'latihan_kuis', label: 'Latihan kuis sebelum kuis yang dinilai' },
      { v: 'nyata', label: 'Soal yang lebih dekat dengan dunia nyata' },
      { v: 'lain', label: 'Lainnya', other: true },
    ] },
  { id: 'I1', sec: 'F', type: 'text', optional: true, q: 'Ceritakan satu momen saat kamu merasa "oh, sekarang aku paham!"',
    help: 'Apa yang sedang terjadi, dan apa yang membuatnya berhasil?', placeholder: 'Contoh: saat menebak output loop di W06, aku salah, lalu…' },
  { id: 'I2', sec: 'F', type: 'text', optional: true, q: 'Ceritakan satu momen yang paling membingungkan atau membuat frustrasi.',
    help: 'Apa yang terjadi, dan apa yang sebenarnya akan membantumu saat itu?' },
  { id: 'I3', sec: 'F', type: 'text3', q: 'Untuk Alpro semester depan…', fields: [
    { id: 'pertahankan', label: 'Pertahankan', placeholder: 'Yang sudah baik dan sebaiknya tetap ada' },
    { id: 'hentikan', label: 'Hentikan atau kurangi', placeholder: 'Yang kurang membantu' },
    { id: 'mulai', label: 'Mulai', placeholder: 'Yang belum ada dan perlu dicoba' },
  ] },
  { id: 'I6', sec: 'F', type: 'scale', q: 'Seberapa besar kemungkinan kamu merekomendasikan cara belajar di Alpro ini kepada adik tingkat?', min: 0, max: 10, labels: ['Sangat tidak mungkin', 'Sangat mungkin'] },

  { id: 'done', type: 'done' },
];
