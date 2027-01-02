// TryOut-TIU8.js - Try Out TIU 8 (Verbal, Numerik, dan Figural, 35 soal).
// Sumber: Paket 35 Soal TIU SKD CPNS 2026 Variasi 2 (soal, kunci, dan pembahasan).
var tryoutTIU8 = {
  no: 108,
  nama: "Try Out TIU 8 (Verbal, Numerik, dan Figural)",
  label: "TIU",
  durasi: 35,   // menit; bisa diubah admin lewat "Atur Waktu"
  passing: { TIU: 80 },   // proporsi 80/175 dari skor maks. 175
  urut: 9,
  twk: [],
  tiu: [
  { // No 1
    sub: "Verbal (Silogisme)", sub2: "",
    q: "Cermati pernyataan berikut:<ul style=\"list-style:none;margin:6px 0;padding-left:26px;\"><li style=\"padding-left:2.6em;text-indent:-2.6em;\">(I). Proposal penelitian disetujui komite hanya jika data uji lapangan telah diverifikasi.</li><li style=\"padding-left:2.6em;text-indent:-2.6em;\">(II). Data uji lapangan telah diverifikasi hanya jika seluruh instrumen ukur lolos kalibrasi.</li><li style=\"padding-left:2.6em;text-indent:-2.6em;\">(III). Saat pemeriksaan akhir, diketahui terdapat instrumen ukur yang tidak lolos kalibrasi.</li></ul>Simpulan yang paling tepat adalah ...",
    opt: ["Seluruh proposal penelitian perlu direvisi ulang oleh tim pengusul.", "Data uji lapangan tetap dapat diverifikasi dengan catatan khusus.", "Proposal penelitian tersebut tidak disetujui oleh komite.", "Sebagian instrumen ukur yang tidak lolos kalibrasi masih boleh digunakan.", "Tidak ada simpulan yang sah dari ketiga pernyataan tersebut."],
    a: 2,
    pembahasan: "<b>Silogisme (Hanya Jika)</b><br><br><b>Cara Cepat:</b> Balik arah panah dari fakta negatif: tidak lolos kalibrasi → tidak terverifikasi → tidak disetujui (C).<br><br><b>Konsep:</b> Penerjemahan implikasi 'hanya jika': P → Q (disetujui → verifikasi) dan Q → R (verifikasi → lolos kalibrasi). Rantai silogisme menghasilkan P → R. Fakta ¬R memicu modus tollens sehingga sah disimpulkan ¬P.<br><br><b>Jebakan &amp; Variasi:</b> 'P hanya jika Q' berarti P → Q, sedangkan 'P jika Q' berarti Q → P: kata setelah 'jika' menjadi syarat (pangkal panah). Jangan menyamakan keduanya."
  },
  { // No 2
    sub: "Verbal (Silogisme)", sub2: "",
    q: "Cermati pernyataan berikut:<ul style=\"list-style:none;margin:6px 0;padding-left:26px;\"><li style=\"padding-left:2.6em;text-indent:-2.6em;\">(I). Jika petugas mengaktifkan mode siaga darurat, maka gerbang utama ditutup atau sistem alarm dibunyikan.</li><li style=\"padding-left:2.6em;text-indent:-2.6em;\">(II). Tidak benar bahwa gerbang utama ditutup atau sistem alarm dibunyikan.</li></ul>Simpulan yang secara logis pasti benar adalah ...",
    opt: ["Petugas mengaktifkan mode siaga darurat meskipun alarm tidak berbunyi.", "Gerbang utama ditutup, tetapi sistem alarm tidak dibunyikan.", "Petugas mengaktifkan mode siaga darurat dan gerbang utama tetap terbuka.", "Sistem alarm dibunyikan karena petugas gagal menutup gerbang utama.", "Petugas tidak mengaktifkan mode siaga darurat."],
    a: 4,
    pembahasan: "<b>Silogisme (Modus Tollens + De Morgan)</b><br><br><b>Cara Cepat:</b> Kalimat 'tidak benar bahwa A atau B' berarti seluruh akibat batal, sehingga sebabnya juga pasti batal: petugas tidak mengaktifkan mode siaga darurat (E).<br><br><b>Konsep:</b> Premis (I): P → (Q ∨ R). Premis (II) dengan hukum De Morgan: ¬(Q ∨ R) ≡ ¬Q ∧ ¬R. Menggunakan modus tollens diperoleh ¬P.<br><br><b>Jebakan &amp; Variasi:</b> Jika kalimatnya 'tidak benar bahwa A dan B', gunakan ¬(A ∧ B) ≡ ¬A ∨ ¬B sehingga belum tentu keduanya batal; periksa syarat tunggal lainnya."
  },
  { // No 3
    sub: "Verbal (Silogisme)", sub2: "",
    q: "Cermati pernyataan berikut:<ul style=\"list-style:none;margin:6px 0;padding-left:26px;\"><li style=\"padding-left:2.6em;text-indent:-2.6em;\">(I). Semua auditor yang bertugas di tim investigasi telah mengantongi sertifikat forensik.</li><li style=\"padding-left:2.6em;text-indent:-2.6em;\">(II). Sebagian pegawai yang bertugas di unit kepatuhan adalah auditor tim investigasi.</li></ul>Simpulan yang pasti benar adalah ...",
    opt: ["Sebagian pegawai unit kepatuhan telah mengantongi sertifikat forensik.", "Semua pemilik sertifikat forensik bertugas di unit kepatuhan.", "Semua pegawai unit kepatuhan pasti merupakan auditor tim investigasi.", "Tidak ada auditor tim investigasi yang bukan pegawai unit kepatuhan.", "Sebagian pemilik sertifikat forensik tidak bekerja di unit kepatuhan."],
    a: 0,
    pembahasan: "<b>Silogisme (Semua–Sebagian)</b><br><br><b>Cara Cepat:</b> Gabungkan 'sebagian' + 'semua' dengan mencoret istilah penghubung (auditor tim investigasi) → 'sebagian kepatuhan bersertifikat forensik' (A).<br><br><b>Konsep:</b> Himpunan: Tim Investigasi (I) ⊆ Bersertifikat Forensik (F). Karena Kepatuhan (K) ∩ I ≠ ∅, maka secara otomatis K ∩ F ≠ ∅ (minimal ada satu anggota sama).<br><br><b>Jebakan &amp; Variasi:</b> Waspadai jebakan konversi 'semua I adalah F' menjadi 'semua F adalah I'; hal itu tidak sah secara himpunan."
  },
  { // No 4
    sub: "Verbal (Silogisme)", sub2: "",
    q: "Cermati pernyataan berikut:<ul style=\"list-style:none;margin:6px 0;padding-left:26px;\"><li style=\"padding-left:2.6em;text-indent:-2.6em;\">(I). Rapat koordinasi triwulan dipimpin oleh Kepala Biro atau Sekretaris Utama.</li><li style=\"padding-left:2.6em;text-indent:-2.6em;\">(II). Jika rapat dipimpin oleh Kepala Biro, maka rapat dilaksanakan di Aula Timur.</li><li style=\"padding-left:2.6em;text-indent:-2.6em;\">(III). Rapat koordinasi triwulan tidak dilaksanakan di Aula Timur.</li><li style=\"padding-left:2.6em;text-indent:-2.6em;\">(IV). Jika Sekretaris Utama memimpin rapat, maka notula dikirim maksimal dua hari setelah rapat.</li></ul>Simpulan yang paling tepat adalah ...",
    opt: ["Kepala Biro tetap menghadiri rapat koordinasi meskipun bukan di Aula Timur.", "Rapat koordinasi triwulan ditunda hingga Aula Timur tersedia.", "Sekretaris Utama tidak menghadiri rapat koordinasi triwulan.", "Notula dikirim maksimal dua hari setelah rapat.", "Notula hanya dikirim jika Aula Timur digunakan sebagai lokasi rapat."],
    a: 3,
    pembahasan: "<b>Silogisme (Disjungsi Berantai)</b><br><br><b>Cara Cepat:</b> Coret Kepala Biro (rapat tidak di Aula Timur), otomatis Sekretaris Utama memimpin → notula maks 2 hari (D).<br><br><b>Konsep:</b> Disjungsi: B ∨ S. Premis (II): B → A. Premis (III): ¬A ⇒ ¬B (modus tollens). Dari B ∨ S dan ¬B diperoleh S (silogisme disjungtif). Premis (IV): S → N ⇒ N.<br><br><b>Jebakan &amp; Variasi:</b> Jika kedua syarat awal sama-sama berpeluang terjadi, gunakan simpulan gabungan atau kontraposisi, jangan langsung menghapus salah satu."
  },
  { // No 5
    sub: "Verbal (Penalaran)", sub2: "",
    q: "Cermati argumen berikut:<ul style=\"list-style:none;margin:6px 0;padding-left:26px;\"><li style=\"padding-left:2.6em;text-indent:-2.6em;\">(I). Sebuah koperasi menyatakan bahwa program pelatihan pembukuan digital terbukti menjamin keberhasilan usaha mikro.</li><li style=\"padding-left:2.6em;text-indent:-2.6em;\">(II). Klaim tersebut didasarkan pada survei terhadap para pemilik usaha peserta pelatihan yang masih aktif beroperasi tiga tahun setelah program berakhir.</li><li style=\"padding-left:2.6em;text-indent:-2.6em;\">(III). Dari survei itu, hampir seluruh responden mengaku omzetnya stabil atau meningkat.</li></ul>Pernyataan yang paling MEMPERLEMAH argumen koperasi tersebut adalah ...",
    opt: ["Pelatihan pembukuan digital diajarkan oleh praktisi yang berpengalaman di bidang akuntansi.", "Survei tersebut tidak menyertakan banyak peserta pelatihan yang usahanya justru tutup dalam tiga tahun pertama.", "Sebagian peserta mengaku masih mencatat stok barang di buku tulis sebagai cadangan.", "Biaya operasional perangkat pencatatan digital kini lebih terjangkau dibanding tiga tahun lalu.", "Beberapa pemilik usaha mengikuti pelatihan bersama kerabat yang bekerja sebagai kasir."],
    a: 1,
    pembahasan: "<b>Penalaran (Bias Sampel)</b><br><br><b>Cara Cepat:</b> Cari opsi yang menyebut kelompok yang hilang/gagal (usaha yang sudah tutup tidak disurvei) (B).<br><br><b>Konsep:</b> Kesalahan sampel (bias seleksi / survivorship bias): P(berhasil | bertahan) jauh lebih tinggi daripada P(berhasil | seluruh peserta). Mengabaikan kelompok yang tutup menggelembungkan klaim.<br><br><b>Jebakan &amp; Variasi:</b> Jika soal meminta MEMPERKUAT argumen sejenis, cari bukti bahwa sampel memang acak dan mencakup peserta yang gagal maupun berhasil."
  },
  { // No 6
    sub: "Verbal (Penalaran)", sub2: "",
    q: "Cermati pernyataan berikut:<ul style=\"list-style:none;margin:6px 0;padding-left:26px;\"><li style=\"padding-left:2.6em;text-indent:-2.6em;\">(I). Manajer operasional mengamati bahwa cabang yang memiliki ruang kerja paling modern selalu mencatat tingkat inovasi tertinggi.</li><li style=\"padding-left:2.6em;text-indent:-2.6em;\">(II). Oleh karena itu, manajemen berencana merenovasi seluruh ruang kerja cabang agar tingkat inovasi meningkat secara merata.</li></ul>Pernyataan yang paling MEMPERLEMAH rencana manajemen tersebut adalah ...",
    opt: ["Renovasi ruang kerja membutuhkan koordinasi dengan pengelola gedung selama jam libur.", "Sebagian pegawai menyukai pencahayaan alami dibandingkan lampu meja berlapis.", "Cabang dengan tingkat inovasi rendah rata-rata memiliki lokasi lebih jauh dari pusat kota.", "Anggaran renovasi ruang kerja modern sebelumnya hanya diberikan kepada cabang yang memang sudah lebih dahulu unggul dalam inovasi.", "Perusahaan pesaing juga berencana mengganti tata letak meja kerja di kantor pusatnya."],
    a: 3,
    pembahasan: "<b>Penalaran (Sebab-Akibat Terbalik)</b><br><br><b>Cara Cepat:</b> Cari opsi yang membalik sebab-akibat: cabang sudah unggul lebih dulu baru mendapat ruang modern (D).<br><br><b>Konsep:</b> Korelasi tidak memastikan arah kausalitas (X ↔ Y). Jika inovasi tinggi menyebabkan pemberian anggaran renovasi modern (Y → X), maka renovasi bukan penyebab utama inovasi.<br><br><b>Jebakan &amp; Variasi:</b> Pada soal korelasi lain, periksa juga apakah ada variabel ketiga (perancu Z) yang memengaruhi keduanya sekaligus."
  },
  { // No 7
    sub: "Verbal (Penalaran)", sub2: "",
    q: "Cermati pernyataan berikut:<ul style=\"list-style:none;margin:6px 0;padding-left:26px;\"><li style=\"padding-left:2.6em;text-indent:-2.6em;\">(I). Setelah pemerintah kota mengoperasikan bus pengumpan (feeder) di koridor barat, kepadatan kendaraan pribadi menuju pusat kota menurun drastis pada jam berangkat kerja.</li><li style=\"padding-left:2.6em;text-indent:-2.6em;\">(II). Dinas perhubungan menyimpulkan bahwa keberadaan bus pengumpan merupakan penyebab utama penurunan kepadatan tersebut.</li></ul>Pernyataan yang paling MEMPERKUAT simpulan dinas perhubungan adalah ...",
    opt: ["Selama periode yang sama, tarif parkir, harga bahan bakar, kebijakan kerja kantor, dan jalur alternatif di koridor barat tidak mengalami perubahan.", "Sebagian penumpang bus pengumpan merasa waktu tunggu di halte masih perlu dipersingkat.", "Kota lain di luar provinsi mulai merencanakan studi banding terkait jadwal bus kota.", "Pembangunan taman bacaan di dekat terminal koridor barat menarik banyak pelajar pada sore hari.", "Jumlah kendaraan pribadi yang melintas di koridor timur tetap sama seperti bulan sebelumnya."],
    a: 0,
    pembahasan: "<b>Penalaran (Memperkuat Argumen)</b><br><br><b>Cara Cepat:</b> Pilih opsi yang menyingkirkan faktor luar (tarif parkir, BBM, kebijakan kerja, jalur alternatif tetap sama) (A).<br><br><b>Konsep:</b> Uji kausalitas memerlukan penguncian variabel pengganggu (kontrol ceteris paribus). Jika tidak ada variabel lain yang berubah pada periode sama, peluang penyebab adalah bus pengumpan naik tajam.<br><br><b>Jebakan &amp; Variasi:</b> Sebaliknya, jika soal meminta MEMPERLEMAH, cari faktor lain yang ikut berubah bersamaan (mis. kenaikan tarif parkir besar-besaran)."
  },
  { // No 8
    sub: "Verbal (Penalaran)", sub2: "",
    q: "Cermati informasi berikut:<ul style=\"list-style:none;margin:6px 0;padding-left:26px;\"><li style=\"padding-left:2.6em;text-indent:-2.6em;\">(I). Tim layanan kesehatan keliling mengunjungi dua desa pesisir selama satu bulan dan menemukan bahwa seluruh warga yang datang memeriksakan diri mengeluhkan kelelahan akibat kurang tidur.</li><li style=\"padding-left:2.6em;text-indent:-2.6em;\">(II). Berdasarkan temuan itu, koordinator tim melaporkan bahwa seluruh penduduk di wilayah pesisir provinsi mengalami masalah kurang tidur.</li></ul>Evaluasi paling tepat terhadap simpulan koordinator tim tersebut adalah ...",
    opt: ["Valid, karena seluruh warga yang diperiksa di kedua desa menunjukkan keluhan yang seragam.", "Valid, karena kunjungan dilakukan secara rutin selama satu bulan penuh oleh tim medis.", "Tidak dapat dinilai karena nama kedua desa pesisir tersebut tidak dicantumkan.", "Lemah, karena kelelahan warga seharusnya diatasi dengan penambahan fasilitas pelabuhan.", "Lemah, karena simpulan ditarik hanya dari warga yang datang berobat di dua desa sehingga belum mewakili seluruh penduduk pesisir."],
    a: 4,
    pembahasan: "<b>Penalaran (Generalisasi)</b><br><br><b>Cara Cepat:</b> Periksa kesesuaian cakupan sampel vs kesimpulan: hanya 2 desa &amp; yang datang sakit → tak mewakili seluruh penduduk pesisir (E).<br><br><b>Konsep:</b> Generalisasi induktif sah hanya jika sampel representatif secara ukuran dan acak terhadap populasi target. Mengambil pasien klinik di dua desa untuk mewakili seluruh provinsi bias ganda.<br><br><b>Jebakan &amp; Variasi:</b> Jika soal mengubah sampel menjadi survei acak di seluruh kabupaten pesisir, maka evaluasi berubah menjadi 'kuat/valid'."
  },
  { // No 9
    sub: "Verbal (Analitis)", sub2: "",
    q: "<b>Teks 1</b><br>Tim inspektorat akan mengaudit enam cabang (K, L, M, N, O, P) dari hari Senin hingga Sabtu, tepat satu cabang per hari, dengan ketentuan:<ul style=\"list-style:none;margin:6px 0;padding-left:26px;\"><li style=\"padding-left:2.6em;text-indent:-2.6em;\">(I). Cabang M diaudit tepat satu hari sebelum cabang K.</li><li style=\"padding-left:2.6em;text-indent:-2.6em;\">(II). Cabang L diaudit pada hari Selasa atau hari Kamis.</li><li style=\"padding-left:2.6em;text-indent:-2.6em;\">(III). Cabang N diaudit setelah cabang O, dan tepat ada satu cabang lain di antara keduanya.</li><li style=\"padding-left:2.6em;text-indent:-2.6em;\">(IV). Cabang P tidak diaudit pada hari Senin maupun hari Sabtu.</li><li style=\"padding-left:2.6em;text-indent:-2.6em;\">(V). Cabang L diaudit lebih awal daripada cabang P.</li></ul><br>Berdasarkan ketentuan di atas, pasangan hari dan cabang yang PASTI benar adalah ...",
    opt: ["Senin – M dan Rabu – P", "Selasa – O dan Jumat – N", "Rabu – N dan Kamis – P", "Kamis – L dan Sabtu – P", "Selasa – L dan Jumat – K"],
    a: 2,
    pembahasan: "<b>Analitis (Teks 1 — Jadwal)</b><br><br><b>Cara Cepat:</b> Pasang O-L-N di Senin–Rabu (agar L di Selasa), lalu sisakan Kamis=P, Jumat=M, Sabtu=K. Pasangan pasti: Rabu–N dan Kamis–P (C).<br><br><b>Konsep:</b> Dari (II) dan (III), L wajib di posisi 2 atau 4 dan blok [O, _, N] butuh 3 slot. Karena M-K berurutan 2 slot dan P ≠ 1, 6 serta L &lt; P, satu-satunya susunan valid (verifikasi permutasi) adalah: 1=O, 2=L, 3=N, 4=P, 5=M, 6=K.<br><br><b>Jebakan &amp; Variasi:</b> Pada soal penjadwalan lain, selalu pasang blok terbesar lebih dulu ([O, _, N]) dan blok berpasangan ([M, K]), baru sisipkan elemen bebas."
  },
  { // No 10
    sub: "Verbal (Analitis)", sub2: "",
    q: "<b>Teks 1</b><br>Tim inspektorat akan mengaudit enam cabang (K, L, M, N, O, P) dari hari Senin hingga Sabtu, tepat satu cabang per hari, dengan ketentuan:<ul style=\"list-style:none;margin:6px 0;padding-left:26px;\"><li style=\"padding-left:2.6em;text-indent:-2.6em;\">(I). Cabang M diaudit tepat satu hari sebelum cabang K.</li><li style=\"padding-left:2.6em;text-indent:-2.6em;\">(II). Cabang L diaudit pada hari Selasa atau hari Kamis.</li><li style=\"padding-left:2.6em;text-indent:-2.6em;\">(III). Cabang N diaudit setelah cabang O, dan tepat ada satu cabang lain di antara keduanya.</li><li style=\"padding-left:2.6em;text-indent:-2.6em;\">(IV). Cabang P tidak diaudit pada hari Senin maupun hari Sabtu.</li><li style=\"padding-left:2.6em;text-indent:-2.6em;\">(V). Cabang L diaudit lebih awal daripada cabang P.</li></ul><br>Cabang yang diaudit tepat satu hari setelah cabang yang berada di tengah-tengah antara O dan N, serta cabang terakhir pada hari Sabtu berturut-turut adalah ...",
    opt: ["N dan K", "P dan M", "N dan P", "M dan K", "L dan K"],
    a: 0,
    pembahasan: "<b>Analitis (Teks 1 — Lanjutan)</b><br><br><b>Cara Cepat:</b> Baca langsung dari tabel jadwal Q9: setelah L adalah N, terakhir Sabtu adalah K → N dan K (A).<br><br><b>Konsep:</b> Urutan unik: Senin=O, Selasa=L, Rabu=N, Kamis=P, Jumat=M, Sabtu=K. Di antara O(1) dan N(3) adalah L(2). Tepat satu hari setelah L adalah N(3), dan hari Sabtu(6) adalah K.<br><br><b>Jebakan &amp; Variasi:</b> Jika sebuah teks berkelompok tidak memiliki solusi tunggal, uji hanya opsi jawaban yang konsisten pada seluruh kemungkinan jadwal."
  },
  { // No 11
    sub: "Verbal (Analitis)", sub2: "",
    q: "<b>Teks 2</b><br>Lima divisi (A, R, S, T, U) menempati lima lantai berbeda pada gedung bertingkat (lantai 1 paling bawah hingga lantai 5 paling atas) dengan aturan:<ul style=\"list-style:none;margin:6px 0;padding-left:26px;\"><li style=\"padding-left:2.6em;text-indent:-2.6em;\">(I). Divisi S berada tepat satu lantai di atas divisi R.</li><li style=\"padding-left:2.6em;text-indent:-2.6em;\">(II). Divisi T tidak berada di lantai 1 maupun lantai 5.</li><li style=\"padding-left:2.6em;text-indent:-2.6em;\">(III). Divisi A berada lebih tinggi daripada divisi S.</li><li style=\"padding-left:2.6em;text-indent:-2.6em;\">(IV). Divisi U tidak berada pada lantai yang bersebelahan dengan divisi T.</li><li style=\"padding-left:2.6em;text-indent:-2.6em;\">(V). Divisi R tidak berada di lantai bernomor genap.</li></ul><br>Urutan divisi dari lantai paling bawah (1) hingga lantai paling atas (5) yang benar adalah ...",
    opt: ["R – S – A – T – U", "U – T – R – S – A", "R – T – S – A – U", "R – S – T – A – U", "T – R – S – U – A"],
    a: 3,
    pembahasan: "<b>Analitis (Teks 2 — Urutan Lantai)</b><br><br><b>Cara Cepat:</b> Eliminasi opsi di mana S tidak tepat di atas R, T di 1/5, atau U menempel T. Hanya R-S-T-A-U yang lolos semua syarat (D).<br><br><b>Konsep:</b> Blok [R, S] dengan R ganjil (1 atau 3). Jika R=3, S=4 maka A harus 5 sehingga T tersisa 1 atau 2; T≠1 ⇒ T=2 sehingga U=1 (bersebelahan dengan T, melanggar syarat IV!). Maka R=1, S=2, lalu T=3 (bukan 1/5), A=4 (&gt;S), U=5 (|5−3|=2). Urutan: R-S-T-A-U.<br><br><b>Jebakan &amp; Variasi:</b> Gunakan eliminasi berantai langsung pada opsi pilihan ganda jika soal menanyakan urutan lengkap agar selesai di bawah 30 detik."
  },
  { // No 12
    sub: "Verbal (Analitis)", sub2: "",
    q: "<b>Teks 2</b><br>Lima divisi (A, R, S, T, U) menempati lima lantai berbeda pada gedung bertingkat (lantai 1 paling bawah hingga lantai 5 paling atas) dengan aturan:<ul style=\"list-style:none;margin:6px 0;padding-left:26px;\"><li style=\"padding-left:2.6em;text-indent:-2.6em;\">(I). Divisi S berada tepat satu lantai di atas divisi R.</li><li style=\"padding-left:2.6em;text-indent:-2.6em;\">(II). Divisi T tidak berada di lantai 1 maupun lantai 5.</li><li style=\"padding-left:2.6em;text-indent:-2.6em;\">(III). Divisi A berada lebih tinggi daripada divisi S.</li><li style=\"padding-left:2.6em;text-indent:-2.6em;\">(IV). Divisi U tidak berada pada lantai yang bersebelahan dengan divisi T.</li><li style=\"padding-left:2.6em;text-indent:-2.6em;\">(V). Divisi R tidak berada di lantai bernomor genap.</li></ul><br>Jika seorang pegawai naik lift dari divisi S menuju divisi U, pernyataan yang PASTI benar adalah ...",
    opt: ["Ia hanya melewati satu lantai, yaitu lantai divisi A.", "Ia naik sebanyak tiga lantai melewati lantai divisi T dan divisi A.", "Ia naik sebanyak dua lantai dan melewati lantai divisi R.", "Ia turun sebanyak satu lantai menuju lantai dasar.", "Ia tidak melewati lantai divisi mana pun karena letaknya bersebelahan."],
    a: 1,
    pembahasan: "<b>Analitis (Teks 2 — Lanjutan)</b><br><br><b>Cara Cepat:</b> Hitung 5 − 2 = 3 lantai naik, lewati T dan A (B).<br><br><b>Konsep:</b> Berdasarkan urutan unik Lantai 1=R, 2=S, 3=T, 4=A, 5=U, selisih lantai dari S(2) ke U(5) adalah 5 − 2 = 3 lantai ke atas, melewati lantai 3 (T) dan lantai 4 (A).<br><br><b>Jebakan &amp; Variasi:</b> Hati-hati dengan perbedaan frasa 'selisih lantai' (3 lantai) dibanding 'jumlah lantai yang dilewati di antara keduanya' (2 lantai)."
  },
  { // No 13
    sub: "Numerik (Hitung & Deret)", sub2: "",
    q: "Nilai dari 37,5% × 240 + 62,5% × 240 − 48 × (5/4) adalah ...",
    opt: ["150", "160", "168", "172", "180"],
    a: 4,
    pembahasan: "<b>Numerik — Persen &amp; Pecahan</b><br><br><b>Cara Cepat:</b> Jumlahkan 37,5% + 62,5% = 100%, jadi 240 − 60 = 180 (E).<br><br><b>Konsep:</b> Sifat distributif: (37,5% + 62,5%) × 240 − 48 × (5/4) = 100% × 240 − 12 × 5 = 240 − 60 = 180.<br><br><b>Jebakan &amp; Variasi:</b> Setiap melihat dua suku dengan faktor pengali sama, gabungkan persentase/pecahannya lebih dulu sebelum mengalikan."
  },
  { // No 14
    sub: "Numerik (Hitung & Deret)", sub2: "",
    q: "Hasil dari (7/8 − 1/4) ÷ (5/16) + 2,5 × 1,6 adalah ...",
    opt: ["5", "6", "7", "8", "9"],
    a: 1,
    pembahasan: "<b>Numerik — Pecahan &amp; Desimal</b><br><br><b>Cara Cepat:</b> 5/8 bagi 5/16 = 2; 2,5 × 1,6 = 4 (karena 2,5 = 10/4, lalu 10/4 × 1,6 = 4). Total = 6 (B).<br><br><b>Konsep:</b> Samakan penyebut: (7/8 − 2/8) = 5/8. Bagi pecahan: (5/8) × (16/5) = 2. Tambah 2,5 × 1,6 = (5/2) × (8/5) = 4. Total = 2 + 4 = 6.<br><br><b>Jebakan &amp; Variasi:</b> Ubah desimal 2,5; 1,25; 0,5 menjadi pecahan sederhana agar proses coret berlangsung instan."
  },
  { // No 15
    sub: "Numerik (Hitung & Deret)", sub2: "",
    q: "Nilai dari 45 × 18 ÷ 27 + 84 ÷ 12 × 7 adalah ...",
    opt: ["69", "72", "75", "79", "83"],
    a: 3,
    pembahasan: "<b>Numerik — Urutan Operasi</b><br><br><b>Cara Cepat:</b> Sederhanakan 18/27 = 2/3 → 45 × 2/3 = 30. Lalu 84/12 = 7 → 7 × 7 = 49. Jumlah: 79 (D).<br><br><b>Konsep:</b> Aturan urutan operasi (perkalian/pembagian setara dari kiri ke kanan): (45 × 18 ÷ 27) + (84 ÷ 12 × 7) = (45 × 2/3) + (7 × 7) = 30 + 49 = 79.<br><br><b>Jebakan &amp; Variasi:</b> Jangan mengalikan 45 × 18 menjadi angka besar; sederhanakan dulu dengan pembaginya (27)."
  },
  { // No 16
    sub: "Numerik (Hitung & Deret)", sub2: "",
    q: "Tentukan suku berikutnya dari barisan bilangan: 11, 64, 18, 57, 25, 50, 32, ...",
    opt: ["43", "44", "45", "39", "41"],
    a: 0,
    pembahasan: "<b>Numerik — Deret Dua Larik</b><br><br><b>Cara Cepat:</b> Loncat 1 angka dari 64 → 57 → 50 → 43 (turun 7) (A).<br><br><b>Konsep:</b> Deret 2-larik: suku ganjil (11, 18, 25, 32) bertambah +7 tiap langkah; suku genap (64, 57, 50, ?) berkurang −7 tiap langkah. Maka ? = 50 − 7 = 43.<br><br><b>Jebakan &amp; Variasi:</b> Jika deret terlihat naik-turun bergantian secara mencolok, segera pisahkan posisi ganjil dan genap menjadi dua larik."
  },
  { // No 17
    sub: "Numerik (Hitung & Deret)", sub2: "",
    q: "Perhatikan pola barisan bilangan: 2, 3, 6, 10, 17, 28, ... Bilangan selanjutnya adalah ...",
    opt: ["42", "45", "46", "48", "51"],
    a: 2,
    pembahasan: "<b>Numerik — Deret Fibonacci</b><br><br><b>Cara Cepat:</b> Jumlahkan dua angka terakhir lalu tambah 1: 17 + 28 + 1 = 46 (C).<br><br><b>Konsep:</b> Pola rekursif Fibonacci modifikasi: suku berikutnya = jumlah dua suku sebelumnya + 1. Cek: 2+3+1=6; 3+6+1=10; 6+10+1=17; 10+17+1=28; 17+28+1=46.<br><br><b>Jebakan &amp; Variasi:</b> Jika penjumlahan dua suku sebelumnya selalu meleset dengan selisih konstan (+1, −1, atau +2), langsung cek pola Fibonacci modifikasi."
  },
  { // No 18
    sub: "Numerik (Hitung & Deret)", sub2: "",
    q: "Perhatikan pola operasi pada tabel angka berikut.<table><tr><td align=\"center\">4</td><td align=\"center\">5</td><td align=\"center\">9</td></tr><tr><td align=\"center\">7</td><td align=\"center\">6</td><td align=\"center\">17</td></tr><tr><td align=\"center\">6</td><td align=\"center\">8</td><td align=\"center\"><b>?</b></td></tr></table>Nilai yang tepat untuk menggantikan tanda (?) adalah ...",
    opt: ["8", "9", "10", "11", "12"],
    a: 4,
    pembahasan: "<b>Numerik — Matriks Angka 3×3</b><br><br><b>Cara Cepat:</b> Uji kombinasi linear sederhana dari dua kolom kiri: 3×6 − 8 + 2 = 12 (E).<br><br><b>Konsep:</b> Aturan baris: Kolom 3 = (3 × Kolom 1) − Kolom 2 + 2. Baris 1: 3(4)−5+2 = 9. Baris 2: 3(7)−6+2 = 17. Baris 3: 3(6)−8+2 = 12.<br><br><b>Jebakan &amp; Variasi:</b> Pada matriks 3×3 numerik tanpa pangkat, uji pola baris (a+b, ab, ka−b+c) lalu cocokkan dengan baris kedua sebelum ke baris ketiga."
  },
  { // No 19
    sub: "Numerik (Perbandingan)", sub2: "",
    q: "Diketahui dua besaran berikut:<ul style=\"list-style:none;margin:6px 0;padding-left:26px;\"><li style=\"padding-left:2.6em;text-indent:-2.6em;\">(I). X = 3/5 dari 175</li><li style=\"padding-left:2.6em;text-indent:-2.6em;\">(II). Y = 42% dari 250</li></ul>Manakah hubungan yang tepat antara X dan Y?",
    opt: ["X &gt; Y", "X &lt; Y", "X = Y", "2X &lt; Y", "Hubungan X dan Y tidak dapat ditentukan"],
    a: 2,
    pembahasan: "<b>Numerik — Perbandingan 2 Data</b><br><br><b>Cara Cepat:</b> Gunakan sifat tukar persen: 42% × 250 = 250% × 42 = 2,5 × 42 = 105. Sama dengan X (C).<br><br><b>Konsep:</b> X = (3/5) × 175 = 3 × 35 = 105. Y = 0,42 × 250 = 42 × 2,5 = 105. Maka X = Y.<br><br><b>Jebakan &amp; Variasi:</b> Trik p% × q = q% × p sangat cepat jika salah satu angka mudah dijadikan kelipatan 25, 50, atau 100."
  },
  { // No 20
    sub: "Numerik (Perbandingan)", sub2: "",
    q: "Diketahui a dan b adalah bilangan real positif dengan ketentuan a &gt; b &gt; 0.<ul style=\"list-style:none;margin:6px 0;padding-left:26px;\"><li style=\"padding-left:2.6em;text-indent:-2.6em;\">(I). X = (3a + b) ÷ 4</li><li style=\"padding-left:2.6em;text-indent:-2.6em;\">(II). Y = (a + 3b) ÷ 4</li></ul>Hubungan yang paling tepat antara X dan Y adalah ...",
    opt: ["X &gt; Y", "X &lt; Y", "X = Y", "X = 3Y", "Hubungan X dan Y tidak dapat ditentukan"],
    a: 0,
    pembahasan: "<b>Numerik — Perbandingan Variabel</b><br><br><b>Cara Cepat:</b> Uji angka cepat yang memenuhi a &gt; b &gt; 0, mis. a = 5, b = 1 → X = 4, Y = 2 ⇒ X &gt; Y (A).<br><br><b>Konsep:</b> Hitung selisih X − Y = [(3a + b) − (a + 3b)] ÷ 4 = (2a − 2b) ÷ 4 = (a − b) ÷ 2. Karena a &gt; b, maka a − b &gt; 0 sehingga X &gt; Y.<br><br><b>Jebakan &amp; Variasi:</b> Jika syarat berubah menjadi bilangan negatif (0 &gt; a &gt; b), tetap cek selisih aljabar (X − Y) agar tidak terjebak tanda."
  },
  { // No 21
    sub: "Numerik (Perbandingan)", sub2: "",
    q: "Diketahui tiga besaran berikut:<ul style=\"list-style:none;margin:6px 0;padding-left:26px;\"><li style=\"padding-left:2.6em;text-indent:-2.6em;\">(I). X = 15% dari 600</li><li style=\"padding-left:2.6em;text-indent:-2.6em;\">(II). Y = 3/4 dari 128</li><li style=\"padding-left:2.6em;text-indent:-2.6em;\">(III). Z = 2,5 × 36</li></ul>Urutan hubungan ketiga besaran tersebut yang benar adalah ...",
    opt: ["X &lt; Y &lt; Z", "Z &lt; X &lt; Y", "Y &lt; X = Z", "X = Z &lt; Y", "X = Y = Z"],
    a: 3,
    pembahasan: "<b>Numerik — Perbandingan 3 Data</b><br><br><b>Cara Cepat:</b> Hitung kilat: X=90, Y=96, Z=90 → X = Z &lt; Y (D).<br><br><b>Konsep:</b> X = 0,15 × 600 = 90. Y = (3/4) × 128 = 3 × 32 = 96. Z = 2,5 × 36 = 90. Urutan tepat: X = Z &lt; Y.<br><br><b>Jebakan &amp; Variasi:</b> Pada perbandingan 3 data, selalu cari dua nilai yang bernilai sama lebih dulu untuk memangkas opsi yang salah."
  },
  { // No 22
    sub: "Numerik (Soal Cerita)", sub2: "",
    q: "Pekerja A dapat menyelesaikan suatu proyek sendiri dalam 12 hari, sedangkan pekerja B dapat menyelesaikannya sendiri dalam 18 hari. Keduanya bekerja bersama selama 4 hari, lalu pekerja A berhenti dan sisa pekerjaan diselesaikan oleh pekerja B sendirian. Total waktu yang dibutuhkan hingga proyek selesai seluruhnya adalah ...",
    opt: ["10 hari", "12 hari", "13 hari", "14 hari", "15 hari"],
    a: 1,
    pembahasan: "<b>Numerik — Kerja Gabungan</b><br><br><b>Cara Cepat:</b> KPK(12, 18) = 36 unit kerja. A = 3 unit/hari, B = 2 unit/hari. 4 hari bareng = 20 unit. Sisa 16 unit ÷ 2 = 8 hari. Total 12 hari (B).<br><br><b>Konsep:</b> Laju kerja: A = 1/12 per hari, B = 1/18 per hari. Bersama 4 hari: 4 × (3/36 + 2/36) = 20/36 = 5/9 bagian. Sisa = 4/9 bagian. Waktu B sendiri = (4/9) ÷ (1/18) = 8 hari. Total = 4 + 8 = 12 hari.<br><br><b>Jebakan &amp; Variasi:</b> Metode KPK unit kerja menghilangkan pecahan dan sangat aman untuk soal berhenti di tengah atau pekerja masuk belakangan."
  },
  { // No 23
    sub: "Numerik (Soal Cerita)", sub2: "",
    q: "Nilai rata-rata ujian 20 peserta di kelas A adalah 76, sedangkan nilai rata-rata ujian 30 peserta di kelas B adalah 86. Nilai rata-rata gabungan seluruh peserta di kelas A dan B adalah ...",
    opt: ["79", "80", "80,5", "81", "82"],
    a: 4,
    pembahasan: "<b>Numerik — Rata-Rata Gabungan</b><br><br><b>Cara Cepat:</b> Rasio jumlah 20:30 = 2:3 (total 5 bagian). Selisih nilai 86−76 = 10. Jarak dari 76 = (3/5) × 10 = 6 ⇒ 76 + 6 = 82 (E).<br><br><b>Konsep:</b> Rata-rata gabungan = (nA·xA + nB·xB) ÷ (nA + nB) = (20×76 + 30×86) ÷ 50 = (1520 + 2580) ÷ 50 = 4100 ÷ 50 = 82.<br><br><b>Jebakan &amp; Variasi:</b> Rata-rata gabungan selalu condong lebih dekat ke kelompok yang jumlah anggotanya lebih banyak."
  },
  { // No 24
    sub: "Numerik (Kecukupan Data)", sub2: "",
    q: "Berapakah nilai dari 2x + 3y ? Putuskan apakah pernyataan (I) dan (II) berikut cukup untuk menjawab pertanyaan tersebut.<ul style=\"list-style:none;margin:6px 0;padding-left:26px;\"><li style=\"padding-left:2.6em;text-indent:-2.6em;\">(I). 4x + 6y = 30</li><li style=\"padding-left:2.6em;text-indent:-2.6em;\">(II). x − y = 2</li></ul>",
    opt: ["Pernyataan (I) SAJA cukup untuk menjawab pertanyaan, tetapi pernyataan (II) SAJA tidak cukup.", "Pernyataan (II) SAJA cukup untuk menjawab pertanyaan, tetapi pernyataan (I) SAJA tidak cukup.", "DUA pernyataan BERSAMA-SAMA cukup untuk menjawab pertanyaan, tetapi SATU pernyataan SAJA tidak cukup.", "Pernyataan (I) SAJA cukup dan pernyataan (II) SAJA juga cukup.", "Pernyataan (I) dan (II) tidak cukup untuk menjawab pertanyaan."],
    a: 0,
    pembahasan: "<b>Numerik — Kecukupan Data 1</b><br><br><b>Cara Cepat:</b> Cek apakah pertanyaan merupakan kelipatan dari (I): ya, setengahnya (15)! Jadi (I) saja cukup (A).<br><br><b>Konsep:</b> Pernyataan (I): 4x + 6y = 30. Bagi kedua ruas dengan 2 → 2x + 3y = 15 (nilai unik, CUKUP). Pernyataan (II): x − y = 2 tidak dapat menghasilkan 2x + 3y tunggal (TIDAK cukup).<br><br><b>Jebakan &amp; Variasi:</b> Pada kecukupan data, kita tidak harus selalu mencari nilai x dan y terpisah jika bentuk yang ditanyakan bisa diperoleh langsung."
  },
  { // No 25
    sub: "Numerik (Kecukupan Data)", sub2: "",
    q: "Berapakah harga satu buah buku tulis di sebuah koperasi? Putuskan apakah pernyataan (I) dan (II) berikut cukup untuk menjawab pertanyaan tersebut.<ul style=\"list-style:none;margin:6px 0;padding-left:26px;\"><li style=\"padding-left:2.6em;text-indent:-2.6em;\">(I). Harga 2 buku tulis dan 1 pensil adalah Rp11.000.</li><li style=\"padding-left:2.6em;text-indent:-2.6em;\">(II). Harga 1 buku tulis dan 2 pensil adalah Rp10.000.</li></ul>",
    opt: ["Pernyataan (I) SAJA cukup untuk menjawab pertanyaan, tetapi pernyataan (II) SAJA tidak cukup.", "Pernyataan (II) SAJA cukup untuk menjawab pertanyaan, tetapi pernyataan (I) SAJA tidak cukup.", "DUA pernyataan BERSAMA-SAMA cukup untuk menjawab pertanyaan, tetapi SATU pernyataan SAJA tidak cukup.", "Pernyataan (I) SAJA cukup dan pernyataan (II) SAJA juga cukup.", "Pernyataan (I) dan (II) tidak cukup untuk menjawab pertanyaan."],
    a: 2,
    pembahasan: "<b>Numerik — Kecukupan Data 2</b><br><br><b>Cara Cepat:</b> Cek rasio koefisien: 2/1 ≠ 1/2, artinya dua persamaan independen → perlu keduanya bersama (C).<br><br><b>Konsep:</b> Dua variabel (B, P) memerlukan dua persamaan linear yang tidak saling sejajar/kelipatan. (I): 2B + P = 11.000 (tak cukup sendiri). (II): B + 2P = 10.000 (tak cukup sendiri). Bersama-sama determinan ≠ 0 → B = 4.000, P = 3.000 (CUKUP).<br><br><b>Jebakan &amp; Variasi:</b> Waspadai jebakan jika (II) ternyata hanya kelipatan dari (I); saat itu jawabannya menjadi E (tidak cukup)."
  },
  { // No 26
    sub: "Figural (Analogi)", sub2: "",
    q: "Tentukan gambar yang tepat menggantikan tanda (?) dengan pola perubahan yang sama seperti pasangan pertama.<br><img data-iw=\"670\" style=\"max-width:100%;border-radius:8px;margin:6px 0;display:block;background:#fff;\" src=\"images/tryout-tiu8/soal26.png\" alt=\"Soal 26\">",
    opt: ["<img data-iw=\"120\" style=\"display:block;max-width:100%;height:auto;background:#fff;\" src=\"images/tryout-tiu8/soal26a.png\" alt=\"Gambar A\">", "<img data-iw=\"120\" style=\"display:block;max-width:100%;height:auto;background:#fff;\" src=\"images/tryout-tiu8/soal26b.png\" alt=\"Gambar B\">", "<img data-iw=\"120\" style=\"display:block;max-width:100%;height:auto;background:#fff;\" src=\"images/tryout-tiu8/soal26c.png\" alt=\"Gambar C\">", "<img data-iw=\"120\" style=\"display:block;max-width:100%;height:auto;background:#fff;\" src=\"images/tryout-tiu8/soal26d.png\" alt=\"Gambar D\">", "<img data-iw=\"120\" style=\"display:block;max-width:100%;height:auto;background:#fff;\" src=\"images/tryout-tiu8/soal26e.png\" alt=\"Gambar E\">"],
    a: 3,
    pembahasan: "<b>Figural — Analogi Gambar 1</b><br><br><b>Cara Cepat:</b> Eliminasi cepat: luar harus putih &amp; mengarah ke bawah (sisa A, D). Cek poligon dalam harus segilima hitam → D.<br><br><b>Konsep:</b> Tiga aturan simultan dari gambar 1 ke 2: (1) bangun rumah berputar 90° searah jarum jam (CW); (2) warna luar dan dalam saling bertukar (putih↔hitam); (3) sisi poligon dalam bertambah +1 (3→4). Terapkan pada gambar 3: arah 0°→270° (bawah), luar hitam→putih, dalam putih→hitam dengan sisi 4→5 (segilima).<br><br><b>Jebakan &amp; Variasi:</b> Pada analogi multi-aturan, prioritaskan atribut paling mencolok (warna/arah luar) untuk memangkas opsi dalam hitungan detik."
  },
  { // No 27
    sub: "Figural (Analogi)", sub2: "",
    q: "Cermati perubahan posisi titik, garis diagonal, serta ukuran bangun dalam dan luar.<br><img data-iw=\"670\" style=\"max-width:100%;border-radius:8px;margin:6px 0;display:block;background:#fff;\" src=\"images/tryout-tiu8/soal27.png\" alt=\"Soal 27\">",
    opt: ["<img data-iw=\"120\" style=\"display:block;max-width:100%;height:auto;background:#fff;\" src=\"images/tryout-tiu8/soal27a.png\" alt=\"Gambar A\">", "<img data-iw=\"120\" style=\"display:block;max-width:100%;height:auto;background:#fff;\" src=\"images/tryout-tiu8/soal27b.png\" alt=\"Gambar B\">", "<img data-iw=\"120\" style=\"display:block;max-width:100%;height:auto;background:#fff;\" src=\"images/tryout-tiu8/soal27c.png\" alt=\"Gambar C\">", "<img data-iw=\"120\" style=\"display:block;max-width:100%;height:auto;background:#fff;\" src=\"images/tryout-tiu8/soal27d.png\" alt=\"Gambar D\">", "<img data-iw=\"120\" style=\"display:block;max-width:100%;height:auto;background:#fff;\" src=\"images/tryout-tiu8/soal27e.png\" alt=\"Gambar E\">"],
    a: 1,
    pembahasan: "<b>Figural — Analogi Gambar 2</b><br><br><b>Cara Cepat:</b> Cek diagonal harus '/' (gugur A), titik harus di kiri (gugur C), luar belah ketupat (gugur D), dalam segitiga → B.<br><br><b>Konsep:</b> Tiga aturan simultan: (1) bentuk luar dan dalam bertukar peran &amp; ukuran; (2) garis diagonal putus-putus berputar 90° (/ ↔ \\); (3) titik hitam di tepi dicerminkan kiri-kanan (L ↔ R). Dari segitiga luar &amp; belah ketupat dalam dengan diagonal '\\' dan titik R → belah ketupat luar, segitiga dalam, diagonal '/', titik L.<br><br><b>Jebakan &amp; Variasi:</b> Jangan lupa memverifikasi atribut latar belakang (seperti garis putus-putus/diagonal) karena sering menjadi pembeda antara dua opsi terakhir."
  },
  { // No 28
    sub: "Figural (Analogi)", sub2: "",
    q: "Tentukan gambar keempat berdasarkan perubahan kuadran, jumlah garis, bentuk, dan warna.<br><img data-iw=\"670\" style=\"max-width:100%;border-radius:8px;margin:6px 0;display:block;background:#fff;\" src=\"images/tryout-tiu8/soal28.png\" alt=\"Soal 28\">",
    opt: ["<img data-iw=\"120\" style=\"display:block;max-width:100%;height:auto;background:#fff;\" src=\"images/tryout-tiu8/soal28a.png\" alt=\"Gambar A\">", "<img data-iw=\"120\" style=\"display:block;max-width:100%;height:auto;background:#fff;\" src=\"images/tryout-tiu8/soal28b.png\" alt=\"Gambar B\">", "<img data-iw=\"120\" style=\"display:block;max-width:100%;height:auto;background:#fff;\" src=\"images/tryout-tiu8/soal28c.png\" alt=\"Gambar C\">", "<img data-iw=\"120\" style=\"display:block;max-width:100%;height:auto;background:#fff;\" src=\"images/tryout-tiu8/soal28d.png\" alt=\"Gambar D\">", "<img data-iw=\"120\" style=\"display:block;max-width:100%;height:auto;background:#fff;\" src=\"images/tryout-tiu8/soal28e.png\" alt=\"Gambar E\">"],
    a: 4,
    pembahasan: "<b>Figural — Analogi Gambar 3</b><br><br><b>Cara Cepat:</b> Cari opsi dengan 2 garis vertikal di kiri-bawah (BL) dan persegi hitam di kiri-atas (TL) → E.<br><br><b>Konsep:</b> Tiga aturan simultan: (1) setiap kelompok berpindah ke kuadran diagonal seberang (+2 langkah CW); (2) jumlah garis vertikal berkurang 1; (3) bentuk penanda bertukar (persegi ↔ belah ketupat) dan warnanya terbalik (putih ↔ hitam). Dari TR(3 garis) &amp; BR(belah ketupat putih) → BL(2 garis) &amp; TL(persegi hitam).<br><br><b>Jebakan &amp; Variasi:</b> Pergerakan diagonal selalu memindahkan kuadran TL↔BR dan TR↔BL secara berpasangan."
  },
  { // No 29
    sub: "Figural (Serial)", sub2: "",
    q: "Tentukan gambar kelima yang melanjutkan pola perubahan bangun, jarum, dan titik sudut.<br><img data-iw=\"670\" style=\"max-width:100%;border-radius:8px;margin:6px 0;display:block;background:#fff;\" src=\"images/tryout-tiu8/soal29.png\" alt=\"Soal 29\">",
    opt: ["<img data-iw=\"120\" style=\"display:block;max-width:100%;height:auto;background:#fff;\" src=\"images/tryout-tiu8/soal29a.png\" alt=\"Gambar A\">", "<img data-iw=\"120\" style=\"display:block;max-width:100%;height:auto;background:#fff;\" src=\"images/tryout-tiu8/soal29b.png\" alt=\"Gambar B\">", "<img data-iw=\"120\" style=\"display:block;max-width:100%;height:auto;background:#fff;\" src=\"images/tryout-tiu8/soal29c.png\" alt=\"Gambar C\">", "<img data-iw=\"120\" style=\"display:block;max-width:100%;height:auto;background:#fff;\" src=\"images/tryout-tiu8/soal29d.png\" alt=\"Gambar D\">", "<img data-iw=\"120\" style=\"display:block;max-width:100%;height:auto;background:#fff;\" src=\"images/tryout-tiu8/soal29e.png\" alt=\"Gambar E\">"],
    a: 2,
    pembahasan: "<b>Figural — Serial Gambar 1</b><br><br><b>Cara Cepat:</b> Langkah ke-5 kembali seperti pola langkah ke-1 untuk panah (atas) dan titik (TL hitam), tinggal cek sisi=7 → C.<br><br><b>Konsep:</b> Tiga aturan serial (1→5): (1) jumlah sisi poligon bertambah +1 (3→4→5→6→7); (2) panah dalam berputar 90° CW tiap langkah (atas→kanan→bawah→kiri→atas); (3) titik sudut bergerak CCW (TL→BL→BR→TR→TL) sambil berganti warna (hitam→putih→hitam→putih→hitam).<br><br><b>Jebakan &amp; Variasi:</b> Pola rotasi 90° selalu berulang setiap 4 langkah; gunakan prinsip periodik agar tidak perlu menggambar ulang di kertas."
  },
  { // No 30
    sub: "Figural (Serial)", sub2: "",
    q: "Amati pergerakan titik hitam di tepi, segitiga putih di diagonal, dan posisi batang indikator.<br><img data-iw=\"670\" style=\"max-width:100%;border-radius:8px;margin:6px 0;display:block;background:#fff;\" src=\"images/tryout-tiu8/soal30.png\" alt=\"Soal 30\">",
    opt: ["<img data-iw=\"120\" style=\"display:block;max-width:100%;height:auto;background:#fff;\" src=\"images/tryout-tiu8/soal30a.png\" alt=\"Gambar A\">", "<img data-iw=\"120\" style=\"display:block;max-width:100%;height:auto;background:#fff;\" src=\"images/tryout-tiu8/soal30b.png\" alt=\"Gambar B\">", "<img data-iw=\"120\" style=\"display:block;max-width:100%;height:auto;background:#fff;\" src=\"images/tryout-tiu8/soal30c.png\" alt=\"Gambar C\">", "<img data-iw=\"120\" style=\"display:block;max-width:100%;height:auto;background:#fff;\" src=\"images/tryout-tiu8/soal30d.png\" alt=\"Gambar D\">", "<img data-iw=\"120\" style=\"display:block;max-width:100%;height:auto;background:#fff;\" src=\"images/tryout-tiu8/soal30e.png\" alt=\"Gambar E\">"],
    a: 0,
    pembahasan: "<b>Figural — Serial Gambar 2</b><br><br><b>Cara Cepat:</b> Cek batang harus di atas (gugur B), segitiga di kiri-atas (gugur D, E), titik di tengah-atas → A.<br><br><b>Konsep:</b> Tiga aturan serial: (1) titik hitam pada tepi grid 3×3 melompat +2 sel CW (T→R→B→L→T); (2) segitiga putih memantul sepanjang diagonal (0,0)→(1,1)→(2,2)→(1,1)→(0,0); (3) batang indikator bergantian Atas–Bawah (T→B→T→B→T).<br><br><b>Jebakan &amp; Variasi:</b> Pada grid mikro 3×3, lacak setiap simbol secara terpisah baris demi baris agar mata tidak bingung."
  },
  { // No 31
    sub: "Figural (Serial)", sub2: "",
    q: "Tentukan gambar berikutnya berdasarkan perputaran dua jarum dan siklus arsiran lingkaran tengah.<br><img data-iw=\"670\" style=\"max-width:100%;border-radius:8px;margin:6px 0;display:block;background:#fff;\" src=\"images/tryout-tiu8/soal31.png\" alt=\"Soal 31\">",
    opt: ["<img data-iw=\"120\" style=\"display:block;max-width:100%;height:auto;background:#fff;\" src=\"images/tryout-tiu8/soal31a.png\" alt=\"Gambar A\">", "<img data-iw=\"120\" style=\"display:block;max-width:100%;height:auto;background:#fff;\" src=\"images/tryout-tiu8/soal31b.png\" alt=\"Gambar B\">", "<img data-iw=\"120\" style=\"display:block;max-width:100%;height:auto;background:#fff;\" src=\"images/tryout-tiu8/soal31c.png\" alt=\"Gambar C\">", "<img data-iw=\"120\" style=\"display:block;max-width:100%;height:auto;background:#fff;\" src=\"images/tryout-tiu8/soal31d.png\" alt=\"Gambar D\">", "<img data-iw=\"120\" style=\"display:block;max-width:100%;height:auto;background:#fff;\" src=\"images/tryout-tiu8/soal31e.png\" alt=\"Gambar E\">"],
    a: 1,
    pembahasan: "<b>Figural — Serial Gambar 3</b><br><br><b>Cara Cepat:</b> Langkah ke-5: panjang ke atas, pendek ke kiri, tengah arsir miring → B.<br><br><b>Konsep:</b> Tiga aturan serial: (1) jarum panah panjang berputar +90° CW (90→0→270→180→90°/atas); (2) jarum titik pendek berputar +45° CCW (0→45→90→135→180°/kiri); (3) lingkaran tengah bersiklus 3 (putih → arsir miring → hitam → putih → arsir miring).<br><br><b>Jebakan &amp; Variasi:</b> Jika ada dua jarum berbeda kecepatan, selalu lacak jarum yang siklusnya lebih kecil (biasanya 90° atau 45°) secara terpisah."
  },
  { // No 32
    sub: "Figural (Matriks)", sub2: "",
    q: "Tentukan gambar pada petak (?) berdasarkan hubungan antara kolom 1, kolom 2, dan kolom 3 tiap baris.<br><img data-iw=\"340\" style=\"max-width:100%;border-radius:8px;margin:6px 0;display:block;background:#fff;\" src=\"images/tryout-tiu8/soal32.png\" alt=\"Soal 32\">",
    opt: ["<img data-iw=\"120\" style=\"display:block;max-width:100%;height:auto;background:#fff;\" src=\"images/tryout-tiu8/soal32a.png\" alt=\"Gambar A\">", "<img data-iw=\"120\" style=\"display:block;max-width:100%;height:auto;background:#fff;\" src=\"images/tryout-tiu8/soal32b.png\" alt=\"Gambar B\">", "<img data-iw=\"120\" style=\"display:block;max-width:100%;height:auto;background:#fff;\" src=\"images/tryout-tiu8/soal32c.png\" alt=\"Gambar C\">", "<img data-iw=\"120\" style=\"display:block;max-width:100%;height:auto;background:#fff;\" src=\"images/tryout-tiu8/soal32d.png\" alt=\"Gambar D\">", "<img data-iw=\"120\" style=\"display:block;max-width:100%;height:auto;background:#fff;\" src=\"images/tryout-tiu8/soal32e.png\" alt=\"Gambar E\">"],
    a: 4,
    pembahasan: "<b>Figural — Matriks 3×3 (Irisan Garis)</b><br><br><b>Cara Cepat:</b> Cek segmen yang wajib ada di keduanya: garis bawah (B), kiri (L), dan diagonal turun (D2) → E.<br><br><b>Konsep:</b> Aturan overlay irisan (AND) tiap baris: segmen garis pada Kolom 3 HANYA muncul jika segmen tersebut ada pada KEDUA Kolom 1 dan Kolom 2. Baris 3: K1={T,B,L,D1,D2} dan K2={B,R,L,D2,H}. Irisannya K1 ∩ K2 = {B, L, D2}. Keterangan: T = atas, B = bawah, L = kiri, R = kanan, H = garis tengah mendatar, V = garis tengah tegak, D1 = diagonal naik (/), D2 = diagonal turun (\\).<br><br><b>Jebakan &amp; Variasi:</b> Pada matriks garis 3×3, selalu bedakan 4 operasi himpunan umum: gabungan (OR), irisan (AND), selisih (K1−K2), dan simetri/beda (XOR)."
  },
  { // No 33
    sub: "Figural (Matriks)", sub2: "",
    q: "Perhatikan hubungan jumlah batang vertikal dan titik hitam pada setiap baris matriks.<br><img data-iw=\"340\" style=\"max-width:100%;border-radius:8px;margin:6px 0;display:block;background:#fff;\" src=\"images/tryout-tiu8/soal33.png\" alt=\"Soal 33\">",
    opt: ["<img data-iw=\"120\" style=\"display:block;max-width:100%;height:auto;background:#fff;\" src=\"images/tryout-tiu8/soal33a.png\" alt=\"Gambar A\">", "<img data-iw=\"120\" style=\"display:block;max-width:100%;height:auto;background:#fff;\" src=\"images/tryout-tiu8/soal33b.png\" alt=\"Gambar B\">", "<img data-iw=\"120\" style=\"display:block;max-width:100%;height:auto;background:#fff;\" src=\"images/tryout-tiu8/soal33c.png\" alt=\"Gambar C\">", "<img data-iw=\"120\" style=\"display:block;max-width:100%;height:auto;background:#fff;\" src=\"images/tryout-tiu8/soal33d.png\" alt=\"Gambar D\">", "<img data-iw=\"120\" style=\"display:block;max-width:100%;height:auto;background:#fff;\" src=\"images/tryout-tiu8/soal33e.png\" alt=\"Gambar E\">"],
    a: 3,
    pembahasan: "<b>Figural — Matriks 3×3 (Batang &amp; Titik)</b><br><br><b>Cara Cepat:</b> Hitung terpisah: batang |4−2|=2, titik 2+4=6 → D.<br><br><b>Konsep:</b> Dua aturan aritmetika terpisah tiap baris: (1) Batang K3 = |Batang K1 − Batang K2|. Baris 3: |4 − 2| = 2 batang; (2) Titik K3 = Titik K1 + Titik K2. Baris 3: 2 + 4 = 6 titik.<br><br><b>Jebakan &amp; Variasi:</b> Jika ada dua jenis simbol berbeda di kiri dan kanan petak, keduanya hampir pasti menggunakan operasi hitung berbeda."
  },
  { // No 34
    sub: "Figural (Matriks)", sub2: "",
    q: "Tentukan gambar yang tepat melengkapi pola bentuk bingkai, arsiran isi, dan arah panah.<br><img data-iw=\"340\" style=\"max-width:100%;border-radius:8px;margin:6px 0;display:block;background:#fff;\" src=\"images/tryout-tiu8/soal34.png\" alt=\"Soal 34\">",
    opt: ["<img data-iw=\"120\" style=\"display:block;max-width:100%;height:auto;background:#fff;\" src=\"images/tryout-tiu8/soal34a.png\" alt=\"Gambar A\">", "<img data-iw=\"120\" style=\"display:block;max-width:100%;height:auto;background:#fff;\" src=\"images/tryout-tiu8/soal34b.png\" alt=\"Gambar B\">", "<img data-iw=\"120\" style=\"display:block;max-width:100%;height:auto;background:#fff;\" src=\"images/tryout-tiu8/soal34c.png\" alt=\"Gambar C\">", "<img data-iw=\"120\" style=\"display:block;max-width:100%;height:auto;background:#fff;\" src=\"images/tryout-tiu8/soal34d.png\" alt=\"Gambar D\">", "<img data-iw=\"120\" style=\"display:block;max-width:100%;height:auto;background:#fff;\" src=\"images/tryout-tiu8/soal34e.png\" alt=\"Gambar E\">"],
    a: 2,
    pembahasan: "<b>Figural — Matriks 3×3 (Latin Square)</b><br><br><b>Cara Cepat:</b> Cek yang belum muncul di baris 3 satu per satu: bingkai=persegi, isi=putih, panah=atas → C.<br><br><b>Konsep:</b> Aturan Latin Square 3 atribut: setiap baris dan kolom wajib memuat tepat satu dari masing-masing bingkai (lingkaran, persegi, belah ketupat), isi (putih, arsir miring, hitam), dan arah panah (atas, kanan, bawah). Baris 3 kehilangan: bingkai persegi, isi putih, dan panah atas.<br><br><b>Jebakan &amp; Variasi:</b> Untuk Latin Square, verifikasi cepat lewat kolom 3 sebagai penguji silang agar bebas dari salah lihat."
  },
  { // No 35
    sub: "Figural (Matriks)", sub2: "",
    q: "Tentukan gambar pada petak (?) berdasarkan rotasi bangun L, posisi titik sudut, dan warna.<br><img data-iw=\"340\" style=\"max-width:100%;border-radius:8px;margin:6px 0;display:block;background:#fff;\" src=\"images/tryout-tiu8/soal35.png\" alt=\"Soal 35\">",
    opt: ["<img data-iw=\"120\" style=\"display:block;max-width:100%;height:auto;background:#fff;\" src=\"images/tryout-tiu8/soal35a.png\" alt=\"Gambar A\">", "<img data-iw=\"120\" style=\"display:block;max-width:100%;height:auto;background:#fff;\" src=\"images/tryout-tiu8/soal35b.png\" alt=\"Gambar B\">", "<img data-iw=\"120\" style=\"display:block;max-width:100%;height:auto;background:#fff;\" src=\"images/tryout-tiu8/soal35c.png\" alt=\"Gambar C\">", "<img data-iw=\"120\" style=\"display:block;max-width:100%;height:auto;background:#fff;\" src=\"images/tryout-tiu8/soal35d.png\" alt=\"Gambar D\">", "<img data-iw=\"120\" style=\"display:block;max-width:100%;height:auto;background:#fff;\" src=\"images/tryout-tiu8/soal35e.png\" alt=\"Gambar E\">"],
    a: 1,
    pembahasan: "<b>Figural — Matriks 3×3 (Rotasi + Warna)</b><br><br><b>Cara Cepat:</b> Di diagonal utama matriks dengan aturan kanan↔bawah saling berlawanan, bentuk dan sudut di pojok (3,3) identik dengan (1,1) → B.<br><br><b>Konsep:</b> Tiga aturan matriks (baris &amp; kolom): (1) ke kanan bangun L berputar 90° CW dan ke bawah 90° CCW; (2) titik sudut bergerak +1 CW ke kanan dan −1 CCW ke bawah; (3) warna bangun L berganti pola papan catur (putih/hitam). Maka di (baris 3, kolom 3): rotasi = −180° + 180° = 0° (sama seperti pojok kiri-atas), titik = TL, warna = putih.<br><br><b>Jebakan &amp; Variasi:</b> Kenali simetri diagonal matriks: perubahan berlawanan antara arah kanan dan bawah selalu membuat sel (2,2) dan (3,3) serupa dengan (1,1)."
  }
  ],
  tkp: []
};
// Pendaftaran ke aplikasi (jangan dihapus)
(window.TRYOUT_REG = window.TRYOUT_REG || {})[tryoutTIU8.no] = tryoutTIU8;
