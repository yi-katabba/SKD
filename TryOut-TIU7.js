// TryOut-TIU7.js - Try Out TIU 7 (Verbal, Numerik, dan Figural, 35 soal).
// Sumber: Paket 35 Soal TIU SKD CPNS 2026 (soal, kunci, dan pembahasan).
var tryoutTIU7 = {
  no: 107,
  nama: "Try Out TIU 7 (Verbal, Numerik, dan Figural)",
  label: "TIU",
  durasi: 35,   // menit; bisa diubah admin lewat "Atur Waktu"
  passing: { TIU: 80 },   // proporsi 80/175 dari skor maks. 175
  urut: 8,
  twk: [],
  tiu: [
  { // No 1
    sub: "Verbal (Silogisme)", sub2: "",
    q: "Perhatikan dua premis berikut:<ul style=\"list-style:none;margin:6px 0;padding-left:26px;\"><li style=\"padding-left:2.6em;text-indent:-2.6em;\">(I). Semua analis data wajib mengikuti pelatihan keamanan siber.</li><li style=\"padding-left:2.6em;text-indent:-2.6em;\">(II). Semua staf baru bidang perencanaan adalah analis data.</li></ul>Kesimpulan yang sah adalah ....",
    opt: ["Semua yang mengikuti pelatihan keamanan siber adalah staf baru bidang perencanaan.", "Semua staf baru bidang perencanaan wajib mengikuti pelatihan keamanan siber.", "Sebagian staf baru bidang perencanaan tidak mengikuti pelatihan keamanan siber.", "Tidak ada staf baru bidang perencanaan yang mengikuti pelatihan keamanan siber.", "Tidak dapat disimpulkan."],
    a: 1,
    pembahasan: "<b>Silogisme (Semua–Semua)</b><br><br><b>Cara Cepat:</b> Coret term kembar 'analis data', gabungkan sisa dengan kuantor 'Semua' → B. Opsi A adalah jebakan konvers.<br><br><b>Konsep:</b> Relasi transitif himpunan: M ⊆ P (analis → pelatihan siber) dan S ⊆ M (staf baru → analis), maka S ⊆ P.<br><br><b>Jebakan &amp; Variasi:</b> Jika kata kembar berada di belakang pada kedua premis afirmatif (Semua A adalah M; Semua B adalah M), jawab Tidak dapat disimpulkan."
  },
  { // No 2
    sub: "Verbal (Silogisme)", sub2: "",
    q: "Perhatikan ketentuan berikut:<ul style=\"list-style:none;margin:6px 0;padding-left:26px;\"><li style=\"padding-left:2.6em;text-indent:-2.6em;\">(I). Jika pasokan listrik terganggu, maka layanan loket dihentikan.</li><li style=\"padding-left:2.6em;text-indent:-2.6em;\">(II). Jika layanan loket dihentikan, maka antrean dialihkan ke kanal daring.</li><li style=\"padding-left:2.6em;text-indent:-2.6em;\">(III). Hari ini antrean tidak dialihkan ke kanal daring.</li></ul>Kesimpulan yang paling tepat adalah ....",
    opt: ["Pasokan listrik terganggu hari ini.", "Layanan loket tetap dihentikan sementara.", "Kanal daring sedang mengalami perbaikan.", "Pasokan listrik tidak terganggu hari ini.", "Tidak dapat disimpulkan."],
    a: 3,
    pembahasan: "<b>Silogisme (Modus Tollens Berantai)</b><br><br><b>Cara Cepat:</b> Akibat terakhir dibantah (¬D), maka sebab paling awal ikut dibantah (¬L) → D.<br><br><b>Konsep:</b> Rantai implikasi L → K → D. Fakta ¬D diturunkan memakai kontraposisi ¬D → ¬K → ¬L.<br><br><b>Jebakan &amp; Variasi:</b> Bila fakta hanya membenarkan D (afirmasi konsekuen) atau menyangkal L (negasi anteseden), jawab Tidak dapat disimpulkan."
  },
  { // No 3
    sub: "Verbal (Silogisme)", sub2: "",
    q: "Perhatikan dua premis berikut:<ul style=\"list-style:none;margin:6px 0;padding-left:26px;\"><li style=\"padding-left:2.6em;text-indent:-2.6em;\">(I). Tidak ada berkas rahasia yang boleh difoto oleh tamu.</li><li style=\"padding-left:2.6em;text-indent:-2.6em;\">(II). Tidak ada buku panduan kerja yang merupakan berkas rahasia.</li></ul>Kesimpulan yang sah adalah ....",
    opt: ["Semua buku panduan kerja boleh difoto oleh tamu.", "Tidak ada buku panduan kerja yang boleh difoto oleh tamu.", "Sebagian buku panduan kerja boleh difoto oleh tamu.", "Sebagian berkas rahasia adalah buku panduan kerja.", "Tidak dapat disimpulkan."],
    a: 4,
    pembahasan: "<b>Silogisme (Dua Premis Negatif)</b><br><br><b>Cara Cepat:</b> Dua premis sama-sama negatif ('Tidak ada') → langsung pilih Tidak dapat disimpulkan (E).<br><br><b>Konsep:</b> M ∩ P = ∅ dan S ∩ M = ∅. Posisi S terhadap P tidak terkunci (Fallacy of Exclusive Premises).<br><br><b>Jebakan &amp; Variasi:</b> Waspadai kata negatif terselubung seperti bukan, gagal, dilarang, atau tanpa yang juga dihitung premis negatif."
  },
  { // No 4
    sub: "Verbal (Silogisme)", sub2: "",
    q: "Diketahui pernyataan berikut:<ul style=\"list-style:none;margin:6px 0;padding-left:26px;\"><li style=\"padding-left:2.6em;text-indent:-2.6em;\">(I). Tidak benar bahwa jika inflasi naik, maka daya beli meningkat dan subsidi dicabut.</li></ul>Pernyataan yang ekuivalen secara logika adalah ....",
    opt: ["Inflasi naik, serta daya beli tidak meningkat atau subsidi tidak dicabut.", "Inflasi tidak naik, dan daya beli meningkat atau subsidi dicabut.", "Inflasi naik, serta daya beli tidak meningkat dan subsidi tidak dicabut.", "Jika inflasi tidak naik, maka daya beli tidak meningkat.", "Inflasi naik atau daya beli meningkat dan subsidi tidak dicabut."],
    a: 0,
    pembahasan: "<b>Silogisme (Negasi Implikasi + De Morgan)</b><br><br><b>Cara Cepat:</b> Buang 'jika–maka', depan tetap positif ('inflasi naik'), ganti 'dan/serta', negasikan belakang dan ubah 'dan → atau' → A.<br><br><b>Konsep:</b> ¬(p → (q ∧ r)) ≡ p ∧ ¬(q ∧ r) ≡ p ∧ (¬q ∨ ¬r).<br><br><b>Jebakan &amp; Variasi:</b> Jika bagian belakang berbentuk 'atau', setelah dinegasikan berubah menjadi 'dan'."
  },
  { // No 5
    sub: "Verbal (Penalaran)", sub2: "",
    q: "Perhatikan fakta-fakta berikut:<ul style=\"list-style:none;margin:6px 0;padding-left:26px;\"><li style=\"padding-left:2.6em;text-indent:-2.6em;\">(I). Di RSUD A, rekam medis digital memangkas antrean obat hingga 40%.</li><li style=\"padding-left:2.6em;text-indent:-2.6em;\">(II). Di Dinas B, pelacakan berkas daring menurunkan keluhan keterlambatan warga.</li><li style=\"padding-left:2.6em;text-indent:-2.6em;\">(III). Di Sekolah C, presensi digital mempercepat rekap kehadiran guru.</li></ul>Generalisasi yang paling tepat adalah ....",
    opt: ["Seluruh instansi pemerintah pasti bebas dari keluhan masyarakat.", "Antrean obat adalah satu-satunya masalah layanan publik.", "Pada unit layanan tersebut, digitalisasi alur kerja cenderung meningkatkan efisiensi pelayanan.", "Digitalisasi selalu gagal di unit kerja dengan jumlah pegawai besar.", "Semua sekolah di Indonesia sudah menggunakan presensi digital."],
    a: 2,
    pembahasan: "<b>Penalaran Induktif (Generalisasi)</b><br><br><b>Cara Cepat:</b> Cari benang merah yang hadir di ketiga kasus (digitalisasi → efisiensi) dan coret opsi bermuatan 'seluruh/pasti/selalu' → C.<br><br><b>Konsep:</b> Peluang induktif P(H|E) berada pada (0, 1); klaim terukur tanpa kata absolut lebih didukung bukti.<br><br><b>Jebakan &amp; Variasi:</b> Untuk soal analogi situasi, abaikan kesamaan topik permukaan dan cocokkan pola mekanisme kerjanya."
  },
  { // No 6
    sub: "Verbal (Penalaran)", sub2: "",
    q: "Manajemen menyatakan bahwa penggantian logo kedai kopi bulan lalu berhasil menaikkan penjualan sebesar 25%.<ul style=\"list-style:none;margin:6px 0;padding-left:26px;\"><li style=\"padding-left:2.6em;text-indent:-2.6em;\">(I). Fakta yang perlu diuji: apakah benar logo baru menjadi penyebab utama kenaikan tersebut.</li></ul>Pernyataan yang paling memperlemah argumen manajemen adalah ....",
    opt: ["Pada bulan yang sama, kedai tersebut meluncurkan diskon 40% di seluruh cabang.", "Desain logo baru menggunakan warna cokelat tua agar tampak elegan.", "Biaya pencetakan ulang kemasan logo baru relatif terjangkau.", "Sebagian pelanggan tetap memesan kopi melalui aplikasi daring.", "Jumlah cabang kedai tidak bertambah selama tiga bulan terakhir."],
    a: 0,
    pembahasan: "<b>Penalaran Induktif (Memperlemah Argumen)</b><br><br><b>Cara Cepat:</b> Cari faktor besar lain yang berubah serentak dengan ganti logo → diskon 40% di seluruh cabang (A).<br><br><b>Konsep:</b> Bayesian Updating: P(H|E) &lt; P(H) (LR &lt; 1) saat bukti E memunculkan variabel perancu Z.<br><br><b>Jebakan &amp; Variasi:</b> Jangan memilih opsi yang membantah angka premis teks (25%); yang diuji adalah penarikan kesimpulan sebab-akibatnya."
  },
  { // No 7
    sub: "Verbal (Penalaran)", sub2: "",
    q: "Pemerintah kota menyimpulkan bahwa program makan siang sehat meningkatkan tingkat kehadiran siswa di sekolah percontohan.<ul style=\"list-style:none;margin:6px 0;padding-left:26px;\"><li style=\"padding-left:2.6em;text-indent:-2.6em;\">(I). Tujuan pengujian: memperkuat hubungan sebab-akibat program terhadap kehadiran.</li></ul>Pernyataan yang paling memperkuat kesimpulan tersebut adalah ....",
    opt: ["Menu makan siang diganti setiap hari Senin hingga Jumat.", "Sebagian orang tua siswa bekerja di sektor perdagangan.", "Biaya penyediaan bahan pangan berasal dari anggaran daerah.", "Pada tiga sekolah sejenis tanpa program tersebut di wilayah yang sama, tingkat kehadiran tetap stagnan.", "Ruang kantin di sekolah percontohan baru saja dicat ulang."],
    a: 3,
    pembahasan: "<b>Penalaran Induktif (Memperkuat Argumen)</b><br><br><b>Cara Cepat:</b> Cari bukti kontrol pembanding: tanpa program makan siang, kehadiran tetap stagnan → D.<br><br><b>Konsep:</b> Bayesian Updating: P(H|E) &gt; P(H) (LR &gt; 1) saat kelompok kontrol menyingkirkan faktor kebetulan.<br><br><b>Jebakan &amp; Variasi:</b> Pola penguat lain yang sama kuat: memastikan tidak ada kebijakan lain yang berubah bersamaan (ceteris paribus)."
  },
  { // No 8
    sub: "Verbal (Penalaran)", sub2: "",
    q: "Data menunjukkan bahwa kecamatan dengan penjualan pendingin ruangan (AC) tertinggi juga mencatat kasus demam berdarah tertinggi.<ul style=\"list-style:none;margin:6px 0;padding-left:26px;\"><li style=\"padding-left:2.6em;text-indent:-2.6em;\">(I). Pengamat langsung menyimpulkan bahwa penggunaan AC menyebabkan demam berdarah.</li></ul>Penjelasan paling logis atas hubungan kedua fakta tersebut adalah ....",
    opt: ["Pemasangan AC selalu menarik nyamuk masuk ke dalam rumah.", "Penjualan kipas angin tidak tercatat pada survei tersebut.", "Warga yang sakit demam berdarah diwajibkan membeli AC.", "Demam berdarah hanya terjadi di wilayah pegunungan yang dingin.", "Suhu udara panas dan kepadatan permukiman memicu pembelian AC sekaligus perkembangbiakan nyamuk."],
    a: 4,
    pembahasan: "<b>Penalaran Induktif (Korelasi Semu)</b><br><br><b>Cara Cepat:</b> Cari penyebab bersama bagi pembelian AC dan nyamuk DBD → suhu panas dan permukiman padat (E).<br><br><b>Konsep:</b> Korelasi X dan Y tidak membuktikan X → Y; keduanya dapat dipicu variabel ketiga Z (Z → X dan Z → Y).<br><br><b>Jebakan &amp; Variasi:</b> Bila kedua peristiwa terjadi pada musim berbeda, curigai efek jeda waktu (lag effect)."
  },
  { // No 9
    sub: "Verbal (Analitis)", sub2: "",
    q: "<b>Teks 1</b><br>Lima tim kerja (P, Q, R, S, dan T) memaparkan laporan satu tim per hari mulai Senin sampai Jumat:<ul style=\"list-style:none;margin:6px 0;padding-left:26px;\"><li style=\"padding-left:2.6em;text-indent:-2.6em;\">(I). Tim Q tampil pada hari Rabu.</li><li style=\"padding-left:2.6em;text-indent:-2.6em;\">(II). Tim P tampil tepat sebelum Tim R.</li><li style=\"padding-left:2.6em;text-indent:-2.6em;\">(III). Tim T tampil lebih awal daripada Tim S (tidak harus berurutan).</li><li style=\"padding-left:2.6em;text-indent:-2.6em;\">(IV). Tim S tidak tampil pada hari Senin.</li></ul><br>Jika Tim P tampil pada hari Kamis, tim yang tampil pada hari Senin adalah ....",
    opt: ["R", "T", "S", "Q", "P"],
    a: 1,
    pembahasan: "<b>Penalaran Analitis (Teks 1 — Jadwal)</b><br><br><b>Cara Cepat:</b> Tambahan P=4 (Kamis) langsung mengunci jadwal (T,S,Q,P,R) → Senin = T (B).<br><br><b>Konsep:</b> CSP slot 1–5: Q=3 mengunci blok [PR] di (1,2) atau (4,5); syarat T &lt; S memberi 2 solusi: (P,R,Q,T,S) dan (T,S,Q,P,R).<br><br><b>Jebakan &amp; Variasi:</b> Jika ada frasa 'selang 1 hari', beri 1 slot kosong di antara kedua tim (selisih indeks = 2)."
  },
  { // No 10
    sub: "Verbal (Analitis)", sub2: "",
    q: "<b>Teks 1</b><br>Lima tim kerja (P, Q, R, S, dan T) memaparkan laporan satu tim per hari mulai Senin sampai Jumat:<ul style=\"list-style:none;margin:6px 0;padding-left:26px;\"><li style=\"padding-left:2.6em;text-indent:-2.6em;\">(I). Tim Q tampil pada hari Rabu.</li><li style=\"padding-left:2.6em;text-indent:-2.6em;\">(II). Tim P tampil tepat sebelum Tim R.</li><li style=\"padding-left:2.6em;text-indent:-2.6em;\">(III). Tim T tampil lebih awal daripada Tim S (tidak harus berurutan).</li><li style=\"padding-left:2.6em;text-indent:-2.6em;\">(IV). Tim S tidak tampil pada hari Senin.</li></ul><br>Berdasarkan Teks 1, pernyataan yang tidak mungkin terjadi adalah ....",
    opt: ["Tim T tampil pada hari Senin.", "Tim S tampil pada hari Jumat.", "Tim R tampil pada hari Jumat.", "Tim T tampil pada hari Kamis.", "Tim P tampil pada hari Selasa."],
    a: 4,
    pembahasan: "<b>Penalaran Analitis (Teks 1 — Mustahil)</b><br><br><b>Cara Cepat:</b> Jika P di Selasa (2), maka R wajib di Rabu (3) — bertabrakan dengan jangkar Q=3 → mustahil (E).<br><br><b>Konsep:</b> Evaluasi universal: opsi mustahil melanggar kendala pada seluruh konfigurasi sah.<br><br><b>Jebakan &amp; Variasi:</b> Pada soal 'mungkin benar', cukup cari 1 opsi yang muncul minimal di salah satu konfigurasi sah."
  },
  { // No 11
    sub: "Verbal (Analitis)", sub2: "",
    q: "Enam pejabat (A, B, C, D, E, dan F) duduk mengelilingi meja bundar menghadap pusat meja:<ul style=\"list-style:none;margin:6px 0;padding-left:26px;\"><li style=\"padding-left:2.6em;text-indent:-2.6em;\">(I). B duduk tepat berhadapan dengan A.</li><li style=\"padding-left:2.6em;text-indent:-2.6em;\">(II). C duduk tepat di sebelah kanan A.</li><li style=\"padding-left:2.6em;text-indent:-2.6em;\">(III). D duduk bersebelahan dengan B.</li><li style=\"padding-left:2.6em;text-indent:-2.6em;\">(IV). E tidak duduk bersebelahan dengan A.</li><li style=\"padding-left:2.6em;text-indent:-2.6em;\">(V). Diketahui pula E duduk tepat berhadapan dengan C.</li></ul>Pejabat yang duduk tepat di sebelah kiri D adalah ....",
    opt: ["B", "F", "C", "E", "A"],
    a: 2,
    pembahasan: "<b>Penalaran Analitis (Meja Bundar 6)</b><br><br><b>Cara Cepat:</b> Kunci A di jam 6 (3) → B=0, C=2, F=4, E=5 (seberang C), D=1. Tepat di kiri D (searah jarum jam) = 2 yaitu C (C).<br><br><b>Konsep:</b> Permutasi siklis n=6 menghadap pusat: kanan = (x−1) mod 6, kiri = (x+1) mod 6, hadap = (x+3) mod 6.<br><br><b>Jebakan &amp; Variasi:</b> Bila tokoh membelakangi pusat meja, balik aturan kanan dan kiri."
  },
  { // No 12
    sub: "Verbal (Analitis)", sub2: "",
    q: "Dari enam kandidat (B, C, D, E, F, dan G) akan dipilih tepat 4 orang untuk tim digital dengan syarat:<ul style=\"list-style:none;margin:6px 0;padding-left:26px;\"><li style=\"padding-left:2.6em;text-indent:-2.6em;\">(I). B tidak dipilih.</li><li style=\"padding-left:2.6em;text-indent:-2.6em;\">(II). Jika D dipilih, maka E tidak dipilih.</li><li style=\"padding-left:2.6em;text-indent:-2.6em;\">(III). F dan G harus selalu bersama (keduanya dipilih atau keduanya tidak dipilih).</li></ul>Jika D dipilih dalam tim, susunan anggota tim yang pasti terbentuk adalah ....",
    opt: ["C, D, F, dan G", "B, D, F, dan G", "C, D, E, dan F", "D, E, F, dan G", "C, D, E, dan G"],
    a: 0,
    pembahasan: "<b>Penalaran Analitis (Pemilihan Tim)</b><br><br><b>Cara Cepat:</b> B keluar, D masuk → E keluar. Sisa pas 4 kandidat: {C, D, F, G} → A.<br><br><b>Konsep:</b> Kombinasi 4 dari 6 dengan B=0, D→¬E, dan F↔G.<br><br><b>Jebakan &amp; Variasi:</b> Selalu hitung jumlah kandidat yang harus DIBUANG (n − k) agar lebih cepat dari mendaftar semua kombinasi."
  },
  { // No 13
    sub: "Numerik (Hitung & Deret)", sub2: "",
    q: "Hasil dari 37,5% × 240 + 0,25 × 84 − (1/3) × 96 adalah ....",
    opt: ["67", "73", "75", "79", "83"],
    a: 3,
    pembahasan: "<b>Numerik — Berhitung Cepat</b><br><br><b>Cara Cepat:</b> (3/8)×240 + (1/4)×84 − 96/3 = 90 + 21 − 32 = 79 → D.<br><br><b>Konsep:</b> Konversi pecahan istimewa: 37,5% = 3/8 dan 0,25 = 1/4.<br><br><b>Jebakan &amp; Variasi:</b> Hafalkan konversi 1/8 = 12,5%, 3/8 = 37,5%, 5/8 = 62,5%, 7/8 = 87,5% untuk memangkas waktu hitung."
  },
  { // No 14
    sub: "Numerik (Hitung & Deret)", sub2: "",
    q: "Hasil dari √0,0144 + (2/5)² : 0,2 − 0,12 adalah ....",
    opt: ["0,68", "0,80", "0,92", "1,04", "1,20"],
    a: 1,
    pembahasan: "<b>Numerik — Berhitung Desimal &amp; Akar</b><br><br><b>Cara Cepat:</b> 0,12 + 0,80 − 0,12 langsung saling meniadakan (0,12 − 0,12 = 0) → 0,80 (B).<br><br><b>Konsep:</b> √0,0144 = 0,12; (2/5)² = 0,4² = 0,16; 0,16 / 0,2 = 0,80.<br><br><b>Jebakan &amp; Variasi:</b> Kelompokkan suku yang saling meniadakan sebelum menghitung penuh."
  },
  { // No 15
    sub: "Numerik (Hitung & Deret)", sub2: "",
    q: "Hasil dari 19² − 14² + 3,5 × 12 adalah ....",
    opt: ["187", "195", "197", "203", "207"],
    a: 4,
    pembahasan: "<b>Numerik — Selisih Kuadrat</b><br><br><b>Cara Cepat:</b> (19−14)(19+14) + 3,5×12 = 5×33 + 42 = 165 + 42 = 207 → E.<br><br><b>Konsep:</b> Identitas aljabar a² − b² = (a − b)(a + b).<br><br><b>Jebakan &amp; Variasi:</b> Gunakan (a−b)(a+b) setiap kali melihat selisih dua bilangan kuadrat berdekatan."
  },
  { // No 16
    sub: "Numerik (Hitung & Deret)", sub2: "",
    q: "Tentukan suku selanjutnya dari barisan: 4, 7, 13, 25, 49, ...",
    opt: ["97", "95", "93", "89", "85"],
    a: 0,
    pembahasan: "<b>Numerik — Deret Bertingkat</b><br><br><b>Cara Cepat:</b> 49 + 48 = 97 (atau 2×49 − 1 = 97) → A.<br><br><b>Konsep:</b> Selisih naik geometri: +3, +6, +12, +24, +48 (atau rumus rekursif uₙ = 2·uₙ₋₁ − 1).<br><br><b>Jebakan &amp; Variasi:</b> Bila selisih pertama belum tetap, langsung cek rasio kelipatannya."
  },
  { // No 17
    sub: "Numerik (Hitung & Deret)", sub2: "",
    q: "Tentukan suku selanjutnya dari barisan: 5, 18, 9, 15, 17, 12, 33, 9, ...",
    opt: ["6", "49", "61", "65", "71"],
    a: 3,
    pembahasan: "<b>Numerik — Deret Larik (Melompat)</b><br><br><b>Cara Cepat:</b> Suku ke-9 milik larik ganjil; selisih +4, +8, +16, +32 → 33 + 32 = 65 → D.<br><br><b>Konsep:</b> Dua sub-barisan terpisah: ganjil (5, 9, 17, 33, ...) dan genap (18, 15, 12, 9, ...).<br><br><b>Jebakan &amp; Variasi:</b> Deret panjang (≥ 7 suku) dengan naik-turun hampir pasti berbentuk 2 atau 3 larik."
  },
  { // No 18
    sub: "Numerik (Hitung & Deret)", sub2: "",
    q: "Perhatikan pola bilangan pada tabel 3×3 berikut:<table><tr><td align=\"center\">3</td><td align=\"center\">5</td><td align=\"center\">13</td></tr><tr><td align=\"center\">4</td><td align=\"center\">6</td><td align=\"center\">22</td></tr><tr><td align=\"center\">7</td><td align=\"center\"><b>?</b></td><td align=\"center\">33</td></tr></table>Nilai yang tepat untuk menggantikan tanda (?) adalah ....",
    opt: ["4", "7", "6", "5", "8"],
    a: 3,
    pembahasan: "<b>Numerik — Matriks Angka 3×3</b><br><br><b>Cara Cepat:</b> Baris 3: 7 × (?) − 2 = 33 → 7 × (?) = 35 → (?) = 5 → D.<br><br><b>Konsep:</b> Pola baris: kolom 3 = (kolom 1 × kolom 2) − 2. Cek: 3×5−2=13; 4×6−2=22.<br><br><b>Jebakan &amp; Variasi:</b> Jika pola perkalian gagal, coba pola penjumlahan, kuadrat, atau hubungan kolom vertikal."
  },
  { // No 19
    sub: "Numerik (Perbandingan)", sub2: "",
    q: "Diketahui dua data kuantitatif berikut:<ul style=\"list-style:none;margin:6px 0;padding-left:26px;\"><li style=\"padding-left:2.6em;text-indent:-2.6em;\">(I). X = 3/4 dari 480.</li><li style=\"padding-left:2.6em;text-indent:-2.6em;\">(II). Y = 45% dari 800.</li></ul>Hubungan yang tepat antara X dan Y adalah ....",
    opt: ["X &gt; Y", "X &lt; Y", "X = Y", "X = 2Y", "Tidak dapat ditentukan"],
    a: 2,
    pembahasan: "<b>Numerik — Perbandingan 2 Data</b><br><br><b>Cara Cepat:</b> Atau coret faktor nol &amp; sederhanakan: (3/4)×48 = 36 vs 4,5×8 = 36 → X = Y (C).<br><br><b>Konsep:</b> Hitung tepat kedua ekspresi: X = 0,75×480 = 360 dan Y = 0,45×800 = 360.<br><br><b>Jebakan &amp; Variasi:</b> Bila angkanya besar, faktorkan kedua sisi daripada mengalikan penuh."
  },
  { // No 20
    sub: "Numerik (Perbandingan)", sub2: "",
    q: "Diketahui bilangan real a memenuhi 0 &lt; a &lt; 1 dengan:<ul style=\"list-style:none;margin:6px 0;padding-left:26px;\"><li style=\"padding-left:2.6em;text-indent:-2.6em;\">(I). X = a².</li><li style=\"padding-left:2.6em;text-indent:-2.6em;\">(II). Y = a.</li></ul>Hubungan yang tepat antara X dan Y adalah ....",
    opt: ["X &gt; Y", "X = Y", "X = 2Y", "X &lt; Y", "Tidak dapat ditentukan"],
    a: 3,
    pembahasan: "<b>Numerik — Perbandingan Variabel</b><br><br><b>Cara Cepat:</b> Uji angka cepat a = 0,5 → X = 0,25 dan Y = 0,5 → X &lt; Y (D).<br><br><b>Konsep:</b> Untuk 0 &lt; a &lt; 1, berlaku a² &lt; a karena dikalikan pecahan positif kurang dari 1.<br><br><b>Jebakan &amp; Variasi:</b> Bila intervalnya mencakup negatif atau &gt;1 (mis. −2 &lt; a &lt; 2), hubungan menjadi Tidak dapat ditentukan."
  },
  { // No 21
    sub: "Numerik (Perbandingan)", sub2: "",
    q: "Diketahui tiga data kuantitatif berikut:<ul style=\"list-style:none;margin:6px 0;padding-left:26px;\"><li style=\"padding-left:2.6em;text-indent:-2.6em;\">(I). X = 0,6 × 150.</li><li style=\"padding-left:2.6em;text-indent:-2.6em;\">(II). Y = (3/5) × 140.</li><li style=\"padding-left:2.6em;text-indent:-2.6em;\">(III). Z = 40% × 225.</li></ul>Hubungan yang tepat antara X, Y, dan Z adalah ....",
    opt: ["Y &lt; X = Z", "X &lt; Y &lt; Z", "Z &lt; Y &lt; X", "X = Y = Z", "Y &lt; Z &lt; X"],
    a: 0,
    pembahasan: "<b>Numerik — Perbandingan 3 Data</b><br><br><b>Cara Cepat:</b> Urutkan langsung: Y(84) &lt; X(90) = Z(90) → A.<br><br><b>Konsep:</b> X = 0,6×150 = 90; Y = 0,6×140 = 84; Z = 0,4×225 = 90.<br><br><b>Jebakan &amp; Variasi:</b> Perhatikan X dan Y punya pengali sama (0,6), jadi langsung tahu Y &lt; X tanpa mengalikan."
  },
  { // No 22
    sub: "Numerik (Soal Cerita)", sub2: "",
    q: "Pekerjaan pemetaan dapat diselesaikan sendiri oleh Arman dalam 12 hari, atau sendiri oleh Bima dalam 20 hari. Jika keduanya bekerja bersama, pekerjaan tersebut selesai dalam ....",
    opt: ["6 hari", "6,5 hari", "7 hari", "8 hari", "7,5 hari"],
    a: 4,
    pembahasan: "<b>Numerik — Kerja Gabungan</b><br><br><b>Cara Cepat:</b> Rumus cepat 2 pekerja: (12×20)/(12+20) = 240/32 = 7,5 hari → E.<br><br><b>Konsep:</b> Laju gabungan: 1/t = 1/12 + 1/20 = (5+3)/60 = 8/60 = 2/15 → t = 7,5 hari.<br><br><b>Jebakan &amp; Variasi:</b> Untuk 3 pekerja, jangan pakai rumus perkalian/penjumlahan; selalu gunakan 1/t = 1/a + 1/b + 1/c."
  },
  { // No 23
    sub: "Numerik (Soal Cerita)", sub2: "",
    q: "Nilai rata-rata ujian 8 peserta adalah 75. Setelah 2 peserta susulan bergabung, rata-ratanya menjadi 78. Nilai rata-rata kedua peserta susulan tersebut adalah ....",
    opt: ["84", "87", "90", "93", "96"],
    a: 2,
    pembahasan: "<b>Numerik — Rata-Rata Gabungan</b><br><br><b>Cara Cepat:</b> Rata-rata 2 susulan = 180 / 2 = 90 → C.<br><br><b>Konsep:</b> Total baru = 10×78 = 780; total lama = 8×75 = 600; selisih = 180 untuk 2 orang.<br><br><b>Jebakan &amp; Variasi:</b> Cara selisih: 78 + (8×3)/2 = 78 + 12 = 90."
  },
  { // No 24
    sub: "Numerik (Soal Cerita)", sub2: "",
    q: "Jarak Kota P dan Q adalah 210 km. Andi berangkat dari P pukul 08.00 dengan kecepatan 60 km/jam. Budi berangkat dari Q pukul 08.30 dengan kecepatan 30 km/jam menuju P. Mereka berpapasan pada pukul ....",
    opt: ["10.00", "10.30", "10.45", "11.00", "11.30"],
    a: 1,
    pembahasan: "<b>Numerik — Kecepatan Berpapasan</b><br><br><b>Cara Cepat:</b> t = 180 / (60+30) = 2 jam setelah 08.30 → 10.30 (B).<br><br><b>Konsep:</b> Susul waktu start: 08.00–08.30 Andi menempuh 60×0,5 = 30 km → sisa 180 km.<br><br><b>Jebakan &amp; Variasi:</b> Untuk soal menyusul (searah), kurangkan kedua kecepatan (v₁ − v₂) sebagai pembagi."
  },
  { // No 25
    sub: "Numerik (Kecukupan Data)", sub2: "",
    q: "Apakah nilai x &gt; 0? Putuskan apakah pernyataan (1) dan (2) cukup untuk menjawab pertanyaan tersebut.<ul style=\"list-style:none;margin:6px 0;padding-left:26px;\"><li style=\"padding-left:2.6em;text-indent:-2.6em;\">(I). x² = 16.</li><li style=\"padding-left:2.6em;text-indent:-2.6em;\">(II). x + 5 &gt; 3.</li></ul>Pilihan yang tepat adalah ....",
    opt: ["Pernyataan (1) saja cukup, tetapi (2) saja tidak cukup.", "Pernyataan (2) saja cukup, tetapi (1) saja tidak cukup.", "Dua pernyataan bersama-sama cukup, tetapi satu saja tidak cukup.", "Pernyataan (1) saja cukup dan pernyataan (2) saja cukup.", "Pernyataan (1) dan (2) bersama-sama tidak cukup."],
    a: 2,
    pembahasan: "<b>Numerik — Kecukupan Data 1</b><br><br><b>Cara Cepat:</b> Gabungkan (1) dan (2) → hanya 4 yang memenuhi → C.<br><br><b>Konsep:</b> (1) x ∈ {−4, 4} (tak cukup); (2) x &gt; −2 (tak cukup). Irisan keduanya: x = 4 &gt; 0 (tunggal &amp; pasti).<br><br><b>Jebakan &amp; Variasi:</b> Selalu uji nilai negatif dan pecahan saat mengecek apakah pertidaksamaan sudah cukup."
  },
  { // No 26
    sub: "Numerik (Kecukupan Data)", sub2: "",
    q: "Berapakah nilai a? Putuskan apakah pernyataan (1) dan (2) cukup untuk menjawab pertanyaan tersebut.<ul style=\"list-style:none;margin:6px 0;padding-left:26px;\"><li style=\"padding-left:2.6em;text-indent:-2.6em;\">(I). a² = 25.</li><li style=\"padding-left:2.6em;text-indent:-2.6em;\">(II). 3a − 7 = 8.</li></ul>Pilihan yang tepat adalah ....",
    opt: ["Pernyataan (1) saja cukup, tetapi (2) saja tidak cukup.", "Pernyataan (2) saja cukup, tetapi (1) saja tidak cukup.", "Dua pernyataan bersama-sama cukup, tetapi satu saja tidak cukup.", "Pernyataan (1) saja cukup dan pernyataan (2) saja cukup.", "Pernyataan (1) dan (2) bersama-sama tidak cukup."],
    a: 1,
    pembahasan: "<b>Numerik — Kecukupan Data 2</b><br><br><b>Cara Cepat:</b> Persamaan linear 1 variabel (2) langsung memberi nilai tunggal → B.<br><br><b>Konsep:</b> (1) a² = 25 → a = ±5 (dua nilai, tak cukup); (2) 3a−7 = 8 → a = 5 (unik, cukup).<br><br><b>Jebakan &amp; Variasi:</b> Jangan lupa menguji (2) secara terpisah dari (1) sebelum memutuskan C."
  },
  { // No 27
    sub: "Figural (Analogi)", sub2: "",
    q: "Pilihlah gambar yang tepat untuk melengkapi pasangan analogi berikut:<br><img data-iw=\"670\" style=\"max-width:100%;border-radius:8px;margin:6px 0;display:block;background:#fff;\" src=\"images/tryout-tiu7/soal27.png\" alt=\"Soal 27\">",
    opt: ["<img data-iw=\"120\" style=\"display:block;max-width:100%;height:auto;background:#fff;\" src=\"images/tryout-tiu7/soal27a.png\" alt=\"Gambar A\">", "<img data-iw=\"120\" style=\"display:block;max-width:100%;height:auto;background:#fff;\" src=\"images/tryout-tiu7/soal27b.png\" alt=\"Gambar B\">", "<img data-iw=\"120\" style=\"display:block;max-width:100%;height:auto;background:#fff;\" src=\"images/tryout-tiu7/soal27c.png\" alt=\"Gambar C\">", "<img data-iw=\"120\" style=\"display:block;max-width:100%;height:auto;background:#fff;\" src=\"images/tryout-tiu7/soal27d.png\" alt=\"Gambar D\">", "<img data-iw=\"120\" style=\"display:block;max-width:100%;height:auto;background:#fff;\" src=\"images/tryout-tiu7/soal27e.png\" alt=\"Gambar E\">"],
    a: 2,
    pembahasan: "<b>Figural — Analogi Gambar 1</b><br><br><b>Cara Cepat:</b> Persegi hitam (titik kanan/0°) → segilima putih (titik atas/90°) → C.<br><br><b>Konsep:</b> Transformasi: sisi +1, warna dibalik (putih↔hitam), posisi titik +90° CCW.<br><br><b>Jebakan &amp; Variasi:</b> Pisahkan cek satu per satu: bentuk luar, warna, lalu rotasi elemen dalam."
  },
  { // No 28
    sub: "Figural (Analogi)", sub2: "",
    q: "Pilihlah gambar yang tepat untuk melengkapi pasangan analogi berikut:<br><img data-iw=\"670\" style=\"max-width:100%;border-radius:8px;margin:6px 0;display:block;background:#fff;\" src=\"images/tryout-tiu7/soal28.png\" alt=\"Soal 28\">",
    opt: ["<img data-iw=\"120\" style=\"display:block;max-width:100%;height:auto;background:#fff;\" src=\"images/tryout-tiu7/soal28a.png\" alt=\"Gambar A\">", "<img data-iw=\"120\" style=\"display:block;max-width:100%;height:auto;background:#fff;\" src=\"images/tryout-tiu7/soal28b.png\" alt=\"Gambar B\">", "<img data-iw=\"120\" style=\"display:block;max-width:100%;height:auto;background:#fff;\" src=\"images/tryout-tiu7/soal28c.png\" alt=\"Gambar C\">", "<img data-iw=\"120\" style=\"display:block;max-width:100%;height:auto;background:#fff;\" src=\"images/tryout-tiu7/soal28d.png\" alt=\"Gambar D\">", "<img data-iw=\"120\" style=\"display:block;max-width:100%;height:auto;background:#fff;\" src=\"images/tryout-tiu7/soal28e.png\" alt=\"Gambar E\">"],
    a: 0,
    pembahasan: "<b>Figural — Analogi Gambar 2</b><br><br><b>Cara Cepat:</b> Panah kiri (180°) + 2 titik → panah atas (90°) + 3 titik → A.<br><br><b>Konsep:</b> Transformasi: rotasi panah −90° (searah jarum jam) dan jumlah titik +1.<br><br><b>Jebakan &amp; Variasi:</b> Selalu cek arah rotasi (CW vs CCW) karena pengecoh sering memakai arah berlawanan."
  },
  { // No 29
    sub: "Figural (Analogi)", sub2: "",
    q: "Pilihlah gambar yang tepat untuk melengkapi pasangan analogi berikut:<br><img data-iw=\"670\" style=\"max-width:100%;border-radius:8px;margin:6px 0;display:block;background:#fff;\" src=\"images/tryout-tiu7/soal29.png\" alt=\"Soal 29\">",
    opt: ["<img data-iw=\"120\" style=\"display:block;max-width:100%;height:auto;background:#fff;\" src=\"images/tryout-tiu7/soal29a.png\" alt=\"Gambar A\">", "<img data-iw=\"120\" style=\"display:block;max-width:100%;height:auto;background:#fff;\" src=\"images/tryout-tiu7/soal29b.png\" alt=\"Gambar B\">", "<img data-iw=\"120\" style=\"display:block;max-width:100%;height:auto;background:#fff;\" src=\"images/tryout-tiu7/soal29c.png\" alt=\"Gambar C\">", "<img data-iw=\"120\" style=\"display:block;max-width:100%;height:auto;background:#fff;\" src=\"images/tryout-tiu7/soal29d.png\" alt=\"Gambar D\">", "<img data-iw=\"120\" style=\"display:block;max-width:100%;height:auto;background:#fff;\" src=\"images/tryout-tiu7/soal29e.png\" alt=\"Gambar E\">"],
    a: 4,
    pembahasan: "<b>Figural — Analogi Gambar 3</b><br><br><b>Cara Cepat:</b> Segitiga hitam luar + persegi putih dalam → persegi putih luar + segitiga hitam dalam → E.<br><br><b>Konsep:</b> Transformasi: bangun dalam dan bangun luar bertukar posisi dan ukuran; warna tetap melekat pada bangunnya masing-masing.<br><br><b>Jebakan &amp; Variasi:</b> Coret opsi yang tidak menukar bentuk lebih dulu agar waktu hemat setengahnya."
  },
  { // No 30
    sub: "Figural (Serial)", sub2: "",
    q: "Pilihlah gambar yang tepat untuk melanjutkan seri berikut:<br><img data-iw=\"670\" style=\"max-width:100%;border-radius:8px;margin:6px 0;display:block;background:#fff;\" src=\"images/tryout-tiu7/soal30.png\" alt=\"Soal 30\">",
    opt: ["<img data-iw=\"120\" style=\"display:block;max-width:100%;height:auto;background:#fff;\" src=\"images/tryout-tiu7/soal30a.png\" alt=\"Gambar A\">", "<img data-iw=\"120\" style=\"display:block;max-width:100%;height:auto;background:#fff;\" src=\"images/tryout-tiu7/soal30b.png\" alt=\"Gambar B\">", "<img data-iw=\"120\" style=\"display:block;max-width:100%;height:auto;background:#fff;\" src=\"images/tryout-tiu7/soal30c.png\" alt=\"Gambar C\">", "<img data-iw=\"120\" style=\"display:block;max-width:100%;height:auto;background:#fff;\" src=\"images/tryout-tiu7/soal30d.png\" alt=\"Gambar D\">", "<img data-iw=\"120\" style=\"display:block;max-width:100%;height:auto;background:#fff;\" src=\"images/tryout-tiu7/soal30e.png\" alt=\"Gambar E\">"],
    a: 1,
    pembahasan: "<b>Figural — Serial Gambar 1</b><br><br><b>Cara Cepat:</b> Langkah ke-5 kembali ke posisi 1: titik kiri-atas (TL) dan diagonal '/' → B.<br><br><b>Konsep:</b> Dua pola independen: titik sudut bergerak searah jarum jam (TL→TR→BR→BL→TL); diagonal bergantian '/' lalu '\\'.<br><br><b>Jebakan &amp; Variasi:</b> Pada soal serial, selalu lacak 1 elemen saja dulu untuk mencoret 2–3 opsi."
  },
  { // No 31
    sub: "Figural (Serial)", sub2: "",
    q: "Pilihlah gambar yang tepat untuk melanjutkan seri berikut:<br><img data-iw=\"670\" style=\"max-width:100%;border-radius:8px;margin:6px 0;display:block;background:#fff;\" src=\"images/tryout-tiu7/soal31.png\" alt=\"Soal 31\">",
    opt: ["<img data-iw=\"120\" style=\"display:block;max-width:100%;height:auto;background:#fff;\" src=\"images/tryout-tiu7/soal31a.png\" alt=\"Gambar A\">", "<img data-iw=\"120\" style=\"display:block;max-width:100%;height:auto;background:#fff;\" src=\"images/tryout-tiu7/soal31b.png\" alt=\"Gambar B\">", "<img data-iw=\"120\" style=\"display:block;max-width:100%;height:auto;background:#fff;\" src=\"images/tryout-tiu7/soal31c.png\" alt=\"Gambar C\">", "<img data-iw=\"120\" style=\"display:block;max-width:100%;height:auto;background:#fff;\" src=\"images/tryout-tiu7/soal31d.png\" alt=\"Gambar D\">", "<img data-iw=\"120\" style=\"display:block;max-width:100%;height:auto;background:#fff;\" src=\"images/tryout-tiu7/soal31e.png\" alt=\"Gambar E\">"],
    a: 3,
    pembahasan: "<b>Figural — Serial Gambar 2</b><br><br><b>Cara Cepat:</b> Langkah ke-5: panah kanan (0°) dan titik hitam → D.<br><br><b>Konsep:</b> Sudut panah berputar searah jarum jam bertingkat: −45°, −90°, −135°, −180° (90°→45°→315°→180°→0° kanan); titik bergantian hitam/putih.<br><br><b>Jebakan &amp; Variasi:</b> Bila selisih rotasi membesar, tulis sudut tiap langkah dalam derajat 0–360."
  },
  { // No 32
    sub: "Figural (Serial)", sub2: "",
    q: "Pilihlah gambar yang tepat untuk melanjutkan seri berikut:<br><img data-iw=\"670\" style=\"max-width:100%;border-radius:8px;margin:6px 0;display:block;background:#fff;\" src=\"images/tryout-tiu7/soal32.png\" alt=\"Soal 32\">",
    opt: ["<img data-iw=\"120\" style=\"display:block;max-width:100%;height:auto;background:#fff;\" src=\"images/tryout-tiu7/soal32a.png\" alt=\"Gambar A\">", "<img data-iw=\"120\" style=\"display:block;max-width:100%;height:auto;background:#fff;\" src=\"images/tryout-tiu7/soal32b.png\" alt=\"Gambar B\">", "<img data-iw=\"120\" style=\"display:block;max-width:100%;height:auto;background:#fff;\" src=\"images/tryout-tiu7/soal32c.png\" alt=\"Gambar C\">", "<img data-iw=\"120\" style=\"display:block;max-width:100%;height:auto;background:#fff;\" src=\"images/tryout-tiu7/soal32d.png\" alt=\"Gambar D\">", "<img data-iw=\"120\" style=\"display:block;max-width:100%;height:auto;background:#fff;\" src=\"images/tryout-tiu7/soal32e.png\" alt=\"Gambar E\">"],
    a: 4,
    pembahasan: "<b>Figural — Serial Gambar 3</b><br><br><b>Cara Cepat:</b> Langkah ke-5: juring Q3 (bawah-kiri) + kotak kiri-atas (TL) → E.<br><br><b>Konsep:</b> Juring hitam meloncat CCW: +1, +2, +1, +2 mod 4 (Q1→Q2→Q4→Q1→Q3); kotak sudut bergerak CW (TL→TR→BR→BL→TL).<br><br><b>Jebakan &amp; Variasi:</b> Jika ada 2 pola bersamaan, jadikan elemen yang paling cepat dikenali (kotak sudut) sebagai filter awal."
  },
  { // No 33
    sub: "Figural (Matriks)", sub2: "",
    q: "Pilihlah gambar yang tepat untuk mengisi kotak bertanda (?) pada matriks 3×3:<br><img data-iw=\"340\" style=\"max-width:100%;border-radius:8px;margin:6px 0;display:block;background:#fff;\" src=\"images/tryout-tiu7/soal33.png\" alt=\"Soal 33\">",
    opt: ["<img data-iw=\"120\" style=\"display:block;max-width:100%;height:auto;background:#fff;\" src=\"images/tryout-tiu7/soal33a.png\" alt=\"Gambar A\">", "<img data-iw=\"120\" style=\"display:block;max-width:100%;height:auto;background:#fff;\" src=\"images/tryout-tiu7/soal33b.png\" alt=\"Gambar B\">", "<img data-iw=\"120\" style=\"display:block;max-width:100%;height:auto;background:#fff;\" src=\"images/tryout-tiu7/soal33c.png\" alt=\"Gambar C\">", "<img data-iw=\"120\" style=\"display:block;max-width:100%;height:auto;background:#fff;\" src=\"images/tryout-tiu7/soal33d.png\" alt=\"Gambar D\">", "<img data-iw=\"120\" style=\"display:block;max-width:100%;height:auto;background:#fff;\" src=\"images/tryout-tiu7/soal33e.png\" alt=\"Gambar E\">"],
    a: 0,
    pembahasan: "<b>Figural — Matriks 3×3 (OR Garis)</b><br><br><b>Cara Cepat:</b> Baris 3: {H, D1} ∪ {V} = {H, V, D1} → A.<br><br><b>Konsep:</b> Aturan baris: kolom 3 = gabungan (superposisi) semua segmen garis kolom 1 dan kolom 2.<br><br><b>Jebakan &amp; Variasi:</b> Bila segmen yang sama justru hilang di kolom 3, berarti aturannya XOR (beda simetris)."
  },
  { // No 34
    sub: "Figural (Matriks)", sub2: "",
    q: "Pilihlah gambar yang tepat untuk mengisi kotak bertanda (?) pada matriks 3×3:<br><img data-iw=\"340\" style=\"max-width:100%;border-radius:8px;margin:6px 0;display:block;background:#fff;\" src=\"images/tryout-tiu7/soal34.png\" alt=\"Soal 34\">",
    opt: ["<img data-iw=\"120\" style=\"display:block;max-width:100%;height:auto;background:#fff;\" src=\"images/tryout-tiu7/soal34a.png\" alt=\"Gambar A\">", "<img data-iw=\"120\" style=\"display:block;max-width:100%;height:auto;background:#fff;\" src=\"images/tryout-tiu7/soal34b.png\" alt=\"Gambar B\">", "<img data-iw=\"120\" style=\"display:block;max-width:100%;height:auto;background:#fff;\" src=\"images/tryout-tiu7/soal34c.png\" alt=\"Gambar C\">", "<img data-iw=\"120\" style=\"display:block;max-width:100%;height:auto;background:#fff;\" src=\"images/tryout-tiu7/soal34d.png\" alt=\"Gambar D\">", "<img data-iw=\"120\" style=\"display:block;max-width:100%;height:auto;background:#fff;\" src=\"images/tryout-tiu7/soal34e.png\" alt=\"Gambar E\">"],
    a: 2,
    pembahasan: "<b>Figural — Matriks 3×3 (Latin + Titik)</b><br><br><b>Cara Cepat:</b> Baris 3 kekurangan Persegi Hitam dan 1+1 = 2 titik → C.<br><br><b>Konsep:</b> Latin Square bentuk &amp; warna (masing-masing muncul 1× per baris/kolom); jumlah titik col3 = col1 + col2.<br><br><b>Jebakan &amp; Variasi:</b> Cek elemen jumlah (titik/garis) dan posisi dulu — biasanya langsung menyisakan 1 opsi."
  },
  { // No 35
    sub: "Figural (Matriks)", sub2: "",
    q: "Pilihlah gambar yang tepat untuk mengisi kotak bertanda (?) pada matriks 3×3:<br><img data-iw=\"340\" style=\"max-width:100%;border-radius:8px;margin:6px 0;display:block;background:#fff;\" src=\"images/tryout-tiu7/soal35.png\" alt=\"Soal 35\">",
    opt: ["<img data-iw=\"120\" style=\"display:block;max-width:100%;height:auto;background:#fff;\" src=\"images/tryout-tiu7/soal35a.png\" alt=\"Gambar A\">", "<img data-iw=\"120\" style=\"display:block;max-width:100%;height:auto;background:#fff;\" src=\"images/tryout-tiu7/soal35b.png\" alt=\"Gambar B\">", "<img data-iw=\"120\" style=\"display:block;max-width:100%;height:auto;background:#fff;\" src=\"images/tryout-tiu7/soal35c.png\" alt=\"Gambar C\">", "<img data-iw=\"120\" style=\"display:block;max-width:100%;height:auto;background:#fff;\" src=\"images/tryout-tiu7/soal35d.png\" alt=\"Gambar D\">", "<img data-iw=\"120\" style=\"display:block;max-width:100%;height:auto;background:#fff;\" src=\"images/tryout-tiu7/soal35e.png\" alt=\"Gambar E\">"],
    a: 1,
    pembahasan: "<b>Figural — Matriks 3×3 (Rotasi + Warna)</b><br><br><b>Cara Cepat:</b> Baris 3 hitam: bawah (270°) → kiri (180°) → atas (90°) → B.<br><br><b>Konsep:</b> Tiap baris dan kolom berputar −90° (searah jarum jam); warna luar seragam per baris (putih, abu, hitam).<br><br><b>Jebakan &amp; Variasi:</b> Selalu periksa konsistensi warna baik secara horizontal maupun vertikal."
  }
  ],
  tkp: []
};
// Pendaftaran ke aplikasi (jangan dihapus)
(window.TRYOUT_REG = window.TRYOUT_REG || {})[tryoutTIU7.no] = tryoutTIU7;
