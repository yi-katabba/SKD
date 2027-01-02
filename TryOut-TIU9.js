// TryOut-TIU9.js - Try Out TIU 9 (Verbal, Numerik, dan Figural, 35 soal).
// Sumber: Paket 35 Soal TIU SKD CPNS 2026 Variasi 3 (soal, kunci, dan pembahasan).
var tryoutTIU9 = {
  no: 109,
  nama: "Try Out TIU 9 (Verbal, Numerik, dan Figural)",
  label: "TIU",
  durasi: 35,   // menit; bisa diubah admin lewat "Atur Waktu"
  passing: { TIU: 80 },   // proporsi 80/175 dari skor maks. 175
  urut: 10,
  twk: [],
  tiu: [
  { // No 1
    sub: "Verbal (Silogisme)", sub2: "",
    q: "Cermati pernyataan berikut:<ul style=\"list-style:none;margin:6px 0;padding-left:26px;\"><li style=\"padding-left:2.6em;text-indent:-2.6em;\">(I). Berkas pengajuan beasiswa akan dinyatakan gugur kecuali jika pelamar melampirkan surat rekomendasi resmi.</li><li style=\"padding-left:2.6em;text-indent:-2.6em;\">(II). Pelamar yang berkasnya lolos tahap awal wajib mengikuti wawancara daring.</li><li style=\"padding-left:2.6em;text-indent:-2.6em;\">(III). Rina tidak mengikuti wawancara daring.</li></ul>Simpulan yang paling tepat adalah ...",
    opt: ["Rina telah melampirkan surat rekomendasi resmi.", "Rina tidak melampirkan surat rekomendasi resmi.", "Surat rekomendasi Rina diterima setelah tahap wawancara selesai.", "Sebagian pelamar yang gugur tetap dipanggil mengikuti wawancara daring.", "Tidak ada simpulan yang sah mengenai surat rekomendasi Rina."],
    a: 4,
    pembahasan: "<b>Silogisme (Kecuali Jika)</b><br><br><b>Cara Cepat:</b> Rantainya lolos → R dan lolos → wawancara. R dan wawancara sama-sama akibat, jadi tidak ada jalur dari 'tidak wawancara' ke surat rekomendasi (E).<br><br><b>Konsep:</b> Pernyataan (I) 'gugur kecuali jika melampirkan' berarti ¬R → G, setara dengan lolos → R. Pernyataan (II): lolos → wajib wawancara. Dari Rina tidak wawancara paling jauh diperoleh Rina tidak lolos tahap awal. Dari 'tidak lolos' tidak dapat ditarik apa pun tentang R, karena pelamar yang sudah melampirkan surat pun masih bisa gugur oleh sebab lain.<br><br><b>Jebakan &amp; Variasi:</b> Memilih 'Rina tidak melampirkan surat' adalah kesalahan menyangkal anteseden (lolos → R, tidak lolos, lalu ¬R). Simpulan itu baru sah jika premisnya berbunyi 'jika melampirkan surat, pelamar lolos'."
  },
  { // No 2
    sub: "Verbal (Silogisme)", sub2: "",
    q: "Cermati pernyataan berikut:<ul style=\"list-style:none;margin:6px 0;padding-left:26px;\"><li style=\"padding-left:2.6em;text-indent:-2.6em;\">(I). Tidak ada kendaraan berbahan bakar fosil yang diizinkan memasuki kawasan zona hijau.</li><li style=\"padding-left:2.6em;text-indent:-2.6em;\">(II). Semua angkutan wisata yang dikelola pengelola taman merupakan kendaraan listrik bebas emisi.</li><li style=\"padding-left:2.6em;text-indent:-2.6em;\">(III). Sebagian bus rombongan tamu daerah menggunakan bahan bakar fosil.</li></ul>Simpulan yang pasti benar adalah ...",
    opt: ["Semua kendaraan listrik bebas emisi adalah angkutan wisata taman.", "Semua bus rombongan tamu daerah dilarang memasuki kawasan zona hijau.", "Tidak ada angkutan wisata taman yang boleh melewati kawasan zona hijau.", "Sebagian bus rombongan tamu daerah tidak diizinkan memasuki kawasan zona hijau.", "Sebagian kendaraan berbahan bakar fosil dikelola sebagai angkutan wisata taman."],
    a: 3,
    pembahasan: "<b>Silogisme (Semua–Sebagian)</b><br><br><b>Cara Cepat:</b> Gabungkan 'sebagian B adalah F' dengan 'tidak ada F masuk Z' → 'sebagian B tidak masuk Z' (D).<br><br><b>Konsep:</b> Himpunan: Fosil (F) ∩ Zona Hijau (Z) = ∅. Karena Bus Tamu (B) ∩ F ≠ ∅, maka anggota irisan tersebut pasti tidak berada di Z, artinya sebagian B dilarang masuk Z.<br><br><b>Jebakan &amp; Variasi:</b> Premis tentang angkutan wisata listrik hanya pengecoh (distraktor) — jangan memaksa menghubungkan semua premis jika tidak beririsan."
  },
  { // No 3
    sub: "Verbal (Silogisme)", sub2: "",
    q: "Cermati pernyataan berikut:<ul style=\"list-style:none;margin:6px 0;padding-left:26px;\"><li style=\"padding-left:2.6em;text-indent:-2.6em;\">(I). Jika koneksi peladen stabil dan cadangan daya aktif, maka transaksi layanan daring tidak terganggu.</li><li style=\"padding-left:2.6em;text-indent:-2.6em;\">(II). Pada pukul 14.00, transaksi layanan daring mengalami gangguan.</li></ul>Simpulan yang secara logis pasti benar adalah ...",
    opt: ["Koneksi peladen tidak stabil dan cadangan daya tidak aktif secara bersamaan.", "Koneksi peladen stabil, tetapi cadangan daya pasti sedang rusak.", "Cadangan daya aktif, namun petugas memutus transaksi secara sengaja.", "Transaksi layanan daring terganggu bukan karena koneksi peladen maupun cadangan daya.", "Koneksi peladen tidak stabil atau cadangan daya tidak aktif."],
    a: 4,
    pembahasan: "<b>Silogisme (De Morgan)</b><br><br><b>Cara Cepat:</b> Batalnya syarat 'A DAN B' berubah menjadi 'bukan A ATAU bukan B' (E).<br><br><b>Konsep:</b> Implikasi: (P ∧ Q) → ¬T. Fakta: T (terganggu). Modus tollens menghasilkan ¬(P ∧ Q). Dengan hukum De Morgan, ¬(P ∧ Q) ≡ ¬P ∨ ¬Q.<br><br><b>Jebakan &amp; Variasi:</b> Waspadai opsi yang memakai kata 'dan' (keduanya rusak bersamaan); itu jebakan klasik karena cukup salah satu saja yang gagal."
  },
  { // No 4
    sub: "Verbal (Silogisme)", sub2: "",
    q: "Cermati pernyataan berikut:<ul style=\"list-style:none;margin:6px 0;padding-left:26px;\"><li style=\"padding-left:2.6em;text-indent:-2.6em;\">(I). Tidak benar bahwa semua peserta pelatihan kepemimpinan yang lulus ujian akhir memperoleh penugasan di luar pulau.</li><li style=\"padding-left:2.6em;text-indent:-2.6em;\">(II). Semua peserta yang memperoleh penugasan di luar pulau menerima tunjangan lokasi khusus.</li></ul>Pernyataan yang PASTI benar dari premis pertama adalah ...",
    opt: ["Ada peserta pelatihan kepemimpinan yang lulus ujian akhir tetapi tidak memperoleh penugasan di luar pulau.", "Tidak ada peserta pelatihan kepemimpinan yang memperoleh penugasan di luar pulau.", "Semua peserta pelatihan yang tidak lulus ujian akhir ditempatkan di dalam pulau.", "Ada peserta pelatihan yang tidak menerima tunjangan lokasi khusus padahal ditugaskan di luar pulau.", "Semua peserta yang lulus ujian akhir tidak menerima tunjangan lokasi khusus."],
    a: 0,
    pembahasan: "<b>Silogisme (Negasi Kuantor)</b><br><br><b>Cara Cepat:</b> Terjemahan langsung 'tidak semua X adalah Y' = 'ada/sebagian X yang bukan Y' (A).<br><br><b>Konsep:</b> Negasi kuantor universal: ¬(∀x, Px → Qx) ≡ ∃x (Px ∧ ¬Qx). Artinya ada minimal satu peserta lulus ujian akhir yang tidak ditempatkan di luar pulau.<br><br><b>Jebakan &amp; Variasi:</b> Jangan pernah menyamakan 'tidak semua' dengan 'tidak ada sama sekali' (ekuivalensi yang salah)."
  },
  { // No 5
    sub: "Verbal (Penalaran)", sub2: "",
    q: "Cermati argumen berikut:<ul style=\"list-style:none;margin:6px 0;padding-left:26px;\"><li style=\"padding-left:2.6em;text-indent:-2.6em;\">(I). Manajemen pabrik menerapkan prosedur kerja baru selama dua pekan uji coba dengan menempatkan pengawas tambahan di setiap meja perakitan.</li><li style=\"padding-left:2.6em;text-indent:-2.6em;\">(II). Selama dua pekan itu, tingkat kesalahan perakitan turun tajam sehingga manajemen yakin prosedur baru tersebut efektif secara permanen.</li></ul>Pernyataan yang paling MEMPERLEMAH keyakinan manajemen adalah ...",
    opt: ["Prosedur kerja baru dicetak dengan huruf besar di setiap dinding ruang perakitan.", "Pengawas tambahan mencatat jadwal istirahat pekerja pada buku harian.", "Pekerja bekerja jauh lebih hati-hati semata-mata karena merasa terus diawasi langsung oleh pengawas tambahan selama masa uji coba.", "Beberapa pekerja baru merasa lebih nyaman mengenakan seragam berlengan pendek.", "Pabrik pesaing juga sedang mempertimbangkan penambahan meja perakitan baru."],
    a: 2,
    pembahasan: "<b>Penalaran (Efek Pengawasan)</b><br><br><b>Cara Cepat:</b> Cari opsi yang menjelaskan peningkatan kinerja akibat faktor sementara (merasa diawasi) (C).<br><br><b>Konsep:</b> Kesalahan inferensi akibat variabel perancu (Efek Hawthorne): perubahan kinerja dipicu oleh kehadiran pengawas yang mengawasi langsung, bukan oleh kualitas prosedur kerja baru.<br><br><b>Jebakan &amp; Variasi:</b> Jika diminta MEMPERKUAT, cari bukti bahwa kesalahan tetap rendah meskipun pengawas tambahan sudah ditarik."
  },
  { // No 6
    sub: "Verbal (Penalaran)", sub2: "",
    q: "Cermati pernyataan berikut:<ul style=\"list-style:none;margin:6px 0;padding-left:26px;\"><li style=\"padding-left:2.6em;text-indent:-2.6em;\">(I). Sebuah dinas pendidikan meluncurkan program pojok baca keliling di sepuluh desa terpencil selama satu semester.</li><li style=\"padding-left:2.6em;text-indent:-2.6em;\">(II). Di akhir semester, minat baca siswa di kesepuluh desa tersebut meningkat cukup tinggi dibandingkan kondisi awal tahun.</li></ul>Pernyataan yang paling MEMPERKUAT simpulan bahwa peningkatan minat baca disebabkan oleh program pojok baca keliling adalah ...",
    opt: ["Pojok baca keliling menggunakan mobil minibus yang dicat warna cerah.", "Sebagian buku cerita yang dibawa merupakan sumbangan dari alumni perguruan tinggi.", "Kepala desa berharap jumlah rak buku dapat ditambah pada tahun anggaran berikutnya.", "Jadwal kunjungan pojok baca keliling diatur setiap dua minggu pada hari Sabtu.", "Di sepuluh desa lain dengan kondisi awal serupa yang tidak menerima program tersebut, minat baca siswa tidak mengalami peningkatan berarti."],
    a: 4,
    pembahasan: "<b>Penalaran (Kelompok Kontrol)</b><br><br><b>Cara Cepat:</b> Pilih opsi yang membandingkan desa serupa TANPA program pojok baca (E).<br><br><b>Konsep:</b> Desain quasi-eksperimen yang kuat mensyaratkan kelompok kontrol (desa serupa tanpa program). Jika kelompok kontrol tidak naik sementara kelompok perlakuan naik, kausalitas program makin kokoh.<br><br><b>Jebakan &amp; Variasi:</b> Jika kelompok kontrol ternyata sama-sama naik tinggi, maka bukti tersebut justru MEMPERLEMAH argumen."
  },
  { // No 7
    sub: "Verbal (Penalaran)", sub2: "",
    q: "Cermati pernyataan berikut:<ul style=\"list-style:none;margin:6px 0;padding-left:26px;\"><li style=\"padding-left:2.6em;text-indent:-2.6em;\">(I). Seorang warga mengganti warna lampu teras rumahnya menjadi kuning hangat pada awal bulan.</li><li style=\"padding-left:2.6em;text-indent:-2.6em;\">(II). Dua minggu kemudian, jumlah nyamuk di sekitar halaman rumahnya berkurang drastis.</li><li style=\"padding-left:2.6em;text-indent:-2.6em;\">(III). Ia menyimpulkan bahwa warna lampu kuning hangat pasti mengusir nyamuk secara efektif.</li></ul>Cacat logika utama dalam penalaran warga tersebut adalah ...",
    opt: ["Menggunakan perbandingan dua wilayah yang tidak memiliki luas halaman yang sama.", "Menyimpulkan aturan umum hanya dari laporan media sosial yang belum terverifikasi.", "Mengasumsikan bahwa lampu putih lebih mahal daripada lampu kuning hangat.", "Menganggap urutan waktu semata sebagai bukti sebab-akibat tanpa menyingkirkan faktor lain seperti perubahan musim atau penyemprotan lingkungan.", "Membahas dua topik berbeda yang tidak berkaitan dengan kebersihan halaman rumah."],
    a: 3,
    pembahasan: "<b>Penalaran (Post Hoc)</b><br><br><b>Cara Cepat:</b> Kunci jawaban ada pada kalimat 'urutan waktu semata tanpa menyingkirkan faktor lain' (D).<br><br><b>Konsep:</b> Salah nalar post hoc ergo propter hoc: menganggap A menyebabkan B semata-mata karena B terjadi setelah A, tanpa mengontrol variabel ketiga (musim, pengasapan/fogging).<br><br><b>Jebakan &amp; Variasi:</b> Setiap kali argumen memakai pola 'setelah X, lalu Y, pasti karena X', curigai salah nalar post hoc."
  },
  { // No 8
    sub: "Verbal (Penalaran)", sub2: "",
    q: "Cermati argumen berikut:<ul style=\"list-style:none;margin:6px 0;padding-left:26px;\"><li style=\"padding-left:2.6em;text-indent:-2.6em;\">(I). Pemerintah kota berencana membangun gedung parkir bertingkat di dekat stasiun utama.</li><li style=\"padding-left:2.6em;text-indent:-2.6em;\">(II). Dengan demikian, pengendara yang sebelumnya memarkir kendaraan di bahu jalan akan berpindah ke gedung parkir sehingga kemacetan di sekitar stasiun berkurang.</li></ul>Asumsi tersembunyi yang HARUS benar agar argumen tersebut masuk akal adalah ...",
    opt: ["Seluruh pengendara di sekitar stasiun memiliki kendaraan bermotor roda empat.", "Tarif dan akses gedung parkir bertingkat tersebut cukup terjangkau dan nyaman sehingga pengendara bersedia berhenti parkir di bahu jalan.", "Stasiun utama akan diperluas jumlah peronnya pada tahun yang sama.", "Semua warga kota lebih menyukai berjalan kaki daripada naik angkutan umum.", "Gedung parkir bertingkat harus dicat sama dengan warna bangunan stasiun."],
    a: 1,
    pembahasan: "<b>Penalaran (Asumsi Tersembunyi)</b><br><br><b>Cara Cepat:</b> Cari syarat wajib agar pengendara benar-benar mau pindah ke gedung parkir: tarif terjangkau &amp; nyaman (B).<br><br><b>Konsep:</b> Asumsi tersembunyi adalah jembatan logis antara premis (membangun gedung parkir) dan simpulan (pengendara pindah dari bahu jalan). Tanpa tarif/akses yang masuk akal, perpindahan itu belum tentu terjadi.<br><br><b>Jebakan &amp; Variasi:</b> Gunakan uji negasi: jika opsi B dibuat salah (tarif sangat mahal), argumen langsung runtuh."
  },
  { // No 9
    sub: "Verbal (Analitis)", sub2: "",
    q: "<b>Teks 1</b><br>Lima finalis lomba inovasi (F, G, H, J, K) memperoleh peringkat berbeda dari peringkat 1 (terbaik) hingga peringkat 5 (terendah) dengan ketentuan:<ul style=\"list-style:none;margin:6px 0;padding-left:26px;\"><li style=\"padding-left:2.6em;text-indent:-2.6em;\">(I). Finalis H berada tepat satu peringkat lebih baik daripada finalis F.</li><li style=\"padding-left:2.6em;text-indent:-2.6em;\">(II). Finalis G tidak meraih peringkat 1 maupun peringkat 5.</li><li style=\"padding-left:2.6em;text-indent:-2.6em;\">(III). Finalis J meraih peringkat lebih baik daripada finalis K.</li><li style=\"padding-left:2.6em;text-indent:-2.6em;\">(IV). Finalis K berada tepat satu peringkat di bawah finalis G.</li><li style=\"padding-left:2.6em;text-indent:-2.6em;\">(V). Finalis H meraih peringkat lebih baik daripada finalis J.</li></ul><br>Berdasarkan ketentuan di atas, finalis yang menempati peringkat 1, peringkat 3, dan peringkat 5 berturut-turut adalah ...",
    opt: ["F, G, dan K", "H, G, dan J", "J, H, dan K", "H, F, dan G", "H, J, dan K"],
    a: 4,
    pembahasan: "<b>Analitis (Teks 1 — Peringkat)</b><br><br><b>Cara Cepat:</b> Pasang [H, F] di depan, [G, K] di belakang, sisipkan J di tengah → H-F-J-G-K. Jadi 1, 3, 5 adalah H, J, K (E).<br><br><b>Konsep:</b> Dari (I) blok [H, F] berurutan; dari (IV) blok [G, K] berurutan; dari (V) H &lt; J dan (III) J &lt; K. Karena G ≠ 1, 5 dan hanya ada 5 slot, satu-satunya susunan valid adalah: 1=H, 2=F, 3=J, 4=G, 5=K.<br><br><b>Jebakan &amp; Variasi:</b> Saat dua blok berpasangan tidak mungkin bertumpang tindih, tempatkan blok dengan batasan terketat (G ≠ 1, 5) terlebih dahulu."
  },
  { // No 10
    sub: "Verbal (Analitis)", sub2: "",
    q: "<b>Teks 1</b><br>Lima finalis lomba inovasi (F, G, H, J, K) memperoleh peringkat berbeda dari peringkat 1 (terbaik) hingga peringkat 5 (terendah) dengan ketentuan:<ul style=\"list-style:none;margin:6px 0;padding-left:26px;\"><li style=\"padding-left:2.6em;text-indent:-2.6em;\">(I). Finalis H berada tepat satu peringkat lebih baik daripada finalis F.</li><li style=\"padding-left:2.6em;text-indent:-2.6em;\">(II). Finalis G tidak meraih peringkat 1 maupun peringkat 5.</li><li style=\"padding-left:2.6em;text-indent:-2.6em;\">(III). Finalis J meraih peringkat lebih baik daripada finalis K.</li><li style=\"padding-left:2.6em;text-indent:-2.6em;\">(IV). Finalis K berada tepat satu peringkat di bawah finalis G.</li><li style=\"padding-left:2.6em;text-indent:-2.6em;\">(V). Finalis H meraih peringkat lebih baik daripada finalis J.</li></ul><br>Pasangan finalis yang posisinya saling berurutan secara langsung dari peringkat lebih tinggi ke lebih rendah adalah ...",
    opt: ["F dan J", "G dan F", "J dan K", "H dan G", "F dan K"],
    a: 0,
    pembahasan: "<b>Analitis (Teks 1 — Lanjutan)</b><br><br><b>Cara Cepat:</b> Cek urutan H-F-J-G-K terhadap opsi satu per satu; hanya F lalu J yang langsung berdampingan (A).<br><br><b>Konsep:</b> Berdasarkan urutan unik H(1), F(2), J(3), G(4), K(5), pasangan berurutan adalah H–F, F–J, J–G, dan G–K. Di antara opsi yang tersedia, yang benar hanyalah F dan J.<br><br><b>Jebakan &amp; Variasi:</b> Periksa juga arah frasa soal ('dari lebih tinggi ke lebih rendah') agar tidak memilih urutan terbalik."
  },
  { // No 11
    sub: "Verbal (Analitis)", sub2: "",
    q: "<b>Teks 2</b><br>Enam mobil (P, Q, R, S, T, U) diparkir dalam 2 baris (Depan dan Belakang) dan 3 kolom (Kiri, Tengah, Kanan) menghadap jalan keluar, dengan ketentuan:<ul style=\"list-style:none;margin:6px 0;padding-left:26px;\"><li style=\"padding-left:2.6em;text-indent:-2.6em;\">(I). Mobil P berada di baris Depan dan tidak berada di kolom Tengah.</li><li style=\"padding-left:2.6em;text-indent:-2.6em;\">(II). Mobil Q berada tepat di belakang mobil P.</li><li style=\"padding-left:2.6em;text-indent:-2.6em;\">(III). Mobil R berada di kolom Kiri dan tidak satu baris dengan mobil S.</li><li style=\"padding-left:2.6em;text-indent:-2.6em;\">(IV). Mobil T berada tepat di sebelah kanan mobil S pada baris yang sama.</li><li style=\"padding-left:2.6em;text-indent:-2.6em;\">(V). Mobil U berada di baris Belakang tepat di kolom Tengah.</li></ul><br>Susunan mobil pada baris Depan dari kolom Kiri ke kolom Kanan yang PASTI benar adalah ...",
    opt: ["P – T – S", "T – S – P", "R – S – P", "S – T – P", "P – S – T"],
    a: 3,
    pembahasan: "<b>Analitis (Teks 2 — Parkir)</b><br><br><b>Cara Cepat:</b> U mengisi belakang-tengah, blok S-T hanya muat di depan-kiri &amp; depan-tengah → P di depan-kanan. Urutan depan: S–T–P (D).<br><br><b>Konsep:</b> P di depan (kiri/kanan), Q tepat di belakang P, U di belakang-tengah. S–T bersebelahan pada satu baris. Karena R di kolom kiri dan tidak sebaris dengan S, R wajib di belakang-kiri dan S–T di depan (kiri &amp; tengah). Jadi Depan: S-T-P, Belakang: R-U-Q.<br><br><b>Jebakan &amp; Variasi:</b> Pada soal matriks posisi 2×3, gambar kotak 6 petak kecil dan isi elemen yang posisinya sudah pasti (U) lebih dulu."
  },
  { // No 12
    sub: "Verbal (Analitis)", sub2: "",
    q: "<b>Teks 2</b><br>Enam mobil (P, Q, R, S, T, U) diparkir dalam 2 baris (Depan dan Belakang) dan 3 kolom (Kiri, Tengah, Kanan) menghadap jalan keluar, dengan ketentuan:<ul style=\"list-style:none;margin:6px 0;padding-left:26px;\"><li style=\"padding-left:2.6em;text-indent:-2.6em;\">(I). Mobil P berada di baris Depan dan tidak berada di kolom Tengah.</li><li style=\"padding-left:2.6em;text-indent:-2.6em;\">(II). Mobil Q berada tepat di belakang mobil P.</li><li style=\"padding-left:2.6em;text-indent:-2.6em;\">(III). Mobil R berada di kolom Kiri dan tidak satu baris dengan mobil S.</li><li style=\"padding-left:2.6em;text-indent:-2.6em;\">(IV). Mobil T berada tepat di sebelah kanan mobil S pada baris yang sama.</li><li style=\"padding-left:2.6em;text-indent:-2.6em;\">(V). Mobil U berada di baris Belakang tepat di kolom Tengah.</li></ul><br>Mobil yang berada tepat di belakang mobil T serta mobil yang tepat berada di sebelah kiri mobil U berturut-turut adalah ...",
    opt: ["Q dan R", "U dan P", "U dan R", "R dan Q", "Q dan S"],
    a: 2,
    pembahasan: "<b>Analitis (Teks 2 — Lanjutan)</b><br><br><b>Cara Cepat:</b> Baca langsung dari denah Q11: belakang T = U, kiri U = R → U dan R (C).<br><br><b>Konsep:</b> Dari peta parkir Depan: (S, T, P) dan Belakang: (R, U, Q), tepat di belakang T (depan-tengah) adalah U (belakang-tengah), sedangkan tepat di sebelah kiri U adalah R (belakang-kiri).<br><br><b>Jebakan &amp; Variasi:</b> Pastikan orientasi kiri/kanan selalu konsisten dengan sudut pandang yang disebutkan pada soal."
  },
  { // No 13
    sub: "Numerik (Hitung & Deret)", sub2: "",
    q: "Nilai dari 125% × 320 − (3/8) × 480 + 72 ÷ 6 × 4 adalah ...",
    opt: ["228", "244", "256", "268", "280"],
    a: 3,
    pembahasan: "<b>Numerik — Persen &amp; Pecahan</b><br><br><b>Cara Cepat:</b> 400 − 180 = 220; tambah 48 = 268 (D).<br><br><b>Konsep:</b> 125% = 5/4 → (5/4)×320 = 400. Lalu (3/8)×480 = 180. Lalu (72÷6)×4 = 12×4 = 48. Total: 400 − 180 + 48 = 268.<br><br><b>Jebakan &amp; Variasi:</b> Ubah persen besar seperti 125%, 150%, atau 37,5% menjadi pecahan kecil agar perkalian jauh lebih singkat."
  },
  { // No 14
    sub: "Numerik (Hitung & Deret)", sub2: "",
    q: "Hasil dari (11/12 − 1/3) ÷ (7/24) + 1,5 × 4,2 adalah ...",
    opt: ["8,3", "7,8", "8,0", "8,5", "9,1"],
    a: 0,
    pembahasan: "<b>Numerik — Pecahan &amp; Desimal</b><br><br><b>Cara Cepat:</b> 7/12 ÷ 7/24 = 2; lalu 4,2 + setengahnya (2,1) = 6,3. Jumlah: 8,3 (A).<br><br><b>Konsep:</b> Samakan penyebut: 11/12 − 4/12 = 7/12. Bagi pecahan: (7/12) × (24/7) = 2. Tambah 1,5 × 4,2 = (3/2) × 4,2 = 6,3. Total: 2 + 6,3 = 8,3.<br><br><b>Jebakan &amp; Variasi:</b> Mengalikan 1,5 selalu sama cepat dengan 'angka asli + setengahnya'."
  },
  { // No 15
    sub: "Numerik (Hitung & Deret)", sub2: "",
    q: "Perhatikan tabel hubungan urutan suku dan nilainya berikut.<table><tr><th>Urutan ke-</th><th>Nilai</th></tr><tr><td align=\"center\">4</td><td align=\"center\">19</td></tr><tr><td align=\"center\">6</td><td align=\"center\">31</td></tr><tr><td align=\"center\">9</td><td align=\"center\">49</td></tr><tr><td align=\"center\">12</td><td align=\"center\">67</td></tr><tr><td align=\"center\">16</td><td align=\"center\"><b>?</b></td></tr></table>Nilai yang tepat untuk menggantikan tanda (?) pada urutan ke-16 adalah ...",
    opt: ["85", "88", "91", "93", "97"],
    a: 2,
    pembahasan: "<b>Numerik — Tabel Suku ke-n</b><br><br><b>Cara Cepat:</b> Cari laju kenaikan per 1 urutan: +12 tiap +2 ⇒ b = 6. Dari n=12 (67) ke n=16 (+4 langkah): 67 + 4×6 = 91 (C).<br><br><b>Konsep:</b> Barisan aritmetika linear berbasis suku ke-n: U_n = a + (n−1)b. Ambil dua baris: n=4 → 19 dan n=6 → 31. Beda b = (31−19) ÷ (6−4) = 12 ÷ 2 = 6. Cek baris lain: (49−31)/(9−6) = 6; (67−49)/(12−9) = 6 (konstan!). Rumus: U_n = 6n − 5. Maka U_16 = 6(16) − 5 = 96 − 5 = 91.<br><br><b>Jebakan &amp; Variasi:</b> Pada deret tabel 'Urutan ke- | Nilai', JANGAN melihat selisih baris secara langsung tanpa membaginya dengan selisih nomor urutannya (ΔNilai ÷ Δn)!"
  },
  { // No 16
    sub: "Numerik (Hitung & Deret)", sub2: "",
    q: "Perhatikan tabel pola bilangan berdasarkan urutan suku berikut.<table><tr><th>Urutan ke-</th><th>Nilai</th></tr><tr><td align=\"center\">3</td><td align=\"center\">17</td></tr><tr><td align=\"center\">5</td><td align=\"center\">33</td></tr><tr><td align=\"center\">8</td><td align=\"center\">57</td></tr><tr><td align=\"center\">11</td><td align=\"center\">81</td></tr><tr><td align=\"center\"><b>?</b></td><td align=\"center\">129</td></tr></table>Urutan ke- (?) yang memiliki nilai 129 adalah ...",
    opt: ["13", "14", "15", "16", "17"],
    a: 4,
    pembahasan: "<b>Numerik — Mencari Urutan Suku</b><br><br><b>Cara Cepat:</b> Dari n=11 (81) ke 129 selisihnya 48. Karena beda per urutan = 8, tambah 48 ÷ 8 = 6 urutan → 11 + 6 = 17 (E).<br><br><b>Konsep:</b> Hitung gradien/beda b dari dua baris pertama: b = (33−17) ÷ (5−3) = 16 ÷ 2 = 8. Cek konsistensi: (57−33)/(8−5) = 8; (81−57)/(11−8) = 8. Rumus: U_n = 8n − 7. Substitusi 129 = 8n − 7 ⇒ 8n = 136 ⇒ n = 17.<br><br><b>Jebakan &amp; Variasi:</b> Jika nilai yang dicari berada di kolom kiri ('Urutan ke-'), cukup hitung selisih nilai lalu bagi dengan beda b!"
  },
  { // No 17
    sub: "Numerik (Hitung & Deret)", sub2: "",
    q: "Tentukan suku berikutnya dari barisan bilangan: 8, 95, 17, 83, 26, 71, 35, ...",
    opt: ["56", "59", "61", "63", "65"],
    a: 1,
    pembahasan: "<b>Numerik — Deret Dua Larik</b><br><br><b>Cara Cepat:</b> Loncat 1 angka dari 95 → 83 → 71 → 59 (turun 12) (B).<br><br><b>Konsep:</b> Deret 2-larik: suku ganjil (8, 17, 26, 35) naik +9 tiap langkah; suku genap (95, 83, 71, ?) turun −12 tiap langkah. Maka ? = 71 − 12 = 59.<br><br><b>Jebakan &amp; Variasi:</b> Selalu uji lompatan 1 suku bila deret melompat besar–kecil secara bergantian."
  },
  { // No 18
    sub: "Numerik (Hitung & Deret)", sub2: "",
    q: "Perhatikan pola operasi pada tabel angka berikut.<table><tr><td align=\"center\">3</td><td align=\"center\">4</td><td align=\"center\">14</td></tr><tr><td align=\"center\">5</td><td align=\"center\">2</td><td align=\"center\">12</td></tr><tr><td align=\"center\">4</td><td align=\"center\">7</td><td align=\"center\">25</td></tr><tr><td align=\"center\">6</td><td align=\"center\">5</td><td align=\"center\"><b>?</b></td></tr></table>Nilai yang tepat menggantikan tanda (?) adalah ...",
    opt: ["19", "21", "22", "23", "25"],
    a: 3,
    pembahasan: "<b>Numerik — Matriks Angka</b><br><br><b>Cara Cepat:</b> Uji kombinasi linear pada ketiga baris lengkap, lalu hitung 2×6 + 3×5 − 4 = 23 (D).<br><br><b>Konsep:</b> Aturan baris: kolom 3 = (2 × kolom 1) + (3 × kolom 2) − 4. Baris 1: 6+12−4 = 14. Baris 2: 10+6−4 = 12. Baris 3: 8+21−4 = 25. Baris 4: 12+15−4 = 23.<br><br><b>Jebakan &amp; Variasi:</b> Pastikan rumus cocok di SEMUA baris. Rumus a + 2b + 3 cocok di baris 1 dan 2, tetapi gagal di baris 3 (21, bukan 25)."
  },
  { // No 19
    sub: "Numerik (Perbandingan)", sub2: "",
    q: "Diketahui dua besaran berikut:<ul style=\"list-style:none;margin:6px 0;padding-left:26px;\"><li style=\"padding-left:2.6em;text-indent:-2.6em;\">(I). X = 28% dari 350</li><li style=\"padding-left:2.6em;text-indent:-2.6em;\">(II). Y = 4/5 dari 125</li></ul>Hubungan yang tepat antara X dan Y adalah ...",
    opt: ["X &gt; Y", "X &lt; Y", "X = Y", "X = 2Y", "Hubungan X dan Y tidak dapat ditentukan"],
    a: 1,
    pembahasan: "<b>Numerik — Perbandingan 2 Data</b><br><br><b>Cara Cepat:</b> Trik persen: 28% × 350 = 350% × 28 = 3,5 × 28 = 98 &lt; 100 (B).<br><br><b>Konsep:</b> X = 0,28 × 350 = 28 × 3,5 = 98. Y = (4/5) × 125 = 4 × 25 = 100. Karena 98 &lt; 100, maka X &lt; Y.<br><br><b>Jebakan &amp; Variasi:</b> Tukar posisi persen dan bilangan ketika bilangan keduanya kelipatan 50 atau 25 agar hitung jauh lebih ringan."
  },
  { // No 20
    sub: "Numerik (Perbandingan)", sub2: "",
    q: "Diketahui m dan n adalah bilangan real dengan ketentuan m &lt; 0 &lt; n.<ul style=\"list-style:none;margin:6px 0;padding-left:26px;\"><li style=\"padding-left:2.6em;text-indent:-2.6em;\">(I). X = m − n</li><li style=\"padding-left:2.6em;text-indent:-2.6em;\">(II). Y = n − m</li></ul>Hubungan yang PASTI benar antara X dan Y adalah ...",
    opt: ["X &lt; Y", "X &gt; Y", "X = Y", "X = −2Y", "Hubungan X dan Y tidak dapat ditentukan"],
    a: 0,
    pembahasan: "<b>Numerik — Perbandingan Variabel</b><br><br><b>Cara Cepat:</b> Cukup cek tanda: X negatif, Y positif → pasti X &lt; Y (A).<br><br><b>Konsep:</b> Karena m &lt; 0 &lt; n, maka m − n &lt; 0 (negatif) sedangkan n − m &gt; 0 (positif). Setiap bilangan negatif selalu lebih kecil daripada bilangan positif ⇒ X &lt; Y.<br><br><b>Jebakan &amp; Variasi:</b> Jangan buang waktu substitusi angka rumit jika analisis tanda positif/negatif langsung menentukan jawaban."
  },
  { // No 21
    sub: "Numerik (Perbandingan)", sub2: "",
    q: "Diketahui tiga besaran berikut:<ul style=\"list-style:none;margin:6px 0;padding-left:26px;\"><li style=\"padding-left:2.6em;text-indent:-2.6em;\">(I). X = 2/3 dari 108</li><li style=\"padding-left:2.6em;text-indent:-2.6em;\">(II). Y = 18% dari 400</li><li style=\"padding-left:2.6em;text-indent:-2.6em;\">(III). Z = 1,6 × 50</li></ul>Urutan hubungan ketiga besaran tersebut yang tepat adalah ...",
    opt: ["Z &lt; X = Y", "X &lt; Y &lt; Z", "Y &lt; X &lt; Z", "X = Y = Z", "X = Y &lt; Z"],
    a: 4,
    pembahasan: "<b>Numerik — Perbandingan 3 Data</b><br><br><b>Cara Cepat:</b> X=72, Y=72, Z=80 → X = Y &lt; Z (E).<br><br><b>Konsep:</b> X = (2/3) × 108 = 72. Y = 0,18 × 400 = 72. Z = 1,6 × 50 = 80. Maka X = Y &lt; Z.<br><br><b>Jebakan &amp; Variasi:</b> Pada perbandingan 3 besaran, pastikan membaca tanda urutan (&lt; atau &gt;) pada opsi dengan teliti."
  },
  { // No 22
    sub: "Numerik (Soal Cerita)", sub2: "",
    q: "Jarak kota A dan kota B adalah 210 km. Sebuah mobil berangkat dari kota A menuju kota B dengan kecepatan 65 km/jam pada pukul 08.15. Pada waktu yang sama, sebuah minibus berangkat dari kota B menuju kota A dengan kecepatan 75 km/jam. Keduanya akan berpapasan pada pukul ...",
    opt: ["09.15", "09.30", "09.45", "10.00", "10.15"],
    a: 2,
    pembahasan: "<b>Numerik — Kecepatan Berpapasan</b><br><br><b>Cara Cepat:</b> Jarak 210 ÷ (65+75) = 1,5 jam → 08.15 + 90 menit = 09.45 (C).<br><br><b>Konsep:</b> Saling mendekat → jumlahkan kecepatan: v_gab = 65 + 75 = 140 km/jam. Waktu berpapasan t = 210 ÷ 140 = 1,5 jam = 1 jam 30 menit. Pukul 08.15 + 1 jam 30 menit = 09.45.<br><br><b>Jebakan &amp; Variasi:</b> Ingat: berpapasan = JUMLAH kecepatan; menyusul = SELISIH kecepatan."
  },
  { // No 23
    sub: "Numerik (Soal Cerita)", sub2: "",
    q: "Seorang pedagang membeli satu paket barang dengan modal Rp400.000. Ia menetapkan label harga jual dengan keuntungan 25% dari modal, lalu memberikan diskon 10% dari harga label kepada pembeli. Laba bersih yang diterima pedagang adalah ...",
    opt: ["Rp50.000", "Rp55.000", "Rp60.000", "Rp65.000", "Rp70.000"],
    a: 0,
    pembahasan: "<b>Numerik — Untung &amp; Diskon</b><br><br><b>Cara Cepat:</b> 1,25 × 0,90 = 1,125 (untung bersih 12,5% dari modal) → 12,5% × 400.000 = Rp50.000 (A).<br><br><b>Konsep:</b> Harga label = 400.000 × 125% = 500.000. Diskon 10% = 50.000 ⇒ harga jual akhir = 450.000. Laba bersih = 450.000 − 400.000 = Rp50.000.<br><br><b>Jebakan &amp; Variasi:</b> Jangan mengurangi 25% − 10% = 15% karena diskon dihitung dari harga label (125%), bukan dari modal!"
  },
  { // No 24
    sub: "Numerik (Kecukupan Data)", sub2: "",
    q: "Berapakah nilai dari 3p − 2q ? Putuskan apakah pernyataan (I) dan (II) berikut cukup untuk menjawab pertanyaan tersebut.<ul style=\"list-style:none;margin:6px 0;padding-left:26px;\"><li style=\"padding-left:2.6em;text-indent:-2.6em;\">(I). p + q = 14</li><li style=\"padding-left:2.6em;text-indent:-2.6em;\">(II). 6p − 4q = 20</li></ul>",
    opt: ["Pernyataan (I) SAJA cukup untuk menjawab pertanyaan, tetapi pernyataan (II) SAJA tidak cukup.", "Pernyataan (II) SAJA cukup untuk menjawab pertanyaan, tetapi pernyataan (I) SAJA tidak cukup.", "DUA pernyataan BERSAMA-SAMA cukup untuk menjawab pertanyaan, tetapi SATU pernyataan SAJA tidak cukup.", "Pernyataan (I) SAJA cukup dan pernyataan (II) SAJA juga cukup.", "Pernyataan (I) dan (II) tidak cukup untuk menjawab pertanyaan."],
    a: 1,
    pembahasan: "<b>Numerik — Kecukupan Data 1</b><br><br><b>Cara Cepat:</b> Cek kelipatan langsung: 6p−4q adalah 2 kali dari 3p−2q → (II) saja cukup (B).<br><br><b>Konsep:</b> (I) p + q = 14 tidak dapat menentukan nilai unik 3p − 2q. (II) 6p − 4q = 20 ⇒ bagi 2 diperoleh 3p − 2q = 10 (unik, CUKUP). Jawaban: B.<br><br><b>Jebakan &amp; Variasi:</b> Jika koefisien pernyataan kedua berbanding lurus dengan pertanyaan, Anda tak perlu mencari p dan q terpisah."
  },
  { // No 25
    sub: "Numerik (Kecukupan Data)", sub2: "",
    q: "Berapakah usia Budi saat ini? Putuskan apakah pernyataan (I) dan (II) berikut cukup untuk menjawab pertanyaan tersebut.<ul style=\"list-style:none;margin:6px 0;padding-left:26px;\"><li style=\"padding-left:2.6em;text-indent:-2.6em;\">(I). Jumlah usia Budi dan Andi saat ini adalah 40 tahun.</li><li style=\"padding-left:2.6em;text-indent:-2.6em;\">(II). Lima tahun yang lalu, usia Budi tepat dua kali usia Andi.</li></ul>",
    opt: ["Pernyataan (I) SAJA cukup untuk menjawab pertanyaan, tetapi pernyataan (II) SAJA tidak cukup.", "Pernyataan (II) SAJA cukup untuk menjawab pertanyaan, tetapi pernyataan (I) SAJA tidak cukup.", "DUA pernyataan BERSAMA-SAMA cukup untuk menjawab pertanyaan, tetapi SATU pernyataan SAJA tidak cukup.", "Pernyataan (I) SAJA cukup dan pernyataan (II) SAJA juga cukup.", "Pernyataan (I) dan (II) tidak cukup untuk menjawab pertanyaan."],
    a: 2,
    pembahasan: "<b>Numerik — Kecukupan Data 2</b><br><br><b>Cara Cepat:</b> Dua persamaan linear independen untuk dua variabel (B, A) pasti membutuhkan keduanya bersama (C).<br><br><b>Konsep:</b> (I) B + A = 40 (2 variabel, tak cukup sendiri). (II) B − 5 = 2(A − 5) ⇒ B − 2A = −5 (tak cukup sendiri). Bersama-sama: kurangkan (I)−(II) ⇒ 3A = 45 ⇒ A = 15, B = 25 (CUKUP).<br><br><b>Jebakan &amp; Variasi:</b> Pastikan pernyataan kedua bukan sekadar penulisan ulang atau kelipatan dari pernyataan pertama."
  },
  { // No 26
    sub: "Figural (Analogi)", sub2: "",
    q: "Tentukan gambar yang tepat menggantikan tanda (?) berdasarkan rotasi, warna bendera, dan jumlah garis tepi.<br><img data-iw=\"670\" style=\"max-width:100%;border-radius:8px;margin:6px 0;display:block;background:#fff;\" src=\"images/tryout-tiu9/soal26.png\" alt=\"Soal 26\">",
    opt: ["<img data-iw=\"120\" style=\"display:block;max-width:100%;height:auto;background:#fff;\" src=\"images/tryout-tiu9/soal26a.png\" alt=\"Gambar A\">", "<img data-iw=\"120\" style=\"display:block;max-width:100%;height:auto;background:#fff;\" src=\"images/tryout-tiu9/soal26b.png\" alt=\"Gambar B\">", "<img data-iw=\"120\" style=\"display:block;max-width:100%;height:auto;background:#fff;\" src=\"images/tryout-tiu9/soal26c.png\" alt=\"Gambar C\">", "<img data-iw=\"120\" style=\"display:block;max-width:100%;height:auto;background:#fff;\" src=\"images/tryout-tiu9/soal26d.png\" alt=\"Gambar D\">", "<img data-iw=\"120\" style=\"display:block;max-width:100%;height:auto;background:#fff;\" src=\"images/tryout-tiu9/soal26e.png\" alt=\"Gambar E\">"],
    a: 4,
    pembahasan: "<b>Figural — Analogi Gambar 1</b><br><br><b>Cara Cepat:</b> Cari bendera putih di atas ujung kiri tiang dengan 3 garis (E).<br><br><b>Konsep:</b> Tiga aturan simultan: (1) bendera beserta tiangnya berputar 180°; (2) warna bendera dibalik (putih↔hitam); (3) jumlah garis di pojok kiri bawah bertambah 1. Gambar ketiga: tiang mendatar, bendera hitam di bawah ujung kanan, 2 garis. Hasilnya: tiang mendatar, bendera putih di atas ujung kiri, 3 garis.<br><br><b>Jebakan &amp; Variasi:</b> Pada rotasi 180°, atas↔bawah dan kiri↔kanan berbalik sekaligus."
  },
  { // No 27
    sub: "Figural (Analogi)", sub2: "",
    q: "Perhatikan pencerminan atas–bawah, penambahan titik, dan perubahan tanda pusat.<br><img data-iw=\"670\" style=\"max-width:100%;border-radius:8px;margin:6px 0;display:block;background:#fff;\" src=\"images/tryout-tiu9/soal27.png\" alt=\"Soal 27\">",
    opt: ["<img data-iw=\"120\" style=\"display:block;max-width:100%;height:auto;background:#fff;\" src=\"images/tryout-tiu9/soal27a.png\" alt=\"Gambar A\">", "<img data-iw=\"120\" style=\"display:block;max-width:100%;height:auto;background:#fff;\" src=\"images/tryout-tiu9/soal27b.png\" alt=\"Gambar B\">", "<img data-iw=\"120\" style=\"display:block;max-width:100%;height:auto;background:#fff;\" src=\"images/tryout-tiu9/soal27c.png\" alt=\"Gambar C\">", "<img data-iw=\"120\" style=\"display:block;max-width:100%;height:auto;background:#fff;\" src=\"images/tryout-tiu9/soal27d.png\" alt=\"Gambar D\">", "<img data-iw=\"120\" style=\"display:block;max-width:100%;height:auto;background:#fff;\" src=\"images/tryout-tiu9/soal27e.png\" alt=\"Gambar E\">"],
    a: 2,
    pembahasan: "<b>Figural — Analogi Gambar 2</b><br><br><b>Cara Cepat:</b> Cek 3 titik di atas dan tanda '+' di tengah → C.<br><br><b>Konsep:</b> Tiga aturan simultan: (1) cermin horizontal/atas–bawah (posisi titik dan segitiga bertukar zona atas↔bawah); (2) jumlah titik bertambah +1 (2→3); (3) tanda tengah berputar 45° (× ↔ +). Dari zona bawah, 2 titik, tanda × → zona atas, 3 titik, tanda +.<br><br><b>Jebakan &amp; Variasi:</b> Jika garis pemisah berarah mendatar, hampir selalu transformasi yang terjadi adalah cermin atas–bawah."
  },
  { // No 28
    sub: "Figural (Analogi)", sub2: "",
    q: "Tentukan gambar keempat dari perpindahan persegi sudut, jumlah sisi, dan warna poligon.<br><img data-iw=\"670\" style=\"max-width:100%;border-radius:8px;margin:6px 0;display:block;background:#fff;\" src=\"images/tryout-tiu9/soal28.png\" alt=\"Soal 28\">",
    opt: ["<img data-iw=\"120\" style=\"display:block;max-width:100%;height:auto;background:#fff;\" src=\"images/tryout-tiu9/soal28a.png\" alt=\"Gambar A\">", "<img data-iw=\"120\" style=\"display:block;max-width:100%;height:auto;background:#fff;\" src=\"images/tryout-tiu9/soal28b.png\" alt=\"Gambar B\">", "<img data-iw=\"120\" style=\"display:block;max-width:100%;height:auto;background:#fff;\" src=\"images/tryout-tiu9/soal28c.png\" alt=\"Gambar C\">", "<img data-iw=\"120\" style=\"display:block;max-width:100%;height:auto;background:#fff;\" src=\"images/tryout-tiu9/soal28d.png\" alt=\"Gambar D\">", "<img data-iw=\"120\" style=\"display:block;max-width:100%;height:auto;background:#fff;\" src=\"images/tryout-tiu9/soal28e.png\" alt=\"Gambar E\">"],
    a: 0,
    pembahasan: "<b>Figural — Analogi Gambar 3</b><br><br><b>Cara Cepat:</b> Cari persegi putih dengan kotak kecil di sudut kiri bawah (BL) → A.<br><br><b>Konsep:</b> Tiga aturan simultan: (1) persegi kecil di sudut bergerak +1 sudut CW (BR→BL); (2) jumlah sisi poligon berkurang 1 (5→4, persegi); (3) warna poligon dibalik (hitam→putih).<br><br><b>Jebakan &amp; Variasi:</b> Pada analogi poligon, hitung sisi secara akurat (segilima vs segienam) sebelum mengeliminasi warna."
  },
  { // No 29
    sub: "Figural (Serial)", sub2: "",
    q: "Amati pertambahan jari-jari, perputaran panah tebal, dan pergerakan lingkaran sudut.<br><img data-iw=\"670\" style=\"max-width:100%;border-radius:8px;margin:6px 0;display:block;background:#fff;\" src=\"images/tryout-tiu9/soal29.png\" alt=\"Soal 29\">",
    opt: ["<img data-iw=\"120\" style=\"display:block;max-width:100%;height:auto;background:#fff;\" src=\"images/tryout-tiu9/soal29a.png\" alt=\"Gambar A\">", "<img data-iw=\"120\" style=\"display:block;max-width:100%;height:auto;background:#fff;\" src=\"images/tryout-tiu9/soal29b.png\" alt=\"Gambar B\">", "<img data-iw=\"120\" style=\"display:block;max-width:100%;height:auto;background:#fff;\" src=\"images/tryout-tiu9/soal29c.png\" alt=\"Gambar C\">", "<img data-iw=\"120\" style=\"display:block;max-width:100%;height:auto;background:#fff;\" src=\"images/tryout-tiu9/soal29d.png\" alt=\"Gambar D\">", "<img data-iw=\"120\" style=\"display:block;max-width:100%;height:auto;background:#fff;\" src=\"images/tryout-tiu9/soal29e.png\" alt=\"Gambar E\">"],
    a: 3,
    pembahasan: "<b>Figural — Serial Gambar 1</b><br><br><b>Cara Cepat:</b> Langkah ke-5 kembali ke posisi panah kanan &amp; titik TL, tinggal pilih 6 jari-jari → D.<br><br><b>Konsep:</b> Tiga aturan serial (1→5): (1) jumlah jari-jari tipis bertambah +1 (2→3→4→5→6); (2) panah tebal berputar +90° CCW (0→90→180→270→0°/kanan); (3) lingkaran putih sudut bergerak +1 CW (TL→TR→BR→BL→TL).<br><br><b>Jebakan &amp; Variasi:</b> Rotasi 90° berulang setiap 4 langkah, sehingga posisi langkah 5 selalu sama dengan langkah 1."
  },
  { // No 30
    sub: "Figural (Serial)", sub2: "",
    q: "Tentukan gambar kelima dari pergerakan kuadran arsir, titik hitam, dan pergantian tanda.<br><img data-iw=\"670\" style=\"max-width:100%;border-radius:8px;margin:6px 0;display:block;background:#fff;\" src=\"images/tryout-tiu9/soal30.png\" alt=\"Soal 30\">",
    opt: ["<img data-iw=\"120\" style=\"display:block;max-width:100%;height:auto;background:#fff;\" src=\"images/tryout-tiu9/soal30a.png\" alt=\"Gambar A\">", "<img data-iw=\"120\" style=\"display:block;max-width:100%;height:auto;background:#fff;\" src=\"images/tryout-tiu9/soal30b.png\" alt=\"Gambar B\">", "<img data-iw=\"120\" style=\"display:block;max-width:100%;height:auto;background:#fff;\" src=\"images/tryout-tiu9/soal30c.png\" alt=\"Gambar C\">", "<img data-iw=\"120\" style=\"display:block;max-width:100%;height:auto;background:#fff;\" src=\"images/tryout-tiu9/soal30d.png\" alt=\"Gambar D\">", "<img data-iw=\"120\" style=\"display:block;max-width:100%;height:auto;background:#fff;\" src=\"images/tryout-tiu9/soal30e.png\" alt=\"Gambar E\">"],
    a: 1,
    pembahasan: "<b>Figural — Serial Gambar 2</b><br><br><b>Cara Cepat:</b> Langkah ke-5 mengulang posisi langkah ke-1: arsir TL, simbol '+' di TR, titik di BR (B).<br><br><b>Konsep:</b> Tiga aturan serial: (1) kuadran terarsir bergerak satu langkah searah jarum jam (TL→TR→BR→BL→TL); (2) titik hitam selalu di kuadran yang berseberangan diagonal dengan arsiran; (3) simbol berada satu langkah searah jarum jam dari arsiran dan bergantian +, ×, +, ×, +.<br><br><b>Jebakan &amp; Variasi:</b> Periksa apakah posisi kedua objek selalu memiliki relasi konstan (misalnya berseberangan diagonal)."
  },
  { // No 31
    sub: "Figural (Serial)", sub2: "",
    q: "Amati arah gerak titik di lingkaran luar, segitiga di lingkaran dalam, dan warna titik pusat.<br><img data-iw=\"670\" style=\"max-width:100%;border-radius:8px;margin:6px 0;display:block;background:#fff;\" src=\"images/tryout-tiu9/soal31.png\" alt=\"Soal 31\">",
    opt: ["<img data-iw=\"120\" style=\"display:block;max-width:100%;height:auto;background:#fff;\" src=\"images/tryout-tiu9/soal31a.png\" alt=\"Gambar A\">", "<img data-iw=\"120\" style=\"display:block;max-width:100%;height:auto;background:#fff;\" src=\"images/tryout-tiu9/soal31b.png\" alt=\"Gambar B\">", "<img data-iw=\"120\" style=\"display:block;max-width:100%;height:auto;background:#fff;\" src=\"images/tryout-tiu9/soal31c.png\" alt=\"Gambar C\">", "<img data-iw=\"120\" style=\"display:block;max-width:100%;height:auto;background:#fff;\" src=\"images/tryout-tiu9/soal31d.png\" alt=\"Gambar D\">", "<img data-iw=\"120\" style=\"display:block;max-width:100%;height:auto;background:#fff;\" src=\"images/tryout-tiu9/soal31e.png\" alt=\"Gambar E\">"],
    a: 4,
    pembahasan: "<b>Figural — Serial Gambar 3</b><br><br><b>Cara Cepat:</b> Langkah ke-5: titik luar di bawah, segitiga dalam di atas, pusat hitam → E.<br><br><b>Konsep:</b> Tiga aturan serial: (1) titik hitam di lingkaran luar bergerak +45° CW (90→45→0→315→270°/bawah); (2) segitiga putih di lingkaran dalam bergerak +90° CCW (90→180→270→0→90°/atas); (3) titik pusat bergantian hitam–putih (H, P, H, P, H).<br><br><b>Jebakan &amp; Variasi:</b> Pada dua lingkaran konsentris, lacak lintasan luar dan dalam secara terpisah agar arah CW/CCW tidak tertukar."
  },
  { // No 32
    sub: "Figural (Matriks)", sub2: "",
    q: "Tentukan gambar pada petak (?) berdasarkan aturan penggabungan garis kolom 1 dan kolom 2.<br><img data-iw=\"340\" style=\"max-width:100%;border-radius:8px;margin:6px 0;display:block;background:#fff;\" src=\"images/tryout-tiu9/soal32.png\" alt=\"Soal 32\">",
    opt: ["<img data-iw=\"120\" style=\"display:block;max-width:100%;height:auto;background:#fff;\" src=\"images/tryout-tiu9/soal32a.png\" alt=\"Gambar A\">", "<img data-iw=\"120\" style=\"display:block;max-width:100%;height:auto;background:#fff;\" src=\"images/tryout-tiu9/soal32b.png\" alt=\"Gambar B\">", "<img data-iw=\"120\" style=\"display:block;max-width:100%;height:auto;background:#fff;\" src=\"images/tryout-tiu9/soal32c.png\" alt=\"Gambar C\">", "<img data-iw=\"120\" style=\"display:block;max-width:100%;height:auto;background:#fff;\" src=\"images/tryout-tiu9/soal32d.png\" alt=\"Gambar D\">", "<img data-iw=\"120\" style=\"display:block;max-width:100%;height:auto;background:#fff;\" src=\"images/tryout-tiu9/soal32e.png\" alt=\"Gambar E\">"],
    a: 0,
    pembahasan: "<b>Figural — Matriks 3×3 (Gabungan Garis)</b><br><br><b>Cara Cepat:</b> Gabungkan semua garis pada K1 dan K2 baris 3: kotak penuh dengan 1 garis tegak di tengah → A.<br><br><b>Konsep:</b> Aturan overlay gabungan (OR) tiap baris: Kolom 3 memuat SEMUA segmen dari Kolom 1 digabung dengan Kolom 2 (K1 ∪ K2). Baris 3: {T, R, V} ∪ {B, L} = {T, B, L, R, V} (bingkai penuh + garis vertikal tengah). Keterangan: T = atas, B = bawah, L = kiri, R = kanan, H = garis tengah mendatar, V = garis tengah tegak, D1 = diagonal naik (/), D2 = diagonal turun (\\).<br><br><b>Jebakan &amp; Variasi:</b> Pastikan membedakan gabungan (OR — semua muncul) dengan irisan (AND — hanya yang sama)."
  },
  { // No 33
    sub: "Figural (Matriks)", sub2: "",
    q: "Cermati aturan jumlah sisi poligon dan pergantian warna hitam/putih pada tiap baris.<br><img data-iw=\"340\" style=\"max-width:100%;border-radius:8px;margin:6px 0;display:block;background:#fff;\" src=\"images/tryout-tiu9/soal33.png\" alt=\"Soal 33\">",
    opt: ["<img data-iw=\"120\" style=\"display:block;max-width:100%;height:auto;background:#fff;\" src=\"images/tryout-tiu9/soal33a.png\" alt=\"Gambar A\">", "<img data-iw=\"120\" style=\"display:block;max-width:100%;height:auto;background:#fff;\" src=\"images/tryout-tiu9/soal33b.png\" alt=\"Gambar B\">", "<img data-iw=\"120\" style=\"display:block;max-width:100%;height:auto;background:#fff;\" src=\"images/tryout-tiu9/soal33c.png\" alt=\"Gambar C\">", "<img data-iw=\"120\" style=\"display:block;max-width:100%;height:auto;background:#fff;\" src=\"images/tryout-tiu9/soal33d.png\" alt=\"Gambar D\">", "<img data-iw=\"120\" style=\"display:block;max-width:100%;height:auto;background:#fff;\" src=\"images/tryout-tiu9/soal33e.png\" alt=\"Gambar E\">"],
    a: 2,
    pembahasan: "<b>Figural — Matriks 3×3 (Sisi &amp; Warna)</b><br><br><b>Cara Cepat:</b> 5 + 3 − 3 = 5 sisi (ganjil → putih) → C.<br><br><b>Konsep:</b> Dua aturan tiap baris: (1) jumlah sisi poligon K3 = K1 + K2 − 3. Baris 3: 5 + 3 − 3 = 5 (segilima); (2) warna poligon HITAM bila jumlah sisi genap, PUTIH bila ganjil. Karena 5 ganjil → segilima putih.<br><br><b>Jebakan &amp; Variasi:</b> Jika warna hitam/putih berubah tak beraturan dari kiri ke kanan, uji kaitannya dengan paritas (genap/ganjil) jumlah sisi!"
  },
  { // No 34
    sub: "Figural (Matriks)", sub2: "",
    q: "Lengkapi petak (?) berdasarkan pola jenis bingkai, bentuk dalam, dan posisi titik hitam.<br><img data-iw=\"340\" style=\"max-width:100%;border-radius:8px;margin:6px 0;display:block;background:#fff;\" src=\"images/tryout-tiu9/soal34.png\" alt=\"Soal 34\">",
    opt: ["<img data-iw=\"120\" style=\"display:block;max-width:100%;height:auto;background:#fff;\" src=\"images/tryout-tiu9/soal34a.png\" alt=\"Gambar A\">", "<img data-iw=\"120\" style=\"display:block;max-width:100%;height:auto;background:#fff;\" src=\"images/tryout-tiu9/soal34b.png\" alt=\"Gambar B\">", "<img data-iw=\"120\" style=\"display:block;max-width:100%;height:auto;background:#fff;\" src=\"images/tryout-tiu9/soal34c.png\" alt=\"Gambar C\">", "<img data-iw=\"120\" style=\"display:block;max-width:100%;height:auto;background:#fff;\" src=\"images/tryout-tiu9/soal34d.png\" alt=\"Gambar D\">", "<img data-iw=\"120\" style=\"display:block;max-width:100%;height:auto;background:#fff;\" src=\"images/tryout-tiu9/soal34e.png\" alt=\"Gambar E\">"],
    a: 1,
    pembahasan: "<b>Figural — Matriks 3×3 (Latin Square)</b><br><br><b>Cara Cepat:</b> Cek yang kurang pada baris 3: bingkai=putus-putus, bentuk=segitiga, titik=atas → B.<br><br><b>Konsep:</b> Aturan Latin Square 3 atribut: tiap baris dan kolom memuat tepat 1 jenis bingkai (solid, putus-putus, ganda), 1 bentuk dalam (segitiga, lingkaran, persegi), dan 1 posisi titik (atas, kiri, bawah). Baris 3 kehilangan: bingkai putus-putus, segitiga, titik di atas.<br><br><b>Jebakan &amp; Variasi:</b> Verifikasi silang hasil Anda dengan kolom 3 untuk memastikan tidak ada atribut ganda."
  },
  { // No 35
    sub: "Figural (Matriks)", sub2: "",
    q: "Tentukan gambar pada petak (?) berdasarkan selisih garis kolom 1 terhadap kolom 2 tiap baris.<br><img data-iw=\"340\" style=\"max-width:100%;border-radius:8px;margin:6px 0;display:block;background:#fff;\" src=\"images/tryout-tiu9/soal35.png\" alt=\"Soal 35\">",
    opt: ["<img data-iw=\"120\" style=\"display:block;max-width:100%;height:auto;background:#fff;\" src=\"images/tryout-tiu9/soal35a.png\" alt=\"Gambar A\">", "<img data-iw=\"120\" style=\"display:block;max-width:100%;height:auto;background:#fff;\" src=\"images/tryout-tiu9/soal35b.png\" alt=\"Gambar B\">", "<img data-iw=\"120\" style=\"display:block;max-width:100%;height:auto;background:#fff;\" src=\"images/tryout-tiu9/soal35c.png\" alt=\"Gambar C\">", "<img data-iw=\"120\" style=\"display:block;max-width:100%;height:auto;background:#fff;\" src=\"images/tryout-tiu9/soal35d.png\" alt=\"Gambar D\">", "<img data-iw=\"120\" style=\"display:block;max-width:100%;height:auto;background:#fff;\" src=\"images/tryout-tiu9/soal35e.png\" alt=\"Gambar E\">"],
    a: 3,
    pembahasan: "<b>Figural — Matriks 3×3 (Selisih Garis)</b><br><br><b>Cara Cepat:</b> Hapus garis milik K2 (atas, kanan, diagonal turun) dari K1 → tersisa bawah, kiri, dan diagonal naik → D.<br><br><b>Konsep:</b> Aturan pengurangan himpunan (selisih) tiap baris: Kolom 3 = garis yang ADA di Kolom 1 tetapi TIDAK ADA di Kolom 2 (K1 − K2). Baris 3: {T, B, L, R, D1, D2} − {T, R, D2} = {B, L, D1}. Keterangan: T = atas, B = bawah, L = kiri, R = kanan, H = garis tengah mendatar, V = garis tengah tegak, D1 = diagonal naik (/), D2 = diagonal turun (\\).<br><br><b>Jebakan &amp; Variasi:</b> Selisih (K1 − K2) tidak simetris, sedangkan XOR menghapus garis yang sama dari kedua arah. Di matriks ini semua garis K2 juga ada di K1, sehingga keduanya memberi hasil yang sama."
  }
  ],
  tkp: []
};
// Pendaftaran ke aplikasi (jangan dihapus)
(window.TRYOUT_REG = window.TRYOUT_REG || {})[tryoutTIU9.no] = tryoutTIU9;
