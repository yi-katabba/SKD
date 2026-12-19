// TryOut-TIU.js - Try Out TIU 1 (khusus TIU Numerik, 20 soal, sumber: Paket 20 Soal dan Pembahasan TIU Numerik SKD 2026).
// Soal, opsi, dan pembahasan memakai HTML + LaTeX (KaTeX); lihat PANDUAN-HTML-LATEX.md.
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
//               Untuk Try Out dengan soal sedikit, SESUAIKAN supaya masuk akal (skor maks. = jumlah soal x 5).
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
    q: "Hasil yang mendekati dari operasi $\\dfrac{642 \\times 49}{79}$ adalah ....",
    opt: ["$320$", "$360$", "$400$", "$440$", "$480$"],
    a: 2,
    pembahasan: "<b>Konsep Dasar Matematika:</b> Pada estimasi perkalian dan pembagian berbentuk pecahan $\\dfrac{a \\times b}{c}$, bulatkan setiap bilangan ke puluhan terdekat yang saling mudah dibagi agar orde nilainya tetap terjaga tanpa menghitung penuh.<br><br><b>Cara Cepat SKD (< 20 detik):</b> Bulatkan $642 \\approx 640$, $49 \\approx 50$, dan $79 \\approx 80$. Bagi dulu $640 \\div 80 = 8$, lalu kalikan $8 \\times 50 = 400$ (<b>C</b>).<br><br><b>Langkah Pengerjaan Lengkap:</b> Estimasi pembulatan: $\\dfrac{640 \\times 50}{80} = \\dfrac{32.000}{80} = 400$. Verifikasi nilai eksak: $\\dfrac{642 \\times 49}{79} = \\dfrac{31.458}{79} \\approx 398{,}20$ (selisih sangat kecil, paling dekat dengan <b>400</b>).<br><br><b>Pertimbangan Jika Soal Berubah Bentuk:</b> Apabila selisih antaropsi lebih rapat (misalnya kelipatan 5 atau 10), cek arah pembulatan: di sini penyebut dibulatkan naik sedikit ($79 \\rightarrow 80$), sehingga hasil estimasi cenderung sedikit lebih kecil daripada hasil sebenarnya sebelum dikompensasi oleh pembilang."
  },
  { // No 2
    sub: "Numerik (Berhitung)", sub2: "",
    q: "Nilai dari $\\left(\\dfrac{3}{4} \\times 160\\right) + (25\\% \\times 84)$ adalah ....",
    opt: ["$139$", "$140$", "$141$", "$142$", "$144$"],
    a: 2,
    pembahasan: "<b>Konsep Dasar Matematika:</b> Pecahan dan persentase sama-sama menyatakan bagian dari keseluruhan; ubah persen istimewa ($25\\% = \\dfrac{1}{4}$) menjadi pecahan sederhana sebelum mengalikan.<br><br><b>Cara Cepat SKD (< 20 detik):</b> $\\dfrac{3}{4} \\times 160 = 3 \\times 40 = \\mathbf{120}$; $25\\% \\times 84 = \\dfrac{1}{4} \\times 84 = \\mathbf{21}$. Jumlah $= 120 + 21 = \\mathbf{141}$.<br><br><b>Langkah Pengerjaan Lengkap:</b> $\\left(\\dfrac{3}{4} \\times 160\\right) + \\left(\\dfrac{25}{100} \\times 84\\right) = 120 + 21 = \\mathbf{141}$.<br><br><b>Pertimbangan Jika Soal Berubah Bentuk:</b> Jika tanda di tengah diubah menjadi pengurangan ($-$) atau pembagian ($\\div$), tetap selesaikan nilai di dalam masing-masing kurung terlebih dahulu."
  },
  { // No 3
    sub: "Numerik (Berhitung)", sub2: "",
    q: "Biaya langganan bulanan turun dari Rp250.000 menjadi Rp210.000. Persentase penurunannya adalah ....",
    opt: ["$12\\%$", "$14\\%$", "$15\\%$", "$16\\%$", "$18\\%$"],
    a: 3,
    pembahasan: "<b>Konsep Dasar Matematika:</b> Persentase penurunan dihitung dari selisih nilai dibagi <b>nilai awal</b> (sebelum turun), dikali $100\\%$.<br><br><b>Cara Cepat SKD (< 20 detik):</b> Coret nol yang sama: turun dari $25$ ke $21$ (selisih <b>4</b>). Karena penyebutnya $25$, kalikan $4$ untuk jadi per seratus: $4 \\times 4 = \\mathbf{16\\%}$.<br><br><b>Langkah Pengerjaan Lengkap:</b> Selisih $= 250.000 - 210.000 = 40.000$. Persentase $= \\dfrac{40.000}{250.000} \\times 100\\% = \\dfrac{4}{25} \\times 100\\% = \\mathbf{16\\%}$.<br><br><b>Pertimbangan Jika Soal Berubah Bentuk:</b> Jika ditanya persentase kenaikan kembali dari Rp210.000 ke Rp250.000, penyebut berubah menjadi $210.000$ ($\\dfrac{40}{210} \\approx 19{,}05\\%$)."
  },
  { // No 4
    sub: "Numerik (Berhitung)", sub2: "Kesetaraan",
    q: "Pasangan perkalian yang menunjukkan nilai yang sama adalah ....",
    opt: ["$120 \\times 65$ sama dengan $150 \\times 54$", "$175 \\times 48$ sama dengan $140 \\times 60$", "$125 \\times 72$ sama dengan $150 \\times 58$", "$135 \\times 44$ sama dengan $110 \\times 52$", "$180 \\times 35$ sama dengan $140 \\times 42$"],
    a: 1,
    pembahasan: "<b>Konsep Dasar Matematika:</b> Pada perkalian $a \\times b$, hasil tetap sama apabila satu faktor dikalikan faktor $k$ dan faktor lainnya dibagi $k$.<br><br><b>Cara Cepat SKD (< 25 detik):</b> Bandingkan faktor: $175 \\div 140 = \\mathbf{\\dfrac{5}{4}}$, sedangkan $60 \\div 48 = \\mathbf{\\dfrac{5}{4}}$. Karena faktor pengali dan pembaginya seimbang ($\\dfrac{5}{4}$), nilainya pasti sama ($= 8.400$).<br><br><b>Langkah Pengerjaan Lengkap:</b> $175 \\times 48 = \\left(175 \\times \\dfrac{4}{5}\\right) \\times \\left(48 \\times \\dfrac{5}{4}\\right) = 140 \\times 60 = \\mathbf{8.400}$.<br><br><b>Pertimbangan Jika Soal Berubah Bentuk:</b> Jika operasinya pembagian ($a \\div b$), kesetaraan tercapai bila kedua bilangan dikali atau dibagi angka yang sama secara searah."
  },
  { // No 5
    sub: "Numerik (Deret Angka)", sub2: "",
    q: "Tentukan angka berikutnya: $9, 14, 21, 30, 41, \\ldots$",
    opt: ["$52$", "$53$", "$54$", "$55$", "$56$"],
    a: 2,
    pembahasan: "<b>Konsep Dasar Matematika:</b> Deret aritmetika bertingkat memiliki selisih antar suku yang naik secara konstan.<br><br><b>Cara Cepat SKD (< 15 detik):</b> Hitung selisihnya: $+5, +7, +9, +11$ $\\rightarrow$ berikutnya pasti $+13$ $\\rightarrow$ $41 + 13 = \\mathbf{54}$.<br><br><b>Langkah Pengerjaan Lengkap:</b> Suku ke-6 $= 41 + (11 + 2) = \\mathbf{54}$.<br><br><b>Pertimbangan Jika Soal Berubah Bentuk:</b> Jika selisih ganjil dimulai dari $+3$ ($2, 5, 10, 17, 26$), deret tersebut mengikuti rumus kuadrat $n^2 + 1$."
  },
  { // No 6
    sub: "Numerik (Deret Angka)", sub2: "",
    q: "Tentukan angka berikutnya: $12, 30, 17, 26, 22, 22, 27, \\ldots$",
    opt: ["$16$", "$18$", "$20$", "$31$", "$32$"],
    a: 1,
    pembahasan: "<b>Konsep Dasar Matematika:</b> Deret dua larik memisahkan barisan menjadi pola suku ganjil dan pola suku genap secara berselang-seling.<br><br><b>Cara Cepat SKD (< 15 detik):</b> Suku yang ditanya adalah posisi ke-8 (genap). Cek larik genap saja: $30, 26, 22, \\ldots$ (selalu $-4$) $\\rightarrow$ $22 - 4 = \\mathbf{18}$.<br><br><b>Langkah Pengerjaan Lengkap:</b> Larik ganjil: $12, 17, 22, 27$ ($+5$). Larik genap: $30, 26, 22, \\mathbf{18}$ ($-4$).<br><br><b>Pertimbangan Jika Soal Berubah Bentuk:</b> Jika tanda tanya berada di posisi ke-9, maka Anda harus mengikuti larik ganjil ($27 + 5 = 32$)."
  },
  { // No 7
    sub: "Numerik (Deret Angka)", sub2: "",
    q: "Tentukan angka berikutnya: $2, 5, 14, 41, 122, \\ldots$",
    opt: ["$363$", "$364$", "$365$", "$366$", "$367$"],
    a: 2,
    pembahasan: "<b>Konsep Dasar Matematika:</b> Deret geometri modifikasi ($\\times 3 - 1$) menghasilkan lonjakan mendekati tiga kali lipat tiap langkah.<br><br><b>Cara Cepat SKD (< 15 detik):</b> Cek rasio cepat: $2 \\times 3 - 1 = 5$, $5 \\times 3 - 1 = 14$, $14 \\times 3 - 1 = 41$, $41 \\times 3 - 1 = 122$ $\\rightarrow$ $122 \\times 3 - 1 = 366 - 1 = \\mathbf{365}$.<br><br><b>Langkah Pengerjaan Lengkap:</b> Suku ke-6 $= (122 \\times 3) - 1 = \\mathbf{365}$.<br><br><b>Pertimbangan Jika Soal Berubah Bentuk:</b> Bisa juga dilihat sebagai selisih pangkat tiga ($+3, +9, +27, +81, +243$)."
  },
  { // No 8
    sub: "Numerik (Deret Angka)", sub2: "",
    q: "Tentukan angka berikutnya: $3, 6, 9, 15, 24, 39, \\ldots$",
    opt: ["$54$", "$60$", "$63$", "$66$", "$72$"],
    a: 2,
    pembahasan: "<b>Konsep Dasar Matematika:</b> Deret Fibonacci membentuk suku baru dengan menjumlahkan dua suku tepat sebelumnya.<br><br><b>Cara Cepat SKD (< 15 detik):</b> $3 + 6 = 9$, $6 + 9 = 15$, $9 + 15 = 24$, $15 + 24 = 39$ $\\rightarrow$ langsung jumlahkan $24 + 39 = \\mathbf{63}$.<br><br><b>Langkah Pengerjaan Lengkap:</b> $U_7 = U_5 + U_6 = 24 + 39 = \\mathbf{63}$.<br><br><b>Pertimbangan Jika Soal Berubah Bentuk:</b> Jika suku selanjutnya adalah jumlah dua suku ditambah konstanta (misal $+1$), uji minimal tiga suku berurutan untuk memastikan konsistensinya."
  },
  { // No 9
    sub: "Numerik (Deret Angka)", sub2: "Pola Bilangan Tabel",
    q: "Perhatikan tabel dua kolom berikut. Berapakah jumlah nilai Kolom A dan Kolom B pada baris ke-7?<table style=\"border-collapse:collapse;margin:8px 0;\"><tr><th style=\"border:1px solid #888;padding:4px 12px;\">Baris</th><th style=\"border:1px solid #888;padding:4px 12px;\">Kolom A</th><th style=\"border:1px solid #888;padding:4px 12px;\">Kolom B</th></tr><tr><td style=\"border:1px solid #888;padding:4px 12px;text-align:center;\">$1$</td><td style=\"border:1px solid #888;padding:4px 12px;text-align:center;\">$5$</td><td style=\"border:1px solid #888;padding:4px 12px;text-align:center;\">$8$</td></tr><tr><td style=\"border:1px solid #888;padding:4px 12px;text-align:center;\">$2$</td><td style=\"border:1px solid #888;padding:4px 12px;text-align:center;\">$8$</td><td style=\"border:1px solid #888;padding:4px 12px;text-align:center;\">$14$</td></tr><tr><td style=\"border:1px solid #888;padding:4px 12px;text-align:center;\">$3$</td><td style=\"border:1px solid #888;padding:4px 12px;text-align:center;\">$11$</td><td style=\"border:1px solid #888;padding:4px 12px;text-align:center;\">$20$</td></tr><tr><td style=\"border:1px solid #888;padding:4px 12px;text-align:center;\">$4$</td><td style=\"border:1px solid #888;padding:4px 12px;text-align:center;\">$14$</td><td style=\"border:1px solid #888;padding:4px 12px;text-align:center;\">$26$</td></tr><tr><td style=\"border:1px solid #888;padding:4px 12px;text-align:center;\">$5$</td><td style=\"border:1px solid #888;padding:4px 12px;text-align:center;\">$17$</td><td style=\"border:1px solid #888;padding:4px 12px;text-align:center;\">$32$</td></tr></table>",
    opt: ["$58$", "$64$", "$67$", "$70$", "$76$"],
    a: 2,
    pembahasan: "<b>Konsep Dasar Matematika:</b> Setiap kolom pada tabel dapat dijumlahkan per baris sehingga membentuk barisan aritmetika tunggal.<br><br><b>Cara Cepat SKD (< 20 detik):</b> Jumlah ($A + B$) pada Baris 1 $= 5 + 8 = 13$; Baris 2 $= 8 + 14 = 22$ (selisih $+9$). Baris ke-7 $= 13 + (6 \\times 9) = 13 + 54 = \\mathbf{67}$.<br><br><b>Langkah Pengerjaan Lengkap:</b> Kolom A ($+3$) baris 7 $= 23$. Kolom B ($+6$) baris 7 $= 44$. Jumlah $= 23 + 44 = \\mathbf{67}$.<br><br><b>Pertimbangan Jika Soal Berubah Bentuk:</b> Jika yang ditanya <b>selisih ($B - A$)</b> pada baris ke-7, selisihnya naik $+3$ tiap baris ($3, 6, 9, \\ldots$), sehingga baris ke-7 bernilai $21$."
  },
  { // No 10
    sub: "Numerik (Deret Angka)", sub2: "Matriks Deret",
    q: "Perhatikan tabel berikut. Angka yang tepat untuk menggantikan tanda tanya (?) adalah ....<table style=\"border-collapse:collapse;margin:8px 0;\"><tr><td style=\"border:1px solid #888;padding:4px 12px;text-align:center;\">$4$</td><td style=\"border:1px solid #888;padding:4px 12px;text-align:center;\">$6$</td><td style=\"border:1px solid #888;padding:4px 12px;text-align:center;\">$8$</td><td style=\"border:1px solid #888;padding:4px 12px;text-align:center;\">$10$</td></tr><tr><td style=\"border:1px solid #888;padding:4px 12px;text-align:center;\">$3$</td><td style=\"border:1px solid #888;padding:4px 12px;text-align:center;\">$5$</td><td style=\"border:1px solid #888;padding:4px 12px;text-align:center;\">$7$</td><td style=\"border:1px solid #888;padding:4px 12px;text-align:center;\">$9$</td></tr><tr><td style=\"border:1px solid #888;padding:4px 12px;text-align:center;\">$10$</td><td style=\"border:1px solid #888;padding:4px 12px;text-align:center;\">$28$</td><td style=\"border:1px solid #888;padding:4px 12px;text-align:center;\">$54$</td><td style=\"border:1px solid #888;padding:4px 12px;text-align:center;\">$?$</td></tr></table>",
    opt: ["$84$", "$86$", "$88$", "$90$", "$92$"],
    a: 2,
    pembahasan: "<b>Konsep Dasar Matematika:</b> Nilai pada baris terbawah tabel 3 baris umumnya berasal dari perkalian atau penjumlahan dua baris di atasnya.<br><br><b>Cara Cepat SKD (< 20 detik):</b> Uji Kolom 1: $(4 \\times 3) - 2 = 10$. Uji Kolom 2: $(6 \\times 5) - 2 = 28$. Uji Kolom 3: $(8 \\times 7) - 2 = 54$. Cocok! Kolom 4: $(10 \\times 9) - 2 = \\mathbf{88}$.<br><br><b>Langkah Pengerjaan Lengkap:</b> Pola: (Baris 1 $\\times$ Baris 2) $- 2$ = Baris 3 $\\rightarrow$ $(10 \\times 9) - 2 = 90 - 2 = \\mathbf{88}$.<br><br><b>Pertimbangan Jika Soal Berubah Bentuk:</b> Jika angka Baris 3 tidak cukup besar untuk perkalian, periksa pola penjumlahan atau kuadrat selisih kedua baris atas."
  },
  { // No 11
    sub: "Numerik (Perbandingan Kuantitatif)", sub2: "",
    q: "Diketahui $P = \\dfrac{3}{8} + 0{,}25$ dan $Q = 62{,}5\\%$. Hubungan yang benar antara $P$ dan $Q$ adalah ....",
    opt: ["$P > Q$", "$P < Q$", "$P = Q$", "$P = 2Q$", "Hubungan tidak dapat ditentukan"],
    a: 2,
    pembahasan: "<b>Konsep Dasar Matematika:</b> Samakan bentuk pecahan dan persen ke desimal agar perbandingan langsung terlihat.<br><br><b>Cara Cepat SKD (< 15 detik):</b> Ingat $\\dfrac{3}{8} = 0{,}375$ dan $0{,}25 = 0{,}250$. Dijumlahkan menjadi $\\mathbf{0{,}625} = 62{,}5\\%$. Jadi $\\mathbf{P = Q}$.<br><br><b>Langkah Pengerjaan Lengkap:</b> $P = 0{,}375 + 0{,}25 = 0{,}625$; $Q = 62{,}5\\% = 0{,}625$ $\\rightarrow$ $\\mathbf{P = Q}$.<br><br><b>Pertimbangan Jika Soal Berubah Bentuk:</b> Jika $P$ dikurangi ($\\dfrac{3}{8} - 0{,}25 = 0{,}125$), maka $P < Q$."
  },
  { // No 12
    sub: "Numerik (Perbandingan Kuantitatif)", sub2: "",
    q: "Diketahui $x < 4$, $P = 2x + 5$, dan $Q = x + 9$. Hubungan yang selalu benar adalah ....",
    opt: ["$P > Q$", "$P < Q$", "$P = Q$", "$P = 2Q$", "Hubungan tidak dapat ditentukan"],
    a: 1,
    pembahasan: "<b>Konsep Dasar Matematika:</b> Bandingkan dua bentuk aljabar dengan menghitung selisih ($P - Q$) lalu menguji tandanya pada rentang syarat yang diberikan.<br><br><b>Cara Cepat SKD (< 15 detik):</b> $P - Q = (2x + 5) - (x + 9) = \\mathbf{x - 4}$. Karena $x < 4$, maka $x - 4$ pasti negatif ($< 0$), sehingga $\\mathbf{P < Q}$.<br><br><b>Langkah Pengerjaan Lengkap:</b> Uji $x = 0$: $P = 5$, $Q = 9$ ($P < Q$). Secara aljabar $P - Q = x - 4 < 0$ untuk semua $x < 4$.<br><br><b>Pertimbangan Jika Soal Berubah Bentuk:</b> Jika syarat berubah menjadi $x \\leq 4$, maka untuk $x = 4$ didapat $P = Q$, sehingga jawabannya menjadi \"Hubungan tidak dapat ditentukan\"."
  },
  { // No 13
    sub: "Numerik (Perbandingan Kuantitatif)", sub2: "",
    q: "Diketahui $P = \\dfrac{4}{5}$, $Q = 0{,}78$, dan $R = \\dfrac{7}{9}$. Urutan dari terkecil ke terbesar adalah ....",
    opt: ["$Q < R < P$", "$R < P < Q$", "$R < Q < P$", "$P < Q < R$", "$Q < P < R$"],
    a: 2,
    pembahasan: "<b>Konsep Dasar Matematika:</b> Pecahan biasa dengan penyebut berbeda paling cepat dibandingkan dengan mengubahnya ke desimal 3 angka di belakang koma.<br><br><b>Cara Cepat SKD (< 20 detik):</b> $P = \\dfrac{4}{5} = \\mathbf{0{,}800}$; $Q = \\mathbf{0{,}780}$; $R = \\dfrac{7}{9} = \\mathbf{0{,}777\\ldots}$. Dari terkecil ke terbesar: $\\mathbf{R < Q < P}$.<br><br><b>Langkah Pengerjaan Lengkap:</b> $0{,}777\\ldots < 0{,}780 < 0{,}800$ $\\rightarrow$ $\\mathbf{R < Q < P}$.<br><br><b>Pertimbangan Jika Soal Berubah Bentuk:</b> Perhatikan kata kunci <b>\"terkecil ke terbesar\"</b> vs <b>\"terbesar ke terkecil\"</b> agar tidak terbalik memilih opsi."
  },
  { // No 14
    sub: "Numerik (Perbandingan Kuantitatif)", sub2: "Kecukupan Data",
    q: "Berapakah usia Rina sekarang?<br>(1) Tiga tahun lagi usia Rina dua kali usia adiknya sekarang.<br>(2) Rina lebih tua 7 tahun dari adiknya.<br>Informasi yang cukup untuk menjawab pertanyaan adalah ....",
    opt: ["Pernyataan (1) saja cukup untuk menjawab pertanyaan, tetapi pernyataan (2) saja tidak cukup.", "Pernyataan (2) saja cukup untuk menjawab pertanyaan, tetapi pernyataan (1) saja tidak cukup.", "Dua pernyataan bersama-sama cukup untuk menjawab pertanyaan, tetapi satu pernyataan saja tidak cukup.", "Pernyataan (1) saja cukup untuk menjawab pertanyaan dan pernyataan (2) saja cukup.", "Pernyataan (1) dan pernyataan (2) tidak cukup untuk menjawab pertanyaan."],
    a: 2,
    pembahasan: "<b>Konsep Dasar Matematika:</b> Untuk menemukan nilai dua variabel yang tidak diketahui (usia Rina dan adiknya), dibutuhkan dua persamaan linier yang independen.<br><br><b>Cara Cepat SKD (< 25 detik):</b> Pernyataan (1): $R + 3 = 2A$ (2 variabel, tidak cukup). Pernyataan (2): $R - A = 7$ (2 variabel, tidak cukup). Digabung: $A + 7 + 3 = 2A \\rightarrow A = 10$, $R = 17$. Keduanya bersama-sama cukup (<b>C</b>).<br><br><b>Langkah Pengerjaan Lengkap:</b> Dari (1) dan (2): $R = A + 7$, substitusi ke $R + 3 = 2A$ menghasilkan $(A + 7) + 3 = 2A \\rightarrow A = 10$ tahun dan $R = \\mathbf{17}$ tahun.<br><br><b>Pertimbangan Jika Soal Berubah Bentuk:</b> Jika pernyataan (2) hanya berbunyi \"Selisih usia mereka 7 tahun\" tanpa menyebut siapa yang lebih tua, tetap cek apakah kasus sebaliknya menghasilkan usia negatif ($-11$ tahun, tidak mungkin), sehingga jawabannya tetap C."
  },
  { // No 15
    sub: "Numerik (Soal Cerita)", sub2: "",
    q: "Perbandingan uang tabungan Dika dan Sari adalah $5 : 7$. Jika selisih tabungan mereka adalah Rp180.000, jumlah tabungan Dika dan Sari seluruhnya adalah ....",
    opt: ["Rp900.000", "Rp960.000", "Rp1.080.000", "Rp1.120.000", "Rp1.200.000"],
    a: 2,
    pembahasan: "<b>Konsep Dasar Matematika:</b> Setiap angka pada rasio merepresentasikan jumlah bagian yang sama besar; selisih nilai dibagi selisih angka rasio menghasilkan nilai 1 bagian.<br><br><b>Cara Cepat SKD (< 20 detik):</b> Selisih rasio $= 7 - 5 = 2$ bagian $= 180.000$ $\\rightarrow$ 1 bagian $= 90.000$. Total $= (5 + 7)$ bagian $= 12 \\times 90.000 = \\mathbf{1.080.000}$ (Rp1.080.000).<br><br><b>Langkah Pengerjaan Lengkap:</b> Jumlah $= \\dfrac{12}{2} \\times 180.000 = 6 \\times 180.000 = \\mathbf{1.080.000}$ (Rp1.080.000).<br><br><b>Pertimbangan Jika Soal Berubah Bentuk:</b> Jika yang diketahui adalah <b>jumlah</b> tabungan (bukan selisih), pembaginya menjadi jumlah rasio ($5 + 7 = 12$)."
  },
  { // No 16
    sub: "Numerik (Soal Cerita)", sub2: "",
    q: "Sebanyak 18 pekerja dapat menyelesaikan pembangunan posko dalam 20 hari. Jika pembangunan tersebut harus selesai dalam 12 hari, banyak pekerja tambahan yang dibutuhkan adalah ....",
    opt: ["$10$ orang", "$12$ orang", "$15$ orang", "$18$ orang", "$30$ orang"],
    a: 1,
    pembahasan: "<b>Konsep Dasar Matematika:</b> Jumlah pekerja dan waktu pengerjaan berbanding terbalik: $P_1 \\times H_1 = P_2 \\times H_2$.<br><br><b>Cara Cepat SKD (< 20 detik):</b> Total beban $= 18 \\times 20 = 360$ orang-hari. Untuk 12 hari, butuh $360 \\div 12 = 30$ orang. Tambahan $= 30 - 18 = \\mathbf{12}$ orang.<br><br><b>Langkah Pengerjaan Lengkap:</b> $P_2 = \\dfrac{18 \\times 20}{12} = 30$ orang. Tambahan $= 30 - 18 = \\mathbf{12}$ orang.<br><br><b>Pertimbangan Jika Soal Berubah Bentuk:</b> Bedakan pertanyaan <b>\"pekerja tambahan\"</b> ($12$ orang) dengan <b>\"total pekerja yang diperlukan\"</b> ($30$ orang)."
  },
  { // No 17
    sub: "Numerik (Soal Cerita)", sub2: "",
    q: "Pengendara motor A berangkat pukul 08.00 dengan kecepatan $50$ km/jam. Satu jam kemudian, pengendara B berangkat dari tempat dan rute yang sama untuk menyusul A dengan kecepatan $75$ km/jam. Pada pukul berapakah B berhasil menyusul A?",
    opt: ["10.30", "10.45", "11.00", "11.15", "11.30"],
    a: 2,
    pembahasan: "<b>Konsep Dasar Matematika:</b> Pada gerak searah (susul-menyusul), jarak ketertinggalan awal ditutup oleh <b>selisih</b> kecepatan kedua pengendara.<br><br><b>Cara Cepat SKD (< 20 detik):</b> Pukul 09.00, A sudah unggul $1 \\text{ jam} \\times 50 \\text{ km/jam} = 50$ km. Selisih kecepatan $= 75 - 50 = 25$ km/jam. Waktu susul $= 50 \\div 25 = 2$ jam setelah 09.00 $=$ <b>11.00</b>.<br><br><b>Langkah Pengerjaan Lengkap:</b> $t = \\dfrac{\\text{jarak awal}}{V_B - V_A} = \\dfrac{50}{25} = 2$ jam $\\rightarrow$ 09.00 $+$ 02.00 $=$ <b>11.00</b>.<br><br><b>Pertimbangan Jika Soal Berubah Bentuk:</b> Jika keduanya bergerak <b>berlawanan arah</b> (berpapasan), gunakan <b>jumlah</b> kecepatan ($50 + 75 = 125$ km/jam) untuk membagi sisa jarak."
  },
  { // No 18
    sub: "Numerik (Soal Cerita)", sub2: "",
    q: "Seorang pedagang membeli 4 karung gula dengan bruto masing-masing $50$ kg dan tara $2\\%$. Jika gula tersebut dibeli seharga Rp14.000 per kg neto, total biaya yang harus dibayar pedagang adalah ....",
    opt: ["Rp2.688.000", "Rp2.720.000", "Rp2.744.000", "Rp2.780.000", "Rp2.800.000"],
    a: 2,
    pembahasan: "<b>Konsep Dasar Matematika:</b> Bruto adalah berat kotor (isi + kemasan), Tara adalah berat kemasan, dan Neto adalah berat bersih (Bruto $-$ Tara).<br><br><b>Cara Cepat SKD (< 25 detik):</b> Bruto total $= 4 \\times 50 = 200$ kg. Tara $= 2\\% \\times 200 = 4$ kg $\\rightarrow$ Neto $= 196$ kg. Kalikan dengan 14.000 memakai sifat distributif: $(200 - 4) \\times 14.000 = 2.800.000 - 56.000 = \\mathbf{2.744.000}$ (Rp2.744.000).<br><br><b>Langkah Pengerjaan Lengkap:</b> Neto per karung $= 50 - (2\\% \\times 50) = 49$ kg. Total neto $= 4 \\times 49 = 196$ kg. Total biaya $= 196 \\times 14.000 = \\mathbf{2.744.000}$ (Rp2.744.000).<br><br><b>Pertimbangan Jika Soal Berubah Bentuk:</b> Jika soal menanyakan <b>harga jual per kg</b> agar untung $10\\%$, tambahkan $10\\%$ dari 14.000 ($= 15.400$, yaitu Rp15.400/kg)."
  },
  { // No 19
    sub: "Numerik (Soal Cerita)", sub2: "",
    q: "Sebuah tangki berisi $1{,}5\\ \\text{m}^3$ air. Sebanyak $450$ liter air digunakan untuk menyiram tanaman, lalu sisa air dimasukkan ke dalam jerigen berkapasitas masing-masing $30$ liter. Banyak jerigen yang terisi penuh adalah ....",
    opt: ["$30$ jerigen", "$32$ jerigen", "$35$ jerigen", "$38$ jerigen", "$40$ jerigen"],
    a: 2,
    pembahasan: "<b>Konsep Dasar Matematika:</b> Samakan satuan volume terlebih dahulu menggunakan konversi baku: $1\\ \\text{m}^3 = 1.000\\ \\text{dm}^3 = 1.000$ liter.<br><br><b>Cara Cepat SKD (< 20 detik):</b> $1{,}5\\ \\text{m}^3 = 1.500$ liter. Sisa $= 1.500 - 450 = 1.050$ liter. Bagi 30: coret satu nol $\\rightarrow$ $105 \\div 3 = \\mathbf{35}$ jerigen.<br><br><b>Langkah Pengerjaan Lengkap:</b> Banyak jerigen $= \\dfrac{1.500 - 450}{30} = \\dfrac{1.050}{30} = \\mathbf{35}$ jerigen.<br><br><b>Pertimbangan Jika Soal Berubah Bentuk:</b> Jika volume awal dinyatakan dalam $\\text{cm}^3$, ingat bahwa $1$ liter $= 1.000\\ \\text{cm}^3$ (dibagi $1.000$)."
  },
  { // No 20
    sub: "Numerik (Soal Cerita)", sub2: "Kombinasi Optimal",
    q: "Sebuah panitia festival akan memesan nasi kotak dari tiga jenis paket katering untuk peserta. Kapasitas porsi dan harga tiap paket ditunjukkan pada tabel berikut.<table style=\"border-collapse:collapse;margin:8px 0;\"><tr><th style=\"border:1px solid #888;padding:4px 12px;\">Jenis Paket</th><th style=\"border:1px solid #888;padding:4px 12px;\">Kapasitas</th><th style=\"border:1px solid #888;padding:4px 12px;\">Harga Paket</th></tr><tr><td style=\"border:1px solid #888;padding:4px 12px;text-align:center;\">Paket S</td><td style=\"border:1px solid #888;padding:4px 12px;text-align:center;\">$25$ porsi</td><td style=\"border:1px solid #888;padding:4px 12px;text-align:center;\">Rp650.000</td></tr><tr><td style=\"border:1px solid #888;padding:4px 12px;text-align:center;\">Paket M</td><td style=\"border:1px solid #888;padding:4px 12px;text-align:center;\">$40$ porsi</td><td style=\"border:1px solid #888;padding:4px 12px;text-align:center;\">Rp960.000</td></tr><tr><td style=\"border:1px solid #888;padding:4px 12px;text-align:center;\">Paket L</td><td style=\"border:1px solid #888;padding:4px 12px;text-align:center;\">$60$ porsi</td><td style=\"border:1px solid #888;padding:4px 12px;text-align:center;\">Rp1.500.000</td></tr></table><b>Pernyataan:</b><ol style=\"margin:6px 0;padding-left:26px;\"><li>Jumlah peserta festival adalah 185 orang.</li><li>Setiap peserta wajib mendapatkan tepat satu porsi nasi kotak.</li><li>Setiap paket yang dipesan bersifat utuh sesuai kapasitas porsinya (tidak ada sisa porsi).</li><li>Panitia ingin mengeluarkan biaya pemesanan seminimal mungkin.</li></ol>Berdasarkan informasi tersebut, kombinasi paket yang paling hemat adalah ....",
    opt: ["$3$ Paket L dan $1$ Paket S", "$2$ Paket L, $1$ Paket M, dan $1$ Paket S", "$4$ Paket M dan $1$ Paket S", "$1$ Paket L, $2$ Paket M, dan $2$ Paket S", "$1$ Paket L dan $5$ Paket S"],
    a: 2,
    pembahasan: "<b>Konsep Dasar Matematika:</b> Optimasi biaya dengan kapasitas penuh mencari kombinasi yang memenuhi dua syarat: total kapasitas <b>tepat sama</b> dengan target (tanpa sisa), dan memaksimalkan paket dengan <b>harga per satuan paling murah</b>.<br><br><b>Cara Cepat SKD (< 40 detik):</b><br>1) Hitung harga per porsi: Paket S $= \\dfrac{650\\text{rb}}{25} = \\mathbf{26.000}$; Paket M $= \\dfrac{960\\text{rb}}{40} = \\mathbf{24.000}$ (termurah); Paket L $= \\dfrac{1.500\\text{rb}}{60} = \\mathbf{25.000}$.<br>2) Filter kapasitas tepat $\\mathbf{185}$: Opsi A ($180 + 25 = 205$) dan Opsi D ($60 + 80 + 50 = 190$) langsung <b>gugur</b>.<br>3) Di antara opsi yang pas $185$ (B, C, dan E), <b>Opsi C</b> memakai Paket M (termurah) paling banyak ($4$ paket), sehingga otomatis paling hemat (<b>Rp4.490.000</b>).<br><br><b>Langkah Pengerjaan Lengkap:</b><br>• Opsi A ($3\\text{L} + 1\\text{S}$): $180 + 25 = 205$ porsi (gagal, ada sisa 20 porsi).<br>• Opsi B ($2\\text{L} + 1\\text{M} + 1\\text{S}$): $120 + 40 + 25 = 185$ $\\rightarrow$ Biaya $= 3.000.000 + 960.000 + 650.000 = 4.610.000$ (Rp4.610.000).<br>• <b>Opsi C ($4\\text{M} + 1\\text{S}$): $160 + 25 = 185$ $\\rightarrow$ Biaya $= 4(960.000) + 650.000 = 3.840.000 + 650.000 = 4.490.000$ (Rp4.490.000, termurah).</b><br>• Opsi D ($1\\text{L} + 2\\text{M} + 2\\text{S}$): $60 + 80 + 50 = 190$ porsi (gagal, ada sisa 5 porsi).<br>• Opsi E ($1\\text{L} + 5\\text{S}$): $60 + 125 = 185$ $\\rightarrow$ Biaya $= 1.500.000 + 3.250.000 = 4.750.000$ (Rp4.750.000).<br><br><b>Pertimbangan Jika Soal Berubah Bentuk:</b> Jika syarat \"tidak ada sisa porsi\" dihapus, Opsi A (Rp5.150.000) dan Opsi D (Rp4.720.000) tetap kalah dari Opsi C; namun bila target peserta berubah menjadi $180$ orang, $3$ Paket L (Rp4.500.000) menjadi satu-satunya kombinasi kelipatan $60$ yang pas tanpa sisa."
  }
  ],
  tkp: []
};
// Pendaftaran ke aplikasi (jangan dihapus)
(window.TRYOUT_REG = window.TRYOUT_REG || {})[tryoutTIU.no] = tryoutTIU;
