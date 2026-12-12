// TryOut-TIU.js - Try Out TIU 1 (khusus TIU Numerik, 35 soal, sumber: Paket 35 Soal dan Pembahasan TIU Numerik SKD 2026).
// File ini sekaligus menjadi CONTOH cara membuat Try Out khusus satu kategori.
//
// CARA MEMBUAT TRY OUT BARU (khusus satu kategori, gabungan, atau lengkap):
// 1. Salin file ini jadi file baru, mis. TryOut-TWK.js, TryOut-TKP.js, TryOut2.js (bebas nama).
// 2. Ganti nama variabel (tryoutTIU) dan isi pengaturan:
//      no     : nomor UNIK 1-999. Dipakai sebagai kunci di server dan papan peringkat. Jangan ganti setelah dipakai peserta.
//               Saran: 1, 2, 3 untuk Try Out lengkap; 101, 102, ... untuk Try Out khusus.
//      nama   : nama yang tampil di kartu Try Out, evaluasi, dan peringkat.
//      label  : (opsional) teks pendek di kotak ungu kartu (maks. 3-4 huruf). Bawaan: nomor.
//      durasi : (opsional) waktu bawaan dalam MENIT. Admin bisa mengubahnya lewat tombol "Atur Waktu".
//      passing: (opsional) passing grade kustom, mis. { TIU: 12 }. Bawaan: TWK 65, TIU 80, TKP 166 (untuk soal lengkap).
//               Untuk Try Out dengan soal sedikit, SESUAIKAN supaya masuk akal (skor maks. = jumlah soal × 5).
//      urut   : (opsional) urutan di daftar, angka lebih besar tampil lebih atas. Bawaan: sama dengan no.
//      twk / tiu / tkp : isi soal dengan struktur yang sama seperti paketN.js. Kategori yang tidak dipakai
//               cukup dikosongkan ( [] ), aplikasi otomatis menyembunyikan skor & passing grade kategori itu.
// 3. Daftarkan di index.html: <script src="NamaFileAnda.js"></script> (setelah TryOut1.js).
// 4. Buka kuncinya lewat menu Try Out akun admin (default: terkunci untuk semua peserta).
var tryoutTIU = {
  no: 101,
  nama: "Try Out TIU 1",
  label: "TIU",
  durasi: 40,
  urut: 2,
  twk: [],
  tiu: [
  { // No 1
    sub: "Numerik (Berhitung)", sub2: "",
    q: "Rata-rata dari 64, 71, 77, dan 84 adalah ....",
    opt: ["72","73","74","75","76"],
    a: 2,
    pembahasan: "<b>Konsep Dasar Matematika:</b> Rata-rata (<i>mean</i>) adalah nilai penyeimbang jika seluruh data dibagi sama rata: Rata-rata = Jumlah seluruh data ÷ Banyak data.<br><br><b>Cara Cepat SKD (< 20 detik):</b> Gunakan metode titik tengah (deviasi). Pilih angka tengah perkiraan <b>74</b>, lalu hitung selisihnya: (64 − 74) + (71 − 74) + (77 − 74) + (84 − 74) = −10 − 3 + 3 + 10 = <b>0</b>. Karena jumlah selisihnya 0, rata-ratanya tepat <b>74</b>.<br><br><b>Langkah Pengerjaan Lengkap:</b> (64 + 71 + 77 + 84) ÷ 4 = 296 ÷ 4 = <b>74</b>.<br><br><b>Pertimbangan Jika Soal Berubah Bentuk:</b> Jika ada 1 data yang belum diketahui, kalikan rata-rata dengan total banyak data terlebih dahulu untuk memperoleh jumlah total, lalu kurangkan dengan data yang sudah ada."
  },
  { // No 2
    sub: "Numerik (Berhitung)", sub2: "",
    q: "Tiga perdelapan dari suatu anggaran kegiatan adalah Rp135.000. Jumlah seluruh anggaran tersebut adalah ....",
    opt: ["Rp320.000","Rp340.000","Rp360.000","Rp380.000","Rp400.000"],
    a: 2,
    pembahasan: "<b>Konsep Dasar Matematika:</b> Pecahan a/b berarti \"a bagian dari keseluruhan yang dibagi menjadi b bagian sama besar\". Jika 3 bagian bernilai Rp135.000, kita cukup mencari nilai 1 bagian terlebih dahulu, lalu mengalikannya dengan 8 bagian.<br><br><b>Cara Cepat SKD (< 20 detik):</b> 3 bagian = 135.000 → 1 bagian = 135.000 ÷ 3 = 45.000 → 8 bagian = 8 × 45.000 = <b>Rp360.000</b>.<br><br><b>Langkah Pengerjaan Lengkap:</b> (3/8) × A = 135.000 → A = 135.000 × (8/3) = 45.000 × 8 = <b>Rp360.000</b>.<br><br><b>Pertimbangan Jika Soal Berubah Bentuk:</b> Jika soal menggunakan persentase (misalnya \"37,5% dari anggaran adalah Rp135.000\"), ubah 37,5% menjadi pecahan istimewa 3/8 agar perhitungannya tetap cepat tanpa pembagian desimal."
  },
  { // No 3
    sub: "Numerik (Berhitung)", sub2: "",
    q: "Nilai dari (2 1/4 ÷ 3/8) − (12% × 25) adalah ....",
    opt: ["1","2","3","4","5"],
    a: 2,
    pembahasan: "<b>Konsep Dasar Matematika:</b> Urutan prioritas operasi: selesaikan dalam kurung, ubah pecahan campuran ke pecahan biasa, ubah pembagian pecahan menjadi perkalian dengan kebalikannya, dan manfaatkan sifat komutatif persen: a% × b = b% × a.<br><br><b>Cara Cepat SKD (< 30 detik):</b> 2 1/4 = 9/4. Pembagian: 9/4 × 8/3 = 3 × 2 = <b>6</b>. Persen dibalik: 12% × 25 = 25% × 12 = 1/4 × 12 = <b>3</b>. Hasil = 6 − 3 = <b>3</b>.<br><br><b>Langkah Pengerjaan Lengkap:</b> (9/4 ÷ 3/8) − (12/100 × 25) = (9/4 × 8/3) − (300/100) = 6 − 3 = <b>3</b>.<br><br><b>Pertimbangan Jika Soal Berubah Bentuk:</b> Jika tanda di tengah diubah menjadi penjumlahan (+) atau perkalian (×), cukup hitung masing-masing suku dalam kurung terlebih dahulu lalu operasikan hasilnya."
  },
  { // No 4
    sub: "Numerik (Berhitung)", sub2: "",
    q: "Harga sebuah printer naik dari Rp1.200.000 menjadi Rp1.380.000. Persentase kenaikannya adalah ....",
    opt: ["12%","14%","15%","16%","18%"],
    a: 2,
    pembahasan: "<b>Konsep Dasar Matematika:</b> Persentase kenaikan atau penurunan selalu dihitung terhadap <b>nilai awal</b> (sebelum berubah): % Perubahan = (Selisih ÷ Nilai Awal) × 100%.<br><br><b>Cara Cepat SKD (< 25 detik):</b> Coret nol yang sama agar ringkas: naik dari 120 ke 138 (selisih <b>18</b>). Karena 10% dari 120 adalah 12 dan 5% adalah 6, maka 12 + 6 = 18 berarti tepat <b>15%</b>.<br><br><b>Langkah Pengerjaan Lengkap:</b> Selisih = 1.380.000 − 1.200.000 = 180.000. Persentase = (180.000 ÷ 1.200.000) × 100% = (18 ÷ 120) × 100% = <b>15%</b>.<br><br><b>Pertimbangan Jika Soal Berubah Bentuk:</b> Jika soal menanyakan persentase penurunan dari Rp1.380.000 menjadi Rp1.200.000, penyebutnya wajib berubah menjadi 1.380.000 (nilai awal yang baru), bukan 1.200.000."
  },
  { // No 5
    sub: "Numerik (Berhitung)", sub2: "",
    q: "Rata-rata nilai 19 siswa adalah 76. Setelah satu siswa mengikuti ujian susulan dan nilainya digabungkan, rata-rata 20 siswa menjadi 77. Nilai siswa yang mengikuti ujian susulan adalah ....",
    opt: ["92","94","95","96","98"],
    a: 3,
    pembahasan: "<b>Konsep Dasar Matematika:</b> Penambahan 1 orang menaikkan rata-rata seluruh kelompok. Artinya, orang baru tersebut membawa nilai sebesar rata-rata baru <b>ditambah</b> kontribusi untuk menaikkan rata-rata 19 orang sebelumnya.<br><br><b>Cara Cepat SKD (< 20 detik):</b> Nilai baru = Rata-rata baru + (Jumlah lama × Kenaikan rata-rata) = 77 + (19 × 1) = <b>96</b>.<br><br><b>Langkah Pengerjaan Lengkap:</b> Total baru = 20 × 77 = 1.540. Total lama = 19 × 76 = 1.444. Nilai susulan = 1.540 − 1.444 = <b>96</b>.<br><br><b>Pertimbangan Jika Soal Berubah Bentuk:</b> Jika rata-rata justru <b>turun</b> 1 poin setelah 1 orang bergabung, rumusnya menjadi: Rata-rata baru − (Jumlah lama × Penurunan). Jika 1 orang <b>keluar</b>, balikkan logika selisih totalnya."
  },
  { // No 6
    sub: "Numerik (Berhitung)", sub2: "Kesetaraan",
    q: "Pasangan perkalian yang menunjukkan nilai yang sama adalah ....",
    opt: ["125 × 88 sama dengan 160 × 70","125 × 96 sama dengan 150 × 80","135 × 40 sama dengan 120 × 46","144 × 25 sama dengan 120 × 32","175 × 36 sama dengan 150 × 40"],
    a: 1,
    pembahasan: "<b>Konsep Dasar Matematika:</b> Pada perkalian a × b, nilai tetap sama jika satu faktor dikali k dan faktor lainnya dibagi k: (a × k) × (b ÷ k) = a × b.<br><br><b>Cara Cepat SKD (< 25 detik):</b> Cek faktor pengali-pembagi atau angka satuan. Pada opsi B: 125 menjadi 150 (dikali 6/5), sedangkan 96 menjadi 80 (dibagi 6/5). Nilai pasti setara (= 12.000). Pada opsi lain, cek angka ratusan/satuannya saja untuk eliminasi cepat.<br><br><b>Langkah Pengerjaan Lengkap:</b> 125 × 96 = (125 × 6/5) × (96 × 5/6) = 150 × 80 = <b>12.000</b>.<br><br><b>Pertimbangan Jika Soal Berubah Bentuk:</b> Jika bentuknya perkalian desimal (misalnya 1,25 × 9,6), geser koma secara berlawanan (satu ke kanan, satu ke kiri) untuk mencari bentuk setara tanpa mengubah hasil kali."
  },
  { // No 7
    sub: "Numerik (Berhitung)", sub2: "Kesetaraan",
    q: "Pasangan operasi hitung yang menunjukkan nilai yang sama adalah ....",
    opt: ["(24 × 18) ÷ 12 sama dengan (32 × 15) ÷ 16","(30 × 14) ÷ 12 sama dengan (42 × 16) ÷ 18","(48 × 10) ÷ 15 sama dengan (40 × 12) ÷ 16","(36 × 15) ÷ 18 sama dengan (45 × 14) ÷ 21","(54 × 12) ÷ 18 sama dengan (64 × 15) ÷ 24"],
    a: 3,
    pembahasan: "<b>Konsep Dasar Matematika:</b> Operasi (a × b) ÷ c dapat disederhanakan sebelum dikalikan menggunakan pencoretan faktor persekutuan antara pembilang dan penyebut.<br><br><b>Cara Cepat SKD (< 30 detik):</b> Jangan dikalikan dulu! Coret langsung: ruas kiri (36 ÷ 18) × 15 = 2 × 15 = <b>30</b>; ruas kanan (14 ÷ 21 = 2/3) × 45 = 2 × 15 = <b>30</b>. Sama!<br><br><b>Langkah Pengerjaan Lengkap:</b> (36 × 15) ÷ 18 = 2 × 15 = 30. (45 × 14) ÷ 21 = (45 ÷ 3) × (14 ÷ 7) = 15 × 2 = <b>30</b>.<br><br><b>Pertimbangan Jika Soal Berubah Bentuk:</b> Pada pembagian murni a ÷ b, nilai setara diperoleh dengan mengalikan atau membagi <b>kedua bilangan dengan faktor yang sama</b> (a × k) ÷ (b × k). Berbeda dengan perkalian yang berlawanan arah, pembagian harus searah."
  },
  { // No 8
    sub: "Numerik (Deret Angka)", sub2: "",
    q: "Tentukan angka berikutnya: 6, 10, 16, 24, 34, ....",
    opt: ["44","46","48","45","42"],
    a: 1,
    pembahasan: "<b>Konsep Dasar Matematika:</b> Deret aritmetika bertingkat memiliki selisih antar suku yang berubah secara teratur (membentuk barisan aritmetika baru).<br><br><b>Cara Cepat SKD (< 15 detik):</b> Hitung selisih berurutan: +4, +6, +8, +10 → berikutnya pasti +12 → 34 + 12 = <b>46</b>.<br><br><b>Langkah Pengerjaan Lengkap:</b> Selisih antar suku bertambah 2 setiap langkah. Suku ke-6 = 34 + (10 + 2) = <b>46</b>.<br><br><b>Pertimbangan Jika Soal Berubah Bentuk:</b> Jika selisih tingkat pertama belum beraturan, lanjutkan mencari selisih tingkat kedua; jika polanya loncat-loncat, uji pola dua larik."
  },
  { // No 9
    sub: "Numerik (Deret Angka)", sub2: "",
    q: "Tentukan angka berikutnya: 3, 7, 15, 31, 63, ....",
    opt: ["125","126","127","129","131"],
    a: 2,
    pembahasan: "<b>Konsep Dasar Matematika:</b> Deret geometri bertingkat dengan operasi gabungan (×2 + 1) membuat nilai melonjak mendekati dua kali lipat setiap suku.<br><br><b>Cara Cepat SKD (< 15 detik):</b> Lihat lonjakan: 3 → 7 → 15 → 31 → 63 (selalu ×2 + 1). Maka 63 × 2 + 1 = <b>127</b>. (Bisa juga dilihat dari selisihnya: +4, +8, +16, +32, +64).<br><br><b>Langkah Pengerjaan Lengkap:</b> 3×2+1 = 7; 7×2+1 = 15; 15×2+1 = 31; 31×2+1 = 63; 63×2+1 = <b>127</b>.<br><br><b>Pertimbangan Jika Soal Berubah Bentuk:</b> Variasi yang sering muncul di SKD adalah ×2 − 1, ×2 + 2, atau ×3 − 1. Cek perbandingan dua suku terakhir untuk langsung menduga faktor pengalinya."
  },
  { // No 10
    sub: "Numerik (Deret Angka)", sub2: "",
    q: "Tentukan angka berikutnya: 8, 25, 13, 21, 18, 17, 23, ....",
    opt: ["12","13","14","15","28"],
    a: 1,
    pembahasan: "<b>Konsep Dasar Matematika:</b> Deret dua larik memisahkan barisan menjadi dua pola independen (suku ganjil dan suku genap) yang disusun berselang-seling.<br><br><b>Cara Cepat SKD (< 20 detik):</b> Ciri khasnya angka naik-turun. Yang ditanya adalah suku ke-8 (posisi genap). Fokus hanya pada posisi genap: 25, 21, 17, ... (selalu −4) → 17 − 4 = <b>13</b>.<br><br><b>Langkah Pengerjaan Lengkap:</b> Larik ganjil: 8, 13, 18, 23 (+5). Larik genap: 25, 21, 17, <b>13</b> (−4).<br><br><b>Pertimbangan Jika Soal Berubah Bentuk:</b> Jika deret memiliki 8--10 suku dengan pola berulang setiap 3 angka, uji pola <b>tiga larik</b> (loncat 3)."
  },
  { // No 11
    sub: "Numerik (Deret Angka)", sub2: "",
    q: "Tentukan angka berikutnya: 4, 5, 9, 14, 23, 37, ....",
    opt: ["58","59","60","61","62"],
    a: 2,
    pembahasan: "<b>Konsep Dasar Matematika:</b> Barisan Fibonacci memperoleh suku berikutnya dengan menjumlahkan dua suku tepat di depannya: Uₙ = Uₙ₋₁ + Uₙ₋₂.<br><br><b>Cara Cepat SKD (< 15 detik):</b> Cek dua angka awal: 4 + 5 = 9, 5 + 9 = 14, 9 + 14 = 23, 14 + 23 = 37. Langsung jumlahkan dua suku terakhir: 23 + 37 = <b>60</b>.<br><br><b>Langkah Pengerjaan Lengkap:</b> Suku ke-7 = U₅ + U₆ = 23 + 37 = <b>60</b>.<br><br><b>Pertimbangan Jika Soal Berubah Bentuk:</b> Terkadang muncul Fibonacci modifikasi (jumlah dua suku lalu +1 atau −1) atau Tribonacci (jumlah tiga suku sebelumnya)."
  },
  { // No 12
    sub: "Numerik (Deret Angka)", sub2: "",
    q: "Tentukan angka berikutnya: 2, 5, 10, 17, 26, ....",
    opt: ["35","36","37","38","39"],
    a: 2,
    pembahasan: "<b>Konsep Dasar Matematika:</b> Pola kuadrat sempurna yang digeser (n² + 1) menghasilkan selisih bilangan ganjil berurutan (+3, +5, +7, +9, ...).<br><br><b>Cara Cepat SKD (< 15 detik):</b> Gunakan selisih langsung: 2 (+3) 5 (+5) 10 (+7) 17 (+9) 26 (+11) → 26 + 11 = <b>37</b>.<br><br><b>Langkah Pengerjaan Lengkap:</b> Pola n² + 1 untuk n = 1, 2, 3, 4, 5, 6: suku ke-6 = 6² + 1 = 36 + 1 = <b>37</b>.<br><br><b>Pertimbangan Jika Soal Berubah Bentuk:</b> Jika yang ditanya adalah suku jauh (misalnya U₁₀), gunakan rumus ke-n (n² + 1 → 10² + 1 = 101) daripada menghitung selisih satu per satu."
  },
  { // No 13
    sub: "Numerik (Deret Angka)", sub2: "",
    q: "Tentukan angka berikutnya: 2, 4, 12, 48, 240, ....",
    opt: ["960","1.200","1.440","1.480","1.680"],
    a: 2,
    pembahasan: "<b>Konsep Dasar Matematika:</b> Perkalian bertingkat (pola faktorial atau pengali naik) memiliki rasio antar suku yang bertambah 1 setiap langkah.<br><br><b>Cara Cepat SKD (< 15 detik):</b> Cek pengali: 2 (×2) 4 (×3) 12 (×4) 48 (×5) 240 (×6) → 240 × 6 = <b>1.440</b>.<br><br><b>Langkah Pengerjaan Lengkap:</b> 240 × 6 = <b>1.440</b>.<br><br><b>Pertimbangan Jika Soal Berubah Bentuk:</b> Jika angka menurun tajam ke kanan, polanya adalah pembagian bertingkat (÷6, ÷5, ÷4, ...)."
  },
  { // No 14
    sub: "Numerik (Deret Angka)", sub2: "",
    q: "Tentukan angka berikutnya: 5, 10, 8, 16, 14, 28, ....",
    opt: ["24","26","30","54","56"],
    a: 1,
    pembahasan: "<b>Konsep Dasar Matematika:</b> Deret operasi campuran bergantian menerapkan dua jenis operasi berbeda secara periodik (×2 lalu −2).<br><br><b>Cara Cepat SKD (< 15 detik):</b> Pasangkan dua-dua: (5 → 10), (8 → 16), (14 → 28). Semuanya dikali 2. Antarpasangan: 10 → 8 (−2), 16 → 14 (−2), maka 28 − 2 = <b>26</b>.<br><br><b>Langkah Pengerjaan Lengkap:</b> Pola: ×2, −2, ×2, −2, ×2, −2 → 28 − 2 = <b>26</b>.<br><br><b>Pertimbangan Jika Soal Berubah Bentuk:</b> Waspadai posisi tanda tanya: jika masih ada satu suku lagi setelah 26, operasinya kembali ×2."
  },
  { // No 15
    sub: "Numerik (Deret Angka)", sub2: "Pola Bilangan Tabel",
    q: "Perhatikan tabel dua kolom berikut. Berapakah selisih nilai Kolom B dan Kolom A pada baris ke-7?<table style=\"border-collapse:collapse;margin:8px 0;\"><tr><th style=\"border:1px solid #888;padding:4px 12px;\">Baris</th><th style=\"border:1px solid #888;padding:4px 12px;\">Kolom A</th><th style=\"border:1px solid #888;padding:4px 12px;\">Kolom B</th></tr><tr><td style=\"border:1px solid #888;padding:4px 12px;text-align:center;\">1</td><td style=\"border:1px solid #888;padding:4px 12px;text-align:center;\">4</td><td style=\"border:1px solid #888;padding:4px 12px;text-align:center;\">7</td></tr><tr><td style=\"border:1px solid #888;padding:4px 12px;text-align:center;\">2</td><td style=\"border:1px solid #888;padding:4px 12px;text-align:center;\">7</td><td style=\"border:1px solid #888;padding:4px 12px;text-align:center;\">13</td></tr><tr><td style=\"border:1px solid #888;padding:4px 12px;text-align:center;\">3</td><td style=\"border:1px solid #888;padding:4px 12px;text-align:center;\">10</td><td style=\"border:1px solid #888;padding:4px 12px;text-align:center;\">19</td></tr><tr><td style=\"border:1px solid #888;padding:4px 12px;text-align:center;\">4</td><td style=\"border:1px solid #888;padding:4px 12px;text-align:center;\">13</td><td style=\"border:1px solid #888;padding:4px 12px;text-align:center;\">25</td></tr><tr><td style=\"border:1px solid #888;padding:4px 12px;text-align:center;\">5</td><td style=\"border:1px solid #888;padding:4px 12px;text-align:center;\">16</td><td style=\"border:1px solid #888;padding:4px 12px;text-align:center;\">31</td></tr></table>",
    opt: ["18","20","21","22","24"],
    a: 2,
    pembahasan: "<b>Konsep Dasar Matematika:</b> Setiap kolom pada tabel dapat dianalisis sebagai barisan tersendiri, atau dicari selisih antar kolom sebagai barisan baru.<br><br><b>Cara Cepat SKD (< 20 detik):</b> Jangan hitung Kolom A dan B terpisah! Langsung hitung selisih (B − A) tiap baris: Baris 1 = 3, Baris 2 = 6, Baris 3 = 9, Baris 4 = 12, Baris 5 = 15. Jelas polanya <b>3 × nomor baris</b>. Baris ke-7 = 3 × 7 = <b>21</b>.<br><br><b>Langkah Pengerjaan Lengkap:</b> Kolom A (+3): 4, 7, 10, 13, 16, 19, <b>22</b>. Kolom B (+6): 7, 13, 19, 25, 31, 37, <b>43</b>. Selisih = 43 − 22 = <b>21</b>.<br><br><b>Pertimbangan Jika Soal Berubah Bentuk:</b> Jika soal menanyakan <b>jumlah (A + B)</b> pada baris ke-7, jumlahkan baris awal (4+7=11), lalu tambah 9 setiap baris: 11 + 6×9 = 65."
  },
  { // No 16
    sub: "Numerik (Deret Angka)", sub2: "Matriks Deret",
    q: "Perhatikan matriks berikut. Nilai yang tepat untuk menggantikan tanda tanya (?) adalah ....<table style=\"border-collapse:collapse;margin:8px 0;\"><tr><td style=\"border:1px solid #888;padding:4px 12px;text-align:center;\">3</td><td style=\"border:1px solid #888;padding:4px 12px;text-align:center;\">6</td><td style=\"border:1px solid #888;padding:4px 12px;text-align:center;\">12</td><td style=\"border:1px solid #888;padding:4px 12px;text-align:center;\">24</td></tr><tr><td style=\"border:1px solid #888;padding:4px 12px;text-align:center;\">5</td><td style=\"border:1px solid #888;padding:4px 12px;text-align:center;\">10</td><td style=\"border:1px solid #888;padding:4px 12px;text-align:center;\">20</td><td style=\"border:1px solid #888;padding:4px 12px;text-align:center;\">?</td></tr></table>",
    opt: ["30","35","40","45","48"],
    a: 2,
    pembahasan: "<b>Konsep Dasar Matematika:</b> Matriks dua baris umumnya memiliki kesamaan rasio antar kolom (perkalian horizontal) atau hubungan rasio tetap antar baris (perkalian vertikal).<br><br><b>Cara Cepat SKD (< 10 detik):</b> Lihat Baris 2 ke kanan: 5 → 10 → 20 (selalu ×2). Maka 20 × 2 = <b>40</b>.<br><br><b>Langkah Pengerjaan Lengkap:</b> Pola horizontal Baris 1 dan Baris 2 sama-sama ×2 setiap kolom ke kanan. Kolom 4 Baris 2 = 20 × 2 = <b>40</b>.<br><br><b>Pertimbangan Jika Soal Berubah Bentuk:</b> Jika angkanya tidak rapi dikali ke kanan, periksa hubungan vertikal (misalnya Baris 2 = 2 × Baris 1 − 1)."
  },
  { // No 17
    sub: "Numerik (Deret Angka)", sub2: "Matriks Deret",
    q: "Perhatikan tabel berikut. Angka yang tepat untuk menggantikan tanda tanya (?) adalah ....<table style=\"border-collapse:collapse;margin:8px 0;\"><tr><td style=\"border:1px solid #888;padding:4px 12px;text-align:center;\">2</td><td style=\"border:1px solid #888;padding:4px 12px;text-align:center;\">4</td><td style=\"border:1px solid #888;padding:4px 12px;text-align:center;\">6</td><td style=\"border:1px solid #888;padding:4px 12px;text-align:center;\">8</td></tr><tr><td style=\"border:1px solid #888;padding:4px 12px;text-align:center;\">5</td><td style=\"border:1px solid #888;padding:4px 12px;text-align:center;\">7</td><td style=\"border:1px solid #888;padding:4px 12px;text-align:center;\">9</td><td style=\"border:1px solid #888;padding:4px 12px;text-align:center;\">11</td></tr><tr><td style=\"border:1px solid #888;padding:4px 12px;text-align:center;\">13</td><td style=\"border:1px solid #888;padding:4px 12px;text-align:center;\">31</td><td style=\"border:1px solid #888;padding:4px 12px;text-align:center;\">57</td><td style=\"border:1px solid #888;padding:4px 12px;text-align:center;\">?</td></tr></table>",
    opt: ["85","88","91","93","95"],
    a: 2,
    pembahasan: "<b>Konsep Dasar Matematika:</b> Pada tabel 3 baris, nilai Baris 3 umumnya dibentuk dari operasi aritmetika (penjumlahan, perkalian, atau kuadrat) antara Baris 1 dan Baris 2 pada kolom yang sama.<br><br><b>Cara Cepat SKD (< 25 detik):</b> Baris 3 membesar cepat (13, 31, 57), tanda adanya perkalian. Uji Kolom 1: 2 × 5 = 10 (+3 = 13). Uji Kolom 2: 4 × 7 = 28 (+3 = 31). Cocok! Kolom 4: 8 × 11 + 3 = 88 + 3 = <b>91</b>.<br><br><b>Langkah Pengerjaan Lengkap:</b> Pola tiap kolom: (Baris 1 × Baris 2) + 3 = Baris 3. Kolom 4 = (8 × 11) + 3 = <b>91</b>.<br><br><b>Pertimbangan Jika Soal Berubah Bentuk:</b> Variasi lain yang sering muncul adalah (Baris 1 + Baris 2) × k, atau Baris 2² − Baris 1. Selalu uji pola pada minimal dua kolom sebelum menyimpulkan."
  },
  { // No 18
    sub: "Numerik (Perbandingan Kuantitatif)", sub2: "",
    q: "Diketahui P = 7/8 − 1/4 dan Q = 0,625. Hubungan yang benar antara P dan Q adalah ....",
    opt: ["P > Q","P < Q","P = Q","P = 2Q","Hubungan tidak dapat ditentukan"],
    a: 2,
    pembahasan: "<b>Konsep Dasar Matematika:</b> Membandingkan dua nilai paling aman dilakukan setelah keduanya berada dalam bentuk yang sama (sama-sama desimal atau sama-sama pecahan berpenyebut sama).<br><br><b>Cara Cepat SKD (< 15 detik):</b> Ingat pecahan perdelapan: 1/8 = 0,125. Maka 7/8 − 1/4 = 7/8 − 2/8 = 5/8 = 5 × 0,125 = <b>0,625</b>. Sama persis dengan Q!<br><br><b>Langkah Pengerjaan Lengkap:</b> P = 7/8 − 2/8 = 5/8 = 0,625. Karena Q = 0,625, maka <b>P = Q</b>.<br><br><b>Pertimbangan Jika Soal Berubah Bentuk:</b> Hafalkan nilai desimal pecahan penyebut 8 (1/8 = 0,125; 3/8 = 0,375; 5/8 = 0,625; 7/8 = 0,875) untuk menghemat waktu konversi."
  },
  { // No 19
    sub: "Numerik (Perbandingan Kuantitatif)", sub2: "",
    q: "Diketahui x > 5, P = 3x − 2, dan Q = 2x + 3. Hubungan yang selalu benar adalah ....",
    opt: ["P < Q","P > Q","P = Q","P = 2Q","Hubungan tidak dapat ditentukan"],
    a: 1,
    pembahasan: "<b>Konsep Dasar Matematika:</b> Untuk membandingkan dua bentuk aljabar pada suatu rentang nilai, hitung selisihnya (P − Q) dan uji tanda hasilnya (positif berarti P > Q, negatif berarti P < Q).<br><br><b>Cara Cepat SKD (< 20 detik):</b> P − Q = (3x − 2) − (2x + 3) = <b>x − 5</b>. Karena diketahui x > 5, maka x − 5 pasti positif (> 0). Jadi <b>P > Q</b> selalu benar.<br><br><b>Langkah Pengerjaan Lengkap:</b> Uji nilai batas x = 6: P = 3(6) − 2 = 16 dan Q = 2(6) + 3 = 15 (P > Q). Secara aljabar, P − Q = x − 5 > 0 untuk semua x > 5.<br><br><b>Pertimbangan Jika Soal Berubah Bentuk:</b> Jika syarat di soal berubah menjadi <b>x > 4</b>, maka untuk x = 4,5 didapat P < Q sedangkan untuk x = 6 didapat P > Q; jawabannya berubah menjadi <b>Hubungan tidak dapat ditentukan</b>."
  },
  { // No 20
    sub: "Numerik (Perbandingan Kuantitatif)", sub2: "",
    q: "Diketahui P = 24% × 350 dan Q = 35% × 240. Hubungan antara P dan Q adalah ....",
    opt: ["P > Q","P < Q","P = Q","P = 2Q","Q = 2P"],
    a: 2,
    pembahasan: "<b>Konsep Dasar Matematika:</b> Sifat komutatif perkalian berlaku pada persentase: a% × b = (a × b) ÷ 100 = b% × a.<br><br><b>Cara Cepat SKD (< 10 detik):</b> Tanpa menghitung hasil akhir: P = (24 × 350) ÷ 100 = (24 × 35 × 10) ÷ 100, dan Q = (35 × 240) ÷ 100 = (35 × 24 × 10) ÷ 100. Keduanya identik, jadi <b>P = Q</b>.<br><br><b>Langkah Pengerjaan Lengkap:</b> P = 0,24 × 350 = 84; Q = 0,35 × 240 = 84. Jadi <b>P = Q</b>.<br><br><b>Pertimbangan Jika Soal Berubah Bentuk:</b> Jika salah satu persentase atau pengalinya sedikit berbeda (misal 24% × 350 vs 36% × 240), coret angka puluhan yang sama (24 × 35 vs 36 × 24) lalu bandingkan 35 vs 36."
  },
  { // No 21
    sub: "Numerik (Perbandingan Kuantitatif)", sub2: "",
    q: "Jika 0 < x < 1, P = x³, dan Q = x². Hubungan yang selalu benar adalah ....",
    opt: ["P > Q","P = Q","P < Q","P = 1/Q","Hubungan tidak dapat ditentukan"],
    a: 2,
    pembahasan: "<b>Konsep Dasar Matematika:</b> Bilangan pecahan murni antara 0 dan 1 (0 < x < 1) memiliki sifat unik: semakin besar pangkatnya, semakin kecil nilainya.<br><br><b>Cara Cepat SKD (< 10 detik):</b> Uji x = 1/2: P = (1/2)³ = 1/8, Q = (1/2)² = 1/4. Karena 1/8 < 1/4, maka <b>P < Q</b>.<br><br><b>Langkah Pengerjaan Lengkap:</b> Karena 0 < x < 1 dan x² > 0, mengalikan kedua ruas x < 1 dengan x² menghasilkan x³ < x², yaitu <b>P < Q</b>.<br><br><b>Pertimbangan Jika Soal Berubah Bentuk:</b> Jika syarat berubah menjadi <b>x > 1</b>, berlaku sebaliknya (P > Q). Jika syarat tidak dibatasi (sembarang x real), jawabannya menjadi tidak dapat ditentukan."
  },
  { // No 22
    sub: "Numerik (Perbandingan Kuantitatif)", sub2: "",
    q: "Diketahui P = 5/6, Q = 0,85, dan R = 7/8. Urutan dari terbesar ke terkecil adalah ....",
    opt: ["P > Q > R","Q > R > P","R > Q > P","R > P > Q","Q > P > R"],
    a: 2,
    pembahasan: "<b>Konsep Dasar Matematika:</b> Untuk mengurutkan tiga data campuran (pecahan dan desimal), ubah ke bentuk desimal 3 angka di belakang koma atau bandingkan selisihnya terhadap 1.<br><br><b>Cara Cepat SKD (< 20 detik):</b> Bandingkan jarak ke angka 1: P = 1 − 1/6 (kurang 0,167), Q = 1 − 0,15 (kurang 0,150), R = 1 − 1/8 (kurang 0,125). Makin kecil kekurangannya, makin besar nilainya → <b>R > Q > P</b>.<br><br><b>Langkah Pengerjaan Lengkap:</b> P = 5/6 ≈ 0,833; Q = 0,850; R = 7/8 = 0,875. Urutan terbesar ke terkecil: <b>R > Q > P</b>.<br><br><b>Pertimbangan Jika Soal Berubah Bentuk:</b> Perhatikan arah pertanyaan dengan teliti (\"terbesar ke terkecil\" vs \"terkecil ke terbesar\") agar tidak terbalik memilih opsi."
  },
  { // No 23
    sub: "Numerik (Perbandingan Kuantitatif)", sub2: "Kecukupan Data",
    q: "Tentukan nilai 2a + b.<br>Putuskan apakah pernyataan (1) dan (2) berikut cukup untuk menjawab pertanyaan tersebut.<br>(1) 4a + 2b = 28<br>(2) a − b = 2",
    opt: ["Pernyataan (1) saja cukup untuk menjawab pertanyaan, tetapi pernyataan (2) saja tidak cukup.","Pernyataan (2) saja cukup untuk menjawab pertanyaan, tetapi pernyataan (1) saja tidak cukup.","Dua pernyataan bersama-sama cukup untuk menjawab pertanyaan, tetapi satu pernyataan saja tidak cukup.","Pernyataan (1) saja cukup untuk menjawab pertanyaan dan pernyataan (2) saja cukup.","Pernyataan (1) dan pernyataan (2) tidak cukup untuk menjawab pertanyaan."],
    a: 0,
    pembahasan: "<b>Konsep Dasar Matematika:</b> Pada sistem persamaan dua variabel, biasanya dibutuhkan dua persamaan untuk mencari satu variabel. Namun jika yang ditanya adalah <b>kombinasi linier</b> (seperti 2a + b), satu persamaan yang merupakan kelipatannya sudah cukup.<br><br><b>Cara Cepat SKD (< 15 detik):</b> Perhatikan pertanyaan (2a + b) dan pernyataan (1): 4a + 2b = 28 adalah tepat <b>2 × (2a + b)</b>. Bagi 2 langsung dapat 14! Pernyataan (2) tidak bisa membentuk 2a + b. Jadi <b>(1) saja cukup</b>.<br><br><b>Langkah Pengerjaan Lengkap:</b> Dari (1): 4a + 2b = 28 → 2(2a + b) = 28 → 2a + b = 14 (cukup). Dari (2): a − b = 2 tidak cukup menentukan 2a + b. Jawaban: <b>A</b>.<br><br><b>Pertimbangan Jika Soal Berubah Bentuk:</b> Jika yang ditanya berubah menjadi <b>nilai a saja</b> (bukan 2a + b), maka (1) saja tidak lagi cukup dan baru membutuhkan kedua pernyataan bersama-sama (opsi C)."
  },
  { // No 24
    sub: "Numerik (Perbandingan Kuantitatif)", sub2: "Kecukupan Data",
    q: "Apakah total berat dua kotak barang lebih dari 40 kg?<br>Putuskan apakah pernyataan (1) dan (2) berikut cukup untuk menjawab pertanyaan tersebut.<br>(1) Berat kotak pertama adalah 22 kg.<br>(2) Selisih berat kedua kotak adalah 3 kg.",
    opt: ["Pernyataan (1) saja cukup untuk menjawab pertanyaan, tetapi pernyataan (2) saja tidak cukup.","Pernyataan (2) saja cukup untuk menjawab pertanyaan, tetapi pernyataan (1) saja tidak cukup.","Dua pernyataan bersama-sama cukup untuk menjawab pertanyaan, tetapi satu pernyataan saja tidak cukup.","Pernyataan (1) saja cukup untuk menjawab pertanyaan dan pernyataan (2) saja cukup.","Pernyataan (1) dan pernyataan (2) tidak cukup untuk menjawab pertanyaan."],
    a: 2,
    pembahasan: "<b>Konsep Dasar Matematika:</b> Pertanyaan \"Apakah ...\" cukup dijawab jika informasi menghasilkan kesimpulan tunggal yang pasti (<b>pasti Ya</b> atau <b>pasti Tidak</b>). \"Selisih\" berarti nilai mutlak |k₁ − k₂|, sehingga ada dua kemungkinan: lebih berat atau lebih ringan.<br><br><b>Cara Cepat SKD (< 30 detik):</b> Gabungkan (1) dan (2): kotak 1 = 22 kg, selisih = 3 kg → kotak 2 bisa 25 kg (total = 47 kg) atau 19 kg (total = 41 kg). Keduanya <b>> 40 kg</b>! Jadi pasti \"Ya\" saat digabung (<b>C</b>).<br><br><b>Langkah Pengerjaan Lengkap:</b> (1) saja tidak tahu kotak 2 (tidak cukup). (2) saja tidak tahu nilai dasar (tidak cukup). Gabungan (1) & (2): total minimum = 22 + 19 = 41 kg > 40 kg. Jawaban pasti \"Ya\", sehingga kedua pernyataan bersama-sama cukup (<b>C</b>).<br><br><b>Pertimbangan Jika Soal Berubah Bentuk:</b> Jika pertanyaan diubah menjadi <b>\"Berapakah total berat kedua kotak?\"</b>, maka gabungan (1) dan (2) menjadi <b>tidak cukup (E)</b> karena ada dua hasil berbeda (41 kg dan 47 kg)."
  },
  { // No 25
    sub: "Numerik (Soal Cerita)", sub2: "",
    q: "Dana hibah sebesar Rp450.000.000 dibagikan kepada tiga divisi dengan rasio 3 : 4 : 8. Selisih dana yang diterima divisi ketiga dan divisi pertama adalah ....",
    opt: ["Rp90.000.000","Rp120.000.000","Rp150.000.000","Rp180.000.000","Rp240.000.000"],
    a: 2,
    pembahasan: "<b>Konsep Dasar Matematika:</b> Setiap angka pada rasio mewakili banyaknya \"bagian\" yang ukurannya sama besar. Nilai 1 bagian = Total nilai ÷ Jumlah angka rasio.<br><br><b>Cara Cepat SKD (< 20 detik):</b> Total bagian = 3 + 4 + 8 = 15. Selisih divisi 3 dan 1 = 8 − 3 = 5 bagian. Karena 5 bagian adalah <b>1/3 dari 15 bagian</b>, langsung hitung 1/3 × Rp450 juta = <b>Rp150.000.000</b>.<br><br><b>Langkah Pengerjaan Lengkap:</b> 1 bagian = Rp450.000.000 ÷ 15 = Rp30.000.000. Selisih = (8 − 3) × Rp30.000.000 = <b>Rp150.000.000</b>.<br><br><b>Pertimbangan Jika Soal Berubah Bentuk:</b> Jika yang diketahui di soal adalah <b>selisih</b> dua bagian (bukan jumlah total), maka pembagi untuk mencari 1 bagian adalah selisih angka rasionya."
  },
  { // No 26
    sub: "Numerik (Soal Cerita)", sub2: "",
    q: "Suatu proyek perbaikan jalan direncanakan selesai oleh 15 pekerja dalam 24 hari. Setelah dikerjakan selama 8 hari, pekerjaan terhenti selama 4 hari karena cuaca buruk. Agar proyek selesai tepat waktu, tambahan pekerja yang diperlukan adalah ....",
    opt: ["3 orang","4 orang","5 orang","6 orang","8 orang"],
    a: 2,
    pembahasan: "<b>Konsep Dasar Matematika:</b> Jumlah pekerjaan adalah hasil kali (Pekerja × Hari). Pada perbandingan berbalik nilai, semakin sedikit sisa hari efektif, semakin banyak pekerja yang dibutuhkan agar beban pekerjaan tetap terpenuhi.<br><br><b>Cara Cepat SKD (< 20 detik):</b> Beban yang tertunda selama 4 hari libur adalah (15 pekerja × 4 hari = 60 orang-hari). Beban ini harus dibagi rata ke sisa hari efektif (24 − 8 − 4 = 12 hari). Tambahan = 60 ÷ 12 = <b>5 orang</b>.<br><br><b>Langkah Pengerjaan Lengkap:</b> Sisa rencana = 24 − 8 = 16 hari. Sisa efektif = 16 − 4 = 12 hari. Pekerja baru = (15 × 16) ÷ 12 = 20 orang. Tambahan = 20 − 15 = <b>5 orang</b>.<br><br><b>Pertimbangan Jika Soal Berubah Bentuk:</b> Hati-hati antara pertanyaan <b>\"berapa tambahan pekerja\"</b> (20 − 15 = 5) dengan <b>\"berapa total pekerja yang dibutuhkan\"</b> (20 orang)."
  },
  { // No 27
    sub: "Numerik (Soal Cerita)", sub2: "",
    q: "Teknisi A dapat merakit satu set server dalam 12 jam, sedangkan teknisi B dalam 20 jam. Jika keduanya bekerja bersama dengan kecepatan tetap, pekerjaan tersebut selesai dalam ....",
    opt: ["6 jam","7 jam","7 jam 30 menit","8 jam","8 jam 30 menit"],
    a: 2,
    pembahasan: "<b>Konsep Dasar Matematika:</b> Dalam kerja bersama, yang dijumlahkan adalah <b>kecepatan kerja</b> (bagian pekerjaan per jam), yaitu 1/A + 1/B = 1/T, bukan waktunya.<br><br><b>Cara Cepat SKD (< 20 detik):</b> Rumus dua pihak: (A × B) ÷ (A + B) = (12 × 20) ÷ (12 + 20) = 240 ÷ 32 = 15 ÷ 2 = <b>7,5 jam</b> = <b>7 jam 30 menit</b>.<br><br><b>Langkah Pengerjaan Lengkap:</b> 1/T = 1/12 + 1/20 = 5/60 + 3/60 = 8/60 → T = 60 ÷ 8 = 7,5 jam = <b>7 jam 30 menit</b>.<br><br><b>Pertimbangan Jika Soal Berubah Bentuk:</b> Jika kasusnya <b>pipa pengisi dan pipa pembuang</b> yang bekerja bersamaan, kecepatan pembuang bersifat mengurangi (1/A − 1/B = 1/T)."
  },
  { // No 28
    sub: "Numerik (Soal Cerita)", sub2: "",
    q: "Enam penjahit mampu menghasilkan 90 kemeja dalam 5 hari. Dengan produktivitas yang sama, banyak kemeja yang dihasilkan oleh 8 penjahit dalam 7 hari adalah ....",
    opt: ["144 kemeja","156 kemeja","160 kemeja","168 kemeja","180 kemeja"],
    a: 3,
    pembahasan: "<b>Konsep Dasar Matematika:</b> Jumlah hasil produksi berbanding lurus (senilai) dengan jumlah pekerja dan lama hari kerja: Produk ÷ (Pekerja × Hari) = konstan.<br><br><b>Cara Cepat SKD (< 20 detik):</b> Cari produktivitas 1 orang per hari: 90 ÷ (6 × 5) = 90 ÷ 30 = <b>3 kemeja/orang/hari</b>. Maka 8 orang × 7 hari × 3 = 56 × 3 = <b>168 kemeja</b>.<br><br><b>Langkah Pengerjaan Lengkap:</b> P₂ = 90 × (8/6) × (7/5) = 3 × 8 × 7 = <b>168 kemeja</b>.<br><br><b>Pertimbangan Jika Soal Berubah Bentuk:</b> Jika hasil produk sudah ditetapkan (misal target 168 kemeja) dan yang ditanya adalah <b>lama hari</b>, gunakan perbandingan berbalik nilai antara jumlah pekerja dan hari."
  },
  { // No 29
    sub: "Numerik (Soal Cerita)", sub2: "",
    q: "Kota P dan Q berjarak 260 km. Mobil A berangkat dari P menuju Q pukul 07.00 dengan kecepatan 60 km/jam. Satu jam kemudian, mobil B berangkat dari Q menuju P dengan kecepatan 40 km/jam. Pada pukul berapakah kedua mobil berpapasan?",
    opt: ["09.30","09.45","10.00","10.15","10.30"],
    a: 2,
    pembahasan: "<b>Konsep Dasar Matematika:</b> Jarak = Kecepatan × Waktu. Saat dua kendaraan bergerak berlawanan arah untuk berpapasan, jarak di antara keduanya berkurang sebesar <b>jumlah</b> kecepatan keduanya.<br><br><b>Cara Cepat SKD (< 25 detik):</b> Samakan waktu berangkat ke pukul 08.00: mobil A sudah jalan 1 jam sejauh 60 km → sisa jarak = 260 − 60 = 200 km. Waktu papasan = 200 ÷ (60 + 40) = 2 jam → 08.00 + 2 jam = <b>10.00</b>.<br><br><b>Langkah Pengerjaan Lengkap:</b> Jarak A (07.00--08.00) = 60 × 1 = 60 km. Sisa jarak = 200 km. Kecepatan gabung = 60 + 40 = 100 km/jam. t = 200 ÷ 100 = 2 jam setelah 08.00 = <b>10.00</b>.<br><br><b>Pertimbangan Jika Soal Berubah Bentuk:</b> Jika kedua kendaraan bergerak <b>searah</b> (susul-menyusul), gunakan <b>selisih</b> kecepatan (V_cepat − V_lambat) untuk membagi jarak ketertinggalan awal."
  },
  { // No 30
    sub: "Numerik (Soal Cerita)", sub2: "",
    q: "Sebuah toko elektronik memberikan diskon bertingkat 20% + 10% untuk sebuah laptop seharga Rp5.000.000. Harga yang harus dibayar pembeli adalah ....",
    opt: ["Rp3.500.000","Rp3.550.000","Rp3.600.000","Rp3.650.000","Rp3.750.000"],
    a: 2,
    pembahasan: "<b>Konsep Dasar Matematika:</b> Diskon bertingkat (d₁ + d₂) diterapkan secara berurutan terhadap harga setelah diskon pertama, bukan dijumlahkan langsung (20% + 10% ≠ 30%).<br><br><b>Cara Cepat SKD (< 15 detik):</b> Kalikan persentase bayar: 80% × 90% = <b>72%</b>. Harga bayar = 72% × Rp5.000.000 = 72 × 50.000 = <b>Rp3.600.000</b>.<br><br><b>Langkah Pengerjaan Lengkap:</b> Setelah diskon 20% = 80% × 5.000.000 = 4.000.000. Setelah diskon 10% = 90% × 4.000.000 = <b>Rp3.600.000</b>.<br><br><b>Pertimbangan Jika Soal Berubah Bentuk:</b> Rumus diskon tunggal ekuivalen untuk d₁ + d₂ adalah d₁ + d₂ − (d₁ × d₂) = 20% + 10% − 2% = 28% (bayar 72%)."
  },
  { // No 31
    sub: "Numerik (Soal Cerita)", sub2: "",
    q: "Seorang pedagang menjual sebuah sepeda seharga Rp1.380.000 dan memperoleh keuntungan sebesar 15% dari harga belinya. Harga beli sepeda tersebut adalah ....",
    opt: ["Rp1.150.000","Rp1.173.000","Rp1.200.000","Rp1.220.000","Rp1.250.000"],
    a: 2,
    pembahasan: "<b>Konsep Dasar Matematika:</b> Harga beli adalah kondisi dasar <b>100%</b>. Jika untung 15%, maka harga jual setara dengan <b>115%</b> dari harga beli.<br><br><b>Cara Cepat SKD (< 20 detik):</b> 115% = 1.380.000. Coret nol dan bagi 23: (115 ÷ 23) = 5%, (138 ÷ 23) = 6 → 5% = 60.000 → 100% = 20 × 60.000 = <b>Rp1.200.000</b>.<br><br><b>Langkah Pengerjaan Lengkap:</b> Harga Beli = (100/115) × Rp1.380.000 = (20/23) × 1.380.000 = 20 × 60.000 = <b>Rp1.200.000</b>.<br><br><b>Pertimbangan Jika Soal Berubah Bentuk:</b> Jika pedagang mengalami <b>rugi 15%</b>, maka harga jual setara dengan (100% − 15%) = <b>85%</b> dari harga beli."
  },
  { // No 32
    sub: "Numerik (Soal Cerita)", sub2: "",
    q: "Sebanyak 30 liter larutan sirup memiliki kadar gula 25%. Jika ke dalam larutan tersebut ditambahkan 20 liter air murni (kadar gula 0%), persentase kadar gula dalam campuran baru adalah ....",
    opt: ["12%","15%","18%","20%","22%"],
    a: 1,
    pembahasan: "<b>Konsep Dasar Matematika:</b> Ketika larutan dicampur dengan air murni (kadar zat 0%), jumlah <b>zat terlarutnya tetap</b>, sementara volume total larutannya bertambah.<br><br><b>Cara Cepat SKD (< 20 detik):</b> Kekekalan zat terlarut: V₁ × K₁ = V₂ × K₂ → 30 × 25% = (30 + 20) × K₂ → 750% = 50 × K₂ → K₂ = 750% ÷ 50 = <b>15%</b>.<br><br><b>Langkah Pengerjaan Lengkap:</b> Gula murni = 25% × 30 = 7,5 liter. Volume baru = 30 + 20 = 50 liter. Kadar baru = (7,5 ÷ 50) × 100% = <b>15%</b>.<br><br><b>Pertimbangan Jika Soal Berubah Bentuk:</b> Jika yang ditambahkan adalah larutan lain dengan kadar berbeda (misal 20 liter sirup 10%), jumlahkan zat terlarut dari kedua larutan: (30×25% + 20×10%) ÷ 50."
  },
  { // No 33
    sub: "Numerik (Soal Cerita)", sub2: "",
    q: "Sebuah gudang menyimpan 2,4 ton beras. Sebanyak 12 kuintal beras dikirim ke pasar, dan sisanya dikemas ke dalam karung berukuran masing-masing 25 kg. Banyak karung yang dibutuhkan adalah ....",
    opt: ["40 karung","44 karung","48 karung","50 karung","52 karung"],
    a: 2,
    pembahasan: "<b>Konsep Dasar Matematika:</b> Operasi pengurangan atau pembagian satuan wajib menyamakan seluruh besaran ke satuan terkecil yang diminta (1 ton = 1.000 kg; 1 kuintal = 100 kg).<br><br><b>Cara Cepat SKD (< 20 detik):</b> 2,4 ton = 2.400 kg; 12 kuintal = 1.200 kg. Sisa = 1.200 kg. Bagi 25 sama dengan kali 4 lalu bagi 100: 12 × 4 = <b>48 karung</b>.<br><br><b>Langkah Pengerjaan Lengkap:</b> Sisa beras = 2.400 kg − 1.200 kg = 1.200 kg. Banyak karung = 1.200 ÷ 25 = <b>48 karung</b>.<br><br><b>Pertimbangan Jika Soal Berubah Bentuk:</b> Pastikan juga menguasai konversi satuan jumlah (1 lusin = 12, 1 kodi = 20, 1 gros = 144, 1 rim = 500) untuk soal alat tulis atau tekstil."
  },
  { // No 34
    sub: "Numerik (Soal Cerita)", sub2: "Kombinasi Optimal",
    q: "Sebuah perusahaan ekspedisi akan mengangkut paket barang menggunakan tiga jenis armada mobil boks. Daya angkut dan tarif sewa tiap jenis armada ditunjukkan pada tabel berikut.<table style=\"border-collapse:collapse;margin:8px 0;\"><tr><th style=\"border:1px solid #888;padding:4px 12px;\">Jenis Armada</th><th style=\"border:1px solid #888;padding:4px 12px;\">Daya Angkut</th><th style=\"border:1px solid #888;padding:4px 12px;\">Tarif Sewa</th></tr><tr><td style=\"border:1px solid #888;padding:4px 12px;text-align:center;\">Tipe X</td><td style=\"border:1px solid #888;padding:4px 12px;text-align:center;\">120 paket</td><td style=\"border:1px solid #888;padding:4px 12px;text-align:center;\">Rp360.000</td></tr><tr><td style=\"border:1px solid #888;padding:4px 12px;text-align:center;\">Tipe Y</td><td style=\"border:1px solid #888;padding:4px 12px;text-align:center;\">200 paket</td><td style=\"border:1px solid #888;padding:4px 12px;text-align:center;\">Rp560.000</td></tr><tr><td style=\"border:1px solid #888;padding:4px 12px;text-align:center;\">Tipe Z</td><td style=\"border:1px solid #888;padding:4px 12px;text-align:center;\">300 paket</td><td style=\"border:1px solid #888;padding:4px 12px;text-align:center;\">Rp870.000</td></tr></table><b>Pernyataan:</b><br>1. Total paket yang harus diangkut adalah 840 paket.<br>2. Seluruh paket harus terangkut dalam satu kali pengiriman.<br>3. Setiap armada yang disewa harus terisi penuh sesuai daya angkutnya.<br>4. Perusahaan ingin mengeluarkan biaya sewa serendah mungkin.<br>Berdasarkan informasi tersebut, kombinasi armada yang paling hemat adalah ....",
    opt: ["2 Tipe Z dan 2 Tipe X","4 Tipe Y dan 1 Tipe X","3 Tipe Y dan 2 Tipe X","1 Tipe Z, 2 Tipe Y, dan 1 Tipe X","7 Tipe X"],
    a: 2,
    pembahasan: "<b>Konsep Dasar Matematika:</b> Masalah optimasi dengan kapasitas penuh adalah memilih kombinasi yang memenuhi dua syarat: (1) total daya angkut <b>tepat sama</b> dengan target, dan (2) biaya total minimum dengan memaksimalkan armada yang <b>tarif per satuannya paling murah</b>.<br><br><b>Cara Cepat SKD (< 40 detik):</b><br>1) Hitung tarif per paket: X = 360rb ÷ 120 = <b>3.000</b>; Y = 560rb ÷ 200 = <b>2.800 (termurah)</b>; Z = 870rb ÷ 300 = <b>2.900</b>.<br>2) Filter kapasitas harus tepat <b>840</b>: Opsi B (4×200 + 120 = 920) dan Opsi D (300 + 400 + 120 = 820) langsung <b>gugur</b>.<br>3) Bandingkan pemenang tersisa: Opsi C menggunakan Tipe Y terbanyak (3 Tipe Y + 2 Tipe X = 840) sehingga otomatis lebih murah dari Opsi A (pakai Z) dan Opsi E (pakai X semua).<br><br><b>Langkah Pengerjaan Lengkap:</b><br>• Opsi A (2Z + 2X): 600 + 240 = 840 → Biaya = 2(870.000) + 2(360.000) = Rp2.460.000.<br>• Opsi B (4Y + 1X): 800 + 120 = 920 ≠ 840 (tidak memenuhi syarat penuh).<br><br><b>Opsi C (3Y + 2X): 600 + 240 = 840 → Biaya = 3(560.000) + 2(360.000) = 1.680.000 + 720.000 = Rp2.400.000 (Termurah).</b><br>• Opsi D (1Z + 2Y + 1X): 300 + 400 + 120 = 820 ≠ 840 (kurang kapasitas).<br>• Opsi E (7X): 7 × 120 = 840 → Biaya = 7 × 360.000 = Rp2.520.000.<br><br><b>Pertimbangan Jika Soal Berubah Bentuk:</b> Jika pernyataan 3 dihapus (kendaraan <b>boleh tidak terisi penuh</b>), maka Opsi B tetap gugur karena Rp2.600.000 lebih mahal dari Rp2.400.000, namun pada soal lain kombinasi berlebih bisa menang jika tarif satuannya jauh lebih murah. Selalu cek ulang total biaya bila syarat penuh ditiadakan."
  },
  { // No 35
    sub: "Numerik (Soal Cerita)", sub2: "Kombinasi Optimal",
    q: "Sebuah kantor akan membeli voucher akses pelatihan daring dalam bentuk paket bundel. Kuota peserta dan harga tiap paket ditunjukkan pada tabel berikut.<table style=\"border-collapse:collapse;margin:8px 0;\"><tr><th style=\"border:1px solid #888;padding:4px 12px;\">Jenis Paket</th><th style=\"border:1px solid #888;padding:4px 12px;\">Kuota Peserta</th><th style=\"border:1px solid #888;padding:4px 12px;\">Harga Paket</th></tr><tr><td style=\"border:1px solid #888;padding:4px 12px;text-align:center;\">Paket Hemat</td><td style=\"border:1px solid #888;padding:4px 12px;text-align:center;\">15 peserta</td><td style=\"border:1px solid #888;padding:4px 12px;text-align:center;\">Rp330.000</td></tr><tr><td style=\"border:1px solid #888;padding:4px 12px;text-align:center;\">Paket Reguler</td><td style=\"border:1px solid #888;padding:4px 12px;text-align:center;\">25 peserta</td><td style=\"border:1px solid #888;padding:4px 12px;text-align:center;\">Rp525.000</td></tr><tr><td style=\"border:1px solid #888;padding:4px 12px;text-align:center;\">Paket Korporat</td><td style=\"border:1px solid #888;padding:4px 12px;text-align:center;\">50 peserta</td><td style=\"border:1px solid #888;padding:4px 12px;text-align:center;\">Rp1.000.000</td></tr></table><b>Pernyataan:</b><br>1. Jumlah pegawai yang mengikuti pelatihan adalah 140 orang.<br>2. Tidak boleh ada pegawai yang tidak mendapatkan voucher akses.<br>3. Setiap paket yang dibeli bersifat utuh sesuai kuota pesertanya (tidak ada kuota tersisa).<br>4. Kantor ingin menekan biaya pembelian serendah mungkin.<br>Berdasarkan informasi tersebut, kombinasi paket yang paling hemat adalah ....",
    opt: ["2 Paket Korporat dan 2 Paket Hemat","1 Paket Korporat, 3 Paket Reguler, dan 1 Paket Hemat","2 Paket Korporat, 1 Paket Reguler, dan 1 Paket Hemat","5 Paket Reguler dan 1 Paket Hemat","4 Paket Reguler dan 3 Paket Hemat"],
    a: 2,
    pembahasan: "<b>Konsep Dasar Matematika:</b> Menekan biaya pembelian paket bundel dilakukan dengan memprioritaskan paket yang memiliki <b>harga per peserta terendah</b>, sambil memastikan total kuota tepat memenuhi target tanpa sisa.<br><br><b>Cara Cepat SKD (< 40 detik):</b><br>1) Hitung harga per peserta: Hemat = 330rb ÷ 15 = <b>22.000</b>; Reguler = 525rb ÷ 25 = <b>21.000</b>; Korporat = 1.000rb ÷ 50 = <b>20.000 (termurah)</b>.<br>2) Filter kuota tepat <b>140</b>: Opsi A (100 + 30 = 130, kurang) dan Opsi E (100 + 45 = 145, sisa) langsung <b>gugur</b>.<br>3) Di antara B, C, dan D (semuanya pas 140), <b>Opsi C</b> memakai Paket Korporat (termurah) paling banyak (2 paket), sehingga pasti menghasilkan biaya terendah (<b>Rp2.855.000</b>).<br><br><b>Langkah Pengerjaan Lengkap:</b><br>• Opsi A (2 Korporat + 2 Hemat): 100 + 30 = 130 orang (gagal, kurang 10).<br>• Opsi B (1 Korporat + 3 Reguler + 1 Hemat): 50 + 75 + 15 = 140 → Biaya = 1.000.000 + 1.575.000 + 330.000 = Rp2.905.000.<br><br><b>Opsi C (2 Korporat + 1 Reguler + 1 Hemat): 100 + 25 + 15 = 140 → Biaya = 2.000.000 + 525.000 + 330.000 = Rp2.855.000 (Termurah).</b><br>• Opsi D (5 Reguler + 1 Hemat): 125 + 15 = 140 → Biaya = 2.625.000 + 330.000 = Rp2.955.000.<br>• Opsi E (4 Reguler + 3 Hemat): 100 + 45 = 145 ≠ 140 (gagal, ada kuota tersisa).<br><br><b>Pertimbangan Jika Soal Berubah Bentuk:</b> Jika soal membalik pertanyaan menjadi <b>\"selisih biaya antara kombinasi paling hemat dan kombinasi paling mahal yang memenuhi syarat\"</b> (dari opsi valid B, C, D), hitung Rp2.955.000 − Rp2.855.000 = Rp100.000. Jika target peserta berubah menjadi 150 orang, 3 Paket Korporat langsung menjadi solusi optimal mutlak (Rp3.000.000)."
  }
  ],
  tkp: []
};
// Pendaftaran ke aplikasi (jangan dihapus)
(window.TRYOUT_REG = window.TRYOUT_REG || {})[tryoutTIU.no] = tryoutTIU;
