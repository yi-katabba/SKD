// TryOut-TIU10.js - Try Out TIU 10 (Verbal, Numerik, dan Figural, 35 soal).
// Sumber: Paket 35 Soal TIU SKD CPNS 2026 Edisi 2 (soal, kunci, dan pembahasan).
var tryoutTIU10 = {
  no: 110,
  nama: "Try Out TIU 10 (Verbal, Numerik, dan Figural)",
  label: "TIU",
  durasi: 35,   // menit; bisa diubah admin lewat "Atur Waktu"
  passing: { TIU: 80 },   // proporsi 80/175 dari skor maks. 175
  urut: 11,
  twk: [],
  tiu: [
  { // No 1
    sub: "Verbal (Silogisme)", sub2: "",
    q: "Perhatikan ketentuan masuk area arsip nasional berikut:<ul style=\"list-style:none;margin:6px 0;padding-left:26px;\"><li style=\"padding-left:2.6em;text-indent:-2.6em;\">(I). Tanpa surat tugas bertanda tangan kepala unit, peneliti tidak boleh mengakses ruang arsip lama.</li><li style=\"padding-left:2.6em;text-indent:-2.6em;\">(II). Rina mengakses ruang arsip lama hari ini.</li></ul>Kesimpulan yang pasti benar adalah ....",
    opt: ["Semua pemegang surat tugas kepala unit adalah peneliti.", "Rina mungkin tidak membawa surat tugas.", "Rina membawa surat tugas bertanda tangan kepala unit.", "Rina adalah kepala unit arsip nasional.", "Tidak dapat disimpulkan."],
    a: 2,
    pembahasan: "<b>Silogisme (Tanpa)</b><br><br><b>Cara Cepat:</b> Ubah 'tanpa' menjadi 'jika masuk, wajib bawa surat tugas' → C.<br><br><b>Konsep:</b> ¬S → ¬A ≡ A → S; fakta A ⇒ S (Modus Ponens).<br><br><b>Jebakan &amp; Variasi:</b> Bila fakta hanya menyebut bawa surat tugas tanpa masuk, jangan disimpulkan (konvers)."
  },
  { // No 2
    sub: "Verbal (Silogisme)", sub2: "",
    q: "Diketahui pernyataan majemuk berikut:<ul style=\"list-style:none;margin:6px 0;padding-left:26px;\"><li style=\"padding-left:2.6em;text-indent:-2.6em;\">(I). Tidak benar bahwa jika harga bahan baku naik, maka produksi tetap stabil atau biaya kirim turun.</li></ul>Pernyataan yang ekuivalen secara logika adalah ....",
    opt: ["Harga bahan baku naik, serta produksi tidak stabil dan biaya kirim tidak turun.", "Harga bahan baku tidak naik, serta produksi tidak stabil atau biaya kirim turun.", "Harga bahan baku naik, serta produksi tidak stabil atau biaya kirim tidak turun.", "Jika harga bahan baku tidak naik, maka produksi tidak stabil.", "Harga bahan baku tidak naik atau produksi tetap stabil dan biaya kirim turun."],
    a: 0,
    pembahasan: "<b>Silogisme (Negasi Implikasi + De Morgan)</b><br><br><b>Cara Cepat:</b> Buang 'jika–maka', depan tetap positif, ganti 'dan', negasikan belakang &amp; ubah 'atau → dan' → A.<br><br><b>Konsep:</b> ¬(p → (q ∨ r)) ≡ p ∧ ¬(q ∨ r) ≡ p ∧ (¬q ∧ ¬r).<br><br><b>Jebakan &amp; Variasi:</b> Bila belakang berbentuk 'dan', setelah dinegasikan berubah menjadi 'atau'."
  },
  { // No 3
    sub: "Verbal (Silogisme)", sub2: "",
    q: "Perhatikan dua premis berikut:<ul style=\"list-style:none;margin:6px 0;padding-left:26px;\"><li style=\"padding-left:2.6em;text-indent:-2.6em;\">(I). Semua auditor internal wajib menguasai prosedur pengendalian mutu.</li><li style=\"padding-left:2.6em;text-indent:-2.6em;\">(II). Semua kepala seksi keuangan wajib menguasai prosedur pengendalian mutu.</li></ul>Kesimpulan yang pasti benar adalah ....",
    opt: ["Semua auditor internal adalah kepala seksi keuangan.", "Semua kepala seksi keuangan adalah auditor internal.", "Tidak ada auditor internal yang menjadi kepala seksi keuangan.", "Sebagian besar kepala seksi keuangan adalah auditor internal.", "Tidak dapat disimpulkan hubungan pasti antara auditor internal dan kepala seksi keuangan."],
    a: 4,
    pembahasan: "<b>Silogisme (Term Tengah Tak Terdistribusi)</b><br><br><b>Cara Cepat:</b> Dua kata kembar sama-sama di belakang → tidak terhubung pasti → E.<br><br><b>Konsep:</b> AI ⊆ M dan KSK ⊆ M; term tengah M tak terdistribusi di kedua premis.<br><br><b>Jebakan &amp; Variasi:</b> Jangan terjebak kata 'sebagian besar' yang mengarang data."
  },
  { // No 4
    sub: "Verbal (Silogisme)", sub2: "",
    q: "Perhatikan empat premis berikut:<ul style=\"list-style:none;margin:6px 0;padding-left:26px;\"><li style=\"padding-left:2.6em;text-indent:-2.6em;\">(I). Semua peserta diklat tingkat madya lulus uji integritas.</li><li style=\"padding-left:2.6em;text-indent:-2.6em;\">(II). Jika seseorang lulus uji integritas, maka ia memperoleh akses portal e-kinerja.</li><li style=\"padding-left:2.6em;text-indent:-2.6em;\">(III). Tidak ada pegawai tanpa akses portal e-kinerja yang dapat mengajukan tunjangan proyek.</li><li style=\"padding-left:2.6em;text-indent:-2.6em;\">(IV). Budi adalah peserta diklat tingkat madya.</li></ul>Kesimpulan yang pasti benar mengenai Budi adalah ....",
    opt: ["Budi belum lulus uji integritas.", "Budi lulus uji integritas dan memperoleh akses portal e-kinerja.", "Budi tidak dapat mengajukan tunjangan proyek.", "Budi pasti mengajukan tunjangan proyek hari ini.", "Status akses portal Budi tidak dapat dipastikan."],
    a: 1,
    pembahasan: "<b>Silogisme (Multi-Premis)</b><br><br><b>Cara Cepat:</b> Rangkai dari Budi: DM → UI → AP → B. Opsi C jebakan invers.<br><br><b>Konsep:</b> DM ⊆ UI ⊆ AP; ¬AP → ¬TP. Budi ∈ DM ⇒ UI ∧ AP.<br><br><b>Jebakan &amp; Variasi:</b> Bila ada kata 'Sebagian' di tengah rantai, posisi individu tak bisa dipastikan."
  },
  { // No 5
    sub: "Verbal (Penalaran)", sub2: "",
    q: "Perusahaan mengklaim bahwa penerapan aplikasi absensi baru berhasil menaikkan tingkat kehadiran tepat waktu pegawai sebesar 22%.<ul style=\"list-style:none;margin:6px 0;padding-left:26px;\"><li style=\"padding-left:2.6em;text-indent:-2.6em;\">(I). Asumsi perusahaan: tidak ada perubahan besar lain yang terjadi selama uji coba.</li></ul>Fakta yang paling memperlemah klaim perusahaan tersebut adalah ....",
    opt: ["Tampilan antarmuka aplikasi absensi menggunakan warna biru tua.", "Jumlah komputer di ruang administrasi tidak berubah.", "Aplikasi dapat dipasang pada berbagai merek ponsel pintar.", "Pada bulan yang sama, perusahaan mulai menerapkan pemotongan tunjangan Rp250.000 setiap keterlambatan.", "Biaya langganan tahunan aplikasi dibayar melalui rekening pusat."],
    a: 3,
    pembahasan: "<b>Penalaran (Memperlemah Argumen)</b><br><br><b>Cara Cepat:</b> Cari perubahan besar yang terjadi bersamaan → denda keterlambatan Rp250.000 → D.<br><br><b>Konsep:</b> Bayesian Updating: P(H|E) &lt; P(H) (LR &lt; 1) akibat faktor alternatif Z.<br><br><b>Jebakan &amp; Variasi:</b> Jangan memilih opsi yang membantah angka premis teks (22%)."
  },
  { // No 6
    sub: "Verbal (Penalaran)", sub2: "",
    q: "Pemerintah kota memperlebar jalan utama dari dua lajur menjadi empat lajur agar kemacetan berkurang. Enam bulan kemudian, volume kendaraan meningkat pesat sehingga waktu tempuh kembali padat seperti semula.<ul style=\"list-style:none;margin:6px 0;padding-left:26px;\"><li style=\"padding-left:2.6em;text-indent:-2.6em;\">(I). Perbaikan infrastruktur awalnya sempat melancarkan arus selama dua bulan pertama.</li></ul>Penjelasan yang paling logis atas fenomena tersebut adalah ....",
    opt: ["Jalan yang lebih lebar dan lancar mendorong lebih banyak warga beralih memakai kendaraan pribadi (efek pantul).", "Warga kota tersebut secara serentak pindah ke luar provinsi.", "Pelebaran jalan selalu membuat seluruh kendaraan berjalan lebih lambat.", "Jumlah lampu lalu lintas di setiap desa berkurang separuh.", "Jalan empat lajur hanya cocok digunakan oleh sepeda motor."],
    a: 0,
    pembahasan: "<b>Penalaran (Efek Pantul)</b><br><br><b>Cara Cepat:</b> Jalan lebar menarik pengendara baru hingga penuh lagi → A.<br><br><b>Konsep:</b> Intervensi kelancaran menurunkan biaya waktu sehingga memicu permintaan laten naik kembali.<br><br><b>Jebakan &amp; Variasi:</b> Jika dampak baik belum muncul sama sekali, curigai efek jeda (lag effect)."
  },
  { // No 7
    sub: "Verbal (Penalaran)", sub2: "",
    q: "Data dinas mencatat 40 pelanggaran lalu lintas terjadi di Kota Besar X (penduduk 800.000 jiwa), sedangkan 12 pelanggaran terjadi di Kabupaten Kecil Y (penduduk 60.000 jiwa).<ul style=\"list-style:none;margin:6px 0;padding-left:26px;\"><li style=\"padding-left:2.6em;text-indent:-2.6em;\">(I). Pengamat langsung menyimpulkan bahwa warga Kota Besar X jauh lebih tidak disiplin dibandingkan warga Kabupaten Kecil Y.</li></ul>Evaluasi yang paling tepat terhadap kesimpulan pengamat adalah ....",
    opt: ["Benar, karena 40 lebih besar daripada 12 sehingga pasti lebih tidak disiplin.", "Salah, karena Kota Besar X tidak memiliki petugas lalu lintas.", "Benar, karena jumlah penduduk tidak memengaruhi perbandingan pelanggaran.", "Salah, karena seluruh pelanggaran di Kabupaten Y dilakukan pendatang.", "Lemah, karena secara proporsi per jumlah penduduk tingkat pelanggaran di Kabupaten Kecil Y jauh lebih tinggi."],
    a: 4,
    pembahasan: "<b>Penalaran (Proporsi vs Angka Mutlak)</b><br><br><b>Cara Cepat:</b> Jangan bandingkan angka mentah bila populasi beda jauh; per kapita Y 4× lebih tinggi → E.<br><br><b>Konsep:</b> Rasio X = 40/800.000 = 5 per 100.000 vs Y = 12/60.000 = 20 per 100.000.<br><br><b>Jebakan &amp; Variasi:</b> Cek selalu apakah persentase dan jumlah total memiliki penyebut sama."
  },
  { // No 8
    sub: "Verbal (Penalaran)", sub2: "",
    q: "Sebuah bimbingan belajar menyimpulkan bahwa kelas simulasi rutin mingguan meningkatkan peluang kelulusan peserta ujian seleksi.<ul style=\"list-style:none;margin:6px 0;padding-left:26px;\"><li style=\"padding-left:2.6em;text-indent:-2.6em;\">(I). Fakta yang dicari: bukti yang menyingkirkan faktor kebetulan atau perbedaan kemampuan awal.</li></ul>Pernyataan yang paling memperkuat kesimpulan tersebut adalah ....",
    opt: ["Ruang kelas simulasi dilengkapi pendingin udara dan proyektor baru.", "Peserta simulasi membayar biaya pendaftaran dengan transfer bank.", "Kelompok peserta dengan kemampuan awal setara yang tidak mengikuti simulasi rutin memiliki tingkat kelulusan jauh lebih rendah.", "Jadwal simulasi dilaksanakan pada hari Sabtu pagi.", "Pengajar bimbel mengenakan seragam batik setiap hari Jumat."],
    a: 2,
    pembahasan: "<b>Penalaran (Kelompok Pembanding)</b><br><br><b>Cara Cepat:</b> Cari pembanding tanpa simulasi rutin dengan kemampuan awal setara → C.<br><br><b>Konsep:</b> Bayesian Updating: P(H|E) &gt; P(H) (LR &gt; 1) saat kontrol negatif menyingkirkan faktor kebetulan.<br><br><b>Jebakan &amp; Variasi:</b> Opsi fasilitas ruang/seragam/cara bayar bersifat netral (LR = 1)."
  },
  { // No 9
    sub: "Verbal (Analitis)", sub2: "",
    q: "<b>Teks 1</b><br>Delapan staf (A, B, C, D, E, F, G, dan H) duduk mengelilingi meja bundar dengan seluruhnya menghadap pusat meja:<ul style=\"list-style:none;margin:6px 0;padding-left:26px;\"><li style=\"padding-left:2.6em;text-indent:-2.6em;\">(I). E duduk berhadapan dengan A.</li><li style=\"padding-left:2.6em;text-indent:-2.6em;\">(II). C duduk tepat di sebelah kanan A.</li><li style=\"padding-left:2.6em;text-indent:-2.6em;\">(III). G duduk berhadapan dengan C.</li><li style=\"padding-left:2.6em;text-indent:-2.6em;\">(IV). B duduk tepat di sebelah kiri E, dan D bersebelahan dengan B.</li><li style=\"padding-left:2.6em;text-indent:-2.6em;\">(V). F tidak bersebelahan dengan A maupun C.</li></ul><br>Staf yang duduk tepat berhadapan dengan F adalah ....",
    opt: ["B", "G", "E", "D", "H"],
    a: 3,
    pembahasan: "<b>Analitis (Teks 1 — Meja Bundar)</b><br><br><b>Cara Cepat:</b> Gambar tanda '+' dan '×' sejak awal agar garis seberang langsung terlihat → D.<br><br><b>Konsep:</b> Kunci A=4(jam 6): E=0, C=3, G=7, B=1, D=2, H=5, F=6. Berhadapan F = (6+4) mod 8 = 2 (D).<br><br><b>Jebakan &amp; Variasi:</b> Jika menghadap keluar, balik arah kanan dan kiri."
  },
  { // No 10
    sub: "Verbal (Analitis)", sub2: "",
    q: "<b>Teks 1</b><br>Delapan staf (A, B, C, D, E, F, G, dan H) duduk mengelilingi meja bundar dengan seluruhnya menghadap pusat meja:<ul style=\"list-style:none;margin:6px 0;padding-left:26px;\"><li style=\"padding-left:2.6em;text-indent:-2.6em;\">(I). E duduk berhadapan dengan A.</li><li style=\"padding-left:2.6em;text-indent:-2.6em;\">(II). C duduk tepat di sebelah kanan A.</li><li style=\"padding-left:2.6em;text-indent:-2.6em;\">(III). G duduk berhadapan dengan C.</li><li style=\"padding-left:2.6em;text-indent:-2.6em;\">(IV). B duduk tepat di sebelah kiri E, dan D bersebelahan dengan B.</li><li style=\"padding-left:2.6em;text-indent:-2.6em;\">(V). F tidak bersebelahan dengan A maupun C.</li></ul><br>Staf yang duduk tepat di sebelah kiri H adalah ....",
    opt: ["A", "F", "C", "G", "B"],
    a: 1,
    pembahasan: "<b>Analitis (Teks 1 — Lanjutan)</b><br><br><b>Cara Cepat:</b> Dari H(5) geser 1 langkah searah jarum jam → F (B).<br><br><b>Konsep:</b> Menghadap pusat: kiri = (x+1) mod 8 (searah jarum jam). Kiri H(5) = 6 (F).<br><br><b>Jebakan &amp; Variasi:</b> Hati-hati: sebelah kiri untuk posisi di jam 8/10 bergerak menuju jam 12."
  },
  { // No 11
    sub: "Verbal (Analitis)", sub2: "",
    q: "<b>Teks 2</b><br>Dari enam kandidat (F, G, H, J, K, dan L) akan dipilih tepat 4 orang untuk tim evaluasi dengan syarat:<ul style=\"list-style:none;margin:6px 0;padding-left:26px;\"><li style=\"padding-left:2.6em;text-indent:-2.6em;\">(I). Jika F dipilih, maka G wajib dipilih.</li><li style=\"padding-left:2.6em;text-indent:-2.6em;\">(II). H dan J tidak boleh keduanya dipilih.</li><li style=\"padding-left:2.6em;text-indent:-2.6em;\">(III). K dan L harus selalu bersama (keduanya dipilih atau keduanya tidak dipilih).</li></ul><br>Jika F tidak dipilih dalam tim, kandidat yang pasti masuk ke dalam tim adalah ....",
    opt: ["G, K, dan L", "H, K, dan L", "G, H, dan J", "J, K, dan L", "G, H, dan K tanpa L"],
    a: 0,
    pembahasan: "<b>Analitis (Teks 2 — Pemilihan Tim)</b><br><br><b>Cara Cepat:</b> Tiga slot lain wajib diisi {G, K, L} → A.<br><br><b>Konsep:</b> F keluar → sisa 5 kandidat (G,H,J,K,L) untuk 4 kursi; karena ¬(H∧J), maks 1 dari {H,J}.<br><br><b>Jebakan &amp; Variasi:</b> Hitung berapa yang DIBUANG (n−k), jauh lebih cepat dari mendaftar semua kombinasi."
  },
  { // No 12
    sub: "Verbal (Analitis)", sub2: "",
    q: "<b>Teks 2</b><br>Dari enam kandidat (F, G, H, J, K, dan L) akan dipilih tepat 4 orang untuk tim evaluasi dengan syarat:<ul style=\"list-style:none;margin:6px 0;padding-left:26px;\"><li style=\"padding-left:2.6em;text-indent:-2.6em;\">(I). Jika F dipilih, maka G wajib dipilih.</li><li style=\"padding-left:2.6em;text-indent:-2.6em;\">(II). H dan J tidak boleh keduanya dipilih.</li><li style=\"padding-left:2.6em;text-indent:-2.6em;\">(III). K dan L harus selalu bersama (keduanya dipilih atau keduanya tidak dipilih).</li></ul><br>Jika J dipilih dalam tim, susunan anggota tim yang pasti terbentuk adalah ....",
    opt: ["F, G, J, dan K", "G, H, J, dan L", "H, J, K, dan L", "F, J, K, dan L", "G, J, K, dan L"],
    a: 4,
    pembahasan: "<b>Analitis (Teks 2 — Lanjutan)</b><br><br><b>Cara Cepat:</b> Satu-satunya susunan sah = {G, J, K, L} → E.<br><br><b>Konsep:</b> J masuk → H keluar; K↔L harus tetap bersama; F→G mencegah F masuk (kelebihan kuota).<br><br><b>Jebakan &amp; Variasi:</b> Mulai selalu dari syarat blok 2 orang [KL] karena paling cepat mengisi kuota."
  },
  { // No 13
    sub: "Numerik (Hitung & Deret)", sub2: "",
    q: "Hasil dari 62,5% × 160 + (5/6) × 108 − 0,75 × 88 adalah ....",
    opt: ["112", "118", "124", "128", "132"],
    a: 2,
    pembahasan: "<b>Numerik — Persen &amp; Pecahan</b><br><br><b>Cara Cepat:</b> 100 + 90 − 66 = 124 → C.<br><br><b>Konsep:</b> 62,5% = 5/8; 0,75 = 3/4. Hitung: (5/8)×160 + (5/6)×108 − (3/4)×88.<br><br><b>Jebakan &amp; Variasi:</b> Ubah persen istimewa (12,5%, 37,5%, 62,5%, 87,5%) menjadi per-8."
  },
  { // No 14
    sub: "Numerik (Hitung & Deret)", sub2: "",
    q: "Hasil dari (3/4 : 0,15) + (12,5% × 144) − (2/3 × 21) adalah ....",
    opt: ["9", "11", "13", "15", "17"],
    a: 0,
    pembahasan: "<b>Numerik — Hitung Campuran</b><br><br><b>Cara Cepat:</b> 5 + 18 − 14 = 9 → A.<br><br><b>Konsep:</b> 3/4 : 0,15 = 0,75/0,15 = 5; 12,5%×144 = 144/8 = 18; (2/3)×21 = 14.<br><br><b>Jebakan &amp; Variasi:</b> Hitung perkalian/pembagian lebih dulu sesuai hierarki operasi."
  },
  { // No 15
    sub: "Numerik (Hitung & Deret)", sub2: "",
    q: "Hasil dari (0,4 × 175) − (16 2/3% × 180) + (7/8 × 64) adalah ....",
    opt: ["84", "88", "92", "96", "102"],
    a: 3,
    pembahasan: "<b>Numerik — Persen Istimewa</b><br><br><b>Cara Cepat:</b> 70 − 30 + 56 = 96 → D.<br><br><b>Konsep:</b> 16 2/3% = 1/6. Hitung: 0,4×175 = 70; (1/6)×180 = 30; (7/8)×64 = 56.<br><br><b>Jebakan &amp; Variasi:</b> Hafalkan 16 2/3% = 1/6 dan 33 1/3% = 1/3 untuk menghemat waktu."
  },
  { // No 16
    sub: "Numerik (Hitung & Deret)", sub2: "",
    q: "Tentukan suku selanjutnya dari barisan: 4, 20, 7, 8, 17, 10, 16, 14, 13, ...",
    opt: ["16", "32", "28", "11", "36"],
    a: 1,
    pembahasan: "<b>Numerik — Deret Tiga Larik</b><br><br><b>Cara Cepat:</b> Suku ke-10 milik larik 1 → 16 × 2 = 32 → B.<br><br><b>Konsep:</b> Larik 1 (suku 1,4,7,10): 4, 8, 16, ... (×2); larik 2 (−3); larik 3 (+3).<br><br><b>Jebakan &amp; Variasi:</b> Deret panjang ≥ 9 suku dengan naik-turun acak umumnya terdiri dari 3 larik."
  },
  { // No 17
    sub: "Numerik (Hitung & Deret)", sub2: "",
    q: "Tentukan suku selanjutnya dari barisan: 2, 5, 14, 41, 122, ...",
    opt: ["243", "245", "304", "363", "365"],
    a: 4,
    pembahasan: "<b>Numerik — Deret ×3 − 1</b><br><br><b>Cara Cepat:</b> 122 × 3 − 1 = 366 − 1 = 365 → E.<br><br><b>Konsep:</b> Pola rekursif uₙ = 3·uₙ₋₁ − 1 (selisih +3, +9, +27, +81, +243).<br><br><b>Jebakan &amp; Variasi:</b> Bila selisih melipat 3 kali tiap langkah, langsung uji rumus ×3 ± c."
  },
  { // No 18
    sub: "Numerik (Hitung & Deret)", sub2: "",
    q: "Perhatikan pola bilangan pada tabel berikut:<table><tr><td align=\"center\">4</td><td align=\"center\">3</td><td align=\"center\">16</td></tr><tr><td align=\"center\">5</td><td align=\"center\">4</td><td align=\"center\">21</td></tr><tr><td align=\"center\">3</td><td align=\"center\">5</td><td align=\"center\">20</td></tr><tr><td align=\"center\">6</td><td align=\"center\"><b>?</b></td><td align=\"center\">23</td></tr></table>Nilai yang tepat untuk menggantikan tanda (?) adalah ....",
    opt: ["2", "3", "4", "5", "6"],
    a: 2,
    pembahasan: "<b>Numerik — Matriks Angka</b><br><br><b>Cara Cepat:</b> Baris terakhir: 12 + 3(?) − 1 = 23 → 3(?) = 12 → (?) = 4 (C).<br><br><b>Konsep:</b> Pola linear baris: kolom 3 = (2 × kolom 1) + (3 × kolom 2) − 1. Cek: 8+9−1 = 16; 10+12−1 = 21; 6+15−1 = 20.<br><br><b>Jebakan &amp; Variasi:</b> Uji rumus pada SEMUA baris contoh. Rumus 4a + b − 3 cocok di dua baris pertama, tetapi gagal di baris ketiga (14, bukan 20)."
  },
  { // No 19
    sub: "Numerik (Perbandingan)", sub2: "",
    q: "Diketahui dua data kuantitatif berikut:<ul style=\"list-style:none;margin:6px 0;padding-left:26px;\"><li style=\"padding-left:2.6em;text-indent:-2.6em;\">(I). X = 18% × 450.</li><li style=\"padding-left:2.6em;text-indent:-2.6em;\">(II). Y = 27% × 320.</li></ul>Hubungan yang tepat antara X dan Y adalah ....",
    opt: ["X &gt; Y", "X = Y", "X = 2Y", "X &lt; Y", "Tidak dapat ditentukan"],
    a: 3,
    pembahasan: "<b>Numerik — Perbandingan 2 Data</b><br><br><b>Cara Cepat:</b> Sederhanakan: bagi kedua sisi dengan 9% → 2×450=900 vs 3×320=960 → X &lt; Y (D).<br><br><b>Konsep:</b> X = 18%×450 = 81; Y = 27%×320 = 86,4.<br><br><b>Jebakan &amp; Variasi:</b> Bandingkan rasionya tanpa harus mengalikan desimal sampai tuntas."
  },
  { // No 20
    sub: "Numerik (Perbandingan)", sub2: "",
    q: "Diketahui bilangan real p dan q memenuhi p &gt; q &gt; 0 dengan:<ul style=\"list-style:none;margin:6px 0;padding-left:26px;\"><li style=\"padding-left:2.6em;text-indent:-2.6em;\">(I). X = (p + q) / 2.</li><li style=\"padding-left:2.6em;text-indent:-2.6em;\">(II). Y = (2p + q) / 3.</li></ul>Hubungan yang tepat antara X dan Y adalah ....",
    opt: ["X &lt; Y", "X &gt; Y", "X = Y", "X = 2Y", "Tidak dapat ditentukan"],
    a: 0,
    pembahasan: "<b>Numerik — Perbandingan Linear</b><br><br><b>Cara Cepat:</b> Uji cepat p=4, q=2 → X=3 dan Y=10/3 ≈ 3,33 → X &lt; Y (A).<br><br><b>Konsep:</b> Y − X = (2p+q)/3 − (p+q)/2 = (p−q)/6. Karena p &gt; q, maka Y − X &gt; 0.<br><br><b>Jebakan &amp; Variasi:</b> Pastikan selalu menguji dengan dua pasang nilai berbeda jika ragu."
  },
  { // No 21
    sub: "Numerik (Perbandingan)", sub2: "",
    q: "Diketahui tiga data kuantitatif berikut:<ul style=\"list-style:none;margin:6px 0;padding-left:26px;\"><li style=\"padding-left:2.6em;text-indent:-2.6em;\">(I). X = (5/6) × 216.</li><li style=\"padding-left:2.6em;text-indent:-2.6em;\">(II). Y = 37,5% × 480.</li><li style=\"padding-left:2.6em;text-indent:-2.6em;\">(III). Z = 0,45 × 380.</li></ul>Hubungan yang tepat antara X, Y, dan Z adalah ....",
    opt: ["X &lt; Y &lt; Z", "Z &lt; Y &lt; X", "X = Y = Z", "Y &lt; X = Z", "Z &lt; X = Y"],
    a: 4,
    pembahasan: "<b>Numerik — Perbandingan 3 Data</b><br><br><b>Cara Cepat:</b> Urutkan: Z(171) &lt; X(180) = Y(180) → E.<br><br><b>Konsep:</b> X = (5/6)×216 = 180; Y = (3/8)×480 = 180; Z = 0,45×380 = 171.<br><br><b>Jebakan &amp; Variasi:</b> Ubah semua pengali ke pecahan sederhana agar pembagian cepat habis."
  },
  { // No 22
    sub: "Numerik (Soal Cerita)", sub2: "",
    q: "Sebuah barang berlabel harga Rp400.000 diberi diskon 25%, lalu mendapat potongan tambahan 10% dari harga setelah diskon pertama. Harga yang harus dibayar adalah ....",
    opt: ["Rp260.000", "Rp270.000", "Rp280.000", "Rp290.000", "Rp300.000"],
    a: 1,
    pembahasan: "<b>Numerik — Diskon Bertingkat</b><br><br><b>Cara Cepat:</b> 400.000 × 0,75 = 300.000; kurang 10% (30.000) = Rp270.000 → B.<br><br><b>Konsep:</b> Bukan diskon 35%! Kalikan faktor bayar: 400.000 × 0,75 × 0,90.<br><br><b>Jebakan &amp; Variasi:</b> Rumus diskon efektif = d₁ + d₂ − (d₁·d₂)/100 = 32,5%."
  },
  { // No 23
    sub: "Numerik (Soal Cerita)", sub2: "",
    q: "Pesepeda A berangkat pukul 07.00 dengan kecepatan 20 km/jam. Motor B menyusul dari titik yang sama pukul 07.45 dengan kecepatan 50 km/jam. Motor B menyusul A pada pukul ....",
    opt: ["08.00", "08.05", "08.10", "08.15", "08.30"],
    a: 3,
    pembahasan: "<b>Numerik — Kecepatan Menyusul</b><br><br><b>Cara Cepat:</b> t = 15 / (50−20) = 0,5 jam (30 mnt) setelah 07.45 → 08.15 (D).<br><br><b>Konsep:</b> Keunggulan jarak A (07.00–07.45 = 0,75 jam): 20 × 0,75 = 15 km.<br><br><b>Jebakan &amp; Variasi:</b> Untuk berpapasan, jumlahkan kecepatan (v₁ + v₂); untuk menyusul, kurangkan (v₁ − v₂)."
  },
  { // No 24
    sub: "Numerik (Kecukupan Data)", sub2: "",
    q: "Berapakah nilai 2x + 3y? Putuskan apakah pernyataan (1) dan (2) cukup untuk menjawab pertanyaan tersebut.<ul style=\"list-style:none;margin:6px 0;padding-left:26px;\"><li style=\"padding-left:2.6em;text-indent:-2.6em;\">(I). x + y = 7.</li><li style=\"padding-left:2.6em;text-indent:-2.6em;\">(II). 4x + 6y = 32.</li></ul>Pilihan yang tepat adalah ....",
    opt: ["Pernyataan (1) saja cukup, tetapi (2) saja tidak cukup.", "Pernyataan (2) saja cukup, tetapi (1) saja tidak cukup.", "Dua pernyataan bersama-sama cukup, tetapi satu saja tidak cukup.", "Pernyataan (1) saja cukup dan pernyataan (2) saja cukup.", "Pernyataan (1) dan (2) bersama-sama tidak cukup."],
    a: 1,
    pembahasan: "<b>Numerik — Kecukupan Data 1</b><br><br><b>Cara Cepat:</b> Persamaan (2) kelipatan tepat dari pertanyaan → cukup sendiri (B).<br><br><b>Konsep:</b> (1) x+y=7 punya banyak nilai 2x+3y; (2) 4x+6y=32 dibagi 2 → 2x+3y=16 (unik!).<br><br><b>Jebakan &amp; Variasi:</b> Selalu cek apakah pernyataan (2) bisa langsung disederhanakan menjadi target soal."
  },
  { // No 25
    sub: "Numerik (Kecukupan Data)", sub2: "",
    q: "Berapakah harga 1 buku tulis? Putuskan apakah pernyataan (1) dan (2) cukup untuk menjawab pertanyaan tersebut.<ul style=\"list-style:none;margin:6px 0;padding-left:26px;\"><li style=\"padding-left:2.6em;text-indent:-2.6em;\">(I). Harga 2 buku tulis dan 1 pena adalah Rp25.000.</li><li style=\"padding-left:2.6em;text-indent:-2.6em;\">(II). Harga 1 pena adalah Rp5.000.</li></ul>Pilihan yang tepat adalah ....",
    opt: ["Pernyataan (1) saja cukup, tetapi (2) saja tidak cukup.", "Pernyataan (2) saja cukup, tetapi (1) saja tidak cukup.", "Dua pernyataan bersama-sama cukup, tetapi satu saja tidak cukup.", "Pernyataan (1) saja cukup dan pernyataan (2) saja cukup.", "Pernyataan (1) dan (2) bersama-sama tidak cukup."],
    a: 2,
    pembahasan: "<b>Numerik — Kecukupan Data 2</b><br><br><b>Cara Cepat:</b> Gabungkan (1)+(2): 2b = 20.000 → b = Rp10.000 → cukup bersama (C).<br><br><b>Konsep:</b> (1) 2b+p=25.000 (2 variabel, tak cukup); (2) p=5.000 (tak ada b, tak cukup).<br><br><b>Jebakan &amp; Variasi:</b> Untuk 2 variabel linear, butuh 2 persamaan yang tidak sejajar."
  },
  { // No 26
    sub: "Figural (Analogi)", sub2: "",
    q: "Pilihlah gambar yang tepat untuk melengkapi pasangan analogi berikut:<br><img data-iw=\"670\" style=\"max-width:100%;border-radius:8px;margin:6px 0;display:block;background:#fff;\" src=\"images/tryout-tiu10/soal26.png\" alt=\"Soal 26\">",
    opt: ["<img data-iw=\"120\" style=\"display:block;max-width:100%;height:auto;background:#fff;\" src=\"images/tryout-tiu10/soal26a.png\" alt=\"Gambar A\">", "<img data-iw=\"120\" style=\"display:block;max-width:100%;height:auto;background:#fff;\" src=\"images/tryout-tiu10/soal26b.png\" alt=\"Gambar B\">", "<img data-iw=\"120\" style=\"display:block;max-width:100%;height:auto;background:#fff;\" src=\"images/tryout-tiu10/soal26c.png\" alt=\"Gambar C\">", "<img data-iw=\"120\" style=\"display:block;max-width:100%;height:auto;background:#fff;\" src=\"images/tryout-tiu10/soal26d.png\" alt=\"Gambar D\">", "<img data-iw=\"120\" style=\"display:block;max-width:100%;height:auto;background:#fff;\" src=\"images/tryout-tiu10/soal26e.png\" alt=\"Gambar E\">"],
    a: 2,
    pembahasan: "<b>Figural — Analogi Gambar 1</b><br><br><b>Cara Cepat:</b> Persegi putih (kiri, TR hitam) → Segilima hitam (atas, BL putih) → C.<br><br><b>Konsep:</b> 3+ aturan: sisi +1, warna luar dibalik (putih↔hitam), panah berputar 90° searah jarum jam, titik sudut lompat diagonal &amp; balik warna.<br><br><b>Jebakan &amp; Variasi:</b> Gunakan titik sudut diagonal sebagai filter tercepat untuk mencoret 3 opsi sekaligus."
  },
  { // No 27
    sub: "Figural (Analogi)", sub2: "",
    q: "Pilihlah gambar yang tepat untuk melengkapi pasangan analogi berikut:<br><img data-iw=\"670\" style=\"max-width:100%;border-radius:8px;margin:6px 0;display:block;background:#fff;\" src=\"images/tryout-tiu10/soal27.png\" alt=\"Soal 27\">",
    opt: ["<img data-iw=\"120\" style=\"display:block;max-width:100%;height:auto;background:#fff;\" src=\"images/tryout-tiu10/soal27a.png\" alt=\"Gambar A\">", "<img data-iw=\"120\" style=\"display:block;max-width:100%;height:auto;background:#fff;\" src=\"images/tryout-tiu10/soal27b.png\" alt=\"Gambar B\">", "<img data-iw=\"120\" style=\"display:block;max-width:100%;height:auto;background:#fff;\" src=\"images/tryout-tiu10/soal27c.png\" alt=\"Gambar C\">", "<img data-iw=\"120\" style=\"display:block;max-width:100%;height:auto;background:#fff;\" src=\"images/tryout-tiu10/soal27d.png\" alt=\"Gambar D\">", "<img data-iw=\"120\" style=\"display:block;max-width:100%;height:auto;background:#fff;\" src=\"images/tryout-tiu10/soal27e.png\" alt=\"Gambar E\">"],
    a: 4,
    pembahasan: "<b>Figural — Analogi Gambar 2</b><br><br><b>Cara Cepat:</b> Luar segilima putih, dalam lingkaran hitam, diagonal '/', 3 titik → E.<br><br><b>Konsep:</b> Tukar luar↔dalam, balik kedua warna, diagonal '/'↔'\\', dan jumlah titik atas +1.<br><br><b>Jebakan &amp; Variasi:</b> Cek diagonal dan jumlah titik lebih dulu karena paling mudah dilihat."
  },
  { // No 28
    sub: "Figural (Analogi)", sub2: "",
    q: "Pilihlah gambar yang tepat untuk melengkapi pasangan analogi berikut:<br><img data-iw=\"670\" style=\"max-width:100%;border-radius:8px;margin:6px 0;display:block;background:#fff;\" src=\"images/tryout-tiu10/soal28.png\" alt=\"Soal 28\">",
    opt: ["<img data-iw=\"120\" style=\"display:block;max-width:100%;height:auto;background:#fff;\" src=\"images/tryout-tiu10/soal28a.png\" alt=\"Gambar A\">", "<img data-iw=\"120\" style=\"display:block;max-width:100%;height:auto;background:#fff;\" src=\"images/tryout-tiu10/soal28b.png\" alt=\"Gambar B\">", "<img data-iw=\"120\" style=\"display:block;max-width:100%;height:auto;background:#fff;\" src=\"images/tryout-tiu10/soal28c.png\" alt=\"Gambar C\">", "<img data-iw=\"120\" style=\"display:block;max-width:100%;height:auto;background:#fff;\" src=\"images/tryout-tiu10/soal28d.png\" alt=\"Gambar D\">", "<img data-iw=\"120\" style=\"display:block;max-width:100%;height:auto;background:#fff;\" src=\"images/tryout-tiu10/soal28e.png\" alt=\"Gambar E\">"],
    a: 0,
    pembahasan: "<b>Figural — Analogi Gambar 3</b><br><br><b>Cara Cepat:</b> Arsiran kiri atas → kanan bawah, 4 → 3 batang, kotak kanan bawah → kiri bawah (A).<br><br><b>Konsep:</b> Tiga aturan: arsiran berputar 180° (melompat 2 juring), jumlah batang di bawah berkurang 1, dan kotak sudut bergeser satu sudut searah jarum jam.<br><br><b>Jebakan &amp; Variasi:</b> Lacak 1 elemen sudut untuk mengeliminasi opsi berlawanan arah."
  },
  { // No 29
    sub: "Figural (Serial)", sub2: "",
    q: "Pilihlah gambar yang tepat untuk melanjutkan seri berikut:<br><img data-iw=\"670\" style=\"max-width:100%;border-radius:8px;margin:6px 0;display:block;background:#fff;\" src=\"images/tryout-tiu10/soal29.png\" alt=\"Soal 29\">",
    opt: ["<img data-iw=\"120\" style=\"display:block;max-width:100%;height:auto;background:#fff;\" src=\"images/tryout-tiu10/soal29a.png\" alt=\"Gambar A\">", "<img data-iw=\"120\" style=\"display:block;max-width:100%;height:auto;background:#fff;\" src=\"images/tryout-tiu10/soal29b.png\" alt=\"Gambar B\">", "<img data-iw=\"120\" style=\"display:block;max-width:100%;height:auto;background:#fff;\" src=\"images/tryout-tiu10/soal29c.png\" alt=\"Gambar C\">", "<img data-iw=\"120\" style=\"display:block;max-width:100%;height:auto;background:#fff;\" src=\"images/tryout-tiu10/soal29d.png\" alt=\"Gambar D\">", "<img data-iw=\"120\" style=\"display:block;max-width:100%;height:auto;background:#fff;\" src=\"images/tryout-tiu10/soal29e.png\" alt=\"Gambar E\">"],
    a: 3,
    pembahasan: "<b>Figural — Serial Gambar 1</b><br><br><b>Cara Cepat:</b> Langkah ke-5: segitiga, panah atas (90°), titik hitam kiri-atas (TL) → D.<br><br><b>Konsep:</b> Panah +45°, +90°, +135°, +180° CCW (0°→45°→135°→270°→90°); poligon 3-4-3-4-3; titik CW (H-P-H-P-H).<br><br><b>Jebakan &amp; Variasi:</b> Catat sudut dalam kelipatan 45° agar tidak salah hitung putaran bertingkat."
  },
  { // No 30
    sub: "Figural (Serial)", sub2: "",
    q: "Pilihlah gambar yang tepat untuk melanjutkan seri berikut:<br><img data-iw=\"670\" style=\"max-width:100%;border-radius:8px;margin:6px 0;display:block;background:#fff;\" src=\"images/tryout-tiu10/soal30.png\" alt=\"Soal 30\">",
    opt: ["<img data-iw=\"120\" style=\"display:block;max-width:100%;height:auto;background:#fff;\" src=\"images/tryout-tiu10/soal30a.png\" alt=\"Gambar A\">", "<img data-iw=\"120\" style=\"display:block;max-width:100%;height:auto;background:#fff;\" src=\"images/tryout-tiu10/soal30b.png\" alt=\"Gambar B\">", "<img data-iw=\"120\" style=\"display:block;max-width:100%;height:auto;background:#fff;\" src=\"images/tryout-tiu10/soal30c.png\" alt=\"Gambar C\">", "<img data-iw=\"120\" style=\"display:block;max-width:100%;height:auto;background:#fff;\" src=\"images/tryout-tiu10/soal30d.png\" alt=\"Gambar D\">", "<img data-iw=\"120\" style=\"display:block;max-width:100%;height:auto;background:#fff;\" src=\"images/tryout-tiu10/soal30e.png\" alt=\"Gambar E\">"],
    a: 1,
    pembahasan: "<b>Figural — Serial Gambar 2</b><br><br><b>Cara Cepat:</b> Langkah ke-5: juring indeks 2 (90–135°), kotak TL, diagonal '/' → B.<br><br><b>Konsep:</b> Juring 8 lompat +1,+2,+3,+4 mod 8 (0→1→3→6→2); kotak CCW (TL→BL→BR→TR→TL); diagonal bergantian / \\.<br><br><b>Jebakan &amp; Variasi:</b> Selalu pisahkan hitungan modulo 8 dengan tanda +1, +2, +3, +4."
  },
  { // No 31
    sub: "Figural (Serial)", sub2: "",
    q: "Pilihlah gambar yang tepat untuk melanjutkan seri berikut:<br><img data-iw=\"670\" style=\"max-width:100%;border-radius:8px;margin:6px 0;display:block;background:#fff;\" src=\"images/tryout-tiu10/soal31.png\" alt=\"Soal 31\">",
    opt: ["<img data-iw=\"120\" style=\"display:block;max-width:100%;height:auto;background:#fff;\" src=\"images/tryout-tiu10/soal31a.png\" alt=\"Gambar A\">", "<img data-iw=\"120\" style=\"display:block;max-width:100%;height:auto;background:#fff;\" src=\"images/tryout-tiu10/soal31b.png\" alt=\"Gambar B\">", "<img data-iw=\"120\" style=\"display:block;max-width:100%;height:auto;background:#fff;\" src=\"images/tryout-tiu10/soal31c.png\" alt=\"Gambar C\">", "<img data-iw=\"120\" style=\"display:block;max-width:100%;height:auto;background:#fff;\" src=\"images/tryout-tiu10/soal31d.png\" alt=\"Gambar D\">", "<img data-iw=\"120\" style=\"display:block;max-width:100%;height:auto;background:#fff;\" src=\"images/tryout-tiu10/soal31e.png\" alt=\"Gambar E\">"],
    a: 4,
    pembahasan: "<b>Figural — Serial Gambar 3</b><br><br><b>Cara Cepat:</b> Langkah ke-5 kembali ke posisi awal: titik TL, segitiga BR, 1 garis → E.<br><br><b>Konsep:</b> Titik hitam CW (TL→TR→BR→BL→TL); segitiga putih CCW (BR→TR→TL→BL→BR); garis tengah 1-2-3-2-1.<br><br><b>Jebakan &amp; Variasi:</b> Pola bolak-balik (1-2-3-2-1) sering mengecoh menjadi pola naik terus."
  },
  { // No 32
    sub: "Figural (Matriks)", sub2: "",
    q: "Pilihlah gambar yang tepat untuk mengisi kotak bertanda (?) pada matriks 3×3:<br><img data-iw=\"340\" style=\"max-width:100%;border-radius:8px;margin:6px 0;display:block;background:#fff;\" src=\"images/tryout-tiu10/soal32.png\" alt=\"Soal 32\">",
    opt: ["<img data-iw=\"120\" style=\"display:block;max-width:100%;height:auto;background:#fff;\" src=\"images/tryout-tiu10/soal32a.png\" alt=\"Gambar A\">", "<img data-iw=\"120\" style=\"display:block;max-width:100%;height:auto;background:#fff;\" src=\"images/tryout-tiu10/soal32b.png\" alt=\"Gambar B\">", "<img data-iw=\"120\" style=\"display:block;max-width:100%;height:auto;background:#fff;\" src=\"images/tryout-tiu10/soal32c.png\" alt=\"Gambar C\">", "<img data-iw=\"120\" style=\"display:block;max-width:100%;height:auto;background:#fff;\" src=\"images/tryout-tiu10/soal32d.png\" alt=\"Gambar D\">", "<img data-iw=\"120\" style=\"display:block;max-width:100%;height:auto;background:#fff;\" src=\"images/tryout-tiu10/soal32e.png\" alt=\"Gambar E\">"],
    a: 0,
    pembahasan: "<b>Figural — Matriks 3×3 (XOR Garis)</b><br><br><b>Cara Cepat:</b> Baris 3: {H,V,D2} ⊕ {V,D1} = {H,D1,D2} (garis V hilang!) → A.<br><br><b>Konsep:</b> Beda simetris (XOR): segmen yang muncul di K1 DAN K2 akan HILANG di K3. Keterangan: H = garis mendatar, V = garis tegak, D1 = diagonal naik (/), D2 = diagonal turun (\\).<br><br><b>Jebakan &amp; Variasi:</b> Jangan tertukar XOR (sama=hilang) dengan OR (digabung semua)."
  },
  { // No 33
    sub: "Figural (Matriks)", sub2: "",
    q: "Pilihlah gambar yang tepat untuk mengisi kotak bertanda (?) pada matriks 3×3:<br><img data-iw=\"340\" style=\"max-width:100%;border-radius:8px;margin:6px 0;display:block;background:#fff;\" src=\"images/tryout-tiu10/soal33.png\" alt=\"Soal 33\">",
    opt: ["<img data-iw=\"120\" style=\"display:block;max-width:100%;height:auto;background:#fff;\" src=\"images/tryout-tiu10/soal33a.png\" alt=\"Gambar A\">", "<img data-iw=\"120\" style=\"display:block;max-width:100%;height:auto;background:#fff;\" src=\"images/tryout-tiu10/soal33b.png\" alt=\"Gambar B\">", "<img data-iw=\"120\" style=\"display:block;max-width:100%;height:auto;background:#fff;\" src=\"images/tryout-tiu10/soal33c.png\" alt=\"Gambar C\">", "<img data-iw=\"120\" style=\"display:block;max-width:100%;height:auto;background:#fff;\" src=\"images/tryout-tiu10/soal33d.png\" alt=\"Gambar D\">", "<img data-iw=\"120\" style=\"display:block;max-width:100%;height:auto;background:#fff;\" src=\"images/tryout-tiu10/soal33e.png\" alt=\"Gambar E\">"],
    a: 2,
    pembahasan: "<b>Figural — Matriks 3×3 (Kurang Juring)</b><br><br><b>Cara Cepat:</b> Baris 3: {kiri atas, kiri bawah, kanan bawah} dikurangi {kanan bawah} = {kiri atas, kiri bawah} berwarna hitam (C).<br><br><b>Konsep:</b> Pengurangan himpunan: K3 = K1 \\ K2; warna seragam per baris (hitam, abu, hitam).<br><br><b>Jebakan &amp; Variasi:</b> Cek warna baris dulu untuk membuang opsi abu-abu (B)."
  },
  { // No 34
    sub: "Figural (Matriks)", sub2: "",
    q: "Pilihlah gambar yang tepat untuk mengisi kotak bertanda (?) pada matriks 3×3:<br><img data-iw=\"340\" style=\"max-width:100%;border-radius:8px;margin:6px 0;display:block;background:#fff;\" src=\"images/tryout-tiu10/soal34.png\" alt=\"Soal 34\">",
    opt: ["<img data-iw=\"120\" style=\"display:block;max-width:100%;height:auto;background:#fff;\" src=\"images/tryout-tiu10/soal34a.png\" alt=\"Gambar A\">", "<img data-iw=\"120\" style=\"display:block;max-width:100%;height:auto;background:#fff;\" src=\"images/tryout-tiu10/soal34b.png\" alt=\"Gambar B\">", "<img data-iw=\"120\" style=\"display:block;max-width:100%;height:auto;background:#fff;\" src=\"images/tryout-tiu10/soal34c.png\" alt=\"Gambar C\">", "<img data-iw=\"120\" style=\"display:block;max-width:100%;height:auto;background:#fff;\" src=\"images/tryout-tiu10/soal34d.png\" alt=\"Gambar D\">", "<img data-iw=\"120\" style=\"display:block;max-width:100%;height:auto;background:#fff;\" src=\"images/tryout-tiu10/soal34e.png\" alt=\"Gambar E\">"],
    a: 1,
    pembahasan: "<b>Figural — Matriks 3×3 (Latin Square)</b><br><br><b>Cara Cepat:</b> Baris 3 kekurangan: Persegi (4), Hitam, panah kanan (0°) → B.<br><br><b>Konsep:</b> Bentuk, warna, dan arah panah masing-masing muncul tepat 1× per baris dan kolom.<br><br><b>Jebakan &amp; Variasi:</b> Pada Latin Square, cari saja 1 elemen yang belum muncul di baris terakhir."
  },
  { // No 35
    sub: "Figural (Matriks)", sub2: "",
    q: "Pilihlah gambar yang tepat untuk mengisi kotak bertanda (?) pada matriks 3×3:<br><img data-iw=\"340\" style=\"max-width:100%;border-radius:8px;margin:6px 0;display:block;background:#fff;\" src=\"images/tryout-tiu10/soal35.png\" alt=\"Soal 35\">",
    opt: ["<img data-iw=\"120\" style=\"display:block;max-width:100%;height:auto;background:#fff;\" src=\"images/tryout-tiu10/soal35a.png\" alt=\"Gambar A\">", "<img data-iw=\"120\" style=\"display:block;max-width:100%;height:auto;background:#fff;\" src=\"images/tryout-tiu10/soal35b.png\" alt=\"Gambar B\">", "<img data-iw=\"120\" style=\"display:block;max-width:100%;height:auto;background:#fff;\" src=\"images/tryout-tiu10/soal35c.png\" alt=\"Gambar C\">", "<img data-iw=\"120\" style=\"display:block;max-width:100%;height:auto;background:#fff;\" src=\"images/tryout-tiu10/soal35d.png\" alt=\"Gambar D\">", "<img data-iw=\"120\" style=\"display:block;max-width:100%;height:auto;background:#fff;\" src=\"images/tryout-tiu10/soal35e.png\" alt=\"Gambar E\">"],
    a: 3,
    pembahasan: "<b>Figural — Matriks 3×3 (Rotasi, Titik, Sudut)</b><br><br><b>Cara Cepat:</b> Baris 3: 270→0→90° (atas), 1+1=2 titik, BR→BL→TL → D.<br><br><b>Konsep:</b> Panah +90° CCW ke kanan; titik K3 = K1 + K2; sudut kotak bergeser CW tiap langkah.<br><br><b>Jebakan &amp; Variasi:</b> Gunakan aturan jumlah titik (1+1=2) untuk langsung mencoret opsi 3 titik."
  }
  ],
  tkp: []
};
// Pendaftaran ke aplikasi (jangan dihapus)
(window.TRYOUT_REG = window.TRYOUT_REG || {})[tryoutTIU10.no] = tryoutTIU10;
