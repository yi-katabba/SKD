// TryOut-TIU2.js - Try Out TIU 2 (khusus TIU Numerik, 110 soal, TANPA BATAS WAKTU).
// Sumber: "TIU Numerik SKD 2026 - 110 Soal Runtun Per Materi" + "Kunci dan Pembahasan Lengkap 110 Soal TIU Numerik 2026".
// Catatan: tanpaWaktu:true -> tidak ada timer/hitung mundur; peserta bebas mengerjakan sampai selesai (tetap hanya sekali kerja).
// Koreksi data sumber: soal no. 50 baris "Urutan ke-13" semula tertulis 51, diperbaiki jadi 55 (pola Un = 4n + 3, kunci tetap E = 63).
var tryoutTIU2 = {
  no: 102,
  nama: "Try Out TIU 2",
  label: "TIU",
  tanpaWaktu: true,
  passing: { TIU: 252 },   // setara proporsi passing grade TIU 80/175 untuk 110 soal (maks. 550)
  urut: 3,
  twk: [],
  tiu: [
  { // No 1
    sub: "Numerik (Berhitung)", sub2: "",
    q: "Rata-rata dari 68, 72, 75, dan 85 adalah ....",
    opt: ["75", "74", "76", "72", "73"],
    a: 0,
    pembahasan: "<b>Konsep Matematika Dasar:</b> Rata-rata (mean) adalah jumlah seluruh nilai dibagi dengan banyaknya data.<br><br><b>Langkah Pengerjaan:</b><br>1) Jumlahkan seluruh data: 68 + 72 + 75 + 85 = 300.<br>2) Bagi dengan banyak data (4 bilangan): 300 ÷ 4 = 75."
  },
  { // No 2
    sub: "Numerik (Berhitung)", sub2: "",
    q: "Dua perlima dari sejumlah uang adalah Rp60.000. Jumlah uang tersebut adalah ....",
    opt: ["Rp150.000", "Rp160.000", "Rp120.000", "Rp180.000", "Rp135.000"],
    a: 0,
    pembahasan: "<b>Konsep Matematika Dasar:</b> Pecahan dari suatu nilai: jika sebagian pecahan (a/b) dari suatu jumlah bernilai N, maka jumlah totalnya = N × (b/a).<br><br><b>Langkah Pengerjaan:</b><br>1) Diketahui 2/5 × Uang = Rp60.000.<br>2) Uang = Rp60.000 × 5/2 = Rp30.000 × 5 = Rp150.000."
  },
  { // No 3
    sub: "Numerik (Berhitung)", sub2: "",
    q: "Bentuk persentase dari 0,125 adalah ....",
    opt: ["8%", "12,5%", "10,5%", "125%", "1,25%"],
    a: 1,
    pembahasan: "<b>Konsep Matematika Dasar:</b> Mengubah bilangan desimal ke persentase dilakukan dengan mengalikan bilangan tersebut dengan 100% (menggeser koma 2 langkah ke kanan).<br><br><b>Langkah Pengerjaan:</b><br>1) 0,125 × 100% = 12,5%."
  },
  { // No 4
    sub: "Numerik (Berhitung)", sub2: "",
    q: "Hasil dari (125 × 8) − (36 × 5) adalah ....",
    opt: ["860", "800", "780", "840", "820"],
    a: 4,
    pembahasan: "<b>Konsep Matematika Dasar:</b> Aturan urutan operasi (KABATAKU): kerjakan operasi di dalam tanda kurung dan perkalian terlebih dahulu sebelum pengurangan.<br><br><b>Langkah Pengerjaan:</b><br>1) Hitung kurung pertama: 125 × 8 = 1.000.<br>2) Hitung kurung kedua: 36 × 5 = 180.<br>3) Kurangkan: 1.000 − 180 = 820."
  },
  { // No 5
    sub: "Numerik (Berhitung)", sub2: "",
    q: "Hasil dari 1,2 + 0,35 + 2,075 adalah ....",
    opt: ["3,625", "3,525", "3,725", "3,575", "3,675"],
    a: 0,
    pembahasan: "<b>Konsep Matematika Dasar:</b> Penjumlahan bilangan desimal: sejajarkan tanda koma secara vertikal sebelum menjumlahkan.<br><br><b>Langkah Pengerjaan:</b><br>1) Samakan jumlah angka di belakang koma: 1,200 + 0,350 + 2,075.<br>2) Jumlahkan: 1,550 + 2,075 = 3,625."
  },
  { // No 6
    sub: "Numerik (Berhitung)", sub2: "",
    q: "Jika 2,5x − 7 = 18, nilai x adalah ....",
    opt: ["8", "9", "11", "12", "10"],
    a: 4,
    pembahasan: "<b>Konsep Matematika Dasar:</b> Persamaan linear satu variabel: pindahkan konstanta ke sisi lain dengan mengubah tandanya, lalu bagi dengan koefisien x.<br><br><b>Langkah Pengerjaan:</b><br>1) 2,5x − 7 = 18 → 2,5x = 18 + 7 = 25.<br>2) x = 25 ÷ 2,5 = 10."
  },
  { // No 7
    sub: "Numerik (Berhitung)", sub2: "",
    q: "Nilai dari 3 1/2 ÷ 7/8 adalah ....",
    opt: ["5", "3 1/2", "3", "4 1/2", "4"],
    a: 4,
    pembahasan: "<b>Konsep Matematika Dasar:</b> Pembagian pecahan campuran: ubah pecahan campuran menjadi pecahan biasa, lalu ubah operasi bagi menjadi kali dengan membalik pecahan kedua.<br><br><b>Langkah Pengerjaan:</b><br>1) Ubah 3 1/2 menjadi pecahan biasa: (3×2 + 1)/2 = 7/2.<br>2) Hitung: (7/2) ÷ (7/8) = (7/2) × (8/7) = 8/2 = 4."
  },
  { // No 8
    sub: "Numerik (Berhitung)", sub2: "",
    q: "Rata-rata empat nilai adalah 78. Tiga nilai di antaranya adalah 72, 80, dan 76. Nilai keempat adalah ....",
    opt: ["86", "88", "84", "80", "82"],
    a: 2,
    pembahasan: "<b>Konsep Matematika Dasar:</b> Mencari satu data yang hilang dari nilai rata-rata: Total nilai = Rata-rata × Banyak data.<br><br><b>Langkah Pengerjaan:</b><br>1) Total nilai 4 data = 78 × 4 = 312.<br>2) Jumlah 3 nilai yang diketahui = 72 + 80 + 76 = 228.<br>3) Nilai keempat = 312 − 228 = 84."
  },
  { // No 9
    sub: "Numerik (Berhitung)", sub2: "",
    q: "Sebuah nilai turun dari 800 menjadi 680. Persentase penurunannya adalah ....",
    opt: ["15%", "12%", "16%", "14%", "18%"],
    a: 0,
    pembahasan: "<b>Konsep Matematika Dasar:</b> Persentase penurunan = (Besar penurunan ÷ Nilai awal) × 100%.<br><br><b>Langkah Pengerjaan:</b><br>1) Besar penurunan = 800 − 680 = 120.<br>2) Persentase penurunan = (120 ÷ 800) × 100% = (12 ÷ 80) × 100% = 15%."
  },
  { // No 10
    sub: "Numerik (Berhitung)", sub2: "",
    q: "Jumlah bilangan bulat dari 1 sampai dengan 20 adalah ....",
    opt: ["220", "230", "210", "200", "190"],
    a: 2,
    pembahasan: "<b>Konsep Matematika Dasar:</b> Rumus jumlah deret aritmetika (deret Gauss) dari 1 sampai n: Jumlah = n × (1 + n) ÷ 2.<br><br><b>Langkah Pengerjaan:</b><br>1) Banyak bilangan (n) = 20; bilangan pertama = 1; bilangan terakhir = 20.<br>2) Jumlah = 20 × (1 + 20) ÷ 2 = 10 × 21 = 210."
  },
  { // No 11
    sub: "Numerik (Berhitung)", sub2: "",
    q: "Sebanyak 18% dari 450 adalah ....",
    opt: ["81", "78", "72", "84", "90"],
    a: 0,
    pembahasan: "<b>Konsep Matematika Dasar:</b> Menghitung persentase dari suatu bilangan: a% × b = (a/100) × b. Gunakan sifat komutatif jika lebih mudah (18% × 450 = 450% × 18).<br><br><b>Langkah Pengerjaan:</b><br>1) 18% × 450 = (18/100) × 450 = 18 × 4,5.<br>2) 18 × 4,5 = (18 × 4) + (18 × 0,5) = 72 + 9 = 81."
  },
  { // No 12
    sub: "Numerik (Berhitung)", sub2: "",
    q: "Jika 3/5 dari suatu bilangan adalah 72, bilangan tersebut adalah ....",
    opt: ["125", "110", "100", "130", "120"],
    a: 4,
    pembahasan: "<b>Konsep Matematika Dasar:</b> Mencari bilangan utuh dari nilai pecahannya: jika (a/b) × N = X, maka N = X × (b/a).<br><br><b>Langkah Pengerjaan:</b><br>1) Diketahui (3/5) × N = 72.<br>2) N = 72 × 5/3 = 24 × 5 = 120."
  },
  { // No 13
    sub: "Numerik (Berhitung)", sub2: "",
    q: "Nilai dari (5/8 × 320) − (15% × 200) adalah ....",
    opt: ["190", "180", "160", "170", "150"],
    a: 3,
    pembahasan: "<b>Konsep Matematika Dasar:</b> Operasi hitung campuran pecahan dan persen: kerjakan masing-masing bagian dalam kurung terlebih dahulu.<br><br><b>Langkah Pengerjaan:</b><br>1) Bagian pertama: (5/8) × 320 = 5 × 40 = 200.<br>2) Bagian kedua: 15% × 200 = 30.<br>3) Kurangkan: 200 − 30 = 170."
  },
  { // No 14
    sub: "Numerik (Berhitung)", sub2: "",
    q: "Rata-rata nilai 24 peserta adalah 72. Setelah satu peserta baru bergabung, rata-rata 25 peserta menjadi 73. Nilai peserta yang baru bergabung adalah ....",
    opt: ["95", "85", "90", "97", "100"],
    a: 3,
    pembahasan: "<b>Konsep Matematika Dasar:</b> Nilai data baru yang bergabung = Total nilai baru − Total nilai lama.<br><br><b>Langkah Pengerjaan:</b><br>1) Total nilai lama (24 peserta) = 24 × 72 = 1.728.<br>2) Total nilai baru (25 peserta) = 25 × 73 = 1.825.<br>3) Nilai peserta baru = 1.825 − 1.728 = 97."
  },
  { // No 15
    sub: "Numerik (Berhitung)", sub2: "",
    q: "Rata-rata lima bilangan adalah 72. Jika jumlah empat bilangan pertama 280, bilangan kelima adalah ....",
    opt: ["80", "90", "85", "75", "70"],
    a: 0,
    pembahasan: "<b>Konsep Matematika Dasar:</b> Mencari bilangan kelima dari rata-rata lima bilangan: Bilangan ke-5 = (Rata-rata × 5) − Jumlah 4 bilangan pertama.<br><br><b>Langkah Pengerjaan:</b><br>1) Jumlah 5 bilangan = 72 × 5 = 360.<br>2) Bilangan kelima = 360 − 280 = 80."
  },
  { // No 16
    sub: "Numerik (Berhitung)", sub2: "",
    q: "Hitung nilai dari 48 ÷ 6 × (5 + 3) − 7.",
    opt: ["65", "63", "57", "49", "55"],
    a: 2,
    pembahasan: "<b>Konsep Matematika Dasar:</b> Aturan prioritas operasi (KABATAKU): kerjakan tanda kurung dulu, lalu pembagian/perkalian dari kiri ke kanan, terakhir penjumlahan/pengurangan.<br><br><b>Langkah Pengerjaan:</b><br>1) Kurung: (5 + 3) = 8.<br>2) Bagi dan kali dari kiri: 48 ÷ 6 = 8, lalu 8 × 8 = 64.<br>3) Kurangkan: 64 − 7 = 57."
  },
  { // No 17
    sub: "Numerik (Berhitung)", sub2: "",
    q: "Nilai dari 3/4 + 2/5 − 1/10 adalah ....",
    opt: ["0,95", "1,15", "1,00", "1,10", "1,05"],
    a: 4,
    pembahasan: "<b>Konsep Matematika Dasar:</b> Penjumlahan dan pengurangan pecahan berbeda penyebut: samakan penyebut menggunakan KPK (atau ubah semua ke desimal).<br><br><b>Langkah Pengerjaan:</b><br>1) Ubah ke desimal: 3/4 = 0,75; 2/5 = 0,40; 1/10 = 0,10.<br>2) Hitung: 0,75 + 0,40 − 0,10 = 1,05."
  },
  { // No 18
    sub: "Numerik (Berhitung)", sub2: "",
    q: "Hasil dari 7,2 ÷ 0,06 adalah ....",
    opt: ["60", "100", "180", "120", "12"],
    a: 3,
    pembahasan: "<b>Konsep Matematika Dasar:</b> Pembagian bilangan desimal: kalikan kedua bilangan dengan 100 agar pembaginya (0,06) menjadi bilangan bulat (6).<br><br><b>Langkah Pengerjaan:</b><br>1) 7,2 ÷ 0,06 = (7,2 × 100) ÷ (0,06 × 100) = 720 ÷ 6 = 120."
  },
  { // No 19
    sub: "Numerik (Berhitung)", sub2: "Kesetaraan",
    q: "Pasangan perkalian yang menunjukkan nilai yang sama adalah ....",
    opt: ["125 × 144 sama dengan 150 × 124", "135 × 164 sama dengan 180 × 125", "168 × 125 sama dengan 140 × 150", "145 × 132 sama dengan 165 × 118", "156 × 125 sama dengan 130 × 145"],
    a: 2,
    pembahasan: "<b>Konsep Matematika Dasar:</b> Kesetaraan perkalian (A × B = C × D) berlaku jika faktor-faktor penyusun di sisi kiri sama dengan sisi kanan, hanya dikelompokkan ulang.<br><br><b>Langkah Pengerjaan:</b><br>1) Ubah 168 × 125 menggunakan kompensasi faktor: 168 = 14 × 12.<br>2) Kalikan 12 dengan 125: 12 × 125 = 1.500.<br>3) Maka 168 × 125 = 14 × 1.500 = (14 × 10) × (1.500 ÷ 10) = 140 × 150 = 21.000."
  },
  { // No 20
    sub: "Numerik (Berhitung)", sub2: "Kesetaraan",
    q: "Pasangan pembagian yang menunjukkan nilai yang sama adalah ....",
    opt: ["2.880 ÷ 36 sama dengan 3.600 ÷ 48", "4.320 ÷ 54 sama dengan 5.040 ÷ 60", "5.040 ÷ 72 sama dengan 6.300 ÷ 84", "3.780 ÷ 45 sama dengan 4.620 ÷ 55", "6.480 ÷ 81 sama dengan 7.200 ÷ 96"],
    a: 3,
    pembahasan: "<b>Konsep Matematika Dasar:</b> Kesetaraan pembagian (pecahan senilai): nilai pembagian tidak berubah jika pembilang dan penyebut dikali atau dibagi dengan bilangan yang sama.<br><br><b>Langkah Pengerjaan:</b><br>1) Cek opsi D: 3.780 ÷ 45. Karena 45 = 5 × 9 dan 3.780 = 420 × 9, hasilnya = 420 ÷ 5 = 84.<br>2) Cek pasangan kanannya: 4.620 ÷ 55. Karena 55 = 5 × 11 dan 4.620 = 420 × 11, hasilnya = 420 ÷ 5 = 84.<br>3) Kedua sisi sama-sama bernilai 84."
  },
  { // No 21
    sub: "Numerik (Berhitung)", sub2: "Kesetaraan",
    q: "Pasangan operasi hitung yang menunjukkan nilai yang sama adalah ....",
    opt: ["(24 × 15) ÷ 12 sama dengan (36 × 10) ÷ 18", "(35 × 16) ÷ 14 sama dengan (45 × 12) ÷ 18", "(48 × 15) ÷ 20 sama dengan (54 × 12) ÷ 18", "(56 × 12) ÷ 16 sama dengan (63 × 10) ÷ 14", "(64 × 15) ÷ 24 sama dengan (72 × 10) ÷ 16"],
    a: 2,
    pembahasan: "<b>Konsep Matematika Dasar:</b> Kesetaraan operasi campuran: ubah bentuk pembagian menjadi pecahan lalu sederhanakan faktor atas dan bawah di kedua sisi.<br><br><b>Langkah Pengerjaan:</b><br>1) Cek opsi C kiri: (48 × 15) ÷ 20 = 48 × (15/20) = 48 × (3/4) = 12 × 3 = 36.<br>2) Cek opsi C kanan: (54 × 12) ÷ 18 = 54 × (12/18) = 54 × (2/3) = 18 × 2 = 36.<br>3) Kedua sisi sama-sama bernilai 36."
  },
  { // No 22
    sub: "Numerik (Berhitung)", sub2: "Kesetaraan",
    q: "Hasil 36 ÷ 0,6 dapat diperoleh dengan operasi yang setara, yaitu ....",
    opt: ["3,6 × 6", "36 × 0,6", "360 ÷ 6", "3,6 ÷ 6", "360 ÷ 60"],
    a: 2,
    pembahasan: "<b>Konsep Matematika Dasar:</b> Kesetaraan pembagian desimal: kalikan bilangan yang dibagi dan pembaginya dengan 10 (menggeser koma 1 langkah ke kanan) agar penyebutnya menjadi bilangan bulat.<br><br><b>Langkah Pengerjaan:</b><br>1) 36 ÷ 0,6 = (36 × 10) ÷ (0,6 × 10) = 360 ÷ 6 = 60."
  },
  { // No 23
    sub: "Numerik (Deret Angka)", sub2: "",
    q: "Tentukan angka berikutnya: 4, 9, 19, 39, 79, ....",
    opt: ["169", "161", "159", "157", "149"],
    a: 2,
    pembahasan: "<b>Konsep Matematika Dasar:</b> Deret angka adalah barisan bilangan yang memiliki aturan atau pola perubahan tetap antar suku yang berurutan.<br><br><b>Langkah Pengerjaan:</b><br>1) Hitung selisih antar suku: 9 − 4 = 5, 19 − 9 = 10, 39 − 19 = 20, 79 − 39 = 40.<br>2) Terlihat selisihnya selalu dikali 2 (+5, +10, +20, +40), atau gunakan pola ×2 + 1 (4×2+1 = 9, 9×2+1 = 19, dst.).<br>3) Suku berikutnya = 79 + 80 = 159 (atau 79 × 2 + 1 = 159)."
  },
  { // No 24
    sub: "Numerik (Deret Angka)", sub2: "",
    q: "Tentukan angka berikutnya: 2, 8, 18, 32, 50, ....",
    opt: ["72", "70", "64", "74", "68"],
    a: 0,
    pembahasan: "<b>Konsep Matematika Dasar:</b> Deret kuadrat berganda (2 × n²): setiap suku merupakan hasil kali 2 dengan bilangan kuadrat berurutan (1², 2², 3², ...).<br><br><b>Langkah Pengerjaan:</b><br>1) Cek pola: 2 = 2×1², 8 = 2×2², 18 = 2×3², 32 = 2×4², 50 = 2×5².<br>2) Suku ke-6 = 2 × 6² = 2 × 36 = 72.<br>3) Cara lain (selisih bertingkat): +6, +10, +14, +18, lalu +22 → 50 + 22 = 72."
  },
  { // No 25
    sub: "Numerik (Deret Angka)", sub2: "",
    q: "Tentukan angka berikutnya: 5, 10, 8, 16, 14, 28, 26, ...",
    opt: ["48", "52", "54", "56", "50"],
    a: 1,
    pembahasan: "<b>Konsep Matematika Dasar:</b> Deret dua operasi bergantian: aturan berubah secara selang-seling antara perkalian (×2) dan pengurangan (−2).<br><br><b>Langkah Pengerjaan:</b><br>1) Amati pola: 5 (×2) → 10 (−2) → 8 (×2) → 16 (−2) → 14 (×2) → 28 (−2) → 26.<br>2) Langkah berikutnya adalah ×2: 26 × 2 = 52."
  },
  { // No 26
    sub: "Numerik (Deret Angka)", sub2: "",
    q: "Tentukan angka berikutnya: 100, 95, 85, 70, 50, ....",
    opt: ["40", "20", "35", "30", "25"],
    a: 4,
    pembahasan: "<b>Konsep Matematika Dasar:</b> Deret pengurangan bertingkat: selisih pengurangan bertambah secara teratur di setiap langkah.<br><br><b>Langkah Pengerjaan:</b><br>1) Hitung selisih: 95 − 100 = −5, 85 − 95 = −10, 70 − 85 = −15, 50 − 70 = −20.<br>2) Pengurangan berikutnya adalah −25.<br>3) Suku berikutnya = 50 − 25 = 25."
  },
  { // No 27
    sub: "Numerik (Deret Angka)", sub2: "",
    q: "Tentukan angka berikutnya: 7, 11, 15, 19, 23, ....",
    opt: ["27", "26", "28", "29", "25"],
    a: 0,
    pembahasan: "<b>Konsep Matematika Dasar:</b> Barisan aritmetika sederhana: setiap suku bertambah dengan selisih (beda) yang konstan.<br><br><b>Langkah Pengerjaan:</b><br>1) Hitung selisih antar suku: 11 − 7 = 4, 15 − 11 = 4, 19 − 15 = 4, 23 − 19 = 4.<br>2) Suku berikutnya = 23 + 4 = 27."
  },
  { // No 28
    sub: "Numerik (Deret Angka)", sub2: "",
    q: "Tentukan angka berikutnya: 1, 8, 27, 64, ....",
    opt: ["120", "115", "100", "125", "144"],
    a: 3,
    pembahasan: "<b>Konsep Matematika Dasar:</b> Barisan bilangan kubik (pangkat tiga): setiap suku adalah hasil pangkat tiga dari bilangan asli berurutan (n³).<br><br><b>Langkah Pengerjaan:</b><br>1) Cek pola: 1³ = 1, 2³ = 8, 3³ = 27, 4³ = 64.<br>2) Suku ke-5 = 5³ = 5 × 5 × 5 = 125."
  },
  { // No 29
    sub: "Numerik (Deret Angka)", sub2: "",
    q: "Tentukan angka berikutnya: 13, 12, 10, 7, 3, ....",
    opt: ["−2", "2", "1", "0", "−3"],
    a: 0,
    pembahasan: "<b>Konsep Matematika Dasar:</b> Deret pengurangan bertingkat yang melewati angka nol hingga bilangan negatif.<br><br><b>Langkah Pengerjaan:</b><br>1) Hitung selisih: 12 − 13 = −1, 10 − 12 = −2, 7 − 10 = −3, 3 − 7 = −4.<br>2) Langkah berikutnya dikurangi 5: 3 − 5 = −2."
  },
  { // No 30
    sub: "Numerik (Deret Angka)", sub2: "",
    q: "Tentukan angka berikutnya: 4, 6, 12, 14, 28, 30, 60, ...",
    opt: ["64", "62", "61", "63", "60"],
    a: 1,
    pembahasan: "<b>Konsep Matematika Dasar:</b> Deret dua operasi bergantian: pola +2 lalu ×2 secara berulang.<br><br><b>Langkah Pengerjaan:</b><br>1) Cek pola: 4 (+2) → 6 (×2) → 12 (+2) → 14 (×2) → 28 (+2) → 30 (×2) → 60.<br>2) Setelah ×2, operasi berikutnya adalah +2: 60 + 2 = 62."
  },
  { // No 31
    sub: "Numerik (Deret Angka)", sub2: "",
    q: "Tentukan angka berikutnya: 4, 7, 13, 22, 34, ....",
    opt: ["46", "48", "49", "47", "50"],
    a: 2,
    pembahasan: "<b>Konsep Matematika Dasar:</b> Deret aritmetika bertingkat: selisih antar suku membentuk barisan bilangan kelipatan 3.<br><br><b>Langkah Pengerjaan:</b><br>1) Hitung selisih: 7 − 4 = 3, 13 − 7 = 6, 22 − 13 = 9, 34 − 22 = 12.<br>2) Selisih berikutnya adalah +15.<br>3) Suku berikutnya = 34 + 15 = 49."
  },
  { // No 32
    sub: "Numerik (Deret Angka)", sub2: "",
    q: "Tentukan angka berikutnya: 2, 20, 5, 17, 8, 14, 11, ....",
    opt: ["8", "11", "12", "10", "9"],
    a: 1,
    pembahasan: "<b>Konsep Matematika Dasar:</b> Deret larik dua (selang-seling): deret terdiri dari dua barisan terpisah pada posisi ganjil dan posisi genap.<br><br><b>Langkah Pengerjaan:</b><br>1) Posisi ganjil (+3): 2, 5, 8, 11.<br>2) Posisi genap (−3): 20, 17, 14, ....<br>3) Angka yang ditanyakan berada di posisi genap ke-4 = 14 − 3 = 11."
  },
  { // No 33
    sub: "Numerik (Deret Angka)", sub2: "",
    q: "Tentukan angka berikutnya: 2, 7, 4, 14, 6, 21, 8, ....",
    opt: ["26", "30", "28", "24", "27"],
    a: 2,
    pembahasan: "<b>Konsep Matematika Dasar:</b> Deret larik dua (selang-seling): posisi ganjil dan genap memiliki pola yang berbeda.<br><br><b>Langkah Pengerjaan:</b><br>1) Posisi ganjil (+2): 2, 4, 6, 8.<br>2) Posisi genap (+7 atau kelipatan 7): 7, 14, 21, ....<br>3) Angka berikutnya di posisi genap = 21 + 7 = 28."
  },
  { // No 34
    sub: "Numerik (Deret Angka)", sub2: "",
    q: "Tentukan angka berikutnya: 1, 5, 14, 30, 55, ....",
    opt: ["91", "81", "85", "89", "95"],
    a: 0,
    pembahasan: "<b>Konsep Matematika Dasar:</b> Deret jumlah bilangan kuadrat: selisih antar suku berupa bilangan kuadrat berurutan (2², 3², 4², 5², ...).<br><br><b>Langkah Pengerjaan:</b><br>1) Hitung selisih: 5 − 1 = 4 (2²), 14 − 5 = 9 (3²), 30 − 14 = 16 (4²), 55 − 30 = 25 (5²).<br>2) Selisih berikutnya adalah 6² = 36.<br>3) Suku berikutnya = 55 + 36 = 91."
  },
  { // No 35
    sub: "Numerik (Deret Angka)", sub2: "",
    q: "Tentukan angka berikutnya: 1, 4, 9, 16, 25, ....",
    opt: ["36", "49", "34", "30", "32"],
    a: 0,
    pembahasan: "<b>Konsep Matematika Dasar:</b> Barisan bilangan kuadrat: setiap suku merupakan hasil pangkat dua dari bilangan asli berurutan (n²).<br><br><b>Langkah Pengerjaan:</b><br>1) Cek pola: 1² = 1, 2² = 4, 3² = 9, 4² = 16, 5² = 25.<br>2) Suku ke-6 = 6² = 36."
  },
  { // No 36
    sub: "Numerik (Deret Angka)", sub2: "",
    q: "Tentukan angka berikutnya pada deret 2, 3, 5, 9, 17, …",
    opt: ["25", "31", "29", "35", "33"],
    a: 4,
    pembahasan: "<b>Konsep Matematika Dasar:</b> Deret dengan selisih kelipatan dua (atau pola ×2 − 1): selisihnya bertambah dua kali lipat setiap langkah.<br><br><b>Langkah Pengerjaan:</b><br>1) Hitung selisih: 3 − 2 = 1, 5 − 3 = 2, 9 − 5 = 4, 17 − 9 = 8.<br>2) Selisih berikutnya = 8 × 2 = 16.<br>3) Suku berikutnya = 17 + 16 = 33."
  },
  { // No 37
    sub: "Numerik (Deret Angka)", sub2: "",
    q: "Tentukan angka berikutnya: 3, 4, 7, 11, 18, 29, ....",
    opt: ["51", "49", "47", "42", "45"],
    a: 2,
    pembahasan: "<b>Konsep Matematika Dasar:</b> Deret Fibonacci: setiap suku merupakan hasil penjumlahan dari dua suku tepat di depannya.<br><br><b>Langkah Pengerjaan:</b><br>1) Cek pola: 3 + 4 = 7, 4 + 7 = 11, 7 + 11 = 18, 11 + 18 = 29.<br>2) Suku berikutnya = 18 + 29 = 47."
  },
  { // No 38
    sub: "Numerik (Deret Angka)", sub2: "",
    q: "Tentukan angka berikutnya: 1, 3, 6, 10, 15, ....",
    opt: ["22", "24", "20", "18", "21"],
    a: 4,
    pembahasan: "<b>Konsep Matematika Dasar:</b> Barisan bilangan segitiga: selisih antar suku bertambah 1 secara berurutan (+2, +3, +4, +5, ...).<br><br><b>Langkah Pengerjaan:</b><br>1) Hitung selisih: 3 − 1 = 2, 6 − 3 = 3, 10 − 6 = 4, 15 − 10 = 5.<br>2) Selisih berikutnya adalah +6.<br>3) Suku berikutnya = 15 + 6 = 21."
  },
  { // No 39
    sub: "Numerik (Deret Angka)", sub2: "",
    q: "Tentukan angka berikutnya: 3, 8, 15, 24, 35, ....",
    opt: ["48", "52", "44", "46", "50"],
    a: 0,
    pembahasan: "<b>Konsep Matematika Dasar:</b> Deret selisih bilangan ganjil berurutan (+5, +7, +9, +11, ...), atau pola n² − 1 dimulai dari n = 2.<br><br><b>Langkah Pengerjaan:</b><br>1) Hitung selisih: 8 − 3 = 5, 15 − 8 = 7, 24 − 15 = 9, 35 − 24 = 11.<br>2) Selisih berikutnya adalah +13.<br>3) Suku berikutnya = 35 + 13 = 48."
  },
  { // No 40
    sub: "Numerik (Deret Angka)", sub2: "",
    q: "Tentukan angka berikutnya: 2, 5, 12, 27, 58, ....",
    opt: ["123", "117", "119", "125", "121"],
    a: 4,
    pembahasan: "<b>Konsep Matematika Dasar:</b> Deret pola bertingkat dengan pengali tetap dan penambah yang bertambah 1 di setiap suku (×2 + n).<br><br><b>Langkah Pengerjaan:</b><br>1) Cek pola: 2×2 + 1 = 5, 5×2 + 2 = 12, 12×2 + 3 = 27, 27×2 + 4 = 58.<br>2) Suku berikutnya = 58 × 2 + 5 = 116 + 5 = 121."
  },
  { // No 41
    sub: "Numerik (Deret Angka)", sub2: "",
    q: "Tentukan angka berikutnya: 5, 9, 17, 33, 65, ....",
    opt: ["129", "97", "131", "127", "113"],
    a: 0,
    pembahasan: "<b>Konsep Matematika Dasar:</b> Deret pangkat dua (selisih selalu dikali 2) atau pola ×2 − 1.<br><br><b>Langkah Pengerjaan:</b><br>1) Hitung selisih: 9 − 5 = 4, 17 − 9 = 8, 33 − 17 = 16, 65 − 33 = 32.<br>2) Selisih berikutnya adalah 32 × 2 = 64.<br>3) Suku berikutnya = 65 + 64 = 129."
  },
  { // No 42
    sub: "Numerik (Deret Angka)", sub2: "",
    q: "Diketahui U₁ = 4, U₂ = 9, U₃ = 16, U₄ = 25. Jika pola berlanjut, nilai U₈ adalah ....",
    opt: ["100", "78", "64", "72", "81"],
    a: 4,
    pembahasan: "<b>Konsep Matematika Dasar:</b> Menentukan suku ke-n dari pola bilangan kuadrat yang bergeser 1 langkah: Uₙ = (n + 1)².<br><br><b>Langkah Pengerjaan:</b><br>1) Cek pola: U₁ = (1+1)² = 4, U₂ = (2+1)² = 9, U₃ = (3+1)² = 16, U₄ = (4+1)² = 25.<br>2) Maka U₈ = (8 + 1)² = 9² = 81."
  },
  { // No 43
    sub: "Numerik (Deret Angka)", sub2: "",
    q: "Tentukan angka berikutnya: 1, 2, 6, 24, 120, ....",
    opt: ["360", "480", "240", "720", "600"],
    a: 3,
    pembahasan: "<b>Konsep Matematika Dasar:</b> Deret faktorial (perkalian bertingkat): setiap suku dikalikan dengan bilangan asli yang terus bertambah 1 (×2, ×3, ×4, ×5, ...).<br><br><b>Langkah Pengerjaan:</b><br>1) Cek pola: 1×2 = 2, 2×3 = 6, 6×4 = 24, 24×5 = 120.<br>2) Suku berikutnya = 120 × 6 = 720."
  },
  { // No 44
    sub: "Numerik (Deret Angka)", sub2: "",
    q: "Tentukan angka berikutnya: 2, 5, 11, 23, 47, ....",
    opt: ["96", "93", "95", "94", "97"],
    a: 2,
    pembahasan: "<b>Konsep Matematika Dasar:</b> Deret dengan pola ×2 + 1 (atau selisih yang selalu dikali 2: +3, +6, +12, +24, ...).<br><br><b>Langkah Pengerjaan:</b><br>1) Cek pola: 2×2+1 = 5, 5×2+1 = 11, 11×2+1 = 23, 23×2+1 = 47.<br>2) Suku berikutnya = 47 × 2 + 1 = 94 + 1 = 95."
  },
  { // No 45
    sub: "Numerik (Deret Angka)", sub2: "",
    q: "Tentukan angka berikutnya: 3, 8, 15, 24, 35, ....",
    opt: ["46", "52", "48", "50", "44"],
    a: 2,
    pembahasan: "<b>Konsep Matematika Dasar:</b> Deret selisih bilangan ganjil berurutan (+5, +7, +9, +11, ...).<br><br><b>Langkah Pengerjaan:</b><br>1) Hitung selisih: 8 − 3 = 5, 15 − 8 = 7, 24 − 15 = 9, 35 − 24 = 11.<br>2) Selisih berikutnya adalah +13.<br>3) Suku berikutnya = 35 + 13 = 48."
  },
  { // No 46
    sub: "Numerik (Deret Angka)", sub2: "",
    q: "Tentukan angka berikutnya: 81, 27, 9, 3, ....",
    opt: ["0", "2", "1", "6", "1,5"],
    a: 2,
    pembahasan: "<b>Konsep Matematika Dasar:</b> Deret geometri pembagian: setiap suku dibagi dengan angka tetap (÷3).<br><br><b>Langkah Pengerjaan:</b><br>1) Cek pola: 81 ÷ 3 = 27, 27 ÷ 3 = 9, 9 ÷ 3 = 3.<br>2) Suku berikutnya = 3 ÷ 3 = 1."
  },
  { // No 47
    sub: "Numerik (Deret Angka)", sub2: "",
    q: "Tentukan angka berikutnya: 6, 13, 27, 55, 111, ....",
    opt: ["225", "223", "221", "217", "219"],
    a: 1,
    pembahasan: "<b>Konsep Matematika Dasar:</b> Deret pola ×2 + 1 (atau selisih yang selalu dikali 2: +7, +14, +28, +56, +112).<br><br><b>Langkah Pengerjaan:</b><br>1) Cek pola: 6×2+1 = 13, 13×2+1 = 27, 27×2+1 = 55, 55×2+1 = 111.<br>2) Suku berikutnya = 111 × 2 + 1 = 222 + 1 = 223."
  },
  { // No 48
    sub: "Numerik (Deret Angka)", sub2: "",
    q: "Tentukan angka berikutnya: 2, 3, 5, 8, 13, 21, ....",
    opt: ["36", "32", "34", "31", "29"],
    a: 2,
    pembahasan: "<b>Konsep Matematika Dasar:</b> Deret Fibonacci: setiap suku merupakan hasil penjumlahan dua suku tepat sebelumnya.<br><br><b>Langkah Pengerjaan:</b><br>1) Cek pola: 2+3 = 5, 3+5 = 8, 5+8 = 13, 8+13 = 21.<br>2) Suku berikutnya = 13 + 21 = 34."
  },
  { // No 49
    sub: "Numerik (Deret Angka)", sub2: "Pola Bilangan Tabel",
    q: "Perhatikan tabel dua kolom berikut. Berapakah selisih nilai Kolom B dan Kolom A pada baris ke-6?<table style=\"border-collapse:collapse;margin:8px 0;\"><tr><th style=\"border:1px solid #888;padding:4px 12px;\">Baris</th><th style=\"border:1px solid #888;padding:4px 12px;\">Kolom A</th><th style=\"border:1px solid #888;padding:4px 12px;\">Kolom B</th></tr><tr><td style=\"border:1px solid #888;padding:4px 12px;text-align:center;\">1</td><td style=\"border:1px solid #888;padding:4px 12px;text-align:center;\">2</td><td style=\"border:1px solid #888;padding:4px 12px;text-align:center;\">3</td></tr><tr><td style=\"border:1px solid #888;padding:4px 12px;text-align:center;\">2</td><td style=\"border:1px solid #888;padding:4px 12px;text-align:center;\">4</td><td style=\"border:1px solid #888;padding:4px 12px;text-align:center;\">6</td></tr><tr><td style=\"border:1px solid #888;padding:4px 12px;text-align:center;\">3</td><td style=\"border:1px solid #888;padding:4px 12px;text-align:center;\">8</td><td style=\"border:1px solid #888;padding:4px 12px;text-align:center;\">12</td></tr><tr><td style=\"border:1px solid #888;padding:4px 12px;text-align:center;\">4</td><td style=\"border:1px solid #888;padding:4px 12px;text-align:center;\">16</td><td style=\"border:1px solid #888;padding:4px 12px;text-align:center;\">24</td></tr><tr><td style=\"border:1px solid #888;padding:4px 12px;text-align:center;\">5</td><td style=\"border:1px solid #888;padding:4px 12px;text-align:center;\">32</td><td style=\"border:1px solid #888;padding:4px 12px;text-align:center;\">48</td></tr></table>",
    opt: ["48", "32", "16", "24", "64"],
    a: 1,
    pembahasan: "<b>Konsep Matematika Dasar:</b> Pola baris pada tabel: temukan aturan perubahan dari baris ke-1 hingga ke-5 untuk masing-masing kolom, lalu lanjutkan ke baris ke-6.<br><br><b>Langkah Pengerjaan:</b><br>1) Kolom A selalu dikali 2 (2, 4, 8, 16, 32) → Baris ke-6 = 32 × 2 = 64.<br>2) Kolom B selalu dikali 2 (3, 6, 12, 24, 48) → Baris ke-6 = 48 × 2 = 96.<br>3) Selisih Kolom B − Kolom A = 96 − 64 = 32."
  },
  { // No 50
    sub: "Numerik (Deret Angka)", sub2: "Pola Bilangan Tabel",
    q: "Perhatikan tabel nilai suku berikut.<table style=\"border-collapse:collapse;margin:8px 0;\"><tr><th style=\"border:1px solid #888;padding:4px 12px;\">Urutan ke-</th><th style=\"border:1px solid #888;padding:4px 12px;\">Nilai</th></tr><tr><td style=\"border:1px solid #888;padding:4px 12px;text-align:center;\">5</td><td style=\"border:1px solid #888;padding:4px 12px;text-align:center;\">23</td></tr><tr><td style=\"border:1px solid #888;padding:4px 12px;text-align:center;\">7</td><td style=\"border:1px solid #888;padding:4px 12px;text-align:center;\">31</td></tr><tr><td style=\"border:1px solid #888;padding:4px 12px;text-align:center;\">10</td><td style=\"border:1px solid #888;padding:4px 12px;text-align:center;\">43</td></tr><tr><td style=\"border:1px solid #888;padding:4px 12px;text-align:center;\">13</td><td style=\"border:1px solid #888;padding:4px 12px;text-align:center;\">55</td></tr><tr><td style=\"border:1px solid #888;padding:4px 12px;text-align:center;\">15</td><td style=\"border:1px solid #888;padding:4px 12px;text-align:center;\">?</td></tr></table>Jika pola berlanjut secara tetap, nilai U₁₅ adalah ....",
    opt: ["65", "67", "59", "61", "63"],
    a: 4,
    pembahasan: "<b>Konsep Matematika Dasar:</b> Pola tabel suku ke-n: tentukan selisih nilai dibagi selisih urutan untuk menemukan rumus linear Uₙ = a·n + b.<br><br><b>Langkah Pengerjaan:</b><br>1) Dari urutan 5→23, 7→31, 10→43, terlihat setiap kenaikan 1 urutan nilainya naik 4: (31−23)÷(7−5) = 4 dan (43−31)÷(10−7) = 4, dengan rumus Uₙ = 4n + 3. (Catatan: pada baris 13 tertulis 51, kemungkinan salah ketik dari 55 jika mengikuti pola tetap 4n + 3).<br>2) Dengan pola tetap Uₙ = 4n + 3, maka U₁₅ = 4(15) + 3 = 63."
  },
  { // No 51
    sub: "Numerik (Deret Angka)", sub2: "Matriks Deret",
    q: "Perhatikan matriks berikut.<table style=\"border-collapse:collapse;margin:8px 0;\"><tr><td style=\"border:1px solid #888;padding:4px 12px;text-align:center;\">2</td><td style=\"border:1px solid #888;padding:4px 12px;text-align:center;\">4</td><td style=\"border:1px solid #888;padding:4px 12px;text-align:center;\">8</td><td style=\"border:1px solid #888;padding:4px 12px;text-align:center;\">16</td></tr><tr><td style=\"border:1px solid #888;padding:4px 12px;text-align:center;\">3</td><td style=\"border:1px solid #888;padding:4px 12px;text-align:center;\">6</td><td style=\"border:1px solid #888;padding:4px 12px;text-align:center;\">12</td><td style=\"border:1px solid #888;padding:4px 12px;text-align:center;\">?</td></tr></table>Nilai tanda tanya adalah ....",
    opt: ["26", "18", "20", "24", "22"],
    a: 3,
    pembahasan: "<b>Konsep Matematika Dasar:</b> Matriks bilangan pola baris: setiap baris mengikuti aturan perkalian atau pembagian yang konsisten dari kiri ke kanan.<br><br><b>Langkah Pengerjaan:</b><br>1) Cek baris pertama: 2 → 4 → 8 → 16 (selalu dikali 2).<br>2) Cek baris kedua: 3 → 6 → 12 → ? (juga selalu dikali 2).<br>3) Nilai ? = 12 × 2 = 24."
  },
  { // No 52
    sub: "Numerik (Deret Angka)", sub2: "Matriks Deret",
    q: "Nilai yang tepat untuk mengisi tanda tanya adalah....<table style=\"border-collapse:collapse;margin:8px 0;\"><tr><td style=\"border:1px solid #888;padding:4px 12px;text-align:center;\">4</td><td style=\"border:1px solid #888;padding:4px 12px;text-align:center;\">7</td><td style=\"border:1px solid #888;padding:4px 12px;text-align:center;\">10</td></tr><tr><td style=\"border:1px solid #888;padding:4px 12px;text-align:center;\">6</td><td style=\"border:1px solid #888;padding:4px 12px;text-align:center;\">9</td><td style=\"border:1px solid #888;padding:4px 12px;text-align:center;\">12</td></tr><tr><td style=\"border:1px solid #888;padding:4px 12px;text-align:center;\">8</td><td style=\"border:1px solid #888;padding:4px 12px;text-align:center;\">11</td><td style=\"border:1px solid #888;padding:4px 12px;text-align:center;\">?</td></tr></table>",
    opt: ["16", "14", "17", "15", "13"],
    a: 1,
    pembahasan: "<b>Konsep Matematika Dasar:</b> Matriks bilangan 3×3: amati pola penjumlahan konstan pada setiap baris maupun setiap kolom.<br><br><b>Langkah Pengerjaan:</b><br>1) Pola per baris (ke kanan): selalu +3 (4 → 7 → 10 dan 6 → 9 → 12).<br>2) Pola per kolom (ke bawah): selalu +2 (4 → 6 → 8 dan 7 → 9 → 11).<br>3) Maka nilai ? = 11 + 3 = 14 (atau 12 + 2 = 14)."
  },
  { // No 53
    sub: "Numerik (Deret Angka)", sub2: "Pola Bilangan Tabel",
    q: "Perhatikan tabel. Berapakah jumlah nilai A dan B pada baris ke-8?<table style=\"border-collapse:collapse;margin:8px 0;\"><tr><th style=\"border:1px solid #888;padding:4px 12px;\">Baris</th><th style=\"border:1px solid #888;padding:4px 12px;\">Kolom A</th><th style=\"border:1px solid #888;padding:4px 12px;\">Kolom B</th></tr><tr><td style=\"border:1px solid #888;padding:4px 12px;text-align:center;\">1</td><td style=\"border:1px solid #888;padding:4px 12px;text-align:center;\">3</td><td style=\"border:1px solid #888;padding:4px 12px;text-align:center;\">5</td></tr><tr><td style=\"border:1px solid #888;padding:4px 12px;text-align:center;\">2</td><td style=\"border:1px solid #888;padding:4px 12px;text-align:center;\">5</td><td style=\"border:1px solid #888;padding:4px 12px;text-align:center;\">9</td></tr><tr><td style=\"border:1px solid #888;padding:4px 12px;text-align:center;\">3</td><td style=\"border:1px solid #888;padding:4px 12px;text-align:center;\">7</td><td style=\"border:1px solid #888;padding:4px 12px;text-align:center;\">13</td></tr><tr><td style=\"border:1px solid #888;padding:4px 12px;text-align:center;\">4</td><td style=\"border:1px solid #888;padding:4px 12px;text-align:center;\">9</td><td style=\"border:1px solid #888;padding:4px 12px;text-align:center;\">17</td></tr><tr><td style=\"border:1px solid #888;padding:4px 12px;text-align:center;\">5</td><td style=\"border:1px solid #888;padding:4px 12px;text-align:center;\">11</td><td style=\"border:1px solid #888;padding:4px 12px;text-align:center;\">21</td></tr></table>",
    opt: ["52", "46", "48", "54", "50"],
    a: 4,
    pembahasan: "<b>Konsep Matematika Dasar:</b> Pola barisan aritmetika pada tabel: cari rumus suku ke-n (Uₙ) untuk masing-masing kolom, lalu hitung pada n = 8.<br><br><b>Langkah Pengerjaan:</b><br>1) Kolom A (3, 5, 7, 9, 11): bertambah +2 tiap baris → Aₙ = 2n + 1 → A₈ = 2(8) + 1 = 17.<br>2) Kolom B (5, 9, 13, 17, 21): bertambah +4 tiap baris → Bₙ = 4n + 1 → B₈ = 4(8) + 1 = 33.<br>3) Jumlah A₈ + B₈ = 17 + 33 = 50."
  },
  { // No 54
    sub: "Numerik (Deret Angka)", sub2: "Matriks Deret",
    q: "Perhatikan Tabel Berikut!<table style=\"border-collapse:collapse;margin:8px 0;\"><tr><td style=\"border:1px solid #888;padding:4px 12px;text-align:center;\">3</td><td style=\"border:1px solid #888;padding:4px 12px;text-align:center;\">5</td><td style=\"border:1px solid #888;padding:4px 12px;text-align:center;\">7</td><td style=\"border:1px solid #888;padding:4px 12px;text-align:center;\">9</td></tr><tr><td style=\"border:1px solid #888;padding:4px 12px;text-align:center;\">4</td><td style=\"border:1px solid #888;padding:4px 12px;text-align:center;\">6</td><td style=\"border:1px solid #888;padding:4px 12px;text-align:center;\">8</td><td style=\"border:1px solid #888;padding:4px 12px;text-align:center;\">10</td></tr><tr><td style=\"border:1px solid #888;padding:4px 12px;text-align:center;\">14</td><td style=\"border:1px solid #888;padding:4px 12px;text-align:center;\">22</td><td style=\"border:1px solid #888;padding:4px 12px;text-align:center;\">30</td><td style=\"border:1px solid #888;padding:4px 12px;text-align:center;\">?</td></tr></table>Angka yang tepat untuk menggantikan tanda tanya (?) adalah…",
    opt: ["38", "42", "34", "36", "40"],
    a: 0,
    pembahasan: "<b>Konsep Matematika Dasar:</b> Matriks tabel operasi per kolom: temukan aturan aritmetika yang menghubungkan Baris 1 dan Baris 2 untuk menghasilkan Baris 3.<br><br><b>Langkah Pengerjaan:</b><br>1) Cek pola tiap kolom: (3 + 4)×2 = 14, (5 + 6)×2 = 22, (7 + 8)×2 = 30.<br>2) Kolom ke-4: (9 + 10) × 2 = 19 × 2 = 38."
  },
  { // No 55
    sub: "Numerik (Perbandingan Kuantitatif)", sub2: "",
    q: "Diketahui P = 3/4 + 1/8 dan Q = 0,9. Hubungan yang benar adalah ....",
    opt: ["P = 2Q", "P &lt; Q", "P = Q", "P &gt; Q", "Q = 0"],
    a: 1,
    pembahasan: "<b>Konsep Matematika Dasar:</b> Untuk membandingkan pecahan dan desimal, ubah keduanya ke bentuk yang sama (sama-sama desimal).<br><br><b>Langkah Pengerjaan:</b><br>1) Ubah P ke desimal: 3/4 = 0,75 dan 1/8 = 0,125.<br>2) Hitung P = 0,75 + 0,125 = 0,875.<br>3) Bandingkan dengan Q = 0,9 (atau 0,900). Karena 0,875 lebih kecil dari 0,900, maka P &lt; Q."
  },
  { // No 56
    sub: "Numerik (Perbandingan Kuantitatif)", sub2: "",
    q: "Jika a &gt; b &gt; 0, bandingkan P = a/b dan Q = (a − b)/b. Pernyataan yang benar adalah ....",
    opt: ["P &lt; Q", "P &gt; Q", "Tidak dapat ditentukan", "P = Q + 2", "P = Q"],
    a: 1,
    pembahasan: "<b>Konsep Matematika Dasar:</b> Sifat aljabar pecahan: (a − b)/b dapat dipecah menjadi a/b − b/b = a/b − 1.<br><br><b>Langkah Pengerjaan:</b><br>1) Diketahui P = a/b.<br>2) Ubah Q = (a − b)/b = a/b − 1 = P − 1.<br>3) Karena Q selalu lebih kecil 1 satuan dari P (terlepas dari nilai a &gt; b &gt; 0), maka P &gt; Q."
  },
  { // No 57
    sub: "Numerik (Perbandingan Kuantitatif)", sub2: "",
    q: "Diketahui 0 &lt; x &lt; 1, P = 1/x dan Q = 1. Hubungan yang benar adalah ....",
    opt: ["P = Q", "P = 0", "P &gt; Q", "P &lt; Q", "Tidak dapat ditentukan"],
    a: 2,
    pembahasan: "<b>Konsep Matematika Dasar:</b> Sifat kebalikan pecahan positif: jika suatu bilangan berada di antara 0 dan 1 (pecahan murni seperti 1/2 atau 0,1), kebalikannya (1/x) selalu lebih besar dari 1.<br><br><b>Langkah Pengerjaan:</b><br>1) Ambil contoh uji 0 &lt; x &lt; 1, misalnya x = 1/2.<br>2) Maka P = 1 ÷ (1/2) = 2, sedangkan Q = 1.<br>3) Karena x &lt; 1 dan x &gt; 0, nilai 1/x selalu lebih besar dari 1, sehingga P &gt; Q."
  },
  { // No 58
    sub: "Numerik (Perbandingan Kuantitatif)", sub2: "",
    q: "Diketahui P = 3/5 dan Q = 0,58. Hubungan yang benar adalah ....",
    opt: ["P = 2Q", "P &lt; Q", "Q = 2P", "P &gt; Q", "P = Q"],
    a: 3,
    pembahasan: "<b>Konsep Matematika Dasar:</b> Bandingkan dua bilangan dengan mengubah pecahan menjadi bentuk desimal.<br><br><b>Langkah Pengerjaan:</b><br>1) Ubah P = 3/5 = 6/10 = 0,60.<br>2) Bandingkan dengan Q = 0,58.<br>3) Karena 0,60 lebih besar dari 0,58, maka P &gt; Q."
  },
  { // No 59
    sub: "Numerik (Perbandingan Kuantitatif)", sub2: "",
    q: "Diketahui x &gt; 2, P = 2x + 1, Q = x + 4, dan R = x − 2. Pernyataan yang selalu benar adalah ....",
    opt: ["Urutan P dan Q selalu tetap", "R selalu lebih kecil dari P dan Q", "P selalu sama dengan Q", "Q selalu lebih kecil dari R", "P selalu lebih kecil dari R"],
    a: 1,
    pembahasan: "<b>Konsep Matematika Dasar:</b> Untuk menguji hubungan tiga ekspresi aljabar dengan batas x &gt; 2, hitung selisih antar ekspresi (misalnya P − R dan Q − R).<br><br><b>Langkah Pengerjaan:</b><br>1) Uji P − R = (2x + 1) − (x − 2) = x + 3. Karena x &gt; 2, nilai x + 3 selalu positif → P &gt; R.<br>2) Uji Q − R = (x + 4) − (x − 2) = 6 (selalu positif) → Q &gt; R.<br>3) Jadi, R selalu lebih kecil dari P dan Q. (Catatan: hubungan P dan Q berubah saat x = 3)."
  },
  { // No 60
    sub: "Numerik (Perbandingan Kuantitatif)", sub2: "",
    q: "Diketahui P = x + 2, Q = x + 1, dan R = x untuk suatu bilangan real x. Pernyataan yang benar adalah ....",
    opt: ["P = Q = R", "R &gt; P &gt; Q", "Q &gt; P &gt; R", "P &lt; Q &lt; R", "P &gt; Q &gt; R"],
    a: 4,
    pembahasan: "<b>Konsep Matematika Dasar:</b> Sifat urutan bilangan real: jika suatu bilangan x ditambah angka yang lebih besar, hasilnya pasti lebih besar untuk nilai x berapa pun.<br><br><b>Langkah Pengerjaan:</b><br>1) Bandingkan konstanta penambahnya: +2 &gt; +1 &gt; 0.<br>2) Maka x + 2 &gt; x + 1 &gt; x, sehingga P &gt; Q &gt; R."
  },
  { // No 61
    sub: "Numerik (Perbandingan Kuantitatif)", sub2: "",
    q: "Diketahui P = 5/6, Q = 0,82, dan R = 4/5. Urutan dari terbesar ke terkecil adalah ....",
    opt: ["Q &gt; P &gt; R", "R &gt; P &gt; Q", "P &gt; Q &gt; R", "Q &gt; R &gt; P", "P &gt; R &gt; Q"],
    a: 2,
    pembahasan: "<b>Konsep Matematika Dasar:</b> Untuk mengurutkan pecahan dan desimal, ubah semuanya ke bentuk desimal dengan ketelitian 2–3 angka di belakang koma.<br><br><b>Langkah Pengerjaan:</b><br>1) P = 5/6 ≈ 0,833.<br>2) Q = 0,820.<br>3) R = 4/5 = 0,800.<br>4) Urutan dari terbesar ke terkecil: 0,833 &gt; 0,820 &gt; 0,800 → P &gt; Q &gt; R."
  },
  { // No 62
    sub: "Numerik (Perbandingan Kuantitatif)", sub2: "",
    q: "Jika x &gt; 2, P = x² dan Q = 2x. Hubungan yang selalu benar adalah ....",
    opt: ["P &lt; Q", "Hubungan berubah-ubah", "P = 2Q", "P &gt; Q", "P = Q"],
    a: 3,
    pembahasan: "<b>Konsep Matematika Dasar:</b> Perbandingan kuadrat vs kelipatan: faktorkan selisih P − Q untuk melihat tandanya pada batas x &gt; 2.<br><br><b>Langkah Pengerjaan:</b><br>1) Hitung P − Q = x² − 2x = x(x − 2).<br>2) Karena x &gt; 2, baik x maupun (x − 2) bernilai positif, sehingga hasil kalinya positif.<br>3) Artinya P − Q &gt; 0, maka P &gt; Q."
  },
  { // No 63
    sub: "Numerik (Perbandingan Kuantitatif)", sub2: "",
    q: "Diketahui x ≤ 3, P = 2x + 1 dan Q = x + 4. Pernyataan yang selalu benar adalah ....",
    opt: ["P selalu dua kali Q", "P sama dengan Q untuk semua x", "P selalu lebih kecil dari Q", "Q sekurang-kurangnya sama dengan P", "P selalu lebih besar dari Q"],
    a: 3,
    pembahasan: "<b>Konsep Matematika Dasar:</b> Untuk menguji hubungan pertidaksamaan dengan batas x ≤ 3, hitung Q − P untuk melihat apakah selalu ≥ 0.<br><br><b>Langkah Pengerjaan:</b><br>1) Hitung Q − P = (x + 4) − (2x + 1) = 3 − x.<br>2) Karena x ≤ 3, maka 3 − x ≥ 0 (bernilai 0 jika x = 3, atau positif jika x &lt; 3).<br>3) Artinya Q ≥ P, atau Q sekurang-kurangnya sama dengan P."
  },
  { // No 64
    sub: "Numerik (Perbandingan Kuantitatif)", sub2: "",
    q: "Diketahui P = 35% × 240 dan Q = 42% × 200. Hubungan P dan Q adalah ....",
    opt: ["P = 2Q", "P &lt; Q", "P = Q", "Q = 2P", "P &gt; Q"],
    a: 2,
    pembahasan: "<b>Konsep Matematika Dasar:</b> Sifat komutatif persentase: a% × b memiliki nilai yang sama dengan b% × a.<br><br><b>Langkah Pengerjaan:</b><br>1) Hitung P = 35% × 240 = 0,35 × 240 = 84.<br>2) Hitung Q = 42% × 200 = 0,42 × 200 = 84.<br>3) Jadi P = Q."
  },
  { // No 65
    sub: "Numerik (Perbandingan Kuantitatif)", sub2: "",
    q: "Jika 0 &lt; x &lt; 1, P = x² dan Q = x. Hubungan yang selalu benar adalah ....",
    opt: ["P = 1/Q", "P &gt; Q", "P = Q", "Hubungan tidak dapat ditentukan", "P &lt; Q"],
    a: 4,
    pembahasan: "<b>Konsep Matematika Dasar:</b> Sifat kuadrat bilangan pecahan murni (0 &lt; x &lt; 1): jika bilangan di antara 0 dan 1 dikuadratkan, nilainya justru menjadi lebih kecil.<br><br><b>Langkah Pengerjaan:</b><br>1) Ambil contoh uji x = 0,5 (atau 1/2).<br>2) P = (0,5)² = 0,25, sedangkan Q = 0,5.<br>3) Karena 0,25 lebih kecil dari 0,5, maka P &lt; Q."
  },
  { // No 66
    sub: "Numerik (Perbandingan Kuantitatif)", sub2: "",
    q: "Diketahui x ≥ 6, P = 2x + 3 dan Q = 3x − 1. Hubungan yang selalu benar adalah ....",
    opt: ["P &gt; Q", "P = 2Q", "P = Q", "Hubungan tidak dapat ditentukan", "P &lt; Q"],
    a: 4,
    pembahasan: "<b>Konsep Matematika Dasar:</b> Untuk membandingkan dua ekspresi aljabar dengan batas x ≥ 6, hitung selisih Q − P untuk memastikan apakah selalu bernilai positif.<br><br><b>Langkah Pengerjaan:</b><br>1) Hitung Q − P = (3x − 1) − (2x + 3) = x − 4.<br>2) Karena x ≥ 6, maka x − 4 ≥ 2 (selalu positif).<br>3) Artinya Q lebih besar dari P, sehingga P &lt; Q."
  },
  { // No 67
    sub: "Numerik (Perbandingan Kuantitatif)", sub2: "",
    q: "Diketahui x &lt; 3, P = x + 2 dan Q = 2x − 1. Hubungan yang selalu benar adalah ....",
    opt: ["P = Q", "P &gt; Q", "P = 2Q", "P &lt; Q", "Tidak dapat ditentukan"],
    a: 1,
    pembahasan: "<b>Konsep Matematika Dasar:</b> Untuk menguji hubungan pertidaksamaan dengan batas x &lt; 3, hitung P − Q dan periksa tandanya.<br><br><b>Langkah Pengerjaan:</b><br>1) Hitung P − Q = (x + 2) − (2x − 1) = 3 − x.<br>2) Karena x &lt; 3, maka 3 − x selalu bernilai positif (&gt; 0).<br>3) Artinya P − Q &gt; 0, sehingga P &gt; Q."
  },
  { // No 68
    sub: "Numerik (Perbandingan Kuantitatif)", sub2: "",
    q: "Diketahui x &gt; 3, P = 2x + 6, Q = 3x + 2, dan R = x + 9. Pernyataan yang selalu benar adalah ....",
    opt: ["Q = R", "P &gt; R", "P &gt; Q", "R &gt; P", "Q &gt; P"],
    a: 1,
    pembahasan: "<b>Konsep Matematika Dasar:</b> Membandingkan tiga ekspresi aljabar dengan syarat x &gt; 3: uji selisih antar pasangan variabel untuk mencari hubungan yang selalu berlaku.<br><br><b>Langkah Pengerjaan:</b><br>1) Cek P − R = (2x + 6) − (x + 9) = x − 3. Karena x &gt; 3, nilai x − 3 selalu positif → P &gt; R selalu benar.<br>2) Catatan: Q − P = (3x + 2) − (2x + 6) = x − 4, nilainya bisa negatif jika x = 3,5 dan positif jika x = 5, sehingga urutan P dan Q tidak selalu tetap."
  },
  { // No 69
    sub: "Numerik (Perbandingan Kuantitatif)", sub2: "",
    q: "Diketahui x = 4, P = 5/(x + 1) dan Q = 1. Hubungan yang benar adalah ....",
    opt: ["P = Q", "P = 5Q", "P &gt; Q", "Tidak dapat ditentukan", "P &lt; Q"],
    a: 0,
    pembahasan: "<b>Konsep Matematika Dasar:</b> Substitusi nilai variabel: masukkan angka x yang diketahui langsung ke dalam persamaan.<br><br><b>Langkah Pengerjaan:</b><br>1) Substitusikan x = 4 ke P: P = 5 ÷ (4 + 1) = 5 ÷ 5 = 1.<br>2) Diketahui Q = 1.<br>3) Jadi P = Q."
  },
  { // No 70
    sub: "Numerik (Perbandingan Kuantitatif)", sub2: "",
    q: "Diketahui x &lt; 2, P = 2x + 1 dan Q = x + 3. Hubungan yang selalu benar adalah ....",
    opt: ["P &lt; Q", "P = Q", "P = 2Q", "P &gt; Q", "Q &lt; 0"],
    a: 0,
    pembahasan: "<b>Konsep Matematika Dasar:</b> Untuk menguji hubungan pertidaksamaan dengan batas x &lt; 2, hitung P − Q dan periksa apakah selalu negatif.<br><br><b>Langkah Pengerjaan:</b><br>1) Hitung P − Q = (2x + 1) − (x + 3) = x − 2.<br>2) Karena x &lt; 2, maka x − 2 selalu bernilai negatif (&lt; 0).<br>3) Artinya P &lt; Q."
  },
  { // No 71
    sub: "Numerik (Perbandingan Kuantitatif)", sub2: "",
    q: "Jika y &lt; 0, P = y − 2 dan Q = y + 1. Hubungan yang selalu benar adalah ....",
    opt: ["P &lt; Q", "P &gt; Q", "P = Q", "P = 2Q", "Tidak dapat ditentukan"],
    a: 0,
    pembahasan: "<b>Konsep Matematika Dasar:</b> Sifat urutan bilangan real: bilangan yang dikurangi selalu lebih kecil daripada bilangan yang ditambah, berapa pun nilai awalnya (termasuk y &lt; 0).<br><br><b>Langkah Pengerjaan:</b><br>1) P = y − 2 dan Q = y + 1.<br>2) Hitung Q − P = (y + 1) − (y − 2) = 3 (selalu positif).<br>3) Jadi P &lt; Q selalu benar."
  },
  { // No 72
    sub: "Numerik (Perbandingan Kuantitatif)", sub2: "",
    q: "Untuk sembarang bilangan real x, P = x² dan Q = x. Hubungan P dan Q adalah ....",
    opt: ["P selalu sama", "P selalu dua kali Q", "Hubungan tidak dapat ditentukan", "P selalu lebih kecil", "P selalu lebih besar"],
    a: 2,
    pembahasan: "<b>Konsep Matematika Dasar:</b> Untuk sembarang bilangan real x (tanpa syarat batas), uji beberapa jenis nilai x (positif &gt; 1, pecahan 0 &lt; x &lt; 1, nol/negatif).<br><br><b>Langkah Pengerjaan:</b><br>1) Jika x = 2: P = 4 dan Q = 2 → P &gt; Q.<br>2) Jika x = 0,5: P = 0,25 dan Q = 0,5 → P &lt; Q.<br>3) Karena hasilnya berubah-ubah tergantung nilai x, hubungan P dan Q tidak dapat ditentukan."
  },
  { // No 73
    sub: "Numerik (Perbandingan Kuantitatif)", sub2: "Kecukupan Data",
    q: "Tentukan nilai x.<br>(1) 2x + 3y = 18<br>(2) x − y = 2<br>Informasi yang cukup untuk menentukan x adalah ..",
    opt: ["Kedua pernyataan bersama-sama cukup, tetapi masing-masing saja tidak cukup", "Pernyataan (2) saja cukup, (1) saja tidak cukup", "Masing-masing pernyataan saja sudah cukup", "Kedua pernyataan bersama-sama tidak cukup", "Pernyataan (1) saja cukup, (2) saja tidak cukup"],
    a: 0,
    pembahasan: "<b>Konsep Matematika Dasar:</b> Sistem Persamaan Linear Dua Variabel (SPLDV): untuk mencari nilai 2 variabel yang belum diketahui (x dan y), dibutuhkan minimal 2 persamaan yang berbeda dan tidak saling kelipatan.<br><br><b>Langkah Pengerjaan:</b><br>1) Pernyataan (1) saja: 2x + 3y = 18 memiliki banyak pasangan (x, y) yang mungkin → belum cukup.<br>2) Pernyataan (2) saja: x − y = 2 juga memiliki banyak kemungkinan → belum cukup.<br>3) Bersama-sama: dari (2) didapat x = y + 2, substitusikan ke (1): 2(y + 2) + 3y = 18 → 5y = 14 → y = 2,8 dan x = 4,8. Jadi kedua pernyataan bersama-sama cukup."
  },
  { // No 74
    sub: "Numerik (Perbandingan Kuantitatif)", sub2: "Kecukupan Data",
    q: "Apakah jumlah panjang dua pita sekurang-kurangnya 50 meter?<br>(1) Pita pertama panjangnya 30 meter.<br>(2) Pita kedua panjangnya 25 meter.<br>Informasi yang cukup untuk menjawab pertanyaan adalah ....",
    opt: ["Pernyataan (2) saja cukup, (1) saja tidak cukup", "Kedua pernyataan bersama-sama cukup, tetapi masing-masing saja tidak cukup", "Kedua pernyataan bersama-sama tidak cukup", "Pernyataan (1) saja cukup, (2) saja tidak cukup", "Masing-masing pernyataan saja sudah cukup"],
    a: 1,
    pembahasan: "<b>Konsep Matematika Dasar:</b> Kecukupan data: untuk menjawab apakah jumlah dua besaran ≥ 50, kita harus mengetahui nilai kedua besaran tersebut (atau batas minimal keduanya).<br><br><b>Langkah Pengerjaan:</b><br>1) Pernyataan (1) saja: hanya tahu pita pertama 30 m (belum cukup, kecuali diketahui batas pita kedua).<br>2) Pernyataan (2) saja: hanya tahu pita kedua 25 m (belum cukup).<br>3) Bersama-sama: 30 + 25 = 55 m (≥ 50 m, terjawab 'Ya'). Jadi kedua pernyataan bersama-sama cukup."
  },
  { // No 75
    sub: "Numerik (Perbandingan Kuantitatif)", sub2: "Kecukupan Data",
    q: "Berapakah jumlah seluruh peserta dalam suatu kegiatan?<br>(1) Sebanyak 60% peserta adalah perempuan dan jumlah perempuan 30 orang.<br>(2) Jumlah peserta laki-laki 20 orang.",
    opt: ["Pernyataan (1) saja cukup, tetapi pernyataan (2) saja tidak cukup.", "Pernyataan (2) saja cukup, tetapi pernyataan (1) saja tidak cukup.", "Kedua pernyataan bersama-sama cukup, tetapi masing-masing pernyataan saja tidak cukup.", "Masing-masing pernyataan (1) maupun (2) saja sudah cukup.", "Kedua pernyataan, baik sendiri-sendiri maupun bersama-sama, tidak cukup."],
    a: 0,
    pembahasan: "<b>Konsep Matematika Dasar:</b> Kecukupan data: sebuah pernyataan dikatakan cukup jika dapat menghasilkan satu nilai pasti untuk pertanyaan yang diajukan.<br><br><b>Langkah Pengerjaan:</b><br>1) Pernyataan (1) saja: 60% × Total = 30 → Total = 30 ÷ 0,6 = 50 orang (cukup!).<br>2) Pernyataan (2) saja: hanya tahu laki-laki 20 orang tanpa tahu jumlah atau persentase perempuan (tidak cukup).<br>3) Jadi pernyataan (1) saja cukup, sedangkan (2) saja tidak cukup."
  },
  { // No 76
    sub: "Numerik (Soal Cerita)", sub2: "",
    q: "Pekerja A dapat menyelesaikan suatu pekerjaan dalam 10 hari, sedangkan pekerja B dalam 15 hari. Jika bekerja bersama dengan laju tetap, pekerjaan selesai dalam ....",
    opt: ["5 hari", "8 hari", "6 hari", "9 hari", "7 hari"],
    a: 2,
    pembahasan: "<b>Konsep Matematika Dasar:</b> Konsep kecepatan kerja gabungan: jika dua orang bekerja bersama, bagian pekerjaan yang selesai per hari adalah penjumlahan kecepatan masing-masing (1/t_total = 1/t_A + 1/t_B).<br><br><b>Langkah Pengerjaan:</b><br>1) Pekerja A menyelesaikan 1/10 bagian per hari; Pekerja B menyelesaikan 1/15 bagian per hari.<br>2) Jika bekerja bersama: 1/10 + 1/15 = 3/30 + 2/30 = 5/30 = 1/6 bagian per hari.<br>3) Waktu selesai = kebalikan dari 1/6, yaitu 6 hari."
  },
  { // No 77
    sub: "Numerik (Soal Cerita)", sub2: "",
    q: "Lima pekerja bekerja 8 jam per hari dan menyelesaikan pekerjaan dalam 12 hari. Jika 8 pekerja bekerja 6 jam per hari dengan produktivitas sama, pekerjaan selesai dalam ....",
    opt: ["9 hari", "11 hari", "12 hari", "8 hari", "10 hari"],
    a: 4,
    pembahasan: "<b>Konsep Matematika Dasar:</b> Perbandingan beban kerja total (orang × jam × hari): total jam kerja yang dibutuhkan untuk menyelesaikan satu proyek selalu tetap.<br><br><b>Langkah Pengerjaan:</b><br>1) Hitung total beban kerja awal: 5 pekerja × 8 jam/hari × 12 hari = 480 jam-orang.<br>2) Bagi beban kerja dengan kapasitas baru (8 pekerja × 6 jam/hari = 48 jam-orang/hari): 480 ÷ 48 = 10 hari."
  },
  { // No 78
    sub: "Numerik (Soal Cerita)", sub2: "",
    q: "Usia seorang ayah tiga kali usia anaknya. Jika jumlah usia mereka 48 tahun, usia anak adalah ....",
    opt: ["18 tahun", "10 tahun", "16 tahun", "12 tahun", "14 tahun"],
    a: 3,
    pembahasan: "<b>Konsep Matematika Dasar:</b> Persamaan aljabar sederhana dari perbandingan usia: nyatakan usia yang lebih besar sebagai kelipatan dari usia yang lebih kecil.<br><br><b>Langkah Pengerjaan:</b><br>1) Misalkan usia anak = x, maka usia ayah = 3x.<br>2) Jumlah usia = x + 3x = 4x = 48.<br>3) Usia anak (x) = 48 ÷ 4 = 12 tahun."
  },
  { // No 79
    sub: "Numerik (Soal Cerita)", sub2: "",
    q: "Sebuah kendaraan menempuh 100 km dalam 2 jam pertama dan 120 km dalam 2 jam berikutnya. Kecepatan rata-ratanya adalah ....",
    opt: ["50 km/jam", "55 km/jam", "65 km/jam", "60 km/jam", "52,5 km/jam"],
    a: 1,
    pembahasan: "<b>Konsep Matematika Dasar:</b> Kecepatan rata-rata = Total Jarak Tempuh ÷ Total Waktu Tempuh (bukan rata-rata dari dua kecepatan).<br><br><b>Langkah Pengerjaan:</b><br>1) Total jarak = 100 km + 120 km = 220 km.<br>2) Total waktu = 2 jam + 2 jam = 4 jam.<br>3) Kecepatan rata-rata = 220 ÷ 4 = 55 km/jam."
  },
  { // No 80
    sub: "Numerik (Soal Cerita)", sub2: "",
    q: "Perbandingan A : B = 4 : 5. Jika jumlah A dan B adalah 81, nilai A adalah ....",
    opt: ["45", "48", "40", "32", "36"],
    a: 4,
    pembahasan: "<b>Konsep Matematika Dasar:</b> Membagi jumlah total berdasarkan rasio: Nilai bagian = (Rasio bagian ÷ Jumlah seluruh rasio) × Total nilai.<br><br><b>Langkah Pengerjaan:</b><br>1) Jumlah rasio A dan B = 4 + 5 = 9 bagian.<br>2) Nilai A = (4/9) × 81 = 4 × 9 = 36."
  },
  { // No 81
    sub: "Numerik (Soal Cerita)", sub2: "",
    q: "Sebuah pekerjaan dapat diselesaikan oleh 6 orang dalam 18 hari. Setelah bekerja selama 6 hari, dua orang berhenti. Jika kemampuan setiap pekerja sama, berapa hari tambahan yang diperlukan oleh empat orang yang tersisa untuk menyelesaikan pekerjaan?",
    opt: ["24 hari", "20 hari", "15 hari", "18 hari", "12 hari"],
    a: 3,
    pembahasan: "<b>Konsep Matematika Dasar:</b> Perbandingan berbalik nilai pada sisa pekerjaan: hitung sisa beban kerja dalam satuan orang-hari, lalu bagi dengan jumlah pekerja yang tersisa.<br><br><b>Langkah Pengerjaan:</b><br>1) Total rencana beban kerja = 6 orang × 18 hari = 108 orang-hari.<br>2) Sudah dikerjakan selama 6 hari oleh 6 orang = 6 × 6 = 36 orang-hari.<br>3) Sisa beban kerja = 108 − 36 = 72 orang-hari.<br>4) Dikerjakan oleh 4 orang tersisa: 72 ÷ 4 = 18 hari."
  },
  { // No 82
    sub: "Numerik (Soal Cerita)", sub2: "",
    q: "Perbandingan 2/3 : 4/9 dalam bentuk bilangan bulat paling sederhana adalah ....",
    opt: ["2 : 3", "4 : 3", "3 : 2", "6 : 5", "1 : 2"],
    a: 2,
    pembahasan: "<b>Konsep Matematika Dasar:</b> Menyederhanakan perbandingan dua pecahan dilakukan dengan mengali kedua pecahan dengan KPK dari penyebutnya, lalu menyederhanakan ke bilangan bulat terkecil.<br><br><b>Langkah Pengerjaan:</b><br>1) Penyebutnya adalah 3 dan 9 (KPK = 9).<br>2) Kalikan kedua sisi dengan 9: (2/3 × 9) : (4/9 × 9) = 6 : 4.<br>3) Bagi kedua bilangan dengan 2 → 3 : 2."
  },
  { // No 83
    sub: "Numerik (Soal Cerita)", sub2: "",
    q: "Sebuah mobil menempuh jarak 180 km dengan kecepatan 60 km/jam. Jika jarak yang sama ditempuh dengan kecepatan 72 km/jam, waktu yang diperlukan adalah ....",
    opt: ["2,5 jam", "2,25 jam", "2 jam", "2,75 jam", "3 jam"],
    a: 0,
    pembahasan: "<b>Konsep Matematika Dasar:</b> Rumus dasar Gerak Lurus Beraturan: Jarak = Kecepatan × Waktu, sehingga Waktu = Jarak ÷ Kecepatan.<br><br><b>Langkah Pengerjaan:</b><br>1) Jarak = 180 km, kecepatan baru = 72 km/jam.<br>2) Waktu = 180 ÷ 72 = 5 ÷ 2 = 2,5 jam."
  },
  { // No 84
    sub: "Numerik (Soal Cerita)", sub2: "",
    q: "Empat mesin menghasilkan 240 unit barang dalam 6 jam. Jika kemampuan setiap mesin sama, enam mesin yang bekerja selama 5 jam menghasilkan ....",
    opt: ["280 unit", "300 unit", "250 unit", "320 unit", "270 unit"],
    a: 1,
    pembahasan: "<b>Konsep Matematika Dasar:</b> Produktivitas per unit: hitung kapasitas 1 mesin dalam 1 jam terlebih dahulu, lalu kalikan dengan jumlah mesin dan jam yang baru.<br><br><b>Langkah Pengerjaan:</b><br>1) Total jam-mesin awal = 4 mesin × 6 jam = 24 jam-mesin menghasilkan 240 unit.<br>2) Kapasitas 1 mesin per jam = 240 ÷ 24 = 10 unit.<br>3) Untuk 6 mesin × 5 jam = 30 jam-mesin → 30 × 10 = 300 unit."
  },
  { // No 85
    sub: "Numerik (Soal Cerita)", sub2: "",
    q: "Kereta sepanjang 120 meter melewati sebuah tiang dalam 6 detik. Kecepatan kereta adalah ....",
    opt: ["72 km/jam", "60 km/jam", "70 km/jam", "66 km/jam", "80 km/jam"],
    a: 0,
    pembahasan: "<b>Konsep Matematika Dasar:</b> Saat kereta melewati tiang (titik diam), jarak yang ditempuh adalah panjang kereta itu sendiri. Konversi m/detik ke km/jam dilakukan dengan mengali 3,6.<br><br><b>Langkah Pengerjaan:</b><br>1) Kecepatan (m/detik) = 120 m ÷ 6 detik = 20 m/detik.<br>2) Konversi ke km/jam: 20 × 3,6 = 72 km/jam."
  },
  { // No 86
    sub: "Numerik (Soal Cerita)", sub2: "",
    q: "Dana Rp500 juta dibagikan kepada tiga pihak dengan rasio 2 : 3 : 5. Bagian pihak kedua adalah ....",
    opt: ["Rp175 juta", "Rp200 juta", "Rp150 juta", "Rp125 juta", "Rp100 juta"],
    a: 2,
    pembahasan: "<b>Konsep Matematika Dasar:</b> Pembagian nilai berdasarkan rasio: bagian pihak ke-2 = (rasio pihak ke-2 ÷ total seluruh rasio) × total dana.<br><br><b>Langkah Pengerjaan:</b><br>1) Total rasio = 2 + 3 + 5 = 10 bagian.<br>2) Bagian pihak kedua = (3/10) × Rp500 juta = Rp150 juta."
  },
  { // No 87
    sub: "Numerik (Soal Cerita)", sub2: "",
    q: "Harga 3 kg beras adalah Rp54.000. Dengan harga per kilogram tetap, harga 7,5 kg beras adalah…",
    opt: ["Rp135.000", "Rp140.000", "Rp130.000", "Rp126.000", "Rp120.000"],
    a: 0,
    pembahasan: "<b>Konsep Matematika Dasar:</b> Perbandingan senilai (harga satuan tetap): cari harga per 1 kg terlebih dahulu, lalu kalikan dengan berat yang ditanyakan.<br><br><b>Langkah Pengerjaan:</b><br>1) Harga 1 kg beras = Rp54.000 ÷ 3 = Rp18.000.<br>2) Harga 7,5 kg = 7,5 × Rp18.000 = Rp135.000."
  },
  { // No 88
    sub: "Numerik (Soal Cerita)", sub2: "",
    q: "Sebuah kendaraan bergerak dengan kecepatan 72 km/jam selama 25 menit. Jarak yang ditempuh adalah ....",
    opt: ["32 km", "30 km", "27 km", "24 km", "36 km"],
    a: 1,
    pembahasan: "<b>Konsep Matematika Dasar:</b> Konversi satuan waktu: ubah menit ke jam terlebih dahulu (1 jam = 60 menit) agar sesuai dengan satuan kecepatan km/jam.<br><br><b>Langkah Pengerjaan:</b><br>1) 25 menit = 25/60 jam = 5/12 jam.<br>2) Jarak = Kecepatan × Waktu = 72 × (5/12) = 6 × 5 = 30 km."
  },
  { // No 89
    sub: "Numerik (Soal Cerita)", sub2: "",
    q: "Sebanyak 12 pekerja menyelesaikan pekerjaan dalam 15 hari. Jika kemampuan setiap pekerja sama dan jumlah pekerjaan tetap, waktu yang diperlukan oleh 20 pekerja adalah ....",
    opt: ["12 hari", "15 hari", "8 hari", "9 hari", "10 hari"],
    a: 3,
    pembahasan: "<b>Konsep Matematika Dasar:</b> Perbandingan berbalik nilai: semakin banyak pekerja, waktu yang dibutuhkan semakin sedikit (Pekerja₁ × Hari₁ = Pekerja₂ × Hari₂).<br><br><b>Langkah Pengerjaan:</b><br>1) Total beban kerja = 12 pekerja × 15 hari = 180 pekerja-hari.<br>2) Waktu untuk 20 pekerja = 180 ÷ 20 = 9 hari."
  },
  { // No 90
    sub: "Numerik (Soal Cerita)", sub2: "",
    q: "Perbandingan usia Ani dan Budi adalah 4 : 5. Jika jumlah usia mereka 45 tahun, usia Ani adalah ....",
    opt: ["25 tahun", "22 tahun", "20 tahun", "24 tahun", "18 tahun"],
    a: 2,
    pembahasan: "<b>Konsep Matematika Dasar:</b> Menghitung nilai dari perbandingan jumlah: Nilai bagian = (Rasio bagian ÷ Jumlah rasio) × Jumlah nilai.<br><br><b>Langkah Pengerjaan:</b><br>1) Jumlah rasio Ani dan Budi = 4 + 5 = 9 bagian.<br>2) Usia Ani = (4/9) × 45 = 4 × 5 = 20 tahun."
  },
  { // No 91
    sub: "Numerik (Soal Cerita)", sub2: "",
    q: "Delapan pekerja menghasilkan 120 produk dalam 5 hari. Dengan produktivitas yang sama, 12 pekerja dalam 8 hari akan menghasilkan ....",
    opt: ["216 produk", "288 produk", "240 produk", "300 produk", "264 produk"],
    a: 1,
    pembahasan: "<b>Konsep Matematika Dasar:</b> Produktivitas kerja gabungan: hitung produk per 1 pekerja per 1 hari, lalu kalikan dengan jumlah pekerja dan hari yang baru.<br><br><b>Langkah Pengerjaan:</b><br>1) Total hari-pekerja awal = 8 × 5 = 40 menghasilkan 120 produk.<br>2) Produktivitas = 120 ÷ 40 = 3 produk per pekerja per hari.<br>3) Untuk 12 pekerja × 8 hari = 96 × 3 = 288 produk."
  },
  { // No 92
    sub: "Numerik (Soal Cerita)", sub2: "",
    q: "Seorang pengemudi menempuh perjalanan antarkota sejauh 135 km. Ia berangkat pukul 08.20 dan berkendara dengan kecepatan rata-rata 60 km/jam. Setelah tiba, ia harus mengisi bahan bakar selama 15 menit sebelum melanjutkan perjalanan. Waktu tiba di kota tujuan pertama adalah ....",
    opt: ["11.00", "10.25", "10.35", "10.45", "10.50"],
    a: 2,
    pembahasan: "<b>Konsep Matematika Dasar:</b> Menghitung waktu tiba: Waktu tiba = Waktu berangkat + Waktu tempuh. Perhatikan bahwa kalimat menanyakan 'waktu tiba di kota tujuan pertama' (sebelum mengisi bahan bakar 15 menit).<br><br><b>Langkah Pengerjaan:</b><br>1) Waktu tempuh = Jarak ÷ Kecepatan = 135 ÷ 60 = 2,25 jam = 2 jam 15 menit.<br>2) Waktu tiba di kota tujuan pertama = 08.20 + 2 jam 15 menit = 10.35."
  },
  { // No 93
    sub: "Numerik (Soal Cerita)", sub2: "",
    q: "Dua kendaraan berangkat bersamaan dari titik yang sama dan bergerak ke arah berlawanan pada jalan lurus. Kecepatan kendaraan pertama 50 km/jam dan kendaraan kedua 70 km/jam. Jika keduanya bergerak selama 1 jam 30 menit tanpa berhenti, jarak antara kedua kendaraan adalah ....",
    opt: ["175 km", "180 km", "150 km", "190 km", "165 km"],
    a: 1,
    pembahasan: "<b>Konsep Matematika Dasar:</b> Dua benda bergerak saling menjauh (arah berlawanan): kecepatan relatifnya adalah penjumlahan kedua kecepatan (v_total = v₁ + v₂).<br><br><b>Langkah Pengerjaan:</b><br>1) Kecepatan gabungan = 50 + 70 = 120 km/jam.<br>2) Waktu = 1 jam 30 menit = 1,5 jam.<br>3) Jarak pisah = 120 × 1,5 = 180 km."
  },
  { // No 94
    sub: "Numerik (Soal Cerita)", sub2: "",
    q: "Diketahui A : B = 3 : 4 dan B : C = 6 : 5. Perbandingan A : C adalah ....",
    opt: ["18 : 20", "10 : 9", "12 : 10", "3 : 5", "9 : 10"],
    a: 4,
    pembahasan: "<b>Konsep Matematika Dasar:</b> Perbandingan bertingkat: samakan nilai variabel penghubung (B) menggunakan KPK dari 4 dan 6, yaitu 12.<br><br><b>Langkah Pengerjaan:</b><br>1) A : B = 3 : 4 (kalikan 3) → 9 : 12.<br>2) B : C = 6 : 5 (kalikan 2) → 12 : 10.<br>3) Gabungkan A : B : C = 9 : 12 : 10, sehingga A : C = 9 : 10."
  },
  { // No 95
    sub: "Numerik (Soal Cerita)", sub2: "",
    q: "Sebuah tangki kosong diisi oleh pipa yang dapat memenuhi tangki dalam 6 jam. Pada saat yang sama, saluran pembuangan dapat mengosongkan tangki penuh dalam 12 jam. Jika keduanya dibuka bersamaan, tangki akan penuh dalam ....",
    opt: ["10 jam", "9 jam", "8 jam", "18 jam", "12 jam"],
    a: 4,
    pembahasan: "<b>Konsep Matematika Dasar:</b> Pipa pengisi dan pengosong dibuka bersamaan: laju bersih pengisian per jam = Laju isi − Laju buang.<br><br><b>Langkah Pengerjaan:</b><br>1) Pipa isi = 1/6 tangki/jam; saluran buang = 1/12 tangki/jam.<br>2) Laju bersih = 1/6 − 1/12 = 2/12 − 1/12 = 1/12 tangki/jam.<br>3) Waktu penuh = kebalikan dari 1/12, yaitu 12 jam."
  },
  { // No 96
    sub: "Numerik (Soal Cerita)", sub2: "",
    q: "Lima buku tulis memiliki harga total Rp75.000. Jika harga setiap buku sama, harga delapan buku tulis adalah ....",
    opt: ["Rp125.000", "Rp115.000", "Rp110.000", "Rp120.000", "Rp105.000"],
    a: 3,
    pembahasan: "<b>Konsep Matematika Dasar:</b> Perbandingan senilai: cari harga satuan (1 buku) terlebih dahulu, lalu kalikan dengan jumlah buku yang ditanyakan.<br><br><b>Langkah Pengerjaan:</b><br>1) Harga 1 buku = Rp75.000 ÷ 5 = Rp15.000.<br>2) Harga 8 buku = 8 × Rp15.000 = Rp120.000."
  },
  { // No 97
    sub: "Numerik (Soal Cerita)", sub2: "",
    q: "Jumlah penduduk sebuah desa 8.000 orang. Dalam satu tahun jumlahnya naik 5%, lalu pada tahun berikutnya turun 5% dari jumlah terbaru. Jumlah penduduk akhirnya adalah ....",
    opt: ["8.020 orang", "8.000 orang", "7.980 orang", "7.900 orang", "7.950 orang"],
    a: 2,
    pembahasan: "<b>Konsep Matematika Dasar:</b> Perubahan persentase beruntun tidak saling meniadakan karena persentase kedua dihitung dari nilai terbaru setelah perubahan pertama.<br><br><b>Langkah Pengerjaan:</b><br>1) Tahun ke-1 (naik 5%): 8.000 + (5% × 8.000) = 8.000 + 400 = 8.400 orang.<br>2) Tahun ke-2 (turun 5% dari 8.400): 8.400 − (5% × 8.400) = 8.400 − 420 = 7.980 orang."
  },
  { // No 98
    sub: "Numerik (Soal Cerita)", sub2: "",
    q: "Panitia menyiapkan paket alat tulis yang masing-masing berisi 1 lusin pensil. Untuk peserta pertama disiapkan 3 kodi pensil, sedangkan untuk peserta kedua disiapkan 4 lusin pensil. Jumlah seluruh pensil yang disiapkan adalah ....",
    opt: ["96 pensil", "120 pensil", "132 pensil", "108 pensil", "112 pensil"],
    a: 3,
    pembahasan: "<b>Konsep Matematika Dasar:</b> Konversi satuan jumlah: 1 kodi = 20 buah dan 1 lusin = 12 buah.<br><br><b>Langkah Pengerjaan:</b><br>1) Peserta pertama = 3 kodi = 3 × 20 = 60 pensil.<br>2) Peserta kedua = 4 lusin = 4 × 12 = 48 pensil.<br>3) Total seluruh pensil = 60 + 48 = 108 pensil."
  },
  { // No 99
    sub: "Numerik (Soal Cerita)", sub2: "",
    q: "Sebanyak 20 liter larutan mengandung 30% zat terlarut. Jika ditambahkan 10 liter air murni, persentase zat terlarut dalam campuran menjadi ....",
    opt: ["25%", "20%", "15%", "22%", "18%"],
    a: 1,
    pembahasan: "<b>Konsep Matematika Dasar:</b> Masalah campuran larutan: ketika air murni ditambahkan, jumlah zat terlarut tetap sama, sedangkan volume total larutan bertambah.<br><br><b>Langkah Pengerjaan:</b><br>1) Jumlah zat terlarut awal = 30% × 20 liter = 6 liter.<br>2) Volume larutan baru = 20 + 10 = 30 liter.<br>3) Persentase baru = (6 ÷ 30) × 100% = 20%."
  },
  { // No 100
    sub: "Numerik (Soal Cerita)", sub2: "",
    q: "Sebuah kelompok memiliki 240 anggota. Sebanyak 3/4 anggota hadir. Dari anggota yang hadir, 20% mengikuti sesi lanjutan. Banyak anggota yang mengikuti sesi lanjutan adalah ....",
    opt: ["40 orang", "42 orang", "32 orang", "48 orang", "36 orang"],
    a: 4,
    pembahasan: "<b>Konsep Matematika Dasar:</b> Persentase bertingkat: hitung jumlah kelompok pertama terlebih dahulu, kemudian hitung persentase dari hasil kelompok tersebut.<br><br><b>Langkah Pengerjaan:</b><br>1) Anggota yang hadir = (3/4) × 240 = 180 orang.<br>2) Anggota yang ikut sesi lanjutan = 20% × 180 = 36 orang."
  },
  { // No 101
    sub: "Numerik (Soal Cerita)", sub2: "",
    q: "Harga barang Rp250.000 mendapat potongan 20%, kemudian harga setelah potongan naik 10%. Harga akhir barang adalah ....",
    opt: ["Rp220.000", "Rp210.000", "Rp225.000", "Rp230.000", "Rp200.000"],
    a: 0,
    pembahasan: "<b>Konsep Matematika Dasar:</b> Perubahan persentase beruntun: hitung harga setelah diskon terlebih dahulu, baru tambahkan kenaikan persentase dari harga baru tersebut.<br><br><b>Langkah Pengerjaan:</b><br>1) Setelah diskon 20%: Rp250.000 × (100% − 20%) = Rp250.000 × 80% = Rp200.000.<br>2) Naik 10% dari Rp200.000: Rp200.000 + (10% × Rp200.000) = Rp200.000 + Rp20.000 = Rp220.000."
  },
  { // No 102
    sub: "Numerik (Soal Cerita)", sub2: "",
    q: "Harga sebuah barang Rp250.000 naik 12%, kemudian harga setelah kenaikan tersebut mendapat potongan 10%. Harga akhirnya adalah ....",
    opt: ["Rp245.000", "Rp260.000", "Rp280.000", "Rp252.000", "Rp250.000"],
    a: 3,
    pembahasan: "<b>Konsep Matematika Dasar:</b> Perubahan persentase beruntun: hitung harga setelah kenaikan terlebih dahulu, lalu potong diskon dari harga baru tersebut.<br><br><b>Langkah Pengerjaan:</b><br>1) Harga naik 12%: Rp250.000 + (12% × Rp250.000) = Rp250.000 + Rp30.000 = Rp280.000.<br>2) Potongan 10% dari Rp280.000: Rp280.000 − Rp28.000 = Rp252.000."
  },
  { // No 103
    sub: "Numerik (Soal Cerita)", sub2: "",
    q: "Sebuah gulungan kabel memiliki panjang 1,8 km. Untuk empat gedung, teknisi menggunakan kabel masing-masing 325 meter. Sisa kabel setelah seluruh pemasangan adalah ....",
    opt: ["400 meter", "450 meter", "500 meter", "600 meter", "550 meter"],
    a: 2,
    pembahasan: "<b>Konsep Matematika Dasar:</b> Konversi satuan panjang: 1 km = 1.000 meter. Samakan semua satuan ke meter sebelum dikurangkan.<br><br><b>Langkah Pengerjaan:</b><br>1) Panjang kabel awal = 1,8 km = 1,8 × 1.000 = 1.800 meter.<br>2) Kabel terpakai untuk 4 gedung = 4 × 325 = 1.300 meter.<br>3) Sisa kabel = 1.800 − 1.300 = 500 meter."
  },
  { // No 104
    sub: "Numerik (Soal Cerita)", sub2: "",
    q: "Seseorang memperoleh gaji Rp4.000.000 per bulan. Sebanyak 40% digunakan untuk biaya tempat tinggal dan 15% ditabung. Jumlah uang yang ditabung setiap bulan adalah ...",
    opt: ["Rp550.000", "Rp600.000", "Rp500.000", "Rp400.000", "Rp650.000"],
    a: 1,
    pembahasan: "<b>Konsep Matematika Dasar:</b> Persentase bagian dari gaji total: langsung kalikan persentase yang ditanyakan (tabungan 15%) dengan gaji total.<br><br><b>Langkah Pengerjaan:</b><br>1) Bagian tabungan = 15% × Rp4.000.000.<br>2) (15/100) × 4.000.000 = 15 × 40.000 = Rp600.000."
  },
  { // No 105
    sub: "Numerik (Soal Cerita)", sub2: "",
    q: "Sebuah toko membeli barang seharga Rp160.000 dan menjualnya seharga Rp184.000. Persentase keuntungan terhadap harga beli adalah ....",
    opt: ["12%", "20%", "10%", "15%", "18%"],
    a: 3,
    pembahasan: "<b>Konsep Matematika Dasar:</b> Persentase keuntungan terhadap harga beli = (Untung ÷ Harga beli) × 100%.<br><br><b>Langkah Pengerjaan:</b><br>1) Untung = Rp184.000 − Rp160.000 = Rp24.000.<br>2) Persentase untung = (24.000 ÷ 160.000) × 100% = (24 ÷ 160) × 100% = 15%."
  },
  { // No 106
    sub: "Numerik (Soal Cerita)", sub2: "",
    q: "Sebuah koperasi menerima 8 karung beras, masing-masing berbobot 25 kg. Sebanyak 375 kg beras akan disiapkan untuk kegiatan sosial. Berapa kilogram beras tambahan yang harus dibeli agar kebutuhan terpenuhi?",
    opt: ["170 kg", "160 kg", "185 kg", "175 kg", "150 kg"],
    a: 3,
    pembahasan: "<b>Konsep Matematika Dasar:</b> Operasi hitung satuan berat: hitung total berat yang sudah tersedia, lalu kurangkan dari total kebutuhan.<br><br><b>Langkah Pengerjaan:</b><br>1) Beras yang diterima = 8 karung × 25 kg = 200 kg.<br>2) Tambahan yang harus dibeli = 375 kg − 200 kg = 175 kg."
  },
  { // No 107
    sub: "Numerik (Soal Cerita)", sub2: "Kombinasi Optimal",
    q: "Panitia kegiatan bakti sosial menyediakan tiga jenis tenda bagi para relawan. Kapasitas dan biaya sewa tiap jenis tenda ditunjukkan pada tabel berikut.<table style=\"border-collapse:collapse;margin:8px 0;\"><tr><th style=\"border:1px solid #888;padding:4px 12px;\">Jenis Tenda</th><th style=\"border:1px solid #888;padding:4px 12px;\">Kapasitas</th><th style=\"border:1px solid #888;padding:4px 12px;\">Biaya Sewa</th></tr><tr><td style=\"border:1px solid #888;padding:4px 12px;text-align:center;\">Tipe P</td><td style=\"border:1px solid #888;padding:4px 12px;text-align:center;\">20 orang</td><td style=\"border:1px solid #888;padding:4px 12px;text-align:center;\">Rp320.000</td></tr><tr><td style=\"border:1px solid #888;padding:4px 12px;text-align:center;\">Tipe Q</td><td style=\"border:1px solid #888;padding:4px 12px;text-align:center;\">30 orang</td><td style=\"border:1px solid #888;padding:4px 12px;text-align:center;\">Rp450.000</td></tr><tr><td style=\"border:1px solid #888;padding:4px 12px;text-align:center;\">Tipe R</td><td style=\"border:1px solid #888;padding:4px 12px;text-align:center;\">50 orang</td><td style=\"border:1px solid #888;padding:4px 12px;text-align:center;\">Rp800.000</td></tr></table>Pernyataan:<br>1. Jumlah relawan yang harus ditampung adalah 140 orang.<br>2. Tidak boleh ada relawan yang tidak mendapat tempat di dalam tenda.<br>3. Setiap tenda yang disewa harus terisi penuh sesuai kapasitasnya.<br>4. Panitia ingin mengeluarkan biaya sewa seminimal mungkin.<br>Berdasarkan informasi tersebut, kombinasi tenda yang paling hemat adalah ....",
    opt: ["2 Tenda R dan 2 Tenda P", "4 Tenda Q dan 1 Tenda P", "1 Tenda R, 2 Tenda Q, dan 1 Tenda P", "1 Tenda R dan 3 Tenda Q", "7 Tenda P"],
    a: 1,
    pembahasan: "<b>Konsep Matematika Dasar:</b> Optimalisasi biaya bersyarat: seluruh kombinasi harus memenuhi total target tepat (140 orang) karena setiap tenda wajib terisi penuh sesuai kapasitasnya, lalu dipilih kombinasi dengan total biaya paling rendah. Untuk membandingkan efisiensi tiap jenis tenda secara adil, hitung biaya satuan per orang (Biaya Sewa ÷ Kapasitas).<br><br><b>Cara Cepat SKD (&lt; 45 detik):</b><br>1) Hitung tarif per orang: Tipe P = 320 ÷ 20 = Rp16.000/orang, Tipe Q = 450 ÷ 30 = Rp15.000/orang (paling hemat), Tipe R = 800 ÷ 50 = Rp16.000/orang.<br>2) Langsung cari opsi yang paling banyak memakai Tipe Q dan jumlah kapasitasnya tepat 140 → opsi C hanya 130 orang (gugur), opsi B memakai 4 Tipe Q + 1 Tipe P (120 + 20 = 140), lebih banyak Q dibanding opsi D (3 Tipe Q + 1 Tipe R), jadi pasti B paling murah!<br><br><b>Langkah Pengerjaan Lengkap:</b><br>1) Uji syarat kapasitas (harus = 140 orang):<br>&nbsp;&nbsp;&nbsp;- A (2R + 2P) = 2(50) + 2(20) = 140 orang → 2(800.000) + 2(320.000) = Rp2.240.000.<br>&nbsp;&nbsp;&nbsp;- B (4Q + 1P) = 4(30) + 1(20) = 140 orang → 4(450.000) + 320.000 = Rp2.120.000.<br>&nbsp;&nbsp;&nbsp;- C (1R + 2Q + 1P) = 50 + 60 + 20 = 130 orang (tidak memenuhi syarat, kurang 10 orang).<br>&nbsp;&nbsp;&nbsp;- D (1R + 3Q) = 50 + 90 = 140 orang → 800.000 + 3(450.000) = Rp2.150.000.<br>&nbsp;&nbsp;&nbsp;- E (7P) = 7(20) = 140 orang → 7(320.000) = Rp2.240.000.<br>2) Biaya paling rendah yang memenuhi seluruh pernyataan adalah Rp2.120.000 (opsi B).<br><br><b>Pertimbangan Jika Soal Berubah Bentuk:</b> Jika syarat #3 diubah menjadi \"boleh tidak terisi penuh\", maka kombinasi seperti 3R = 150 orang (Rp2.400.000) boleh diuji, tetapi tetap kalah hemat dari 4Q + 1P. Jika prioritas #4 diubah menjadi \"jumlah tenda paling sedikit\", jawabannya berubah ke opsi yang memakai kapasitas terbesar (2R + 2P atau 3R jika boleh sisa)."
  },
  { // No 108
    sub: "Numerik (Soal Cerita)", sub2: "Kombinasi Optimal",
    q: "Sebuah dinas sosial akan mengirimkan paket beras ke lokasi bencana menggunakan tiga jenis karung kemasan. Daya muat dan biaya angkut tiap jenis karung ditunjukkan pada tabel berikut.<table style=\"border-collapse:collapse;margin:8px 0;\"><tr><th style=\"border:1px solid #888;padding:4px 12px;\">Jenis Karung</th><th style=\"border:1px solid #888;padding:4px 12px;\">Daya Muat</th><th style=\"border:1px solid #888;padding:4px 12px;\">Biaya Angkut</th></tr><tr><td style=\"border:1px solid #888;padding:4px 12px;text-align:center;\">Karung Kecil</td><td style=\"border:1px solid #888;padding:4px 12px;text-align:center;\">15 kg</td><td style=\"border:1px solid #888;padding:4px 12px;text-align:center;\">Rp33.000</td></tr><tr><td style=\"border:1px solid #888;padding:4px 12px;text-align:center;\">Karung Sedang</td><td style=\"border:1px solid #888;padding:4px 12px;text-align:center;\">30 kg</td><td style=\"border:1px solid #888;padding:4px 12px;text-align:center;\">Rp63.000</td></tr><tr><td style=\"border:1px solid #888;padding:4px 12px;text-align:center;\">Karung Besar</td><td style=\"border:1px solid #888;padding:4px 12px;text-align:center;\">45 kg</td><td style=\"border:1px solid #888;padding:4px 12px;text-align:center;\">Rp90.000</td></tr></table>Pernyataan:<br>1. Total beras yang akan dikirim adalah 240 kg.<br>2. Seluruh beras harus terkirim dalam satu kali pengiriman.<br>3. Setiap karung yang dipakai harus terisi penuh sesuai daya muatnya.<br>4. Dinas ingin menekan biaya angkut serendah mungkin.<br>Berdasarkan informasi tersebut, kombinasi karung yang paling hemat adalah ....",
    opt: ["8 Karung Sedang", "4 Karung Besar dan 2 Karung Sedang", "4 Karung Besar, 1 Karung Sedang, dan 2 Karung Kecil", "5 Karung Besar dan 1 Karung Kecil", "2 Karung Besar dan 5 Karung Sedang"],
    a: 3,
    pembahasan: "<b>Konsep Matematika Dasar:</b> Optimalisasi biaya pengiriman berbasis tarif satuan per kilogram (Biaya Angkut ÷ Daya Muat) dengan batas kesetaraan penuh (Total = 240 kg).<br><br><b>Cara Cepat SKD (&lt; 40 detik):</b><br>1) Hitung tarif per kg (atau per 15 kg): Kecil = Rp33.000/15 kg (Rp2.200/kg), Sedang = Rp63.000 ÷ 2 = Rp31.500/15 kg (Rp2.100/kg), Besar = Rp90.000 ÷ 3 = Rp30.000/15 kg (Rp2.000/kg — paling hemat).<br>2) Maksimalkan Karung Besar: 5 Besar = 225 kg, sisa 15 kg = 1 Kecil. Total tepat 240 kg → langsung pilih D!<br><br><b>Langkah Pengerjaan Lengkap:</b><br>1) Pastikan seluruh opsi berjumlah tepat 240 kg, lalu hitung biayanya:<br>&nbsp;&nbsp;&nbsp;- A (8 Sedang = 240 kg): 8 × 63.000 = Rp504.000.<br>&nbsp;&nbsp;&nbsp;- B (4 Besar + 2 Sedang = 180 + 60 = 240 kg): 360.000 + 126.000 = Rp486.000.<br>&nbsp;&nbsp;&nbsp;- C (4 Besar + 1 Sedang + 2 Kecil = 180 + 30 + 30 = 240 kg): 360.000 + 63.000 + 66.000 = Rp489.000.<br>&nbsp;&nbsp;&nbsp;- D (5 Besar + 1 Kecil = 225 + 15 = 240 kg): 450.000 + 33.000 = Rp483.000.<br>&nbsp;&nbsp;&nbsp;- E (2 Besar + 5 Sedang = 90 + 150 = 240 kg): 180.000 + 315.000 = Rp495.000.<br>2) Biaya paling rendah adalah Rp483.000 (opsi D).<br><br><b>Pertimbangan Jika Soal Berubah Bentuk:</b> Jika syarat #3 dihapus (karung boleh tidak penuh), maka 6 Karung Besar (Rp540.000) tetap lebih mahal daripada 5 Besar + 1 Kecil. Jika ada biaya tetap per karung (misal biaya bongkar Rp5.000/karung), maka jumlah karung ikut memengaruhi total biaya sehingga opsi dengan jumlah karung lebih sedikit harus dihitung ulang."
  },
  { // No 109
    sub: "Numerik (Soal Cerita)", sub2: "Kombinasi Optimal",
    q: "Sebuah lembaga diklat akan membeli modul pelatihan dalam bentuk paket ikatan dari percetakan. Isi dan harga tiap jenis paket ditunjukkan pada tabel berikut.<table style=\"border-collapse:collapse;margin:8px 0;\"><tr><th style=\"border:1px solid #888;padding:4px 12px;\">Jenis Paket</th><th style=\"border:1px solid #888;padding:4px 12px;\">Isi Paket</th><th style=\"border:1px solid #888;padding:4px 12px;\">Harga Paket</th></tr><tr><td style=\"border:1px solid #888;padding:4px 12px;text-align:center;\">Paket A</td><td style=\"border:1px solid #888;padding:4px 12px;text-align:center;\">25 eksemplar</td><td style=\"border:1px solid #888;padding:4px 12px;text-align:center;\">Rp275.000</td></tr><tr><td style=\"border:1px solid #888;padding:4px 12px;text-align:center;\">Paket B</td><td style=\"border:1px solid #888;padding:4px 12px;text-align:center;\">50 eksemplar</td><td style=\"border:1px solid #888;padding:4px 12px;text-align:center;\">Rp525.000</td></tr><tr><td style=\"border:1px solid #888;padding:4px 12px;text-align:center;\">Paket C</td><td style=\"border:1px solid #888;padding:4px 12px;text-align:center;\">100 eksemplar</td><td style=\"border:1px solid #888;padding:4px 12px;text-align:center;\">Rp1.000.000</td></tr></table>Pernyataan:<br>1. Kebutuhan modul pelatihan adalah 250 eksemplar.<br>2. Tidak boleh ada kekurangan maupun kelebihan modul yang dibeli.<br>3. Setiap paket yang dibeli bersifat utuh sesuai isi paketnya.<br>4. Lembaga ingin mengeluarkan biaya pembelian seminimal mungkin.<br>Berdasarkan informasi tersebut, kombinasi paket yang paling hemat adalah ....",
    opt: ["2 Paket C dan 1 Paket B", "2 Paket C dan 2 Paket A", "1 Paket C dan 3 Paket B", "5 Paket B", "1 Paket C, 2 Paket B, dan 2 Paket A"],
    a: 0,
    pembahasan: "<b>Konsep Matematika Dasar:</b> Membandingkan harga per satuan barang (Harga Paket ÷ Isi Paket) untuk memilih kombinasi dengan total biaya minimum pada target tepat 250 eksemplar.<br><br><b>Cara Cepat SKD (&lt; 35 detik):</b><br>1) Hitung harga per 25 eksemplar: Paket A = Rp275.000 (Rp11.000/eks), Paket B = 525.000 ÷ 2 = Rp262.500 (Rp10.500/eks), Paket C = 1.000.000 ÷ 4 = Rp250.000 (Rp10.000/eks — paling hemat).<br>2) Karena 250 = 200 + 50, ambil 2 Paket C (200 eks) dan sisanya 50 eks pilih 1 Paket B (lebih murah Rp25.000 daripada 2 Paket A) → langsung pilih A!<br><br><b>Langkah Pengerjaan Lengkap:</b><br>1) Hitung biaya semua opsi yang tepat berjumlah 250 eksemplar:<br>&nbsp;&nbsp;&nbsp;- A (2C + 1B = 200 + 50 = 250): 2(1.000.000) + 525.000 = Rp2.525.000.<br>&nbsp;&nbsp;&nbsp;- B (2C + 2A = 200 + 50 = 250): 2(1.000.000) + 2(275.000) = Rp2.550.000.<br>&nbsp;&nbsp;&nbsp;- C (1C + 3B = 100 + 150 = 250): 1.000.000 + 3(525.000) = Rp2.575.000.<br>&nbsp;&nbsp;&nbsp;- D (5B = 250): 5 × 525.000 = Rp2.625.000.<br>&nbsp;&nbsp;&nbsp;- E (1C + 2B + 2A = 100 + 100 + 50 = 250): 1.000.000 + 1.050.000 + 550.000 = Rp2.600.000.<br>2) Biaya minimum adalah Rp2.525.000 (opsi A).<br><br><b>Pertimbangan Jika Soal Berubah Bentuk:</b> Jika syarat #2 diubah menjadi \"kebutuhan minimal 250 eksemplar (boleh lebih)\", cek apakah 3 Paket C = 300 eks (Rp3.000.000) lebih murah—ternyata masih lebih mahal dari 2C + 1B, tetapi jika kebutuhannya 290 eksemplar, maka 3 Paket C bisa menjadi opsi termurah."
  },
  { // No 110
    sub: "Numerik (Soal Cerita)", sub2: "Kombinasi Optimal",
    q: "Sebuah rombongan wisata akan menyeberang ke pulau menggunakan perahu sewaan. Kapasitas dan tarif sewa tiap jenis perahu ditunjukkan pada tabel berikut.<table style=\"border-collapse:collapse;margin:8px 0;\"><tr><th style=\"border:1px solid #888;padding:4px 12px;\">Jenis Perahu</th><th style=\"border:1px solid #888;padding:4px 12px;\">Kapasitas</th><th style=\"border:1px solid #888;padding:4px 12px;\">Tarif Sewa</th></tr><tr><td style=\"border:1px solid #888;padding:4px 12px;text-align:center;\">Perahu Kencana</td><td style=\"border:1px solid #888;padding:4px 12px;text-align:center;\">10 orang</td><td style=\"border:1px solid #888;padding:4px 12px;text-align:center;\">Rp250.000</td></tr><tr><td style=\"border:1px solid #888;padding:4px 12px;text-align:center;\">Perahu Bahari</td><td style=\"border:1px solid #888;padding:4px 12px;text-align:center;\">20 orang</td><td style=\"border:1px solid #888;padding:4px 12px;text-align:center;\">Rp460.000</td></tr><tr><td style=\"border:1px solid #888;padding:4px 12px;text-align:center;\">Perahu Samudra</td><td style=\"border:1px solid #888;padding:4px 12px;text-align:center;\">35 orang</td><td style=\"border:1px solid #888;padding:4px 12px;text-align:center;\">Rp840.000</td></tr></table>Pernyataan:<br>1. Jumlah anggota rombongan adalah 110 orang.<br>2. Seluruh anggota rombongan harus terangkut dalam satu kali penyeberangan.<br>3. Setiap perahu yang disewa harus terisi penuh sesuai kapasitasnya.<br>4. Rombongan ingin membayar total tarif sewa semurah mungkin.<br>Berdasarkan informasi tersebut, kombinasi perahu yang paling hemat adalah ....",
    opt: ["2 Perahu Samudra dan 2 Perahu Bahari", "1 Perahu Samudra, 3 Perahu Bahari, dan 1 Perahu Kencana", "5 Perahu Bahari dan 1 Perahu Kencana", "2 Perahu Samudra dan 4 Perahu Kencana", "3 Perahu Bahari dan 5 Perahu Kencana"],
    a: 2,
    pembahasan: "<b>Konsep Matematika Dasar:</b> Optimalisasi tarif sewa transportasi bersyarat kapasitas penuh (Total = 110 orang) dengan memprioritaskan unit yang memiliki tarif per penumpang paling rendah.<br><br><b>Cara Cepat SKD (&lt; 45 detik):</b><br>1) Hitung tarif per orang: Kencana = 250 ÷ 10 = Rp25.000/orang, Bahari = 460 ÷ 20 = Rp23.000/orang (paling hemat), Samudra = 840 ÷ 35 = Rp24.000/orang (ingat 84 ÷ 3,5 = 24).<br>2) Buang opsi B karena kapasitasnya 35 + 60 + 10 = 105 orang (kurang dari 110).<br>3) Dari opsi yang tersisa, pilih yang paling banyak memakai Perahu Bahari: opsi C memakai 5 Bahari + 1 Kencana = 100 + 10 = 110 → langsung pilih C!<br><br><b>Langkah Pengerjaan Lengkap:</b><br>1) Periksa kapasitas dan hitung total biaya setiap opsi:<br>&nbsp;&nbsp;&nbsp;- A (2 Samudra + 2 Bahari = 70 + 40 = 110): 2(840.000) + 2(460.000) = 1.680.000 + 920.000 = Rp2.600.000.<br>&nbsp;&nbsp;&nbsp;- B (1 Samudra + 3 Bahari + 1 Kencana = 35 + 60 + 10 = 105 orang): gagal karena kurang 5 kursi.<br>&nbsp;&nbsp;&nbsp;- C (5 Bahari + 1 Kencana = 100 + 10 = 110): 5(460.000) + 250.000 = 2.300.000 + 250.000 = Rp2.550.000.<br>&nbsp;&nbsp;&nbsp;- D (2 Samudra + 4 Kencana = 70 + 40 = 110): 1.680.000 + 1.000.000 = Rp2.680.000.<br>&nbsp;&nbsp;&nbsp;- E (3 Bahari + 5 Kencana = 60 + 50 = 110): 1.380.000 + 1.250.000 = Rp2.630.000.<br>2) Kombinasi paling hemat yang memenuhi seluruh syarat adalah opsi C (Rp2.550.000).<br><br><b>Pertimbangan Jika Soal Berubah Bentuk:</b> Jika ada batasan tambahan seperti \"maksimal tersedia 4 Perahu Bahari\", maka opsi C tidak bisa dipilih dan jawabannya bergeser ke opsi A (2 Samudra + 2 Bahari = Rp2.600.000). Jika ada syarat \"perahu yang disewa sesedikit mungkin\", maka kombinasi dengan kapasitas besar seperti 2 Samudra + 2 Bahari (4 unit) lebih unggul daripada 5 Bahari + 1 Kencana (6 unit)."
  }
  ],
  tkp: []
};
// Pendaftaran ke aplikasi (jangan dihapus)
(window.TRYOUT_REG = window.TRYOUT_REG || {})[tryoutTIU2.no] = tryoutTIU2;
