// TryOut-TIU.js - Try Out TIU 1 (khusus TIU Numerik, 20 soal, sumber: Paket 20 Soal dan Pembahasan TIU Numerik SKD 2026).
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
  durasi: 20,
  passing: { TIU: 46 },   // setara proporsi passing grade TIU 80/175 untuk 20 soal (maks. 100)
  urut: 2,
  twk: [],
  tiu: [
  { // No 1
    sub: "Numerik (Berhitung)", sub2: "",
    q: "Rata-rata dari 56, 62, 69, dan 73 adalah ....",
    opt: ["63","64","65","66","67"],
    a: 2,
    pembahasan: "<b>Konsep Dasar Matematika:</b> Rata-rata adalah jumlah seluruh data dibagi banyaknya data.<br><br><b>Cara Cepat SKD (< 20 detik):</b> Uji titik tengah <b>65</b> dengan menghitung selisih tiap data terhadap 65: (56 − 65) + (62 − 65) + (69 − 65) + (73 − 65) = −9 − 3 + 4 + 8 = <b>0</b>. Karena total selisih 0, rata-ratanya tepat <b>65</b>.<br><br><b>Langkah Pengerjaan Lengkap:</b> (56 + 62 + 69 + 73) ÷ 4 = 260 ÷ 4 = <b>65</b>.<br><br><b>Pertimbangan Jika Soal Berubah Bentuk:</b> Jika ada satu angka yang disembunyikan (x), kalikan rata-rata dengan 4 terlebih dahulu lalu kurangkan dengan tiga angka yang diketahui."
  },
  { // No 2
    sub: "Numerik (Berhitung)", sub2: "",
    q: "Nilai dari (3/4 × 160) + (25% × 84) adalah ....",
    opt: ["139","140","141","142","144"],
    a: 2,
    pembahasan: "<b>Konsep Dasar Matematika:</b> Pecahan dan persentase sama-sama menyatakan bagian dari keseluruhan; ubah persen istimewa (25% = 1/4) menjadi pecahan sederhana sebelum mengalikan.<br><br><b>Cara Cepat SKD (< 20 detik):</b> 3/4 × 160 = 3 × 40 = <b>120</b>; 25% × 84 = 1/4 × 84 = <b>21</b>. Jumlah = 120 + 21 = <b>141</b>.<br><br><b>Langkah Pengerjaan Lengkap:</b> (3/4 × 160) + (25/100 × 84) = 120 + 21 = <b>141</b>.<br><br><b>Pertimbangan Jika Soal Berubah Bentuk:</b> Jika tanda di tengah diubah menjadi pengurangan (−) atau pembagian (÷), tetap selesaikan nilai di dalam masing-masing kurung terlebih dahulu."
  },
  { // No 3
    sub: "Numerik (Berhitung)", sub2: "",
    q: "Biaya langganan bulanan turun dari Rp250.000 menjadi Rp210.000. Persentase penurunannya adalah ....",
    opt: ["12%","14%","15%","16%","18%"],
    a: 3,
    pembahasan: "<b>Konsep Dasar Matematika:</b> Persentase penurunan dihitung dari selisih nilai dibagi <b>nilai awal</b> (sebelum turun), dikali 100%.<br><br><b>Cara Cepat SKD (< 20 detik):</b> Coret nol yang sama: turun dari 25 ke 21 (selisih <b>4</b>). Karena penyebutnya 25, kalikan 4 untuk jadi per seratus: 4 × 4 = <b>16%</b>.<br><br><b>Langkah Pengerjaan Lengkap:</b> Selisih = 250.000 − 210.000 = 40.000. Persentase = (40.000 ÷ 250.000) × 100% = (4 ÷ 25) × 100% = <b>16%</b>.<br><br><b>Pertimbangan Jika Soal Berubah Bentuk:</b> Jika ditanya persentase kenaikan kembali dari Rp210.000 ke Rp250.000, penyebut berubah menjadi 210.000 (40/210 ≈ 19,05%)."
  },
  { // No 4
    sub: "Numerik (Berhitung)", sub2: "Kesetaraan",
    q: "Pasangan perkalian yang menunjukkan nilai yang sama adalah ....",
    opt: ["120 × 65 sama dengan 150 × 54","175 × 48 sama dengan 140 × 60","125 × 72 sama dengan 150 × 58","135 × 44 sama dengan 110 × 52","180 × 35 sama dengan 140 × 42"],
    a: 1,
    pembahasan: "<b>Konsep Dasar Matematika:</b> Pada perkalian a × b, hasil tetap sama apabila satu faktor dikalikan faktor k dan faktor lainnya dibagi k.<br><br><b>Cara Cepat SKD (< 25 detik):</b> Bandingkan faktor: 175 ÷ 140 = <b>5/4</b>, sedangkan 60 ÷ 48 = <b>5/4</b>. Karena faktor pengali dan pembaginya seimbang (5/4), nilainya pasti sama (= 8.400).<br><br><b>Langkah Pengerjaan Lengkap:</b> 175 × 48 = (175 × 4/5) × (48 × 5/4) = 140 × 60 = <b>8.400</b>.<br><br><b>Pertimbangan Jika Soal Berubah Bentuk:</b> Jika operasinya pembagian (a ÷ b), kesetaraan tercapai bila kedua bilangan dikali atau dibagi angka yang sama secara searah."
  },
  { // No 5
    sub: "Numerik (Deret Angka)", sub2: "",
    q: "Tentukan angka berikutnya: 9, 14, 21, 30, 41, ....",
    opt: ["52","53","54","55","56"],
    a: 2,
    pembahasan: "<b>Konsep Dasar Matematika:</b> Deret aritmetika bertingkat memiliki selisih antar suku yang naik secara konstan.<br><br><b>Cara Cepat SKD (< 15 detik):</b> Hitung selisihnya: +5, +7, +9, +11 → berikutnya pasti +13 → 41 + 13 = <b>54</b>.<br><br><b>Langkah Pengerjaan Lengkap:</b> Suku ke-6 = 41 + (11 + 2) = <b>54</b>.<br><br><b>Pertimbangan Jika Soal Berubah Bentuk:</b> Jika selisih ganjil dimulai dari +3 (2, 5, 10, 17, 26), deret tersebut mengikuti rumus kuadrat n² + 1."
  },
  { // No 6
    sub: "Numerik (Deret Angka)", sub2: "",
    q: "Tentukan angka berikutnya: 12, 30, 17, 26, 22, 22, 27, ....",
    opt: ["16","18","20","31","32"],
    a: 1,
    pembahasan: "<b>Konsep Dasar Matematika:</b> Deret dua larik memisahkan barisan menjadi pola suku ganjil dan pola suku genap secara berselang-seling.<br><br><b>Cara Cepat SKD (< 15 detik):</b> Suku yang ditanya adalah posisi ke-8 (genap). Cek larik genap saja: 30, 26, 22, ... (selalu −4) → 22 − 4 = <b>18</b>.<br><br><b>Langkah Pengerjaan Lengkap:</b> Larik ganjil: 12, 17, 22, 27 (+5). Larik genap: 30, 26, 22, <b>18</b> (−4).<br><br><b>Pertimbangan Jika Soal Berubah Bentuk:</b> Jika tanda tanya berada di posisi ke-9, maka Anda harus mengikuti larik ganjil (27 + 5 = 32)."
  },
  { // No 7
    sub: "Numerik (Deret Angka)", sub2: "",
    q: "Tentukan angka berikutnya: 2, 5, 14, 41, 122, ....",
    opt: ["363","364","365","366","367"],
    a: 2,
    pembahasan: "<b>Konsep Dasar Matematika:</b> Deret geometri modifikasi (×3 − 1) menghasilkan lonjakan mendekati tiga kali lipat tiap langkah.<br><br><b>Cara Cepat SKD (< 15 detik):</b> Cek rasio cepat: 2×3−1 = 5, 5×3−1 = 14, 14×3−1 = 41, 41×3−1 = 122 → 122×3 − 1 = 366 − 1 = <b>365</b>.<br><br><b>Langkah Pengerjaan Lengkap:</b> Suku ke-6 = (122 × 3) − 1 = <b>365</b>.<br><br><b>Pertimbangan Jika Soal Berubah Bentuk:</b> Bisa juga dilihat sebagai selisih pangkat tiga (+3, +9, +27, +81, +243)."
  },
  { // No 8
    sub: "Numerik (Deret Angka)", sub2: "",
    q: "Tentukan angka berikutnya: 3, 6, 9, 15, 24, 39, ....",
    opt: ["54","60","63","66","72"],
    a: 2,
    pembahasan: "<b>Konsep Dasar Matematika:</b> Deret Fibonacci membentuk suku baru dengan menjumlahkan dua suku tepat sebelumnya.<br><br><b>Cara Cepat SKD (< 15 detik):</b> 3 + 6 = 9, 6 + 9 = 15, 9 + 15 = 24, 15 + 24 = 39 → langsung jumlahkan 24 + 39 = <b>63</b>.<br><br><b>Langkah Pengerjaan Lengkap:</b> U₇ = U₅ + U₆ = 24 + 39 = <b>63</b>.<br><br><b>Pertimbangan Jika Soal Berubah Bentuk:</b> Jika suku selanjutnya adalah jumlah dua suku ditambah konstanta (misal +1), uji minimal tiga suku berurutan untuk memastikan konsistensinya."
  },
  { // No 9
    sub: "Numerik (Deret Angka)", sub2: "Pola Bilangan Tabel",
    q: "Perhatikan tabel dua kolom berikut. Berapakah jumlah nilai Kolom A dan Kolom B pada baris ke-7?<table style=\"border-collapse:collapse;margin:8px 0;\"><tr><th style=\"border:1px solid #888;padding:4px 12px;\">Baris</th><th style=\"border:1px solid #888;padding:4px 12px;\">Kolom A</th><th style=\"border:1px solid #888;padding:4px 12px;\">Kolom B</th></tr><tr><td style=\"border:1px solid #888;padding:4px 12px;text-align:center;\">1</td><td style=\"border:1px solid #888;padding:4px 12px;text-align:center;\">5</td><td style=\"border:1px solid #888;padding:4px 12px;text-align:center;\">8</td></tr><tr><td style=\"border:1px solid #888;padding:4px 12px;text-align:center;\">2</td><td style=\"border:1px solid #888;padding:4px 12px;text-align:center;\">8</td><td style=\"border:1px solid #888;padding:4px 12px;text-align:center;\">14</td></tr><tr><td style=\"border:1px solid #888;padding:4px 12px;text-align:center;\">3</td><td style=\"border:1px solid #888;padding:4px 12px;text-align:center;\">11</td><td style=\"border:1px solid #888;padding:4px 12px;text-align:center;\">20</td></tr><tr><td style=\"border:1px solid #888;padding:4px 12px;text-align:center;\">4</td><td style=\"border:1px solid #888;padding:4px 12px;text-align:center;\">14</td><td style=\"border:1px solid #888;padding:4px 12px;text-align:center;\">26</td></tr><tr><td style=\"border:1px solid #888;padding:4px 12px;text-align:center;\">5</td><td style=\"border:1px solid #888;padding:4px 12px;text-align:center;\">17</td><td style=\"border:1px solid #888;padding:4px 12px;text-align:center;\">32</td></tr></table>",
    opt: ["58","64","67","70","76"],
    a: 2,
    pembahasan: "<b>Konsep Dasar Matematika:</b> Setiap kolom pada tabel dapat dijumlahkan per baris sehingga membentuk barisan aritmetika tunggal.<br><br><b>Cara Cepat SKD (< 20 detik):</b> Jumlah (A + B) pada Baris 1 = 5 + 8 = 13; Baris 2 = 8 + 14 = 22 (selisih +9). Baris ke-7 = 13 + (6 × 9) = 13 + 54 = <b>67</b>.<br><br><b>Langkah Pengerjaan Lengkap:</b> Kolom A (+3) baris 7 = 23. Kolom B (+6) baris 7 = 44. Jumlah = 23 + 44 = <b>67</b>.<br><br><b>Pertimbangan Jika Soal Berubah Bentuk:</b> Jika yang ditanya <b>selisih (B − A)</b> pada baris ke-7, selisihnya naik +3 tiap baris (3, 6, 9, ...), sehingga baris ke-7 bernilai 21."
  },
  { // No 10
    sub: "Numerik (Deret Angka)", sub2: "Matriks Deret",
    q: "Perhatikan tabel berikut. Angka yang tepat untuk menggantikan tanda tanya (?) adalah ....<table style=\"border-collapse:collapse;margin:8px 0;\"><tr><td style=\"border:1px solid #888;padding:4px 12px;text-align:center;\">4</td><td style=\"border:1px solid #888;padding:4px 12px;text-align:center;\">6</td><td style=\"border:1px solid #888;padding:4px 12px;text-align:center;\">8</td><td style=\"border:1px solid #888;padding:4px 12px;text-align:center;\">10</td></tr><tr><td style=\"border:1px solid #888;padding:4px 12px;text-align:center;\">3</td><td style=\"border:1px solid #888;padding:4px 12px;text-align:center;\">5</td><td style=\"border:1px solid #888;padding:4px 12px;text-align:center;\">7</td><td style=\"border:1px solid #888;padding:4px 12px;text-align:center;\">9</td></tr><tr><td style=\"border:1px solid #888;padding:4px 12px;text-align:center;\">10</td><td style=\"border:1px solid #888;padding:4px 12px;text-align:center;\">28</td><td style=\"border:1px solid #888;padding:4px 12px;text-align:center;\">54</td><td style=\"border:1px solid #888;padding:4px 12px;text-align:center;\">?</td></tr></table>",
    opt: ["84","86","88","90","92"],
    a: 2,
    pembahasan: "<b>Konsep Dasar Matematika:</b> Nilai pada baris terbawah tabel 3 baris umumnya berasal dari perkalian atau penjumlahan dua baris di atasnya.<br><br><b>Cara Cepat SKD (< 20 detik):</b> Uji Kolom 1: (4 × 3) − 2 = 10. Uji Kolom 2: (6 × 5) − 2 = 28. Uji Kolom 3: (8 × 7) − 2 = 54. Cocok! Kolom 4: (10 × 9) − 2 = <b>88</b>.<br><br><b>Langkah Pengerjaan Lengkap:</b> Pola: (Baris 1 × Baris 2) − 2 = Baris 3 → (10 × 9) − 2 = 90 − 2 = <b>88</b>.<br><br><b>Pertimbangan Jika Soal Berubah Bentuk:</b> Jika angka Baris 3 tidak cukup besar untuk perkalian, periksa pola penjumlahan atau kuadrat selisih kedua baris atas."
  },
  { // No 11
    sub: "Numerik (Perbandingan Kuantitatif)", sub2: "",
    q: "Diketahui P = 3/8 + 0,25 dan Q = 62,5%. Hubungan yang benar antara P dan Q adalah ....",
    opt: ["P > Q","P < Q","P = Q","P = 2Q","Hubungan tidak dapat ditentukan"],
    a: 2,
    pembahasan: "<b>Konsep Dasar Matematika:</b> Samakan bentuk pecahan dan persen ke desimal agar perbandingan langsung terlihat.<br><br><b>Cara Cepat SKD (< 15 detik):</b> Ingat 3/8 = 0,375 dan 0,25 = 0,250. Dijumlahkan menjadi <b>0,625</b> = 62,5%. Jadi <b>P = Q</b>.<br><br><b>Langkah Pengerjaan Lengkap:</b> P = 0,375 + 0,25 = 0,625; Q = 62,5% = 0,625 → <b>P = Q</b>.<br><br><b>Pertimbangan Jika Soal Berubah Bentuk:</b> Jika P dikurangi (3/8 − 0,25 = 0,125), maka P < Q."
  },
  { // No 12
    sub: "Numerik (Perbandingan Kuantitatif)", sub2: "",
    q: "Diketahui x < 4, P = 2x + 5, dan Q = x + 9. Hubungan yang selalu benar adalah ....",
    opt: ["P > Q","P < Q","P = Q","P = 2Q","Hubungan tidak dapat ditentukan"],
    a: 1,
    pembahasan: "<b>Konsep Dasar Matematika:</b> Bandingkan dua bentuk aljabar dengan menghitung selisih (P − Q) lalu menguji tandanya pada rentang syarat yang diberikan.<br><br><b>Cara Cepat SKD (< 15 detik):</b> P − Q = (2x + 5) − (x + 9) = <b>x − 4</b>. Karena x < 4, maka x − 4 pasti negatif (< 0), sehingga <b>P < Q</b>.<br><br><b>Langkah Pengerjaan Lengkap:</b> Uji x = 0: P = 5, Q = 9 (P < Q). Secara aljabar P − Q = x − 4 < 0 untuk semua x < 4.<br><br><b>Pertimbangan Jika Soal Berubah Bentuk:</b> Jika syarat berubah menjadi <b>x ≤ 4</b>, maka untuk x = 4 didapat P = Q, sehingga jawabannya menjadi \"Hubungan tidak dapat ditentukan\"."
  },
  { // No 13
    sub: "Numerik (Perbandingan Kuantitatif)", sub2: "",
    q: "Diketahui P = 4/5, Q = 0,78, dan R = 7/9. Urutan dari terkecil ke terbesar adalah ....",
    opt: ["Q < R < P","R < P < Q","R < Q < P","P < Q < R","Q < P < R"],
    a: 2,
    pembahasan: "<b>Konsep Dasar Matematika:</b> Pecahan biasa dengan penyebut berbeda paling cepat dibandingkan dengan mengubahnya ke desimal 3 angka di belakang koma.<br><br><b>Cara Cepat SKD (< 20 detik):</b> P = 4/5 = <b>0,800</b>; Q = <b>0,780</b>; R = 7/9 = <b>0,777...</b>. Dari terkecil ke terbesar: <b>R < Q < P</b>.<br><br><b>Langkah Pengerjaan Lengkap:</b> 0,777... < 0,780 < 0,800 → <b>R < Q < P</b>.<br><br><b>Pertimbangan Jika Soal Berubah Bentuk:</b> Perhatikan kata kunci <b>\"terkecil ke terbesar\"</b> vs <b>\"terbesar ke terkecil\"</b> agar tidak terbalik memilih opsi."
  },
  { // No 14
    sub: "Numerik (Perbandingan Kuantitatif)", sub2: "Kecukupan Data",
    q: "Berapakah usia Rina sekarang?<br>Putuskan apakah pernyataan (1) dan (2) berikut cukup untuk menjawab pertanyaan tersebut.<br>(1) Tiga tahun lagi usia Rina dua kali usia adiknya sekarang.<br>(2) Rina lebih tua 7 tahun dari adiknya.",
    opt: ["Pernyataan (1) saja cukup untuk menjawab pertanyaan, tetapi pernyataan (2) saja tidak cukup.","Pernyataan (2) saja cukup untuk menjawab pertanyaan, tetapi pernyataan (1) saja tidak cukup.","Dua pernyataan bersama-sama cukup untuk menjawab pertanyaan, tetapi satu pernyataan saja tidak cukup.","Pernyataan (1) saja cukup untuk menjawab pertanyaan dan pernyataan (2) saja cukup.","Pernyataan (1) dan pernyataan (2) tidak cukup untuk menjawab pertanyaan."],
    a: 2,
    pembahasan: "<b>Konsep Dasar Matematika:</b> Untuk menemukan nilai dua variabel yang tidak diketahui (usia Rina dan adiknya), dibutuhkan dua persamaan linier yang independen.<br><br><b>Cara Cepat SKD (< 25 detik):</b> Pernyataan (1): R + 3 = 2A (2 variabel, tidak cukup). Pernyataan (2): R − A = 7 (2 variabel, tidak cukup). Digabung: A + 7 + 3 = 2A → A = 10, R = 17. Keduanya bersama-sama cukup (<b>C</b>).<br><br><b>Langkah Pengerjaan Lengkap:</b> Dari (1) & (2): R = A + 7, substitusi ke R + 3 = 2A menghasilkan (A + 7) + 3 = 2A → A = 10 tahun dan R = <b>17 tahun</b>.<br><br><b>Pertimbangan Jika Soal Berubah Bentuk:</b> Jika pernyataan (2) hanya berbunyi \"Selisih usia mereka 7 tahun\" tanpa menyebut siapa yang lebih tua, tetap cek apakah kasus sebaliknya menghasilkan usia negatif (−11 tahun, tidak mungkin), sehingga jawabannya tetap C."
  },
  { // No 15
    sub: "Numerik (Soal Cerita)", sub2: "",
    q: "Perbandingan uang tabungan Dika dan Sari adalah 5 : 7. Jika selisih tabungan mereka adalah Rp180.000, jumlah tabungan Dika dan Sari seluruhnya adalah ....",
    opt: ["Rp900.000","Rp960.000","Rp1.080.000","Rp1.120.000","Rp1.200.000"],
    a: 2,
    pembahasan: "<b>Konsep Dasar Matematika:</b> Setiap angka pada rasio merepresentasikan jumlah bagian yang sama besar; selisih nilai dibagi selisih angka rasio menghasilkan nilai 1 bagian.<br><br><b>Cara Cepat SKD (< 20 detik):</b> Selisih rasio = 7 − 5 = 2 bagian = 180.000 → 1 bagian = 90.000. Total = (5 + 7) bagian = 12 × 90.000 = <b>Rp1.080.000</b>.<br><br><b>Langkah Pengerjaan Lengkap:</b> Jumlah = (12/2) × Rp180.000 = 6 × Rp180.000 = <b>Rp1.080.000</b>.<br><br><b>Pertimbangan Jika Soal Berubah Bentuk:</b> Jika yang diketahui adalah <b>jumlah</b> tabungan (bukan selisih), pembaginya menjadi jumlah rasio (5 + 7 = 12)."
  },
  { // No 16
    sub: "Numerik (Soal Cerita)", sub2: "",
    q: "Sebanyak 18 pekerja dapat menyelesaikan pembangunan posko dalam 20 hari. Jika pembangunan tersebut harus selesai dalam 12 hari, banyak pekerja tambahan yang dibutuhkan adalah ....",
    opt: ["10 orang","12 orang","15 orang","18 orang","30 orang"],
    a: 1,
    pembahasan: "<b>Konsep Dasar Matematika:</b> Jumlah pekerja dan waktu pengerjaan berbanding terbalik: Pekerja₁ × Hari₁ = Pekerja₂ × Hari₂.<br><br><b>Cara Cepat SKD (< 20 detik):</b> Total beban = 18 × 20 = 360 orang-hari. Untuk 12 hari, butuh 360 ÷ 12 = 30 orang. Tambahan = 30 − 18 = <b>12 orang</b>.<br><br><b>Langkah Pengerjaan Lengkap:</b> P₂ = (18 × 20) ÷ 12 = 30 orang. Tambahan = 30 − 18 = <b>12 orang</b>.<br><br><b>Pertimbangan Jika Soal Berubah Bentuk:</b> Bedakan pertanyaan <b>\"pekerja tambahan\"</b> (12 orang) dengan <b>\"total pekerja yang diperlukan\"</b> (30 orang)."
  },
  { // No 17
    sub: "Numerik (Soal Cerita)", sub2: "",
    q: "Pengendara motor A berangkat pukul 08.00 dengan kecepatan 50 km/jam. Satu jam kemudian, pengendara B berangkat dari tempat dan rute yang sama untuk menyusul A dengan kecepatan 75 km/jam. Pada pukul berapakah B berhasil menyusul A?",
    opt: ["10.30","10.45","11.00","11.15","11.30"],
    a: 2,
    pembahasan: "<b>Konsep Dasar Matematika:</b> Pada gerak searah (susul-menyusul), jarak ketertinggalan awal ditutup oleh <b>selisih</b> kecepatan kedua pengendara.<br><br><b>Cara Cepat SKD (< 20 detik):</b> Pukul 09.00, A sudah unggul 1 jam × 50 km/jam = 50 km. Selisih kecepatan = 75 − 50 = 25 km/jam. Waktu susul = 50 ÷ 25 = 2 jam setelah 09.00 = <b>11.00</b>.<br><br><b>Langkah Pengerjaan Lengkap:</b> t = Jarak awal ÷ (V_B − V_A) = 50 ÷ 25 = 2 jam → 09.00 + 02.00 = <b>11.00</b>.<br><br><b>Pertimbangan Jika Soal Berubah Bentuk:</b> Jika keduanya bergerak <b>berlawanan arah</b> (berpapasan), gunakan <b>jumlah</b> kecepatan (50 + 75 = 125 km/jam) untuk membagi sisa jarak."
  },
  { // No 18
    sub: "Numerik (Soal Cerita)", sub2: "",
    q: "Seorang pedagang membeli 4 karung gula dengan bruto masing-masing 50 kg dan tara 2%. Jika gula tersebut dibeli seharga Rp14.000 per kg neto, total biaya yang harus dibayar pedagang adalah ....",
    opt: ["Rp2.688.000","Rp2.720.000","Rp2.744.000","Rp2.780.000","Rp2.800.000"],
    a: 2,
    pembahasan: "<b>Konsep Dasar Matematika:</b> Bruto adalah berat kotor (isi + kemasan), Tara adalah berat kemasan, dan Neto adalah berat bersih (Bruto − Tara).<br><br><b>Cara Cepat SKD (< 25 detik):</b> Bruto total = 4 × 50 = 200 kg. Tara = 2% × 200 = 4 kg → Neto = 196 kg. Kalikan dengan Rp14.000 memakai sifat distributif: (200 − 4) × 14.000 = 2.800.000 − 56.000 = <b>Rp2.744.000</b>.<br><br><b>Langkah Pengerjaan Lengkap:</b> Neto per karung = 50 − (2% × 50) = 49 kg. Total neto = 4 × 49 = 196 kg. Total biaya = 196 × Rp14.000 = <b>Rp2.744.000</b>.<br><br><b>Pertimbangan Jika Soal Berubah Bentuk:</b> Jika soal menanyakan <b>harga jual per kg</b> agar untung 10%, tambahkan 10% dari Rp14.000 (= Rp15.400/kg)."
  },
  { // No 19
    sub: "Numerik (Soal Cerita)", sub2: "",
    q: "Sebuah tangki berisi 1,5 m³ air. Sebanyak 450 liter air digunakan untuk menyiram tanaman, lalu sisa air dimasukkan ke dalam jerigen berkapasitas masing-masing 30 liter. Banyak jerigen yang terisi penuh adalah ....",
    opt: ["30 jerigen","32 jerigen","35 jerigen","38 jerigen","40 jerigen"],
    a: 2,
    pembahasan: "<b>Konsep Dasar Matematika:</b> Samakan satuan volume terlebih dahulu menggunakan konversi baku: 1 m³ = 1.000 dm³ = 1.000 liter.<br><br><b>Cara Cepat SKD (< 20 detik):</b> 1,5 m³ = 1.500 liter. Sisa = 1.500 − 450 = 1.050 liter. Bagi 30: coret satu nol → 105 ÷ 3 = <b>35 jerigen</b>.<br><br><b>Langkah Pengerjaan Lengkap:</b> Banyak jerigen = (1.500 − 450) ÷ 30 = 1.050 ÷ 30 = <b>35 jerigen</b>.<br><br><b>Pertimbangan Jika Soal Berubah Bentuk:</b> Jika volume awal dinyatakan dalam cm³, ingat bahwa 1 liter = 1.000 cm³ (dibagi 1.000)."
  },
  { // No 20
    sub: "Numerik (Soal Cerita)", sub2: "Kombinasi Optimal",
    q: "Sebuah panitia festival akan memesan nasi kotak dari tiga jenis paket katering untuk peserta. Kapasitas porsi dan harga tiap paket ditunjukkan pada tabel berikut.<table style=\"border-collapse:collapse;margin:8px 0;\"><tr><th style=\"border:1px solid #888;padding:4px 12px;\">Jenis Paket</th><th style=\"border:1px solid #888;padding:4px 12px;\">Kapasitas</th><th style=\"border:1px solid #888;padding:4px 12px;\">Harga Paket</th></tr><tr><td style=\"border:1px solid #888;padding:4px 12px;text-align:center;\">Paket S</td><td style=\"border:1px solid #888;padding:4px 12px;text-align:center;\">25 porsi</td><td style=\"border:1px solid #888;padding:4px 12px;text-align:center;\">Rp650.000</td></tr><tr><td style=\"border:1px solid #888;padding:4px 12px;text-align:center;\">Paket M</td><td style=\"border:1px solid #888;padding:4px 12px;text-align:center;\">40 porsi</td><td style=\"border:1px solid #888;padding:4px 12px;text-align:center;\">Rp960.000</td></tr><tr><td style=\"border:1px solid #888;padding:4px 12px;text-align:center;\">Paket L</td><td style=\"border:1px solid #888;padding:4px 12px;text-align:center;\">60 porsi</td><td style=\"border:1px solid #888;padding:4px 12px;text-align:center;\">Rp1.500.000</td></tr></table><b>Pernyataan:</b><br>1. Jumlah peserta festival adalah 185 orang.<br>2. Setiap peserta wajib mendapatkan tepat satu porsi nasi kotak.<br>3. Setiap paket yang dipesan bersifat utuh sesuai kapasitas porsinya (tidak ada sisa porsi).<br>4. Panitia ingin mengeluarkan biaya pemesanan seminimal mungkin.<br>Berdasarkan informasi tersebut, kombinasi paket yang paling hemat adalah ....",
    opt: ["3 Paket L dan 1 Paket S","2 Paket L, 1 Paket M, dan 1 Paket S","4 Paket M dan 1 Paket S","1 Paket L, 2 Paket M, dan 2 Paket S","1 Paket L dan 5 Paket S"],
    a: 2,
    pembahasan: "<b>Konsep Dasar Matematika:</b> Optimasi biaya dengan kapasitas penuh mencari kombinasi yang memenuhi dua syarat: total kapasitas <b>tepat sama</b> dengan target (tanpa sisa), dan memaksimalkan paket dengan <b>harga per satuan paling murah</b>.<br><br><b>Cara Cepat SKD (< 40 detik):</b><br>1) Hitung harga per porsi: Paket S = 650rb ÷ 25 = <b>26.000</b>; Paket M = 960rb ÷ 40 = <b>24.000 (termurah)</b>; Paket L = 1.500rb ÷ 60 = <b>25.000</b>.<br>2) Filter kapasitas tepat <b>185</b>: Opsi A (180 + 25 = 205) dan Opsi D (60 + 80 + 50 = 190) langsung <b>gugur</b>.<br>3) Di antara opsi yang pas 185 (B, C, dan E), <b>Opsi C</b> memakai Paket M (termurah) paling banyak (4 paket), sehingga otomatis paling hemat (<b>Rp4.490.000</b>).<br><br><b>Langkah Pengerjaan Lengkap:</b><br>• Opsi A (3L + 1S): 180 + 25 = 205 porsi (gagal, ada sisa 20 porsi).<br>• Opsi B (2L + 1M + 1S): 120 + 40 + 25 = 185 → Biaya = 3.000.000 + 960.000 + 650.000 = Rp4.610.000.<br>• <b>Opsi C (4M + 1S): 160 + 25 = 185 → Biaya = 4(960.000) + 650.000 = 3.840.000 + 650.000 = Rp4.490.000 (Termurah).</b><br>• Opsi D (1L + 2M + 2S): 60 + 80 + 50 = 190 porsi (gagal, ada sisa 5 porsi).<br>• Opsi E (1L + 5S): 60 + 125 = 185 → Biaya = 1.500.000 + 3.250.000 = Rp4.750.000.<br><br><b>Pertimbangan Jika Soal Berubah Bentuk:</b> Jika syarat \"tidak ada sisa porsi\" dihapus, Opsi A (Rp5.150.000) dan Opsi D (Rp4.720.000) tetap kalah dari Opsi C; namun bila target peserta berubah menjadi 180 orang, 3 Paket L (Rp4.500.000) menjadi satu-satunya kombinasi kelipatan 60 yang pas tanpa sisa."
  }
  ],
  tkp: []
};
// Pendaftaran ke aplikasi (jangan dihapus)
(window.TRYOUT_REG = window.TRYOUT_REG || {})[tryoutTIU.no] = tryoutTIU;
