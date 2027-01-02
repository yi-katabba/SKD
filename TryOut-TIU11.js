// TryOut-TIU11.js - Try Out TIU 11 (Verbal, Numerik, dan Figural, 100 soal).
// Sumber: Paket 100 Soal TIU SKD CPNS 2026 Sedang-Sulit (soal, kunci, dan pembahasan).
var tryoutTIU11 = {
  no: 111,
  nama: "Try Out TIU 11 (Verbal, Numerik, dan Figural)",
  label: "TIU",
  durasi: 100,   // menit; bisa diubah admin lewat "Atur Waktu"
  passing: { TIU: 230 },   // proporsi 80/175 dari skor maks. 500 (228,6 dibulatkan ke kelipatan 5)
  urut: 12,
  twk: [],
  tiu: [
  { // No 1
    sub: "Verbal (Silogisme)", sub2: "",
    q: "Cermati pernyataan berikut:<ul style=\"list-style:none;margin:6px 0;padding-left:26px;\"><li style=\"padding-left:2.6em;text-indent:-2.6em;\">(I). Semua staf analis data wajib menguasai pengolahan basis data.</li><li style=\"padding-left:2.6em;text-indent:-2.6em;\">(II). Tidak ada peserta magang angkatan baru yang menguasai pengolahan basis data.</li><li style=\"padding-left:2.6em;text-indent:-2.6em;\">(III). Sebagian anggota tim survei lapangan adalah peserta magang angkatan baru.</li></ul>Simpulan yang pasti benar adalah …",
    opt: ["Semua anggota tim survei lapangan bukan staf analis data.", "Sebagian staf analis data merupakan peserta magang angkatan baru.", "Sebagian anggota tim survei lapangan bukan staf analis data.", "Semua yang menguasai pengolahan basis data adalah anggota tim survei.", "Tidak ada staf analis data yang bertugas di tim survei lapangan."],
    a: 2,
    pembahasan: "<b>Silogisme 1</b><br><br><b>Cara Cepat:</b> Magang bukan analis; sebagian tim survei adalah magang → sebagian tim survei bukan analis.<br><br><b>Konsep:</b> Himpunan: A ⊆ B, M ∩ B = ∅ ⇒ A ∩ M = ∅. Karena S ∩ M ≠ ∅, maka ada anggota S yang bukan A.<br><br><b>Jebakan &amp; Variasi:</b> Jika premis ke-3 diubah menjadi 'semua', maka simpulan berubah menjadi 'tidak ada tim survei yang analis'."
  },
  { // No 2
    sub: "Verbal (Silogisme)", sub2: "",
    q: "Cermati pernyataan berikut:<ul style=\"list-style:none;margin:6px 0;padding-left:26px;\"><li style=\"padding-left:2.6em;text-indent:-2.6em;\">(I). Laporan audit disahkan oleh inspektorat hanya jika lampiran bukti transaksi lengkap.</li><li style=\"padding-left:2.6em;text-indent:-2.6em;\">(II). Lampiran bukti transaksi lengkap hanya jika bendahara menyelesaikan rekonsiliasi.</li><li style=\"padding-left:2.6em;text-indent:-2.6em;\">(III). Bendahara belum menyelesaikan rekonsiliasi.</li></ul>Simpulan yang paling tepat adalah …",
    opt: ["Laporan audit tidak disahkan oleh inspektorat.", "Laporan audit tetap disahkan dengan syarat penundaan.", "Lampiran bukti transaksi sebagian sudah dianggap lengkap.", "Inspektorat mengambil alih tugas rekonsiliasi bendahara.", "Tidak dapat ditarik simpulan yang sah."],
    a: 0,
    pembahasan: "<b>Silogisme 2</b><br><br><b>Cara Cepat:</b> Balik dari fakta negatif: belum rekonsiliasi → bukti tak lengkap → audit tak disahkan.<br><br><b>Konsep:</b> Implikasi 'hanya jika': S → L dan L → R ⇒ S → R. Fakta ¬R memicu modus tollens ⇒ ¬S.<br><br><b>Jebakan &amp; Variasi:</b> Bila frasa diubah menjadi 'jika', arah panah implikasi berubah sebaliknya."
  },
  { // No 3
    sub: "Verbal (Silogisme)", sub2: "",
    q: "Cermati pernyataan berikut:<ul style=\"list-style:none;margin:6px 0;padding-left:26px;\"><li style=\"padding-left:2.6em;text-indent:-2.6em;\">(I). Jika jaringan listrik padam dan generator tidak menyala, maka operasional kantor berhenti.</li><li style=\"padding-left:2.6em;text-indent:-2.6em;\">(II). Saat jam pelayanan, operasional kantor tidak berhenti.</li></ul>Simpulan yang secara logis pasti benar adalah …",
    opt: ["Jaringan listrik tidak padam dan generator pasti menyala.", "Generator rusak namun jaringan listrik tetap normal.", "Operasional kantor berhenti sebagian meskipun listrik padam.", "Jaringan listrik padam sehingga generator dimatikan.", "Jaringan listrik tidak padam atau generator menyala."],
    a: 4,
    pembahasan: "<b>Silogisme 3</b><br><br><b>Cara Cepat:</b> Ingkaran dari 'A dan B' adalah 'bukan A ATAU bukan B'.<br><br><b>Konsep:</b> Premis: (P ∧ ¬G) → H. Fakta: ¬H. Modus tollens + De Morgan: ¬(P ∧ ¬G) ≡ ¬P ∨ G.<br><br><b>Jebakan &amp; Variasi:</b> Waspadai opsi berpenghubung 'dan' karena hanya salah satu saja yang perlu gagal."
  },
  { // No 4
    sub: "Verbal (Silogisme)", sub2: "",
    q: "Cermati pernyataan berikut:<ul style=\"list-style:none;margin:6px 0;padding-left:26px;\"><li style=\"padding-left:2.6em;text-indent:-2.6em;\">(I). Semua arsip rahasia disimpan di lemari besi berlapis.</li><li style=\"padding-left:2.6em;text-indent:-2.6em;\">(II). Sebagian dokumen kontrak disimpan di lemari besi berlapis.</li></ul>Simpulan yang secara logis paling tepat adalah …",
    opt: ["Semua dokumen kontrak merupakan arsip rahasia.", "Tidak dapat disimpulkan apakah dokumen kontrak merupakan arsip rahasia.", "Sebagian dokumen kontrak pasti merupakan arsip rahasia.", "Tidak ada dokumen kontrak yang termasuk arsip rahasia.", "Semua yang disimpan di lemari besi adalah dokumen kontrak."],
    a: 1,
    pembahasan: "<b>Silogisme 4</b><br><br><b>Cara Cepat:</b> Dua himpunan sama-sama di dalam lemari besi belum tentu saling bersinggungan.<br><br><b>Konsep:</b> Fallacy of Undistributed Middle: A ⊆ B dan sebagian K ∈ B tidak menjamin K ∩ A ≠ ∅.<br><br><b>Jebakan &amp; Variasi:</b> Simpulan 'sebagian K adalah A' hanya sah jika premis ke-2 berbunyi 'semua yang di lemari besi adalah A'."
  },
  { // No 5
    sub: "Verbal (Silogisme)", sub2: "",
    q: "Cermati pernyataan berikut:<ul style=\"list-style:none;margin:6px 0;padding-left:26px;\"><li style=\"padding-left:2.6em;text-indent:-2.6em;\">(I). Tidak benar bahwa seluruh peserta seleksi telah mengumpulkan berkas asli.</li><li style=\"padding-left:2.6em;text-indent:-2.6em;\">(II). Peserta yang tidak mengumpulkan berkas asli tidak dijadwalkan wawancara.</li></ul>Simpulan yang pasti benar adalah …",
    opt: ["Tidak ada peserta seleksi yang dijadwalkan wawancara.", "Semua peserta seleksi gagal pada tahap wawancara.", "Seluruh peserta seleksi telah mengumpulkan berkas asli secara daring.", "Ada peserta seleksi yang tidak dijadwalkan wawancara.", "Peserta yang dijadwalkan wawancara hanya sebagian kecil saja."],
    a: 3,
    pembahasan: "<b>Silogisme 5</b><br><br><b>Cara Cepat:</b> 'Tidak semua' = 'ada yang tidak' → ada peserta yang tak diwawancarai.<br><br><b>Konsep:</b> Negasi kuantor: ¬(∀x, Px) ≡ ∃x ¬Px. Karena ¬Px → ¬Wx, maka ∃x ¬Wx.<br><br><b>Jebakan &amp; Variasi:</b> Jangan menyamakan 'tidak semua' dengan 'tidak ada sama sekali'."
  },
  { // No 6
    sub: "Verbal (Silogisme)", sub2: "",
    q: "Cermati pernyataan berikut:<ul style=\"list-style:none;margin:6px 0;padding-left:26px;\"><li style=\"padding-left:2.6em;text-indent:-2.6em;\">(I). Pelayanan izin usaha dibuka di loket A atau loket B.</li><li style=\"padding-left:2.6em;text-indent:-2.6em;\">(II). Jika dibuka di loket A, maka antrean menggunakan nomor digital.</li><li style=\"padding-left:2.6em;text-indent:-2.6em;\">(III). Antrean saat ini tidak menggunakan nomor digital.</li><li style=\"padding-left:2.6em;text-indent:-2.6em;\">(IV). Jika dibuka di loket B, maka verifikasi dilakukan secara tatap muka.</li></ul>Simpulan yang paling tepat adalah …",
    opt: ["Verifikasi dilakukan secara tatap muka.", "Loket A tetap dibuka tanpa nomor digital.", "Pelayanan izin usaha dihentikan sementara waktu.", "Loket B menggunakan antrean nomor digital.", "Nomor digital hanya berlaku jika verifikasi tatap muka."],
    a: 0,
    pembahasan: "<b>Silogisme 6</b><br><br><b>Cara Cepat:</b> Coret loket A karena tak ada nomor digital → otomatis loket B → tatap muka.<br><br><b>Konsep:</b> A ∨ B, A → D, ¬D ⇒ ¬A ⇒ B. Lalu B → T ⇒ T (silogisme disjungtif + modus ponens).<br><br><b>Jebakan &amp; Variasi:</b> Jika kedua syarat awal bisa terjadi bersamaan, cek kontraposisinya dahulu."
  },
  { // No 7
    sub: "Verbal (Silogisme)", sub2: "",
    q: "Cermati pernyataan berikut:<ul style=\"list-style:none;margin:6px 0;padding-left:26px;\"><li style=\"padding-left:2.6em;text-indent:-2.6em;\">(I). Permohonan cuti disetujui tanpa penundaan kecuali jika beban kerja unit sedang tinggi.</li><li style=\"padding-left:2.6em;text-indent:-2.6em;\">(II). Jika beban kerja unit sedang tinggi, maka lembur wajib diberlakukan.</li><li style=\"padding-left:2.6em;text-indent:-2.6em;\">(III). Minggu ini lembur wajib tidak diberlakukan.</li></ul>Simpulan yang pasti benar adalah …",
    opt: ["Beban kerja unit sedang tinggi tetapi cuti tetap disetujui.", "Lembur wajib ditunda hingga bulan depan.", "Sebagian permohonan cuti ditolak minggu ini.", "Permohonan cuti disetujui tanpa penundaan.", "Tidak ada simpulan sah mengenai permohonan cuti."],
    a: 3,
    pembahasan: "<b>Silogisme 7</b><br><br><b>Cara Cepat:</b> Tak ada lembur → beban kerja tidak tinggi → cuti disetujui tanpa penundaan.<br><br><b>Konsep:</b> 'S kecuali jika T' ≡ ¬T → S. Dari T → L dan ¬L diperoleh ¬T, sehingga S pasti terjadi.<br><br><b>Jebakan &amp; Variasi:</b> Selalu terjemahkan 'A kecuali jika B' menjadi 'jika tidak B maka A'."
  },
  { // No 8
    sub: "Verbal (Silogisme)", sub2: "",
    q: "Cermati pernyataan berikut:<ul style=\"list-style:none;margin:6px 0;padding-left:26px;\"><li style=\"padding-left:2.6em;text-indent:-2.6em;\">(I). Jika harga tiket turun, maka okupansi naik atau biaya operasional meningkat.</li><li style=\"padding-left:2.6em;text-indent:-2.6em;\">(II). Tidak benar bahwa okupansi naik atau biaya operasional meningkat.</li></ul>Simpulan yang pasti benar adalah …",
    opt: ["Harga tiket turun tetapi okupansi tetap.", "Okupansi turun sehingga biaya operasional naik.", "Biaya operasional meningkat karena harga tiket turun.", "Harga tiket naik drastis.", "Harga tiket tidak turun."],
    a: 4,
    pembahasan: "<b>Silogisme 8</b><br><br><b>Cara Cepat:</b> Seluruh akibat disangkal → sebabnya pasti ikut batal.<br><br><b>Konsep:</b> P → (Q ∨ R) dan ¬(Q ∨ R) ⇒ ¬P (modus tollens langsung).<br><br><b>Jebakan &amp; Variasi:</b> Jika yang disangkal hanya salah satu dari 'atau', belum cukup menyimpulkan ¬P."
  },
  { // No 9
    sub: "Verbal (Silogisme)", sub2: "",
    q: "Cermati pernyataan berikut:<ul style=\"list-style:none;margin:6px 0;padding-left:26px;\"><li style=\"padding-left:2.6em;text-indent:-2.6em;\">(I). Semua peneliti senior pernah memublikasikan artikel di jurnal terindeks.</li><li style=\"padding-left:2.6em;text-indent:-2.6em;\">(II). Budi adalah seorang dosen yang belum pernah memublikasikan artikel di jurnal terindeks.</li></ul>Simpulan yang pasti benar adalah …",
    opt: ["Budi pasti bukan dosen tetap di kampusnya.", "Semua dosen belum pernah memublikasikan artikel di jurnal terindeks.", "Budi bukan peneliti senior.", "Sebagian peneliti senior belum pernah memublikasikan artikel.", "Budi sedang menyiapkan artikel untuk jurnal terindeks."],
    a: 2,
    pembahasan: "<b>Silogisme 9</b><br><br><b>Cara Cepat:</b> Syarat mutlak tak dipenuhi Budi → Budi bukan peneliti senior.<br><br><b>Konsep:</b> Modus tollens kategoris: x ∈ P → x ∈ J; b ∉ J ⇒ b ∉ P.<br><br><b>Jebakan &amp; Variasi:</b> Hati-hati pada premis invers; jika Budi SUDAH publikasi, ia belum tentu peneliti senior."
  },
  { // No 10
    sub: "Verbal (Silogisme)", sub2: "",
    q: "Cermati pernyataan berikut:<ul style=\"list-style:none;margin:6px 0;padding-left:26px;\"><li style=\"padding-left:2.6em;text-indent:-2.6em;\">(I). Setiap pegawai baru yang lolos orientasi berhak menerima kartu akses gedung.</li><li style=\"padding-left:2.6em;text-indent:-2.6em;\">(II). Sebagian peserta pelatihan minggu lalu adalah pegawai baru yang lolos orientasi.</li></ul>Simpulan yang pasti benar adalah …",
    opt: ["Semua pemilik kartu akses gedung adalah peserta pelatihan minggu lalu.", "Sebagian peserta pelatihan minggu lalu berhak menerima kartu akses gedung.", "Semua peserta pelatihan minggu lalu adalah pegawai baru.", "Tidak ada peserta pelatihan yang menerima kartu akses gedung.", "Sebagian pemilik kartu akses gedung tidak mengikuti pelatihan."],
    a: 1,
    pembahasan: "<b>Silogisme 10</b><br><br><b>Cara Cepat:</b> Coret penghubung 'pegawai baru yang lolos orientasi' → sebagian peserta berhak kartu akses.<br><br><b>Konsep:</b> A ⊆ K dan P ∩ A ≠ ∅ ⇒ P ∩ K ≠ ∅.<br><br><b>Jebakan &amp; Variasi:</b> Hindari membalik subjek dan predikat pada pernyataan 'semua'."
  },
  { // No 11
    sub: "Verbal (Silogisme)", sub2: "",
    q: "Cermati pernyataan berikut:<ul style=\"list-style:none;margin:6px 0;padding-left:26px;\"><li style=\"padding-left:2.6em;text-indent:-2.6em;\">(I). Tidak ada berkas yang belum ditandatangani yang boleh dikirim ke pusat.</li><li style=\"padding-left:2.6em;text-indent:-2.6em;\">(II). Seluruh berkas dari divisi logistik telah dikirim ke pusat.</li></ul>Simpulan yang pasti benar adalah …",
    opt: ["Sebagian berkas yang ditandatangani berasal dari divisi logistik.", "Divisi logistik hanya mengirim separuh berkasnya ke pusat.", "Seluruh berkas dari divisi logistik sudah ditandatangani.", "Berkas dari divisi lain belum ditandatangani.", "Tidak ada berkas divisi logistik yang disimpan di daerah."],
    a: 2,
    pembahasan: "<b>Silogisme 11</b><br><br><b>Cara Cepat:</b> Terkirim ke pusat wajib bertanda tangan → seluruh berkas logistik pasti bertanda tangan.<br><br><b>Konsep:</b> U ∩ K = ∅ dan L ⊆ K ⇒ L ∩ U = ∅ ⇒ seluruh L sudah ditandatangani.<br><br><b>Jebakan &amp; Variasi:</b> Waspadai opsi konversi 'semua yang bertanda tangan dari logistik'."
  },
  { // No 12
    sub: "Verbal (Silogisme)", sub2: "",
    q: "Cermati pernyataan berikut:<ul style=\"list-style:none;margin:6px 0;padding-left:26px;\"><li style=\"padding-left:2.6em;text-indent:-2.6em;\">(I). Jika suhu ruang peladen melebihi batas, maka kipas cadangan aktif.</li><li style=\"padding-left:2.6em;text-indent:-2.6em;\">(II). Jika kipas cadangan aktif, maka peringatan dini dikirim ke teknisi.</li><li style=\"padding-left:2.6em;text-indent:-2.6em;\">(III). Jika peringatan dini dikirim ke teknisi, maka teknisi memeriksa ruang peladen.</li><li style=\"padding-left:2.6em;text-indent:-2.6em;\">(IV). Teknisi tidak memeriksa ruang peladen.</li></ul>Simpulan yang paling tepat adalah …",
    opt: ["Suhu ruang peladen tidak melebihi batas.", "Kipas cadangan aktif tetapi peringatan dini gagal terkirim.", "Suhu ruang peladen melebihi batas dan kipas rusak.", "Peringatan dini dikirim tetapi teknisi sedang libur.", "Tidak dapat ditarik simpulan dari keempat pernyataan."],
    a: 0,
    pembahasan: "<b>Silogisme 12</b><br><br><b>Cara Cepat:</b> Tarik balik dari fakta akhir: tak diperiksa → tak ada peringatan → kipas mati → suhu normal.<br><br><b>Konsep:</b> Rantai silogisme: S → K → P → T. Fakta ¬T ⇒ ¬S (modus tollens berantai).<br><br><b>Jebakan &amp; Variasi:</b> Pada rantai 3–4 premis, pastikan tidak ada mata rantai panah yang terbalik."
  },
  { // No 13
    sub: "Verbal (Penalaran)", sub2: "",
    q: "Cermati argumen berikut:<ul style=\"list-style:none;margin:6px 0;padding-left:26px;\"><li style=\"padding-left:2.6em;text-indent:-2.6em;\">(I). Sebuah lembaga menyatakan kursus daring bahasa asing pasti meningkatkan karier karena seluruh alumni yang disurvei saat reuni mengaku telah naik jabatan.</li><li style=\"padding-left:2.6em;text-indent:-2.6em;\">(II). Survei tersebut hanya dikirim kepada alumni yang masih aktif di grup promosi lembaga.</li></ul>Pernyataan yang paling MEMPERLEMAH argumen lembaga tersebut adalah …",
    opt: ["Kursus daring tersebut menyediakan modul latihan berbicara interaktif.", "Harga kursus daring kini dapat dicicil tanpa bunga selama beberapa bulan.", "Sebagian pengajar merupakan lulusan universitas luar negeri.", "Jadwal kelas malam diminati oleh peserta dari berbagai daerah.", "Banyak alumni yang belum naik jabatan atau tidak puas telah keluar dari grup promosi sehingga tidak ikut tersurvei."],
    a: 4,
    pembahasan: "<b>Penalaran 1</b><br><br><b>Cara Cepat:</b> Cari opsi yang menunjukkan kelompok gagal/tidak puas hilang dari survei.<br><br><b>Konsep:</b> Bias seleksi (survivorship bias): sampel hanya memuat alumni yang sukses/bertahan.<br><br><b>Jebakan &amp; Variasi:</b> Untuk memperkuat argumen sejenis, tunjukkan sampel diambil acak dari seluruh peserta."
  },
  { // No 14
    sub: "Verbal (Penalaran)", sub2: "",
    q: "Cermati pernyataan berikut:<ul style=\"list-style:none;margin:6px 0;padding-left:26px;\"><li style=\"padding-left:2.6em;text-indent:-2.6em;\">(I). Data internal menunjukkan cabang dengan jumlah komputer terbaru paling banyak selalu memiliki penjualan tertinggi.</li><li style=\"padding-left:2.6em;text-indent:-2.6em;\">(II). Direksi menyimpulkan bahwa mengganti komputer di seluruh cabang akan langsung mendongkrak penjualan secara merata.</li></ul>Pernyataan yang paling MEMPERLEMAH simpulan direksi adalah …",
    opt: ["Komputer terbaru memiliki layar yang lebih lebar dan hemat daya.", "Hanya cabang dengan pendapatan penjualan tinggi sebelumnya yang diberi jatah penggantian komputer terbaru.", "Proses instalasi komputer dilakukan di luar jam operasional toko.", "Karyawan di kantor pusat juga menggunakan komputer dari merek yang sama.", "Garansi perangkat komputer berlaku selama beberapa tahun pemakaian."],
    a: 1,
    pembahasan: "<b>Penalaran 2</b><br><br><b>Cara Cepat:</b> Pilih opsi yang membalik arah sebab-akibat.<br><br><b>Konsep:</b> Kausalitas terbalik: penjualan tinggi justru menyebabkan cabang menerima komputer baru (Y → X).<br><br><b>Jebakan &amp; Variasi:</b> Periksa juga kemungkinan variabel ketiga (lokasi strategis) yang memengaruhi keduanya."
  },
  { // No 15
    sub: "Verbal (Penalaran)", sub2: "",
    q: "Cermati pernyataan berikut:<ul style=\"list-style:none;margin:6px 0;padding-left:26px;\"><li style=\"padding-left:2.6em;text-indent:-2.6em;\">(I). Setelah pemerintah memperlebar trotoar di pusat kota, jumlah pejalan kaki meningkat signifikan.</li><li style=\"padding-left:2.6em;text-indent:-2.6em;\">(II). Dinas tata kota menyimpulkan pelebaran trotoar adalah faktor utama pendorong kenaikan tersebut.</li></ul>Pernyataan yang paling MEMPERKUAT simpulan dinas tata kota adalah …",
    opt: ["Trotoar baru dicat menggunakan kombinasi warna abu-abu dan kuning.", "Sebagian pedagang kaki lima meminta jadwal penertiban yang lebih jelas.", "Kota tetangga berencana mempelajari desain lampu jalan yang baru.", "Selama periode itu, rute angkutan umum, tarif parkir, cuaca, dan jumlah pertokoan di pusat kota tidak berubah.", "Pelebaran trotoar selesai tepat sebelum hari libur nasional panjang."],
    a: 3,
    pembahasan: "<b>Penalaran 3</b><br><br><b>Cara Cepat:</b> Cari opsi yang menutup seluruh penjelasan alternatif.<br><br><b>Konsep:</b> Prinsip kontrol variabel (ceteris paribus): jika faktor lain konstan, penyebab paling mungkin adalah pelebaran trotoar.<br><br><b>Jebakan &amp; Variasi:</b> Jika ada libur nasional/festival baru bersamaan, itu justru memperlemah argumen."
  },
  { // No 16
    sub: "Verbal (Penalaran)", sub2: "",
    q: "Cermati pernyataan berikut:<ul style=\"list-style:none;margin:6px 0;padding-left:26px;\"><li style=\"padding-left:2.6em;text-indent:-2.6em;\">(I). Selama dua minggu diawasi langsung oleh auditor eksternal, kepatuhan staf terhadap prosedur pengarsipan naik pesat.</li><li style=\"padding-left:2.6em;text-indent:-2.6em;\">(II). Pimpinan yakin sistem formulir baru yang dipasang minggu itu akan menjaga kepatuhan tinggi selamanya.</li></ul>Pernyataan yang paling MEMPERLEMAH keyakinan pimpinan adalah …",
    opt: ["Staf menjadi sangat patuh terutama karena merasa sedang diamati langsung oleh auditor eksternal selama masa uji coba.", "Formulir baru dicetak pada kertas ramah lingkungan.", "Auditor eksternal membawa daftar periksa di map biru.", "Ruang arsip kini dipindahkan ke sebelah ruang rapat utama.", "Sebagian staf senior mengikuti sosialisasi sistem baru selama satu hari."],
    a: 0,
    pembahasan: "<b>Penalaran 4</b><br><br><b>Cara Cepat:</b> Pilih opsi yang mengaitkan perubahan perilaku dengan kehadiran pengawas.<br><br><b>Konsep:</b> Efek Hawthorne: kinerja melonjak sementara akibat kesadaran sedang diawasi.<br><br><b>Jebakan &amp; Variasi:</b> Bukti bahwa kepatuhan tetap tinggi setelah auditor pergi akan memperkuat klaim."
  },
  { // No 17
    sub: "Verbal (Penalaran)", sub2: "",
    q: "Cermati pernyataan berikut:<ul style=\"list-style:none;margin:6px 0;padding-left:26px;\"><li style=\"padding-left:2.6em;text-indent:-2.6em;\">(I). Sebuah kota menambah kapasitas jalur jalan raya agar kemacetan saat jam pulang kerja berkurang drastis.</li><li style=\"padding-left:2.6em;text-indent:-2.6em;\">(II). Namun beberapa bulan setelah peresmian, waktu tempuh kendaraan justru kembali padat seperti semula.</li></ul>Penjelasan logis yang paling tepat untuk fenomena tersebut adalah …",
    opt: ["Pengaspalan jalur baru menggunakan material beton berkualitas tinggi.", "Lampu penerangan jalan menyala otomatis setiap menjelang petang.", "Sebagian pengendara mematuhi marka lajur dengan baik.", "Ketersediaan jalan yang lebih lebar mendorong pengendara yang sebelumnya memakai angkutan umum kembali membawa kendaraan pribadi.", "Rambu petunjuk arah dipasang pada jarak yang mudah terbaca."],
    a: 3,
    pembahasan: "<b>Penalaran 5</b><br><br><b>Cara Cepat:</b> Cari efek balik perilaku yang menyerap seluruh ruang tambahan.<br><br><b>Konsep:</b> Rebound effect / induced demand: peningkatan efisiensi memicu lonjakan penggunaan baru.<br><br><b>Jebakan &amp; Variasi:</b> Pada kebijakan hemat energi atau jalan tol, waspadai efek balik serupa."
  },
  { // No 18
    sub: "Verbal (Penalaran)", sub2: "",
    q: "Cermati informasi berikut:<ul style=\"list-style:none;margin:6px 0;padding-left:26px;\"><li style=\"padding-left:2.6em;text-indent:-2.6em;\">(I). Seorang warga mulai meminum teh herbal pada hari Senin, lalu flu yang dideritanya sembuh pada hari Jumat.</li><li style=\"padding-left:2.6em;text-indent:-2.6em;\">(II). Ia menyimpulkan bahwa teh herbal tersebut pasti menyembuhkan flu secara cepat.</li></ul>Cacat logika utama dalam penalaran tersebut adalah …",
    opt: ["Menggunakan perbandingan dua jenis teh yang berbeda warna.", "Menyimpulkan mutu produk dari harga jualnya di pasaran.", "Mengabaikan pendapat ahli gizi mengenai kemasan minuman.", "Menyatakan seluruh warga kota pasti menyukai rasa teh herbal.", "Menganggap urutan waktu semata sebagai bukti sebab-akibat tanpa mempertimbangkan pemulihan alami tubuh."],
    a: 4,
    pembahasan: "<b>Penalaran 6</b><br><br><b>Cara Cepat:</b> Cari frasa 'urutan waktu semata' atau 'pemulihan alami/faktor lain'.<br><br><b>Konsep:</b> Salah nalar post hoc ergo propter hoc: 'setelah A terjadi B, maka A penyebab B'.<br><br><b>Jebakan &amp; Variasi:</b> Tanpa kelompok kontrol, kesimpulan medis dari pengalaman tunggal sangat lemah."
  },
  { // No 19
    sub: "Verbal (Penalaran)", sub2: "",
    q: "Cermati pernyataan berikut:<ul style=\"list-style:none;margin:6px 0;padding-left:26px;\"><li style=\"padding-left:2.6em;text-indent:-2.6em;\">(I). Dinas pendidikan menerapkan metode diskusi kelompok di lima sekolah percontohan dan melaporkan hasil belajar siswa meningkat tajam.</li><li style=\"padding-left:2.6em;text-indent:-2.6em;\">(II). Seorang pengamat menilai bukti tersebut belum cukup kuat tanpa pembanding.</li></ul>Pernyataan yang paling MEMPERKUAT klaim dinas pendidikan adalah …",
    opt: ["Buku panduan diskusi kelompok dicetak dengan sampul berwarna cerah.", "Guru di lima sekolah percontohan mengikuti pelatihan selama akhir pekan.", "Lima sekolah lain dengan latar belakang siswa serupa yang tidak menerapkan diskusi kelompok tidak menunjukkan peningkatan serupa.", "Orang tua siswa diundang menghadiri pameran karya akhir semester.", "Ruang kelas diatur menghadap ke papan tulis bagian depan."],
    a: 2,
    pembahasan: "<b>Penalaran 7</b><br><br><b>Cara Cepat:</b> Cari bukti perbandingan terhadap kelompok serupa TANPA perlakuan.<br><br><b>Konsep:</b> Penambahan kelompok kontrol (baseline comparison) mengeliminasi tren umum eksternal.<br><br><b>Jebakan &amp; Variasi:</b> Bila kelompok pembanding ikut naik pesat, klaim justru gugur."
  },
  { // No 20
    sub: "Verbal (Penalaran)", sub2: "",
    q: "Cermati argumen berikut:<ul style=\"list-style:none;margin:6px 0;padding-left:26px;\"><li style=\"padding-left:2.6em;text-indent:-2.6em;\">(I). Pemerintah memasang alat pendeteksi kebisingan di kawasan perkantoran agar pengendara mengurangi penggunaan klakson.</li><li style=\"padding-left:2.6em;text-indent:-2.6em;\">(II). Dengan begitu, suasana kerja di gedung sekitar dipastikan akan menjadi jauh lebih tenang.</li></ul>Asumsi tersembunyi yang HARUS benar agar argumen tersebut valid adalah …",
    opt: ["Semua gedung perkantoran berada di sisi kanan jalan utama.", "Keberadaan alat pendeteksi kebisingan benar-benar memengaruhi pengendara untuk menahan diri menggunakan klakson.", "Alat pendeteksi kebisingan harus diimpor dari luar negeri.", "Sebagian pengendara lebih sering bekerja dari rumah pada hari Jumat.", "Klakson kendaraan bermotor hanya digunakan saat hujan turun."],
    a: 1,
    pembahasan: "<b>Penalaran 8</b><br><br><b>Cara Cepat:</b> Uji negasi: bila pengendara mengabaikan alat tersebut, simpulan langsung runtuh.<br><br><b>Konsep:</b> Asumsi jembatan (bridge assumption) menghubungkan intervensi fisik dengan perubahan perilaku.<br><br><b>Jebakan &amp; Variasi:</b> Asumsi yang baik tidak boleh terlalu ekstrem atau di luar konteks argumen."
  },
  { // No 21
    sub: "Verbal (Penalaran)", sub2: "",
    q: "Cermati pernyataan berikut:<ul style=\"list-style:none;margin:6px 0;padding-left:26px;\"><li style=\"padding-left:2.6em;text-indent:-2.6em;\">(I). Sebuah laporan menyebut kecelakaan sepeda motor lebih banyak terjadi di jalan raya utama daripada di gang perumahan.</li><li style=\"padding-left:2.6em;text-indent:-2.6em;\">(II). Sebagian orang menyimpulkan bahwa gang perumahan pasti jauh lebih aman bagi seluruh jenis pengendara.</li></ul>Pernyataan yang paling MEMPERLEMAH simpulan tersebut adalah …",
    opt: ["Jalan raya utama dilengkapi rambu batas kecepatan berwarna putih.", "Beberapa gang perumahan memiliki polisi tidur dari karet.", "Jumlah pengendara yang melintas di jalan raya utama jauh lebih besar sehingga proporsi kejadian per pengendara bisa jadi tidak lebih tinggi.", "Pengendara motor wajib menyalakan lampu utama pada siang hari.", "Toko perlengkapan berkendara banyak dibuka di sekitar jalan utama."],
    a: 2,
    pembahasan: "<b>Penalaran 9</b><br><br><b>Cara Cepat:</b> Pilih opsi yang membandingkan jumlah pelintas / laju proporsional.<br><br><b>Konsep:</b> Kesalahan absolut vs proporsi (base rate neglect): membandingkan frekuensi mentah tanpa pembagi populasi.<br><br><b>Jebakan &amp; Variasi:</b> Selalu curigai klaim 'lebih banyak/sedikit' yang mengabaikan ukuran kelompok dasar."
  },
  { // No 22
    sub: "Verbal (Penalaran)", sub2: "",
    q: "Cermati pernyataan berikut:<ul style=\"list-style:none;margin:6px 0;padding-left:26px;\"><li style=\"padding-left:2.6em;text-indent:-2.6em;\">(I). Tim layanan melakukan wawancara hanya pada dua kantor cabang terdekat dan mendapati seluruh pegawai menginginkan jam kerja bergeser.</li><li style=\"padding-left:2.6em;text-indent:-2.6em;\">(II). Tim menyimpulkan seluruh pegawai di semua wilayah nasional menginginkan perubahan jam kerja yang sama.</li></ul>Evaluasi paling tepat terhadap simpulan tim tersebut adalah …",
    opt: ["Lemah, karena sampel dari dua cabang terdekat tidak mewakili kondisi seluruh pegawai di berbagai wilayah.", "Valid, karena seluruh responden di dua cabang menyampaikan pendapat seragam.", "Valid, karena wawancara dilakukan secara langsung oleh tim layanan.", "Lemah, karena jam kerja tidak boleh dibahas di kantor cabang.", "Tidak dapat dinilai karena warna seragam pegawai tidak disebutkan."],
    a: 0,
    pembahasan: "<b>Penalaran 10</b><br><br><b>Cara Cepat:</b> Bandingkan cakupan sampel (2 cabang dekat) dengan klaim (nasional).<br><br><b>Konsep:</b> Generalisasi tergesa-gesa (hasty generalization): sampel sempit dan tidak acak.<br><br><b>Jebakan &amp; Variasi:</b> Sampel representatif harus mencakup beragam wilayah secara acak."
  },
  { // No 23
    sub: "Verbal (Penalaran)", sub2: "",
    q: "Cermati argumen berikut:<ul style=\"list-style:none;margin:6px 0;padding-left:26px;\"><li style=\"padding-left:2.6em;text-indent:-2.6em;\">(I). Kampanye pengurangan sampah plastik berhasil menurunkan jumlah kantong plastik sekali pakai di pasar tradisional.</li><li style=\"padding-left:2.6em;text-indent:-2.6em;\">(II). Namun pengamat lingkungan mengingatkan bahwa keberhasilan ini bisa berdampak negatif bagi lingkungan secara keseluruhan.</li></ul>Pernyataan yang paling MENDUKUNG peringatan pengamat tersebut adalah …",
    opt: ["Sebagian pembeli membawa keranjang bambu milik keluarga dari rumah.", "Spanduk kampanye dipasang di gerbang utama pasar tradisional.", "Pemerintah daerah memberikan penghargaan kepada pengelola pasar terbaik.", "Harga sayuran segar di pasar tradisional relatif stabil sepanjang bulan.", "Pedagang mengganti kantong plastik tipis dengan kantong kain tebal yang produksinya memakan sumber daya besar namun sering dibuang setelah sekali pakai."],
    a: 4,
    pembahasan: "<b>Penalaran 11</b><br><br><b>Cara Cepat:</b> Cari pengganti yang justru menimbulkan dampak negatif lebih besar.<br><br><b>Konsep:</b> Efek samping tak terduga (unintended consequence): substitusi material menghasilkan beban baru.<br><br><b>Jebakan &amp; Variasi:</b> Untuk membantah peringatan pengamat, tunjukkan pengganti dipakai berulang kali."
  },
  { // No 24
    sub: "Verbal (Analitis)", sub2: "",
    q: "<b>Teks 1</b><br>Tim inspektorat mengaudit enam cabang (K, L, M, N, O, P) Senin–Sabtu (1 agenda/hari) dengan ketentuan:<ul style=\"list-style:none;margin:6px 0;padding-left:26px;\"><li style=\"padding-left:2.6em;text-indent:-2.6em;\">(I). Cabang M diaudit tepat satu hari sebelum cabang K.</li><li style=\"padding-left:2.6em;text-indent:-2.6em;\">(II). Cabang L diaudit pada hari Selasa atau Kamis.</li><li style=\"padding-left:2.6em;text-indent:-2.6em;\">(III). Cabang N diaudit setelah cabang O, dengan tepat satu cabang di antara keduanya.</li><li style=\"padding-left:2.6em;text-indent:-2.6em;\">(IV). Cabang P tidak diaudit pada hari Senin maupun Sabtu.</li><li style=\"padding-left:2.6em;text-indent:-2.6em;\">(V). Cabang L diaudit lebih awal daripada cabang P.</li></ul><br>Berdasarkan ketentuan Teks 1, pasangan hari dan agenda cabang yang PASTI benar adalah …",
    opt: ["Senin – M dan Rabu – P", "Rabu – N dan Kamis – P", "Selasa – O dan Jumat – N", "Kamis – L dan Sabtu – P", "Selasa – L dan Jumat – K"],
    a: 1,
    pembahasan: "<b>Penalaran Analitis 1</b><br><br><b>Cara Cepat:</b> Pasang blok [O, _, N] dengan L di 2, sisa 4=P, 5=M, 6=K.<br><br><b>Konsep:</b> Susunan unik hasil enumerasi syarat: 1=O, 2=L, 3=N, 4=P, 5=M, 6=K.<br><br><b>Jebakan &amp; Variasi:</b> Selalu dahulukan blok berjeda tetap sebelum menyisipkan huruf tunggal."
  },
  { // No 25
    sub: "Verbal (Analitis)", sub2: "",
    q: "<b>Teks 1</b><br>Tim inspektorat mengaudit enam cabang (K, L, M, N, O, P) Senin–Sabtu (1 agenda/hari) dengan ketentuan:<ul style=\"list-style:none;margin:6px 0;padding-left:26px;\"><li style=\"padding-left:2.6em;text-indent:-2.6em;\">(I). Cabang M diaudit tepat satu hari sebelum cabang K.</li><li style=\"padding-left:2.6em;text-indent:-2.6em;\">(II). Cabang L diaudit pada hari Selasa atau Kamis.</li><li style=\"padding-left:2.6em;text-indent:-2.6em;\">(III). Cabang N diaudit setelah cabang O, dengan tepat satu cabang di antara keduanya.</li><li style=\"padding-left:2.6em;text-indent:-2.6em;\">(IV). Cabang P tidak diaudit pada hari Senin maupun Sabtu.</li><li style=\"padding-left:2.6em;text-indent:-2.6em;\">(V). Cabang L diaudit lebih awal daripada cabang P.</li></ul><br>Agenda cabang pada hari Selasa dan hari Sabtu berturut-turut adalah …",
    opt: ["O dan K", "N dan M", "L dan P", "L dan K", "P dan K"],
    a: 3,
    pembahasan: "<b>Penalaran Analitis 2</b><br><br><b>Cara Cepat:</b> Baca posisi ke-2 dan ke-6 dari hasil Q24.<br><br><b>Konsep:</b> Dari jadwal unik 1=O, 2=L, 3=N, 4=P, 5=M, 6=K: Selasa=L, Sabtu=K.<br><br><b>Jebakan &amp; Variasi:</b> Jika jadwal tidak tunggal, uji hanya pasangan yang pasti sama di semua solusi."
  },
  { // No 26
    sub: "Verbal (Analitis)", sub2: "",
    q: "<b>Teks 1</b><br>Tim inspektorat mengaudit enam cabang (K, L, M, N, O, P) Senin–Sabtu (1 agenda/hari) dengan ketentuan:<ul style=\"list-style:none;margin:6px 0;padding-left:26px;\"><li style=\"padding-left:2.6em;text-indent:-2.6em;\">(I). Cabang M diaudit tepat satu hari sebelum cabang K.</li><li style=\"padding-left:2.6em;text-indent:-2.6em;\">(II). Cabang L diaudit pada hari Selasa atau Kamis.</li><li style=\"padding-left:2.6em;text-indent:-2.6em;\">(III). Cabang N diaudit setelah cabang O, dengan tepat satu cabang di antara keduanya.</li><li style=\"padding-left:2.6em;text-indent:-2.6em;\">(IV). Cabang P tidak diaudit pada hari Senin maupun Sabtu.</li><li style=\"padding-left:2.6em;text-indent:-2.6em;\">(V). Cabang L diaudit lebih awal daripada cabang P.</li></ul><br>Cabang yang diaudit tepat di antara cabang P dan cabang K adalah …",
    opt: ["M", "N", "L", "O", "P"],
    a: 0,
    pembahasan: "<b>Penalaran Analitis 3</b><br><br><b>Cara Cepat:</b> Lihat urutan akhir P–M–K → tengahnya M.<br><br><b>Konsep:</b> P=4, M=5, K=6 sehingga yang berada tepat di antara P dan K adalah M.<br><br><b>Jebakan &amp; Variasi:</b> Periksa apakah kata 'tepat di antara' berarti tanpa perantara lain."
  },
  { // No 27
    sub: "Verbal (Analitis)", sub2: "",
    q: "<b>Teks 2</b><br>Enam pegawai (A, B, C, D, E, F) duduk mengelilingi meja bundar 6 kursi menghadap pusat dengan ketentuan:<ul style=\"list-style:none;margin:6px 0;padding-left:26px;\"><li style=\"padding-left:2.6em;text-indent:-2.6em;\">(I). D duduk berseberangan langsung dengan A.</li><li style=\"padding-left:2.6em;text-indent:-2.6em;\">(II). B duduk tepat di sebelah kanan A.</li><li style=\"padding-left:2.6em;text-indent:-2.6em;\">(III). E tidak duduk bersebelahan dengan D.</li><li style=\"padding-left:2.6em;text-indent:-2.6em;\">(IV). C tidak duduk bersebelahan dengan B.</li></ul><br>Berdasarkan ketentuan Teks 2, orang yang duduk berseberangan langsung dengan E adalah …",
    opt: ["C", "B", "D", "F", "A"],
    a: 3,
    pembahasan: "<b>Penalaran Analitis 4</b><br><br><b>Cara Cepat:</b> Pada meja 6 kursi, seberang selalu berjarak +3 posisi.<br><br><b>Konsep:</b> Beri nomor kursi 0–5 berlawanan arah jarum jam (kanan orang yang menghadap pusat): A=0, B=1, F=2, D=3, C=4, E=5. Seberang E (5) adalah kursi 2, yaitu F.<br><br><b>Jebakan &amp; Variasi:</b> Jika jumlah kursi 8, pasangan seberang berjarak +4 posisi."
  },
  { // No 28
    sub: "Verbal (Analitis)", sub2: "",
    q: "<b>Teks 2</b><br>Enam pegawai (A, B, C, D, E, F) duduk mengelilingi meja bundar 6 kursi menghadap pusat dengan ketentuan:<ul style=\"list-style:none;margin:6px 0;padding-left:26px;\"><li style=\"padding-left:2.6em;text-indent:-2.6em;\">(I). D duduk berseberangan langsung dengan A.</li><li style=\"padding-left:2.6em;text-indent:-2.6em;\">(II). B duduk tepat di sebelah kanan A.</li><li style=\"padding-left:2.6em;text-indent:-2.6em;\">(III). E tidak duduk bersebelahan dengan D.</li><li style=\"padding-left:2.6em;text-indent:-2.6em;\">(IV). C tidak duduk bersebelahan dengan B.</li></ul><br>Siapakah yang duduk tepat di antara C dan B jika dihitung searah melewati D?",
    opt: ["A dan E", "E saja", "F dan A", "D saja", "D dan F"],
    a: 4,
    pembahasan: "<b>Penalaran Analitis 5</b><br><br><b>Cara Cepat:</b> Lacak lintasan C–D–F–B di lingkaran → melewati D dan F.<br><br><b>Konsep:</b> Dari C ke B searah jarum jam: C → D → F → B, sehingga yang dilewati adalah D dan F.<br><br><b>Jebakan &amp; Variasi:</b> Waspadai arah lintasan (searah vs berlawanan jarum jam) agar tidak salah sisi."
  },
  { // No 29
    sub: "Verbal (Analitis)", sub2: "",
    q: "<b>Teks 2</b><br>Enam pegawai (A, B, C, D, E, F) duduk mengelilingi meja bundar 6 kursi menghadap pusat dengan ketentuan:<ul style=\"list-style:none;margin:6px 0;padding-left:26px;\"><li style=\"padding-left:2.6em;text-indent:-2.6em;\">(I). D duduk berseberangan langsung dengan A.</li><li style=\"padding-left:2.6em;text-indent:-2.6em;\">(II). B duduk tepat di sebelah kanan A.</li><li style=\"padding-left:2.6em;text-indent:-2.6em;\">(III). E tidak duduk bersebelahan dengan D.</li><li style=\"padding-left:2.6em;text-indent:-2.6em;\">(IV). C tidak duduk bersebelahan dengan B.</li></ul><br>Pernyataan berikut yang PASTI benar mengenai posisi duduk adalah …",
    opt: ["E duduk tepat di sebelah kiri B.", "F duduk berseberangan langsung dengan D.", "C duduk berseberangan langsung dengan B.", "D duduk di antara A dan B.", "E duduk tepat di sebelah kanan D."],
    a: 2,
    pembahasan: "<b>Penalaran Analitis 6</b><br><br><b>Cara Cepat:</b> Cek selisih 3: (A,D), (E,F), (C,B) → C seberang B.<br><br><b>Konsep:</b> Dari susunan A=0, B=1, F=2, D=3, C=4, E=5: kursi B (1) dan C (4) berselisih 3, sehingga pasti berseberangan.<br><br><b>Jebakan &amp; Variasi:</b> Pastikan definisi 'kanan/kiri' konsisten dengan posisi orang menghadap ke pusat meja."
  },
  { // No 30
    sub: "Verbal (Analitis)", sub2: "",
    q: "<b>Teks 3</b><br>Lima divisi (A, R, S, T, U) menempati lima lantai berbeda (lantai 1 terbawah hingga lantai 5 teratas):<ul style=\"list-style:none;margin:6px 0;padding-left:26px;\"><li style=\"padding-left:2.6em;text-indent:-2.6em;\">(I). Divisi S tepat berada satu lantai di atas divisi R.</li><li style=\"padding-left:2.6em;text-indent:-2.6em;\">(II). Divisi T tidak berada di lantai 1 maupun lantai 5.</li><li style=\"padding-left:2.6em;text-indent:-2.6em;\">(III). Divisi A berada lebih tinggi daripada divisi S.</li><li style=\"padding-left:2.6em;text-indent:-2.6em;\">(IV). Divisi U tidak bersebelahan lantai dengan divisi T.</li><li style=\"padding-left:2.6em;text-indent:-2.6em;\">(V). Divisi R tidak berada di lantai bernomor genap.</li></ul><br>Berdasarkan ketentuan Teks 3, urutan divisi dari lantai 1 hingga lantai 5 adalah …",
    opt: ["R – S – A – T – U", "R – S – T – A – U", "U – T – R – S – A", "R – T – S – A – U", "T – R – S – U – A"],
    a: 1,
    pembahasan: "<b>Penalaran Analitis 7</b><br><br><b>Cara Cepat:</b> Eliminasi opsi yang melanggar 'U tak menempel T' dan 'T bukan 1/5'.<br><br><b>Konsep:</b> Syarat unik: R=1 (ganjil), S=2 (R+1), T=3 (bukan 1/5), A=4 (&gt;S), U=5 (|5−3|&gt;1).<br><br><b>Jebakan &amp; Variasi:</b> Eliminasi opsi langsung lebih cepat daripada menyusun ulang dari nol."
  },
  { // No 31
    sub: "Verbal (Analitis)", sub2: "",
    q: "<b>Teks 3</b><br>Lima divisi (A, R, S, T, U) menempati lima lantai berbeda (lantai 1 terbawah hingga lantai 5 teratas):<ul style=\"list-style:none;margin:6px 0;padding-left:26px;\"><li style=\"padding-left:2.6em;text-indent:-2.6em;\">(I). Divisi S tepat berada satu lantai di atas divisi R.</li><li style=\"padding-left:2.6em;text-indent:-2.6em;\">(II). Divisi T tidak berada di lantai 1 maupun lantai 5.</li><li style=\"padding-left:2.6em;text-indent:-2.6em;\">(III). Divisi A berada lebih tinggi daripada divisi S.</li><li style=\"padding-left:2.6em;text-indent:-2.6em;\">(IV). Divisi U tidak bersebelahan lantai dengan divisi T.</li><li style=\"padding-left:2.6em;text-indent:-2.6em;\">(V). Divisi R tidak berada di lantai bernomor genap.</li></ul><br>Divisi yang menempati lantai bernomor genap berturut-turut dari bawah ke atas adalah …",
    opt: ["R dan T", "T dan U", "S dan A", "S dan U", "R dan A"],
    a: 2,
    pembahasan: "<b>Penalaran Analitis 8</b><br><br><b>Cara Cepat:</b> Ambil posisi ke-2 dan ke-4 → S dan A.<br><br><b>Konsep:</b> Dari urutan R(1), S(2), T(3), A(4), U(5), lantai genap adalah lantai 2 (S) dan lantai 4 (A).<br><br><b>Jebakan &amp; Variasi:</b> Waspadai jebakan menukar lantai ganjil (R, T, U) dengan genap (S, A)."
  },
  { // No 32
    sub: "Verbal (Analitis)", sub2: "",
    q: "<b>Teks 3</b><br>Lima divisi (A, R, S, T, U) menempati lima lantai berbeda (lantai 1 terbawah hingga lantai 5 teratas):<ul style=\"list-style:none;margin:6px 0;padding-left:26px;\"><li style=\"padding-left:2.6em;text-indent:-2.6em;\">(I). Divisi S tepat berada satu lantai di atas divisi R.</li><li style=\"padding-left:2.6em;text-indent:-2.6em;\">(II). Divisi T tidak berada di lantai 1 maupun lantai 5.</li><li style=\"padding-left:2.6em;text-indent:-2.6em;\">(III). Divisi A berada lebih tinggi daripada divisi S.</li><li style=\"padding-left:2.6em;text-indent:-2.6em;\">(IV). Divisi U tidak bersebelahan lantai dengan divisi T.</li><li style=\"padding-left:2.6em;text-indent:-2.6em;\">(V). Divisi R tidak berada di lantai bernomor genap.</li></ul><br>Jika seorang pegawai turun lift dari lantai divisi U ke lantai divisi S, ia turun berapa lantai?",
    opt: ["3 lantai", "2 lantai", "1 lantai", "4 lantai", "5 lantai"],
    a: 0,
    pembahasan: "<b>Penalaran Analitis 9</b><br><br><b>Cara Cepat:</b> Hitung 5 − 2 = 3.<br><br><b>Konsep:</b> U berada di lantai 5 dan S di lantai 2. Selisih = 5 − 2 = 3 lantai.<br><br><b>Jebakan &amp; Variasi:</b> Bedakan 'turun berapa lantai' (selisih) dengan 'lantai yang dilewati di antara' (selisih−1)."
  },
  { // No 33
    sub: "Verbal (Analitis)", sub2: "",
    q: "<b>Teks 4</b><br>Dipilih tepat 4 orang delegasi dari 6 kandidat (F, G, H, J, K, L) dengan aturan:<ul style=\"list-style:none;margin:6px 0;padding-left:26px;\"><li style=\"padding-left:2.6em;text-indent:-2.6em;\">(I). Jika F dipilih, maka G wajib ikut dipilih.</li><li style=\"padding-left:2.6em;text-indent:-2.6em;\">(II). H dan J tidak boleh dipilih bersama-sama.</li><li style=\"padding-left:2.6em;text-indent:-2.6em;\">(III). K wajib dipilih dalam delegasi.</li><li style=\"padding-left:2.6em;text-indent:-2.6em;\">(IV). Jika L tidak dipilih, maka J wajib dipilih.</li></ul><br>Berdasarkan ketentuan Teks 4, komposisi tim delegasi beranggotakan 4 orang yang MUNGKIN dipilih adalah …",
    opt: ["F, H, J, dan K", "F, G, H, dan J", "F, H, K, dan L", "G, H, J, dan K", "F, G, J, dan K"],
    a: 4,
    pembahasan: "<b>Penalaran Analitis 10</b><br><br><b>Cara Cepat:</b> Eliminasi opsi yang memuat H&amp;J bersama, tanpa K, atau memuat F tanpa G.<br><br><b>Konsep:</b> Hanya kombinasi yang lolos F→G, ¬(H∧J), K wajib, dan (L∨J) yang sah.<br><br><b>Jebakan &amp; Variasi:</b> Uji syarat paling keras (H&amp;J tak bersama, K wajib) terlebih dulu."
  },
  { // No 34
    sub: "Verbal (Analitis)", sub2: "",
    q: "<b>Teks 4</b><br>Dipilih tepat 4 orang delegasi dari 6 kandidat (F, G, H, J, K, L) dengan aturan:<ul style=\"list-style:none;margin:6px 0;padding-left:26px;\"><li style=\"padding-left:2.6em;text-indent:-2.6em;\">(I). Jika F dipilih, maka G wajib ikut dipilih.</li><li style=\"padding-left:2.6em;text-indent:-2.6em;\">(II). H dan J tidak boleh dipilih bersama-sama.</li><li style=\"padding-left:2.6em;text-indent:-2.6em;\">(III). K wajib dipilih dalam delegasi.</li><li style=\"padding-left:2.6em;text-indent:-2.6em;\">(IV). Jika L tidak dipilih, maka J wajib dipilih.</li></ul><br>Jika F TIDAK dipilih dalam delegasi, anggota yang PASTI selalu ikut bersama K adalah …",
    opt: ["H dan J bersama", "G, dan minimal satu dari L atau J", "L saja tanpa boleh ada J", "H saja tanpa L maupun J", "J saja tanpa G"],
    a: 1,
    pembahasan: "<b>Penalaran Analitis 11</b><br><br><b>Cara Cepat:</b> Tanpa F, pilih 3 orang selain K dari G, H, J, L. H dan J tidak boleh bersama, sehingga hanya ada dua tim: {G, H, L, K} dan {G, J, L, K}.<br><br><b>Konsep:</b> Pada kedua tim yang sah, G dan L selalu ikut; J atau H mengisi kursi terakhir. Opsi B benar karena G pasti ikut dan syarat 'minimal satu dari L atau J' selalu terpenuhi (bahkan L selalu ikut).<br><br><b>Jebakan &amp; Variasi:</b> Jika G juga dikeluarkan dari daftar kandidat, cek kembali apakah masih cukup memilih 4 orang."
  },
  { // No 35
    sub: "Numerik (Hitung & Deret)", sub2: "",
    q: "Nilai dari  37,5% × 320 + 62,5% × 320 − 64 × (3/4)  adalah …",
    opt: ["248", "256", "264", "272", "280"],
    a: 3,
    pembahasan: "<b>Numerik — Berhitung 1</b><br><br><b>Cara Cepat:</b> 100%×320 − 16×3 = 272.<br><br><b>Konsep:</b> (37,5%+62,5%)×320 − 48 = 320 − 48 = 272.<br><br><b>Jebakan &amp; Variasi:</b> Gabungkan persen berfaktor sama."
  },
  { // No 36
    sub: "Numerik (Hitung & Deret)", sub2: "",
    q: "Hasil dari  (5/6 − 1/3) ÷ (5/12) + 1,5 × 2,4  adalah …",
    opt: ["4,8", "4,2", "4,5", "5,0", "5,2"],
    a: 0,
    pembahasan: "<b>Numerik — Berhitung 2</b><br><br><b>Cara Cepat:</b> 1/2 ÷ 5/12 = 6/5 = 1,2; + 3,6 = 4,8.<br><br><b>Konsep:</b> (3/6)×(12/5) + 3,6 = 1,2 + 3,6 = 4,8.<br><br><b>Jebakan &amp; Variasi:</b> Ubah desimal 1,5 menjadi 3/2."
  },
  { // No 37
    sub: "Numerik (Hitung & Deret)", sub2: "",
    q: "Nilai dari  54 × 15 ÷ 27 + 96 ÷ 12 × 6  adalah …",
    opt: ["68", "72", "75", "78", "84"],
    a: 3,
    pembahasan: "<b>Numerik — Berhitung 3</b><br><br><b>Cara Cepat:</b> 2×15 + 8×6 = 30 + 48 = 78.<br><br><b>Konsep:</b> (54/27)×15 + (96/12)×6 = 30 + 48 = 78.<br><br><b>Jebakan &amp; Variasi:</b> Bagi dulu sebelum kali agar angka kecil."
  },
  { // No 38
    sub: "Numerik (Hitung & Deret)", sub2: "",
    q: "Nilai dari  125% × 160 − (2/5) × 150 + 45 ÷ 9 × 8  adalah …",
    opt: ["160", "170", "175", "190", "180"],
    a: 4,
    pembahasan: "<b>Numerik — Berhitung 4</b><br><br><b>Cara Cepat:</b> 200 − 60 + 40 = 180.<br><br><b>Konsep:</b> (5/4)×160 − 60 + 40 = 200 − 60 + 40 = 180.<br><br><b>Jebakan &amp; Variasi:</b> 125% selalu sama dengan 5/4."
  },
  { // No 39
    sub: "Numerik (Hitung & Deret)", sub2: "",
    q: "Hasil dari  (9/10 − 2/5) ÷ (1/4) + 0,8 × 2,5  adalah …",
    opt: ["3", "3,5", "4", "4,5", "5"],
    a: 2,
    pembahasan: "<b>Numerik — Berhitung 5</b><br><br><b>Cara Cepat:</b> 0,5 ÷ 0,25 = 2; 0,8×2,5 = 2 → 4.<br><br><b>Konsep:</b> (5/10)×4 + 2 = 2 + 2 = 4.<br><br><b>Jebakan &amp; Variasi:</b> 0,25 = 1/4, membagi 1/4 = ×4."
  },
  { // No 40
    sub: "Numerik (Hitung & Deret)", sub2: "",
    q: "Nilai dari  72 × 25 ÷ 36 + 108 ÷ 9 × 4  adalah …",
    opt: ["88", "98", "92", "96", "102"],
    a: 1,
    pembahasan: "<b>Numerik — Berhitung 6</b><br><br><b>Cara Cepat:</b> 2×25 + 48 = 98.<br><br><b>Konsep:</b> (72/36)×25 + 12×4 = 50 + 48 = 98.<br><br><b>Jebakan &amp; Variasi:</b> Sederhanakan pecahan sebelum mengalikan."
  },
  { // No 41
    sub: "Numerik (Hitung & Deret)", sub2: "",
    q: "Nilai dari  22,5% × 400 + 77,5% × 400 − 56 × (5/7)  adalah …",
    opt: ["340", "350", "360", "365", "370"],
    a: 2,
    pembahasan: "<b>Numerik — Berhitung 7</b><br><br><b>Cara Cepat:</b> 400 − 8×5 = 360.<br><br><b>Konsep:</b> (22,5%+77,5%)×400 − 40 = 400 − 40 = 360.<br><br><b>Jebakan &amp; Variasi:</b> Cek pasangan persen yang berjumlah 100%."
  },
  { // No 42
    sub: "Numerik (Hitung & Deret)", sub2: "",
    q: "Hasil dari  (13/14 − 3/7) ÷ (5/28) + 2,5 × 0,4  adalah …",
    opt: ["3,8", "3,4", "3,6", "4,0", "4,2"],
    a: 0,
    pembahasan: "<b>Numerik — Berhitung 8</b><br><br><b>Cara Cepat:</b> 1/2 × 28/5 = 14/5 = 2,8; + 1 = 3,8.<br><br><b>Konsep:</b> (7/14)×(28/5) + 1 = 2,8 + 1 = 3,8.<br><br><b>Jebakan &amp; Variasi:</b> 2,5 × 0,4 = 1."
  },
  { // No 43
    sub: "Numerik (Hitung & Deret)", sub2: "",
    q: "Perhatikan tabel hubungan urutan suku dan nilainya berikut. Nilai pada urutan ke-16 adalah …<table><tr><td align=\"center\"><b>Urutan ke-</b></td><td align=\"center\"><b>Nilai</b></td></tr><tr><td align=\"center\">4</td><td align=\"center\">19</td></tr><tr><td align=\"center\">6</td><td align=\"center\">31</td></tr><tr><td align=\"center\">9</td><td align=\"center\">49</td></tr><tr><td align=\"center\">12</td><td align=\"center\">67</td></tr><tr><td align=\"center\">16</td><td align=\"center\"><b>?</b></td></tr></table>",
    opt: ["85", "88", "93", "97", "91"],
    a: 4,
    pembahasan: "<b>Numerik — Pola Bilangan Tabel 1</b><br><br><b>Cara Cepat:</b> Dari n=12 (67) tambah 4×6 = 24 → 91.<br><br><b>Konsep:</b> Linear: b = (31−19)÷(6−4) = 6; U_n = 6n − 5 ⇒ U_16 = 96 − 5 = 91.<br><br><b>Jebakan &amp; Variasi:</b> Selalu bagi ΔNilai dengan Δn!"
  },
  { // No 44
    sub: "Numerik (Hitung & Deret)", sub2: "",
    q: "Perhatikan tabel pola bilangan berikut. Urutan ke- (?) yang memiliki nilai 129 adalah …<table><tr><td align=\"center\"><b>Urutan ke-</b></td><td align=\"center\"><b>Nilai</b></td></tr><tr><td align=\"center\">3</td><td align=\"center\">17</td></tr><tr><td align=\"center\">5</td><td align=\"center\">33</td></tr><tr><td align=\"center\">8</td><td align=\"center\">57</td></tr><tr><td align=\"center\">11</td><td align=\"center\">81</td></tr><tr><td align=\"center\"><b>?</b></td><td align=\"center\">129</td></tr></table>",
    opt: ["13", "17", "14", "15", "16"],
    a: 1,
    pembahasan: "<b>Numerik — Pola Bilangan Tabel 2</b><br><br><b>Cara Cepat:</b> Selisih nilai 129−81 = 48 → 48÷8 = 6 urutan di atas 11 → 17.<br><br><b>Konsep:</b> Linear: b = (33−17)÷(5−3) = 8; U_n = 8n − 7 = 129 ⇒ 8n = 136 ⇒ n = 17.<br><br><b>Jebakan &amp; Variasi:</b> Ubah soal mencari n menjadi ΔNilai ÷ b."
  },
  { // No 45
    sub: "Numerik (Hitung & Deret)", sub2: "",
    q: "Perhatikan tabel pola bilangan berikut. Nilai untuk menggantikan tanda (?) pada urutan ke-9 adalah …<table><tr><td align=\"center\"><b>Urutan ke-</b></td><td align=\"center\"><b>Nilai</b></td></tr><tr><td align=\"center\">2</td><td align=\"center\">5</td></tr><tr><td align=\"center\">4</td><td align=\"center\">17</td></tr><tr><td align=\"center\">5</td><td align=\"center\">26</td></tr><tr><td align=\"center\">7</td><td align=\"center\">50</td></tr><tr><td align=\"center\">9</td><td align=\"center\"><b>?</b></td></tr></table>",
    opt: ["74", "78", "80", "82", "86"],
    a: 3,
    pembahasan: "<b>Numerik — Pola Bilangan Tabel 3</b><br><br><b>Cara Cepat:</b> Kurangi tiap nilai dengan 1 → 4, 16, 25, 49 (kuadrat dari n!). Maka 9²+1 = 82.<br><br><b>Konsep:</b> Pola kuadrat: U_n = n² + 1. Cek: 2²+1=5; 4²+1=17; 5²+1=26; 7²+1=50 ⇒ U_9 = 9²+1 = 82.<br><br><b>Jebakan &amp; Variasi:</b> Uji apakah Nilai±konstanta merupakan bilangan kuadrat sempurna."
  },
  { // No 46
    sub: "Numerik (Hitung & Deret)", sub2: "",
    q: "Perhatikan tabel pola bilangan berikut. Nilai pada urutan ke-11 adalah …<table><tr><td align=\"center\"><b>Urutan ke-</b></td><td align=\"center\"><b>Nilai</b></td></tr><tr><td align=\"center\">2</td><td align=\"center\">6</td></tr><tr><td align=\"center\">3</td><td align=\"center\">12</td></tr><tr><td align=\"center\">5</td><td align=\"center\">30</td></tr><tr><td align=\"center\">7</td><td align=\"center\">56</td></tr><tr><td align=\"center\">11</td><td align=\"center\"><b>?</b></td></tr></table>",
    opt: ["132", "110", "121", "126", "144"],
    a: 0,
    pembahasan: "<b>Numerik — Pola Bilangan Tabel 4</b><br><br><b>Cara Cepat:</b> Kalikan n dengan (n+1): 11 × 12 = 132.<br><br><b>Konsep:</b> Pola U_n = n² + n = n(n+1). Cek: 2×3=6; 3×4=12; 5×6=30; 7×8=56 ⇒ U_11 = 11×12 = 132.<br><br><b>Jebakan &amp; Variasi:</b> Pola n(n+1) sering disamarkan di dalam tabel suku ke-n."
  },
  { // No 47
    sub: "Numerik (Hitung & Deret)", sub2: "",
    q: "Perhatikan tabel pola bilangan berikut. Urutan ke- (?) yang memiliki nilai 120 adalah …<table><tr><td align=\"center\"><b>Urutan ke-</b></td><td align=\"center\"><b>Nilai</b></td></tr><tr><td align=\"center\">3</td><td align=\"center\">8</td></tr><tr><td align=\"center\">5</td><td align=\"center\">24</td></tr><tr><td align=\"center\">6</td><td align=\"center\">35</td></tr><tr><td align=\"center\">8</td><td align=\"center\">63</td></tr><tr><td align=\"center\"><b>?</b></td><td align=\"center\">120</td></tr></table>",
    opt: ["9", "10", "12", "11", "13"],
    a: 3,
    pembahasan: "<b>Numerik — Pola Bilangan Tabel 5</b><br><br><b>Cara Cepat:</b> Tambah 1 → 120+1 = 121 → √121 = 11.<br><br><b>Konsep:</b> Pola U_n = n² − 1. Cek: 3²−1=8; 5²−1=24; 8²−1=63. Untuk 120 = n²−1 ⇒ n² = 121 ⇒ n = √121 = 11.<br><br><b>Jebakan &amp; Variasi:</b> Menggeser nilai ±1 langsung memperlihatkan kuadrat sempurna."
  },
  { // No 48
    sub: "Numerik (Hitung & Deret)", sub2: "",
    q: "Perhatikan tabel pola bilangan berikut. Nilai untuk menggantikan tanda (?) pada urutan ke-64 adalah …<table><tr><td align=\"center\"><b>Urutan ke-</b></td><td align=\"center\"><b>Nilai</b></td></tr><tr><td align=\"center\">4</td><td align=\"center\">5</td></tr><tr><td align=\"center\">9</td><td align=\"center\">7</td></tr><tr><td align=\"center\">16</td><td align=\"center\">9</td></tr><tr><td align=\"center\">25</td><td align=\"center\">11</td></tr><tr><td align=\"center\">64</td><td align=\"center\"><b>?</b></td></tr></table>",
    opt: ["15", "17", "18", "21", "19"],
    a: 1,
    pembahasan: "<b>Numerik — Pola Bilangan Tabel 6</b><br><br><b>Cara Cepat:</b> Akar dari urutan: 2, 3, 4, 5, lalu 8. Kalikan 2, tambah 1 → 2×8+1 = 17 → B.<br><br><b>Konsep:</b> Pola akar: Uₙ = 2√n + 1. Cek: 2(2)+1 = 5; 2(3)+1 = 7; 2(4)+1 = 9; 2(5)+1 = 11; maka U₆₄ = 2(8)+1 = 17.<br><br><b>Jebakan &amp; Variasi:</b> Bila kolom 'Urutan ke-' seluruhnya bilangan kuadrat, langsung uji √n."
  },
  { // No 49
    sub: "Numerik (Hitung & Deret)", sub2: "",
    q: "Tentukan suku berikutnya dari barisan:  11,  64,  18,  57,  25,  50,  32,  …",
    opt: ["39", "41", "43", "44", "45"],
    a: 2,
    pembahasan: "<b>Numerik — Deret Angka 1</b><br><br><b>Cara Cepat:</b> Loncat 1 suku dari 64→57→50→43.<br><br><b>Konsep:</b> 2-larik: ganjil +7, genap −7 ⇒ 50 − 7 = 43.<br><br><b>Jebakan &amp; Variasi:</b> Pisahkan ganjil dan genap saat naik-turun."
  },
  { // No 50
    sub: "Numerik (Hitung & Deret)", sub2: "",
    q: "Tentukan suku berikutnya dari barisan:  2,  3,  6,  10,  17,  28,  …",
    opt: ["42", "46", "45", "48", "51"],
    a: 1,
    pembahasan: "<b>Numerik — Deret Angka 2</b><br><br><b>Cara Cepat:</b> Jumlah 2 suku terakhir + 1 = 46.<br><br><b>Konsep:</b> Fibonacci modifikasi: a_n = a_{n−1}+a_{n−2}+1 ⇒ 17+28+1 = 46.<br><br><b>Jebakan &amp; Variasi:</b> Cek selisih konstan dari penjumlahan 2 suku."
  },
  { // No 51
    sub: "Numerik (Hitung & Deret)", sub2: "",
    q: "Tentukan suku berikutnya dari barisan:  5,  9,  18,  34,  59,  …",
    opt: ["84", "90", "95", "92", "98"],
    a: 2,
    pembahasan: "<b>Numerik — Deret Angka 3</b><br><br><b>Cara Cepat:</b> Tambah 6² = 36 → 95.<br><br><b>Konsep:</b> Selisih adalah bilangan kuadrat: +4 (+2²), +9 (+3²), +16 (+4²), +25 (+5²), +36 (+6²) ⇒ 59+36 = 95.<br><br><b>Jebakan &amp; Variasi:</b> Selisih 4, 9, 16, 25 adalah tanda khas kuadrat."
  },
  { // No 52
    sub: "Numerik (Hitung & Deret)", sub2: "",
    q: "Tentukan suku berikutnya dari barisan:  144,  121,  100,  81,  64,  …",
    opt: ["49", "36", "45", "50", "52"],
    a: 0,
    pembahasan: "<b>Numerik — Deret Angka 4</b><br><br><b>Cara Cepat:</b> Kurangi bilangan ganjil berturut (atau langsung 7² = 49).<br><br><b>Konsep:</b> Barisan kuadrat mundur: 12², 11², 10², 9², 8², 7² = 49.<br><br><b>Jebakan &amp; Variasi:</b> Hafalkan kuadrat 1–20 untuk deteksi instan."
  },
  { // No 53
    sub: "Numerik (Hitung & Deret)", sub2: "",
    q: "Perhatikan tabel angka 3×3 berikut. Nilai (?) yang tepat adalah …<table><tr><td align=\"center\">4</td><td align=\"center\">5</td><td align=\"center\">9</td></tr><tr><td align=\"center\">7</td><td align=\"center\">6</td><td align=\"center\">17</td></tr><tr><td align=\"center\">6</td><td align=\"center\">8</td><td align=\"center\"><b>?</b></td></tr></table>",
    opt: ["8", "9", "10", "11", "12"],
    a: 4,
    pembahasan: "<b>Numerik — Matriks Angka 1</b><br><br><b>Cara Cepat:</b> 3(6)−8+2 = 12.<br><br><b>Konsep:</b> Kolom 3 = 3×Kol1 − Kol2 + 2 ⇒ 18 − 8 + 2 = 12.<br><br><b>Jebakan &amp; Variasi:</b> Uji pola linear baris 1 lalu konfirmasi baris 2."
  },
  { // No 54
    sub: "Numerik (Hitung & Deret)", sub2: "",
    q: "Perhatikan tabel angka 3×3 berikut. Nilai (?) yang tepat adalah …<table><tr><td align=\"center\">3</td><td align=\"center\">4</td><td align=\"center\">14</td></tr><tr><td align=\"center\">5</td><td align=\"center\">2</td><td align=\"center\">12</td></tr><tr><td align=\"center\">6</td><td align=\"center\">5</td><td align=\"center\"><b>?</b></td></tr></table>",
    opt: ["19", "23", "21", "22", "25"],
    a: 1,
    pembahasan: "<b>Numerik — Matriks Angka 2</b><br><br><b>Cara Cepat:</b> 2(6)+3(5)−4 = 23.<br><br><b>Konsep:</b> Kolom 3 = 2×Kol1 + 3×Kol2 − 4 ⇒ 12 + 15 − 4 = 23.<br><br><b>Jebakan &amp; Variasi:</b> Perhatikan bobot pengali tiap kolom."
  },
  { // No 55
    sub: "Numerik (Perbandingan)", sub2: "",
    q: "Diketahui dua besaran berikut:<ul style=\"list-style:none;margin:6px 0;padding-left:26px;\"><li style=\"padding-left:2.6em;text-indent:-2.6em;\">(I). X = 3/5 dari 175</li><li style=\"padding-left:2.6em;text-indent:-2.6em;\">(II). Y = 42% dari 250</li></ul>Hubungan yang tepat antara X dan Y adalah …",
    opt: ["X &gt; Y", "X &lt; Y", "2X &lt; Y", "X = Y", "Hubungan tidak dapat ditentukan"],
    a: 3,
    pembahasan: "<b>Numerik — Perbandingan 1</b><br><br><b>Cara Cepat:</b> 42%×250 = 250%×42 = 105.<br><br><b>Konsep:</b> X = 105 dan Y = 0,42×250 = 105 ⇒ X = Y.<br><br><b>Jebakan &amp; Variasi:</b> Tukar persen bila pasangannya kelipatan 25/50."
  },
  { // No 56
    sub: "Numerik (Perbandingan)", sub2: "",
    q: "Diketahui a &gt; b &gt; 0.<ul style=\"list-style:none;margin:6px 0;padding-left:26px;\"><li style=\"padding-left:2.6em;text-indent:-2.6em;\">(I). X = (3a + b) ÷ 4</li><li style=\"padding-left:2.6em;text-indent:-2.6em;\">(II). Y = (a + 3b) ÷ 4</li></ul>Hubungan yang tepat antara X dan Y adalah …",
    opt: ["X &gt; Y", "X &lt; Y", "X = Y", "X = 3Y", "Hubungan tidak dapat ditentukan"],
    a: 0,
    pembahasan: "<b>Numerik — Perbandingan 2</b><br><br><b>Cara Cepat:</b> Uji a=5, b=1 → X=4 &gt; Y=2.<br><br><b>Konsep:</b> X − Y = (2a − 2b)/4 = (a − b)/2 &gt; 0 karena a &gt; b ⇒ X &gt; Y.<br><br><b>Jebakan &amp; Variasi:</b> Selalu cek tanda X−Y untuk aljabar bersyarat."
  },
  { // No 57
    sub: "Numerik (Perbandingan)", sub2: "",
    q: "Diketahui dua besaran berikut:<ul style=\"list-style:none;margin:6px 0;padding-left:26px;\"><li style=\"padding-left:2.6em;text-indent:-2.6em;\">(I). X = 28% dari 350</li><li style=\"padding-left:2.6em;text-indent:-2.6em;\">(II). Y = 4/5 dari 125</li></ul>Hubungan yang tepat antara X dan Y adalah …",
    opt: ["X &gt; Y", "X = Y", "X = 2Y", "X &lt; Y", "Hubungan tidak dapat ditentukan"],
    a: 3,
    pembahasan: "<b>Numerik — Perbandingan 3</b><br><br><b>Cara Cepat:</b> 3,5×28 = 98 &lt; 100.<br><br><b>Konsep:</b> X = 98 dan Y = 100 ⇒ X &lt; Y.<br><br><b>Jebakan &amp; Variasi:</b> Hitung pecahan sederhana dulu sebagai patokan."
  },
  { // No 58
    sub: "Numerik (Perbandingan)", sub2: "",
    q: "Diketahui m &lt; 0 &lt; n.<ul style=\"list-style:none;margin:6px 0;padding-left:26px;\"><li style=\"padding-left:2.6em;text-indent:-2.6em;\">(I). X = m − n</li><li style=\"padding-left:2.6em;text-indent:-2.6em;\">(II). Y = n − m</li></ul>Hubungan yang pasti benar adalah …",
    opt: ["X &gt; Y", "X = Y", "X = −2Y", "Hubungan tidak dapat ditentukan", "X &lt; Y"],
    a: 4,
    pembahasan: "<b>Numerik — Perbandingan 4</b><br><br><b>Cara Cepat:</b> Cukup cek tanda: negatif &lt; positif.<br><br><b>Konsep:</b> X negatif dan Y positif ⇒ X &lt; Y.<br><br><b>Jebakan &amp; Variasi:</b> Hemat waktu dengan analisis tanda."
  },
  { // No 59
    sub: "Numerik (Perbandingan)", sub2: "",
    q: "Diketahui tiga besaran berikut:<ul style=\"list-style:none;margin:6px 0;padding-left:26px;\"><li style=\"padding-left:2.6em;text-indent:-2.6em;\">(I). X = 15% dari 600</li><li style=\"padding-left:2.6em;text-indent:-2.6em;\">(II). Y = 3/4 dari 128</li><li style=\"padding-left:2.6em;text-indent:-2.6em;\">(III). Z = 2,5 × 36</li></ul>Urutan hubungan ketiga besaran tersebut adalah …",
    opt: ["X &lt; Y &lt; Z", "Z &lt; X &lt; Y", "X = Z &lt; Y", "Y &lt; X = Z", "X = Y = Z"],
    a: 2,
    pembahasan: "<b>Numerik — Perbandingan 5</b><br><br><b>Cara Cepat:</b> Cari dua nilai yang sama dulu untuk pangkas opsi.<br><br><b>Konsep:</b> X=90, Y=96, Z=90 ⇒ X = Z &lt; Y.<br><br><b>Jebakan &amp; Variasi:</b> Teliti membaca tanda urutan pada opsi."
  },
  { // No 60
    sub: "Numerik (Perbandingan)", sub2: "",
    q: "Diketahui tiga besaran berikut:<ul style=\"list-style:none;margin:6px 0;padding-left:26px;\"><li style=\"padding-left:2.6em;text-indent:-2.6em;\">(I). X = 2/3 dari 108</li><li style=\"padding-left:2.6em;text-indent:-2.6em;\">(II). Y = 18% dari 400</li><li style=\"padding-left:2.6em;text-indent:-2.6em;\">(III). Z = 1,6 × 50</li></ul>Urutan hubungan yang benar adalah …",
    opt: ["Z &lt; X = Y", "X = Y &lt; Z", "X &lt; Y &lt; Z", "Y &lt; X &lt; Z", "X = Y = Z"],
    a: 1,
    pembahasan: "<b>Numerik — Perbandingan 6</b><br><br><b>Cara Cepat:</b> X=72, Y=72, Z=80 → X=Y&lt;Z.<br><br><b>Konsep:</b> X=72, Y=72, Z=80 ⇒ X = Y &lt; Z.<br><br><b>Jebakan &amp; Variasi:</b> Gunakan faktor coret 108÷3=36."
  },
  { // No 61
    sub: "Numerik (Perbandingan)", sub2: "",
    q: "Diketahui p &gt; q &gt; 0.<ul style=\"list-style:none;margin:6px 0;padding-left:26px;\"><li style=\"padding-left:2.6em;text-indent:-2.6em;\">(I). X = 5p − q</li><li style=\"padding-left:2.6em;text-indent:-2.6em;\">(II). Y = 5q − p</li></ul>Hubungan yang pasti benar adalah …",
    opt: ["X &lt; Y", "X = Y", "X &gt; Y", "2X = Y", "Hubungan tidak dapat ditentukan"],
    a: 2,
    pembahasan: "<b>Numerik — Perbandingan 7</b><br><br><b>Cara Cepat:</b> Uji p=2, q=1 → X=9 &gt; Y=3.<br><br><b>Konsep:</b> X − Y = 6p − 6q = 6(p − q) &gt; 0 ⇒ X &gt; Y.<br><br><b>Jebakan &amp; Variasi:</b> Jika p&lt;q&lt;0, arah tanda akan berbalik."
  },
  { // No 62
    sub: "Numerik (Soal Cerita)", sub2: "",
    q: "Pekerja A dapat menyelesaikan proyek sendiri dalam 12 hari, sedangkan B dalam 18 hari. Keduanya bekerja bersama 4 hari, lalu A berhenti dan sisanya diselesaikan B sendiri. Total waktu proyek adalah …",
    opt: ["12 hari", "10 hari", "13 hari", "14 hari", "15 hari"],
    a: 0,
    pembahasan: "<b>Numerik — Soal Cerita 1</b><br><br><b>Cara Cepat:</b> KPK 36 unit: A=3, B=2. 4 hari=20 unit, sisa 16÷2=8 hari → 12 hari.<br><br><b>Konsep:</b> Laju 1/12 + 1/18 = 5/36 per hari. 4 hari = 20/36. Sisa 16/36 ÷ 2/36 = 8 hari. Total 4+8 = 12 hari.<br><br><b>Jebakan &amp; Variasi:</b> Metode KPK menghilangkan pecahan."
  },
  { // No 63
    sub: "Numerik (Soal Cerita)", sub2: "",
    q: "Rata-rata nilai 20 peserta kelas A adalah 76 dan rata-rata 30 peserta kelas B adalah 86. Nilai rata-rata gabungan kedua kelas adalah …",
    opt: ["79", "80", "80,5", "81", "82"],
    a: 4,
    pembahasan: "<b>Numerik — Soal Cerita 2</b><br><br><b>Cara Cepat:</b> Rasio 2:3, selisih 10 → 76 + (3/5)×10 = 82.<br><br><b>Konsep:</b> (20×76 + 30×86) ÷ 50 = (1520 + 2580) ÷ 50 = 82.<br><br><b>Jebakan &amp; Variasi:</b> Rata-rata selalu condong ke kelompok lebih banyak."
  },
  { // No 64
    sub: "Numerik (Soal Cerita)", sub2: "",
    q: "Jarak kota A dan B adalah 210 km. Mobil berangkat dari A (65 km/jam) dan minibus dari B (75 km/jam) pada pukul 08.15. Keduanya berpapasan pada pukul …",
    opt: ["09.15", "09.45", "09.30", "10.00", "10.15"],
    a: 1,
    pembahasan: "<b>Numerik — Soal Cerita 3</b><br><br><b>Cara Cepat:</b> Berpapasan = jumlah kecepatan.<br><br><b>Konsep:</b> v_gab = 65+75 = 140 km/jam. t = 210÷140 = 1,5 jam → 08.15 + 90 menit = 09.45.<br><br><b>Jebakan &amp; Variasi:</b> Menyusul = selisih kecepatan."
  },
  { // No 65
    sub: "Numerik (Soal Cerita)", sub2: "",
    q: "Harga sebuah jaket Rp400.000 mendapat diskon pertama 25%, lalu tambahan diskon 10% dari harga setelah diskon pertama. Harga akhir jaket adalah …",
    opt: ["Rp260.000", "Rp265.000", "Rp280.000", "Rp270.000", "Rp290.000"],
    a: 3,
    pembahasan: "<b>Numerik — Soal Cerita 4</b><br><br><b>Cara Cepat:</b> Diskon efektif = 1 − (0,75×0,90) = 32,5%, bukan 35%.<br><br><b>Konsep:</b> 400.000 × 0,75 × 0,90 = 300.000 × 0,90 = Rp270.000.<br><br><b>Jebakan &amp; Variasi:</b> Jangan menjumlahkan diskon bertingkat langsung."
  },
  { // No 66
    sub: "Numerik (Soal Cerita)", sub2: "",
    q: "Pedagang membeli barang bermodal Rp400.000, memberi label untung 25%, lalu diskon 10% dari harga label. Laba bersih pedagang adalah …",
    opt: ["Rp55.000", "Rp60.000", "Rp65.000", "Rp70.000", "Rp50.000"],
    a: 4,
    pembahasan: "<b>Numerik — Soal Cerita 5</b><br><br><b>Cara Cepat:</b> 1,25×0,90 = 1,125 → untung bersih 12,5% = Rp50.000.<br><br><b>Konsep:</b> 400.000 × 1,25 × 0,90 = 450.000 ⇒ laba = Rp50.000.<br><br><b>Jebakan &amp; Variasi:</b> Diskon dihitung dari harga label, bukan modal."
  },
  { // No 67
    sub: "Numerik (Soal Cerita)", sub2: "",
    q: "Pengendara A berangkat pukul 07.30 dengan kecepatan 60 km/jam. Pengendara B menyusul dari titik yang sama pukul 07.45 dengan kecepatan 90 km/jam. Pukul berapa B menyusul A?",
    opt: ["08.00", "08.10", "08.20", "08.15", "08.30"],
    a: 3,
    pembahasan: "<b>Numerik — Soal Cerita 6</b><br><br><b>Cara Cepat:</b> Jarak tertinggal ÷ selisih kecepatan = 15÷30 = 30 menit.<br><br><b>Konsep:</b> Selisih waktu 15 menit = 0,25 jam → A sudah menempuh 15 km. Waktu susul = 15 ÷ (90−60) = 0,5 jam setelah 07.45 = 08.15.<br><br><b>Jebakan &amp; Variasi:</b> Tambahkan waktu susul ke jam berangkat pengejar."
  },
  { // No 68
    sub: "Numerik (Kecukupan Data)", sub2: "",
    q: "Berapakah usia Budi saat ini? Putuskan kecukupan pernyataan berikut.<ul style=\"list-style:none;margin:6px 0;padding-left:26px;\"><li style=\"padding-left:2.6em;text-indent:-2.6em;\">(I). Jumlah usia Budi dan Andi 40 tahun.</li><li style=\"padding-left:2.6em;text-indent:-2.6em;\">(II). Lima tahun lalu, usia Budi dua kali usia Andi.</li></ul>",
    opt: ["Pernyataan (I) SAJA cukup, tetapi (II) SAJA tidak cukup.", "Pernyataan (II) SAJA cukup, tetapi (I) SAJA tidak cukup.", "DUA pernyataan BERSAMA-SAMA cukup, tetapi SATU SAJA tidak cukup.", "Pernyataan (I) SAJA cukup dan (II) SAJA juga cukup.", "Pernyataan (I) dan (II) tidak cukup untuk menjawab pertanyaan."],
    a: 2,
    pembahasan: "<b>Numerik — Kecukupan Data 1</b><br><br><b>Cara Cepat:</b> 2 variabel butuh 2 persamaan tak sejajar.<br><br><b>Konsep:</b> Dua persamaan linear independen → A=15, B=25 (bersama CUKUP).<br><br><b>Jebakan &amp; Variasi:</b> Pastikan (II) bukan kelipatan (I)."
  },
  { // No 69
    sub: "Numerik (Kecukupan Data)", sub2: "",
    q: "Berapakah nilai dari  3p − 2q ? Putuskan kecukupan pernyataan berikut.<ul style=\"list-style:none;margin:6px 0;padding-left:26px;\"><li style=\"padding-left:2.6em;text-indent:-2.6em;\">(I). p + q = 14</li><li style=\"padding-left:2.6em;text-indent:-2.6em;\">(II). 6p − 4q = 20</li></ul>",
    opt: ["Pernyataan (I) SAJA cukup, tetapi (II) SAJA tidak cukup.", "Pernyataan (II) SAJA cukup, tetapi (I) SAJA tidak cukup.", "DUA pernyataan BERSAMA-SAMA cukup, tetapi SATU SAJA tidak cukup.", "Pernyataan (I) SAJA cukup dan (II) SAJA juga cukup.", "Pernyataan (I) dan (II) tidak cukup untuk menjawab pertanyaan."],
    a: 1,
    pembahasan: "<b>Numerik — Kecukupan Data 2</b><br><br><b>Cara Cepat:</b> Pertanyaan = setengah dari (II).<br><br><b>Konsep:</b> (II) dibagi 2 ⇒ 3p − 2q = 10 (CUKUP). (I) tidak cukup.<br><br><b>Jebakan &amp; Variasi:</b> Waspadai informasi pengecoh."
  },
  { // No 70
    sub: "Numerik (Kecukupan Data)", sub2: "",
    q: "Berapakah harga 1 buku tulis? Putuskan kecukupan pernyataan berikut.<ul style=\"list-style:none;margin:6px 0;padding-left:26px;\"><li style=\"padding-left:2.6em;text-indent:-2.6em;\">(I). Harga 2 buku tulis dan 1 pensil Rp11.000.</li><li style=\"padding-left:2.6em;text-indent:-2.6em;\">(II). Harga 1 buku tulis dan 2 pensil Rp10.000.</li></ul>",
    opt: ["Pernyataan (I) SAJA cukup, tetapi (II) SAJA tidak cukup.", "Pernyataan (II) SAJA cukup, tetapi (I) SAJA tidak cukup.", "DUA pernyataan BERSAMA-SAMA cukup, tetapi SATU SAJA tidak cukup.", "Pernyataan (I) SAJA cukup dan (II) SAJA juga cukup.", "Pernyataan (I) dan (II) tidak cukup untuk menjawab pertanyaan."],
    a: 2,
    pembahasan: "<b>Numerik — Kecukupan Data 3</b><br><br><b>Cara Cepat:</b> Rasio koefisien 2/1 ≠ 1/2 ⇒ perlu keduanya.<br><br><b>Konsep:</b> Dua persamaan linear independen → buku = Rp4.000, pensil = Rp3.000 (bersama CUKUP).<br><br><b>Jebakan &amp; Variasi:</b> Waspadai bila persamaan kedua kelipatan pertama."
  },
  { // No 71
    sub: "Numerik (Kecukupan Data)", sub2: "",
    q: "Berapakah harga 1 buku? Putuskan kecukupan pernyataan berikut.<ul style=\"list-style:none;margin:6px 0;padding-left:26px;\"><li style=\"padding-left:2.6em;text-indent:-2.6em;\">(I). 2 buku + 1 pensil = Rp11.000.</li><li style=\"padding-left:2.6em;text-indent:-2.6em;\">(II). 4 buku + 2 pensil = Rp22.000.</li></ul>",
    opt: ["Pernyataan (I) SAJA cukup, tetapi (II) SAJA tidak cukup.", "Pernyataan (II) SAJA cukup, tetapi (I) SAJA tidak cukup.", "DUA pernyataan BERSAMA-SAMA cukup, tetapi SATU SAJA tidak cukup.", "Pernyataan (I) SAJA cukup dan (II) SAJA juga cukup.", "Pernyataan (I) dan (II) tidak cukup untuk menjawab pertanyaan."],
    a: 4,
    pembahasan: "<b>Numerik — Kecukupan Data 4</b><br><br><b>Cara Cepat:</b> Rasio koefisien sama ⇒ tak cukup.<br><br><b>Konsep:</b> Persamaan (II) tepat 2× persamaan (I) → tak terhingga solusi (TIDAK cukup).<br><br><b>Jebakan &amp; Variasi:</b> Selalu cek kelipatan antar persamaan."
  },
  { // No 72
    sub: "Figural (Analogi)", sub2: "",
    q: "Tentukan gambar yang tepat menggantikan tanda (?) sesuai pola pasangan pertama.<br><img data-iw=\"670\" style=\"max-width:100%;border-radius:8px;margin:6px 0;display:block;background:#fff;\" src=\"images/tryout-tiu11/soal72.png\" alt=\"Soal 72\">",
    opt: ["<img data-iw=\"120\" style=\"display:block;max-width:100%;height:auto;background:#fff;\" src=\"images/tryout-tiu11/soal72a.png\" alt=\"Gambar A\">", "<img data-iw=\"120\" style=\"display:block;max-width:100%;height:auto;background:#fff;\" src=\"images/tryout-tiu11/soal72b.png\" alt=\"Gambar B\">", "<img data-iw=\"120\" style=\"display:block;max-width:100%;height:auto;background:#fff;\" src=\"images/tryout-tiu11/soal72c.png\" alt=\"Gambar C\">", "<img data-iw=\"120\" style=\"display:block;max-width:100%;height:auto;background:#fff;\" src=\"images/tryout-tiu11/soal72d.png\" alt=\"Gambar D\">", "<img data-iw=\"120\" style=\"display:block;max-width:100%;height:auto;background:#fff;\" src=\"images/tryout-tiu11/soal72e.png\" alt=\"Gambar E\">"],
    a: 1,
    pembahasan: "<b>Figural — Analogi Gambar 1</b><br><br><b>Cara Cepat:</b> 180°−90°=90° (atas), luar putih, dalam segilima hitam → opsi B.<br><br><b>Konsep:</b> Rotasi 90° CW + inversi warna luar/dalam + sisi poligon dalam +1.<br><br><b>Jebakan &amp; Variasi:</b> Lacak satu atribut paling mencolok lebih dulu (warna/arah/jumlah garis) untuk memangkas opsi salah dalam beberapa detik."
  },
  { // No 73
    sub: "Figural (Analogi)", sub2: "",
    q: "Tentukan gambar yang tepat menggantikan tanda (?) sesuai pola pasangan pertama.<br><img data-iw=\"670\" style=\"max-width:100%;border-radius:8px;margin:6px 0;display:block;background:#fff;\" src=\"images/tryout-tiu11/soal73.png\" alt=\"Soal 73\">",
    opt: ["<img data-iw=\"120\" style=\"display:block;max-width:100%;height:auto;background:#fff;\" src=\"images/tryout-tiu11/soal73a.png\" alt=\"Gambar A\">", "<img data-iw=\"120\" style=\"display:block;max-width:100%;height:auto;background:#fff;\" src=\"images/tryout-tiu11/soal73b.png\" alt=\"Gambar B\">", "<img data-iw=\"120\" style=\"display:block;max-width:100%;height:auto;background:#fff;\" src=\"images/tryout-tiu11/soal73c.png\" alt=\"Gambar C\">", "<img data-iw=\"120\" style=\"display:block;max-width:100%;height:auto;background:#fff;\" src=\"images/tryout-tiu11/soal73d.png\" alt=\"Gambar D\">", "<img data-iw=\"120\" style=\"display:block;max-width:100%;height:auto;background:#fff;\" src=\"images/tryout-tiu11/soal73e.png\" alt=\"Gambar E\">"],
    a: 3,
    pembahasan: "<b>Figural — Analogi Gambar 2</b><br><br><b>Cara Cepat:</b> 180°+180°=0° (kanan), bendera putih, 4 garis bawah → opsi D.<br><br><b>Konsep:</b> Rotasi 180° + warna bendera inversi + garis tepi +1.<br><br><b>Jebakan &amp; Variasi:</b> Lacak satu atribut paling mencolok lebih dulu (warna/arah/jumlah garis) untuk memangkas opsi salah dalam beberapa detik."
  },
  { // No 74
    sub: "Figural (Analogi)", sub2: "",
    q: "Tentukan gambar yang tepat menggantikan tanda (?) sesuai pola pasangan pertama.<br><img data-iw=\"670\" style=\"max-width:100%;border-radius:8px;margin:6px 0;display:block;background:#fff;\" src=\"images/tryout-tiu11/soal74.png\" alt=\"Soal 74\">",
    opt: ["<img data-iw=\"120\" style=\"display:block;max-width:100%;height:auto;background:#fff;\" src=\"images/tryout-tiu11/soal74a.png\" alt=\"Gambar A\">", "<img data-iw=\"120\" style=\"display:block;max-width:100%;height:auto;background:#fff;\" src=\"images/tryout-tiu11/soal74b.png\" alt=\"Gambar B\">", "<img data-iw=\"120\" style=\"display:block;max-width:100%;height:auto;background:#fff;\" src=\"images/tryout-tiu11/soal74c.png\" alt=\"Gambar C\">", "<img data-iw=\"120\" style=\"display:block;max-width:100%;height:auto;background:#fff;\" src=\"images/tryout-tiu11/soal74d.png\" alt=\"Gambar D\">", "<img data-iw=\"120\" style=\"display:block;max-width:100%;height:auto;background:#fff;\" src=\"images/tryout-tiu11/soal74e.png\" alt=\"Gambar E\">"],
    a: 0,
    pembahasan: "<b>Figural — Analogi Gambar 3</b><br><br><b>Cara Cepat:</b> Segi-5 hitam &amp; BR → persegi putih &amp; BL → opsi A.<br><br><b>Konsep:</b> Sisi poligon −1 + warna inversi + penanda sudut +1 CW.<br><br><b>Jebakan &amp; Variasi:</b> Lacak satu atribut paling mencolok lebih dulu (warna/arah/jumlah garis) untuk memangkas opsi salah dalam beberapa detik."
  },
  { // No 75
    sub: "Figural (Analogi)", sub2: "",
    q: "Tentukan gambar yang tepat menggantikan tanda (?) sesuai pola pasangan pertama.<br><img data-iw=\"670\" style=\"max-width:100%;border-radius:8px;margin:6px 0;display:block;background:#fff;\" src=\"images/tryout-tiu11/soal75.png\" alt=\"Soal 75\">",
    opt: ["<img data-iw=\"120\" style=\"display:block;max-width:100%;height:auto;background:#fff;\" src=\"images/tryout-tiu11/soal75a.png\" alt=\"Gambar A\">", "<img data-iw=\"120\" style=\"display:block;max-width:100%;height:auto;background:#fff;\" src=\"images/tryout-tiu11/soal75b.png\" alt=\"Gambar B\">", "<img data-iw=\"120\" style=\"display:block;max-width:100%;height:auto;background:#fff;\" src=\"images/tryout-tiu11/soal75c.png\" alt=\"Gambar C\">", "<img data-iw=\"120\" style=\"display:block;max-width:100%;height:auto;background:#fff;\" src=\"images/tryout-tiu11/soal75d.png\" alt=\"Gambar D\">", "<img data-iw=\"120\" style=\"display:block;max-width:100%;height:auto;background:#fff;\" src=\"images/tryout-tiu11/soal75e.png\" alt=\"Gambar E\">"],
    a: 4,
    pembahasan: "<b>Figural — Analogi Gambar 4</b><br><br><b>Cara Cepat:</b> BR(3 garis) &amp; BL(ketupat putih) → TL(2 garis) &amp; TR(persegi hitam) → opsi E.<br><br><b>Konsep:</b> Pindah kuadran diagonal (+2) + garis −1 + tukar persegi↔ketupat &amp; warna.<br><br><b>Jebakan &amp; Variasi:</b> Lacak satu atribut paling mencolok lebih dulu (warna/arah/jumlah garis) untuk memangkas opsi salah dalam beberapa detik."
  },
  { // No 76
    sub: "Figural (Analogi)", sub2: "",
    q: "Tentukan gambar yang tepat menggantikan tanda (?) sesuai pola pasangan pertama.<br><img data-iw=\"670\" style=\"max-width:100%;border-radius:8px;margin:6px 0;display:block;background:#fff;\" src=\"images/tryout-tiu11/soal76.png\" alt=\"Soal 76\">",
    opt: ["<img data-iw=\"120\" style=\"display:block;max-width:100%;height:auto;background:#fff;\" src=\"images/tryout-tiu11/soal76a.png\" alt=\"Gambar A\">", "<img data-iw=\"120\" style=\"display:block;max-width:100%;height:auto;background:#fff;\" src=\"images/tryout-tiu11/soal76b.png\" alt=\"Gambar B\">", "<img data-iw=\"120\" style=\"display:block;max-width:100%;height:auto;background:#fff;\" src=\"images/tryout-tiu11/soal76c.png\" alt=\"Gambar C\">", "<img data-iw=\"120\" style=\"display:block;max-width:100%;height:auto;background:#fff;\" src=\"images/tryout-tiu11/soal76d.png\" alt=\"Gambar D\">", "<img data-iw=\"120\" style=\"display:block;max-width:100%;height:auto;background:#fff;\" src=\"images/tryout-tiu11/soal76e.png\" alt=\"Gambar E\">"],
    a: 2,
    pembahasan: "<b>Figural — Analogi Gambar 5</b><br><br><b>Cara Cepat:</b> Atas/3 titik/'+' → Bawah/4 titik/'×' → opsi C.<br><br><b>Konsep:</b> Cermin atas–bawah + jumlah titik +1 + pusat berputar 45° (+↔×).<br><br><b>Jebakan &amp; Variasi:</b> Lacak satu atribut paling mencolok lebih dulu (warna/arah/jumlah garis) untuk memangkas opsi salah dalam beberapa detik."
  },
  { // No 77
    sub: "Figural (Analogi)", sub2: "",
    q: "Tentukan gambar yang tepat menggantikan tanda (?) sesuai pola pasangan pertama.<br><img data-iw=\"670\" style=\"max-width:100%;border-radius:8px;margin:6px 0;display:block;background:#fff;\" src=\"images/tryout-tiu11/soal77.png\" alt=\"Soal 77\">",
    opt: ["<img data-iw=\"120\" style=\"display:block;max-width:100%;height:auto;background:#fff;\" src=\"images/tryout-tiu11/soal77a.png\" alt=\"Gambar A\">", "<img data-iw=\"120\" style=\"display:block;max-width:100%;height:auto;background:#fff;\" src=\"images/tryout-tiu11/soal77b.png\" alt=\"Gambar B\">", "<img data-iw=\"120\" style=\"display:block;max-width:100%;height:auto;background:#fff;\" src=\"images/tryout-tiu11/soal77c.png\" alt=\"Gambar C\">", "<img data-iw=\"120\" style=\"display:block;max-width:100%;height:auto;background:#fff;\" src=\"images/tryout-tiu11/soal77d.png\" alt=\"Gambar D\">", "<img data-iw=\"120\" style=\"display:block;max-width:100%;height:auto;background:#fff;\" src=\"images/tryout-tiu11/soal77e.png\" alt=\"Gambar E\">"],
    a: 0,
    pembahasan: "<b>Figural — Analogi Gambar 6</b><br><br><b>Cara Cepat:</b> Ketupat/segitiga, '/', R → Segitiga/ketupat, '\\', L → opsi A.<br><br><b>Konsep:</b> Tukar bangun luar↔dalam + putar garis diagonal (/↔\\) + cermin titik kiri↔kanan.<br><br><b>Jebakan &amp; Variasi:</b> Lacak satu atribut paling mencolok lebih dulu (warna/arah/jumlah garis) untuk memangkas opsi salah dalam beberapa detik."
  },
  { // No 78
    sub: "Figural (Analogi)", sub2: "",
    q: "Tentukan gambar yang tepat menggantikan tanda (?) sesuai pola pasangan pertama.<br><img data-iw=\"670\" style=\"max-width:100%;border-radius:8px;margin:6px 0;display:block;background:#fff;\" src=\"images/tryout-tiu11/soal78.png\" alt=\"Soal 78\">",
    opt: ["<img data-iw=\"120\" style=\"display:block;max-width:100%;height:auto;background:#fff;\" src=\"images/tryout-tiu11/soal78a.png\" alt=\"Gambar A\">", "<img data-iw=\"120\" style=\"display:block;max-width:100%;height:auto;background:#fff;\" src=\"images/tryout-tiu11/soal78b.png\" alt=\"Gambar B\">", "<img data-iw=\"120\" style=\"display:block;max-width:100%;height:auto;background:#fff;\" src=\"images/tryout-tiu11/soal78c.png\" alt=\"Gambar C\">", "<img data-iw=\"120\" style=\"display:block;max-width:100%;height:auto;background:#fff;\" src=\"images/tryout-tiu11/soal78d.png\" alt=\"Gambar D\">", "<img data-iw=\"120\" style=\"display:block;max-width:100%;height:auto;background:#fff;\" src=\"images/tryout-tiu11/soal78e.png\" alt=\"Gambar E\">"],
    a: 0,
    pembahasan: "<b>Figural — Analogi Gambar 7</b><br><br><b>Cara Cepat:</b> 270°+90°=0° (kanan), luar hitam, dalam persegi putih → opsi A.<br><br><b>Konsep:</b> Rotasi 90° CCW + inversi warna + sisi poligon dalam +1.<br><br><b>Jebakan &amp; Variasi:</b> Lacak satu atribut paling mencolok lebih dulu (warna/arah/jumlah garis) untuk memangkas opsi salah dalam beberapa detik."
  },
  { // No 79
    sub: "Figural (Analogi)", sub2: "",
    q: "Tentukan gambar yang tepat menggantikan tanda (?) sesuai pola pasangan pertama.<br><img data-iw=\"670\" style=\"max-width:100%;border-radius:8px;margin:6px 0;display:block;background:#fff;\" src=\"images/tryout-tiu11/soal79.png\" alt=\"Soal 79\">",
    opt: ["<img data-iw=\"120\" style=\"display:block;max-width:100%;height:auto;background:#fff;\" src=\"images/tryout-tiu11/soal79a.png\" alt=\"Gambar A\">", "<img data-iw=\"120\" style=\"display:block;max-width:100%;height:auto;background:#fff;\" src=\"images/tryout-tiu11/soal79b.png\" alt=\"Gambar B\">", "<img data-iw=\"120\" style=\"display:block;max-width:100%;height:auto;background:#fff;\" src=\"images/tryout-tiu11/soal79c.png\" alt=\"Gambar C\">", "<img data-iw=\"120\" style=\"display:block;max-width:100%;height:auto;background:#fff;\" src=\"images/tryout-tiu11/soal79d.png\" alt=\"Gambar D\">", "<img data-iw=\"120\" style=\"display:block;max-width:100%;height:auto;background:#fff;\" src=\"images/tryout-tiu11/soal79e.png\" alt=\"Gambar E\">"],
    a: 3,
    pembahasan: "<b>Figural — Analogi Gambar 8</b><br><br><b>Cara Cepat:</b> 90°→270° (bawah), bendera hitam, 2 garis → opsi D.<br><br><b>Konsep:</b> Rotasi 180° + warna bendera inversi + garis tepi +1.<br><br><b>Jebakan &amp; Variasi:</b> Lacak satu atribut paling mencolok lebih dulu (warna/arah/jumlah garis) untuk memangkas opsi salah dalam beberapa detik."
  },
  { // No 80
    sub: "Figural (Analogi)", sub2: "",
    q: "Tentukan gambar yang tepat menggantikan tanda (?) sesuai pola pasangan pertama.<br><img data-iw=\"670\" style=\"max-width:100%;border-radius:8px;margin:6px 0;display:block;background:#fff;\" src=\"images/tryout-tiu11/soal80.png\" alt=\"Soal 80\">",
    opt: ["<img data-iw=\"120\" style=\"display:block;max-width:100%;height:auto;background:#fff;\" src=\"images/tryout-tiu11/soal80a.png\" alt=\"Gambar A\">", "<img data-iw=\"120\" style=\"display:block;max-width:100%;height:auto;background:#fff;\" src=\"images/tryout-tiu11/soal80b.png\" alt=\"Gambar B\">", "<img data-iw=\"120\" style=\"display:block;max-width:100%;height:auto;background:#fff;\" src=\"images/tryout-tiu11/soal80c.png\" alt=\"Gambar C\">", "<img data-iw=\"120\" style=\"display:block;max-width:100%;height:auto;background:#fff;\" src=\"images/tryout-tiu11/soal80d.png\" alt=\"Gambar D\">", "<img data-iw=\"120\" style=\"display:block;max-width:100%;height:auto;background:#fff;\" src=\"images/tryout-tiu11/soal80e.png\" alt=\"Gambar E\">"],
    a: 1,
    pembahasan: "<b>Figural — Analogi Gambar 9</b><br><br><b>Cara Cepat:</b> Segi-5 putih &amp; TR → segi-6 hitam &amp; TL → opsi B.<br><br><b>Konsep:</b> Sisi poligon +1 + warna inversi + penanda sudut −1 CCW.<br><br><b>Jebakan &amp; Variasi:</b> Lacak satu atribut paling mencolok lebih dulu (warna/arah/jumlah garis) untuk memangkas opsi salah dalam beberapa detik."
  },
  { // No 81
    sub: "Figural (Serial)", sub2: "",
    q: "Tentukan gambar kelima yang melanjutkan pola perubahan bertahap.<br><img data-iw=\"670\" style=\"max-width:100%;border-radius:8px;margin:6px 0;display:block;background:#fff;\" src=\"images/tryout-tiu11/soal81.png\" alt=\"Soal 81\">",
    opt: ["<img data-iw=\"120\" style=\"display:block;max-width:100%;height:auto;background:#fff;\" src=\"images/tryout-tiu11/soal81a.png\" alt=\"Gambar A\">", "<img data-iw=\"120\" style=\"display:block;max-width:100%;height:auto;background:#fff;\" src=\"images/tryout-tiu11/soal81b.png\" alt=\"Gambar B\">", "<img data-iw=\"120\" style=\"display:block;max-width:100%;height:auto;background:#fff;\" src=\"images/tryout-tiu11/soal81c.png\" alt=\"Gambar C\">", "<img data-iw=\"120\" style=\"display:block;max-width:100%;height:auto;background:#fff;\" src=\"images/tryout-tiu11/soal81d.png\" alt=\"Gambar D\">", "<img data-iw=\"120\" style=\"display:block;max-width:100%;height:auto;background:#fff;\" src=\"images/tryout-tiu11/soal81e.png\" alt=\"Gambar E\">"],
    a: 2,
    pembahasan: "<b>Figural — Serial Gambar 1</b><br><br><b>Cara Cepat:</b> Langkah 5: segi-7, panah atas, titik TL hitam → opsi C.<br><br><b>Konsep:</b> Sisi +1, panah +90° CW, titik sudut −1 CCW bergantian hitam/putih.<br><br><b>Jebakan &amp; Variasi:</b> Lacak satu atribut paling mencolok lebih dulu (warna/arah/jumlah garis) untuk memangkas opsi salah dalam beberapa detik."
  },
  { // No 82
    sub: "Figural (Serial)", sub2: "",
    q: "Tentukan gambar kelima yang melanjutkan pola perubahan bertahap.<br><img data-iw=\"670\" style=\"max-width:100%;border-radius:8px;margin:6px 0;display:block;background:#fff;\" src=\"images/tryout-tiu11/soal82.png\" alt=\"Soal 82\">",
    opt: ["<img data-iw=\"120\" style=\"display:block;max-width:100%;height:auto;background:#fff;\" src=\"images/tryout-tiu11/soal82a.png\" alt=\"Gambar A\">", "<img data-iw=\"120\" style=\"display:block;max-width:100%;height:auto;background:#fff;\" src=\"images/tryout-tiu11/soal82b.png\" alt=\"Gambar B\">", "<img data-iw=\"120\" style=\"display:block;max-width:100%;height:auto;background:#fff;\" src=\"images/tryout-tiu11/soal82c.png\" alt=\"Gambar C\">", "<img data-iw=\"120\" style=\"display:block;max-width:100%;height:auto;background:#fff;\" src=\"images/tryout-tiu11/soal82d.png\" alt=\"Gambar D\">", "<img data-iw=\"120\" style=\"display:block;max-width:100%;height:auto;background:#fff;\" src=\"images/tryout-tiu11/soal82e.png\" alt=\"Gambar E\">"],
    a: 1,
    pembahasan: "<b>Figural — Serial Gambar 2</b><br><br><b>Cara Cepat:</b> Langkah 5: atas, kiri, tengah arsir miring → opsi B.<br><br><b>Konsep:</b> Panah panjang +90° CW, jarum titik +45° CCW, tengah siklus 3.<br><br><b>Jebakan &amp; Variasi:</b> Lacak satu atribut paling mencolok lebih dulu (warna/arah/jumlah garis) untuk memangkas opsi salah dalam beberapa detik."
  },
  { // No 83
    sub: "Figural (Serial)", sub2: "",
    q: "Tentukan gambar kelima yang melanjutkan pola perubahan bertahap.<br><img data-iw=\"670\" style=\"max-width:100%;border-radius:8px;margin:6px 0;display:block;background:#fff;\" src=\"images/tryout-tiu11/soal83.png\" alt=\"Soal 83\">",
    opt: ["<img data-iw=\"120\" style=\"display:block;max-width:100%;height:auto;background:#fff;\" src=\"images/tryout-tiu11/soal83a.png\" alt=\"Gambar A\">", "<img data-iw=\"120\" style=\"display:block;max-width:100%;height:auto;background:#fff;\" src=\"images/tryout-tiu11/soal83b.png\" alt=\"Gambar B\">", "<img data-iw=\"120\" style=\"display:block;max-width:100%;height:auto;background:#fff;\" src=\"images/tryout-tiu11/soal83c.png\" alt=\"Gambar C\">", "<img data-iw=\"120\" style=\"display:block;max-width:100%;height:auto;background:#fff;\" src=\"images/tryout-tiu11/soal83d.png\" alt=\"Gambar D\">", "<img data-iw=\"120\" style=\"display:block;max-width:100%;height:auto;background:#fff;\" src=\"images/tryout-tiu11/soal83e.png\" alt=\"Gambar E\">"],
    a: 4,
    pembahasan: "<b>Figural — Serial Gambar 3</b><br><br><b>Cara Cepat:</b> Langkah 5: titik bawah, segitiga atas, pusat hitam → opsi E.<br><br><b>Konsep:</b> Titik luar +45° CW, segitiga dalam +90° CCW, pusat H/P bergantian.<br><br><b>Jebakan &amp; Variasi:</b> Lacak satu atribut paling mencolok lebih dulu (warna/arah/jumlah garis) untuk memangkas opsi salah dalam beberapa detik."
  },
  { // No 84
    sub: "Figural (Serial)", sub2: "",
    q: "Tentukan gambar kelima yang melanjutkan pola perubahan bertahap.<br><img data-iw=\"670\" style=\"max-width:100%;border-radius:8px;margin:6px 0;display:block;background:#fff;\" src=\"images/tryout-tiu11/soal84.png\" alt=\"Soal 84\">",
    opt: ["<img data-iw=\"120\" style=\"display:block;max-width:100%;height:auto;background:#fff;\" src=\"images/tryout-tiu11/soal84a.png\" alt=\"Gambar A\">", "<img data-iw=\"120\" style=\"display:block;max-width:100%;height:auto;background:#fff;\" src=\"images/tryout-tiu11/soal84b.png\" alt=\"Gambar B\">", "<img data-iw=\"120\" style=\"display:block;max-width:100%;height:auto;background:#fff;\" src=\"images/tryout-tiu11/soal84c.png\" alt=\"Gambar C\">", "<img data-iw=\"120\" style=\"display:block;max-width:100%;height:auto;background:#fff;\" src=\"images/tryout-tiu11/soal84d.png\" alt=\"Gambar D\">", "<img data-iw=\"120\" style=\"display:block;max-width:100%;height:auto;background:#fff;\" src=\"images/tryout-tiu11/soal84e.png\" alt=\"Gambar E\">"],
    a: 3,
    pembahasan: "<b>Figural — Serial Gambar 4</b><br><br><b>Cara Cepat:</b> Langkah 5: 6 jari-jari, panah kanan, sudut TL → opsi D.<br><br><b>Konsep:</b> Jari-jari +1, panah tebal +90° CCW, lingkaran sudut +1 CW.<br><br><b>Jebakan &amp; Variasi:</b> Lacak satu atribut paling mencolok lebih dulu (warna/arah/jumlah garis) untuk memangkas opsi salah dalam beberapa detik."
  },
  { // No 85
    sub: "Figural (Serial)", sub2: "",
    q: "Tentukan gambar kelima yang melanjutkan pola perubahan bertahap.<br><img data-iw=\"670\" style=\"max-width:100%;border-radius:8px;margin:6px 0;display:block;background:#fff;\" src=\"images/tryout-tiu11/soal85.png\" alt=\"Soal 85\">",
    opt: ["<img data-iw=\"120\" style=\"display:block;max-width:100%;height:auto;background:#fff;\" src=\"images/tryout-tiu11/soal85a.png\" alt=\"Gambar A\">", "<img data-iw=\"120\" style=\"display:block;max-width:100%;height:auto;background:#fff;\" src=\"images/tryout-tiu11/soal85b.png\" alt=\"Gambar B\">", "<img data-iw=\"120\" style=\"display:block;max-width:100%;height:auto;background:#fff;\" src=\"images/tryout-tiu11/soal85c.png\" alt=\"Gambar C\">", "<img data-iw=\"120\" style=\"display:block;max-width:100%;height:auto;background:#fff;\" src=\"images/tryout-tiu11/soal85d.png\" alt=\"Gambar D\">", "<img data-iw=\"120\" style=\"display:block;max-width:100%;height:auto;background:#fff;\" src=\"images/tryout-tiu11/soal85e.png\" alt=\"Gambar E\">"],
    a: 0,
    pembahasan: "<b>Figural — Serial Gambar 5</b><br><br><b>Cara Cepat:</b> Langkah 5: arsir TL, titik BR, simbol '+' → opsi A.<br><br><b>Konsep:</b> Arsir +1 CW, titik di seberang diagonal, simbol +/× bergantian.<br><br><b>Jebakan &amp; Variasi:</b> Lacak satu atribut paling mencolok lebih dulu (warna/arah/jumlah garis) untuk memangkas opsi salah dalam beberapa detik."
  },
  { // No 86
    sub: "Figural (Serial)", sub2: "",
    q: "Tentukan gambar kelima yang melanjutkan pola perubahan bertahap.<br><img data-iw=\"670\" style=\"max-width:100%;border-radius:8px;margin:6px 0;display:block;background:#fff;\" src=\"images/tryout-tiu11/soal86.png\" alt=\"Soal 86\">",
    opt: ["<img data-iw=\"120\" style=\"display:block;max-width:100%;height:auto;background:#fff;\" src=\"images/tryout-tiu11/soal86a.png\" alt=\"Gambar A\">", "<img data-iw=\"120\" style=\"display:block;max-width:100%;height:auto;background:#fff;\" src=\"images/tryout-tiu11/soal86b.png\" alt=\"Gambar B\">", "<img data-iw=\"120\" style=\"display:block;max-width:100%;height:auto;background:#fff;\" src=\"images/tryout-tiu11/soal86c.png\" alt=\"Gambar C\">", "<img data-iw=\"120\" style=\"display:block;max-width:100%;height:auto;background:#fff;\" src=\"images/tryout-tiu11/soal86d.png\" alt=\"Gambar D\">", "<img data-iw=\"120\" style=\"display:block;max-width:100%;height:auto;background:#fff;\" src=\"images/tryout-tiu11/soal86e.png\" alt=\"Gambar E\">"],
    a: 1,
    pembahasan: "<b>Figural — Serial Gambar 6</b><br><br><b>Cara Cepat:</b> Langkah 5: titik di tengah atas, segitiga di pojok kiri atas, batang di atas → B.<br><br><b>Konsep:</b> Titik hitam bergeser 2 petak tepi searah jarum jam, segitiga bergerak bolak-balik di diagonal, dan batang bergantian atas/bawah.<br><br><b>Jebakan &amp; Variasi:</b> Lacak satu atribut paling mencolok lebih dulu (warna/arah/jumlah garis) untuk memangkas opsi salah dalam beberapa detik."
  },
  { // No 87
    sub: "Figural (Serial)", sub2: "",
    q: "Tentukan gambar kelima yang melanjutkan pola perubahan bertahap.<br><img data-iw=\"670\" style=\"max-width:100%;border-radius:8px;margin:6px 0;display:block;background:#fff;\" src=\"images/tryout-tiu11/soal87.png\" alt=\"Soal 87\">",
    opt: ["<img data-iw=\"120\" style=\"display:block;max-width:100%;height:auto;background:#fff;\" src=\"images/tryout-tiu11/soal87a.png\" alt=\"Gambar A\">", "<img data-iw=\"120\" style=\"display:block;max-width:100%;height:auto;background:#fff;\" src=\"images/tryout-tiu11/soal87b.png\" alt=\"Gambar B\">", "<img data-iw=\"120\" style=\"display:block;max-width:100%;height:auto;background:#fff;\" src=\"images/tryout-tiu11/soal87c.png\" alt=\"Gambar C\">", "<img data-iw=\"120\" style=\"display:block;max-width:100%;height:auto;background:#fff;\" src=\"images/tryout-tiu11/soal87d.png\" alt=\"Gambar D\">", "<img data-iw=\"120\" style=\"display:block;max-width:100%;height:auto;background:#fff;\" src=\"images/tryout-tiu11/soal87e.png\" alt=\"Gambar E\">"],
    a: 4,
    pembahasan: "<b>Figural — Serial Gambar 7</b><br><br><b>Cara Cepat:</b> Langkah 5: segi-8, panah kanan, titik TR putih → opsi E.<br><br><b>Konsep:</b> Sisi +1, panah +90° CCW, titik sudut +1 CW bergantian P/H.<br><br><b>Jebakan &amp; Variasi:</b> Lacak satu atribut paling mencolok lebih dulu (warna/arah/jumlah garis) untuk memangkas opsi salah dalam beberapa detik."
  },
  { // No 88
    sub: "Figural (Serial)", sub2: "",
    q: "Tentukan gambar kelima yang melanjutkan pola perubahan bertahap.<br><img data-iw=\"670\" style=\"max-width:100%;border-radius:8px;margin:6px 0;display:block;background:#fff;\" src=\"images/tryout-tiu11/soal88.png\" alt=\"Soal 88\">",
    opt: ["<img data-iw=\"120\" style=\"display:block;max-width:100%;height:auto;background:#fff;\" src=\"images/tryout-tiu11/soal88a.png\" alt=\"Gambar A\">", "<img data-iw=\"120\" style=\"display:block;max-width:100%;height:auto;background:#fff;\" src=\"images/tryout-tiu11/soal88b.png\" alt=\"Gambar B\">", "<img data-iw=\"120\" style=\"display:block;max-width:100%;height:auto;background:#fff;\" src=\"images/tryout-tiu11/soal88c.png\" alt=\"Gambar C\">", "<img data-iw=\"120\" style=\"display:block;max-width:100%;height:auto;background:#fff;\" src=\"images/tryout-tiu11/soal88d.png\" alt=\"Gambar D\">", "<img data-iw=\"120\" style=\"display:block;max-width:100%;height:auto;background:#fff;\" src=\"images/tryout-tiu11/soal88e.png\" alt=\"Gambar E\">"],
    a: 2,
    pembahasan: "<b>Figural — Serial Gambar 8</b><br><br><b>Cara Cepat:</b> Langkah 5: kanan, bawah, tengah putih → opsi C.<br><br><b>Konsep:</b> Panah panjang +90° CCW, jarum titik +45° CW, tengah siklus 3.<br><br><b>Jebakan &amp; Variasi:</b> Lacak satu atribut paling mencolok lebih dulu (warna/arah/jumlah garis) untuk memangkas opsi salah dalam beberapa detik."
  },
  { // No 89
    sub: "Figural (Serial)", sub2: "",
    q: "Tentukan gambar kelima yang melanjutkan pola perubahan bertahap.<br><img data-iw=\"670\" style=\"max-width:100%;border-radius:8px;margin:6px 0;display:block;background:#fff;\" src=\"images/tryout-tiu11/soal89.png\" alt=\"Soal 89\">",
    opt: ["<img data-iw=\"120\" style=\"display:block;max-width:100%;height:auto;background:#fff;\" src=\"images/tryout-tiu11/soal89a.png\" alt=\"Gambar A\">", "<img data-iw=\"120\" style=\"display:block;max-width:100%;height:auto;background:#fff;\" src=\"images/tryout-tiu11/soal89b.png\" alt=\"Gambar B\">", "<img data-iw=\"120\" style=\"display:block;max-width:100%;height:auto;background:#fff;\" src=\"images/tryout-tiu11/soal89c.png\" alt=\"Gambar C\">", "<img data-iw=\"120\" style=\"display:block;max-width:100%;height:auto;background:#fff;\" src=\"images/tryout-tiu11/soal89d.png\" alt=\"Gambar D\">", "<img data-iw=\"120\" style=\"display:block;max-width:100%;height:auto;background:#fff;\" src=\"images/tryout-tiu11/soal89e.png\" alt=\"Gambar E\">"],
    a: 3,
    pembahasan: "<b>Figural — Serial Gambar 9</b><br><br><b>Cara Cepat:</b> Langkah 5: arsir TR, titik BL, simbol '×' → opsi D.<br><br><b>Konsep:</b> Arsir +1 CW, titik di seberang diagonal, simbol ×/+ bergantian.<br><br><b>Jebakan &amp; Variasi:</b> Lacak satu atribut paling mencolok lebih dulu (warna/arah/jumlah garis) untuk memangkas opsi salah dalam beberapa detik."
  },
  { // No 90
    sub: "Figural (Matriks)", sub2: "",
    q: "Tentukan gambar pada petak (?) berdasarkan pola setiap baris dan kolom.<br><img data-iw=\"340\" style=\"max-width:100%;border-radius:8px;margin:6px 0;display:block;background:#fff;\" src=\"images/tryout-tiu11/soal90.png\" alt=\"Soal 90\">",
    opt: ["<img data-iw=\"120\" style=\"display:block;max-width:100%;height:auto;background:#fff;\" src=\"images/tryout-tiu11/soal90a.png\" alt=\"Gambar A\">", "<img data-iw=\"120\" style=\"display:block;max-width:100%;height:auto;background:#fff;\" src=\"images/tryout-tiu11/soal90b.png\" alt=\"Gambar B\">", "<img data-iw=\"120\" style=\"display:block;max-width:100%;height:auto;background:#fff;\" src=\"images/tryout-tiu11/soal90c.png\" alt=\"Gambar C\">", "<img data-iw=\"120\" style=\"display:block;max-width:100%;height:auto;background:#fff;\" src=\"images/tryout-tiu11/soal90d.png\" alt=\"Gambar D\">", "<img data-iw=\"120\" style=\"display:block;max-width:100%;height:auto;background:#fff;\" src=\"images/tryout-tiu11/soal90e.png\" alt=\"Gambar E\">"],
    a: 0,
    pembahasan: "<b>Figural — Matriks 3×3 1</b><br><br><b>Cara Cepat:</b> Baris 3: tersisa garis bawah, garis kiri, dan garis tegak tengah → A.<br><br><b>Konsep:</b> XOR: kotak ketiga hanya memuat garis yang ada di salah satu dari dua kotak pertama (bukan keduanya).<br><br><b>Jebakan &amp; Variasi:</b> Lacak satu atribut paling mencolok lebih dulu (warna/arah/jumlah garis) untuk memangkas opsi salah dalam beberapa detik."
  },
  { // No 91
    sub: "Figural (Matriks)", sub2: "",
    q: "Tentukan gambar pada petak (?) berdasarkan pola setiap baris dan kolom.<br><img data-iw=\"340\" style=\"max-width:100%;border-radius:8px;margin:6px 0;display:block;background:#fff;\" src=\"images/tryout-tiu11/soal91.png\" alt=\"Soal 91\">",
    opt: ["<img data-iw=\"120\" style=\"display:block;max-width:100%;height:auto;background:#fff;\" src=\"images/tryout-tiu11/soal91a.png\" alt=\"Gambar A\">", "<img data-iw=\"120\" style=\"display:block;max-width:100%;height:auto;background:#fff;\" src=\"images/tryout-tiu11/soal91b.png\" alt=\"Gambar B\">", "<img data-iw=\"120\" style=\"display:block;max-width:100%;height:auto;background:#fff;\" src=\"images/tryout-tiu11/soal91c.png\" alt=\"Gambar C\">", "<img data-iw=\"120\" style=\"display:block;max-width:100%;height:auto;background:#fff;\" src=\"images/tryout-tiu11/soal91d.png\" alt=\"Gambar D\">", "<img data-iw=\"120\" style=\"display:block;max-width:100%;height:auto;background:#fff;\" src=\"images/tryout-tiu11/soal91e.png\" alt=\"Gambar E\">"],
    a: 3,
    pembahasan: "<b>Figural — Matriks 3×3 2</b><br><br><b>Cara Cepat:</b> Baris 3: garis sama = bawah, kiri, dan diagonal '\\' → D.<br><br><b>Konsep:</b> Irisan (AND): kotak ketiga hanya memuat garis yang ada di kotak pertama dan kedua.<br><br><b>Jebakan &amp; Variasi:</b> Lacak satu atribut paling mencolok lebih dulu (warna/arah/jumlah garis) untuk memangkas opsi salah dalam beberapa detik."
  },
  { // No 92
    sub: "Figural (Matriks)", sub2: "",
    q: "Tentukan gambar pada petak (?) berdasarkan pola setiap baris dan kolom.<br><img data-iw=\"340\" style=\"max-width:100%;border-radius:8px;margin:6px 0;display:block;background:#fff;\" src=\"images/tryout-tiu11/soal92.png\" alt=\"Soal 92\">",
    opt: ["<img data-iw=\"120\" style=\"display:block;max-width:100%;height:auto;background:#fff;\" src=\"images/tryout-tiu11/soal92a.png\" alt=\"Gambar A\">", "<img data-iw=\"120\" style=\"display:block;max-width:100%;height:auto;background:#fff;\" src=\"images/tryout-tiu11/soal92b.png\" alt=\"Gambar B\">", "<img data-iw=\"120\" style=\"display:block;max-width:100%;height:auto;background:#fff;\" src=\"images/tryout-tiu11/soal92c.png\" alt=\"Gambar C\">", "<img data-iw=\"120\" style=\"display:block;max-width:100%;height:auto;background:#fff;\" src=\"images/tryout-tiu11/soal92d.png\" alt=\"Gambar D\">", "<img data-iw=\"120\" style=\"display:block;max-width:100%;height:auto;background:#fff;\" src=\"images/tryout-tiu11/soal92e.png\" alt=\"Gambar E\">"],
    a: 1,
    pembahasan: "<b>Figural — Matriks 3×3 3</b><br><br><b>Cara Cepat:</b> Baris 3: atas, bawah, kiri, kanan, dan garis tegak tengah → B.<br><br><b>Konsep:</b> Gabungan (OR): kotak ketiga memuat semua garis dari kotak pertama dan kedua.<br><br><b>Jebakan &amp; Variasi:</b> Lacak satu atribut paling mencolok lebih dulu (warna/arah/jumlah garis) untuk memangkas opsi salah dalam beberapa detik."
  },
  { // No 93
    sub: "Figural (Matriks)", sub2: "",
    q: "Tentukan gambar pada petak (?) berdasarkan pola setiap baris dan kolom.<br><img data-iw=\"340\" style=\"max-width:100%;border-radius:8px;margin:6px 0;display:block;background:#fff;\" src=\"images/tryout-tiu11/soal93.png\" alt=\"Soal 93\">",
    opt: ["<img data-iw=\"120\" style=\"display:block;max-width:100%;height:auto;background:#fff;\" src=\"images/tryout-tiu11/soal93a.png\" alt=\"Gambar A\">", "<img data-iw=\"120\" style=\"display:block;max-width:100%;height:auto;background:#fff;\" src=\"images/tryout-tiu11/soal93b.png\" alt=\"Gambar B\">", "<img data-iw=\"120\" style=\"display:block;max-width:100%;height:auto;background:#fff;\" src=\"images/tryout-tiu11/soal93c.png\" alt=\"Gambar C\">", "<img data-iw=\"120\" style=\"display:block;max-width:100%;height:auto;background:#fff;\" src=\"images/tryout-tiu11/soal93d.png\" alt=\"Gambar D\">", "<img data-iw=\"120\" style=\"display:block;max-width:100%;height:auto;background:#fff;\" src=\"images/tryout-tiu11/soal93e.png\" alt=\"Gambar E\">"],
    a: 4,
    pembahasan: "<b>Figural — Matriks 3×3 4</b><br><br><b>Cara Cepat:</b> Baris 3: tersisa garis bawah, kiri, dan diagonal '/' → E.<br><br><b>Konsep:</b> Pengurangan: garis kotak pertama dikurangi garis yang ada di kotak kedua.<br><br><b>Jebakan &amp; Variasi:</b> Lacak satu atribut paling mencolok lebih dulu (warna/arah/jumlah garis) untuk memangkas opsi salah dalam beberapa detik."
  },
  { // No 94
    sub: "Figural (Matriks)", sub2: "",
    q: "Tentukan gambar pada petak (?) berdasarkan pola setiap baris dan kolom.<br><img data-iw=\"340\" style=\"max-width:100%;border-radius:8px;margin:6px 0;display:block;background:#fff;\" src=\"images/tryout-tiu11/soal94.png\" alt=\"Soal 94\">",
    opt: ["<img data-iw=\"120\" style=\"display:block;max-width:100%;height:auto;background:#fff;\" src=\"images/tryout-tiu11/soal94a.png\" alt=\"Gambar A\">", "<img data-iw=\"120\" style=\"display:block;max-width:100%;height:auto;background:#fff;\" src=\"images/tryout-tiu11/soal94b.png\" alt=\"Gambar B\">", "<img data-iw=\"120\" style=\"display:block;max-width:100%;height:auto;background:#fff;\" src=\"images/tryout-tiu11/soal94c.png\" alt=\"Gambar C\">", "<img data-iw=\"120\" style=\"display:block;max-width:100%;height:auto;background:#fff;\" src=\"images/tryout-tiu11/soal94d.png\" alt=\"Gambar D\">", "<img data-iw=\"120\" style=\"display:block;max-width:100%;height:auto;background:#fff;\" src=\"images/tryout-tiu11/soal94e.png\" alt=\"Gambar E\">"],
    a: 2,
    pembahasan: "<b>Figural — Matriks 3×3 5</b><br><br><b>Cara Cepat:</b> Baris 3: tersisa juring kanan atas, kiri bawah, dan kanan bawah → C.<br><br><b>Konsep:</b> Pengurangan juring: juring hitam lingkaran pertama dikurangi juring hitam lingkaran kedua.<br><br><b>Jebakan &amp; Variasi:</b> Lacak satu atribut paling mencolok lebih dulu (warna/arah/jumlah garis) untuk memangkas opsi salah dalam beberapa detik."
  },
  { // No 95
    sub: "Figural (Matriks)", sub2: "",
    q: "Tentukan gambar pada petak (?) berdasarkan pola setiap baris dan kolom.<br><img data-iw=\"340\" style=\"max-width:100%;border-radius:8px;margin:6px 0;display:block;background:#fff;\" src=\"images/tryout-tiu11/soal95.png\" alt=\"Soal 95\">",
    opt: ["<img data-iw=\"120\" style=\"display:block;max-width:100%;height:auto;background:#fff;\" src=\"images/tryout-tiu11/soal95a.png\" alt=\"Gambar A\">", "<img data-iw=\"120\" style=\"display:block;max-width:100%;height:auto;background:#fff;\" src=\"images/tryout-tiu11/soal95b.png\" alt=\"Gambar B\">", "<img data-iw=\"120\" style=\"display:block;max-width:100%;height:auto;background:#fff;\" src=\"images/tryout-tiu11/soal95c.png\" alt=\"Gambar C\">", "<img data-iw=\"120\" style=\"display:block;max-width:100%;height:auto;background:#fff;\" src=\"images/tryout-tiu11/soal95d.png\" alt=\"Gambar D\">", "<img data-iw=\"120\" style=\"display:block;max-width:100%;height:auto;background:#fff;\" src=\"images/tryout-tiu11/soal95e.png\" alt=\"Gambar E\">"],
    a: 0,
    pembahasan: "<b>Figural — Matriks 3×3 6</b><br><br><b>Cara Cepat:</b> Baris 3: |4−2|=2 batang, 2+4=6 titik → opsi A.<br><br><b>Konsep:</b> Batang K3 = |K1−K2| dan Titik K3 = K1+K2.<br><br><b>Jebakan &amp; Variasi:</b> Lacak satu atribut paling mencolok lebih dulu (warna/arah/jumlah garis) untuk memangkas opsi salah dalam beberapa detik."
  },
  { // No 96
    sub: "Figural (Matriks)", sub2: "",
    q: "Tentukan gambar pada petak (?) berdasarkan pola setiap baris dan kolom.<br><img data-iw=\"340\" style=\"max-width:100%;border-radius:8px;margin:6px 0;display:block;background:#fff;\" src=\"images/tryout-tiu11/soal96.png\" alt=\"Soal 96\">",
    opt: ["<img data-iw=\"120\" style=\"display:block;max-width:100%;height:auto;background:#fff;\" src=\"images/tryout-tiu11/soal96a.png\" alt=\"Gambar A\">", "<img data-iw=\"120\" style=\"display:block;max-width:100%;height:auto;background:#fff;\" src=\"images/tryout-tiu11/soal96b.png\" alt=\"Gambar B\">", "<img data-iw=\"120\" style=\"display:block;max-width:100%;height:auto;background:#fff;\" src=\"images/tryout-tiu11/soal96c.png\" alt=\"Gambar C\">", "<img data-iw=\"120\" style=\"display:block;max-width:100%;height:auto;background:#fff;\" src=\"images/tryout-tiu11/soal96d.png\" alt=\"Gambar D\">", "<img data-iw=\"120\" style=\"display:block;max-width:100%;height:auto;background:#fff;\" src=\"images/tryout-tiu11/soal96e.png\" alt=\"Gambar E\">"],
    a: 3,
    pembahasan: "<b>Figural — Matriks 3×3 7</b><br><br><b>Cara Cepat:</b> Baris 3: 5+3−3=5 (ganjil → segilima putih) → opsi D.<br><br><b>Konsep:</b> Sisi K3 = K1 + K2 − 3; genap = hitam, ganjil = putih.<br><br><b>Jebakan &amp; Variasi:</b> Lacak satu atribut paling mencolok lebih dulu (warna/arah/jumlah garis) untuk memangkas opsi salah dalam beberapa detik."
  },
  { // No 97
    sub: "Figural (Matriks)", sub2: "",
    q: "Tentukan gambar pada petak (?) berdasarkan pola setiap baris dan kolom.<br><img data-iw=\"340\" style=\"max-width:100%;border-radius:8px;margin:6px 0;display:block;background:#fff;\" src=\"images/tryout-tiu11/soal97.png\" alt=\"Soal 97\">",
    opt: ["<img data-iw=\"120\" style=\"display:block;max-width:100%;height:auto;background:#fff;\" src=\"images/tryout-tiu11/soal97a.png\" alt=\"Gambar A\">", "<img data-iw=\"120\" style=\"display:block;max-width:100%;height:auto;background:#fff;\" src=\"images/tryout-tiu11/soal97b.png\" alt=\"Gambar B\">", "<img data-iw=\"120\" style=\"display:block;max-width:100%;height:auto;background:#fff;\" src=\"images/tryout-tiu11/soal97c.png\" alt=\"Gambar C\">", "<img data-iw=\"120\" style=\"display:block;max-width:100%;height:auto;background:#fff;\" src=\"images/tryout-tiu11/soal97d.png\" alt=\"Gambar D\">", "<img data-iw=\"120\" style=\"display:block;max-width:100%;height:auto;background:#fff;\" src=\"images/tryout-tiu11/soal97e.png\" alt=\"Gambar E\">"],
    a: 1,
    pembahasan: "<b>Figural — Matriks 3×3 8</b><br><br><b>Cara Cepat:</b> Baris 3 kurang: persegi, putih, panah atas → opsi B.<br><br><b>Konsep:</b> Latin Square 3 atribut (bingkai, isi, arah panah).<br><br><b>Jebakan &amp; Variasi:</b> Lacak satu atribut paling mencolok lebih dulu (warna/arah/jumlah garis) untuk memangkas opsi salah dalam beberapa detik."
  },
  { // No 98
    sub: "Figural (Matriks)", sub2: "",
    q: "Tentukan gambar pada petak (?) berdasarkan pola setiap baris dan kolom.<br><img data-iw=\"340\" style=\"max-width:100%;border-radius:8px;margin:6px 0;display:block;background:#fff;\" src=\"images/tryout-tiu11/soal98.png\" alt=\"Soal 98\">",
    opt: ["<img data-iw=\"120\" style=\"display:block;max-width:100%;height:auto;background:#fff;\" src=\"images/tryout-tiu11/soal98a.png\" alt=\"Gambar A\">", "<img data-iw=\"120\" style=\"display:block;max-width:100%;height:auto;background:#fff;\" src=\"images/tryout-tiu11/soal98b.png\" alt=\"Gambar B\">", "<img data-iw=\"120\" style=\"display:block;max-width:100%;height:auto;background:#fff;\" src=\"images/tryout-tiu11/soal98c.png\" alt=\"Gambar C\">", "<img data-iw=\"120\" style=\"display:block;max-width:100%;height:auto;background:#fff;\" src=\"images/tryout-tiu11/soal98d.png\" alt=\"Gambar D\">", "<img data-iw=\"120\" style=\"display:block;max-width:100%;height:auto;background:#fff;\" src=\"images/tryout-tiu11/soal98e.png\" alt=\"Gambar E\">"],
    a: 4,
    pembahasan: "<b>Figural — Matriks 3×3 9</b><br><br><b>Cara Cepat:</b> Sel (3,3) identik dengan (1,1): L 0°, titik TL, putih → opsi E.<br><br><b>Konsep:</b> Kanan: L −90° &amp; titik +1 CW; Bawah: L +90° &amp; titik −1 CCW; warna catur.<br><br><b>Jebakan &amp; Variasi:</b> Lacak satu atribut paling mencolok lebih dulu (warna/arah/jumlah garis) untuk memangkas opsi salah dalam beberapa detik."
  },
  { // No 99
    sub: "Figural (Matriks)", sub2: "",
    q: "Tentukan gambar pada petak (?) berdasarkan pola setiap baris dan kolom.<br><img data-iw=\"340\" style=\"max-width:100%;border-radius:8px;margin:6px 0;display:block;background:#fff;\" src=\"images/tryout-tiu11/soal99.png\" alt=\"Soal 99\">",
    opt: ["<img data-iw=\"120\" style=\"display:block;max-width:100%;height:auto;background:#fff;\" src=\"images/tryout-tiu11/soal99a.png\" alt=\"Gambar A\">", "<img data-iw=\"120\" style=\"display:block;max-width:100%;height:auto;background:#fff;\" src=\"images/tryout-tiu11/soal99b.png\" alt=\"Gambar B\">", "<img data-iw=\"120\" style=\"display:block;max-width:100%;height:auto;background:#fff;\" src=\"images/tryout-tiu11/soal99c.png\" alt=\"Gambar C\">", "<img data-iw=\"120\" style=\"display:block;max-width:100%;height:auto;background:#fff;\" src=\"images/tryout-tiu11/soal99d.png\" alt=\"Gambar D\">", "<img data-iw=\"120\" style=\"display:block;max-width:100%;height:auto;background:#fff;\" src=\"images/tryout-tiu11/soal99e.png\" alt=\"Gambar E\">"],
    a: 2,
    pembahasan: "<b>Figural — Matriks 3×3 10</b><br><br><b>Cara Cepat:</b> Baris 3: tersisa juring kanan atas dan kiri bawah → C.<br><br><b>Konsep:</b> XOR juring: juring hitam pada lingkaran ketiga adalah yang hitam di tepat satu dari dua lingkaran pertama.<br><br><b>Jebakan &amp; Variasi:</b> Lacak satu atribut paling mencolok lebih dulu (warna/arah/jumlah garis) untuk memangkas opsi salah dalam beberapa detik."
  },
  { // No 100
    sub: "Figural (Matriks)", sub2: "",
    q: "Tentukan gambar pada petak (?) berdasarkan pola setiap baris dan kolom.<br><img data-iw=\"340\" style=\"max-width:100%;border-radius:8px;margin:6px 0;display:block;background:#fff;\" src=\"images/tryout-tiu11/soal100.png\" alt=\"Soal 100\">",
    opt: ["<img data-iw=\"120\" style=\"display:block;max-width:100%;height:auto;background:#fff;\" src=\"images/tryout-tiu11/soal100a.png\" alt=\"Gambar A\">", "<img data-iw=\"120\" style=\"display:block;max-width:100%;height:auto;background:#fff;\" src=\"images/tryout-tiu11/soal100b.png\" alt=\"Gambar B\">", "<img data-iw=\"120\" style=\"display:block;max-width:100%;height:auto;background:#fff;\" src=\"images/tryout-tiu11/soal100c.png\" alt=\"Gambar C\">", "<img data-iw=\"120\" style=\"display:block;max-width:100%;height:auto;background:#fff;\" src=\"images/tryout-tiu11/soal100d.png\" alt=\"Gambar D\">", "<img data-iw=\"120\" style=\"display:block;max-width:100%;height:auto;background:#fff;\" src=\"images/tryout-tiu11/soal100e.png\" alt=\"Gambar E\">"],
    a: 0,
    pembahasan: "<b>Figural — Matriks 3×3 11</b><br><br><b>Cara Cepat:</b> Baris 3: 4+4−2=6 (genap → segienam hitam) → opsi A.<br><br><b>Konsep:</b> Sisi K3 = K1 + K2 − 2; genap = hitam, ganjil = putih.<br><br><b>Jebakan &amp; Variasi:</b> Lacak satu atribut paling mencolok lebih dulu (warna/arah/jumlah garis) untuk memangkas opsi salah dalam beberapa detik."
  }
  ],
  tkp: []
};
// Pendaftaran ke aplikasi (jangan dihapus)
(window.TRYOUT_REG = window.TRYOUT_REG || {})[tryoutTIU11.no] = tryoutTIU11;
