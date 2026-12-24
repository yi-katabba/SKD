// TryOut-TIU3.js - Try Out TIU 3 (TIU Verbal & Figural, 100 soal).
// Sumber: Bank 100 Soal TIU Verbal dan Figural SKD 2026 + Kunci dan Pembahasan Lengkap.
var tryoutTIU3 = {
  no: 103,
  nama: "Try Out TIU 3 (Verbal dan Figural)",
  label: "TIU",
  durasi: 100,   // menit; bisa diubah admin lewat "Atur Waktu"
  passing: { TIU: 230 },   // proporsi 80/175 dari skor maks. 500
  urut: 4,
  twk: [],
  tiu: [
  { // No 1
    sub: "Verbal (Silogisme)", sub2: "",
    q: "Semua arsiparis di instansi X menguasai sistem kearsipan digital. Sebagian pegawai yang menguasai sistem kearsipan digital bukan lulusan ilmu perpustakaan. Simpulan yang paling tepat adalah ...",
    opt: ["Semua arsiparis di instansi X bukan lulusan ilmu perpustakaan.", "Sebagian arsiparis di instansi X pasti lulusan ilmu perpustakaan.", "Semua yang menguasai sistem kearsipan digital adalah arsiparis instansi X.", "Tidak dapat disimpulkan apakah ada arsiparis instansi X yang lulusan ilmu perpustakaan atau tidak.", "Sebagian lulusan ilmu perpustakaan tidak menguasai sistem kearsipan digital."],
    a: 3,
    pembahasan: "<b>Trik Cepat (±30 detik):</b> Cek penengah (arsiparis → menguasai digital ← bukan ilmu perpustakaan). Karena kuantor tengah tidak mencakup seluruh \"yang menguasai digital\", irisan antara arsiparis dan ilmu perpustakaan tidak bisa dipastikan! Langsung pilih opsi \"Tidak dapat disimpulkan\".<br><br><b>Analisis Logika:</b> Premis 1: Semua A ⊂ D. Premis 2: Sebagian D ⊄ P. Bagian D yang bukan P bisa berada di dalam A ataupun di luar A. Maka tidak sah menyimpulkan pasti ada atau pasti tidak ada arsiparis yang lulusan ilmu perpustakaan."
  },
  { // No 2
    sub: "Verbal (Silogisme)", sub2: "",
    q: "Tidak satu pun peserta pelatihan yang melanggar tata tertib boleh mengikuti ujian sertifikasi. Semua peserta kelompok B diperbolehkan mengikuti ujian sertifikasi. Simpulan yang sah adalah ...",
    opt: ["Sebagian peserta kelompok B melanggar tata tertib.", "Tidak satu pun peserta kelompok B yang melanggar tata tertib.", "Semua yang tidak melanggar tata tertib adalah peserta kelompok B.", "Sebagian yang mengikuti ujian sertifikasi bukan peserta kelompok B.", "Semua peserta kelompok B tidak mengikuti ujian sertifikasi."],
    a: 1,
    pembahasan: "<b>Trik Cepat (±30 detik):</b> Tidak ada pelanggar ikut ujian = semua peserta ujian bebas pelanggaran. Kelompok B ikut ujian → otomatis Kelompok B tidak melanggar tata tertib.<br><br><b>Analisis Logika:</b> M → ¬ U (kontraposisi: U → ¬ M). Karena B → U, maka secara transitif B → ¬ M (tidak satu pun peserta kelompok B melanggar tata tertib)."
  },
  { // No 3
    sub: "Verbal (Silogisme)", sub2: "",
    q: "Jika anggaran perjalanan dinas disetujui, maka seluruh rapat koordinasi dilaksanakan secara luring. Pada bulan ini, sebagian rapat koordinasi dilaksanakan secara daring (tidak luring). Simpulan yang pasti benar adalah ...",
    opt: ["Anggaran perjalanan dinas bulan ini tidak disetujui.", "Sebagian anggaran perjalanan dinas disetujui bulan ini.", "Semua rapat koordinasi bulan ini dilaksanakan secara daring.", "Jika anggaran tidak disetujui, semua rapat pasti dilaksanakan secara daring.", "Bulan depan rapat koordinasi kembali dilaksanakan secara luring."],
    a: 0,
    pembahasan: "<b>Trik Cepat (±35 detik):</b> Modus Tollens! Jika disetujui (P), maka seluruh rapat luring (Q). Faktanya sebagian daring (¬ Q terpenuhi). Maka ¬ P: anggaran tidak disetujui.<br><br><b>Analisis Logika:</b> Negasi dari \"seluruh rapat luring\" adalah \"ada/sebagian rapat tidak luring (daring)\". Karena akibat salah, sebab (P) pasti salah."
  },
  { // No 4
    sub: "Verbal (Silogisme)", sub2: "",
    q: "Semua pegawai negeri wajib memiliki integritas tinggi. Tidak semua pegawai yang memiliki integritas tinggi bersedia ditempatkan di daerah terpencil. Simpulan yang paling tepat adalah ...",
    opt: ["Tidak satu pun pegawai negeri yang bersedia ditempatkan di daerah terpencil.", "Sebagian pegawai negeri tidak memiliki integritas tinggi.", "Semua pegawai yang bersedia ditempatkan di daerah terpencil adalah pegawai negeri.", "Ada pegawai berintegritas tinggi yang tidak bersedia ditempatkan di daerah terpencil.", "Semua pegawai negeri pasti bersedia ditempatkan di daerah terpencil."],
    a: 3,
    pembahasan: "<b>Trik Cepat (±30 detik):</b> Hati-hati jebakan! \"Tidak semua A itu B\" berarti \"Ada A yang bukan B\" (sebagian tidak). Premis 2 langsung menegaskan ada pegawai berintegritas tinggi yang tidak bersedia ke daerah terpencil (D), tanpa harus mengaitkannya dengan status pegawai negeri (yang belum tentu ada di irisan tersebut).<br><br><b>Analisis Logika:</b> Premis 1: PN ⊂ IT. Premis 2: ∃ x ∈ IT, x ∉ DT. Irisan PN dan ¬ DT belum pasti, tetapi pernyataan D adalah parafrase langsung yang pasti sah dari Premis 2."
  },
  { // No 5
    sub: "Verbal (Silogisme)", sub2: "",
    q: "Sebagian dokumen tender tidak lolos verifikasi administrasi. Semua dokumen yang tidak lolos verifikasi administrasi dikembalikan kepada penyedia jasa. Simpulan yang tepat adalah ...",
    opt: ["Semua dokumen tender dikembalikan kepada penyedia jasa.", "Sebagian dokumen tender dikembalikan kepada penyedia jasa.", "Tidak ada dokumen tender yang lolos verifikasi administrasi.", "Semua dokumen yang dikembalikan kepada penyedia jasa adalah dokumen tender.", "Sebagian dokumen yang dikembalikan bukan berasal dari penyedia jasa."],
    a: 1,
    pembahasan: "<b>Trik Cepat (±25 detik):</b> \"Sebagian X tidak Y\" + \"Semua tidak Y dikembalikan\" → langsung simpulkan \"Sebagian X dikembalikan\".<br><br><b>Analisis Logika:</b> Jika T₁ ⊂ T adalah dokumen tender yang tidak lolos, dan seluruh himpunan tidak lolos dikembalikan (K), maka T₁ ⊂ K, sehingga sebagian dokumen tender dikembalikan."
  },
  { // No 6
    sub: "Verbal (Silogisme)", sub2: "",
    q: "Tidak ada pejabat pengadaan yang merangkap menjadi anggota tim pemeriksa barang. Sebagian anggota tim pemeriksa barang adalah auditor internal. Simpulan yang pasti benar adalah ...",
    opt: ["Semua auditor internal bukan pejabat pengadaan.", "Sebagian auditor internal adalah pejabat pengadaan.", "Tidak ada auditor internal yang menjadi anggota tim pemeriksa barang.", "Sebagian pejabat pengadaan adalah auditor internal.", "Sebagian auditor internal bukan pejabat pengadaan."],
    a: 4,
    pembahasan: "<b>Trik Cepat (±30 detik):</b> Tidak ada PP = TP. Sebagian TP = AI. Maka irisan AI yang masuk TP pasti bukan PP → \"Sebagian auditor internal bukan pejabat pengadaan\".<br><br><b>Analisis Logika:</b> PP ∩ TP = ∅ dan TP ∩ AI ≠ ∅. Anggota di TP ∩ AI tidak mungkin berada di PP, sehingga pasti sebagian AI ∉ PP."
  },
  { // No 7
    sub: "Verbal (Silogisme)", sub2: "",
    q: "Semua peserta seleksi tahap akhir lulus tes kompetensi dasar. Semua yang lulus tes kompetensi dasar memiliki skor di atas nilai ambang batas. Tidak satu pun orang yang memiliki skor di atas nilai ambang batas berasal dari kelompok Z. Simpulan yang sah adalah ...",
    opt: ["Sebagian peserta seleksi tahap akhir berasal dari kelompok Z.", "Tidak satu pun peserta seleksi tahap akhir yang berasal dari kelompok Z.", "Semua yang tidak berasal dari kelompok Z adalah peserta seleksi tahap akhir.", "Sebagian yang memiliki skor di atas ambang batas bukan peserta seleksi tahap akhir.", "Semua anggota kelompok Z tidak lulus karena tidak ikut tes kompetensi dasar."],
    a: 1,
    pembahasan: "<b>Trik Cepat (±35 detik):</b> Rantai kuantor \"Semua – Semua – Tidak satu pun\": Seleksi Akhir ⊂ Lulus TKD ⊂ Skor &gt; Ambang Batas, dan terpisah total dari Kelompok Z. Maka tidak satu pun dari Seleksi Akhir berasal dari Z.<br><br><b>Analisis Logika:</b> SA → L → AB → ¬ Z. Secara transitif, SA → ¬ Z."
  },
  { // No 8
    sub: "Verbal (Silogisme)", sub2: "",
    q: "Jika sistem keamanan jaringan diperbarui, maka akses basis data memerlukan verifikasi dua langkah. Jika akses basis data memerlukan verifikasi dua langkah, maka waktu masuk sistem bertambah lima detik. Hari ini sistem keamanan jaringan tidak diperbarui. Simpulan yang paling tepat adalah ...",
    opt: ["Waktu masuk sistem hari ini tidak bertambah lima detik.", "Akses basis data hari ini tidak memerlukan verifikasi dua langkah.", "Waktu masuk sistem hari ini berkurang lima detik.", "Tidak dapat ditarik kesimpulan mengenai perlu tidaknya verifikasi dua langkah hari ini.", "Sistem keamanan jaringan akan diperbarui besok."],
    a: 3,
    pembahasan: "<b>Trik Cepat (±30 detik):</b> Jebakan denying the antecedent (ingkaran anteseden)! \"Jika P maka Q; faktanya ¬ P\" → tidak dapat disimpulkan apakah Q terjadi atau tidak (bisa saja verifikasi 2 langkah tetap aktif karena alasan lain).<br><br><b>Analisis Logika:</b> P → Q → R, diketahui ¬ P. Dalam logika implikasi, saat P salah, nilai Q dan R bisa benar ataupun salah."
  },
  { // No 9
    sub: "Verbal (Silogisme)", sub2: "",
    q: "Semua analis data menguasai bahasa pemrograman Python. Sebagian analis data juga menguasai SQL. Tidak ada orang yang menguasai SQL yang bekerja di divisi arsip fisik. Simpulan yang pasti benar adalah ...",
    opt: ["Tidak satu pun analis data bekerja di divisi arsip fisik.", "Sebagian analis data tidak bekerja di divisi arsip fisik.", "Semua orang yang menguasai Python adalah analis data.", "Sebagian pegawai divisi arsip fisik menguasai Python.", "Semua yang bekerja di divisi arsip fisik tidak menguasai Python."],
    a: 1,
    pembahasan: "<b>Trik Cepat (±30 detik):</b> Premis 1 hanya pengalih (distractor). Fokus ke Premis 2 &amp; 3: Sebagian Analis Data kuasai SQL, dan tidak ada penguasai SQL di arsip fisik → sebagian analis data tidak bekerja di arsip fisik.<br><br><b>Analisis Logika:</b> ∃ x ∈ AD ∩ SQL, dan SQL ∩ AF = ∅. Jadi x ∉ AF, berarti sebagian AD ∉ AF."
  },
  { // No 10
    sub: "Verbal (Silogisme)", sub2: "",
    q: "Jika seorang pegawai bekerja lembur di hari libur, ia menerima kompensasi uang makan atau cuti pengganti. Pegawai R bekerja lembur di hari libur, tetapi ia tidak menerima cuti pengganti. Selain itu, semua pegawai yang menerima kompensasi uang makan wajib menyerahkan laporan harian. Simpulan yang pasti benar adalah ...",
    opt: ["Pegawai R tidak wajib menyerahkan laporan harian.", "Pegawai R menerima cuti pengganti dan uang makan.", "Pegawai R wajib menyerahkan laporan harian.", "Semua pegawai yang menyerahkan laporan harian bekerja lembur di hari libur.", "Pegawai R tidak bekerja lembur di hari libur."],
    a: 2,
    pembahasan: "<b>Trik Cepat (±40 detik):</b> Silogisme disjungtif: R lembur → dapat (Uang Makan ATAU Cuti). Tidak dapat Cuti → pasti dapat Uang Makan → wajib menyerahkan laporan harian.<br><br><b>Analisis Logika:</b> L → (UM ∨ C). Diketahui L ∧ ¬ C ⇒ UM. Karena UM → LH, maka R wajib LH."
  },
  { // No 11
    sub: "Verbal (Silogisme)", sub2: "",
    q: "Semua kendaraan dinas operasional berwarna hitam atau perak. Sebagian kendaraan dinas operasional yang berwarna hitam menggunakan bahan bakar listrik. Tidak ada kendaraan berbahan bakar listrik yang dikenai uji emisi gas buang. Simpulan yang paling tepat adalah ...",
    opt: ["Semua kendaraan dinas operasional tidak dikenai uji emisi gas buang.", "Sebagian kendaraan dinas operasional berwarna perak tidak dikenai uji emisi gas buang.", "Semua kendaraan yang tidak dikenai uji emisi gas buang berwarna hitam.", "Sebagian kendaraan dinas operasional tidak dikenai uji emisi gas buang.", "Tidak ada kendaraan dinas operasional berwarna hitam yang menggunakan bahan bakar listrik."],
    a: 3,
    pembahasan: "<b>Trik Cepat (±35 detik):</b> \"Sebagian kendaraan dinas (hitam) berbahan bakar listrik\" + \"Tidak ada listrik uji emisi\" → langsung simpulkan \"Sebagian kendaraan dinas operasional tidak dikenai uji emisi\".<br><br><b>Analisis Logika:</b> Ada subhimpunan kendaraan dinas berwarna hitam yang listrik (Klistrik ≠ ∅). Seluruh kendaraan listrik bebas uji emisi (¬ UE). Maka sebagian kendaraan dinas tidak dikenai uji emisi."
  },
  { // No 12
    sub: "Verbal (Silogisme)", sub2: "",
    q: "Dalam rapat pimpinan diputuskan bahwa seluruh proyek infrastruktur yang nilai kontraknya melampaui pagu tahunan harus menjalani audit investigatif sebelum pencairan termin terakhir. Proyek pembangunan jembatan di wilayah utara ternyata belum menjalani audit investigatif hingga akhir bulan ini. Simpulan yang pasti benar dari informasi tersebut adalah ...",
    opt: ["Proyek pembangunan jembatan di wilayah utara nilai kontraknya tidak melampaui pagu tahunan.", "Proyek pembangunan jembatan di wilayah utara pasti gagal mencairkan termin terakhir selamanya.", "Jika nilai kontrak proyek pembangunan jembatan melampaui pagu tahunan, maka termin terakhirnya belum boleh dicairkan.", "Semua proyek yang belum menjalani audit investigatif adalah proyek jembatan.", "Termin terakhir proyek pembangunan jembatan sudah dicairkan tanpa audit."],
    a: 2,
    pembahasan: "<b>Trik Cepat (±40 detik):</b> Aturan: P (melampaui pagu) → Q (harus audit sebelum termin akhir). Fakta: belum audit (¬ Qsaat ini). Jika P benar, maka termin akhir belum boleh dicairkan!<br><br><b>Analisis Logika:</b> Jangan melompat menyimpulkan \"nilai kontraknya tidak melampaui pagu\" (opsi A), karena bisa saja melampaui pagu dan memang pencairannya ditahan. Opsi C tepat menjaga kondisi bersyarat tersebut."
  },
  { // No 13
    sub: "Verbal (Silogisme)", sub2: "",
    q: "Kementerian menetapkan aturan bahwa setiap pegawai yang mengikuti tugas belajar penuh waktu dibebastugaskan dari jabatan strukturalnya selama masa studi. Bu Sari adalah salah satu kepala seksi yang pada semester ini tetap aktif menjalankan jabatan strukturalnya di kantor pusat. Simpulan yang tepat adalah ...",
    opt: ["Bu Sari sedang mengikuti tugas belajar paruh waktu.", "Bu Sari tidak sedang mengikuti tugas belajar penuh waktu.", "Semua kepala seksi di kantor pusat tidak pernah mengikuti tugas belajar.", "Jika Bu Sari mengundurkan diri dari jabatan struktural, ia pasti tugas belajar.", "Sebagian pegawai yang dibebastugaskan bukan mengikuti tugas belajar."],
    a: 1,
    pembahasan: "<b>Trik Cepat (±30 detik):</b> Modus Tollens: Tugas belajar penuh waktu (P) → dibebastugaskan (Q). Bu Sari aktif menjabat (¬ Q) → tidak sedang tugas belajar penuh waktu (¬ P).<br><br><b>Analisis Logika:</b> TB → ¬ Aktif. Fakta: Aktif. Kontraposisi menghasilkan ¬ TB."
  },
  { // No 14
    sub: "Verbal (Silogisme)", sub2: "",
    q: "Setiap laporan keuangan triwulan yang disetujui oleh inspektorat telah melalui tahap rekonsiliasi aset dan konfirmasi utang piutang. Pada periode ini, laporan keuangan Unit Pelayanan Terpadu belum melalui tahap konfirmasi utang piutang. Simpulan yang sah adalah ...",
    opt: ["Laporan keuangan Unit Pelayanan Terpadu telah melalui rekonsiliasi aset.", "Laporan keuangan Unit Pelayanan Terpadu pasti memiliki selisih kas.", "Laporan keuangan Unit Pelayanan Terpadu belum disetujui oleh inspektorat.", "Tidak ada laporan keuangan unit mana pun yang disetujui inspektorat periode ini.", "Inspektorat menolak seluruh laporan keuangan Unit Pelayanan Terpadu secara permanen."],
    a: 2,
    pembahasan: "<b>Trik Cepat (±30 detik):</b> Disetujui (S) → (Rekonsiliasi ∧ Konfirmasi). Belum Konfirmasi (¬ K) → syarat perlu tidak terpenuhi → pasti belum disetujui (¬ S).<br><br><b>Analisis Logika:</b> S → (R ∧ K). Karena ¬ K, maka ¬(R ∧ K), sehingga ¬ S (belum disetujui inspektorat)."
  },
  { // No 15
    sub: "Verbal (Silogisme)", sub2: "",
    q: "Seluruh peserta pelatihan kepemimpinan wajib mempresentasikan proyek perubahan di hadapan penguji eksternal pada hari kelima. Sebagian peserta pelatihan kepemimpinan yang mempresentasikan proyek perubahan memperoleh predikat sangat memuaskan dari penguji eksternal. Simpulan yang paling tepat adalah ...",
    opt: ["Semua peserta pelatihan kepemimpinan memperoleh predikat sangat memuaskan.", "Sebagian peserta pelatihan kepemimpinan memperoleh predikat sangat memuaskan.", "Tidak ada peserta pelatihan kepemimpinan yang gagal dalam presentasi.", "Semua yang memperoleh predikat sangat memuaskan adalah peserta pelatihan kepemimpinan.", "Sebagian penguji eksternal bukan berasal dari kalangan akademisi."],
    a: 1,
    pembahasan: "<b>Trik Cepat (±25 detik):</b> Premis kedua menegaskan secara eksplisit bahwa sebagian peserta pelatihan kepemimpinan yang mempresentasikan proyek perubahan memperoleh predikat sangat memuaskan → langsung sah disimpulkan sebagian peserta pelatihan kepemimpinan memperoleh predikat sangat memuaskan (B).<br><br><b>Analisis Logika:</b> Premis 1: PK ⊂ Pr. Premis 2: ∃ x ∈ (PK ∩ Pr), x ∈ SM. Maka secara deduktif ∃ x ∈ PK, x ∈ SM tanpa perlu asumsi tambahan dan tanpa menggeneralisasi menjadi \"Semua\" (A/D)."
  },
  { // No 16
    sub: "Verbal (Silogisme)", sub2: "",
    q: "Tidak ada permohonan izin mendirikan bangunan komersial yang dapat diproses tanpa melampirkan dokumen analisis dampak lalu lintas. Sejumlah pengembang properti di kawasan pinggiran kota mengajukan permohonan izin mendirikan bangunan komersial yang dinyatakan lengkap dan sedang diproses oleh dinas terkait. Simpulan yang pasti benar adalah ...",
    opt: ["Semua bangunan di kawasan pinggiran kota adalah bangunan komersial.", "Sebagian permohonan yang sedang diproses tidak memiliki dokumen analisis dampak lalu lintas.", "Permohonan yang sedang diproses tersebut telah melampirkan dokumen analisis dampak lalu lintas.", "Semua pengembang properti di kawasan pinggiran kota memperoleh izin bangunan komersial.", "Tidak ada pengembang properti di pusat kota yang melampirkan analisis dampak lalu lintas."],
    a: 2,
    pembahasan: "<b>Trik Cepat (±30 detik):</b> Tidak ada izin komersial diproses tanpa Amdal Lalin = jika diproses, pasti sudah melampirkan Amdal Lalin. Fakta: permohonan sedang diproses → pasti sudah melampirkan.<br><br><b>Analisis Logika:</b> ¬ Amdal → ¬ Proses, kontraposisinya Proses → Amdal."
  },
  { // No 17
    sub: "Verbal (Silogisme)", sub2: "",
    q: "Setiap berkas pengajuan pensiun dini yang masuk ke bagian kepegawaian harus diverifikasi oleh pejabat fungsional analis SDM. Hanya berkas yang telah diverifikasi analis SDM yang diteruskan ke sistem penerbitan surat keputusan. Sementara itu, berkas milik Pak Rudi belum diteruskan ke sistem penerbitan surat keputusan. Simpulan yang pasti benar adalah ...",
    opt: ["Berkas milik Pak Rudi pasti ditolak oleh bagian kepegawaian.", "Berkas milik Pak Rudi sudah diverifikasi oleh pejabat fungsional analis SDM.", "Berkas milik Pak Rudi merupakan pengajuan pensiun dini yang tidak lengkap.", "Tidak dapat dipastikan apakah berkas milik Pak Rudi sudah diverifikasi analis SDM atau belum, kecuali diketahui bahwa setiap berkas terverifikasi langsung diteruskan.", "Pak Rudi bukan pegawai yang mengajukan pensiun dini."],
    a: 3,
    pembahasan: "<b>Trik Cepat (±40 detik):</b> Jebakan Hanya jika (B → A): \"Hanya berkas terverifikasi (A) yang diteruskan (B)\" artinya B → A, BUKAN A → B! Ketika ¬ B (belum diteruskan), belum tentu ¬ A (bisa saja sudah diverifikasi namun antre diteruskan).<br><br><b>Analisis Logika:</b> \"Hanya X yang Y\" bermakna Y → X. Karena fakta adalah ¬ Y, tidak bisa ditarik ¬ X tanpa premis tambahan bahwa X → Y."
  },
  { // No 18
    sub: "Verbal (Silogisme)", sub2: "",
    q: "Apabila curah hujan di wilayah hulu melebihi batas siaga, maka pintu air utama dibuka penuh dan warga bantaran sungai menerima peringatan dini. Jika warga bantaran sungai menerima peringatan dini, maka posko evakuasi kecamatan segera diaktifkan. Pada hari Selasa, posko evakuasi kecamatan tidak diaktifkan. Simpulan yang sah adalah ...",
    opt: ["Warga bantaran sungai menerima peringatan dini pada hari Selasa.", "Pintu air utama dibuka penuh pada hari Selasa.", "Curah hujan di wilayah hulu pada hari Selasa tidak melebihi batas siaga.", "Pada hari Selasa tidak turun hujan sama sekali di wilayah hulu.", "Posko evakuasi kecamatan selalu tidak aktif pada hari Selasa."],
    a: 2,
    pembahasan: "<b>Trik Cepat (±35 detik):</b> Rantai H → (P ∧ W) dan W → E. Fakta: ¬ E (posko tidak aktif) → tarik mundur (Modus Tollens): ¬ W → ¬(P ∧ W) → ¬ H (curah hujan tidak melebihi batas siaga).<br><br><b>Analisis Logika:</b> Rantai implikasi terbalik: ¬ E ⇒ ¬ W ⇒ ¬ H. Jangan pilih D (\"tidak turun hujan sama sekali\") karena melebihi premis; negasi dari \"melebihi batas siaga\" adalah \"tidak melebihi batas siaga\"."
  },
  { // No 19
    sub: "Verbal (Silogisme)", sub2: "",
    q: "Semua peneliti di lembaga riset nasional wajib mempublikasikan minimal satu artikel ilmiah per tahun di jurnal terindeks. Sebagian peneliti yang mempublikasikan artikel di jurnal terindeks mendapatkan hibah tambahan dari mitra industri. Tidak ada penerima hibah tambahan dari mitra industri yang dibebaskan dari pelaporan penggunaan dana. Simpulan yang paling tepat adalah ...",
    opt: ["Semua peneliti di lembaga riset nasional mendapatkan hibah tambahan dari mitra industri.", "Tidak satu pun peneliti di lembaga riset nasional yang dibebaskan dari pelaporan penggunaan dana.", "Sebagian peneliti yang mempublikasikan artikel di jurnal terindeks tidak dibebaskan dari pelaporan penggunaan dana.", "Semua yang wajib melaporkan penggunaan dana adalah peneliti di lembaga riset nasional.", "Sebagian peneliti di lembaga riset nasional tidak mempublikasikan artikel ilmiah."],
    a: 2,
    pembahasan: "<b>Trik Cepat (±35 detik):</b> Sebagian peneliti berjurnal dapat hibah (J ∩ H ≠ ∅). Semua penerima hibah wajib lapor dana (H → ¬ Bebas). Maka sebagian peneliti berjurnal tidak dibebaskan dari pelaporan.<br><br><b>Analisis Logika:</b> Dari J ∩ H ≠ ∅ dan H ⊂ ¬ Bebas, diperoleh J ∩ ¬ Bebas ≠ ∅."
  },
  { // No 20
    sub: "Verbal (Silogisme)", sub2: "",
    q: "Dalam skema layanan terpadu, setiap pemohon paspor yang mendaftar melalui aplikasi daring mendapatkan nomor antrean prioritas pagi atau siang. Pemohon yang datang dengan nomor antrean prioritas pagi dilayani di loket lantai satu, sedangkan nomor antrean prioritas siang dilayani di loket lantai dua. Ibu Maya mendaftar melalui aplikasi daring dan ternyata ia tidak dilayani di loket lantai satu meskipun seluruh loket beroperasi normal sesuai ketentuan. Simpulan yang paling tepat adalah ...",
    opt: ["Ibu Maya tidak mendaftar melalui aplikasi daring.", "Ibu Maya mendapatkan nomor antrean prioritas siang dan dilayani di loket lantai dua.", "Loket lantai satu sedang mengalami gangguan teknis.", "Semua pemohon paspor yang dilayani di loket lantai dua adalah pendaftar daring.", "Ibu Maya membatalkan permohonan paspornya sebelum jam pelayanan siang."],
    a: 1,
    pembahasan: "<b>Trik Cepat (±35 detik):</b> Daring → (Pagi ∨ Siang). Pagi → Lt.1; Siang → Lt.2. Ibu Maya daring dan tidak di Lt.1 (loket normal) → bukan Pagi → pasti Siang dan di Lt.2.<br><br><b>Analisis Logika:</b> D → (P ∨ S). Karena ¬ Lt1 ⇒ ¬ P, maka tersisa S ⇒ Lt2."
  },
  { // No 21
    sub: "Verbal (Penalaran Induktif)", sub2: "",
    q: "Data jumlah pengajuan layanan KTP elektronik di Kecamatan A selama 5 minggu berturut-turut tercatat sebagai berikut: Minggu I = 120 berkas, Minggu II = 135 berkas, Minggu III = 150 berkas, Minggu IV = 165 berkas, Minggu V = 180 berkas. Dengan asumsi tren peningkatan yang sama berlanjut, prediksi paling terukur untuk Minggu VI dan kesimpulan yang sah adalah ...",
    opt: ["Minggu VI pasti mencapai 210 berkas karena lonjakan penduduk.", "Jumlah pengajuan meningkat tetap sebesar 15 berkas per minggu sehingga Minggu VI diperkirakan sekitar 195 berkas.", "Jumlah pengajuan meningkat 15% setiap minggu sehingga Minggu VI menjadi 207 berkas.", "Layanan KTP elektronik di seluruh kabupaten mengalami kenaikan serupa.", "Minggu VII jumlah berkas akan turun karena kuota habis."],
    a: 1,
    pembahasan: "<b>Trik Cepat (±30 detik):</b> Cek selisih: 120, 135, 150, 165, 180 (+15 tetap per minggu). Minggu VI = 180 + 15 = 195. Coret opsi ekstrem (\"pasti\", \"seluruh kabupaten\").<br><br><b>Analisis Logika:</b> Data menunjukkan pertumbuhan linear konstan +15 berkas/minggu. Prediksi terukur berbasis tren adalah sekitar 195 berkas pada Minggu VI."
  },
  { // No 22
    sub: "Verbal (Penalaran Induktif)", sub2: "",
    q: "Survei kepuasan pengguna terhadap aplikasi layanan pajak daerah mencatat indeks kepuasan: Januari = 74,2; Februari = 75,8; Maret = 77,1; April = 78,9; Mei = 80,2. Manakah pernyataan yang paling akurat menggambarkan data tersebut tanpa melebih-lebihkan?",
    opt: ["Aplikasi layanan pajak daerah kini menjadi aplikasi pemerintah terbaik di Indonesia.", "Kenaikan indeks kepuasan terjadi secara konsisten setiap bulan sepanjang Januari hingga Mei dengan total kenaikan 6,0 poin.", "Pada bulan Juni indeks kepuasan pasti menembus angka 85,0.", "Seluruh wajib pajak di daerah tersebut telah beralih menggunakan aplikasi daring.", "Penambahan fitur baru pada bulan Maret menyebabkan lonjakan terbesar sepanjang periode survei."],
    a: 1,
    pembahasan: "<b>Trik Cepat (±30 detik):</b> Cek selisih awal-akhir: 80,2 - 74,2 = 6,0 poin, dan angkanya selalu naik tiap bulan. Opsi A, C, D, E mengandung klaim di luar data.<br><br><b>Analisis Logika:</b> Kenaikan beruntun (+1,6; +1,3; +1,8; +1,3) menunjukkan konsistensi kenaikan dengan total +6,0 poin tanpa membuat klaim penyebab atau prediksi berlebihan."
  },
  { // No 23
    sub: "Verbal (Penalaran Induktif)", sub2: "",
    q: "Rekapitulasi konsumsi listrik harian gedung perkantoran (dalam kWh) selama 6 hari kerja menunjukkan: Senin = 420, Selasa = 415, Rabu = 425, Kamis = 418, Jumat = 430, Sabtu (setengah hari) = 190. Simpulan berbasis data yang paling tepat adalah ...",
    opt: ["Konsumsi listrik gedung selalu naik dari Senin hingga Jumat tanpa pengecualian.", "Konsumsi listrik tertinggi terjadi pada hari Jumat dan terendah pada hari Sabtu, dengan pola Senin–Jumat berada pada kisaran 415–430 kWh.", "Pada hari Minggu konsumsi listrik gedung pasti sebesar 0 kWh.", "Pemborosan listrik paling parah disebabkan oleh penggunaan pendingin ruangan pada hari Jumat.", "Rata-rata konsumsi listrik Senin sampai Sabtu melebihi 425 kWh per hari."],
    a: 1,
    pembahasan: "<b>Trik Cepat (±30 detik):</b> A salah karena Selasa (415) turun dari Senin (420). C salah (tidak ada data Minggu). D &amp; E spekulatif/salah hitung. B tepat merangkum fakta rentang &amp; ekstremum.<br><br><b>Analisis Logika:</b> Tertinggi = Jumat (430 kWh), terendah = Sabtu (190 kWh), dan Senin–Jumat berada di rentang 415–430 kWh."
  },
  { // No 24
    sub: "Verbal (Penalaran Induktif)", sub2: "",
    q: "Catatan keterlambatan pengiriman paket oleh lima kurir ekspedisi dalam 100 pengiriman terakhir masing-masing adalah: Kurir P = 2 kali, Kurir Q = 5 kali, Kurir R = 1 kali, Kurir S = 8 kali, Kurir T = 4 kali. Kesimpulan induktif yang paling berhati-hati dan akurat adalah ...",
    opt: ["Kurir R memiliki persentase ketepatan waktu terbaik pada sampel 100 pengiriman terakhir dibandingkan empat kurir lainnya.", "Kurir S tidak layak lagi bekerja sebagai kurir untuk selamanya.", "Kurir R tidak akan pernah mengalami keterlambatan pengiriman di masa mendatang.", "Cuaca buruk hanya memengaruhi pengiriman yang ditangani oleh Kurir S.", "Seluruh keterlambatan pada semua kurir disebabkan oleh kemacetan jalan raya."],
    a: 0,
    pembahasan: "<b>Trik Cepat (±25 detik):</b> Coret kata mutlak (\"selamanya\", \"tidak akan pernah\", \"hanya\", \"seluruh\"). Kurir R terlambat paling sedikit (1 dari 100 = 99% tepat waktu).<br><br><b>Analisis Logika:</b> Simpulan induktif yang sah wajib membatasi klaim hanya pada sampel 100 pengiriman terakhir."
  },
  { // No 25
    sub: "Verbal (Penalaran Induktif)", sub2: "",
    q: "Dalam empat kuartal terakhir, rasio pengaduan yang selesai dalam waktu kurang dari 24 jam di Unit Layanan Publik berturut-turut adalah: Q1 = 62%, Q2 = 68%, Q3 = 74%, Q4 = 80%. Berdasarkan pola tersebut, pernyataan yang paling tepat adalah ...",
    opt: ["Seluruh 100% pengaduan pada Q1 tahun berikutnya pasti selesai di bawah 24 jam.", "Terjadi peningkatan stabil sebesar 6 poin persentase setiap kuartal dari Q1 hingga Q4; jika laju ini bertahan, Q1 berikutnya berada di kisaran 86%.", "Jumlah total pengaduan yang masuk menurun drastis dari Q1 ke Q4.", "Unit Layanan Publik menambah jumlah pegawai dua kali lipat pada setiap kuartal.", "Kualitas penyelesaian pengaduan pada Q1 lebih baik daripada Q3."],
    a: 1,
    pembahasan: "<b>Trik Cepat (±30 detik):</b> Pola: 62%, 68%, 74%, 80% (naik +6% poin tiap kuartal). Proyeksi Q1 berikutnya = 80 + 6 = 86%.<br><br><b>Analisis Logika:</b> Opsi A (\"pasti 100%\") dan C/D/E melampaui/bertentangan dengan bukti numerik."
  },
  { // No 26
    sub: "Verbal (Penalaran Induktif)", sub2: "",
    q: "Tabel observasi suhu ruang server dan jumlah gangguan sistem selama 5 hari mencatat: 20°C (0 gangguan), 22°C (1 gangguan), 24°C (2 gangguan), 26°C (4 gangguan), 28°C (7 gangguan). Simpulan yang paling didukung oleh data observasi tersebut adalah ...",
    opt: ["Suhu 20°C menjamin sistem tidak akan pernah mengalami gangguan seumur hidup.", "Dalam data observasi 5 hari tersebut, semakin tinggi suhu ruang server (20°C ke 28°C), semakin banyak jumlah gangguan sistem yang tercatat.", "Gangguan sistem pada suhu 28°C disebabkan oleh kerusakan kabel serat optik.", "Jika suhu diturunkan menjadi 18°C, sistem akan bekerja dua kali lebih cepat.", "Setiap kenaikan suhu 2°C selalu menambah tepat 2 gangguan sistem."],
    a: 1,
    pembahasan: "<b>Trik Cepat (±30 detik):</b> Bandingkan dua variabel: suhu naik (20 → 28) dan gangguan ikut naik (0 → 1 → 2 → 4 → 7). Pilih opsi yang mendeskripsikan korelasi positif ini secara terukur.<br><br><b>Analisis Logika:</b> Opsi A dan D membuat klaim di luar rentang data; opsi C mengarang penyebab; opsi E salah hitung (kenaikan gangguan adalah +1, +1, +2, +3)."
  },
  { // No 27
    sub: "Verbal (Penalaran Induktif)", sub2: "",
    q: "Selama tiga tahun berturut-turut, persentase kelulusan pelatihan dasar pegawai baru pada gelombang pagi adalah 92%, 94%, dan 93%, sedangkan pada gelombang sore adalah 81%, 79%, dan 80%. Simpulan yang paling sah tanpa over-generalisasi adalah ...",
    opt: ["Peserta gelombang sore memiliki tingkat kecerdasan lebih rendah dibandingkan peserta gelombang pagi.", "Pada tiga tahun yang diamati, persentase kelulusan gelombang pagi secara konsisten lebih tinggi daripada gelombang sore.", "Gelombang sore sebaiknya dihapuskan karena tidak efektif bagi seluruh peserta.", "Seluruh peserta gelombang pagi lulus dengan nilai sempurna.", "Pada tahun keempat, kelulusan gelombang pagi pasti naik menjadi 98%."],
    a: 1,
    pembahasan: "<b>Trik Cepat (±30 detik):</b> Bandingkan angka per tahun: 92% vs 81%, 94% vs 79%, 93% vs 80%. Gelombang pagi selalu lebih tinggi pada 3 tahun tersebut.<br><br><b>Analisis Logika:</b> Opsi A, C, D, E menambahkan asumsi psikologis, kebijakan, atau prediksi tak berdasar."
  },
  { // No 28
    sub: "Verbal (Penalaran Induktif)", sub2: "",
    q: "Data penjualan buku panduan ujian di tiga toko menunjukkan rasio buku cetak terhadap buku digital sebagai berikut: Tahun 2023 (70% : 30%), Tahun 2024 (60% : 40%), Tahun 2025 (50% : 50%). Jika tren pergeseran proporsi yang sama berlanjut ke Tahun 2026, kesimpulan terukur yang paling tepat adalah ...",
    opt: ["Penjualan buku cetak akan berhenti total pada Tahun 2026.", "Proporsi buku digital meningkat 10 poin persentase per tahun sehingga pada Tahun 2026 diperkirakan melampaui buku cetak (kisaran 60% digital : 40% cetak).", "Total omzet ketiga toko tersebut meningkat 10% setiap tahun.", "Pembeli di seluruh dunia kini lebih menyukai buku digital daripada buku cetak.", "Harga buku cetak jauh lebih mahal dibandingkan buku digital."],
    a: 1,
    pembahasan: "<b>Trik Cepat (±30 detik):</b> Buku digital naik 30% → 40% → 50% (+10 poin/tahun). Tahun 2026 diperkirakan 60% digital : 40% cetak.<br><br><b>Analisis Logika:</b> Proyeksi proporsi adalah satu-satunya kesimpulan terukur; data tidak menyebut omzet (C), seluruh dunia (D), maupun harga (E)."
  },
  { // No 29
    sub: "Verbal (Penalaran Induktif)", sub2: "",
    q: "Hasil uji coba tiga jenis pupuk organik (X, Y, Z) pada lahan dengan luas dan kondisi tanah yang sama menghasilkan rata-rata panen: Pupuk X = 4,8 ton/ha, Pupuk Y = 5,4 ton/ha, Pupuk Z = 5,1 ton/ha (kontrol tanpa pupuk = 4,0 ton/ha). Kesimpulan yang paling tepat adalah ...",
    opt: ["Pupuk Y merupakan pupuk terbaik untuk semua jenis tanaman pangan di seluruh provinsi.", "Pada uji coba tersebut, ketiga jenis pupuk menghasilkan rata-rata panen lebih tinggi daripada lahan kontrol, dengan capaian tertinggi pada Pupuk Y.", "Pupuk X tidak memberikan pengaruh sama sekali terhadap hasil panen.", "Penggunaan Pupuk Y secara terus-menerus akan meningkatkan panen hingga 10 ton/ha.", "Pupuk Z lebih murah daripada Pupuk X dan Pupuk Y."],
    a: 1,
    pembahasan: "<b>Trik Cepat (±30 detik):</b> Semua pupuk (4,8; 5,4; 5,1) &gt; kontrol (4,0), tertinggi Y (5,4). Coret \"semua provinsi\", \"10 ton/ha\", dan \"lebih murah\".<br><br><b>Analisis Logika:</b> Merangkum hasil eksperimen hanya untuk lahan uji coba tersebut menjaga validitas induktif."
  },
  { // No 30
    sub: "Verbal (Penalaran Induktif)", sub2: "",
    q: "Catatan waktu tempuh bus pengumpan rute Stasiun–Balai Kota pada jam sibuk selama 5 hari kerja berturut-turut adalah: 34 menit, 36 menit, 35 menit, 37 menit, dan 38 menit. Simpulan berbasis data yang paling akurat adalah ...",
    opt: ["Waktu tempuh bus pada jam sibuk di hari kerja tersebut berada dalam rentang 34–38 menit dengan rata-rata 36 menit.", "Pada akhir pekan waktu tempuh bus juga berkisar antara 34–38 menit.", "Waktu tempuh bus selalu bertambah tepat 1 menit setiap hari tanpa henti.", "Penumpang bus pasti terlambat masuk kantor jika berangkat naik bus tersebut.", "Kemacetan hanya terjadi pada hari kelima sehingga waktu tempuhnya 38 menit."],
    a: 0,
    pembahasan: "<b>Trik Cepat (±30 detik):</b> Rentang data 34 sampai 38 menit; rata-rata = (34+36+35+37+38) ÷ 5 = 180 ÷ 5 = 36 menit.<br><br><b>Analisis Logika:</b> Opsi B, C, D, E mengandung kesalahan urutan (hari ke-3 turun ke 35) atau asumsi di luar 5 hari kerja."
  },
  { // No 31
    sub: "Verbal (Penalaran Induktif)", sub2: "",
    q: "Berdasarkan kaidah umum tata kelola arsip elektronik, dokumen yang mengandung data pribadi sensitif wajib dienkripsi sebelum disimpan di server awan (<em>cloud</em>). Formulir rekam medis pasien yang diunggah oleh klinik instansi termasuk dokumen yang mengandung data pribadi sensitif. Kesimpulan khusus yang sah adalah ...",
    opt: ["Semua dokumen di server awan adalah formulir rekam medis pasien.", "Formulir rekam medis pasien yang diunggah klinik instansi wajib dienkripsi sebelum disimpan di server awan.", "Dokumen yang sudah dienkripsi pasti aman seratus persen dari kebocoran.", "Klinik instansi tidak boleh menggunakan server awan untuk dokumen apa pun.", "Sebagian formulir rekam medis pasien tidak perlu dienkripsi jika berukuran kecil."],
    a: 1,
    pembahasan: "<b>Trik Cepat (±25 detik):</b> Aturan umum: Data sensitif → wajib enkripsi sebelum ke cloud. Kasus khusus: Rekam medis adalah data sensitif → wajib enkripsi.<br><br><b>Analisis Logika:</b> Silogisme deduktif dari kaidah umum ke objek spesifik tanpa menyimpulkan jaminan keamanan 100% (C)."
  },
  { // No 32
    sub: "Verbal (Penalaran Induktif)", sub2: "",
    q: "Prinsip umum ergonomi kerja menyatakan bahwa pencahayaan meja kerja di bawah 300 lux meningkatkan risiko kelelahan mata pada pekerjaan membaca dokumen cetak dalam durasi lama. Ruangan arsip lama memiliki tingkat pencahayaan rata-rata 180 lux, dan petugas di dalamnya membaca dokumen cetak selama 6 jam per hari. Penerapan prinsip umum ke kasus tersebut menghasilkan simpulan ...",
    opt: ["Semua petugas di gedung kantor mengalami gangguan penglihatan permanen.", "Petugas di ruangan arsip lama menghadapi peningkatan risiko kelelahan mata karena pencahayaannya di bawah 300 lux.", "Menambah lampu hingga 350 lux akan langsung menggandakan kecepatan kerja petugas.", "Ruangan arsip lama tidak membutuhkan ventilasi udara karena hanya bermasalah pada cahaya.", "Pekerjaan membaca dokumen digital tidak pernah menyebabkan kelelahan mata."],
    a: 1,
    pembahasan: "<b>Trik Cepat (±30 detik):</b> Kaidah: &lt; 300 lux → risiko kelelahan mata meningkat. Fakta: 180 lux (&lt; 300) + membaca cetak 6 jam → risiko kelelahan mata meningkat.<br><br><b>Analisis Logika:</b> Hindari opsi ekstrem seperti \"gangguan permanen\" (A) atau \"menggandakan kecepatan\" (C)."
  },
  { // No 33
    sub: "Verbal (Penalaran Induktif)", sub2: "",
    q: "Hukum umum perpajakan daerah menyebutkan bahwa setiap transaksi penyerahan barang kena pajak oleh pengusaha kena pajak (PKP) wajib disertai pembuatan faktur pajak. PT Karya Mandiri berstatus PKP dan baru saja melakukan penyerahan perangkat komputer (barang kena pajak) kepada Dinas Pendidikan. Simpulan khusus yang pasti benar adalah ...",
    opt: ["Dinas Pendidikan wajib membuat faktur pajak untuk PT Karya Mandiri.", "PT Karya Mandiri wajib membuat faktur pajak atas transaksi penyerahan perangkat komputer tersebut.", "Seluruh transaksi pengadaan di Dinas Pendidikan dilakukan oleh PT Karya Mandiri.", "Perangkat komputer tidak dikenai pajak jika dibeli oleh instansi pemerintah.", "PT Karya Mandiri pasti memperoleh keuntungan besar dari transaksi tersebut."],
    a: 1,
    pembahasan: "<b>Trik Cepat (±25 detik):</b> Penyerahan BKP oleh PKP → PKP wajib buat faktur pajak. PT Karya Mandiri (PKP) menyerahkan komputer (BKP) → PT Karya Mandiri wajib buat faktur pajak.<br><br><b>Analisis Logika:</b> Subjek kewajiban adalah penjual yang berstatus PKP (PT Karya Mandiri), bukan pembelinya (Dinas Pendidikan)."
  },
  { // No 34
    sub: "Verbal (Penalaran Induktif)", sub2: "",
    q: "Aturan umum keamanan laboratorium kimia menetapkan bahwa bahan pelarut mudah terbakar dilarang disimpan di dekat sumber panas atau panel listrik terbuka. Aseton merupakan pelarut mudah terbakar, dan di ruang penyimpanan B saat ini terdapat beberapa botol aseton di rak yang menempel pada panel listrik terbuka. Kesimpulan yang tepat adalah ...",
    opt: ["Penyimpanan botol aseton di ruang penyimpanan B tersebut melanggar aturan umum keamanan laboratorium.", "Ruang penyimpanan B pasti akan mengalami kebakaran dalam waktu dekat.", "Semua bahan kimia di laboratorium tidak boleh disimpan di dalam rak.", "Aseton adalah satu-satunya pelarut mudah terbakar yang ada di laboratorium.", "Panel listrik terbuka diperbolehkan berada di dekat bahan kimia selain aseton."],
    a: 0,
    pembahasan: "<b>Trik Cepat (±25 detik):</b> Larangan: pelarut mudah terbakar dekat panel listrik terbuka. Fakta: Aseton (pelarut mudah terbakar) ditaruh menempel panel listrik → melanggar aturan.<br><br><b>Analisis Logika:</b> Jangan melompat ke prediksi \"pasti terbakar\" (B) karena aturan hanya menyimpulkan status pelanggaran."
  },
  { // No 35
    sub: "Verbal (Penalaran Induktif)", sub2: "",
    q: "Kaidah umum biologi perairan menyatakan bahwa penurunan kadar oksigen terlarut di bawah ambang kritis (&lt; 2 mg/L) menyebabkan stres hingga kematian pada ikan budidaya air tawar. Hasil pengukuran pagi ini di Kolam Nomor 4 menunjukkan kadar oksigen terlarut sebesar 1,4 mg/L. Simpulan khusus yang paling sah adalah ...",
    opt: ["Seluruh kolam budidaya di daerah tersebut mengalami kekurangan oksigen.", "Ikan budidaya air tawar di Kolam Nomor 4 berada pada kondisi kadar oksigen di bawah ambang kritis yang berisiko menyebabkan stres hingga kematian.", "Penurunan oksigen di Kolam Nomor 4 pasti disebabkan oleh limbah pabrik.", "Semua ikan di Kolam Nomor 4 pasti sudah mati pada pagi ini.", "Ikan air laut juga pasti mati pada kadar oksigen 1,4 mg/L."],
    a: 1,
    pembahasan: "<b>Trik Cepat (±25 detik):</b> Ambang kritis &lt; 2 mg/L → stres hingga mati. Fakta: Kolam 4 = 1,4 mg/L (&lt; 2) → berisiko stres hingga kematian.<br><br><b>Analisis Logika:</b> Opsi D (\"pasti sudah mati\") terlalu ekstrem dibanding redaksi kaidah umum."
  },
  { // No 36
    sub: "Verbal (Penalaran Induktif)", sub2: "",
    q: "Ketentuan umum manajemen proyek menetapkan bahwa perubahan ruang lingkup pekerjaan (<em>scope change</em>) hanya sah dilaksanakan setelah mendapat persetujuan tertulis dari pejabat pembuat komitmen (PPK). Kontraktor proyek drainase menambah tiga titik gorong-gorong baru hanya berdasarkan kesepakatan lisan dengan pengawas lapangan tanpa persetujuan tertulis PPK. Simpulan yang paling tepat adalah ...",
    opt: ["Pengawas lapangan berhak menggantikan posisi PPK dalam seluruh proyek.", "Penambahan tiga titik gorong-gorong tersebut belum memenuhi syarat keabsahan pelaksanaan berdasarkan ketentuan umum manajemen proyek.", "Kontraktor proyek drainase pasti tidak akan dibayar untuk seluruh pekerjaan awalnya.", "Kesepakatan lisan selalu lebih cepat dan sah dalam kondisi darurat.", "Tiga titik gorong-gorong tersebut harus segera dibongkar hari ini juga."],
    a: 1,
    pembahasan: "<b>Trik Cepat (±30 detik):</b> Syarat sah: persetujuan tertulis PPK. Fakta: hanya lisan pengawas lapangan → belum memenuhi syarat keabsahan.<br><br><b>Analisis Logika:</b> Opsi C dan E menambahkan konsekuensi finansial/pembongkaran yang tidak tercantum di aturan umum."
  },
  { // No 37
    sub: "Verbal (Penalaran Induktif)", sub2: "",
    q: "Pola umum dalam statistik pengendalian mutu menyatakan bahwa apabila lebih dari 5% sampel acak dalam satu lot produksi mengalami cacat fungsi, maka seluruh lot tersebut wajib menjalani inspeksi ulang menyeluruh. Dari 200 unit sampel acak Lot K-12, ditemukan 14 unit mengalami cacat fungsi. Simpulan khusus yang sah adalah ...",
    opt: ["Lot K-12 memiliki persentase cacat tepat 5%, sehingga lolos tanpa inspeksi ulang.", "Persentase cacat sampel Lot K-12 adalah 7% (> 5%), sehingga Lot K-12 wajib menjalani inspeksi ulang menyeluruh.", "Semua unit pada Lot K-12 mengalami cacat fungsi dan harus dimusnahkan.", "Mesin produksi pasti rusak berat dan tidak dapat diperbaiki.", "Lot produksi lainnya pada hari yang sama juga memiliki cacat di atas 5%."],
    a: 1,
    pembahasan: "<b>Trik Cepat (±30 detik):</b> Hitung cepat: 14/200 = 7/100 = 7%. Karena 7% &gt; 5%, Lot K-12 wajib inspeksi ulang menyeluruh.<br><br><b>Analisis Logika:</b> Penerapan langsung ambang batas kuantitatif &gt; 5% ke sampel spesifik."
  },
  { // No 38
    sub: "Verbal (Penalaran Induktif)", sub2: "",
    q: "Aturan umum kepegawaian menyebutkan bahwa pegawai yang mengambil cuti tahunan di luar negeri wajib melapor dan memperoleh izin tertulis dari pejabat pembina kepegawaian minimal 14 hari sebelum keberangkatan. Andi berencana mengambil cuti tahunan ke Singapura dan baru mengajukan permohonan izin 5 hari sebelum keberangkatan. Kesimpulan yang paling tepat adalah ...",
    opt: ["Andi pasti dikenai sanksi pemberhentian tidak hormat.", "Pengajuan izin Andi tidak memenuhi batas waktu minimal 14 hari sebelum keberangkatan sesuai aturan umum yang berlaku.", "Semua pegawai dilarang bepergian ke luar negeri selama masa cuti tahunan.", "Jika Andi pergi ke dalam negeri, ia juga wajib melapor minimal 14 hari sebelumnya.", "Pejabat pembina kepegawaian wajib tetap menyetujui izin Andi karena ia masih punya sisa cuti."],
    a: 1,
    pembahasan: "<b>Trik Cepat (±25 detik):</b> Minimal 14 hari sebelum berangkat. Andi mengajukan 5 hari sebelum berangkat (5 &lt; 14) → tidak memenuhi batas waktu minimal.<br><br><b>Analisis Logika:</b> Sanksi pemecatan (A) adalah asumsi liar; hanya ketidakpatuhan terhadap syarat waktu yang sah disimpulkan."
  },
  { // No 39
    sub: "Verbal (Penalaran Induktif)", sub2: "",
    q: "Prinsip umum akuntansi akrual menyatakan bahwa pendapatan diakui pada saat hak atas pendapatan tersebut timbul (jasa telah diserahkan), bukan semata-mata pada saat kas diterima. Perusahaan konsultan X telah menyelesaikan penuh jasa audit untuk klien pada 20 Desember 2025, namun pembayaran baru ditransfer klien pada 10 Januari 2026. Berdasarkan prinsip akrual, simpulan yang tepat adalah ...",
    opt: ["Pendapatan jasa audit tersebut diakui pada Januari 2026 saat kas diterima.", "Pendapatan jasa audit tersebut diakui pada Desember 2025 karena jasa telah diselesaikan penuh pada periode tersebut.", "Perusahaan konsultan X tidak boleh mencatat transaksi tersebut dalam pembukuan 2025 maupun 2026.", "Seluruh perusahaan di Indonesia wajib menggunakan pencatatan berbasis kas murni.", "Klien melakukan pelanggaran hukum karena membayar pada bulan Januari."],
    a: 1,
    pembahasan: "<b>Trik Cepat (±30 detik):</b> Prinsip akrual: diakui saat jasa diserahkan (20 Desember 2025), bukan saat kas diterima (10 Januari 2026).<br><br><b>Analisis Logika:</b> Penerapan definisi akrual secara langsung pada transaksi lintas tahun buku."
  },
  { // No 40
    sub: "Verbal (Penalaran Induktif)", sub2: "",
    q: "Kaidah umum logistik rantai dingin menetapkan bahwa vaksin jenis V harus selalu disimpan pada rentang suhu 2°C hingga 8°C; paparan suhu di luar rentang tersebut selama lebih dari 4 jam menurunkan potensi efektivitasnya. Satu kotak vaksin jenis V di gudang cabang tercatat berada pada suhu 12°C selama 6 jam berturut-turut akibat pemadaman listrik. Simpulan khusus yang paling tepat adalah ...",
    opt: ["Semua vaksin di gudang pusat juga mengalami kerusakan potensi efektivitas.", "Kotak vaksin jenis V tersebut telah terpapar suhu di luar rentang 2°C–8°C selama lebih dari 4 jam sehingga potensi efektivitasnya mengalami penurunan.", "Vaksin jenis V tetap aman digunakan tanpa penurunan efektivitas selama kemasannya belum dibuka.", "Pemadaman listrik hanya terjadi di gudang cabang tersebut sepanjang tahun.", "Suhu 0°C adalah suhu paling ideal untuk menyimpan vaksin jenis V."],
    a: 1,
    pembahasan: "<b>Trik Cepat (±30 detik):</b> Rentang aman 2°C–8°C; toleransi maksimal 4 jam. Fakta: 12°C (di luar rentang) selama 6 jam (&gt; 4 jam) → potensi efektivitas menurun.<br><br><b>Analisis Logika:</b> Klaim dibatasi hanya pada kotak vaksin di gudang cabang tersebut, tidak digeneralisasi ke gudang pusat."
  },
  { // No 41
    sub: "Verbal (Penalaran Analitis)", sub2: "",
    q: "<b>Kasus 1 (Untuk Soal Nomor 41–44): Posisi Duduk Rapat Linear</b><br>Enam pejabat eselon, yaitu <strong>A, B, C, D, E, dan F</strong>, duduk berjajar menghadap meja pimpinan pada enam kursi bernomor <strong>1 sampai 6 dari kiri ke kanan</strong> dengan ketentuan:<br><ol style=\"margin:6px 0;padding-left:26px;\">\n<li>\n<strong>A</strong> duduk tepat di sebelah kiri <strong>D</strong>.\n</li>\n<li>\n<strong>C</strong> tidak duduk di kursi ujung (bukan kursi 1 atau kursi 6).\n</li>\n<li>\n<strong>B</strong> dan <strong>E</strong> tidak duduk bersebelahan.\n</li>\n<li>\n<strong>F</strong> duduk di kursi nomor <strong>6</strong>.\n</li>\n<li>\n<strong>B</strong> duduk di kursi dengan nomor <strong>lebih kecil</strong> daripada <strong>D</strong>.\n</li>\n</ol><br><b>Pertanyaan:</b> Jika <strong>E</strong> duduk di kursi nomor <strong>4</strong>, maka urutan posisi duduk dari kursi 1 hingga kursi 6 yang pasti benar adalah ...",
    opt: ["B – A – D – E – C – F", "B – C – A – D – E – F", "B – A – C – E – D – F", "B – E – A – D – C – F", "B – D – A – E – C – F"],
    a: 0,
    pembahasan: "<b>Trik Cepat (±30 detik):</b> Jika E = 4 dan F = 6, maka [A D] wajib di (2, 3) atau (1, 2). Karena B &lt; D dan B tidak bersebelahan dengan E(4) (bukan 3 atau 5), B wajib di 1! Tersisa 5 untuk C. Susunan tunggal: B – A – D – E – C – F.<br><br><b>Analisis Logika:</b> Seluruh lima syarat terpenuhi dan satu-satunya susunan dengan E = 4 adalah opsi A."
  },
  { // No 42
    sub: "Verbal (Penalaran Analitis)", sub2: "",
    q: "<b>Kasus 1 (Untuk Soal Nomor 41–44): Posisi Duduk Rapat Linear</b><br>Enam pejabat eselon, yaitu <strong>A, B, C, D, E, dan F</strong>, duduk berjajar menghadap meja pimpinan pada enam kursi bernomor <strong>1 sampai 6 dari kiri ke kanan</strong> dengan ketentuan:<br><ol style=\"margin:6px 0;padding-left:26px;\">\n<li>\n<strong>A</strong> duduk tepat di sebelah kiri <strong>D</strong>.\n</li>\n<li>\n<strong>C</strong> tidak duduk di kursi ujung (bukan kursi 1 atau kursi 6).\n</li>\n<li>\n<strong>B</strong> dan <strong>E</strong> tidak duduk bersebelahan.\n</li>\n<li>\n<strong>F</strong> duduk di kursi nomor <strong>6</strong>.\n</li>\n<li>\n<strong>B</strong> duduk di kursi dengan nomor <strong>lebih kecil</strong> daripada <strong>D</strong>.\n</li>\n</ol><br><b>Pertanyaan:</b> Manakah pasangan berikut yang <strong>mungkin</strong> duduk di kursi nomor <strong>1</strong> dan <strong>2</strong> secara berturut-turut?",
    opt: ["C dan B", "A dan D", "E dan C", "B dan D", "E dan A"],
    a: 2,
    pembahasan: "<b>Trik Cepat (±35 detik):</b> Cek setiap opsi di posisi (1, 2): A salah (C ≠ 1); B salah (A, D di 1–2 melanggar B &lt; D); D salah (B, D di 1–2 melanggar [A D]); E salah (E, A di 1–2 memaksa D = 3, lalu B hanya bisa di 4 atau 5 yang melanggar B &lt; D). Tersisa C (E – C – B – A – D – F), yang valid!<br><br><b>Analisis Logika:</b> Susunan E – C – B – A – D – F memenuhi semua syarat (F = 6, C = 2, [A D] = (4, 5), B = 3 &lt; D = 5, dan |B - E| = 2)."
  },
  { // No 43
    sub: "Verbal (Penalaran Analitis)", sub2: "",
    q: "<b>Kasus 1 (Untuk Soal Nomor 41–44): Posisi Duduk Rapat Linear</b><br>Enam pejabat eselon, yaitu <strong>A, B, C, D, E, dan F</strong>, duduk berjajar menghadap meja pimpinan pada enam kursi bernomor <strong>1 sampai 6 dari kiri ke kanan</strong> dengan ketentuan:<br><ol style=\"margin:6px 0;padding-left:26px;\">\n<li>\n<strong>A</strong> duduk tepat di sebelah kiri <strong>D</strong>.\n</li>\n<li>\n<strong>C</strong> tidak duduk di kursi ujung (bukan kursi 1 atau kursi 6).\n</li>\n<li>\n<strong>B</strong> dan <strong>E</strong> tidak duduk bersebelahan.\n</li>\n<li>\n<strong>F</strong> duduk di kursi nomor <strong>6</strong>.\n</li>\n<li>\n<strong>B</strong> duduk di kursi dengan nomor <strong>lebih kecil</strong> daripada <strong>D</strong>.\n</li>\n</ol><br><b>Pertanyaan:</b> Apabila ditambahkan syarat bahwa <strong>D</strong> duduk di kursi nomor <strong>3</strong>, maka <strong>B</strong> harus duduk di kursi nomor ...",
    opt: ["1", "2", "3", "4", "5"],
    a: 0,
    pembahasan: "<b>Trik Cepat (±25 detik):</b> D = 3 → [A D] di (2, 3). Karena B &lt; D (3) dan kursi 2 sudah terisi A, maka B wajib di kursi 1!<br><br><b>Analisis Logika:</b> Tersisa susunan B A D C E F atau B A D E C F; pada keduanya posisi B pasti di kursi 1."
  },
  { // No 44
    sub: "Verbal (Penalaran Analitis)", sub2: "",
    q: "<b>Kasus 1 (Untuk Soal Nomor 41–44): Posisi Duduk Rapat Linear</b><br>Enam pejabat eselon, yaitu <strong>A, B, C, D, E, dan F</strong>, duduk berjajar menghadap meja pimpinan pada enam kursi bernomor <strong>1 sampai 6 dari kiri ke kanan</strong> dengan ketentuan:<br><ol style=\"margin:6px 0;padding-left:26px;\">\n<li>\n<strong>A</strong> duduk tepat di sebelah kiri <strong>D</strong>.\n</li>\n<li>\n<strong>C</strong> tidak duduk di kursi ujung (bukan kursi 1 atau kursi 6).\n</li>\n<li>\n<strong>B</strong> dan <strong>E</strong> tidak duduk bersebelahan.\n</li>\n<li>\n<strong>F</strong> duduk di kursi nomor <strong>6</strong>.\n</li>\n<li>\n<strong>B</strong> duduk di kursi dengan nomor <strong>lebih kecil</strong> daripada <strong>D</strong>.\n</li>\n</ol><br><b>Pertanyaan:</b> Pernyataan manakah yang <strong>selalu benar</strong> untuk semua kemungkinan susunan duduk yang memenuhi lima aturan awal?",
    opt: ["B selalu duduk di kursi nomor 1.", "C selalu duduk di kursi nomor 2.", "E tidak pernah duduk di kursi nomor 2.", "D selalu duduk di kursi nomor 3.", "A selalu duduk di kursi nomor 2."],
    a: 2,
    pembahasan: "<b>Trik Cepat (±30 detik):</b> Cek masing-masing opsi terhadap 5 susunan valid: A salah (E C B A D F → B=3); B salah (B A D E C F → C=5); D salah (B C A D E F → D=4); E salah (B C E A D F → A=4). Hanya C yang mutlak benar (posisi E hanyalah 5, 4, 3, atau 1).<br><br><b>Analisis Logika:</b> Jika E = 2, maka B tidak boleh di 1 atau 3 (|B - E| ≥ 2), sehingga B ≥ 4. Karena B &lt; D, maka D = 5 dan A = 4, sehingga B tidak punya kursi &lt; D selain 1 atau 3 (kontradiksi!). Jadi E mustahil di kursi 2."
  },
  { // No 45
    sub: "Verbal (Penalaran Analitis)", sub2: "",
    q: "<b>Kasus 2 (Untuk Soal Nomor 45–48): Penjadwalan Audit Mingguan</b><br>Tim inspektorat menjadwalkan audit ke lima unit kerja, yaitu <strong>Keuangan, Kepegawaian, Aset, Layanan, dan IT</strong>, dari hari <strong>Senin sampai Jumat</strong> (tepat satu unit kerja per hari) dengan syarat:<br><ol style=\"margin:6px 0;padding-left:26px;\">\n<li>\nUnit <strong>Keuangan</strong> diaudit sebelum unit <strong>Aset</strong>, tetapi bukan pada hari Senin.\n</li>\n<li>\nUnit <strong>IT</strong> diaudit tepat satu hari setelah unit <strong>Kepegawaian</strong>.\n</li>\n<li>\nUnit <strong>Layanan</strong> tidak diaudit pada hari Jumat.\n</li>\n<li>\nAntara audit <strong>Kepegawaian</strong> dan <strong>Aset</strong> dipisahkan oleh tepat satu hari (urutan boleh mana saja).\n</li>\n</ol><br><b>Pertanyaan:</b> Urutan jadwal audit dari Senin sampai Jumat yang memenuhi seluruh syarat adalah ...",
    opt: ["Kepegawaian, IT, Keuangan, Aset, Layanan", "Layanan, Keuangan, Kepegawaian, IT, Aset", "Kepegawaian, IT, Layanan, Keuangan, Aset", "Layanan, Kepegawaian, IT, Keuangan, Aset", "Keuangan, Kepegawaian, IT, Layanan, Aset"],
    a: 1,
    pembahasan: "<b>Trik Cepat (±30 detik):</b> Karena [Kepegawaian – IT] berurutan dan |Kepegawaian - Aset| = 2, pola blok wajib Kepegawaian – IT – Aset (berurutan di 3 hari). Karena Keuangan &lt; Aset dan Keuangan ≠ 1, maka Keuangan minimal di hari ke-2 (Selasa), memaksa blok Kepegawaian – IT – Aset menempati Rabu – Kamis – Jumat dan Layanan di Senin.<br><br><b>Analisis Logika:</b> Satu-satunya susunan yang memenuhi seluruh syarat adalah 1: Layanan | 2: Keuangan | 3: Kepegawaian | 4: IT | 5: Aset (opsi B). Opsi A, C, D melanggar jarak |Kepegawaian - Aset| = 2, sedangkan opsi E menempatkan Keuangan di Senin."
  },
  { // No 46
    sub: "Verbal (Penalaran Analitis)", sub2: "",
    q: "<b>Kasus 2 (Untuk Soal Nomor 45–48): Penjadwalan Audit Mingguan</b><br>Tim inspektorat menjadwalkan audit ke lima unit kerja, yaitu <strong>Keuangan, Kepegawaian, Aset, Layanan, dan IT</strong>, dari hari <strong>Senin sampai Jumat</strong> (tepat satu unit kerja per hari) dengan syarat:<br><ol style=\"margin:6px 0;padding-left:26px;\">\n<li>\nUnit <strong>Keuangan</strong> diaudit sebelum unit <strong>Aset</strong>, tetapi bukan pada hari Senin.\n</li>\n<li>\nUnit <strong>IT</strong> diaudit tepat satu hari setelah unit <strong>Kepegawaian</strong>.\n</li>\n<li>\nUnit <strong>Layanan</strong> tidak diaudit pada hari Jumat.\n</li>\n<li>\nAntara audit <strong>Kepegawaian</strong> dan <strong>Aset</strong> dipisahkan oleh tepat satu hari (urutan boleh mana saja).\n</li>\n</ol><br><b>Pertanyaan:</b> Jika unit <strong>Layanan</strong> diaudit pada hari <strong>Senin</strong>, maka unit yang pasti diaudit pada hari <strong>Rabu</strong> adalah ...",
    opt: ["Keuangan", "IT", "Kepegawaian", "Aset", "Keuangan atau IT"],
    a: 2,
    pembahasan: "<b>Trik Cepat (±15 detik):</b> Dari susunan tunggal Layanan – Keuangan – Kepegawaian – IT – Aset, hari Rabu (urutan ke-3) pasti ditempati Kepegawaian.<br><br><b>Analisis Logika:</b> Syarat Layanan = Senin mengonfirmasi susunan tunggal kasus ini sehingga posisi Rabu terkunci pada Kepegawaian."
  },
  { // No 47
    sub: "Verbal (Penalaran Analitis)", sub2: "",
    q: "<b>Kasus 2 (Untuk Soal Nomor 45–48): Penjadwalan Audit Mingguan</b><br>Tim inspektorat menjadwalkan audit ke lima unit kerja, yaitu <strong>Keuangan, Kepegawaian, Aset, Layanan, dan IT</strong>, dari hari <strong>Senin sampai Jumat</strong> (tepat satu unit kerja per hari) dengan syarat:<br><ol style=\"margin:6px 0;padding-left:26px;\">\n<li>\nUnit <strong>Keuangan</strong> diaudit sebelum unit <strong>Aset</strong>, tetapi bukan pada hari Senin.\n</li>\n<li>\nUnit <strong>IT</strong> diaudit tepat satu hari setelah unit <strong>Kepegawaian</strong>.\n</li>\n<li>\nUnit <strong>Layanan</strong> tidak diaudit pada hari Jumat.\n</li>\n<li>\nAntara audit <strong>Kepegawaian</strong> dan <strong>Aset</strong> dipisahkan oleh tepat satu hari (urutan boleh mana saja).\n</li>\n</ol><br><b>Pertanyaan:</b> Unit kerja manakah yang <strong>paling mungkin</strong> diaudit pada hari <strong>Jumat</strong>?",
    opt: ["Layanan atau Kepegawaian", "Aset atau IT", "Keuangan atau Layanan", "Kepegawaian atau Keuangan", "Hanya Aset"],
    a: 4,
    pembahasan: "<b>Trik Cepat (±15 detik):</b> Karena satu-satunya susunan valid menempatkan Aset di hari Jumat (urutan ke-5), hanya Aset yang mungkin diaudit pada hari Jumat.<br><br><b>Analisis Logika:</b> Blok wajib Kepegawaian – IT – Aset pada hari 3–4–5 mengunci Jumat secara eksklusif untuk Aset."
  },
  { // No 48
    sub: "Verbal (Penalaran Analitis)", sub2: "",
    q: "<b>Kasus 2 (Untuk Soal Nomor 45–48): Penjadwalan Audit Mingguan</b><br>Tim inspektorat menjadwalkan audit ke lima unit kerja, yaitu <strong>Keuangan, Kepegawaian, Aset, Layanan, dan IT</strong>, dari hari <strong>Senin sampai Jumat</strong> (tepat satu unit kerja per hari) dengan syarat:<br><ol style=\"margin:6px 0;padding-left:26px;\">\n<li>\nUnit <strong>Keuangan</strong> diaudit sebelum unit <strong>Aset</strong>, tetapi bukan pada hari Senin.\n</li>\n<li>\nUnit <strong>IT</strong> diaudit tepat satu hari setelah unit <strong>Kepegawaian</strong>.\n</li>\n<li>\nUnit <strong>Layanan</strong> tidak diaudit pada hari Jumat.\n</li>\n<li>\nAntara audit <strong>Kepegawaian</strong> dan <strong>Aset</strong> dipisahkan oleh tepat satu hari (urutan boleh mana saja).\n</li>\n</ol><br><b>Pertanyaan:</b> Jika ditambahkan syarat baru bahwa unit <strong>Keuangan</strong> harus diaudit pada hari <strong>Selasa</strong>, maka urutan lengkap dari Senin hingga Jumat yang valid adalah ...",
    opt: ["Kepegawaian, Keuangan, IT, Aset, Layanan", "Layanan, Keuangan, Kepegawaian, IT, Aset", "Kepegawaian, Keuangan, Aset, IT, Layanan", "Layanan, Keuangan, Aset, Kepegawaian, IT", "Tidak ada susunan yang memenuhi syarat"],
    a: 1,
    pembahasan: "<b>Trik Cepat (±15 detik):</b> Keuangan di hari Selasa langsung mengunci blok Kepegawaian – IT – Aset di Rabu–Kamis–Jumat dan Layanan di Senin (opsi B).<br><br><b>Analisis Logika:</b> Seluruh syarat terpenuhi secara unik oleh susunan pada opsi B."
  },
  { // No 49
    sub: "Verbal (Penalaran Analitis)", sub2: "",
    q: "<b>Kasus 3 (Untuk Soal Nomor 49–52): Posisi Melingkar (Meja Bundar)</b><br>Enam perwakilan instansi, yaitu <strong>P, Q, R, S, T, dan U</strong>, duduk mengelilingi meja bundar dengan jarak sama (menghadap ke pusat meja) dengan ketentuan:<br><ol style=\"margin:6px 0;padding-left:26px;\">\n<li>\n<strong>P</strong> duduk berhadapan langsung dengan <strong>S</strong>.\n</li>\n<li>\n<strong>Q</strong> duduk tepat di sebelah kanan <strong>P</strong>.\n</li>\n<li>\n<strong>T</strong> tidak duduk bersebelahan dengan <strong>S</strong> maupun <strong>Q</strong>.\n</li>\n<li>\n<strong>R</strong> duduk tepat di sebelah kiri <strong>S</strong>.\n</li>\n</ol><br><b>Pertanyaan:</b> Siapakah yang duduk berhadapan langsung dengan <strong>Q</strong>?",
    opt: ["R", "T", "U", "S", "P"],
    a: 2,
    pembahasan: "<b>Trik Cepat (±25 detik):</b> Dari sketsa jam P(12) – T(2) – U(4) – S(6) – R(8) – Q(10), Q di jam 10 berhadapan langsung dengan U di jam 4.<br><br><b>Analisis Logika:</b> Posisi berhadapan pada meja bundar 6 kursi selalu berjarak 3 langkah (6 jam pada jarum jam): jam 10 berhadapan dengan jam 4 (U)."
  },
  { // No 50
    sub: "Verbal (Penalaran Analitis)", sub2: "",
    q: "<b>Kasus 3 (Untuk Soal Nomor 49–52): Posisi Melingkar (Meja Bundar)</b><br>Enam perwakilan instansi, yaitu <strong>P, Q, R, S, T, dan U</strong>, duduk mengelilingi meja bundar dengan jarak sama (menghadap ke pusat meja) dengan ketentuan:<br><ol style=\"margin:6px 0;padding-left:26px;\">\n<li>\n<strong>P</strong> duduk berhadapan langsung dengan <strong>S</strong>.\n</li>\n<li>\n<strong>Q</strong> duduk tepat di sebelah kanan <strong>P</strong>.\n</li>\n<li>\n<strong>T</strong> tidak duduk bersebelahan dengan <strong>S</strong> maupun <strong>Q</strong>.\n</li>\n<li>\n<strong>R</strong> duduk tepat di sebelah kiri <strong>S</strong>.\n</li>\n</ol><br><b>Pertanyaan:</b> Jika dilihat searah jarum jam dimulai dari <strong>P</strong>, urutan duduk keenam perwakilan tersebut yang pasti benar adalah ...",
    opt: ["P – Q – R – S – U – T", "P – U – T – S – R – Q", "P – T – R – S – U – Q", "P – R – U – S – T – Q", "P – T – U – S – R – Q"],
    a: 4,
    pembahasan: "<b>Trik Cepat (±20 detik):</b> Ikuti arah jarum jam dari jam 12: P(12) – T(2) – U(4) – S(6) – R(8) – Q(10).<br><br><b>Analisis Logika:</b> Perhatikan konvensi menghadap pusat meja: kanan P(12) adalah jam 10 (Q), sedangkan kiri S(6) adalah jam 8 (R)."
  },
  { // No 51
    sub: "Verbal (Penalaran Analitis)", sub2: "",
    q: "<b>Kasus 3 (Untuk Soal Nomor 49–52): Posisi Melingkar (Meja Bundar)</b><br>Enam perwakilan instansi, yaitu <strong>P, Q, R, S, T, dan U</strong>, duduk mengelilingi meja bundar dengan jarak sama (menghadap ke pusat meja) dengan ketentuan:<br><ol style=\"margin:6px 0;padding-left:26px;\">\n<li>\n<strong>P</strong> duduk berhadapan langsung dengan <strong>S</strong>.\n</li>\n<li>\n<strong>Q</strong> duduk tepat di sebelah kanan <strong>P</strong>.\n</li>\n<li>\n<strong>T</strong> tidak duduk bersebelahan dengan <strong>S</strong> maupun <strong>Q</strong>.\n</li>\n<li>\n<strong>R</strong> duduk tepat di sebelah kiri <strong>S</strong>.\n</li>\n</ol><br><b>Pertanyaan:</b> Siapakah dua orang yang duduk tepat di sebelah kiri dan kanan <strong>T</strong> secara berturut-turut?",
    opt: ["P dan Q", "S dan R", "U dan P", "Q dan U", "R dan U"],
    a: 2,
    pembahasan: "<b>Trik Cepat (±20 detik):</b> Dari sketsa searah jarum jam P(12) – T(2) – U(4) – S(6) – R(8) – Q(10), saat T(2) menghadap pusat meja, sebelah kirinya adalah U(4) dan sebelah kanannya adalah P(12).<br><br><b>Analisis Logika:</b> Mengikuti arah jarum jam berarti bergerak ke sisi kiri orang yang menghadap pusat meja (T(2) → kiri U(4), kanan P(12))."
  },
  { // No 52
    sub: "Verbal (Penalaran Analitis)", sub2: "",
    q: "<b>Kasus 3 (Untuk Soal Nomor 49–52): Posisi Melingkar (Meja Bundar)</b><br>Enam perwakilan instansi, yaitu <strong>P, Q, R, S, T, dan U</strong>, duduk mengelilingi meja bundar dengan jarak sama (menghadap ke pusat meja) dengan ketentuan:<br><ol style=\"margin:6px 0;padding-left:26px;\">\n<li>\n<strong>P</strong> duduk berhadapan langsung dengan <strong>S</strong>.\n</li>\n<li>\n<strong>Q</strong> duduk tepat di sebelah kanan <strong>P</strong>.\n</li>\n<li>\n<strong>T</strong> tidak duduk bersebelahan dengan <strong>S</strong> maupun <strong>Q</strong>.\n</li>\n<li>\n<strong>R</strong> duduk tepat di sebelah kiri <strong>S</strong>.\n</li>\n</ol><br><b>Pertanyaan:</b> Apabila posisi <strong>U</strong> dan <strong>R</strong> bertukar tempat, manakah pernyataan berikut yang menjadi <strong>benar</strong>?",
    opt: ["U duduk tepat di sebelah kanan S.", "R duduk berhadapan dengan Q.", "T duduk bersebelahan dengan U.", "P duduk tepat di sebelah kanan Q.", "Q duduk tepat di sebelah kanan U."],
    a: 1,
    pembahasan: "<b>Trik Cepat (±30 detik):</b> Sebelum ditukar: P(12) – T(2) – U(4) – S(6) – R(8) – Q(10). Tukar U(4) dan R(8) → posisi baru: P(12) – T(2) – R(4) – S(6) – U(8) – Q(10). Kini R(4) berhadapan langsung dengan Q(10) (opsi B benar).<br><br><b>Analisis Logika:</b> Cek opsi lain: A salah (U(8) di sebelah kiri S(6)), C salah (T(2) diapit P dan R, tidak bersebelahan dengan U(8)), D salah (P(12) di sebelah kiri Q(10)), dan E salah (Q(10) di sebelah kiri U(8))."
  },
  { // No 53
    sub: "Verbal (Penalaran Analitis)", sub2: "",
    q: "<b>Kasus 4 (Untuk Soal Nomor 53–56): Pembagian Tim & Syarat Bersyarat (Jika–Maka)</b><br>Sebanyak 6 pegawai, yaitu <strong>K, L, M, N, O, dan P</strong>, akan dibagi ke dalam dua tim tugas lapangan, yaitu <strong>Tim Alpha (3 orang)</strong> dan <strong>Tim Beta (3 orang)</strong>, dengan aturan:<br><ol style=\"margin:6px 0;padding-left:26px;\">\n<li>\nJika <strong>K</strong> masuk Tim Alpha, maka <strong>L</strong> harus masuk Tim Beta.\n</li>\n<li>\n<strong>M</strong> dan <strong>N</strong> harus berada dalam <strong>tim yang sama</strong>.\n</li>\n<li>\n<strong>O</strong> tidak boleh satu tim dengan <strong>P</strong>.\n</li>\n<li>\n<strong>K</strong> dan <strong>P</strong> hanya boleh berada di tim yang berbeda jika <strong>M</strong> berada di Tim Alpha.\n</li>\n</ol><br><b>Pertanyaan:</b> Jika <strong>O</strong> berada di <strong>Tim Alpha</strong>, maka anggota lengkap <strong>Tim Beta</strong> adalah ...",
    opt: ["L, N, O", "L, O, P", "K, L, P", "N, O, P", "L, M, P"],
    a: 2,
    pembahasan: "<b>Trik Cepat (±35 detik):</b> Karena O ≠ P, maka jika O ∈ Alpha, pasti P ∈ Beta. Kini Alpha punya {O, _, _} dan Beta punya {P, _, _}. Pasangan {M, N} butuh 2 slot kosong di satu tim! Jika {M, N} ∈ Beta, maka {K, L} harus masuk Alpha, yang melanggar K ∈ Alpha → L ∈ Beta! Jadi {M, N} wajib di Alpha ({M, N, O}), dan Beta wajib berisi {K, L, P}.<br><br><b>Analisis Logika:</b> Aturan 1 dan 2 bekerja bersamaan: {K, L} tidak boleh berdua di Alpha, sehingga {K, L} selalu bersama di Beta."
  },
  { // No 54
    sub: "Verbal (Penalaran Analitis)", sub2: "",
    q: "<b>Kasus 4 (Untuk Soal Nomor 53–56): Pembagian Tim & Syarat Bersyarat (Jika–Maka)</b><br>Sebanyak 6 pegawai, yaitu <strong>K, L, M, N, O, dan P</strong>, akan dibagi ke dalam dua tim tugas lapangan, yaitu <strong>Tim Alpha (3 orang)</strong> dan <strong>Tim Beta (3 orang)</strong>, dengan aturan:<br><ol style=\"margin:6px 0;padding-left:26px;\">\n<li>\nJika <strong>K</strong> masuk Tim Alpha, maka <strong>L</strong> harus masuk Tim Beta.\n</li>\n<li>\n<strong>M</strong> dan <strong>N</strong> harus berada dalam <strong>tim yang sama</strong>.\n</li>\n<li>\n<strong>O</strong> tidak boleh satu tim dengan <strong>P</strong>.\n</li>\n<li>\n<strong>K</strong> dan <strong>P</strong> hanya boleh berada di tim yang berbeda jika <strong>M</strong> berada di Tim Alpha.\n</li>\n</ol><br><b>Pertanyaan:</b> Apabila <strong>M</strong> berada di <strong>Tim Beta</strong>, maka kesimpulan yang tepat mengenai susunan kedua tim tersebut adalah ...",
    opt: ["P, K, L", "P, M, N", "P, K, dan salah satu dari M atau N", "P, L, dan salah satu tidak mungkin terpenuhi", "Susunan mustahil karena melanggar aturan ke-1 dan ke-4"],
    a: 4,
    pembahasan: "<b>Trik Cepat (±30 detik):</b> M ∈ Beta → N ∈ Beta (sudah 2 orang di Beta), sehingga K dan L harus ke Alpha (tersisa 1 slot tidak cukup, dan K, L bersama di Alpha melanggar Aturan 1!). Susunan mustahil.<br><br><b>Analisis Logika:</b> Kombinasi M = N dan O ≠ P memaksa {M, N} selalu berada di Tim Alpha dan {K, L} di Tim Beta."
  },
  { // No 55
    sub: "Verbal (Penalaran Analitis)", sub2: "",
    q: "<b>Kasus 4 (Untuk Soal Nomor 53–56): Pembagian Tim & Syarat Bersyarat (Jika–Maka)</b><br>Sebanyak 6 pegawai, yaitu <strong>K, L, M, N, O, dan P</strong>, akan dibagi ke dalam dua tim tugas lapangan, yaitu <strong>Tim Alpha (3 orang)</strong> dan <strong>Tim Beta (3 orang)</strong>, dengan aturan:<br><ol style=\"margin:6px 0;padding-left:26px;\">\n<li>\nJika <strong>K</strong> masuk Tim Alpha, maka <strong>L</strong> harus masuk Tim Beta.\n</li>\n<li>\n<strong>M</strong> dan <strong>N</strong> harus berada dalam <strong>tim yang sama</strong>.\n</li>\n<li>\n<strong>O</strong> tidak boleh satu tim dengan <strong>P</strong>.\n</li>\n<li>\n<strong>K</strong> dan <strong>P</strong> hanya boleh berada di tim yang berbeda jika <strong>M</strong> berada di Tim Alpha.\n</li>\n</ol><br><b>Pertanyaan:</b> Manakah pasangan yang <strong>pasti tidak pernah</strong> berada pada tim yang sama dalam kondisi apa pun?",
    opt: ["M dan O", "K dan P", "O dan P", "N dan P", "L dan O"],
    a: 2,
    pembahasan: "<b>Trik Cepat (±15 detik):</b> Aturan ke-3 menyatakan secara langsung bahwa O tidak boleh satu tim dengan P. Keempat pasangan lain (M–O, K–P, N–P, L–O) seluruhnya dapat terjadi pada dua susunan valid {M,N,O}/{K,L,P} dan {M,N,P}/{K,L,O}.<br><br><b>Analisis Logika:</b> Hanya O dan P yang tidak pernah berada dalam tim yang sama pada seluruh konfigurasi yang memenuhi aturan."
  },
  { // No 56
    sub: "Verbal (Penalaran Analitis)", sub2: "",
    q: "<b>Kasus 4 (Untuk Soal Nomor 53–56): Pembagian Tim & Syarat Bersyarat (Jika–Maka)</b><br>Sebanyak 6 pegawai, yaitu <strong>K, L, M, N, O, dan P</strong>, akan dibagi ke dalam dua tim tugas lapangan, yaitu <strong>Tim Alpha (3 orang)</strong> dan <strong>Tim Beta (3 orang)</strong>, dengan aturan:<br><ol style=\"margin:6px 0;padding-left:26px;\">\n<li>\nJika <strong>K</strong> masuk Tim Alpha, maka <strong>L</strong> harus masuk Tim Beta.\n</li>\n<li>\n<strong>M</strong> dan <strong>N</strong> harus berada dalam <strong>tim yang sama</strong>.\n</li>\n<li>\n<strong>O</strong> tidak boleh satu tim dengan <strong>P</strong>.\n</li>\n<li>\n<strong>K</strong> dan <strong>P</strong> hanya boleh berada di tim yang berbeda jika <strong>M</strong> berada di Tim Alpha.\n</li>\n</ol><br><b>Pertanyaan:</b> Jika <strong>L</strong> masuk <strong>Tim Alpha</strong>, manakah pernyataan yang paling tepat?",
    opt: ["Tim Alpha beranggotakan L, M, N.", "Tim Alpha beranggotakan L, K, O.", "Tim Beta beranggotakan K, M, N.", "Tim Beta beranggotakan O, P, K.", "Tidak ada susunan yang valid karena melanggar aturan penempatan M–N dan O–P."],
    a: 4,
    pembahasan: "<b>Trik Cepat (±30 detik):</b> Jika L ∈ Alpha, agar Aturan 1 (K ∈ Alpha → L ∈ Beta) tidak dilanggar, K harus di Beta. Kini L di Alpha (sisa 2 slot) dan K di Beta (sisa 2 slot). Karena O dan P harus terpisah (masing-masing ambil 1 slot di Alpha dan 1 slot di Beta), maka di kedua tim hanya tersisa 1 slot, sehingga pasangan {M, N} tidak muat di mana pun!<br><br><b>Analisis Logika:</b> Pembuktian ruang slot (slot counting) adalah cara tercepat membuktikan ketidakmungkinan pada soal pembagian tim."
  },
  { // No 57
    sub: "Verbal (Penalaran Analitis)", sub2: "",
    q: "Lima berkas lelang (V, W, X, Y, Z) dinilai berdasarkan dua aspek: harga dan kualitas. Berkas W lebih murah daripada V, tetapi kualitasnya di bawah X. Berkas Y lebih mahal daripada V, namun kualitasnya di atas X. Berkas Z lebih murah daripada W dan kualitasnya paling tinggi di antara semuanya. Jika panitia memprioritaskan berkas dengan <strong>kualitas tertinggi</strong>, maka berkas yang dipilih adalah ...",
    opt: ["V", "W", "X", "Y", "Z"],
    a: 4,
    pembahasan: "<b>Trik Cepat (±15 detik):</b> Fokus pada kata kunci pertanyaan: kualitas tertinggi. Kalimat terakhir langsung menyebut \"Z kualitasnya paling tinggi di antara semuanya\". Abaikan data harga!<br><br><b>Analisis Logika:</b> Data harga (lebih murah/mahal) hanyalah pengalih untuk menguji ketelitian membaca pertanyaan."
  },
  { // No 58
    sub: "Verbal (Penalaran Analitis)", sub2: "",
    q: "Dalam antrean loket imigrasi, Budi berada di urutan ke-7 dari depan. Sinta berada 3 orang di belakang Budi. Sementara itu, Doni berada tepat di tengah antara Sinta dan orang terakhir di antrean. Jika jumlah seluruh pengantre adalah 20 orang, maka Doni berada di urutan ke-... dari depan.",
    opt: ["12", "13", "14", "15", "16"],
    a: 3,
    pembahasan: "<b>Trik Cepat (±25 detik):</b> Budi = 7. Sinta = 7 + 3 = 10. Tengah antara 10 dan 20 = (10 + 20) ÷ 2 = 15.<br><br><b>Analisis Logika:</b> Posisi rata-rata/tengah antara nomor urut a dan b adalah (a + b)/(2)."
  },
  { // No 59
    sub: "Verbal (Penalaran Analitis)", sub2: "",
    q: "Enam peserta wawancara masuk secara bergiliran. Fajar masuk sebelum Gilang, tetapi setelah Hana. Indah masuk tepat setelah Gilang. Joko masuk paling akhir, sedangkan Kiki masuk tepat sebelum Hana. Peserta yang masuk pada urutan <strong>ketiga</strong> adalah ...",
    opt: ["Hana", "Kiki", "Fajar", "Gilang", "Indah"],
    a: 2,
    pembahasan: "<b>Trik Cepat (±30 detik):</b> Susun blok berurutan: [Kiki – Hana], [Gilang – Indah], dan Joko = 6. Karena Hana &lt; Fajar &lt; Gilang, urutan lengkap pasti: 1. Kiki, 2. Hana, 3. Fajar, 4. Gilang, 5. Indah, 6. Joko. Urutan ke-3 = Fajar.<br><br><b>Analisis Logika:</b> Gunakan pengelompokan blok rapat (K-H dan G-I) agar slot langsung terkunci."
  },
  { // No 60
    sub: "Verbal (Penalaran Analitis)", sub2: "",
    q: "Sebuah rak arsip memiliki 4 tingkat (1 paling bawah hingga 4 paling atas) untuk menyimpan map Merah, Biru, Hijau, dan Kuning. Map Hijau tidak berada di tingkat 1 atau 4. Map Merah tepat berada di atas map Biru. Jika map Kuning berada di tingkat 4, maka map yang berada di tingkat <strong>2</strong> adalah ...",
    opt: ["Merah", "Biru", "Hijau", "Kuning", "Merah atau Hijau"],
    a: 0,
    pembahasan: "<b>Trik Cepat (±25 detik):</b> Tingkat 4 = Kuning. Tersisa {1, 2, 3}. Hijau ≠ 1, jadi Hijau ∈ {2, 3}. Pasangan berurutan (Biru, Merah) harus di (1, 2) karena jika di (2, 3) maka Hijau terpaksa di 1 (melanggar). Jadi 1: Biru, 2: Merah, 3: Hijau, 4: Kuning.<br><br><b>Analisis Logika:</b> Posisi tingkat 2 adalah Merah."
  },
  { // No 61
    sub: "Verbal (Penalaran Analitis)", sub2: "",
    q: "Empat kota (P, Q, R, S) dihubungkan oleh jalan satu arah: dari P hanya bisa ke Q atau R; dari Q bisa ke S; dari R bisa ke Q; dari S hanya bisa ke P. Jika seorang kurir berangkat dari kota <strong>R</strong> dan harus mengunjungi seluruh kota tepat satu kali. Urutan perjalanan yang sah adalah ...",
    opt: ["R – P – Q – S", "R – Q – P – S", "R – Q – S – P", "R – S – Q – P", "R – S – P – Q"],
    a: 2,
    pembahasan: "<b>Trik Cepat (±20 detik):</b> Dari R hanya bisa ke Q. Dari Q hanya bisa ke S. Dari S hanya bisa ke P. Maka rutenya tunggal: R – Q – S – P.<br><br><b>Analisis Logika:</b> Graf berarah deterministik tidak memiliki cabang dari R."
  },
  { // No 62
    sub: "Verbal (Penalaran Analitis)", sub2: "",
    q: "Pada lomba cepat tepat, nilai Tia lebih tinggi daripada Rina, tetapi lebih rendah daripada Susi. Nilai Udin lebih tinggi daripada Susi, sedangkan nilai Wawan berada tepat di antara Rina dan Tia. Peserta dengan nilai <strong>kedua terendah</strong> adalah ...",
    opt: ["Rina", "Wawan", "Tia", "Susi", "Udin"],
    a: 1,
    pembahasan: "<b>Trik Cepat (±25 detik):</b> Urutkan dari terendah ke tertinggi: Rina &lt; Wawan &lt; Tia &lt; Susi &lt; Udin. Kedua terendah = Wawan.<br><br><b>Analisis Logika:</b> Hati-hati membaca arah perbandingan (\"kedua terendah\", bukan kedua tertinggi)."
  },
  { // No 63
    sub: "Verbal (Penalaran Analitis)", sub2: "",
    q: "<em>Argumen:</em> \"Pemerintah daerah berencana mewajibkan seluruh angkutan kota beralih ke bus listrik pada tahun depan guna menurunkan polusi udara kota sebesar 40%. Oleh karena itu, tahun depan kualitas udara kota dipastikan langsung membaik 40%.\" Pernyataan manakah yang paling <strong>memperlemah</strong> argumen tersebut?",
    opt: ["Harga bus listrik lebih tinggi daripada bus berbahan bakar solar.", "Sebagian besar polusi udara kota sebenarnya berasal dari kendaraan pribadi dan emisi industri, bukan dari angkutan kota.", "Pengemudi angkutan kota membutuhkan pelatihan mengoperasikan bus listrik.", "Stasiun pengisian daya listrik baru dibangun di tiga terminal utama.", "Masyarakat menyambut baik rencana pengadaan bus listrik yang lebih senyap."],
    a: 1,
    pembahasan: "<b>Trik Cepat (±30 detik):</b> Target argumen: polusi turun 40% karena ganti angkutan kota ke bus listrik. Cara paling telak memperlemah: tunjukkan bahwa angkutan kota bukan penyumbang utama polusi (sebagian besar dari kendaraan pribadi &amp; industri).<br><br><b>Analisis Logika:</b> Menguji asumsi kausal tersembunyi bahwa angkutan kota menyumbang ≥40% polusi."
  },
  { // No 64
    sub: "Verbal (Penalaran Analitis)", sub2: "",
    q: "<em>Argumen:</em> \"Sejak perpustakaan daerah memperpanjang jam buka hingga pukul 21.00 setiap hari kerja selama tiga bulan terakhir, jumlah peminjaman buku meningkat 25%. Jadi, perpanjangan jam buka merupakan faktor utama peningkatan minat baca masyarakat.\" Pernyataan manakah yang paling <strong>memperkuat</strong> kesimpulan tersebut?",
    opt: ["Pada periode yang sama, perpustakaan meluncurkan aplikasi peminjaman buku digital.", "Survei peminjam menunjukkan 80% tambahan peminjaman terjadi pada pukul 17.00–21.00 oleh pekerja yang sebelumnya tidak sempat berkunjung.", "Jumlah koleksi buku fiksi di perpustakaan bertambah 10% pada bulan kedua.", "Harga buku cetak di toko buku mengalami kenaikan harga akibat biaya kertas.", "Kota tetangga juga berencana memperpanjang jam buka perpustakaannya."],
    a: 1,
    pembahasan: "<b>Trik Cepat (±30 detik):</b> Untuk memperkuat hubungan sebab-akibat (jam buka sampai 21.00 → peminjaman naik), pilih bukti yang menunjukkan kenaikan terjadi tepat pada jam tambahan tersebut (17.00–21.00), bukan faktor lain seperti aplikasi (A) atau koleksi baru (C).<br><br><b>Analisis Logika:</b> Opsi A dan C justru menjadi faktor perancu yang memperlemah klaim faktor utama."
  },
  { // No 65
    sub: "Verbal (Penalaran Analitis)", sub2: "",
    q: "<em>Argumen:</em> \"Instansi Z menerapkan sistem kerja fleksibel (<em>flexible working hours</em>) selama enam bulan di divisi TI, dan tingkat penyelesaian proyek tepat waktu naik dari 72% menjadi 89%. Oleh sebab itu, penerapan sistem kerja fleksibel pasti akan menaikkan kinerja seluruh divisi lain di Instansi Z hingga minimal 89%.\" Asumsi terlemah (celah logika) dalam argumen tersebut adalah ...",
    opt: ["Menganggap bahwa divisi TI memiliki perangkat komputer yang lebih canggih.", "Menggeneralisasi keberhasilan di divisi TI ke seluruh divisi lain tanpa mempertimbangkan perbedaan sifat pekerjaan (misalnya divisi layanan loket tatap muka).", "Mengabaikan fakta bahwa tingkat penyelesaian proyek awal sudah cukup baik.", "Tidak menyebutkan jumlah pegawai di divisi TI secara rinci.", "Mengasumsikan bahwa gaji pegawai divisi TI dinaikkan bersamaan dengan jam kerja fleksibel."],
    a: 1,
    pembahasan: "<b>Trik Cepat (±30 detik):</b> Kesalahan klasik: hasty generalization (menggeneralisasi dari divisi TI ke seluruh divisi lain tanpa cek kesesuaian sifat kerja).<br><br><b>Analisis Logika:</b> Divisi pelayanan tatap muka tidak bisa disamakan karakteristik jam kerjanya dengan divisi TI."
  },
  { // No 66
    sub: "Verbal (Penalaran Analitis)", sub2: "",
    q: "<em>Argumen:</em> \"Data menunjukkan bahwa pegawai yang rutin mengikuti pelatihan daring bersertifikat memiliki peluang promosi 2 kali lebih besar dibandingkan yang tidak ikut. Maka, mengikuti pelatihan daring bersertifikat secara otomatis menjamin pegawai langsung dipromosikan.\" Manakah kritik logika paling tepat untuk <strong>memperlemah</strong> argumen di atas?",
    opt: ["Pelatihan daring biasanya membutuhkan koneksi internet yang stabil.", "Peluang promosi yang lebih besar belum tentu berupa jaminan otomatis, dan bisa jadi pegawai yang berkinerja tinggi memang lebih berinisiatif mengikuti pelatihan tersebut.", "Sebagian pelatihan daring berbayar cukup mahal bagi pegawai baru.", "Tidak semua materi pelatihan daring sesuai dengan kebutuhan kerja harian.", "Sertifikat pelatihan daring hanya berlaku selama tiga tahun."],
    a: 1,
    pembahasan: "<b>Trik Cepat (±30 detik):</b> Korelasi/peluang 2× lebih besar ≠ jaminan otomatis! Bisa jadi pegawai berkinerja tinggi memang lebih aktif ikut pelatihan (reverse causality / confounding variable).<br><br><b>Analisis Logika:</b> Membedakan peluang statistik dengan kepastian deterministik."
  },
  { // No 67
    sub: "Verbal (Penalaran Analitis)", sub2: "",
    q: "<em>Argumen:</em> \"Untuk mengurangi kemacetan di ruas jalan protokol, dinas perhubungan mengusulkan larangan parkir di badan jalan protokol mulai bulan depan.\" Pernyataan manakah yang paling <strong>memperkuat</strong> efektivitas kebijakan tersebut?",
    opt: ["Banyak pemilik toko di jalan protokol mengeluhkan berkurangnya pelanggan jika parkir dilarang.", "Kajian lalu lintas menunjukkan penyempitan lajur akibat parkir di badan jalan menyumbang 65% hambatan arus kendaraan di jalan protokol, dan gedung parkir alternatif telah tersedia di belakang blok pertokoan.", "Tarif parkir di badan jalan sebelumnya sangat murah sehingga diminati pengendara.", "Petugas dinas perhubungan akan ditempatkan setiap pagi untuk melakukan sosialisasi.", "Jalan protokol tersebut memiliki lebar 12 meter dengan dua lajur berlawanan arah."],
    a: 1,
    pembahasan: "<b>Trik Cepat (±30 detik):</b> Kebijakan efektif jika (1) menyasar akar masalah utama (parkir menyumbang 65% hambatan) dan (2) ada solusi pengganti (gedung parkir alternatif).<br><br><b>Analisis Logika:</b> Dua bukti tersebut langsung menjawab efektivitas sekaligus kelayakan implementasi."
  },
  { // No 68
    sub: "Verbal (Penalaran Analitis)", sub2: "",
    q: "<em>Argumen:</em> \"Konsumsi kopi di kalangan pekerja kantor meningkat 30% dalam setahun terakhir, bersamaan dengan meningkatnya jumlah laporan lembur sebesar 20%. Peneliti menyimpulkan bahwa minum kopi secara langsung menyebabkan pekerja harus bekerja lembur.\" Pernyataan manakah yang paling <strong>memperlemah</strong> kesimpulan kausal peneliti tersebut?",
    opt: ["Banyak kedai kopi baru dibuka di sekitar kawasan perkantoran.", "Peningkatan beban kerja tahunan membuat pekerja harus lembur, dan saat lembur mereka minum kopi agar tidak mengantuk (hubungan terbalik atau faktor ketiga).", "Sebagian pekerja lebih menyukai teh hijau daripada kopi saat bekerja.", "Harga biji kopi lokal mengalami kenaikan 10% pada kuartal ketiga.", "Kopi mengandung kafein yang dapat meningkatkan kewaspadaan jangka pendek."],
    a: 1,
    pembahasan: "<b>Trik Cepat (±30 detik):</b> Korelasi ≠ kausalitas! Hubungan terbalik: beban kerja bikin lembur, lalu lembur bikin pekerja minum kopi (bukan kopi yang menyebabkan lembur).<br><br><b>Analisis Logika:</b> Mengidentifikasi pembalikan arah sebab-akibat (reverse causation)."
  },
  { // No 69
    sub: "Verbal (Penalaran Analitis)", sub2: "",
    q: "<em>Argumen:</em> \"Karena angka kecelakaan lalu lintas pada malam hari lebih rendah secara jumlah absolut dibandingkan siang hari, maka berkendara di malam hari lebih aman daripada berkendara di siang hari.\" Manakah pernyataan yang paling tepat menunjukkan <strong>kelemahan analitis</strong> argumen tersebut?",
    opt: ["Lampu penerangan jalan di beberapa ruas tol sedang dalam perbaikan.", "Argumen tidak memperhitungkan rasio/proporsi terhadap volume kendaraan; pada malam hari jumlah kendaraan jauh lebih sedikit sehingga tingkat risiko per kendaraan justru bisa lebih tinggi.", "Pengemudi di siang hari cenderung lebih terburu-buru menuju tempat kerja.", "Cuaca hujan lebih sering terjadi pada sore hingga malam hari.", "Jenis kendaraan yang melintas malam hari didominasi oleh truk logistik."],
    a: 1,
    pembahasan: "<b>Trik Cepat (±30 detik):</b> Angka absolut (jumlah kecelakaan) vs laju/rasio (kecelakaan per jumlah kendaraan). Malam hari sepi kendaraan, sehingga rasio risiko per kendaraan bisa lebih tinggi.<br><br><b>Analisis Logika:</b> Kesalahan membandingkan angka mentah tanpa normalisasi (base rate fallacy)."
  },
  { // No 70
    sub: "Verbal (Penalaran Analitis)", sub2: "",
    q: "<em>Argumen:</em> \"Program digitalisasi arsip surat masuk telah memangkas waktu pencarian dokumen dari rata-rata 25 menit menjadi 2 menit. Dengan demikian, seluruh biaya operasional kantor tahun ini pasti turun drastis.\" Pernyataan manakah yang paling <strong>memperlemah</strong> klaim kesimpulan argumen tersebut?",
    opt: ["Pegawai bagian arsip kini lebih cepat menemukan surat masuk saat dibutuhkan pimpinan.", "Biaya pencarian dokumen hanya porsi sangat kecil dari total anggaran kantor, sedangkan biaya sewa server, pemindaian, dan lisensi sistem digitalisasi justru lebih tinggi daripada penghematan kertas.", "Arsip surat keluar juga direncanakan akan didigitalisasi pada tahun berikutnya.", "Sebagian pegawai senior perlu waktu dua minggu untuk beradaptasi dengan sistem baru.", "Kualitas hasil pemindaian dokumen sangat jernih dan mudah dibaca."],
    a: 1,
    pembahasan: "<b>Trik Cepat (±30 detik):</b> Klaim: \"seluruh biaya operasional turun drastis\" hanya dari efisiensi waktu cari dokumen. Perlemah dengan menunjukkan porsi biaya cari dokumen kecil dan biaya sistem digitalisasi justru lebih mahal.<br><br><b>Analisis Logika:</b> Menunjukkan ketimpangan skala komponen biaya terhadap klaim keseluruhan."
  },
  { // No 71
    sub: "Figural (Serial)", sub2: "",
    q: "Tentukan gambar lanjutan yang tepat untuk melengkapi deret berikut!<br><img data-iw=\"670\" style=\"max-width:100%;border-radius:8px;margin:6px 0;display:block;background:#fff;\" src=\"images/tryout-tiu3/soal71_q.png\" alt=\"Soal 71\">",
    opt: ["<img data-iw=\"120\" style=\"display:block;max-width:100%;height:auto;background:#fff;\" src=\"images/tryout-tiu3/soal71a.png\" alt=\"Gambar A\">", "<img data-iw=\"120\" style=\"display:block;max-width:100%;height:auto;background:#fff;\" src=\"images/tryout-tiu3/soal71b.png\" alt=\"Gambar B\">", "<img data-iw=\"120\" style=\"display:block;max-width:100%;height:auto;background:#fff;\" src=\"images/tryout-tiu3/soal71c.png\" alt=\"Gambar C\">", "<img data-iw=\"120\" style=\"display:block;max-width:100%;height:auto;background:#fff;\" src=\"images/tryout-tiu3/soal71d.png\" alt=\"Gambar D\">", "<img data-iw=\"120\" style=\"display:block;max-width:100%;height:auto;background:#fff;\" src=\"images/tryout-tiu3/soal71e.png\" alt=\"Gambar E\">"],
    a: 1,
    pembahasan: "<b>Trik Cepat (±40 detik):</b> Kunci dua unsur paling mencolok: (1) isian sektor Pac-Man bersiklus abu-abu → hitam → putih → abu-abu → panel ke-5 pasti hitam; (2) titik hitam bergerak +1 langkah searah jarum jam pada 8 posisi tepi (0→1→2→3→4/pojok kanan bawah) dan persegi kosong bergerak -2 langkah berlawanan jarum jam (6→4→2→0→6/pojok kiri bawah). Cek rotasi mulut Pac-Man yang bertingkat (+45°, +90°, +135°, +180°): 270° + 180° = 90°/menghadap bawah. Jawaban: B.<br><br><b>Aturan Unsur:</b><br><b>Unsur 1 (Rotasi Bertingkat Sektor):</b> Mulut Pac-Man berputar +45°, +90°, +135°, lalu +180° searah jarum jam (0° → 45° → 135° → 270° → 90°).<br><b>Unsur 2 (Orbit Titik Hitam):</b> Bergerak +1 langkah searah jarum jam pada 8 titik tepi.<br><b>Unsur 3 (Orbit Persegi Kosong):</b> Bergerak -2 langkah berlawanan jarum jam pada 8 titik tepi.<br><b>Unsur 4 (Isian Sektor):</b> Siklus 3 warna (Abu-abu → Hitam → Putih)."
  },
  { // No 72
    sub: "Figural (Serial)", sub2: "",
    q: "Tentukan gambar lanjutan yang tepat untuk melengkapi deret berikut!<br><img data-iw=\"670\" style=\"max-width:100%;border-radius:8px;margin:6px 0;display:block;background:#fff;\" src=\"images/tryout-tiu3/soal72_q.png\" alt=\"Soal 72\">",
    opt: ["<img data-iw=\"120\" style=\"display:block;max-width:100%;height:auto;background:#fff;\" src=\"images/tryout-tiu3/soal72a.png\" alt=\"Gambar A\">", "<img data-iw=\"120\" style=\"display:block;max-width:100%;height:auto;background:#fff;\" src=\"images/tryout-tiu3/soal72b.png\" alt=\"Gambar B\">", "<img data-iw=\"120\" style=\"display:block;max-width:100%;height:auto;background:#fff;\" src=\"images/tryout-tiu3/soal72c.png\" alt=\"Gambar C\">", "<img data-iw=\"120\" style=\"display:block;max-width:100%;height:auto;background:#fff;\" src=\"images/tryout-tiu3/soal72d.png\" alt=\"Gambar D\">", "<img data-iw=\"120\" style=\"display:block;max-width:100%;height:auto;background:#fff;\" src=\"images/tryout-tiu3/soal72e.png\" alt=\"Gambar E\">"],
    a: 0,
    pembahasan: "<b>Trik Cepat (±45 detik):</b> Pola selang-seling 2 jalur! Panel yang ditanya adalah posisi ke-6 (genap), jadi abaikan panel 1, 3, 5 dan hanya ikuti panel 2 → 4 → 6: (1) bentuk L sudah dicerminkan horizontal dan berputar +90° (0° → 90° → 180°); (2) garis vertikal di kiri atas berkurang 1 (4 → 3 → 2 garis); (3) titik kanan bawah selalu putih/kosong. Jawaban: A.<br><br><b>Aturan Unsur:</b><br><b>Unsur 1 (Deret 2 Jalur, Bentuk L):</b> Jalur ganjil (1,3,5) normal +90°; jalur genap (2,4,6) hasil refleksi horizontal +90°.<br><b>Unsur 2 (Garis Kiri Atas):</b> Jalur ganjil naik (1→2→3); jalur genap turun (4→3→2).<br><b>Unsur 3 (Titik Kanan Bawah):</b> Jalur ganjil hitam; jalur genap putih/kosong."
  },
  { // No 73
    sub: "Figural (Serial)", sub2: "",
    q: "Tentukan gambar lanjutan yang tepat untuk melengkapi deret berikut!<br><img data-iw=\"670\" style=\"max-width:100%;border-radius:8px;margin:6px 0;display:block;background:#fff;\" src=\"images/tryout-tiu3/soal73_q.png\" alt=\"Soal 73\">",
    opt: ["<img data-iw=\"120\" style=\"display:block;max-width:100%;height:auto;background:#fff;\" src=\"images/tryout-tiu3/soal73a.png\" alt=\"Gambar A\">", "<img data-iw=\"120\" style=\"display:block;max-width:100%;height:auto;background:#fff;\" src=\"images/tryout-tiu3/soal73b.png\" alt=\"Gambar B\">", "<img data-iw=\"120\" style=\"display:block;max-width:100%;height:auto;background:#fff;\" src=\"images/tryout-tiu3/soal73c.png\" alt=\"Gambar C\">", "<img data-iw=\"120\" style=\"display:block;max-width:100%;height:auto;background:#fff;\" src=\"images/tryout-tiu3/soal73d.png\" alt=\"Gambar D\">", "<img data-iw=\"120\" style=\"display:block;max-width:100%;height:auto;background:#fff;\" src=\"images/tryout-tiu3/soal73e.png\" alt=\"Gambar E\">"],
    a: 3,
    pembahasan: "<b>Trik Cepat (±40 detik):</b> Poligon bersiklus 3→4→5→6→3 sisi (Segitiga) dengan isian Kosong ↔ Abu-abu → Kosong. Garis diameter kiri atas berputar +45° (135° → 180°/horizontal). Cek aturan titik yang terikat jumlah sisi: ganjil = sisi + 1, genap = sisi - 1 → segitiga (3) memiliki 3 + 1 = 4 titik. Jawaban: D.<br><br><b>Aturan Unsur:</b><br><b>Unsur 1 (Sisi &amp; Isian Poligon):</b> Siklus 3→4→5→6→3 sisi; isian bergantian Kosong ↔ Abu-abu.<br><b>Unsur 2 (Garis Sudut):</b> Berputar +45° searah jarum jam tiap langkah.<br><b>Unsur 3 (Relasi Jumlah Titik):</b> Sisi ganjil → jumlah titik = sisi + 1; sisi genap → sisi - 1."
  },
  { // No 74
    sub: "Figural (Serial)", sub2: "",
    q: "Tentukan gambar lanjutan yang tepat untuk melengkapi deret berikut!<br><img data-iw=\"670\" style=\"max-width:100%;border-radius:8px;margin:6px 0;display:block;background:#fff;\" src=\"images/tryout-tiu3/soal74_q.png\" alt=\"Soal 74\">",
    opt: ["<img data-iw=\"120\" style=\"display:block;max-width:100%;height:auto;background:#fff;\" src=\"images/tryout-tiu3/soal74a.png\" alt=\"Gambar A\">", "<img data-iw=\"120\" style=\"display:block;max-width:100%;height:auto;background:#fff;\" src=\"images/tryout-tiu3/soal74b.png\" alt=\"Gambar B\">", "<img data-iw=\"120\" style=\"display:block;max-width:100%;height:auto;background:#fff;\" src=\"images/tryout-tiu3/soal74c.png\" alt=\"Gambar C\">", "<img data-iw=\"120\" style=\"display:block;max-width:100%;height:auto;background:#fff;\" src=\"images/tryout-tiu3/soal74d.png\" alt=\"Gambar D\">", "<img data-iw=\"120\" style=\"display:block;max-width:100%;height:auto;background:#fff;\" src=\"images/tryout-tiu3/soal74e.png\" alt=\"Gambar E\">"],
    a: 2,
    pembahasan: "<b>Trik Cepat (±45 detik):</b> Perhatikan lompatan bertingkat titik hitam pada 8 posisi tepi: 0 → 1 (+1) → 3 (+2) → 6 (+3) → 6 + 4 = 10 ≡ 2 (pojok kanan atas). Segitiga siku-siku berputar +90° (270° → 0°). Panah kanan bawah berganti kepala setiap 2 panel (1, 1, 2, 2 → 1 mata) dan berbalik 180° tiap langkah (180° → 0°/atas). Jawaban: C.<br><br><b>Aturan Unsur:</b><br><b>Unsur 1 (Lompatan Titik Bertingkat):</b> +1, +2, +3, +4 langkah searah jarum jam pada 8 posisi tepi.<br><b>Unsur 2 (Rotasi Segitiga Siku-Siku):</b> +90° searah jarum jam.<br><b>Unsur 3 (Panah):</b> Mata panah bersiklus 2 langkah (1,1,2,2,1); arah berbalik 180° setiap langkah."
  },
  { // No 75
    sub: "Figural (Serial)", sub2: "",
    q: "Tentukan gambar lanjutan yang tepat untuk melengkapi deret berikut!<br><img data-iw=\"670\" style=\"max-width:100%;border-radius:8px;margin:6px 0;display:block;background:#fff;\" src=\"images/tryout-tiu3/soal75_q.png\" alt=\"Soal 75\">",
    opt: ["<img data-iw=\"120\" style=\"display:block;max-width:100%;height:auto;background:#fff;\" src=\"images/tryout-tiu3/soal75a.png\" alt=\"Gambar A\">", "<img data-iw=\"120\" style=\"display:block;max-width:100%;height:auto;background:#fff;\" src=\"images/tryout-tiu3/soal75b.png\" alt=\"Gambar B\">", "<img data-iw=\"120\" style=\"display:block;max-width:100%;height:auto;background:#fff;\" src=\"images/tryout-tiu3/soal75c.png\" alt=\"Gambar C\">", "<img data-iw=\"120\" style=\"display:block;max-width:100%;height:auto;background:#fff;\" src=\"images/tryout-tiu3/soal75d.png\" alt=\"Gambar D\">", "<img data-iw=\"120\" style=\"display:block;max-width:100%;height:auto;background:#fff;\" src=\"images/tryout-tiu3/soal75e.png\" alt=\"Gambar E\">"],
    a: 1,
    pembahasan: "<b>Trik Cepat (±40 detik):</b> Cek jumlah titik atas yang mengikuti deret Fibonacci (1, 1, 2, 3 → 2 + 3 = 5 titik) dan isian siklus 3 (Kosong → Abu-abu → Bergaris → Kosong → Abu-abu). Cek transformasi pencerminan segitiga siku-siku: P1→P2 refleksi horizontal, P2→P3 refleksi vertikal (180°), P3→P4 refleksi horizontal, P4→P5 refleksi vertikal → kembali ke posisi awal (0°, tanpa cermin). Jawaban: B.<br><br><b>Aturan Unsur:</b><br><b>Unsur 1 (Refleksi Bergantian):</b> Refleksi Horizontal (P1→P2, P3→P4) bergantian dengan Refleksi Vertikal (P2→P3, P4→P5).<br><b>Unsur 2 (Deret Titik Fibonacci):</b> 1, 1, 2, 3, 5 titik.<br><b>Unsur 3 (Isian):</b> Siklus 3 langkah (Kosong → Abu-abu → Bergaris)."
  },
  { // No 76
    sub: "Figural (Serial)", sub2: "",
    q: "Tentukan gambar lanjutan yang tepat untuk melengkapi deret berikut!<br><img data-iw=\"670\" style=\"max-width:100%;border-radius:8px;margin:6px 0;display:block;background:#fff;\" src=\"images/tryout-tiu3/soal76_q.png\" alt=\"Soal 76\">",
    opt: ["<img data-iw=\"120\" style=\"display:block;max-width:100%;height:auto;background:#fff;\" src=\"images/tryout-tiu3/soal76a.png\" alt=\"Gambar A\">", "<img data-iw=\"120\" style=\"display:block;max-width:100%;height:auto;background:#fff;\" src=\"images/tryout-tiu3/soal76b.png\" alt=\"Gambar B\">", "<img data-iw=\"120\" style=\"display:block;max-width:100%;height:auto;background:#fff;\" src=\"images/tryout-tiu3/soal76c.png\" alt=\"Gambar C\">", "<img data-iw=\"120\" style=\"display:block;max-width:100%;height:auto;background:#fff;\" src=\"images/tryout-tiu3/soal76d.png\" alt=\"Gambar D\">", "<img data-iw=\"120\" style=\"display:block;max-width:100%;height:auto;background:#fff;\" src=\"images/tryout-tiu3/soal76e.png\" alt=\"Gambar E\">"],
    a: 4,
    pembahasan: "<b>Trik Cepat (±40 detik):</b> Kuadran hitam pada grid 2×2 bertambah 1 searah jarum jam (1→2→3→4→kembali 1 kuadran di kiri atas). Bentuk sudut kanan bawah bergantian Segitiga–Persegi–Belah Ketupat–Segitiga → Persegi. Panah kiri atas berputar -135° (berlawanan jarum jam): 315° - 135° = 180°/bawah. Jawaban: E.<br><br><b>Aturan Unsur:</b><br><b>Unsur 1 (Grid 2×2):</b> Jumlah kuadran hitam bertambah +1 searah jarum jam (reset ke 1 setelah penuh 4).<br><b>Unsur 2 (Rotasi Panah -135°):</b> Berlawanan jarum jam 135° tiap langkah (0° → 225° → 90° → 315° → 180°).<br><b>Unsur 3 (Bentuk Sudut):</b> Siklus 3 bentuk (Segitiga → Persegi → Belah Ketupat)."
  },
  { // No 77
    sub: "Figural (Serial)", sub2: "",
    q: "Tentukan gambar lanjutan yang tepat untuk melengkapi deret berikut!<br><img data-iw=\"670\" style=\"max-width:100%;border-radius:8px;margin:6px 0;display:block;background:#fff;\" src=\"images/tryout-tiu3/soal77_q.png\" alt=\"Soal 77\">",
    opt: ["<img data-iw=\"120\" style=\"display:block;max-width:100%;height:auto;background:#fff;\" src=\"images/tryout-tiu3/soal77a.png\" alt=\"Gambar A\">", "<img data-iw=\"120\" style=\"display:block;max-width:100%;height:auto;background:#fff;\" src=\"images/tryout-tiu3/soal77b.png\" alt=\"Gambar B\">", "<img data-iw=\"120\" style=\"display:block;max-width:100%;height:auto;background:#fff;\" src=\"images/tryout-tiu3/soal77c.png\" alt=\"Gambar C\">", "<img data-iw=\"120\" style=\"display:block;max-width:100%;height:auto;background:#fff;\" src=\"images/tryout-tiu3/soal77d.png\" alt=\"Gambar D\">", "<img data-iw=\"120\" style=\"display:block;max-width:100%;height:auto;background:#fff;\" src=\"images/tryout-tiu3/soal77e.png\" alt=\"Gambar E\">"],
    a: 0,
    pembahasan: "<b>Trik Cepat (±35 detik):</b> Garis vertikal berkurang (5,4,3,2→1) dan garis horizontal bertambah (1,2,3,4→5). Bentuk L berputar -90° berlawanan jarum jam (90° → 0°). Titik hitam berpindah di dalam ↔ di luar → di dalam. Jawaban: A.<br><br><b>Aturan Unsur:</b><br><b>Unsur 1 (Dua Kelompok Garis):</b> Garis vertikal turun (-1); garis horizontal naik (+1).<br><b>Unsur 2 (Rotasi Huruf L):</b> -90° berlawanan jarum jam.<br><b>Unsur 3 (Posisi Titik):</b> Bergantian di dalam L ↔ di sudut luar kanan atas."
  },
  { // No 78
    sub: "Figural (Serial)", sub2: "",
    q: "Tentukan gambar lanjutan yang tepat untuk melengkapi deret berikut!<br><img data-iw=\"670\" style=\"max-width:100%;border-radius:8px;margin:6px 0;display:block;background:#fff;\" src=\"images/tryout-tiu3/soal78_q.png\" alt=\"Soal 78\">",
    opt: ["<img data-iw=\"120\" style=\"display:block;max-width:100%;height:auto;background:#fff;\" src=\"images/tryout-tiu3/soal78a.png\" alt=\"Gambar A\">", "<img data-iw=\"120\" style=\"display:block;max-width:100%;height:auto;background:#fff;\" src=\"images/tryout-tiu3/soal78b.png\" alt=\"Gambar B\">", "<img data-iw=\"120\" style=\"display:block;max-width:100%;height:auto;background:#fff;\" src=\"images/tryout-tiu3/soal78c.png\" alt=\"Gambar C\">", "<img data-iw=\"120\" style=\"display:block;max-width:100%;height:auto;background:#fff;\" src=\"images/tryout-tiu3/soal78d.png\" alt=\"Gambar D\">", "<img data-iw=\"120\" style=\"display:block;max-width:100%;height:auto;background:#fff;\" src=\"images/tryout-tiu3/soal78e.png\" alt=\"Gambar E\">"],
    a: 2,
    pembahasan: "<b>Trik Cepat (±40 detik):</b> Segitiga kecil hitam melompat +3 langkah searah jarum jam pada 8 titik tepi (0→3→6→1→4/kanan bawah). Bentuk tengah bersiklus Belah Ketupat–Lingkaran–Persegi–Belah Ketupat → Lingkaran dengan isian Kosong–Abu-abu–Bergaris–Kosong → Abu-abu. Panah tengah +45° (180° → 225°). Jawaban: C.<br><br><b>Aturan Unsur:</b><br><b>Unsur 1 (Orbit +3):</b> Segitiga sudut berpindah +3 posisi searah jarum jam pada 8 posisi tepi.<br><b>Unsur 2 (Bentuk &amp; Isian Tengah):</b> Siklus 3 langkah sejalan.<br><b>Unsur 3 (Panah Tengah):</b> +45° searah jarum jam."
  },
  { // No 79
    sub: "Figural (Serial)", sub2: "",
    q: "Tentukan gambar lanjutan yang tepat untuk melengkapi deret berikut!<br><img data-iw=\"670\" style=\"max-width:100%;border-radius:8px;margin:6px 0;display:block;background:#fff;\" src=\"images/tryout-tiu3/soal79_q.png\" alt=\"Soal 79\">",
    opt: ["<img data-iw=\"120\" style=\"display:block;max-width:100%;height:auto;background:#fff;\" src=\"images/tryout-tiu3/soal79a.png\" alt=\"Gambar A\">", "<img data-iw=\"120\" style=\"display:block;max-width:100%;height:auto;background:#fff;\" src=\"images/tryout-tiu3/soal79b.png\" alt=\"Gambar B\">", "<img data-iw=\"120\" style=\"display:block;max-width:100%;height:auto;background:#fff;\" src=\"images/tryout-tiu3/soal79c.png\" alt=\"Gambar C\">", "<img data-iw=\"120\" style=\"display:block;max-width:100%;height:auto;background:#fff;\" src=\"images/tryout-tiu3/soal79d.png\" alt=\"Gambar D\">", "<img data-iw=\"120\" style=\"display:block;max-width:100%;height:auto;background:#fff;\" src=\"images/tryout-tiu3/soal79e.png\" alt=\"Gambar E\">"],
    a: 3,
    pembahasan: "<b>Trik Cepat (±40 detik):</b> Soal periodisitas asinkron (3 siklus berbeda sekaligus!): bentuk luar siklus 3 (Hex, Pent, Sq, Hex, Pent → Persegi), isian siklus 2 (Kosong, Abu-abu... → Abu-abu), panah siklus 4 (+90°: 0° → 90°/kanan), dan titik +1 (→ 6 titik). Jawaban: D.<br><br><b>Aturan Unsur:</b><br><b>Unsur 1 (Bentuk, Siklus 3):</b> Segienam → Segilima → Persegi.<br><b>Unsur 2 (Isian, Siklus 2):</b> Kosong ↔ Abu-abu.<br><b>Unsur 3 (Panah, Siklus 4):</b> +90° searah jarum jam.<br><b>Unsur 4 (Titik, Linear):</b> +1 per panel."
  },
  { // No 80
    sub: "Figural (Serial)", sub2: "",
    q: "Tentukan gambar lanjutan yang tepat untuk melengkapi deret berikut!<br><img data-iw=\"670\" style=\"max-width:100%;border-radius:8px;margin:6px 0;display:block;background:#fff;\" src=\"images/tryout-tiu3/soal80_q.png\" alt=\"Soal 80\">",
    opt: ["<img data-iw=\"120\" style=\"display:block;max-width:100%;height:auto;background:#fff;\" src=\"images/tryout-tiu3/soal80a.png\" alt=\"Gambar A\">", "<img data-iw=\"120\" style=\"display:block;max-width:100%;height:auto;background:#fff;\" src=\"images/tryout-tiu3/soal80b.png\" alt=\"Gambar B\">", "<img data-iw=\"120\" style=\"display:block;max-width:100%;height:auto;background:#fff;\" src=\"images/tryout-tiu3/soal80c.png\" alt=\"Gambar C\">", "<img data-iw=\"120\" style=\"display:block;max-width:100%;height:auto;background:#fff;\" src=\"images/tryout-tiu3/soal80d.png\" alt=\"Gambar D\">", "<img data-iw=\"120\" style=\"display:block;max-width:100%;height:auto;background:#fff;\" src=\"images/tryout-tiu3/soal80e.png\" alt=\"Gambar E\">"],
    a: 0,
    pembahasan: "<b>Trik Cepat (±40 detik):</b> Bentuk luar turun sisi lalu reset (6→5→4→3→6→5/Segilima) dan garis atas +1 (→ 6 garis). Segitiga siku-siku di tengah berputar +90° (0° → 90°) sambil dicerminkan horizontal pada setiap panel genap → panel ke-6 genap wajib bercermin horizontal. Jawaban: A.<br><br><b>Aturan Unsur:</b><br><b>Unsur 1 (Bentuk Luar):</b> Siklus 6→5→4→3 sisi.<br><b>Unsur 2 (Transformasi Ganda Dalam):</b> Rotasi +90° tiap langkah + cermin horizontal pada panel genap.<br><b>Unsur 3 (Garis Atas):</b> Bertambah +1 tiap panel."
  },
  { // No 81
    sub: "Figural (Matriks)", sub2: "",
    q: "Tentukan gambar yang tepat untuk mengisi kotak <strong>?</strong> pada matriks 3×3 berikut!<br><img data-iw=\"340\" style=\"max-width:100%;border-radius:8px;margin:6px 0;display:block;background:#fff;\" src=\"images/tryout-tiu3/soal81_q.png\" alt=\"Soal 81\">",
    opt: ["<img data-iw=\"120\" style=\"display:block;max-width:100%;height:auto;background:#fff;\" src=\"images/tryout-tiu3/soal81a.png\" alt=\"Gambar A\">", "<img data-iw=\"120\" style=\"display:block;max-width:100%;height:auto;background:#fff;\" src=\"images/tryout-tiu3/soal81b.png\" alt=\"Gambar B\">", "<img data-iw=\"120\" style=\"display:block;max-width:100%;height:auto;background:#fff;\" src=\"images/tryout-tiu3/soal81c.png\" alt=\"Gambar C\">", "<img data-iw=\"120\" style=\"display:block;max-width:100%;height:auto;background:#fff;\" src=\"images/tryout-tiu3/soal81d.png\" alt=\"Gambar D\">", "<img data-iw=\"120\" style=\"display:block;max-width:100%;height:auto;background:#fff;\" src=\"images/tryout-tiu3/soal81e.png\" alt=\"Gambar E\">"],
    a: 1,
    pembahasan: "<b>Trik Cepat (±45 detik):</b> Pola XOR Visual (tumpang tindih meniadakan) per baris! Pada Baris 3: segmen yang sama di K1 (Atas, Kanan, Kiri, /) dan K2 (Kanan, Bawah, \\, /) adalah Kanan dan / → keduanya hilang di K3! Yang hanya ada di salah satu adalah Atas, Bawah, Kiri, \\. Titik tengah bersiklus Kosong–Abu-abu–Hitam → Baris 3 (Hitam, Kosong → Abu-abu). Jawaban: B.<br><br><b>Aturan Unsur:</b><br><b>Unsur 1 (Operasi XOR Segmen):</b> K3 = K1 ⊕ K2 (garis yang muncul di kedua kolom saling menghapus).<br><b>Unsur 2 (Isian Titik Tengah):</b> Latin Square (Kosong, Abu-abu, Hitam)."
  },
  { // No 82
    sub: "Figural (Matriks)", sub2: "",
    q: "Tentukan gambar yang tepat untuk mengisi kotak <strong>?</strong> pada matriks 3×3 berikut!<br><img data-iw=\"340\" style=\"max-width:100%;border-radius:8px;margin:6px 0;display:block;background:#fff;\" src=\"images/tryout-tiu3/soal82_q.png\" alt=\"Soal 82\">",
    opt: ["<img data-iw=\"120\" style=\"display:block;max-width:100%;height:auto;background:#fff;\" src=\"images/tryout-tiu3/soal82a.png\" alt=\"Gambar A\">", "<img data-iw=\"120\" style=\"display:block;max-width:100%;height:auto;background:#fff;\" src=\"images/tryout-tiu3/soal82b.png\" alt=\"Gambar B\">", "<img data-iw=\"120\" style=\"display:block;max-width:100%;height:auto;background:#fff;\" src=\"images/tryout-tiu3/soal82c.png\" alt=\"Gambar C\">", "<img data-iw=\"120\" style=\"display:block;max-width:100%;height:auto;background:#fff;\" src=\"images/tryout-tiu3/soal82d.png\" alt=\"Gambar D\">", "<img data-iw=\"120\" style=\"display:block;max-width:100%;height:auto;background:#fff;\" src=\"images/tryout-tiu3/soal82e.png\" alt=\"Gambar E\">"],
    a: 2,
    pembahasan: "<b>Trik Cepat (±40 detik):</b> Titik sudut mengikuti Gabungan (K1 ∪ K2 = K3): Baris 3 K1 {2, 3} ∪ K2 {0, 2} = {0, 2, 3} (3 sudut terisi kecuali kanan atas). Bentuk tengah Latin Square (Persegi, Lingkaran → Segitiga). Panah berputar +90° ke kanan (180°, 270° → 0°/atas). Jawaban: C.<br><br><b>Aturan Unsur:</b><br><b>Unsur 1 (Gabungan Titik Sudut):</b> Semua titik di K1 dan K2 digabungkan di K3.<br><b>Unsur 2 (Bentuk Tengah):</b> Latin Square (Lingkaran, Segitiga, Persegi).<br><b>Unsur 3 (Panah):</b> +90° searah jarum jam per kolom."
  },
  { // No 83
    sub: "Figural (Matriks)", sub2: "",
    q: "Tentukan gambar yang tepat untuk mengisi kotak <strong>?</strong> pada matriks 3×3 berikut!<br><img data-iw=\"340\" style=\"max-width:100%;border-radius:8px;margin:6px 0;display:block;background:#fff;\" src=\"images/tryout-tiu3/soal83_q.png\" alt=\"Soal 83\">",
    opt: ["<img data-iw=\"120\" style=\"display:block;max-width:100%;height:auto;background:#fff;\" src=\"images/tryout-tiu3/soal83a.png\" alt=\"Gambar A\">", "<img data-iw=\"120\" style=\"display:block;max-width:100%;height:auto;background:#fff;\" src=\"images/tryout-tiu3/soal83b.png\" alt=\"Gambar B\">", "<img data-iw=\"120\" style=\"display:block;max-width:100%;height:auto;background:#fff;\" src=\"images/tryout-tiu3/soal83c.png\" alt=\"Gambar C\">", "<img data-iw=\"120\" style=\"display:block;max-width:100%;height:auto;background:#fff;\" src=\"images/tryout-tiu3/soal83d.png\" alt=\"Gambar D\">", "<img data-iw=\"120\" style=\"display:block;max-width:100%;height:auto;background:#fff;\" src=\"images/tryout-tiu3/soal83e.png\" alt=\"Gambar E\">"],
    a: 3,
    pembahasan: "<b>Trik Cepat (±35 detik):</b> Jumlah titik atas mengikuti Selisih Mutlak (|K1 - K2| = K3): Baris 3 memiliki 5 dan 1 → |5 - 1| = 4 titik. Bentuk L berputar +90° ke kanan (180°, 270° → 0°) dengan isian Latin Square (Hitam, Kosong → Abu-abu). Jawaban: D.<br><br><b>Aturan Unsur:</b><br><b>Unsur 1 (Operasi Angka Titik):</b> Jumlah titik K3 = |K1 − K2|.<br><b>Unsur 2 (Rotasi Huruf L):</b> +90° per kolom dan +90° per baris.<br><b>Unsur 3 (Isian):</b> Latin Square (Kosong, Abu-abu, Hitam)."
  },
  { // No 84
    sub: "Figural (Matriks)", sub2: "",
    q: "Tentukan gambar yang tepat untuk mengisi kotak <strong>?</strong> pada matriks 3×3 berikut!<br><img data-iw=\"340\" style=\"max-width:100%;border-radius:8px;margin:6px 0;display:block;background:#fff;\" src=\"images/tryout-tiu3/soal84_q.png\" alt=\"Soal 84\">",
    opt: ["<img data-iw=\"120\" style=\"display:block;max-width:100%;height:auto;background:#fff;\" src=\"images/tryout-tiu3/soal84a.png\" alt=\"Gambar A\">", "<img data-iw=\"120\" style=\"display:block;max-width:100%;height:auto;background:#fff;\" src=\"images/tryout-tiu3/soal84b.png\" alt=\"Gambar B\">", "<img data-iw=\"120\" style=\"display:block;max-width:100%;height:auto;background:#fff;\" src=\"images/tryout-tiu3/soal84c.png\" alt=\"Gambar C\">", "<img data-iw=\"120\" style=\"display:block;max-width:100%;height:auto;background:#fff;\" src=\"images/tryout-tiu3/soal84d.png\" alt=\"Gambar D\">", "<img data-iw=\"120\" style=\"display:block;max-width:100%;height:auto;background:#fff;\" src=\"images/tryout-tiu3/soal84e.png\" alt=\"Gambar E\">"],
    a: 0,
    pembahasan: "<b>Trik Cepat (±35 detik):</b> Baris 3 berbentuk luar Segienam dan Kolom 3 memiliki 3 titik bawah. Mulut Pac-Man berputar +90° per kolom (180°, 270° → 0°/kanan). Isian Pac-Man berselang-seling Abu-abu–Hitam seperti papan catur → pojok kanan bawah Abu-abu. Jawaban: A.<br><br><b>Aturan Unsur:</b><br><b>Unsur 1 (Bentuk Luar):</b> Konsisten per baris (Lingkaran, Persegi, Segienam).<br><b>Unsur 2 (Rotasi Sektor):</b> +90° ke kanan dan +90° ke bawah.<br><b>Unsur 3 (Titik &amp; Isian):</b> Titik 1–2–3 per kolom; isian bergantian Abu-abu ↔ Hitam."
  },
  { // No 85
    sub: "Figural (Matriks)", sub2: "",
    q: "Tentukan gambar yang tepat untuk mengisi kotak <strong>?</strong> pada matriks 3×3 berikut!<br><img data-iw=\"340\" style=\"max-width:100%;border-radius:8px;margin:6px 0;display:block;background:#fff;\" src=\"images/tryout-tiu3/soal85_q.png\" alt=\"Soal 85\">",
    opt: ["<img data-iw=\"120\" style=\"display:block;max-width:100%;height:auto;background:#fff;\" src=\"images/tryout-tiu3/soal85a.png\" alt=\"Gambar A\">", "<img data-iw=\"120\" style=\"display:block;max-width:100%;height:auto;background:#fff;\" src=\"images/tryout-tiu3/soal85b.png\" alt=\"Gambar B\">", "<img data-iw=\"120\" style=\"display:block;max-width:100%;height:auto;background:#fff;\" src=\"images/tryout-tiu3/soal85c.png\" alt=\"Gambar C\">", "<img data-iw=\"120\" style=\"display:block;max-width:100%;height:auto;background:#fff;\" src=\"images/tryout-tiu3/soal85d.png\" alt=\"Gambar D\">", "<img data-iw=\"120\" style=\"display:block;max-width:100%;height:auto;background:#fff;\" src=\"images/tryout-tiu3/soal85e.png\" alt=\"Gambar E\">"],
    a: 2,
    pembahasan: "<b>Trik Cepat (±40 detik):</b> Segmen garis mengikuti Pengurangan (K1 - K2 = K3): dari K1 Baris 3 (Atas, Kanan, Bawah, \\, /) dikurangi segmen di K2 (Kanan, \\) menyisakan Atas, Bawah, /. Segitiga sudut berpindah +1 langkah ke kanan (2, 3 → 0/kiri atas) dan isiannya Latin Square (Hitam, Kosong → Abu-abu). Jawaban: C.<br><br><b>Aturan Unsur:</b><br><b>Unsur 1 (Pengurangan Segmen):</b> K3 = segmen K1 yang tidak ada di K2.<br><b>Unsur 2 (Posisi &amp; Isian Segitiga):</b> +1 sudut searah jarum jam; Latin Square (Kosong, Abu-abu, Hitam)."
  },
  { // No 86
    sub: "Figural (Matriks)", sub2: "",
    q: "Tentukan gambar yang tepat untuk mengisi kotak <strong>?</strong> pada matriks 3×3 berikut!<br><img data-iw=\"340\" style=\"max-width:100%;border-radius:8px;margin:6px 0;display:block;background:#fff;\" src=\"images/tryout-tiu3/soal86_q.png\" alt=\"Soal 86\">",
    opt: ["<img data-iw=\"120\" style=\"display:block;max-width:100%;height:auto;background:#fff;\" src=\"images/tryout-tiu3/soal86a.png\" alt=\"Gambar A\">", "<img data-iw=\"120\" style=\"display:block;max-width:100%;height:auto;background:#fff;\" src=\"images/tryout-tiu3/soal86b.png\" alt=\"Gambar B\">", "<img data-iw=\"120\" style=\"display:block;max-width:100%;height:auto;background:#fff;\" src=\"images/tryout-tiu3/soal86c.png\" alt=\"Gambar C\">", "<img data-iw=\"120\" style=\"display:block;max-width:100%;height:auto;background:#fff;\" src=\"images/tryout-tiu3/soal86d.png\" alt=\"Gambar D\">", "<img data-iw=\"120\" style=\"display:block;max-width:100%;height:auto;background:#fff;\" src=\"images/tryout-tiu3/soal86e.png\" alt=\"Gambar E\">"],
    a: 4,
    pembahasan: "<b>Trik Cepat (±40 detik):</b> Per baris: K2 adalah cermin horizontal K1, dan K3 adalah rotasi 180° dari K2. Di Baris 3, K2 menghadap kiri bawah (cermin horizontal dari 180°) → diputar 180° menjadi menghadap kanan atas (mirror='h', rot=0). Garis kiri atas +1 ke kanan (3, 4 → 5 garis) dan isian Latin Square (Hitam, Kosong → Abu-abu). Jawaban: E.<br><br><b>Aturan Unsur:</b><br><b>Unsur 1 (Refleksi &amp; Rotasi):</b> K1 → K2 (cermin horizontal) → K3 (rotasi 180°).<br><b>Unsur 2 (Garis):</b> Bertambah +1 per kolom dan +1 per baris.<br><b>Unsur 3 (Isian):</b> Latin Square."
  },
  { // No 87
    sub: "Figural (Matriks)", sub2: "",
    q: "Tentukan gambar yang tepat untuk mengisi kotak <strong>?</strong> pada matriks 3×3 berikut!<br><img data-iw=\"340\" style=\"max-width:100%;border-radius:8px;margin:6px 0;display:block;background:#fff;\" src=\"images/tryout-tiu3/soal87_q.png\" alt=\"Soal 87\">",
    opt: ["<img data-iw=\"120\" style=\"display:block;max-width:100%;height:auto;background:#fff;\" src=\"images/tryout-tiu3/soal87a.png\" alt=\"Gambar A\">", "<img data-iw=\"120\" style=\"display:block;max-width:100%;height:auto;background:#fff;\" src=\"images/tryout-tiu3/soal87b.png\" alt=\"Gambar B\">", "<img data-iw=\"120\" style=\"display:block;max-width:100%;height:auto;background:#fff;\" src=\"images/tryout-tiu3/soal87c.png\" alt=\"Gambar C\">", "<img data-iw=\"120\" style=\"display:block;max-width:100%;height:auto;background:#fff;\" src=\"images/tryout-tiu3/soal87d.png\" alt=\"Gambar D\">", "<img data-iw=\"120\" style=\"display:block;max-width:100%;height:auto;background:#fff;\" src=\"images/tryout-tiu3/soal87e.png\" alt=\"Gambar E\">"],
    a: 0,
    pembahasan: "<b>Trik Cepat (±40 detik):</b> Grid 2×2 mengikuti XOR Kuadran Hitam (K1 ⊕ K2 = K3)! Baris 3: K1 {1, 2, 3} ⊕ K2 {0, 1, 3} → yang sama (1 dan 3) hilang, tersisa {0, 2} (kiri atas &amp; kanan bawah). Panah kiri atas +45° per langkah (90°, 135° → 180°/bawah) dan titik sudut berpindah +1 searah jarum jam (3, 1? Cek Baris 3: 3→1→2/kanan bawah). Jawaban: A.<br><br><b>Aturan Unsur:</b><br><b>Unsur 1 (XOR Kuadran 2×2):</b> Kuadran yang hitam di kedua kolom menjadi putih di K3.<br><b>Unsur 2 (Panah):</b> +45° searah jarum jam per langkah.<br><b>Unsur 3 (Titik Sudut):</b> Mengikuti pola perpindahan +1/+2 antar-baris."
  },
  { // No 88
    sub: "Figural (Matriks)", sub2: "",
    q: "Tentukan gambar yang tepat untuk mengisi kotak <strong>?</strong> pada matriks 3×3 berikut!<br><img data-iw=\"340\" style=\"max-width:100%;border-radius:8px;margin:6px 0;display:block;background:#fff;\" src=\"images/tryout-tiu3/soal88_q.png\" alt=\"Soal 88\">",
    opt: ["<img data-iw=\"120\" style=\"display:block;max-width:100%;height:auto;background:#fff;\" src=\"images/tryout-tiu3/soal88a.png\" alt=\"Gambar A\">", "<img data-iw=\"120\" style=\"display:block;max-width:100%;height:auto;background:#fff;\" src=\"images/tryout-tiu3/soal88b.png\" alt=\"Gambar B\">", "<img data-iw=\"120\" style=\"display:block;max-width:100%;height:auto;background:#fff;\" src=\"images/tryout-tiu3/soal88c.png\" alt=\"Gambar C\">", "<img data-iw=\"120\" style=\"display:block;max-width:100%;height:auto;background:#fff;\" src=\"images/tryout-tiu3/soal88d.png\" alt=\"Gambar D\">", "<img data-iw=\"120\" style=\"display:block;max-width:100%;height:auto;background:#fff;\" src=\"images/tryout-tiu3/soal88e.png\" alt=\"Gambar E\">"],
    a: 1,
    pembahasan: "<b>Trik Cepat (±35 detik):</b> Per baris ke kanan: jumlah garis dikali 2 (1, 2 → 4 garis) dan titik bawah berkurang 1 (3, 2 → 1 titik). Huruf L di Baris 3 berotasi 180° dengan isian Latin Square (Hitam, Kosong → Abu-abu). Jawaban: B.<br><br><b>Aturan Unsur:</b><br><b>Unsur 1 (Garis Atas):</b> Dikali 2 setiap ke kanan (1 → 2 → 4).<br><b>Unsur 2 (Titik Bawah):</b> Berkurang 1 ke kanan dan ke bawah.<br><b>Unsur 3 (Rotasi &amp; Isian L):</b> +90° per baris; Latin Square untuk isian."
  },
  { // No 89
    sub: "Figural (Matriks)", sub2: "",
    q: "Tentukan gambar yang tepat untuk mengisi kotak <strong>?</strong> pada matriks 3×3 berikut!<br><img data-iw=\"340\" style=\"max-width:100%;border-radius:8px;margin:6px 0;display:block;background:#fff;\" src=\"images/tryout-tiu3/soal89_q.png\" alt=\"Soal 89\">",
    opt: ["<img data-iw=\"120\" style=\"display:block;max-width:100%;height:auto;background:#fff;\" src=\"images/tryout-tiu3/soal89a.png\" alt=\"Gambar A\">", "<img data-iw=\"120\" style=\"display:block;max-width:100%;height:auto;background:#fff;\" src=\"images/tryout-tiu3/soal89b.png\" alt=\"Gambar B\">", "<img data-iw=\"120\" style=\"display:block;max-width:100%;height:auto;background:#fff;\" src=\"images/tryout-tiu3/soal89c.png\" alt=\"Gambar C\">", "<img data-iw=\"120\" style=\"display:block;max-width:100%;height:auto;background:#fff;\" src=\"images/tryout-tiu3/soal89d.png\" alt=\"Gambar D\">", "<img data-iw=\"120\" style=\"display:block;max-width:100%;height:auto;background:#fff;\" src=\"images/tryout-tiu3/soal89e.png\" alt=\"Gambar E\">"],
    a: 3,
    pembahasan: "<b>Trik Cepat (±35 detik):</b> Latin Square dua lapis sekaligus: Baris 3 sudah punya (Segienam+Belah Ketupat) dan (Lingkaran+Segitiga), maka Kolom 3 wajib (Persegi luar + Bintang dalam). Titik sudut bergerak +1 searah jarum jam (2, 3 → 0/kiri atas) dan isian Latin Square (Hitam, Kosong → Abu-abu). Jawaban: D.<br><br><b>Aturan Unsur:</b><br><b>Unsur 1 (Bentuk Luar &amp; Dalam):</b> Pasangan Latin Square terikat.<br><b>Unsur 2 (Posisi Titik):</b> +1 sudut searah jarum jam ke kanan dan ke bawah.<br><b>Unsur 3 (Isian):</b> Latin Square."
  },
  { // No 90
    sub: "Figural (Matriks)", sub2: "",
    q: "Tentukan gambar yang tepat untuk mengisi kotak <strong>?</strong> pada matriks 3×3 berikut!<br><img data-iw=\"340\" style=\"max-width:100%;border-radius:8px;margin:6px 0;display:block;background:#fff;\" src=\"images/tryout-tiu3/soal90_q.png\" alt=\"Soal 90\">",
    opt: ["<img data-iw=\"120\" style=\"display:block;max-width:100%;height:auto;background:#fff;\" src=\"images/tryout-tiu3/soal90a.png\" alt=\"Gambar A\">", "<img data-iw=\"120\" style=\"display:block;max-width:100%;height:auto;background:#fff;\" src=\"images/tryout-tiu3/soal90b.png\" alt=\"Gambar B\">", "<img data-iw=\"120\" style=\"display:block;max-width:100%;height:auto;background:#fff;\" src=\"images/tryout-tiu3/soal90c.png\" alt=\"Gambar C\">", "<img data-iw=\"120\" style=\"display:block;max-width:100%;height:auto;background:#fff;\" src=\"images/tryout-tiu3/soal90d.png\" alt=\"Gambar D\">", "<img data-iw=\"120\" style=\"display:block;max-width:100%;height:auto;background:#fff;\" src=\"images/tryout-tiu3/soal90e.png\" alt=\"Gambar E\">"],
    a: 2,
    pembahasan: "<b>Trik Cepat (±35 detik):</b> Latin Square 4 atribut: Baris 3 kurang bentuk Persegi, isian Bergaris horizontal, 2 titik bawah, dan panah 0°/atas. Jawaban: C.<br><br><b>Aturan Unsur:</b><br><b>Unsur 1 (Bentuk &amp; Titik):</b> Pasangan tetap (Segitiga=1, Persegi=2, Segienam=3? Cek: Persegi=2, Segilima=3, Segitiga=1).<br><b>Unsur 2 (Panah):</b> -90° berlawanan jarum jam per langkah.<br><b>Unsur 3 (Isian):</b> Latin Square (Kosong, Bergaris, Hitam)."
  },
  { // No 91
    sub: "Figural (Analogi)", sub2: "",
    q: "Tentukan gambar yang memiliki hubungan analogi yang sama (A : B :: C : ?)!<br><img data-iw=\"670\" style=\"max-width:100%;border-radius:8px;margin:6px 0;display:block;background:#fff;\" src=\"images/tryout-tiu3/soal91_q.png\" alt=\"Soal 91\">",
    opt: ["<img data-iw=\"120\" style=\"display:block;max-width:100%;height:auto;background:#fff;\" src=\"images/tryout-tiu3/soal91a.png\" alt=\"Gambar A\">", "<img data-iw=\"120\" style=\"display:block;max-width:100%;height:auto;background:#fff;\" src=\"images/tryout-tiu3/soal91b.png\" alt=\"Gambar B\">", "<img data-iw=\"120\" style=\"display:block;max-width:100%;height:auto;background:#fff;\" src=\"images/tryout-tiu3/soal91c.png\" alt=\"Gambar C\">", "<img data-iw=\"120\" style=\"display:block;max-width:100%;height:auto;background:#fff;\" src=\"images/tryout-tiu3/soal91d.png\" alt=\"Gambar D\">", "<img data-iw=\"120\" style=\"display:block;max-width:100%;height:auto;background:#fff;\" src=\"images/tryout-tiu3/soal91e.png\" alt=\"Gambar E\">"],
    a: 0,
    pembahasan: "<b>Trik Cepat (±40 detik):</b> Transformasi A → B: (1) L luar dicerminkan horizontal (pada C, L menghadap kiri → menjadi menghadap kanan) dan isiannya Kosong ↔ Hitam; (2) segitiga siku-siku dalam +90° searah jarum jam (180° → 270°) dan isiannya dibalik (Hitam → Putih); (3) panah sudut -90° berlawanan jarum jam (180° → 90°/kanan). Jawaban: A.<br><br><b>Aturan Unsur:</b><br><b>Unsur 1:</b> Refleksi horizontal pada L luar &amp; inversi warna.<br><b>Unsur 2:</b> Rotasi +90° pada segitiga dalam &amp; inversi warna.<br><b>Unsur 3:</b> Rotasi panah -90° (berlawanan jarum jam)."
  },
  { // No 92
    sub: "Figural (Analogi)", sub2: "",
    q: "Tentukan gambar yang memiliki hubungan analogi yang sama (A : B :: C : ?)!<br><img data-iw=\"670\" style=\"max-width:100%;border-radius:8px;margin:6px 0;display:block;background:#fff;\" src=\"images/tryout-tiu3/soal92_q.png\" alt=\"Soal 92\">",
    opt: ["<img data-iw=\"120\" style=\"display:block;max-width:100%;height:auto;background:#fff;\" src=\"images/tryout-tiu3/soal92a.png\" alt=\"Gambar A\">", "<img data-iw=\"120\" style=\"display:block;max-width:100%;height:auto;background:#fff;\" src=\"images/tryout-tiu3/soal92b.png\" alt=\"Gambar B\">", "<img data-iw=\"120\" style=\"display:block;max-width:100%;height:auto;background:#fff;\" src=\"images/tryout-tiu3/soal92c.png\" alt=\"Gambar C\">", "<img data-iw=\"120\" style=\"display:block;max-width:100%;height:auto;background:#fff;\" src=\"images/tryout-tiu3/soal92d.png\" alt=\"Gambar D\">", "<img data-iw=\"120\" style=\"display:block;max-width:100%;height:auto;background:#fff;\" src=\"images/tryout-tiu3/soal92e.png\" alt=\"Gambar E\">"],
    a: 1,
    pembahasan: "<b>Trik Cepat (±35 detik):</b> Transformasi A → B: (1) 1 bentuk besar bersisi N dipecah menjadi 2 bentuk kecil bersisi (N-1) (1 Segilima → 2 Persegi); (2) isian Kosong → Abu-abu; (3) panah berbalik 180° (90° → 270°/kiri). Jawaban: B.<br><br><b>Aturan Unsur:</b><br><b>Unsur 1:</b> Duplikasi 1 → 2 dan pengurangan sisi poligon (-1).<br><b>Unsur 2:</b> Isian Kosong → Abu-abu.<br><b>Unsur 3:</b> Panah berbalik 180°."
  },
  { // No 93
    sub: "Figural (Analogi)", sub2: "",
    q: "Tentukan gambar yang memiliki hubungan analogi yang sama (A : B :: C : ?)!<br><img data-iw=\"670\" style=\"max-width:100%;border-radius:8px;margin:6px 0;display:block;background:#fff;\" src=\"images/tryout-tiu3/soal93_q.png\" alt=\"Soal 93\">",
    opt: ["<img data-iw=\"120\" style=\"display:block;max-width:100%;height:auto;background:#fff;\" src=\"images/tryout-tiu3/soal93a.png\" alt=\"Gambar A\">", "<img data-iw=\"120\" style=\"display:block;max-width:100%;height:auto;background:#fff;\" src=\"images/tryout-tiu3/soal93b.png\" alt=\"Gambar B\">", "<img data-iw=\"120\" style=\"display:block;max-width:100%;height:auto;background:#fff;\" src=\"images/tryout-tiu3/soal93c.png\" alt=\"Gambar C\">", "<img data-iw=\"120\" style=\"display:block;max-width:100%;height:auto;background:#fff;\" src=\"images/tryout-tiu3/soal93d.png\" alt=\"Gambar D\">", "<img data-iw=\"120\" style=\"display:block;max-width:100%;height:auto;background:#fff;\" src=\"images/tryout-tiu3/soal93e.png\" alt=\"Gambar E\">"],
    a: 2,
    pembahasan: "<b>Trik Cepat (±40 detik):</b> Transformasi A → B: (1) bentuk luar &amp; dalam bertukar (Segienam luar + Belah Ketupat dalam → Belah Ketupat luar + Segienam dalam); (2) panah +135° searah jarum jam (90° + 135° = 225°/kiri bawah); (3) titik pindah dari dalam ke luar bawah dan jumlahnya dikali 2 (3 × 2 = 6). Jawaban: C.<br><br><b>Aturan Unsur:</b><br><b>Unsur 1:</b> Pertukaran bentuk luar ↔ dalam.<br><b>Unsur 2:</b> Rotasi panah +135° searah jarum jam.<br><b>Unsur 3:</b> Titik keluar dari bentuk &amp; jumlah × 2."
  },
  { // No 94
    sub: "Figural (Analogi)", sub2: "",
    q: "Tentukan gambar yang memiliki hubungan analogi yang sama (A : B :: C : ?)!<br><img data-iw=\"670\" style=\"max-width:100%;border-radius:8px;margin:6px 0;display:block;background:#fff;\" src=\"images/tryout-tiu3/soal94_q.png\" alt=\"Soal 94\">",
    opt: ["<img data-iw=\"120\" style=\"display:block;max-width:100%;height:auto;background:#fff;\" src=\"images/tryout-tiu3/soal94a.png\" alt=\"Gambar A\">", "<img data-iw=\"120\" style=\"display:block;max-width:100%;height:auto;background:#fff;\" src=\"images/tryout-tiu3/soal94b.png\" alt=\"Gambar B\">", "<img data-iw=\"120\" style=\"display:block;max-width:100%;height:auto;background:#fff;\" src=\"images/tryout-tiu3/soal94c.png\" alt=\"Gambar C\">", "<img data-iw=\"120\" style=\"display:block;max-width:100%;height:auto;background:#fff;\" src=\"images/tryout-tiu3/soal94d.png\" alt=\"Gambar D\">", "<img data-iw=\"120\" style=\"display:block;max-width:100%;height:auto;background:#fff;\" src=\"images/tryout-tiu3/soal94e.png\" alt=\"Gambar E\">"],
    a: 3,
    pembahasan: "<b>Trik Cepat (±40 detik):</b> Transformasi A → B: (1) sektor Pac-Man berubah menjadi komplemennya (270° → 90°) sekaligus berbalik 180° (90° + 180° = 270°/atas); (2) panah -90° berlawanan jarum jam (180° → 90°/kanan); (3) garis atas +2 (2 + 2 = 4). Jawaban: D.<br><br><b>Aturan Unsur:</b><br><b>Unsur 1:</b> Komplemen sudut sektor (360° − sudut awal) &amp; putar 180°.<br><b>Unsur 2:</b> Panah -90° (berlawanan jarum jam).<br><b>Unsur 3:</b> Jumlah garis bertambah +2."
  },
  { // No 95
    sub: "Figural (Analogi)", sub2: "",
    q: "Tentukan gambar yang memiliki hubungan analogi yang sama (A : B :: C : ?)!<br><img data-iw=\"670\" style=\"max-width:100%;border-radius:8px;margin:6px 0;display:block;background:#fff;\" src=\"images/tryout-tiu3/soal95_q.png\" alt=\"Soal 95\">",
    opt: ["<img data-iw=\"120\" style=\"display:block;max-width:100%;height:auto;background:#fff;\" src=\"images/tryout-tiu3/soal95a.png\" alt=\"Gambar A\">", "<img data-iw=\"120\" style=\"display:block;max-width:100%;height:auto;background:#fff;\" src=\"images/tryout-tiu3/soal95b.png\" alt=\"Gambar B\">", "<img data-iw=\"120\" style=\"display:block;max-width:100%;height:auto;background:#fff;\" src=\"images/tryout-tiu3/soal95c.png\" alt=\"Gambar C\">", "<img data-iw=\"120\" style=\"display:block;max-width:100%;height:auto;background:#fff;\" src=\"images/tryout-tiu3/soal95d.png\" alt=\"Gambar D\">", "<img data-iw=\"120\" style=\"display:block;max-width:100%;height:auto;background:#fff;\" src=\"images/tryout-tiu3/soal95e.png\" alt=\"Gambar E\">"],
    a: 4,
    pembahasan: "<b>Trik Cepat (±40 detik):</b> Transformasi A → B: (1) segitiga siku-siku dicerminkan vertikal (atas ↔ bawah); (2) persegi sudut pindah vertikal (kanan bawah → kanan atas); (3) panah menjadi 2 mata; (4) isian Abu-abu → Bergaris. Jawaban: E.<br><br><b>Aturan Unsur:</b><br><b>Unsur 1:</b> Refleksi vertikal pada bentuk utama &amp; perpindahan vertikal persegi sudut.<br><b>Unsur 2:</b> Panah 1 mata → 2 mata.<br><b>Unsur 3:</b> Isian Abu-abu → Bergaris."
  },
  { // No 96
    sub: "Figural (Analogi)", sub2: "",
    q: "Tentukan gambar yang memiliki hubungan analogi yang sama (A : B :: C : ?)!<br><img data-iw=\"670\" style=\"max-width:100%;border-radius:8px;margin:6px 0;display:block;background:#fff;\" src=\"images/tryout-tiu3/soal96_q.png\" alt=\"Soal 96\">",
    opt: ["<img data-iw=\"120\" style=\"display:block;max-width:100%;height:auto;background:#fff;\" src=\"images/tryout-tiu3/soal96a.png\" alt=\"Gambar A\">", "<img data-iw=\"120\" style=\"display:block;max-width:100%;height:auto;background:#fff;\" src=\"images/tryout-tiu3/soal96b.png\" alt=\"Gambar B\">", "<img data-iw=\"120\" style=\"display:block;max-width:100%;height:auto;background:#fff;\" src=\"images/tryout-tiu3/soal96c.png\" alt=\"Gambar C\">", "<img data-iw=\"120\" style=\"display:block;max-width:100%;height:auto;background:#fff;\" src=\"images/tryout-tiu3/soal96d.png\" alt=\"Gambar D\">", "<img data-iw=\"120\" style=\"display:block;max-width:100%;height:auto;background:#fff;\" src=\"images/tryout-tiu3/soal96e.png\" alt=\"Gambar E\">"],
    a: 0,
    pembahasan: "<b>Trik Cepat (±45 detik):</b> Transformasi A → B pada grid 2×2: putar grid +90° searah jarum jam, lalu balik warnanya (hitam ↔ putih)! Pada C: sel hitam di {0, 1} (baris atas) → diputar +90° menjadi {1, 2} (kolom kanan) → dibalik menjadi {0, 3} (kolom kiri hitam). Titik sudut pindah diagonal (kanan atas → kiri bawah) dan warnanya dibalik (Hitam → Kosong). Jawaban: A.<br><br><b>Aturan Unsur:</b><br><b>Unsur 1:</b> Grid 2×2 diputar +90° searah jarum jam lalu diinversi (hitam ↔ putih).<br><b>Unsur 2:</b> Titik sudut pindah menyilang diagonal.<br><b>Unsur 3:</b> Isian titik sudut dibalik (Hitam ↔ Kosong)."
  },
  { // No 97
    sub: "Figural (Analogi)", sub2: "",
    q: "Tentukan gambar yang memiliki hubungan analogi yang sama (A : B :: C : ?)!<br><img data-iw=\"670\" style=\"max-width:100%;border-radius:8px;margin:6px 0;display:block;background:#fff;\" src=\"images/tryout-tiu3/soal97_q.png\" alt=\"Soal 97\">",
    opt: ["<img data-iw=\"120\" style=\"display:block;max-width:100%;height:auto;background:#fff;\" src=\"images/tryout-tiu3/soal97a.png\" alt=\"Gambar A\">", "<img data-iw=\"120\" style=\"display:block;max-width:100%;height:auto;background:#fff;\" src=\"images/tryout-tiu3/soal97b.png\" alt=\"Gambar B\">", "<img data-iw=\"120\" style=\"display:block;max-width:100%;height:auto;background:#fff;\" src=\"images/tryout-tiu3/soal97c.png\" alt=\"Gambar C\">", "<img data-iw=\"120\" style=\"display:block;max-width:100%;height:auto;background:#fff;\" src=\"images/tryout-tiu3/soal97d.png\" alt=\"Gambar D\">", "<img data-iw=\"120\" style=\"display:block;max-width:100%;height:auto;background:#fff;\" src=\"images/tryout-tiu3/soal97e.png\" alt=\"Gambar E\">"],
    a: 1,
    pembahasan: "<b>Trik Cepat (±35 detik):</b> Transformasi A → B: (1) sisi poligon +1 (Segilima → Segienam); (2) titik atas dibagi 2 (6 ÷ 2 = 3); (3) garis bawah +2 (2 + 2 = 4); (4) panah berbalik 180° (90° → 270°/kiri). Jawaban: B.<br><br><b>Aturan Unsur:</b><br><b>Unsur 1:</b> Sisi poligon +1.<br><b>Unsur 2:</b> Titik atas ÷ 2 &amp; garis bawah +2.<br><b>Unsur 3:</b> Panah berbalik 180°."
  },
  { // No 98
    sub: "Figural (Analogi)", sub2: "",
    q: "Tentukan gambar yang memiliki hubungan analogi yang sama (A : B :: C : ?)!<br><img data-iw=\"670\" style=\"max-width:100%;border-radius:8px;margin:6px 0;display:block;background:#fff;\" src=\"images/tryout-tiu3/soal98_q.png\" alt=\"Soal 98\">",
    opt: ["<img data-iw=\"120\" style=\"display:block;max-width:100%;height:auto;background:#fff;\" src=\"images/tryout-tiu3/soal98a.png\" alt=\"Gambar A\">", "<img data-iw=\"120\" style=\"display:block;max-width:100%;height:auto;background:#fff;\" src=\"images/tryout-tiu3/soal98b.png\" alt=\"Gambar B\">", "<img data-iw=\"120\" style=\"display:block;max-width:100%;height:auto;background:#fff;\" src=\"images/tryout-tiu3/soal98c.png\" alt=\"Gambar C\">", "<img data-iw=\"120\" style=\"display:block;max-width:100%;height:auto;background:#fff;\" src=\"images/tryout-tiu3/soal98d.png\" alt=\"Gambar D\">", "<img data-iw=\"120\" style=\"display:block;max-width:100%;height:auto;background:#fff;\" src=\"images/tryout-tiu3/soal98e.png\" alt=\"Gambar E\">"],
    a: 2,
    pembahasan: "<b>Trik Cepat (±35 detik):</b> Transformasi A → B: (1) huruf L +90° searah jarum jam (180° → 270°); (2) isian Kosong ↔ Bergaris (pada C bergaris → menjadi Kosong); (3) belah ketupat sudut pindah diagonal (kanan atas → kiri bawah); (4) titik atas +1 (4 + 1 = 5). Jawaban: C.<br><br><b>Aturan Unsur:</b><br><b>Unsur 1:</b> Rotasi L +90° searah jarum jam &amp; inversi isian (Kosong ↔ Bergaris).<br><b>Unsur 2:</b> Belah ketupat sudut pindah diagonal.<br><b>Unsur 3:</b> Titik atas bertambah +1."
  },
  { // No 99
    sub: "Figural (Analogi)", sub2: "",
    q: "Tentukan gambar yang memiliki hubungan analogi yang sama (A : B :: C : ?)!<br><img data-iw=\"670\" style=\"max-width:100%;border-radius:8px;margin:6px 0;display:block;background:#fff;\" src=\"images/tryout-tiu3/soal99_q.png\" alt=\"Soal 99\">",
    opt: ["<img data-iw=\"120\" style=\"display:block;max-width:100%;height:auto;background:#fff;\" src=\"images/tryout-tiu3/soal99a.png\" alt=\"Gambar A\">", "<img data-iw=\"120\" style=\"display:block;max-width:100%;height:auto;background:#fff;\" src=\"images/tryout-tiu3/soal99b.png\" alt=\"Gambar B\">", "<img data-iw=\"120\" style=\"display:block;max-width:100%;height:auto;background:#fff;\" src=\"images/tryout-tiu3/soal99c.png\" alt=\"Gambar C\">", "<img data-iw=\"120\" style=\"display:block;max-width:100%;height:auto;background:#fff;\" src=\"images/tryout-tiu3/soal99d.png\" alt=\"Gambar D\">", "<img data-iw=\"120\" style=\"display:block;max-width:100%;height:auto;background:#fff;\" src=\"images/tryout-tiu3/soal99e.png\" alt=\"Gambar E\">"],
    a: 3,
    pembahasan: "<b>Trik Cepat (±40 detik):</b> Transformasi A → B: (1) L luar dicerminkan horizontal (pada C menghadap kiri → kembali menghadap kanan); (2) segitiga dalam +90° searah jarum jam (180° → 270°) dan isiannya Abu-abu → Kosong; (3) panah pindah diagonal (kanan atas → kiri bawah) dan berbalik 180° (90° → 270°). Jawaban: D.<br><br><b>Aturan Unsur:</b><br><b>Unsur 1:</b> Refleksi horizontal pada L luar.<br><b>Unsur 2:</b> Rotasi +90° segitiga dalam &amp; isian Abu-abu → Kosong.<br><b>Unsur 3:</b> Panah pindah diagonal &amp; berbalik 180°."
  },
  { // No 100
    sub: "Figural (Analogi)", sub2: "",
    q: "Tentukan gambar yang memiliki hubungan analogi yang sama (A : B :: C : ?)!<br><img data-iw=\"670\" style=\"max-width:100%;border-radius:8px;margin:6px 0;display:block;background:#fff;\" src=\"images/tryout-tiu3/soal100_q.png\" alt=\"Soal 100\">",
    opt: ["<img data-iw=\"120\" style=\"display:block;max-width:100%;height:auto;background:#fff;\" src=\"images/tryout-tiu3/soal100a.png\" alt=\"Gambar A\">", "<img data-iw=\"120\" style=\"display:block;max-width:100%;height:auto;background:#fff;\" src=\"images/tryout-tiu3/soal100b.png\" alt=\"Gambar B\">", "<img data-iw=\"120\" style=\"display:block;max-width:100%;height:auto;background:#fff;\" src=\"images/tryout-tiu3/soal100c.png\" alt=\"Gambar C\">", "<img data-iw=\"120\" style=\"display:block;max-width:100%;height:auto;background:#fff;\" src=\"images/tryout-tiu3/soal100d.png\" alt=\"Gambar D\">", "<img data-iw=\"120\" style=\"display:block;max-width:100%;height:auto;background:#fff;\" src=\"images/tryout-tiu3/soal100e.png\" alt=\"Gambar E\">"],
    a: 0,
    pembahasan: "<b>Trik Cepat (±40 detik):</b> Transformasi A → B: (1) bentuk luar &amp; dalam bertukar (Persegi luar + Segilima dalam → Segilima luar + Persegi dalam); (2) isian dibalik (luar Hitam, dalam Putih); (3) panah +135° searah jarum jam (90° + 135° = 225°/kiri bawah); (4) jumlah titik mengikuti rumus (2 × N) - 1: 2(3) - 1 = 5 titik. Jawaban: A.<br><br><b>Aturan Unsur:</b><br><b>Unsur 1:</b> Pertukaran bentuk luar ↔ dalam &amp; inversi isian luar ↔ dalam.<br><b>Unsur 2:</b> Rotasi panah +135° searah jarum jam.<br><b>Unsur 3:</b> Jumlah titik berubah dari N menjadi 2N - 1."
  }
  ],
  tkp: []
};
// Pendaftaran ke aplikasi (jangan dihapus)
(window.TRYOUT_REG = window.TRYOUT_REG || {})[tryoutTIU3.no] = tryoutTIU3;
