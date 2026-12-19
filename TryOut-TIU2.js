// TryOut-TIU2.js - Try Out TIU 2 (khusus TIU Numerik, 110 soal, TANPA BATAS WAKTU).
// Sumber: "TIU Numerik SKD 2026 - 110 Soal Runtun Per Materi (Revisi)" + "Kunci dan Pembahasan Lengkap 110 Soal TIU Numerik 2026 (Revisi)".
// Soal, opsi, dan pembahasan memakai HTML + LaTeX (KaTeX); lihat PANDUAN-HTML-LATEX.md.
// Catatan: tanpaWaktu:true -> tidak ada timer/hitung mundur; peserta bebas mengerjakan sampai selesai (tetap hanya sekali kerja).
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
    q: "Hasil yang mendekati dari operasi $(542 \\times 41) \\div 31$ adalah ....",
    opt: ["$640$", "$680$", "$720$", "$760$", "$800$"],
    a: 2,
    pembahasan: "<b>Konsep Matematika Dasar:</b> Estimasi operasi perkalian dan pembagian dilakukan dengan membulatkan bilangan ke puluhan terdekat yang saling mudah dibagi tanpa mengubah orde besar nilainya secara signifikan.<br><br><b>Cara Cepat SKD (< 15 detik):</b> Bulatkan $542 \\approx 540, 41 \\approx 40, 31 \\approx 30$. Coret nol: $(540 \\times 4) \\div 3 = 180 \\times 4 = 720$ (<b>C</b>).<br><br><b>Langkah Pengerjaan:</b> Pembulatan: $(540 \\times 40) \\div 30 = 21.600 \\div 30 = 720$. Cek nilai eksak: $(542 \\times 41) \\div 31 = 22.222 \\div 31 \\approx 716{,}84$ (opsi terdekat adalah $\\mathbf{720}$).<br><br><b>Pertimbangan Jika Soal Berubah Bentuk:</b> Jika selisih antaropsi sangat rapat (misalnya $\\pm 5$ atau $\\pm 10$), lakukan koreksi selisih sisa pembulatan pada pembilang dan penyebut, bukan hanya membulatkan ke puluhan terdekat."
  },
  { // No 2
    sub: "Numerik (Berhitung)", sub2: "",
    q: "Dua perlima dari sejumlah uang adalah Rp60.000. Jumlah uang tersebut adalah ....",
    opt: ["Rp150.000", "Rp160.000", "Rp120.000", "Rp180.000", "Rp135.000"],
    a: 0,
    pembahasan: "<b>Konsep Matematika Dasar:</b> Jika $\\dfrac{a}{b}$ bagian bernilai N, maka nilai utuh (1 bagian penuh) adalah $N \\times \\left(\\dfrac{b}{a}\\right)$.<br><br><b>Cara Cepat SKD (< 15 detik):</b> 2 bagian = $\\text{Rp}60.000 \\rightarrow 1$ bagian = $\\text{Rp}30.000 \\rightarrow 5$ bagian = $5 \\times 30.000 = \\mathbf{Rp150.000}$.<br><br><b>Langkah Pengerjaan:</b> $\\text{Rp}60.000 \\times \\left(\\dfrac{5}{2}\\right) = \\mathbf{Rp150.000}$.<br><br><b>Pertimbangan Jika Soal Berubah Bentuk:</b> Jika dinyatakan sebagai persentase $(40\\% = \\text{Rp}60.000)$, ubah $40\\%$ menjadi $\\dfrac{2}{5}$ agar hitungan tetap secepat ini."
  },
  { // No 3
    sub: "Numerik (Berhitung)", sub2: "",
    q: "Bentuk persentase dari 0,125 adalah ....",
    opt: ["$8\\%$", "$12{,}5\\%$", "$10{,}5\\%$", "$125\\%$", "$1{,}25\\%$"],
    a: 1,
    pembahasan: "<b>Konsep Matematika Dasar:</b> Mengubah desimal menjadi persen dilakukan dengan mengalikan $100\\%$ (geser koma 2 langkah ke kanan).<br><br><b>Cara Cepat SKD (< 10 detik):</b> Geser koma 2 digit ke kanan pada 0,125 $\\rightarrow$ $\\mathbf{12{,}5\\%}$. (Juga termasuk pecahan istimewa $\\dfrac{1}{8} = 12{,}5\\%$).<br><br><b>Langkah Pengerjaan:</b> $0{,}125 \\times 100\\% = \\mathbf{12{,}5\\%}$.<br><br><b>Pertimbangan Jika Soal Berubah Bentuk:</b> Jika diminta ke bentuk pecahan biasa paling sederhana, $0{,}125 = \\dfrac{125}{1.000} = \\dfrac{1}{8}$."
  },
  { // No 4
    sub: "Numerik (Berhitung)", sub2: "",
    q: "Hasil dari $(125 \\times 8) - (36 \\times 5)$ adalah ....",
    opt: ["$860$", "$800$", "$780$", "$840$", "$820$"],
    a: 4,
    pembahasan: "<b>Konsep Matematika Dasar:</b> Prioritas operasi: selesaikan perkalian di dalam kurung sebelum pengurangan.<br><br><b>Cara Cepat SKD (< 15 detik):</b> Hafalkan $125 \\times 8 = \\mathbf{1.000}$. Untuk $36 \\times 5$, bagi 2 lalu kali $10 \\rightarrow 18 \\times 10 = \\mathbf{180}$. Hasil = $1.000 - 180 = \\mathbf{820}$.<br><br><b>Langkah Pengerjaan:</b> $(125 \\times 8) - (36 \\times 5) = 1.000 - 180 = \\mathbf{820}$.<br><br><b>Pertimbangan Jika Soal Berubah Bentuk:</b> Jika tanpa tanda kurung $(125 \\times 8 - 36 \\times 5)$, urutan pengerjaannya tetap sama karena perkalian lebih kuat dari pengurangan."
  },
  { // No 5
    sub: "Numerik (Berhitung)", sub2: "",
    q: "Hasil dari $1{,}2 + 0{,}35 + 2{,}075$ adalah ....",
    opt: ["$3{,}625$", "$3{,}525$", "$3{,}725$", "$3{,}575$", "$3{,}675$"],
    a: 0,
    pembahasan: "<b>Konsep Matematika Dasar:</b> Penjumlahan desimal mewajibkan tanda koma disejajarkan vertikal.<br><br><b>Cara Cepat SKD (< 15 detik):</b> Jumlahkan bagian bulat $(1 + 0 + 2 = 3)$, lalu desimalnya $(0{,}200 + 0{,}350 + 0{,}075 = 0{,}625) \\rightarrow \\mathbf{3{,}625}$.<br><br><b>Langkah Pengerjaan:</b> $1{,}200 + 0{,}350 + 2{,}075 = \\mathbf{3{,}625}$.<br><br><b>Pertimbangan Jika Soal Berubah Bentuk:</b> Jika ada tanda pengurangan, tambahkan nol di belakang agar jumlah digit desimal sama sebelum mengurangkan."
  },
  { // No 6
    sub: "Numerik (Berhitung)", sub2: "",
    q: "Jika $2{,}5 x - 7 = 18$, nilai x adalah ....",
    opt: ["$8$", "$9$", "$11$", "$12$", "$10$"],
    a: 4,
    pembahasan: "<b>Konsep Matematika Dasar:</b> Persamaan linier satu variabel diselesaikan dengan memindahkan konstanta lalu membagi koefisien x.<br><br><b>Cara Cepat SKD (< 15 detik):</b> $2{,}5 x = 18 + 7 = 25 \\rightarrow x = 25 \\div 2{,}5 = \\mathbf{10}$.<br><br><b>Langkah Pengerjaan:</b> $2{,}5 x - 7 = 18 \\rightarrow 2{,}5 x = 25 \\rightarrow x = \\mathbf{10}$.<br><br><b>Pertimbangan Jika Soal Berubah Bentuk:</b> Jika bertanda pertidaksamaan (< atau >) dan koefisien x negatif, balikkan arah tanda pertidaksamaan saat membagi dengan bilangan negatif."
  },
  { // No 7
    sub: "Numerik (Berhitung)", sub2: "",
    q: "Nilai dari $3 \\dfrac{1}{2} \\div \\dfrac{7}{8}$ adalah ....",
    opt: ["$5$", "$3 \\dfrac{1}{2}$", "$3$", "$4 \\dfrac{1}{2}$", "$4$"],
    a: 4,
    pembahasan: "<b>Konsep Matematika Dasar:</b> Ubah pecahan campuran menjadi pecahan biasa, lalu ubah pembagian menjadi perkalian terbalik.<br><br><b>Cara Cepat SKD (< 15 detik):</b> $3 \\dfrac{1}{2} = \\dfrac{7}{2}$. Coret pembilang 7 dengan penyebut 7: $\\left(\\dfrac{7}{2}\\right) \\times \\left(\\dfrac{8}{7}\\right) = \\dfrac{8}{2} = \\mathbf{4}$.<br><br><b>Langkah Pengerjaan:</b> $\\dfrac{7}{2} \\div \\dfrac{7}{8} = \\dfrac{7}{2} \\times \\dfrac{8}{7} = \\mathbf{4}$.<br><br><b>Pertimbangan Jika Soal Berubah Bentuk:</b> Jika operasinya perkalian $\\left(3 \\dfrac{1}{2} \\times \\dfrac{7}{8}\\right)$, tidak ada yang dicoret sehingga hasilnya $\\dfrac{49}{16} = 3 \\dfrac{1}{16}$."
  },
  { // No 8
    sub: "Numerik (Berhitung)", sub2: "",
    q: "Hasil yang mendekati dari operasi $(628 \\times 49) \\div 69$ adalah ....",
    opt: ["$370$", "$410$", "$490$", "$450$", "$530$"],
    a: 3,
    pembahasan: "<b>Konsep Matematika Dasar:</b> Pembulatan ke kelipatan puluhan terdekat yang habis membagi penyederhanaan pecahan $(630 \\div 70 = 9)$ mempercepat perhitungan estimasi secara akurat.<br><br><b>Cara Cepat SKD (< 15 detik):</b> Bulatkan $628 \\approx 630, 49 \\approx 50, 69 \\approx 70$. Hitung $(630 \\div 70) \\times 50 = 9 \\times 50 = 450$ (<b>D</b>).<br><br><b>Langkah Pengerjaan:</b> Pembulatan: $(630 \\times 50) \\div 70 = 31.500 \\div 70 = 450$. Cek nilai eksak: $(628 \\times 49) \\div 69 = 30.772 \\div 69 \\approx 445{,}97$ (opsi terdekat adalah $\\mathbf{450}$).<br><br><b>Pertimbangan Jika Soal Berubah Bentuk:</b> Selalu dahulukan pembagian antara angka pembilang dan penyebut yang paling dekat rasionya $(630 \\div 70)$, baru kalikan sisanya agar angka tetap kecil dan mudah dihitung di kepala."
  },
  { // No 9
    sub: "Numerik (Berhitung)", sub2: "",
    q: "Sebuah nilai turun dari 800 menjadi 680. Persentase penurunannya adalah ....",
    opt: ["$15\\%$", "$12\\%$", "$16\\%$", "$14\\%$", "$18\\%$"],
    a: 0,
    pembahasan: "<b>Konsep Matematika Dasar:</b> Persentase penurunan = (Penurunan $\\div$ Nilai Awal) $\\times$ $100\\%$.<br><br><b>Cara Cepat SKD (< 15 detik):</b> Turun 120 dari 800 $\\rightarrow$ coret nol $\\rightarrow$ $\\dfrac{12}{80} = \\dfrac{3}{20} = \\mathbf{15\\%}$.<br><br><b>Langkah Pengerjaan:</b> $(800 - 680) \\div 800 \\times 100\\% = 120 \\div 800 \\times 100\\% = \\mathbf{15\\%}$.<br><br><b>Pertimbangan Jika Soal Berubah Bentuk:</b> Jika naik kembali dari 680 ke 800, penyebutnya berubah menjadi 680 $\\left(\\dfrac{120}{680} \\approx 17{,}65\\%\\right)$."
  },
  { // No 10
    sub: "Numerik (Berhitung)", sub2: "",
    q: "Jumlah bilangan bulat dari 1 sampai dengan 20 adalah ....",
    opt: ["$220$", "$230$", "$210$", "$200$", "$190$"],
    a: 2,
    pembahasan: "<b>Konsep Matematika Dasar:</b> Jumlah deret aritmetika (deret Gauss): $S_{n} = n$ $\\times$ (awal + akhir) $\\div$ 2.<br><br><b>Cara Cepat SKD (< 10 detik):</b> $(20 \\div 2) \\times (1 + 20) = 10 \\times 21 = \\mathbf{210}$.<br><br><b>Langkah Pengerjaan:</b> $n = 20 \\rightarrow 20 \\times 21 \\div 2 = \\mathbf{210}$.<br><br><b>Pertimbangan Jika Soal Berubah Bentuk:</b> Jika rentangnya tidak mulai dari 1 (misal 11 sampai 20), hitung n = (akhir − awal) + $1 = 10$, lalu $10 \\times (11 + 20) \\div 2 = 155$."
  },
  { // No 11
    sub: "Numerik (Berhitung)", sub2: "",
    q: "Sebanyak $18\\%$ dari 450 adalah ....",
    opt: ["$81$", "$78$", "$72$", "$84$", "$90$"],
    a: 0,
    pembahasan: "<b>Konsep Matematika Dasar:</b> Sifat komutatif persentase: $a\\% \\times b = b\\% \\times a$.<br><br><b>Cara Cepat SKD (< 15 detik):</b> $18\\% \\times 450$ sama dengan $450\\% \\times 18 = 4{,}5 \\times 18 = (4 \\times 18) + 9 = 72 + 9 = \\mathbf{81}$.<br><br><b>Langkah Pengerjaan:</b> $\\left(\\dfrac{18}{100}\\right) \\times 450 = 18 \\times 4{,}5 = \\mathbf{81}$.<br><br><b>Pertimbangan Jika Soal Berubah Bentuk:</b> Jika angkanya sulit dibagi 100, pecah persennya (misal $15\\% = 10\\% + 5\\%$)."
  },
  { // No 12
    sub: "Numerik (Berhitung)", sub2: "",
    q: "Jika $\\dfrac{3}{5}$ dari suatu bilangan adalah 72, bilangan tersebut adalah ....",
    opt: ["$125$", "$110$", "$100$", "$130$", "$120$"],
    a: 4,
    pembahasan: "<b>Konsep Matematika Dasar:</b> Jika $\\left(\\dfrac{a}{b}\\right) \\times N = X$, maka $N = X \\times \\left(\\dfrac{b}{a}\\right)$.<br><br><b>Cara Cepat SKD (< 15 detik):</b> 3 bagian = $72 \\rightarrow 1$ bagian = $24 \\rightarrow 5$ bagian = $5 \\times 24 = \\mathbf{120}$.<br><br><b>Langkah Pengerjaan:</b> $N = 72 \\times \\left(\\dfrac{5}{3}\\right) = 24 \\times 5 = \\mathbf{120}$.<br><br><b>Pertimbangan Jika Soal Berubah Bentuk:</b> Jika soal menanyakan $\\dfrac{2}{5}$ dari bilangan tersebut setelah diketahui $\\dfrac{3}{5}$-nya = 72, cukup hitung $2 \\times 24 = 48$."
  },
  { // No 13
    sub: "Numerik (Berhitung)", sub2: "",
    q: "Nilai dari $\\left(\\dfrac{5}{8} \\times 320\\right) - (15\\% \\times 200)$ adalah ....",
    opt: ["$190$", "$180$", "$160$", "$170$", "$150$"],
    a: 3,
    pembahasan: "<b>Konsep Matematika Dasar:</b> Selesaikan tiap suku perkalian pecahan dan persen sebelum mengurangkan.<br><br><b>Cara Cepat SKD (< 15 detik):</b> $\\left(\\dfrac{5}{8}\\right) \\times 320 = 5 \\times 40 = \\mathbf{200}$. $15\\% \\times 200 = \\mathbf{30}$. Hasil = $200 - 30 = \\mathbf{170}$.<br><br><b>Langkah Pengerjaan:</b> $200 - 30 = \\mathbf{170}$.<br><br><b>Pertimbangan Jika Soal Berubah Bentuk:</b> Jika tanda kurang diubah menjadi bagi $(\\div)$, hasilnya $200 \\div 30 = 6{,}67$."
  },
  { // No 14
    sub: "Numerik (Berhitung)", sub2: "",
    q: "Pasangan perkalian berikut yang menghasilkan nilai sama adalah ....",
    opt: ["$32 \\times 46 = 64 \\times 24$", "$36 \\times 45 = 54 \\times 30$", "$42 \\times 35 = 70 \\times 22$", "$28 \\times 54 = 42 \\times 38$", "$48 \\times 25 = 40 \\times 32$"],
    a: 1,
    pembahasan: "<b>Konsep Matematika Dasar:</b> Dua perkalian $a \\times b$ dan $c \\times d$ bernilai sama jika memiliki <b>faktorisasi prima yang identik</b> (atau perbandingan terbalik $\\dfrac{a}{c} = \\dfrac{d}{b}$).<br><br><b>Cara Cepat SKD (< 20 detik):</b> Cek rasio langsung pada opsi B: $36 : 54 = 2 : 3$ dan $30 : 45 = 2 : 3$ (sebanding terbalik!) $\\rightarrow$ pasti sama. Cek cepat digit satuan juga berguna untuk mengeliminasi opsi yang satuannya berbeda ($6 \\times 5 = 0$ vs $4 \\times 0 = 0$).<br><br><b>Langkah Pengerjaan:</b> B: $36 \\times 45 = 1.620$ dan $54 \\times 30 = 1.620$ (<b>sama</b>). Cek opsi lain: A $(1.472 \\neq 1.536), C$ $(1.470 \\neq 1.540), D$ $(1.512 \\neq 1.596), E$ $(1.200 \\neq 1.280)$.<br><br><b>Pertimbangan Jika Soal Berubah Bentuk:</b> Jika angkanya besar, jangan dikalikan penuh—faktorkan masing-masing sisi atau bagi kedua ruas dengan FPB yang sama hingga terlihat langsung sama atau berbeda."
  },
  { // No 15
    sub: "Numerik (Berhitung)", sub2: "",
    q: "Pasangan pembagian berikut yang menghasilkan nilai sama adalah ....",
    opt: ["$1.296 \\div 48 = 864 \\div 36$", "$1.368 \\div 38 = 912 \\div 24$", "$1.196 \\div 52 = 924 \\div 42$", "$1.232 \\div 44 = 896 \\div 32$", "$1.404 \\div 54 = 972 \\div 36$"],
    a: 3,
    pembahasan: "<b>Konsep Matematika Dasar:</b> Dua pembagian $a \\div b$ dan $c \\div d$ setara apabila rasio kedua bilangan pembagi sebanding lurus dengan rasio bilangan yang dibagi $\\left(\\dfrac{a}{b} = \\dfrac{c}{d} = k\\right)$.<br><br><b>Cara Cepat SKD (< 25 detik):</b> Cukup cek rasio $\\dfrac{a}{b}$ secara perkiraan atau lihat digit akhir hasil bagi. Pada opsi D: $44 \\times 28 = 1.232$ ($4 \\times 8$ akhir 2) dan $32 \\times 28 = 896$ ($2 \\times 8$ akhir 6). Keduanya tepat $\\mathbf{28}$.<br><br><b>Langkah Pengerjaan:</b> D: $1.232 \\div 44 = 28$ dan $896 \\div 32 = 28$ (<b>sama</b>). Cek opsi lain: A $(27 \\neq 24), B$ $(36 \\neq 38), C$ $(23 \\neq 22), E$ $(26 \\neq 27)$.<br><br><b>Pertimbangan Jika Soal Berubah Bentuk:</b> Apabila pembagian tidak langsung terlihat habis dibagi, sederhanakan masing-masing pecahan dengan faktor umum (misal dibagi 4 atau 8) sebelum membandingkan."
  },
  { // No 16
    sub: "Numerik (Berhitung)", sub2: "",
    q: "Hitung nilai dari $48 \\div 6 \\times (5 + 3) - 7$.",
    opt: ["$65$", "$63$", "$57$", "$49$", "$55$"],
    a: 2,
    pembahasan: "<b>Konsep Matematika Dasar:</b> Aturan urutan operasi: dalam kurung dikerjakan lebih dulu, lalu bagi/kali dari kiri ke kanan, terakhir tambah/kurang.<br><br><b>Cara Cepat SKD (< 15 detik):</b> $(5 + 3) = 8$; $48 \\div 6 = 8$; maka $8 \\times 8 - 7 = 64 - 7 = \\mathbf{57}$.<br><br><b>Langkah Pengerjaan:</b> $48 \\div 6 \\times 8 - 7 = 8 \\times 8 - 7 = 64 - 7 = \\mathbf{57}$.<br><br><b>Pertimbangan Jika Soal Berubah Bentuk:</b> Jangan pernah mengalikan $6 \\times 8$ sebelum membagi $48 \\div 6$, karena bagi dan kali setara dan wajib dikerjakan dari kiri."
  },
  { // No 17
    sub: "Numerik (Berhitung)", sub2: "",
    q: "Nilai dari $\\dfrac{3}{4} + \\dfrac{2}{5} - \\dfrac{1}{10}$ adalah ....",
    opt: ["$0{,}95$", "$1{,}15$", "$1{,}00$", "$1{,}10$", "$1{,}05$"],
    a: 4,
    pembahasan: "<b>Konsep Matematika Dasar:</b> Samakan penyebut atau ubah semua pecahan menjadi desimal sebelum menjumlah/mengurang.<br><br><b>Cara Cepat SKD (< 15 detik):</b> Ubah ke desimal: $0{,}75 + 0{,}40 - 0{,}10 = \\mathbf{1{,}05}$.<br><br><b>Langkah Pengerjaan:</b> $\\dfrac{15}{20} + \\dfrac{8}{20} - \\dfrac{2}{20} = \\dfrac{21}{20} = \\mathbf{1{,}05}$.<br><br><b>Pertimbangan Jika Soal Berubah Bentuk:</b> Jika penyebutnya bukan faktor 100 (misal $\\dfrac{1}{3}$ atau $\\dfrac{1}{7}$), gunakan penyamaan penyebut KPK, jangan desimal."
  },
  { // No 18
    sub: "Numerik (Berhitung)", sub2: "",
    q: "Hasil dari $7{,}2 \\div 0{,}06$ adalah ....",
    opt: ["$60$", "$100$", "$180$", "$120$", "$12$"],
    a: 3,
    pembahasan: "<b>Konsep Matematika Dasar:</b> Pada pembagian desimal, kalikan pembilang dan penyebut dengan pangkat 10 yang sama agar penyebut menjadi bilangan bulat.<br><br><b>Cara Cepat SKD (< 10 detik):</b> Geser koma 2 langkah ke kanan pada keduanya: $720 \\div 6 = \\mathbf{120}$.<br><br><b>Langkah Pengerjaan:</b> $(7{,}2 \\times 100) \\div (0{,}06 \\times 100) = 720 \\div 6 = \\mathbf{120}$.<br><br><b>Pertimbangan Jika Soal Berubah Bentuk:</b> Jika bentuknya perkalian $(7{,}2 \\times 0{,}06)$, hitung $72 \\times 6 = 432$ lalu pasang 3 angka di belakang koma = 0,432."
  },
  { // No 19
    sub: "Numerik (Berhitung)", sub2: "Kesetaraan",
    q: "Pasangan perkalian yang menunjukkan nilai yang sama adalah ....",
    opt: ["$125 \\times 144$ sama dengan $150 \\times 124$", "$135 \\times 164$ sama dengan $180 \\times 125$", "$168 \\times 125$ sama dengan $140 \\times 150$", "$145 \\times 132$ sama dengan $165 \\times 118$", "$156 \\times 125$ sama dengan $130 \\times 145$"],
    a: 2,
    pembahasan: "<b>Konsep Matematika Dasar:</b> Pada perkalian $a \\times b$, hasil tetap sama jika satu faktor dikali k dan faktor lainnya dibagi k.<br><br><b>Cara Cepat SKD (< 20 detik):</b> Cek faktor: $168 \\div 140 = \\dfrac{6}{5}$, sedangkan $150 \\div 125 = \\dfrac{6}{5}$. Seimbang! (Atau hitung cepat: $168 \\times 125 = 21 \\times 8 \\times 125 = 21 \\times 1.000 = \\mathbf{21.000}$; $140 \\times 150 = \\mathbf{21.000}$).<br><br><b>Langkah Pengerjaan:</b> $168 \\times 125 = \\left(168 \\times \\dfrac{5}{6}\\right) \\times \\left(125 \\times \\dfrac{6}{5}\\right) = 140 \\times 150 = \\mathbf{21.000}$.<br><br><b>Pertimbangan Jika Soal Berubah Bentuk:</b> Pada opsi lain, cek angka ratusan atau satuannya terlebih dahulu untuk mengeliminasi pilihan yang salah tanpa menghitung penuh."
  },
  { // No 20
    sub: "Numerik (Berhitung)", sub2: "Kesetaraan",
    q: "Pasangan pembagian yang menunjukkan nilai yang sama adalah ....",
    opt: ["$2.880 \\div 36$ sama dengan $3.600 \\div 48$", "$4.320 \\div 54$ sama dengan $5.040 \\div 60$", "$5.040 \\div 72$ sama dengan $6.300 \\div 84$", "$3.780 \\div 45$ sama dengan $4.620 \\div 55$", "$6.480 \\div 81$ sama dengan $7.200 \\div 96$"],
    a: 3,
    pembahasan: "<b>Konsep Matematika Dasar:</b> Pada pembagian $a \\div b$, nilai tetap setara jika pembilang dan penyebut dikali/dibagi faktor yang sama (searah).<br><br><b>Cara Cepat SKD (< 25 detik):</b> Sederhanakan faktor persekutuan: $3.780 \\div 45 = (3.780 \\div 9) \\div 5 = 420 \\div 5 = \\mathbf{84}$. Pada pasangan kanannya: $4.620 \\div 55 = (4.620 \\div 11) \\div 5 = 420 \\div 5 = \\mathbf{84}$. Sama!<br><br><b>Langkah Pengerjaan:</b> $3.780 \\div 45 = 84$; $4.620 \\div 55 = \\mathbf{84}$.<br><br><b>Pertimbangan Jika Soal Berubah Bentuk:</b> Berbeda dengan perkalian yang berlawanan arah (kali vs bagi), kesetaraan pembagian wajib <b>searah</b> (sama-sama dikali atau sama-sama dibagi)."
  },
  { // No 21
    sub: "Numerik (Berhitung)", sub2: "Kesetaraan",
    q: "Pasangan operasi hitung yang menunjukkan nilai yang sama adalah ....",
    opt: ["$(24 \\times 15) \\div 12$ sama dengan $(36 \\times 10) \\div 18$", "$(35 \\times 16) \\div 14$ sama dengan $(45 \\times 12) \\div 18$", "$(48 \\times 15) \\div 20$ sama dengan $(54 \\times 12) \\div 18$", "$(56 \\times 12) \\div 16$ sama dengan $(63 \\times 10) \\div 14$", "$(64 \\times 15) \\div 24$ sama dengan $(72 \\times 10) \\div 16$"],
    a: 2,
    pembahasan: "<b>Konsep Matematika Dasar:</b> Sederhanakan pecahan $(a \\times b) \\div c$ dengan mencoret faktor persekutuan sebelum mengalikan.<br><br><b>Cara Cepat SKD (< 25 detik):</b> Coret langsung: ruas kiri $\\dfrac{48 \\times 15}{20} = \\dfrac{48 \\times 3}{4} = 12 \\times 3 = \\mathbf{36}$; ruas kanan $54 \\times \\left(\\dfrac{12}{18}\\right) = 54 \\times \\left(\\dfrac{2}{3}\\right) = 18 \\times 2 = \\mathbf{36}$.<br><br><b>Langkah Pengerjaan:</b> $720 \\div 20 = 36$; $648 \\div 18 = \\mathbf{36}$.<br><br><b>Pertimbangan Jika Soal Berubah Bentuk:</b> Selalu hindari mengalikan angka besar di pembilang sebelum menyederhanakan dengan penyebut."
  },
  { // No 22
    sub: "Numerik (Berhitung)", sub2: "Kesetaraan",
    q: "Hasil $36 \\div 0{,}6$ dapat diperoleh dengan operasi yang setara, yaitu ....",
    opt: ["$3{,}6 \\times 6$", "$36 \\times 0{,}6$", "$360 \\div 6$", "$3{,}6 \\div 6$", "$360 \\div 60$"],
    a: 2,
    pembahasan: "<b>Konsep Matematika Dasar:</b> Pembagian $a \\div b$ setara dengan $(a \\times 10) \\div (b \\times 10)$.<br><br><b>Cara Cepat SKD (< 10 detik):</b> Kalikan kedua bilangan dengan 10 untuk menghilangkan koma pada 0,6 $\\rightarrow$ $\\mathbf{360 \\div 6}$ $(= 60)$.<br><br><b>Langkah Pengerjaan:</b> $36 \\div 0{,}6 = (36 \\times 10) \\div (0{,}6 \\times 10) = \\mathbf{360 \\div 6}$.<br><br><b>Pertimbangan Jika Soal Berubah Bentuk:</b> Jika pembaginya 0,06, kalikan keduanya dengan 100 menjadi $3.600 \\div 6$."
  },
  { // No 23
    sub: "Numerik (Deret Angka)", sub2: "",
    q: "Tentukan angka berikutnya: $4, 9, 19, 39, 79, \\ldots$",
    opt: ["$169$", "$161$", "$159$", "$157$", "$149$"],
    a: 2,
    pembahasan: "<b>Konsep Matematika Dasar:</b> Deret geometri bertingkat: suku berikutnya diperoleh dari operasi kali 2 ditambah 1, atau selisih yang selalu berlipat dua.<br><br><b>Cara Cepat SKD (< 15 detik):</b> Lihat lonjakan akhir: $39 \\rightarrow 79$ $(= 39 \\times 2 + 1)$. Maka $79 \\times 2 + 1 = 158 + 1 = \\mathbf{159}$.<br><br><b>Langkah Pengerjaan:</b> Pola: $4 \\times 2 + 1 = 9, 9 \\times 2 + 1 = 19, 19 \\times 2 + 1 = 39, 39 \\times 2 + 1 = 79, 79 \\times 2 + 1 = \\mathbf{159}$.<br><br><b>Pertimbangan Jika Soal Berubah Bentuk:</b> Jika lonjakan bukan $\\times 2 + 1$, cek selisihnya $(+ 5, + 10, + 20, + 40, + 80)$ yang juga menghasilkan $79 + 80 = 159$."
  },
  { // No 24
    sub: "Numerik (Deret Angka)", sub2: "",
    q: "Tentukan angka berikutnya: $2, 8, 18, 32, 50, \\ldots$",
    opt: ["$72$", "$70$", "$64$", "$74$", "$68$"],
    a: 0,
    pembahasan: "<b>Konsep Matematika Dasar:</b> Pola kuadrat berlipat dua: $U_{n} = 2 \\times n^{2}$.<br><br><b>Cara Cepat SKD (< 15 detik):</b> Cek selisih: $+ 6, + 10, + 14, + 18$ (selalu naik $+ 4$) $\\rightarrow$ berikutnya $+ 22 \\rightarrow 50 + 22 = \\mathbf{72}$.<br><br><b>Langkah Pengerjaan:</b> $2 \\times 1^{2}, 2 \\times 2^{2}, 2 \\times 3^{2}, 2 \\times 4^{2}, 2 \\times 5^{2}, 2 \\times 6^{2} = 2 \\times 36 = \\mathbf{72}$.<br><br><b>Pertimbangan Jika Soal Berubah Bentuk:</b> Jika ditanya suku jauh (misal $U_{10}$), gunakan rumus $2 \\times 10^{2} = 200$ daripada menjumlahkan selisih satu per satu."
  },
  { // No 25
    sub: "Numerik (Deret Angka)", sub2: "",
    q: "Tentukan angka berikutnya: $5, 10, 8, 16, 14, 28, 26, \\ldots$",
    opt: ["$48$", "$52$", "$54$", "$56$", "$50$"],
    a: 1,
    pembahasan: "<b>Konsep Matematika Dasar:</b> Deret dua larik memisahkan barisan menjadi pola suku ganjil dan pola suku genap secara bergantian.<br><br><b>Cara Cepat SKD (< 20 detik):</b> Angka naik-turun di awal $(5, 10, 8, 16, 14, 28, 26)$. Perhatikan pasangan: $(5 \\rightarrow 10), (8 \\rightarrow 16), (14 \\rightarrow 28)$, semuanya $\\mathbf{\\times 2}$. Maka setelah 26 adalah $26 \\times 2 = \\mathbf{52}$.<br><br><b>Langkah Pengerjaan:</b> Pola: $\\times 2, - 2, \\times 2, - 2, \\times 2, - 2, \\times 2 \\rightarrow 26 \\times 2 = \\mathbf{52}$.<br><br><b>Pertimbangan Jika Soal Berubah Bentuk:</b> Waspadai jika pola pengurangannya ikut membesar $(- 2, - 3, - 4)$; selalu cek minimal 2 siklus penuh."
  },
  { // No 26
    sub: "Numerik (Deret Angka)", sub2: "",
    q: "Tentukan angka berikutnya: $100, 95, 85, 70, 50, \\ldots$",
    opt: ["$40$", "$20$", "$35$", "$30$", "$25$"],
    a: 4,
    pembahasan: "<b>Konsep Matematika Dasar:</b> Deret aritmetika bertingkat menurun dengan pengurangan yang membesar secara teratur.<br><br><b>Cara Cepat SKD (< 15 detik):</b> Hitung selisih: $- 5, - 10, - 15, - 20$ $\\rightarrow$ berikutnya $- 25 \\rightarrow 50 - 25 = \\mathbf{25}$.<br><br><b>Langkah Pengerjaan:</b> $100 - 5 = 95$; $95 - 10 = 85$; $85 - 15 = 70$; $70 - 20 = 50$; $50 - 25 = \\mathbf{25}$.<br><br><b>Pertimbangan Jika Soal Berubah Bentuk:</b> Jika suku masih berlanjut setelah 25, suku berikutnya adalah $25 - 30 = - 5$ (bilangan negatif)."
  },
  { // No 27
    sub: "Numerik (Deret Angka)", sub2: "",
    q: "Tentukan angka berikutnya: $7, 11, 15, 19, 23, \\ldots$",
    opt: ["$27$", "$26$", "$28$", "$29$", "$25$"],
    a: 0,
    pembahasan: "<b>Konsep Matematika Dasar:</b> Deret aritmetika tunggal dengan beda (selisih) konstan.<br><br><b>Cara Cepat SKD (< 10 detik):</b> Selisih tetap $+ 4 \\rightarrow 23 + 4 = \\mathbf{27}$.<br><br><b>Langkah Pengerjaan:</b> $7, 11, 15, 19, 23$, $\\mathbf{27}$ (selalu $+ 4$).<br><br><b>Pertimbangan Jika Soal Berubah Bentuk:</b> Jika yang ditanya $U_{20}$, gunakan rumus $U_{n} = a + (n - 1) b = 7 + 19 (4) = 83$."
  },
  { // No 28
    sub: "Numerik (Deret Angka)", sub2: "",
    q: "Tentukan angka berikutnya: $1, 8, 27, 64, \\ldots$",
    opt: ["$120$", "$115$", "$100$", "$125$", "$144$"],
    a: 3,
    pembahasan: "<b>Konsep Matematika Dasar:</b> Barisan bilangan pangkat tiga (kubik): $U_{n} = n^{3}$.<br><br><b>Cara Cepat SKD (< 10 detik):</b> $1^{3}, 2^{3}, 3^{3}, 4^{3}$ $\\rightarrow$ berikutnya $5^{3} = \\mathbf{125}$.<br><br><b>Langkah Pengerjaan:</b> $1^{3} = 1, 2^{3} = 8, 3^{3} = 27, 4^{3} = 64, 5^{3} = \\mathbf{125}$.<br><br><b>Pertimbangan Jika Soal Berubah Bentuk:</b> Hafalkan pangkat tiga sampai $10^{3}$ (1.000) agar langsung mengenali deret kubik atau kubik $\\pm$ k (seperti $2, 9, 28, 65, \\ldots$)."
  },
  { // No 29
    sub: "Numerik (Deret Angka)", sub2: "",
    q: "Tentukan angka berikutnya: $13, 12, 10, 7, 3, \\ldots$",
    opt: ["$- 2$", "$2$", "$1$", "$0$", "$- 3$"],
    a: 0,
    pembahasan: "<b>Konsep Matematika Dasar:</b> Deret aritmetika bertingkat menurun yang melewati angka nol ke bilangan negatif.<br><br><b>Cara Cepat SKD (< 15 detik):</b> Selisih: $- 1, - 2, - 3, - 4$ $\\rightarrow$ berikutnya $- 5 \\rightarrow 3 - 5 = \\mathbf{- 2}$.<br><br><b>Langkah Pengerjaan:</b> 13 $(- 1) 12$ $(- 2) 10$ $(- 3) 7$ $(- 4) 3$ $(- 5)$ $\\mathbf{- 2}$.<br><br><b>Pertimbangan Jika Soal Berubah Bentuk:</b> Hati-hati tanda minus pada opsi jawaban (jangan tertukar antara $- 2$ dan 2)."
  },
  { // No 30
    sub: "Numerik (Deret Angka)", sub2: "",
    q: "Tentukan angka berikutnya: $4, 6, 12, 14, 28, 30, 60, \\ldots$",
    opt: ["$64$", "$62$", "$61$", "$63$", "$60$"],
    a: 1,
    pembahasan: "<b>Konsep Matematika Dasar:</b> Deret dua operasi bergantian ($+ 2$ dan $\\times 2$).<br><br><b>Cara Cepat SKD (< 15 detik):</b> Cek berurutan: 4 $(+ 2) 6$ $(\\times 2) 12$ $(+ 2) 14$ $(\\times 2) 28$ $(+ 2) 30$ $(\\times 2) 60$ $\\rightarrow$ berikutnya $+ 2 \\rightarrow 60 + 2 = \\mathbf{62}$.<br><br><b>Langkah Pengerjaan:</b> Pola: $+ 2, \\times 2, + 2, \\times 2, + 2, \\times 2, + 2 \\rightarrow 60 + 2 = \\mathbf{62}$.<br><br><b>Pertimbangan Jika Soal Berubah Bentuk:</b> Bisa juga dilihat sebagai dua larik dengan beda $\\times 2 + 4$, namun pola pasangan $(+ 2, \\times 2)$ jauh lebih cepat dilihat."
  },
  { // No 31
    sub: "Numerik (Deret Angka)", sub2: "",
    q: "Tentukan angka berikutnya: $4, 7, 13, 22, 34, \\ldots$",
    opt: ["$46$", "$48$", "$49$", "$47$", "$50$"],
    a: 2,
    pembahasan: "<b>Konsep Matematika Dasar:</b> Deret bertingkat dengan kenaikan selisih kelipatan 3.<br><br><b>Cara Cepat SKD (< 15 detik):</b> Selisih: $+ 3, + 6, + 9, + 12$ $\\rightarrow$ berikutnya $+ 15 \\rightarrow 34 + 15 = \\mathbf{49}$.<br><br><b>Langkah Pengerjaan:</b> 4 $(+ 3) 7$ $(+ 6) 13$ $(+ 9) 22$ $(+ 12) 34$ $(+ 15)$ $\\mathbf{49}$.<br><br><b>Pertimbangan Jika Soal Berubah Bentuk:</b> Cek apakah selisihnya kelipatan 3 $(+ 3, + 6, + 9, + 12)$ atau penggandaan $(+ 3, + 6, + 12, + 24)$; uji minimal 3 selisih awal."
  },
  { // No 32
    sub: "Numerik (Deret Angka)", sub2: "",
    q: "Tentukan angka berikutnya: $2, 20, 5, 17, 8, 14, 11, \\ldots$",
    opt: ["$8$", "$11$", "$12$", "$10$", "$9$"],
    a: 1,
    pembahasan: "<b>Konsep Matematika Dasar:</b> Deret dua larik berselang-seling dengan arah berlawanan (satu naik, satu turun).<br><br><b>Cara Cepat SKD (< 15 detik):</b> Yang ditanya posisi ke-8 (genap). Cek posisi genap saja: $20, 17, 14, \\ldots$ (selalu $- 3$) $\\rightarrow$ $14 - 3 = \\mathbf{11}$.<br><br><b>Langkah Pengerjaan:</b> Larik ganjil: $2, 5, 8, 11$ $(+ 3)$. Larik genap: $20, 17, 14$, $\\mathbf{11}$ $(- 3)$.<br><br><b>Pertimbangan Jika Soal Berubah Bentuk:</b> Jangan terkecoh oleh suku ke-7 (11) yang sudah muncul sebelum tanda tanya; larik genap kebetulan juga bernilai 11."
  },
  { // No 33
    sub: "Numerik (Deret Angka)", sub2: "",
    q: "Tentukan angka berikutnya: $2, 7, 4, 14, 6, 21, 8, \\ldots$",
    opt: ["$26$", "$30$", "$28$", "$24$", "$27$"],
    a: 2,
    pembahasan: "<b>Konsep Matematika Dasar:</b> Deret dua larik dengan pola penjumlahan berbeda di tiap larik.<br><br><b>Cara Cepat SKD (< 15 detik):</b> Yang ditanya posisi ke-8 (genap). Cek larik genap: $7, 14, 21, \\ldots$ (selalu $+ 7$) $\\rightarrow$ $21 + 7 = \\mathbf{28}$.<br><br><b>Langkah Pengerjaan:</b> Larik ganjil: $2, 4, 6, 8$ $(+ 2)$. Larik genap: $7, 14, 21$, $\\mathbf{28}$ $(+ 7)$.<br><br><b>Pertimbangan Jika Soal Berubah Bentuk:</b> Jika tanda tanya di posisi ke-9, jawabannya mengikuti larik ganjil $(8 + 2 = 10)$."
  },
  { // No 34
    sub: "Numerik (Deret Angka)", sub2: "",
    q: "Tentukan angka berikutnya: $1, 5, 14, 30, 55, \\ldots$",
    opt: ["$91$", "$81$", "$85$", "$89$", "$95$"],
    a: 0,
    pembahasan: "<b>Konsep Matematika Dasar:</b> Penjumlahan kuadrat ($1^{2} + 2^{2}$ + ... + $n^{2}$) menghasilkan selisih berupa bilangan kuadrat berurutan.<br><br><b>Cara Cepat SKD (< 15 detik):</b> Hitung selisih: $+ 4$ $(2^{2}), + 9$ $(3^{2}), + 16$ $(4^{2}), + 25$ $(5^{2})$ $\\rightarrow$ berikutnya $+ 36$ $(6^{2}) \\rightarrow 55 + 36 = \\mathbf{91}$.<br><br><b>Langkah Pengerjaan:</b> 1 $(+ 4) 5$ $(+ 9) 14$ $(+ 16) 30$ $(+ 25) 55$ $(+ 36)$ $\\mathbf{91}$.<br><br><b>Pertimbangan Jika Soal Berubah Bentuk:</b> Jika suku awal 0, cek apakah selisihnya tetap bilangan kuadrat $(+ 1, + 4, + 9, + 16)$."
  },
  { // No 35
    sub: "Numerik (Deret Angka)", sub2: "",
    q: "Tentukan angka berikutnya: $1, 4, 9, 16, 25, \\ldots$",
    opt: ["$36$", "$49$", "$34$", "$30$", "$32$"],
    a: 0,
    pembahasan: "<b>Konsep Matematika Dasar:</b> Barisan bilangan kuadrat sempurna: $U_{n} = n^{2}$.<br><br><b>Cara Cepat SKD (< 10 detik):</b> $1^{2}, 2^{2}, 3^{2}, 4^{2}, 5^{2}$ $\\rightarrow$ berikutnya $6^{2} = \\mathbf{36}$.<br><br><b>Langkah Pengerjaan:</b> $6^{2} = \\mathbf{36}$.<br><br><b>Pertimbangan Jika Soal Berubah Bentuk:</b> Bisa juga dicek lewat selisih bilangan ganjil $(+ 3, + 5, + 7, + 9, + 11 \\rightarrow 25 + 11 = 36)$."
  },
  { // No 36
    sub: "Numerik (Deret Angka)", sub2: "",
    q: "Tentukan angka berikutnya pada deret $2, 3, 5, 9, 17, \\ldots$",
    opt: ["$25$", "$31$", "$29$", "$35$", "$33$"],
    a: 4,
    pembahasan: "<b>Konsep Matematika Dasar:</b> Deret dengan selisih pangkat dua $(2^{0}, 2^{1}, 2^{2}, 2^{3}, \\ldots)$.<br><br><b>Cara Cepat SKD (< 15 detik):</b> Selisih: $+ 1, + 2, + 4, + 8$ $\\rightarrow$ berikutnya $+ 16 \\rightarrow 17 + 16 = \\mathbf{33}$.<br><br><b>Langkah Pengerjaan:</b> 2 $(+ 1) 3$ $(+ 2) 5$ $(+ 4) 9$ $(+ 8) 17$ $(+ 16)$ $\\mathbf{33}$.<br><br><b>Pertimbangan Jika Soal Berubah Bentuk:</b> Pola ini setara dengan rumus $\\times 2 - 1$ $(17 \\times 2 - 1 = 33)$."
  },
  { // No 37
    sub: "Numerik (Deret Angka)", sub2: "",
    q: "Tentukan angka berikutnya: $3, 4, 7, 11, 18, 29, \\ldots$",
    opt: ["$51$", "$49$", "$47$", "$42$", "$45$"],
    a: 2,
    pembahasan: "<b>Konsep Matematika Dasar:</b> Barisan Fibonacci (deret Lucas): setiap suku adalah jumlah dua suku sebelumnya.<br><br><b>Cara Cepat SKD (< 10 detik):</b> $18 + 29 = \\mathbf{47}$.<br><br><b>Langkah Pengerjaan:</b> $3 + 4 = 7, 4 + 7 = 11, 7 + 11 = 18, 11 + 18 = 29, 18 + 29 = \\mathbf{47}$.<br><br><b>Pertimbangan Jika Soal Berubah Bentuk:</b> Jika dua suku pertama sama atau negatif, prinsip $U_{n} = U_{n-1} + U_{n-2}$ tetap berlaku."
  },
  { // No 38
    sub: "Numerik (Deret Angka)", sub2: "",
    q: "Tentukan angka berikutnya: $1, 3, 6, 10, 15, \\ldots$",
    opt: ["$22$", "$24$", "$20$", "$18$", "$21$"],
    a: 4,
    pembahasan: "<b>Konsep Matematika Dasar:</b> Barisan bilangan segitiga: $U_{n} = n (n + 1) \\div 2$.<br><br><b>Cara Cepat SKD (< 10 detik):</b> Selisih: $+ 2, + 3, + 4, + 5$ $\\rightarrow$ berikutnya $+ 6 \\rightarrow 15 + 6 = \\mathbf{21}$.<br><br><b>Langkah Pengerjaan:</b> 1 $(+ 2) 3$ $(+ 3) 6$ $(+ 4) 10$ $(+ 5) 15$ $(+ 6)$ $\\mathbf{21}$.<br><br><b>Pertimbangan Jika Soal Berubah Bentuk:</b> Jika ditanya suku ke-10, langsung gunakan rumus $10 \\times 11 \\div 2 = 55$."
  },
  { // No 39
    sub: "Numerik (Deret Angka)", sub2: "",
    q: "Tentukan angka berikutnya: $3, 8, 15, 24, 35, \\ldots$",
    opt: ["$48$", "$52$", "$44$", "$46$", "$50$"],
    a: 0,
    pembahasan: "<b>Konsep Matematika Dasar:</b> Deret bertingkat selisih ganjil: $U_{n} = (n + 1)^{2} - 1$.<br><br><b>Cara Cepat SKD (< 15 detik):</b> Selisih: $+ 5, + 7, + 9, + 11$ $\\rightarrow$ berikutnya $+ 13 \\rightarrow 35 + 13 = \\mathbf{48}$.<br><br><b>Langkah Pengerjaan:</b> 3 $(+ 5) 8$ $(+ 7) 15$ $(+ 9) 24$ $(+ 11) 35$ $(+ 13)$ $\\mathbf{48}$.<br><br><b>Pertimbangan Jika Soal Berubah Bentuk:</b> Perhatikan bahwa tiap suku adalah kuadrat dikurang 1 $(2^{2} - 1, 3^{2} - 1, 4^{2} - 1, 5^{2} - 1, 6^{2} - 1, 7^{2} - 1 = 48)$."
  },
  { // No 40
    sub: "Numerik (Deret Angka)", sub2: "",
    q: "Tentukan angka berikutnya: $2, 5, 12, 27, 58, \\ldots$",
    opt: ["$123$", "$117$", "$119$", "$125$", "$121$"],
    a: 4,
    pembahasan: "<b>Konsep Matematika Dasar:</b> Deret kali 2 ditambah bilangan berurutan $(+ 1, + 2, + 3, + 4, + 5)$.<br><br><b>Cara Cepat SKD (< 20 detik):</b> Cek: $2 \\times 2 + 1 = 5$; $5 \\times 2 + 2 = 12$; $12 \\times 2 + 3 = 27$; $27 \\times 2 + 4 = 58$ $\\rightarrow$ berikutnya $58 \\times 2 + 5 = 116 + 5 = \\mathbf{121}$.<br><br><b>Langkah Pengerjaan:</b> $(58 \\times 2) + 5 = 116 + 5 = \\mathbf{121}$.<br><br><b>Pertimbangan Jika Soal Berubah Bentuk:</b> Variasi sejenis bisa memakai $\\times 2 - n$ (misalnya $\\times 2 - 1, \\times 2 - 2, \\times 2 - 3$)."
  },
  { // No 41
    sub: "Numerik (Deret Angka)", sub2: "",
    q: "Tentukan angka berikutnya: $5, 9, 17, 33, 65, \\ldots$",
    opt: ["$129$", "$97$", "$131$", "$127$", "$113$"],
    a: 0,
    pembahasan: "<b>Konsep Matematika Dasar:</b> Deret kali 2 dikurang 1, atau selisih berlipat dua $(+ 4, + 8, + 16, + 32, + 64)$.<br><br><b>Cara Cepat SKD (< 15 detik):</b> $65 \\times 2 - 1 = 130 - 1 = \\mathbf{129}$ (atau $65 + 64 = 129$).<br><br><b>Langkah Pengerjaan:</b> $5 \\times 2 - 1 = 9, 9 \\times 2 - 1 = 17, 17 \\times 2 - 1 = 33, 33 \\times 2 - 1 = 65, 65 \\times 2 - 1 = \\mathbf{129}$.<br><br><b>Pertimbangan Jika Soal Berubah Bentuk:</b> Selalu periksa apakah pengali dua konsisten sejak suku pertama."
  },
  { // No 42
    sub: "Numerik (Deret Angka)", sub2: "",
    q: "Diketahui $U_{1} = 4, U_{2} = 9, U_{3} = 16, U_{4} = 25$. Jika pola berlanjut, nilai $U_{8}$ adalah ....",
    opt: ["$100$", "$78$", "$64$", "$72$", "$81$"],
    a: 4,
    pembahasan: "<b>Konsep Matematika Dasar:</b> Pola kuadrat yang digeser indeksnya: $U_{n} = (n + 1)^{2}$.<br><br><b>Cara Cepat SKD (< 15 detik):</b> $U_{1} = 2^{2}, U_{2} = 3^{2}, U_{3} = 4^{2}, U_{4} = 5^{2} \\rightarrow U_{8} = (8 + 1)^{2} = 9^{2} = \\mathbf{81}$.<br><br><b>Langkah Pengerjaan:</b> $U_{8} = (8 + 1)^{2} = 9^{2} = \\mathbf{81}$.<br><br><b>Pertimbangan Jika Soal Berubah Bentuk:</b> Jangan terburu-buru menjawab $8^{2} = 64$; selalu cek indeks awal $U_{1}$."
  },
  { // No 43
    sub: "Numerik (Deret Angka)", sub2: "",
    q: "Tentukan angka berikutnya: $1, 2, 6, 24, 120, \\ldots$",
    opt: ["$360$", "$480$", "$240$", "$720$", "$600$"],
    a: 3,
    pembahasan: "<b>Konsep Matematika Dasar:</b> Barisan faktorial $(n !)$: dikalikan bilangan asli berurutan $(\\times 2, \\times 3, \\times 4, \\times 5, \\times 6)$.<br><br><b>Cara Cepat SKD (< 10 detik):</b> $120 \\times 6 = \\mathbf{720}$.<br><br><b>Langkah Pengerjaan:</b> $1 \\times 2 = 2, 2 \\times 3 = 6, 6 \\times 4 = 24, 24 \\times 5 = 120, 120 \\times 6 = \\mathbf{720}$.<br><br><b>Pertimbangan Jika Soal Berubah Bentuk:</b> Jika deretnya menurun $(720, 120, 24, 6, \\ldots)$, polanya adalah $\\div 6, \\div 5, \\div 4, \\div 3$."
  },
  { // No 44
    sub: "Numerik (Deret Angka)", sub2: "",
    q: "Tentukan angka berikutnya: $2, 5, 11, 23, 47, \\ldots$",
    opt: ["$96$", "$93$", "$95$", "$94$", "$97$"],
    a: 2,
    pembahasan: "<b>Konsep Matematika Dasar:</b> Deret geometri modifikasi $\\times 2 + 1$.<br><br><b>Cara Cepat SKD (< 10 detik):</b> $47 \\times 2 + 1 = 94 + 1 = \\mathbf{95}$.<br><br><b>Langkah Pengerjaan:</b> $2 \\times 2 + 1 = 5, 5 \\times 2 + 1 = 11, 11 \\times 2 + 1 = 23, 23 \\times 2 + 1 = 47, 47 \\times 2 + 1 = \\mathbf{95}$.<br><br><b>Pertimbangan Jika Soal Berubah Bentuk:</b> Sama dengan selisih $+ 3, + 6, + 12, + 24, + 48 \\rightarrow 47 + 48 = 95$."
  },
  { // No 45
    sub: "Numerik (Deret Angka)", sub2: "",
    q: "Tentukan angka berikutnya: $4, 9, 19, 34, 54, \\ldots$",
    opt: ["$74$", "$79$", "$82$", "$76$", "$84$"],
    a: 1,
    pembahasan: "<b>Konsep Matematika Dasar:</b> Barisan aritmetika bertingkat memiliki beda antar-suku yang berubah secara konstan (dalam soal ini beda selalu bertambah $+ 5$).<br><br><b>Cara Cepat SKD (< 15 detik):</b> Hitung selisih berurutan: $4 \\rightarrow 9$ $(+ 5), 9 \\rightarrow 19$ $(+ 10), 19 \\rightarrow 34$ $(+ 15), 34 \\rightarrow 54$ $(+ 20)$. Beda berikutnya pasti $+ 25 \\rightarrow 54 + 25 = 79$ (<b>B</b>).<br><br><b>Langkah Pengerjaan:</b> $U_{1} = 4, U_{2} = 4 + 5 = 9, U_{3} = 9 + 10 = 19, U_{4} = 19 + 15 = 34, U_{5} = 34 + 20 = 54$, maka $U_{6} = 54 + 25 = 79$.<br><br><b>Pertimbangan Jika Soal Berubah Bentuk:</b> Jika beda tingkat pertama belum tampak berpola, langsung tulis baris beda tingkat kedua $(+ 5, + 5, + 5, \\ldots)$. Rumus umum suku ke-n dapat dipakai jika yang ditanyakan suku jauh seperti $U_{20}$."
  },
  { // No 46
    sub: "Numerik (Deret Angka)", sub2: "",
    q: "Tentukan angka berikutnya: $81, 27, 9, 3, \\ldots$",
    opt: ["$0$", "$2$", "$1$", "$6$", "$1{,}5$"],
    a: 2,
    pembahasan: "<b>Konsep Matematika Dasar:</b> Deret geometri turun dengan rasio $\\dfrac{1}{3}$ (selalu dibagi 3).<br><br><b>Cara Cepat SKD (< 10 detik):</b> $3 \\div 3 = \\mathbf{1}$.<br><br><b>Langkah Pengerjaan:</b> $81 \\div 3 = 27, 27 \\div 3 = 9, 9 \\div 3 = 3, 3 \\div 3 = \\mathbf{1}$.<br><br><b>Pertimbangan Jika Soal Berubah Bentuk:</b> Jika berlanjut satu suku lagi setelah 1, nilainya menjadi pecahan $\\dfrac{1}{3}$."
  },
  { // No 47
    sub: "Numerik (Deret Angka)", sub2: "",
    q: "Tentukan angka berikutnya: $6, 13, 27, 55, 111, \\ldots$",
    opt: ["$225$", "$223$", "$221$", "$217$", "$219$"],
    a: 1,
    pembahasan: "<b>Konsep Matematika Dasar:</b> Deret geometri modifikasi $\\times 2 + 1$.<br><br><b>Cara Cepat SKD (< 10 detik):</b> $111 \\times 2 + 1 = 222 + 1 = \\mathbf{223}$.<br><br><b>Langkah Pengerjaan:</b> $6 \\times 2 + 1 = 13, 13 \\times 2 + 1 = 27, 27 \\times 2 + 1 = 55, 55 \\times 2 + 1 = 111, 111 \\times 2 + 1 = \\mathbf{223}$.<br><br><b>Pertimbangan Jika Soal Berubah Bentuk:</b> Cek angka satuan saja jika waktu mepet: $1 \\times 2 + 1 = 3$ (hanya opsi B berakhiran 3)."
  },
  { // No 48
    sub: "Numerik (Deret Angka)", sub2: "",
    q: "Tentukan angka berikutnya: $2, 3, 5, 8, 13, 21, \\ldots$",
    opt: ["$36$", "$32$", "$34$", "$31$", "$29$"],
    a: 2,
    pembahasan: "<b>Konsep Matematika Dasar:</b> Barisan Fibonacci: setiap suku adalah jumlah dua suku sebelumnya.<br><br><b>Cara Cepat SKD (< 10 detik):</b> $13 + 21 = \\mathbf{34}$.<br><br><b>Langkah Pengerjaan:</b> $2 + 3 = 5, 3 + 5 = 8, 5 + 8 = 13, 8 + 13 = 21, 13 + 21 = \\mathbf{34}$.<br><br><b>Pertimbangan Jika Soal Berubah Bentuk:</b> Jika suku selanjutnya masih ditanya, jumlahkan $21 + 34 = 55$."
  },
  { // No 49
    sub: "Numerik (Deret Angka)", sub2: "Pola Bilangan Tabel",
    q: "Perhatikan tabel dua kolom berikut. Berapakah selisih nilai Kolom B dan Kolom A pada baris ke-$6 ?$<table style=\"border-collapse:collapse;margin:8px 0;\"><tr><th style=\"border:1px solid #888;padding:4px 12px;\">Baris</th><th style=\"border:1px solid #888;padding:4px 12px;\">Kolom A</th><th style=\"border:1px solid #888;padding:4px 12px;\">Kolom B</th></tr><tr><td style=\"border:1px solid #888;padding:4px 12px;text-align:center;\">$1$</td><td style=\"border:1px solid #888;padding:4px 12px;text-align:center;\">$2$</td><td style=\"border:1px solid #888;padding:4px 12px;text-align:center;\">$3$</td></tr><tr><td style=\"border:1px solid #888;padding:4px 12px;text-align:center;\">$2$</td><td style=\"border:1px solid #888;padding:4px 12px;text-align:center;\">$4$</td><td style=\"border:1px solid #888;padding:4px 12px;text-align:center;\">$6$</td></tr><tr><td style=\"border:1px solid #888;padding:4px 12px;text-align:center;\">$3$</td><td style=\"border:1px solid #888;padding:4px 12px;text-align:center;\">$8$</td><td style=\"border:1px solid #888;padding:4px 12px;text-align:center;\">$12$</td></tr><tr><td style=\"border:1px solid #888;padding:4px 12px;text-align:center;\">$4$</td><td style=\"border:1px solid #888;padding:4px 12px;text-align:center;\">$16$</td><td style=\"border:1px solid #888;padding:4px 12px;text-align:center;\">$24$</td></tr><tr><td style=\"border:1px solid #888;padding:4px 12px;text-align:center;\">$5$</td><td style=\"border:1px solid #888;padding:4px 12px;text-align:center;\">$32$</td><td style=\"border:1px solid #888;padding:4px 12px;text-align:center;\">$48$</td></tr></table>",
    opt: ["$48$", "$32$", "$16$", "$24$", "$64$"],
    a: 1,
    pembahasan: "<b>Konsep Matematika Dasar:</b> Setiap kolom membentuk barisan geometri dengan rasio $\\times 2$, atau Kolom $B = 1{,}5$ $\\times$ Kolom A.<br><br><b>Cara Cepat SKD (< 15 detik):</b> Langsung hitung selisih $(B - A)$ per baris: Baris $1 = 1$, Baris $2 = 2$, Baris $3 = 4$, Baris $4 = 8$, Baris $5 = 16$ (selalu $\\times 2$) $\\rightarrow$ Baris $6 = 16 \\times 2 = \\mathbf{32}$.<br><br><b>Langkah Pengerjaan:</b> Baris 6: Kolom $A = 32 \\times 2 = 64$, Kolom $B = 48 \\times 2 = 96$. Selisih = $96 - 64 = \\mathbf{32}$.<br><br><b>Pertimbangan Jika Soal Berubah Bentuk:</b> Jika ditanya <b>jumlah</b> $(A + B)$ pada baris ke-6: $64 + 96 = 160$ (atau $5 \\times 2^{5}$)."
  },
  { // No 50
    sub: "Numerik (Deret Angka)", sub2: "Pola Bilangan Tabel",
    q: "Perhatikan tabel nilai suku berikut.<table style=\"border-collapse:collapse;margin:8px 0;\"><tr><th style=\"border:1px solid #888;padding:4px 12px;\">Urutan ke-</th><th style=\"border:1px solid #888;padding:4px 12px;\">Nilai</th></tr><tr><td style=\"border:1px solid #888;padding:4px 12px;text-align:center;\">$5$</td><td style=\"border:1px solid #888;padding:4px 12px;text-align:center;\">$23$</td></tr><tr><td style=\"border:1px solid #888;padding:4px 12px;text-align:center;\">$7$</td><td style=\"border:1px solid #888;padding:4px 12px;text-align:center;\">$31$</td></tr><tr><td style=\"border:1px solid #888;padding:4px 12px;text-align:center;\">$10$</td><td style=\"border:1px solid #888;padding:4px 12px;text-align:center;\">$43$</td></tr><tr><td style=\"border:1px solid #888;padding:4px 12px;text-align:center;\">$13$</td><td style=\"border:1px solid #888;padding:4px 12px;text-align:center;\">$51$</td></tr><tr><td style=\"border:1px solid #888;padding:4px 12px;text-align:center;\">$15$</td><td style=\"border:1px solid #888;padding:4px 12px;text-align:center;\">$?$</td></tr></table>Jika pola berlanjut secara tetap, nilai $U_{15}$ adalah ....",
    opt: ["$65$", "$67$", "$59$", "$61$", "$63$"],
    a: 4,
    pembahasan: "<b>Konsep Matematika Dasar:</b> Hubungan linier antara urutan n dan nilai $U_{n}$ (perhatikan bahwa baris 4 pada tabel memiliki anomali/lonjakan, gunakan pola mayoritas atau cek selisih berurutan).<br><br><b>Cara Cepat SKD (< 20 detik):</b> Cek pola $n = 5$ $(23), n = 7$ $(31), n = 10$ (43): setiap naik 1 urutan, nilai naik $\\mathbf{+ 4}$ ($4 n + 3$: $4 \\times 5 + 3 = 23, 4 \\times 7 + 3 = 31, 4 \\times 10 + 3 = 43$). Maka $U_{15} = 4 (15) + 3 = \\mathbf{63}$.<br><br><b>Langkah Pengerjaan:</b> Rumus $U_{n} = 4 n + 3 \\rightarrow U_{15} = 4 (15) + 3 = 60 + 3 = \\mathbf{63}$.<br><br><b>Pertimbangan Jika Soal Berubah Bentuk:</b> Jika urutan 13 bernilai 55 (mengikuti $4 n + 3$ secara utuh), rumus tetap menghasilkan $U_{15} = 63$. Selalu uji minimal 3 baris awal."
  },
  { // No 51
    sub: "Numerik (Deret Angka)", sub2: "Matriks Deret",
    q: "Perhatikan matriks berikut.<table style=\"border-collapse:collapse;margin:8px 0;\"><tr><td style=\"border:1px solid #888;padding:4px 12px;text-align:center;\">$2$</td><td style=\"border:1px solid #888;padding:4px 12px;text-align:center;\">$4$</td><td style=\"border:1px solid #888;padding:4px 12px;text-align:center;\">$8$</td><td style=\"border:1px solid #888;padding:4px 12px;text-align:center;\">$16$</td></tr><tr><td style=\"border:1px solid #888;padding:4px 12px;text-align:center;\">$3$</td><td style=\"border:1px solid #888;padding:4px 12px;text-align:center;\">$6$</td><td style=\"border:1px solid #888;padding:4px 12px;text-align:center;\">$12$</td><td style=\"border:1px solid #888;padding:4px 12px;text-align:center;\">$?$</td></tr></table>Nilai tanda tanya adalah ....",
    opt: ["$26$", "$18$", "$20$", "$24$", "$22$"],
    a: 3,
    pembahasan: "<b>Konsep Matematika Dasar:</b> Matriks 2 baris memiliki pola pengali horizontal yang sama ($\\times 2$ ke kanan) atau rasio vertikal tetap (Baris $2 = 1{,}5$ $\\times$ Baris 1).<br><br><b>Cara Cepat SKD (< 10 detik):</b> Baris 2 selalu dikali 2 ke kanan: $3 \\rightarrow 6 \\rightarrow 12 \\rightarrow \\mathbf{24}$.<br><br><b>Langkah Pengerjaan:</b> $12 \\times 2 = \\mathbf{24}$.<br><br><b>Pertimbangan Jika Soal Berubah Bentuk:</b> Jika angka baris kedua bukan kelipatan 2, periksa selisih konstan antar kolom atau hubungan vertikal (Baris 1 + Baris 2)."
  },
  { // No 52
    sub: "Numerik (Deret Angka)", sub2: "Matriks Deret",
    q: "Nilai yang tepat untuk mengisi tanda tanya adalah....<table style=\"border-collapse:collapse;margin:8px 0;\"><tr><td style=\"border:1px solid #888;padding:4px 12px;text-align:center;\">$4$</td><td style=\"border:1px solid #888;padding:4px 12px;text-align:center;\">$7$</td><td style=\"border:1px solid #888;padding:4px 12px;text-align:center;\">$10$</td></tr><tr><td style=\"border:1px solid #888;padding:4px 12px;text-align:center;\">$6$</td><td style=\"border:1px solid #888;padding:4px 12px;text-align:center;\">$9$</td><td style=\"border:1px solid #888;padding:4px 12px;text-align:center;\">$12$</td></tr><tr><td style=\"border:1px solid #888;padding:4px 12px;text-align:center;\">$8$</td><td style=\"border:1px solid #888;padding:4px 12px;text-align:center;\">$11$</td><td style=\"border:1px solid #888;padding:4px 12px;text-align:center;\">$?$</td></tr></table>",
    opt: ["$16$", "$14$", "$17$", "$15$", "$13$"],
    a: 1,
    pembahasan: "<b>Konsep Matematika Dasar:</b> Matriks $3 \\times 3$ dapat dibaca secara horizontal ($+ 3$ ke kanan) maupun vertikal ($+ 2$ ke bawah).<br><br><b>Cara Cepat SKD (< 10 detik):</b> Ke kanan selalu $+ 3$: $8 \\rightarrow 11 \\rightarrow \\mathbf{14}$ (atau ke bawah $+ 2$: $10 \\rightarrow 12 \\rightarrow \\mathbf{14}$).<br><br><b>Langkah Pengerjaan:</b> $11 + 3 = \\mathbf{14}$.<br><br><b>Pertimbangan Jika Soal Berubah Bentuk:</b> Cek pola diagonal juga jika pola baris dan kolom tampak berbeda."
  },
  { // No 53
    sub: "Numerik (Deret Angka)", sub2: "Pola Bilangan Tabel",
    q: "Perhatikan tabel. Berapakah jumlah nilai A dan B pada baris ke-$8 ?$<table style=\"border-collapse:collapse;margin:8px 0;\"><tr><th style=\"border:1px solid #888;padding:4px 12px;\">Baris</th><th style=\"border:1px solid #888;padding:4px 12px;\">Kolom A</th><th style=\"border:1px solid #888;padding:4px 12px;\">Kolom B</th></tr><tr><td style=\"border:1px solid #888;padding:4px 12px;text-align:center;\">$1$</td><td style=\"border:1px solid #888;padding:4px 12px;text-align:center;\">$3$</td><td style=\"border:1px solid #888;padding:4px 12px;text-align:center;\">$5$</td></tr><tr><td style=\"border:1px solid #888;padding:4px 12px;text-align:center;\">$2$</td><td style=\"border:1px solid #888;padding:4px 12px;text-align:center;\">$5$</td><td style=\"border:1px solid #888;padding:4px 12px;text-align:center;\">$9$</td></tr><tr><td style=\"border:1px solid #888;padding:4px 12px;text-align:center;\">$3$</td><td style=\"border:1px solid #888;padding:4px 12px;text-align:center;\">$7$</td><td style=\"border:1px solid #888;padding:4px 12px;text-align:center;\">$13$</td></tr><tr><td style=\"border:1px solid #888;padding:4px 12px;text-align:center;\">$4$</td><td style=\"border:1px solid #888;padding:4px 12px;text-align:center;\">$9$</td><td style=\"border:1px solid #888;padding:4px 12px;text-align:center;\">$17$</td></tr><tr><td style=\"border:1px solid #888;padding:4px 12px;text-align:center;\">$5$</td><td style=\"border:1px solid #888;padding:4px 12px;text-align:center;\">$11$</td><td style=\"border:1px solid #888;padding:4px 12px;text-align:center;\">$21$</td></tr></table>",
    opt: ["$52$", "$46$", "$48$", "$54$", "$50$"],
    a: 4,
    pembahasan: "<b>Konsep Matematika Dasar:</b> Gabungkan dua barisan aritmetika dengan menjumlahkan Kolom A dan Kolom B per baris.<br><br><b>Cara Cepat SKD (< 20 detik):</b> Jumlah $(A + B)$ Baris $1 = 3 + 5 = 8$; Baris $2 = 5 + 9 = 14$ (naik $+ 6$ tiap baris). Baris ke-$8 = 8 + (7 \\times 6) = 8 + 42 = \\mathbf{50}$.<br><br><b>Langkah Pengerjaan:</b> Kolom A $(+ 2)$: baris $8 = 3 + 7 (2) = 17$. Kolom B $(+ 4)$: baris $8 = 5 + 7 (4) = 33$. Jumlah = $17 + 33 = \\mathbf{50}$.<br><br><b>Pertimbangan Jika Soal Berubah Bentuk:</b> Jika ditanya <b>selisih</b> $(B - A)$ pada baris ke-8, selisihnya naik $+ 2$ tiap baris $(2, 4, 6, \\ldots)$, sehingga baris ke-8 bernilai 16."
  },
  { // No 54
    sub: "Numerik (Deret Angka)", sub2: "Matriks Deret",
    q: "Perhatikan Tabel Berikut!<table style=\"border-collapse:collapse;margin:8px 0;\"><tr><td style=\"border:1px solid #888;padding:4px 12px;text-align:center;\">$3$</td><td style=\"border:1px solid #888;padding:4px 12px;text-align:center;\">$5$</td><td style=\"border:1px solid #888;padding:4px 12px;text-align:center;\">$7$</td><td style=\"border:1px solid #888;padding:4px 12px;text-align:center;\">$9$</td></tr><tr><td style=\"border:1px solid #888;padding:4px 12px;text-align:center;\">$4$</td><td style=\"border:1px solid #888;padding:4px 12px;text-align:center;\">$6$</td><td style=\"border:1px solid #888;padding:4px 12px;text-align:center;\">$8$</td><td style=\"border:1px solid #888;padding:4px 12px;text-align:center;\">$10$</td></tr><tr><td style=\"border:1px solid #888;padding:4px 12px;text-align:center;\">$14$</td><td style=\"border:1px solid #888;padding:4px 12px;text-align:center;\">$22$</td><td style=\"border:1px solid #888;padding:4px 12px;text-align:center;\">$30$</td><td style=\"border:1px solid #888;padding:4px 12px;text-align:center;\">$?$</td></tr></table>Angka yang tepat untuk menggantikan tanda tanya $(?)$ adalah...",
    opt: ["$38$", "$42$", "$34$", "$36$", "$40$"],
    a: 0,
    pembahasan: "<b>Konsep Matematika Dasar:</b> Nilai baris ke-3 dibentuk dari operasi aritmetika baris ke-1 dan baris ke-2 pada kolom yang sama.<br><br><b>Cara Cepat SKD (< 20 detik):</b> Uji Kolom 1: $(3 \\times 4) + 2 = 14$. Uji Kolom 2: $(5 \\times 6) + 2 = 32 ?$ Tidak, coba $(3 + 4) \\times 2 = 14$; $(5 + 6) \\times 2 = 22$; $(7 + 8) \\times 2 = 30$. Cocok! Kolom $4 = (9 + 10) \\times 2 = \\mathbf{38}$.<br><br><b>Langkah Pengerjaan:</b> Pola: 2 $\\times$ (Baris 1 + Baris 2) = Baris $3 \\rightarrow 2 \\times (9 + 10) = 2 \\times 19 = \\mathbf{38}$.<br><br><b>Pertimbangan Jika Soal Berubah Bentuk:</b> Selain itu, Baris 3 juga membentuk deret $+ 8$ ke kanan $(14, 22, 30, 38)$, sehingga bisa dicek silang dari dua arah!"
  },
  { // No 55
    sub: "Numerik (Perbandingan Kuantitatif)", sub2: "",
    q: "Diketahui $P = \\dfrac{3}{4} + \\dfrac{1}{8}$ dan $Q = 0{,}9$. Hubungan yang benar adalah ....",
    opt: ["$P = 2 Q$", "$P < Q$", "$P = Q$", "$P > Q$", "$Q = 0$"],
    a: 1,
    pembahasan: "<b>Konsep Matematika Dasar:</b> Samakan seluruh bentuk pecahan ke desimal untuk membandingkan nilainya secara langsung.<br><br><b>Cara Cepat SKD (< 15 detik):</b> Ingat pecahan perdelapan: $\\dfrac{3}{4} = \\dfrac{6}{8}$, ditambah $\\dfrac{1}{8} = \\dfrac{7}{8} = \\mathbf{0{,}875}$. Karena $Q = 0{,}900$, maka $\\mathbf{P < Q}$.<br><br><b>Langkah Pengerjaan:</b> $P = \\dfrac{6}{8} + \\dfrac{1}{8} = \\dfrac{7}{8} = 0{,}875$. $Q = 0{,}9 \\rightarrow \\mathbf{P < Q}$.<br><br><b>Pertimbangan Jika Soal Berubah Bentuk:</b> Jika $Q = 0{,}875$, jawabannya menjadi $P = Q$; jika Q dinyatakan dalam persen $(87\\%)$, ubah ke desimal 0,87 terlebih dahulu."
  },
  { // No 56
    sub: "Numerik (Perbandingan Kuantitatif)", sub2: "",
    q: "Jika $a > b > 0$, diketahui $P = \\dfrac{a}{b}$ dan $Q = \\dfrac{a - b}{b}$. Pernyataan yang selalu benar adalah ....",
    opt: ["$P < Q$", "$P > Q$", "Tidak dapat ditentukan", "$P = Q + 2$", "$P = Q$"],
    a: 1,
    pembahasan: "<b>Konsep Matematika Dasar:</b> Sifat distributif pembagian pecahan: $\\dfrac{a - b}{b} = \\dfrac{a}{b} - \\dfrac{b}{b} = \\dfrac{a}{b} - 1$.<br><br><b>Cara Cepat SKD (< 10 detik):</b> Langsung pecah $Q = \\dfrac{a}{b} - 1 = P - 1$. Karena $P = Q + 1$, pasti $\\mathbf{P > Q}$ (<b>B</b>) tanpa perlu memasukkan angka apa pun.<br><br><b>Langkah Pengerjaan:</b> $P - Q = \\dfrac{a}{b} - \\left(\\dfrac{a}{b} - 1\\right) = + 1 > 0$, sehingga $\\mathbf{P > Q}$ berlaku untuk seluruh $a > b > 0$.<br><br><b>Pertimbangan Jika Soal Berubah Bentuk:</b> Waspadai jika tanda di tengah berubah menjadi $Q = \\dfrac{a + b}{b}$ (maka $Q = P + 1$, sehingga $P < Q$) atau jika $b < 0$ (tanda pertidaksamaan wajib diperhatikan)."
  },
  { // No 57
    sub: "Numerik (Perbandingan Kuantitatif)", sub2: "",
    q: "Diketahui $0 < x < 1, P = \\dfrac{1}{x}$, dan $Q = 1$. Hubungan yang selalu benar adalah ....",
    opt: ["$P = Q$", "$P = Q - 1$", "$P > Q$", "$P < Q$", "Tidak dapat ditentukan"],
    a: 2,
    pembahasan: "<b>Konsep Matematika Dasar:</b> Untuk setiap bilangan pecahan positif murni $0 < x < 1$, kebalikannya $\\dfrac{1}{x}$ selalu lebih besar daripada 1.<br><br><b>Cara Cepat SKD (< 10 detik):</b> Substitusi angka uji mudah $x = \\dfrac{1}{2} \\rightarrow P = \\dfrac{1}{\\dfrac{1}{2}} = 2, Q = 1$. Jelas $\\mathbf{P > Q}$ (<b>C</b>).<br><br><b>Langkah Pengerjaan:</b> Karena $x > 0$, kalikan pertidaksamaan $x < 1$ dengan $\\dfrac{1}{x}$ (tanda tidak berubah) $\\rightarrow$ $1 < \\dfrac{1}{x}$, artinya $\\mathbf{P > Q}$.<br><br><b>Pertimbangan Jika Soal Berubah Bentuk:</b> Jika domain diubah menjadi $x > 1$, hasilnya berbalik menjadi $P < Q$. Jika domain tidak dibatasi (x boleh negatif), jawabannya menjadi tidak dapat ditentukan."
  },
  { // No 58
    sub: "Numerik (Perbandingan Kuantitatif)", sub2: "",
    q: "Diketahui $P = \\dfrac{3}{5}$ dan $Q = 0{,}58$. Hubungan yang benar adalah ....",
    opt: ["$P = 2 Q$", "$P < Q$", "$Q = 2 P$", "$P > Q$", "$P = Q$"],
    a: 3,
    pembahasan: "<b>Konsep Matematika Dasar:</b> Bandingkan pecahan dan desimal dengan menyamakan ke desimal dua angka di belakang koma.<br><br><b>Cara Cepat SKD (< 10 detik):</b> $\\dfrac{3}{5} = \\dfrac{6}{10} = \\mathbf{0{,}60}$. Dibandingkan 0,58, jelas $\\mathbf{P > Q}$.<br><br><b>Langkah Pengerjaan:</b> $P = 0{,}60$; $Q = 0{,}58 \\rightarrow \\mathbf{P > Q}$.<br><br><b>Pertimbangan Jika Soal Berubah Bentuk:</b> Hafalkan kelipatan per-5 (0,2; 0,4; 0,6; 0,8) agar perbandingan selesai dalam hitungan detik."
  },
  { // No 59
    sub: "Numerik (Perbandingan Kuantitatif)", sub2: "",
    q: "Diketahui $x > 2, P = 2 x + 1, Q = x + 4$, dan $R = x - 2$. Pernyataan yang selalu benar adalah ....",
    opt: ["Urutan P dan Q selalu tetap", "R selalu lebih kecil daripada P dan Q", "P selalu sama dengan Q", "Q selalu lebih kecil daripada R", "P selalu lebih kecil daripada R"],
    a: 1,
    pembahasan: "<b>Konsep Matematika Dasar:</b> Untuk membandingkan tiga ekspresi aljabar pada suatu interval, cek tanda selisih berpasangan ($P - R, Q - R$, dan $P - Q$).<br><br><b>Cara Cepat SKD (< 20 detik):</b> Uji $x = 2{,}5$ $(P = 6, Q = 6{,}5, R = 0{,}5)$ dan $x = 5$ $(P = 11, Q = 9, R = 3)$. Urutan P dan Q bertukar, tetapi <b>R selalu paling kecil</b> (<b>B</b>).<br><br><b>Langkah Pengerjaan:</b> $Q - R = (x + 4) - (x - 2) = 6 > 0$ dan $P - R = (2 x + 1) - (x - 2) = x + 3 > 5 > 0$, sehingga $R < P$ dan $R < Q$ selalu benar. Sementara $P - Q = x - 3$ berubah tanda di $x = 3$.<br><br><b>Pertimbangan Jika Soal Berubah Bentuk:</b> Jika syarat diperketat menjadi $x > 3$, maka urutan lengkapnya terkunci pasti menjadi $P > Q > R$."
  },
  { // No 60
    sub: "Numerik (Perbandingan Kuantitatif)", sub2: "",
    q: "Diketahui $P = x + 2, Q = x + 1$, dan $R = x$ untuk suatu bilangan asli x. Pernyataan yang benar adalah ....",
    opt: ["$P = Q = R$", "$R > P > Q$", "$Q > P > R$", "$P < Q < R$", "$P > Q > R$"],
    a: 4,
    pembahasan: "<b>Konsep Matematika Dasar:</b> Jika tiga ekspresi memiliki variabel x yang sama dengan koefisien identik $(+ 1)$, urutannya ditentukan langsung oleh nilai konstantanya $(+ 2 > + 1 > 0)$.<br><br><b>Cara Cepat SKD (< 10 detik):</b> Coret x di ketiganya! Tersisa $P = 2, Q = 1, R = 0$ $\\rightarrow$ langsung $\\mathbf{P > Q > R}$ (<b>E</b>).<br><br><b>Langkah Pengerjaan:</b> Karena x adalah bilangan asli $(1, 2, 3, \\ldots), x + 2 > x + 1 > x$ selalu berlaku tanpa terkecuali.<br><br><b>Pertimbangan Jika Soal Berubah Bentuk:</b> Bila koefisien x berbeda (misal 2x vs x), kita tidak boleh sekadar mencoret x dan wajib mengecek nilai batas tanda x."
  },
  { // No 61
    sub: "Numerik (Perbandingan Kuantitatif)", sub2: "",
    q: "Diketahui $P = \\dfrac{5}{6}, Q = 0{,}82$, dan $R = \\dfrac{4}{5}$. Urutan dari terbesar ke terkecil adalah ....",
    opt: ["$Q > P > R$", "$R > P > Q$", "$P > Q > R$", "$Q > R > P$", "$P > R > Q$"],
    a: 2,
    pembahasan: "<b>Konsep Matematika Dasar:</b> Urutkan tiga bilangan berbeda bentuk dengan mengubah semuanya ke desimal tiga angka di belakang koma.<br><br><b>Cara Cepat SKD (< 15 detik):</b> $P = \\dfrac{5}{6}$ $\\approx$ $\\mathbf{0{,}833}$; Q = $\\mathbf{0{,}820}$; $R = \\dfrac{4}{5} = \\mathbf{0{,}800}$. Urutan terbesar ke terkecil: $\\mathbf{P > Q > R}$.<br><br><b>Langkah Pengerjaan:</b> $0{,}833 > 0{,}820 > 0{,}800 \\rightarrow \\mathbf{P > Q > R}$.<br><br><b>Pertimbangan Jika Soal Berubah Bentuk:</b> Perhatikan arah pengurutan yang diminta (\"terbesar ke terkecil\" vs \"terkecil ke terbesar\")."
  },
  { // No 62
    sub: "Numerik (Perbandingan Kuantitatif)", sub2: "",
    q: "Diketahui $x > 2, P = x^{2}$, dan $Q = 2 x$. Hubungan yang selalu benar adalah ....",
    opt: ["$P < Q$", "Hubungan berubah-ubah", "$P = 2 Q$", "$P > Q$", "$P = Q$"],
    a: 3,
    pembahasan: "<b>Konsep Matematika Dasar:</b> Selisih $P - Q = x^{2} - 2 x = x (x - 2)$ bernilai positif jika kedua faktor bertanda sama.<br><br><b>Cara Cepat SKD (< 10 detik):</b> Uji $x = 3 \\rightarrow P = 9, Q = 6$. Karena titik potong di $x = 0$ dan $x = 2$, untuk seluruh $x > 2$ pasti $\\mathbf{P > Q}$ (<b>D</b>).<br><br><b>Langkah Pengerjaan:</b> Untuk $x > 2$, berlaku $x > 0$ dan $x - 2 > 0$, sehingga $P - Q = x (x - 2) > 0 \\Rightarrow P > Q$.<br><br><b>Pertimbangan Jika Soal Berubah Bentuk:</b> Hati-hati bila domain berada di antara $0 < x < 2$ (misal $x = 1$), karena hasilnya berbalik menjadi $P < Q$."
  },
  { // No 63
    sub: "Numerik (Perbandingan Kuantitatif)", sub2: "",
    q: "Diketahui $x \\leq 3, P = 2 x + 1$, dan $Q = x + 4$. Pernyataan yang selalu benar adalah ....",
    opt: ["P selalu dua kali Q", "$P = Q$ untuk semua x", "$P < Q$", "$Q \\geq P$", "$P > Q$"],
    a: 3,
    pembahasan: "<b>Konsep Matematika Dasar:</b> Uji selisih $Q - P = (x + 4) - (2 x + 1) = 3 - x$. Untuk $x \\leq 3$, berlaku $3 - x \\geq 0$.<br><br><b>Cara Cepat SKD (< 15 detik):</b> Uji titik batas $x = 3 \\rightarrow P = 7, Q = 7$ (<b>sama!</b>) dan $x = 0 \\rightarrow P = 1, Q = 4$ $(Q > P)$. Gabungan keduanya adalah $\\mathbf{Q \\geq P}$ (<b>D</b>).<br><br><b>Langkah Pengerjaan:</b> $x \\leq 3 \\Rightarrow 3 - x \\geq 0 \\Rightarrow Q - P \\geq 0 \\Rightarrow Q \\geq P$. Opsi C $(P < Q)$ salah karena mengabaikan kemungkinan $x = 3$.<br><br><b>Pertimbangan Jika Soal Berubah Bentuk:</b> Selalu uji <b>titik batas</b> setiap kali soal memakai tanda $\\leq$ atau $\\geq$ agar tidak terjebak memilih < atau > murni."
  },
  { // No 64
    sub: "Numerik (Perbandingan Kuantitatif)", sub2: "",
    q: "Diketahui $P = 35\\% \\times 240$ dan $Q = 42\\% \\times 200$. Hubungan P dan Q adalah ....",
    opt: ["$P = 2 Q$", "$P < Q$", "$P = Q$", "$Q = 2 P$", "$P > Q$"],
    a: 2,
    pembahasan: "<b>Konsep Matematika Dasar:</b> Persentase dari bilangan: $a\\% \\times b = (a \\times b) \\div 100$.<br><br><b>Cara Cepat SKD (< 15 detik):</b> Cukup bandingkan perkalian angkanya tanpa menghitung persen: $P \\rightarrow 35 \\times 24 = (35 \\times 2) \\times 12 = \\mathbf{70 \\times 12}$ = 840; $Q \\rightarrow 42 \\times 20 = \\mathbf{840}$. Sama! Jadi $\\mathbf{P = Q}$.<br><br><b>Langkah Pengerjaan:</b> $P = 0{,}35 \\times 240 = 84$; $Q = 0{,}42 \\times 200 = 84 \\rightarrow \\mathbf{P = Q}$.<br><br><b>Pertimbangan Jika Soal Berubah Bentuk:</b> Trik membandingkan hasil kali pembilang $(a \\times b)$ tanpa dibagi 100 menghemat banyak waktu di soal persentase."
  },
  { // No 65
    sub: "Numerik (Perbandingan Kuantitatif)", sub2: "",
    q: "Diketahui $0 < x < 1, P = x^{2}$, dan $Q = x$. Hubungan yang selalu benar adalah ....",
    opt: ["$P = \\dfrac{1}{Q}$", "$P > Q$", "$P = Q$", "Hubungan tidak dapat ditentukan", "$P < Q$"],
    a: 4,
    pembahasan: "<b>Konsep Matematika Dasar:</b> Untuk pecahan positif murni $0 < x < 1$, menguadratkan bilangan akan memperkecil nilainya $(x^{2} < x)$.<br><br><b>Cara Cepat SKD (< 10 detik):</b> Substitusi $x = 0{,}5 \\rightarrow P = 0{,}25, Q = 0{,}5$. Langsung $\\mathbf{P < Q}$ (<b>E</b>).<br><br><b>Langkah Pengerjaan:</b> $P - Q = x^{2} - x = x (x - 1)$. Karena $x > 0$ dan $x - 1 < 0$, maka $P - Q < 0 \\Rightarrow P < Q$.<br><br><b>Pertimbangan Jika Soal Berubah Bentuk:</b> Jika $x > 1$ atau $x < 0$, maka $P > Q$; jika $x = 0$ atau $x = 1$, maka $P = Q$."
  },
  { // No 66
    sub: "Numerik (Perbandingan Kuantitatif)", sub2: "",
    q: "Diketahui $x \\geq 6, P = 2 x + 3$ dan $Q = 3 x - 1$. Hubungan yang selalu benar adalah ....",
    opt: ["$P > Q$", "$P = 2 Q$", "$P = Q$", "Hubungan tidak dapat ditentukan", "$P < Q$"],
    a: 4,
    pembahasan: "<b>Konsep Matematika Dasar:</b> Uji selisih $Q - P$ pada batas minimum $x \\geq 6$.<br><br><b>Cara Cepat SKD (< 15 detik):</b> $Q - P = (3 x - 1) - (2 x + 3) = \\mathbf{x - 4}$. Karena $x \\geq 6$, maka $x - 4 \\geq 2 > 0$, jadi $Q > P$ atau $\\mathbf{P < Q}$.<br><br><b>Langkah Pengerjaan:</b> Uji $x = 6$: $P = 15, Q = 17$ $(P < Q)$. Karena gradien Q (3) > gradien P (2), jaraknya makin lebar ke kanan $\\rightarrow$ $\\mathbf{P < Q}$.<br><br><b>Pertimbangan Jika Soal Berubah Bentuk:</b> Titik potong $P = Q$ terjadi saat $x = 4$. Jika batas x melewati 4 (misal $x \\geq 3$), hubungan menjadi tidak dapat ditentukan."
  },
  { // No 67
    sub: "Numerik (Perbandingan Kuantitatif)", sub2: "",
    q: "Diketahui $x < 3, P = x + 2$, dan $Q = 2 x - 1$. Hubungan yang selalu benar adalah ....",
    opt: ["$P = Q$", "$P > Q$", "$P = 2 Q$", "$P < Q$", "Tidak dapat ditentukan"],
    a: 1,
    pembahasan: "<b>Konsep Matematika Dasar:</b> Bandingkan selisih aljabar $P - Q = (x + 2) - (2 x - 1) = 3 - x$.<br><br><b>Cara Cepat SKD (< 10 detik):</b> Substitusi $x = 0 \\rightarrow P = 2, Q = - 1$. Cek titik batas $x = 3$ $(P = 5, Q = 5)$. Karena $x < 3$, pasti $\\mathbf{P > Q}$ (<b>B</b>).<br><br><b>Langkah Pengerjaan:</b> $x < 3 \\Rightarrow 3 - x > 0 \\Rightarrow P - Q > 0 \\Rightarrow P > Q$.<br><br><b>Pertimbangan Jika Soal Berubah Bentuk:</b> Bila soal menuliskan $x \\leq 3$, jawabannya bergeser menjadi $P \\geq Q$; bila tidak ada batas x, jawabannya menjadi tidak dapat ditentukan."
  },
  { // No 68
    sub: "Numerik (Perbandingan Kuantitatif)", sub2: "",
    q: "Diketahui $x > 3, P = 2 x + 6, Q = 3 x + 2$, dan $R = x + 9$. Pernyataan yang selalu benar adalah ....",
    opt: ["$Q = R$", "$P > R$", "$P > Q$", "$R > P$", "$Q > P$"],
    a: 1,
    pembahasan: "<b>Konsep Matematika Dasar:</b> Evaluasi selisih ketiga pasangan variabel pada domain $x > 3$ untuk melihat pasangan mana yang tandanya <b>konstan</b> (tidak pernah berubah).<br><br><b>Cara Cepat SKD (< 20 detik):</b> Uji $x = 3{,}1$ ($P = 12{,}2$; $Q = 11{,}3$; $R = 12{,}1$) dan $x = 5$ ($P = 16$; $Q = 17$; $R = 14$). Hanya $\\mathbf{P > R}$ yang tetap bertahan di kedua uji! (<b>B</b>).<br><br><b>Langkah Pengerjaan:</b> $P - R = (2 x + 6) - (x + 9) = x - 3 > 0$ untuk seluruh $x > 3$. Pasangan $P - Q = 4 - x$ berubah tanda di $x = 4$, dan $Q - R = 2 x - 7$ berubah tanda di $x = 3{,}5$.<br><br><b>Pertimbangan Jika Soal Berubah Bentuk:</b> Gunakan minimal <b>dua titik uji</b> (dekat batas domain dan angka lebih besar) agar tidak tertipu satu titik substitusi."
  },
  { // No 69
    sub: "Numerik (Perbandingan Kuantitatif)", sub2: "",
    q: "Diketahui $x = 4, P = \\dfrac{5}{x + 1}$ dan $Q = 1$. Hubungan yang benar adalah ....",
    opt: ["$P = Q$", "$P = 5 Q$", "$P > Q$", "Tidak dapat ditentukan", "$P < Q$"],
    a: 0,
    pembahasan: "<b>Konsep Matematika Dasar:</b> Substitusi langsung nilai x yang sudah ditetapkan.<br><br><b>Cara Cepat SKD (< 10 detik):</b> Masukkan $x = 4$: $P = \\dfrac{5}{4 + 1} = \\dfrac{5}{5} = \\mathbf{1}$. Karena $Q = 1$, maka $\\mathbf{P = Q}$.<br><br><b>Langkah Pengerjaan:</b> $P = \\dfrac{5}{5} = 1$; $Q = 1 \\rightarrow \\mathbf{P = Q}$.<br><br><b>Pertimbangan Jika Soal Berubah Bentuk:</b> Jika diketahui $x > 4$, penyebut makin besar sehingga $P < 1$ $(P < Q)$."
  },
  { // No 70
    sub: "Numerik (Perbandingan Kuantitatif)", sub2: "",
    q: "Diketahui $x < 2, P = 2 x + 1$, dan $Q = x + 3$. Hubungan yang selalu benar adalah ....",
    opt: ["$P < Q$", "$P = Q$", "$P = 2 Q$", "$P > Q$", "$Q < 0$"],
    a: 0,
    pembahasan: "<b>Konsep Matematika Dasar:</b> Tinjau selisih $P - Q = (2 x + 1) - (x + 3) = x - 2$.<br><br><b>Cara Cepat SKD (< 10 detik):</b> Substitusi $x = 0 \\rightarrow P = 1, Q = 3$. Karena $x < 2, P - Q$ selalu negatif $\\rightarrow$ $\\mathbf{P < Q}$ (<b>A</b>).<br><br><b>Langkah Pengerjaan:</b> $x < 2 \\Rightarrow x - 2 < 0 \\Rightarrow P - Q < 0 \\Rightarrow P < Q$.<br><br><b>Pertimbangan Jika Soal Berubah Bentuk:</b> Opsi $Q < 0$ (E) hanya benar jika $x < - 3$, bukan untuk seluruh $x < 2$—waspadai opsi yang hanya berlaku pada sebagian domain."
  },
  { // No 71
    sub: "Numerik (Perbandingan Kuantitatif)", sub2: "",
    q: "Untuk sembarang bilangan real y, diketahui $P = y - 2$ dan $Q = y + 1$. Hubungan yang selalu benar adalah ....",
    opt: ["$P < Q$", "$P > Q$", "$P = Q$", "$P = 2 Q$", "Tidak dapat ditentukan"],
    a: 0,
    pembahasan: "<b>Konsep Matematika Dasar:</b> Untuk sembarang bilangan real y, variabel yang sama di kedua sisi dapat dicoret sehingga tersisa perbandingan konstanta $(- 2 < + 1)$.<br><br><b>Cara Cepat SKD (< 10 detik):</b> Coret $y \\rightarrow P = - 2, Q = + 1$ $\\rightarrow$ langsung $\\mathbf{P < Q}$ (<b>A</b>).<br><br><b>Langkah Pengerjaan:</b> $P - Q = (y - 2) - (y + 1) = - 3 < 0$ untuk seluruh $y \\in \\mathbb{R}$, tanpa bergantung apakah y positif, nol, atau negatif.<br><br><b>Pertimbangan Jika Soal Berubah Bentuk:</b> Jika konstanta berubah tanda akibat perkalian negatif (misal $- y$ vs y), tanda y wajib dicek terlebih dahulu."
  },
  { // No 72
    sub: "Numerik (Perbandingan Kuantitatif)", sub2: "",
    q: "Untuk sembarang bilangan real x, $P = x^{2}$ dan $Q = x$. Hubungan P dan Q adalah ....",
    opt: ["P selalu sama", "P selalu dua kali Q", "Hubungan tidak dapat ditentukan", "P selalu lebih kecil", "P selalu lebih besar"],
    a: 2,
    pembahasan: "<b>Konsep Matematika Dasar:</b> Tanpa batasan nilai x, perbandingan $x^{2}$ dan x berubah tanda tergantung letak x.<br><br><b>Cara Cepat SKD (< 15 detik):</b> Uji dua angka: $x = 2 \\rightarrow P = 4 > Q = 2$. Uji $x = \\dfrac{1}{2} \\rightarrow P = \\dfrac{1}{4} < Q = \\dfrac{1}{2}$. Hasil berlawanan $\\rightarrow$ <b>Hubungan tidak dapat ditentukan</b>.<br><br><b>Langkah Pengerjaan:</b> Untuk $x > 1$ atau $x < 0$ berlaku $P > Q$; untuk $0 < x < 1$ berlaku $P < Q$; untuk $x = 0$ atau 1 berlaku $P = Q$.<br><br><b>Pertimbangan Jika Soal Berubah Bentuk:</b> Selalu uji $x = 2$ dan $x = \\dfrac{1}{2}$ (serta $x = - 1$ jika perlu) untuk soal \"sembarang bilangan real\"."
  },
  { // No 73
    sub: "Numerik (Perbandingan Kuantitatif)", sub2: "Kecukupan Data",
    q: "Tentukan nilai x.<br>(1) $2 x + 3 y = 18$<br>(2) $x - y = 2$<br>Informasi yang cukup untuk menentukan x adalah ..",
    opt: ["Kedua pernyataan bersama-sama cukup, tetapi masing-masing saja tidak cukup", "Pernyataan ($2$) saja cukup, ($1$) saja tidak cukup", "Masing-masing pernyataan saja sudah cukup", "Kedua pernyataan bersama-sama tidak cukup", "Pernyataan ($1$) saja cukup, ($2$) saja tidak cukup"],
    a: 0,
    pembahasan: "<b>Konsep Matematika Dasar:</b> Sistem Persamaan Linier Dua Variabel (SPLDV) membutuhkan dua persamaan yang tidak sejajar/tidak kelipatan untuk menentukan nilai x dan y secara tunggal.<br><br><b>Cara Cepat SKD (< 20 detik):</b> (1) punya 2 variabel (tidak cukup). (2) punya 2 variabel (tidak cukup). Karena bukan kelipatan satu sama lain, digabung pasti bisa diselesaikan (<b>A</b>).<br><br><b>Langkah Pengerjaan:</b> Dari (2): $x = y + 2$. Substitusi ke (1): $2 (y + 2) + 3 y = 18 \\rightarrow 5 y = 14 \\rightarrow y = 2{,}8$ dan $x = 4{,}8$. Kedua pernyataan bersama-sama cukup (<b>A</b>).<br><br><b>Pertimbangan Jika Soal Berubah Bentuk:</b> Perhatikan urutan opsi pada soal Kecukupan Data karena posisi huruf opsi A–E di tiap soal bisa diacak! Selalu baca isi kalimat opsinya."
  },
  { // No 74
    sub: "Numerik (Perbandingan Kuantitatif)", sub2: "Kecukupan Data",
    q: "Apakah jumlah panjang dua pita sekurang-kurangnya 50 meter$?$<br>(1) Pita pertama panjangnya 30 meter.<br>(2) Pita kedua panjangnya 25 meter.<br>Informasi yang cukup untuk menjawab pertanyaan adalah ....",
    opt: ["Pernyataan ($2$) saja cukup, ($1$) saja tidak cukup", "Kedua pernyataan bersama-sama cukup, tetapi masing-masing saja tidak cukup", "Kedua pernyataan bersama-sama tidak cukup", "Pernyataan ($1$) saja cukup, ($2$) saja tidak cukup", "Masing-masing pernyataan saja sudah cukup"],
    a: 1,
    pembahasan: "<b>Konsep Matematika Dasar:</b> Pertanyaan \"Apakah ... sekurang-kurangnya $50 ?$\" $(\\geq 50)$ membutuhkan panjang kedua pita (atau batas minimum jumlahnya).<br><br><b>Cara Cepat SKD (< 15 detik):</b> (1) hanya tahu pita pertama 30 m (tidak cukup). (2) hanya tahu pita kedua 25 m (tidak cukup). Digabung: $30 + 25 = 55 m \\geq 50 m$ (pasti Ya!). Jawaban <b>B</b> (Kedua pernyataan bersama-sama cukup).<br><br><b>Langkah Pengerjaan:</b> $30 + 25 = 55 \\geq 50$ $\\rightarrow$ <b>B</b>.<br><br><b>Pertimbangan Jika Soal Berubah Bentuk:</b> Jika pita pertama saja sudah 55 m, maka pernyataan (1) saja sudah cukup tanpa perlu tahu panjang pita kedua!"
  },
  { // No 75
    sub: "Numerik (Perbandingan Kuantitatif)", sub2: "Kecukupan Data",
    q: "Berapakah jumlah seluruh peserta dalam suatu kegiatan$?$<br>(1) Sebanyak $60\\%$ peserta adalah perempuan dan jumlah perempuan 30 orang.<br>(2) Jumlah peserta laki-laki 20 orang.",
    opt: ["Pernyataan ($1$) saja cukup, tetapi pernyataan ($2$) saja tidak cukup.", "Pernyataan ($2$) saja cukup, tetapi pernyataan ($1$) saja tidak cukup.", "Kedua pernyataan bersama-sama cukup, tetapi masing-masing pernyataan saja tidak cukup.", "Masing-masing pernyataan ($1$) maupun ($2$) saja sudah cukup.", "Kedua pernyataan, baik sendiri-sendiri maupun bersama-sama, tidak cukup."],
    a: 0,
    pembahasan: "<b>Konsep Matematika Dasar:</b> Persentase bagian dan nilai bagiannya sudah cukup untuk mencari total keseluruhan $(100\\%)$.<br><br><b>Cara Cepat SKD (< 15 detik):</b> Dari (1): $60\\% = 30$ orang $\\rightarrow$ total = $30 \\div 0{,}6$ = <b>50 orang</b> (cukup!). Dari (2): hanya tahu laki-laki 20 orang tanpa persentase atau jumlah perempuan (tidak cukup). Jawaban <b>A</b>.<br><br><b>Langkah Pengerjaan:</b> (1) saja menghasilkan 50 peserta. (2) saja tidak cukup. Maka pernyataan (1) saja cukup (<b>A</b>).<br><br><b>Pertimbangan Jika Soal Berubah Bentuk:</b> Jika pernyataan (2) berbunyi \"$40\\%$ peserta adalah laki-laki dan jumlahnya 20 orang\", barulah masing-masing pernyataan saja sudah cukup."
  },
  { // No 76
    sub: "Numerik (Soal Cerita)", sub2: "",
    q: "Pekerja A dapat menyelesaikan suatu pekerjaan dalam 10 hari, sedangkan pekerja B dalam 15 hari. Jika bekerja bersama dengan laju tetap, pekerjaan selesai dalam ....",
    opt: ["$5$ hari", "$8$ hari", "$6$ hari", "$9$ hari", "$7$ hari"],
    a: 2,
    pembahasan: "<b>Konsep Matematika Dasar:</b> Kerja bersama menjumlahkan laju kerja per hari: $\\dfrac{1}{T} = \\dfrac{1}{A} + \\dfrac{1}{B}$.<br><br><b>Cara Cepat SKD (< 15 detik):</b> Rumus dua orang: $(A \\times B) \\div (A + B) = (10 \\times 15) \\div (10 + 15) = 150 \\div 25$ = <b>6 hari</b>.<br><br><b>Langkah Pengerjaan:</b> $\\dfrac{1}{T} = \\dfrac{1}{10} + \\dfrac{1}{15} = \\dfrac{3}{30} + \\dfrac{2}{30} = \\dfrac{5}{30} = \\dfrac{1}{6} \\rightarrow T$ = <b>6 hari</b>.<br><br><b>Pertimbangan Jika Soal Berubah Bentuk:</b> Jika ada 3 pekerja (A, B, C), gunakan KPK waktu ketiganya untuk menjumlahkan laju kerja harian."
  },
  { // No 77
    sub: "Numerik (Soal Cerita)", sub2: "",
    q: "Lima pekerja bekerja 8 jam per hari dan menyelesaikan pekerjaan dalam 12 hari. Jika 8 pekerja bekerja 6 jam per hari dengan produktivitas sama, pekerjaan selesai dalam ....",
    opt: ["$9$ hari", "$11$ hari", "$12$ hari", "$8$ hari", "$10$ hari"],
    a: 4,
    pembahasan: "<b>Konsep Matematika Dasar:</b> Total beban kerja (orang $\\times$ jam/hari $\\times$ hari) bernilai konstan.<br><br><b>Cara Cepat SKD (< 20 detik):</b> Beban = $5 \\times 8 \\times 12 = 480$ jam-orang. Baru = $8 \\times 6 = 48$ jam-orang/hari. Waktu = $480 \\div 48$ = <b>10 hari</b>.<br><br><b>Langkah Pengerjaan:</b> $H_{2} = (5 \\times 8 \\times 12) \\div (8 \\times 6) = 480 \\div 48$ = <b>10 hari</b>.<br><br><b>Pertimbangan Jika Soal Berubah Bentuk:</b> Jika produktivitas pekerja baru berbeda (misal 2 kali lipat), kalikan pekerja baru dengan faktor produktivitasnya."
  },
  { // No 78
    sub: "Numerik (Soal Cerita)", sub2: "",
    q: "Usia seorang ayah tiga kali usia anaknya. Jika jumlah usia mereka 48 tahun, usia anak adalah ....",
    opt: ["$18$ tahun", "$10$ tahun", "$16$ tahun", "$12$ tahun", "$14$ tahun"],
    a: 3,
    pembahasan: "<b>Konsep Matematika Dasar:</b> Perbandingan usia Ayah : Anak = $3 : 1$. Jumlah bagian = $3 + 1 = 4$ bagian.<br><br><b>Cara Cepat SKD (< 10 detik):</b> 4 bagian = 48 tahun $\\rightarrow$ usia anak (1 bagian) = $48 \\div 4$ = <b>12 tahun</b>.<br><br><b>Langkah Pengerjaan:</b> $3 x + x = 48 \\rightarrow 4 x = 48 \\rightarrow x$ = <b>12 tahun</b>.<br><br><b>Pertimbangan Jika Soal Berubah Bentuk:</b> Jika yang diketahui <b>selisih</b> usia mereka (misal 24 tahun), pembaginya adalah selisih rasio ($3 - 1 = 2$ bagian)."
  },
  { // No 79
    sub: "Numerik (Soal Cerita)", sub2: "",
    q: "Sebuah kendaraan menempuh 100 km dalam 2 jam pertama dan 120 km dalam 2 jam berikutnya. Kecepatan rata-ratanya adalah ....",
    opt: ["$50$ km/jam", "$55$ km/jam", "$65$ km/jam", "$60$ km/jam", "$52{,}5$ km/jam"],
    a: 1,
    pembahasan: "<b>Konsep Matematika Dasar:</b> Kecepatan rata-rata = Total jarak tempuh $\\div$ Total waktu tempuh.<br><br><b>Cara Cepat SKD (< 15 detik):</b> Total jarak = $100 + 120 = 220$ km. Total waktu = $2 + 2 = 4$ jam. Kecepatan = $220 \\div 4$ = <b>55 km/jam</b>.<br><br><b>Langkah Pengerjaan:</b> V_rata = $(100 + 120) \\div (2 + 2) = 220 \\div 4$ = <b>55 km/jam</b>.<br><br><b>Pertimbangan Jika Soal Berubah Bentuk:</b> Jika waktu pada segmen pertama dan kedua berbeda (misal 2 jam dan 3 jam), jangan pernah merata-ratakan kecepatan langsung; wajib pakai Total Jarak $\\div$ Total Waktu."
  },
  { // No 80
    sub: "Numerik (Soal Cerita)", sub2: "",
    q: "Perbandingan $A : B = 4 : 5$. Jika jumlah A dan B adalah 81, nilai A adalah ....",
    opt: ["$45$", "$48$", "$40$", "$32$", "$36$"],
    a: 4,
    pembahasan: "<b>Konsep Matematika Dasar:</b> Nilai bagian = (Rasio yang dicari $\\div$ Jumlah rasio) $\\times$ Total nilai.<br><br><b>Cara Cepat SKD (< 15 detik):</b> Total rasio = $4 + 5 = 9$ bagian = $81 \\rightarrow 1$ bagian = 9. Nilai $A = 4 \\times 9 = \\mathbf{36}$.<br><br><b>Langkah Pengerjaan:</b> $A = \\left(\\dfrac{4}{9}\\right) \\times 81 = 4 \\times 9 = \\mathbf{36}$.<br><br><b>Pertimbangan Jika Soal Berubah Bentuk:</b> Jika ditanya selisih A dan B, cukup kalikan $(5 - 4) \\times 9 = 9$."
  },
  { // No 81
    sub: "Numerik (Soal Cerita)", sub2: "",
    q: "Sebuah pekerjaan dapat diselesaikan oleh 6 orang dalam 18 hari. Setelah bekerja selama 6 hari, dua orang berhenti. Jika kemampuan setiap pekerja sama, berapa hari tambahan yang diperlukan oleh empat orang yang tersisa untuk menyelesaikan pekerjaan$?$",
    opt: ["$24$ hari", "$20$ hari", "$15$ hari", "$18$ hari", "$12$ hari"],
    a: 3,
    pembahasan: "<b>Konsep Matematika Dasar:</b> Sisa beban kerja (pekerja $\\times$ sisa hari rencana) harus diselesaikan oleh jumlah pekerja yang tersisa.<br><br><b>Cara Cepat SKD (< 20 detik):</b> Sisa rencana = $18 - 6 = 12$ hari untuk 6 orang (= 72 orang-hari). Sisa pekerja = $6 - 2 = 4$ orang. Waktu = $72 \\div 4$ = <b>18 hari</b>.<br><br><b>Langkah Pengerjaan:</b> H_sisa = $(6 \\times 12) \\div 4 = 72 \\div 4$ = <b>18 hari</b>.<br><br><b>Pertimbangan Jika Soal Berubah Bentuk:</b> Perhatikan apakah soal menanyakan total hari seluruhnya ($6 + 18 = 24$ hari) atau <b>hari sisa/tambahan</b> (18 hari)."
  },
  { // No 82
    sub: "Numerik (Soal Cerita)", sub2: "",
    q: "Perbandingan $\\dfrac{2}{3} : \\dfrac{4}{9}$ dalam bentuk bilangan bulat paling sederhana adalah ....",
    opt: ["$2 : 3$", "$4 : 3$", "$3 : 2$", "$6 : 5$", "$1 : 2$"],
    a: 2,
    pembahasan: "<b>Konsep Matematika Dasar:</b> Menyederhanakan perbandingan pecahan dilakukan dengan mengalikan kedua ruas dengan KPK penyebutnya.<br><br><b>Cara Cepat SKD (< 10 detik):</b> Kalikan silang atau kali 9: $\\left(\\dfrac{2}{3} \\times 9\\right) : \\left(\\dfrac{4}{9} \\times 9\\right) = 6 : 4 = \\mathbf{3 : 2}$.<br><br><b>Langkah Pengerjaan:</b> $\\left(\\dfrac{2}{3}\\right) \\div \\left(\\dfrac{4}{9}\\right) = \\dfrac{2}{3} \\times \\dfrac{9}{4} = \\dfrac{18}{12} = \\dfrac{3}{2} = \\mathbf{3 : 2}$.<br><br><b>Pertimbangan Jika Soal Berubah Bentuk:</b> Pastikan urutan rasio tetap sama ($A : B$, jangan terbalik menjadi $2 : 3$)."
  },
  { // No 83
    sub: "Numerik (Soal Cerita)", sub2: "",
    q: "Sebuah mobil menempuh jarak 180 km dengan kecepatan 60 km/jam. Jika jarak yang sama ditempuh dengan kecepatan 72 km/jam, waktu yang diperlukan adalah ....",
    opt: ["$2{,}5$ jam", "$2{,}25$ jam", "$2$ jam", "$2{,}75$ jam", "$3$ jam"],
    a: 0,
    pembahasan: "<b>Konsep Matematika Dasar:</b> Waktu = Jarak $\\div$ Kecepatan (perbandingan berbalik nilai antara kecepatan dan waktu untuk jarak tetap).<br><br><b>Cara Cepat SKD (< 15 detik):</b> Langsung bagi: $180 \\div 72 = (180 \\div 36) \\div (72 \\div 36) = 5 \\div 2$ = <b>2,5 jam</b>.<br><br><b>Langkah Pengerjaan:</b> $t = 180 \\div 72$ = <b>2,5 jam</b> (kecepatan awal 60 km/jam tidak diperlukan karena jarak 180 km sudah diketahui).<br><br><b>Pertimbangan Jika Soal Berubah Bentuk:</b> Jika jarak 180 km tidak disebut dan hanya diketahui waktu awal 3 jam pada 60 km/jam, cari dulu jaraknya ($3 \\times 60 = 180$ km)."
  },
  { // No 84
    sub: "Numerik (Soal Cerita)", sub2: "",
    q: "Empat mesin menghasilkan 240 unit barang dalam 6 jam. Jika kemampuan setiap mesin sama, enam mesin yang bekerja selama 5 jam menghasilkan ....",
    opt: ["$280$ unit", "$300$ unit", "$250$ unit", "$320$ unit", "$270$ unit"],
    a: 1,
    pembahasan: "<b>Konsep Matematika Dasar:</b> Hasil produksi berbanding lurus (senilai) dengan jumlah mesin dan lama waktu operasi.<br><br><b>Cara Cepat SKD (< 20 detik):</b> Laju 1 mesin per jam = $240 \\div (4 \\times 6) = 240 \\div 24$ = <b>10 unit/mesin/jam</b>. Maka 6 mesin $\\times$ 5 jam $\\times$ 10 = <b>300 unit</b>.<br><br><b>Langkah Pengerjaan:</b> Hasil = $240 \\times \\left(\\dfrac{6}{4}\\right) \\times \\left(\\dfrac{5}{6}\\right) = 240 \\times \\left(\\dfrac{5}{4}\\right)$ = <b>300 unit</b>.<br><br><b>Pertimbangan Jika Soal Berubah Bentuk:</b> Jika target unit tetap dan jumlah mesin bertambah, gunakan perbandingan berbalik nilai untuk mencari waktu."
  },
  { // No 85
    sub: "Numerik (Soal Cerita)", sub2: "",
    q: "Kereta sepanjang 120 meter melewati sebuah tiang dalam 6 detik. Kecepatan kereta adalah ....",
    opt: ["$72$ km/jam", "$60$ km/jam", "$70$ km/jam", "$66$ km/jam", "$80$ km/jam"],
    a: 0,
    pembahasan: "<b>Konsep Matematika Dasar:</b> Kereta melewati tiang menempuh jarak sepanjang badan kereta itu sendiri; konversi 1 m/detik = 3,6 km/jam.<br><br><b>Cara Cepat SKD (< 15 detik):</b> Kecepatan = $120 m \\div 6$ detik = <b>20 m/detik</b>. Kalikan 3,6 untuk ke km/jam: $20 \\times 3{,}6$ = <b>72 km/jam</b>.<br><br><b>Langkah Pengerjaan:</b> $V = (120 \\div 6) \\times 3{,}6 = 20 \\times 3{,}6$ = <b>72 km/jam</b>.<br><br><b>Pertimbangan Jika Soal Berubah Bentuk:</b> Jika kereta melewati <b>jembatan/terowongan</b> sepanjang L, maka jarak tempuh total adalah (Panjang Kereta + Panjang Jembatan)."
  },
  { // No 86
    sub: "Numerik (Soal Cerita)", sub2: "",
    q: "Dana Rp500 juta dibagikan kepada tiga pihak dengan rasio $2 : 3 : 5$. Bagian pihak kedua adalah ....",
    opt: ["Rp175 juta", "Rp200 juta", "Rp150 juta", "Rp125 juta", "Rp100 juta"],
    a: 2,
    pembahasan: "<b>Konsep Matematika Dasar:</b> Nilai bagian = (Rasio pihak $\\div$ Total rasio) $\\times$ Total dana.<br><br><b>Cara Cepat SKD (< 15 detik):</b> Total rasio = $2 + 3 + 5 = 10$ bagian = $\\text{Rp}500 \\rightarrow 1$ bagian = Rp50 juta. Pihak kedua = $3 \\times 50$ juta = <b>Rp150 juta</b>.<br><br><b>Langkah Pengerjaan:</b> Bagian ke-$2 = \\left(\\dfrac{3}{10}\\right) \\times \\text{Rp}500$ juta = <b>Rp150 juta</b>.<br><br><b>Pertimbangan Jika Soal Berubah Bentuk:</b> Jika ditanya selisih pihak ketiga dan pertama, hitung $(5 - 2) \\times 50\\text{juta} = \\text{Rp}150$ juta."
  },
  { // No 87
    sub: "Numerik (Soal Cerita)", sub2: "",
    q: "Harga 3 kg beras adalah Rp54.000. Dengan harga per kilogram tetap, harga 7,5 kg beras adalah...",
    opt: ["Rp135.000", "Rp140.000", "Rp130.000", "Rp126.000", "Rp120.000"],
    a: 0,
    pembahasan: "<b>Konsep Matematika Dasar:</b> Perbandingan senilai: harga berbanding lurus dengan berat barang.<br><br><b>Cara Cepat SKD (< 15 detik):</b> Harga per kg = $54.000 \\div 3 = \\text{Rp}18.000$. Untuk 7,5 kg: $(7 \\times 18.000) + (0{,}5 \\times 18.000) = 126.000 + 9.000 = \\mathbf{Rp135.000}$.<br><br><b>Langkah Pengerjaan:</b> $(7{,}5 \\div 3) \\times \\text{Rp}54.000 = 2{,}5 \\times \\text{Rp}54.000 = \\mathbf{Rp135.000}$.<br><br><b>Pertimbangan Jika Soal Berubah Bentuk:</b> Bisa juga memakai kelipatan 1,5 kg $(= \\text{Rp}27.000)$: 7,5 kg = $5 \\times \\text{Rp}27.000 = \\text{Rp}135.000$."
  },
  { // No 88
    sub: "Numerik (Soal Cerita)", sub2: "",
    q: "Sebuah kendaraan bergerak dengan kecepatan 72 km/jam selama 25 menit. Jarak yang ditempuh adalah ....",
    opt: ["$32$ km", "$30$ km", "$27$ km", "$24$ km", "$36$ km"],
    a: 1,
    pembahasan: "<b>Konsep Matematika Dasar:</b> Jarak = Kecepatan $\\times$ Waktu (samakan satuan waktu ke jam).<br><br><b>Cara Cepat SKD (< 15 detik):</b> 25 menit = $\\dfrac{25}{60}$ jam = $\\dfrac{5}{12}$ jam. Jarak = $72 \\times \\left(\\dfrac{5}{12}\\right) = 6 \\times 5$ = <b>30 km</b>.<br><br><b>Langkah Pengerjaan:</b> Jarak = 72 km/jam $\\times$ ($\\dfrac{25}{60}$ jam) = $6 \\times 5$ = <b>30 km</b>.<br><br><b>Pertimbangan Jika Soal Berubah Bentuk:</b> Hafalkan pecahan jam: 15 mnt = $\\dfrac{1}{4}$ jam, 20 mnt = $\\dfrac{1}{3}$ jam, 25 mnt = $\\dfrac{5}{12}$ jam, 45 mnt = $\\dfrac{3}{4}$ jam."
  },
  { // No 89
    sub: "Numerik (Soal Cerita)", sub2: "",
    q: "Sebanyak 12 pekerja menyelesaikan pekerjaan dalam 15 hari. Jika kemampuan setiap pekerja sama dan jumlah pekerjaan tetap, waktu yang diperlukan oleh 20 pekerja adalah ....",
    opt: ["$12$ hari", "$15$ hari", "$8$ hari", "$9$ hari", "$10$ hari"],
    a: 3,
    pembahasan: "<b>Konsep Matematika Dasar:</b> Perbandingan berbalik nilai: $\\text{Pekerja}_{1} \\times \\text{Hari}_{1} = \\text{Pekerja}_{2} \\times \\text{Hari}_{2}$.<br><br><b>Cara Cepat SKD (< 15 detik):</b> $12 \\times 15 = 180$ orang-hari. Untuk 20 pekerja: $180 \\div 20$ = <b>9 hari</b>.<br><br><b>Langkah Pengerjaan:</b> $H_{2} = (12 \\times 15) \\div 20 = 180 \\div 20$ = <b>9 hari</b>.<br><br><b>Pertimbangan Jika Soal Berubah Bentuk:</b> Jika 20 pekerja hanya bekerja setengah hari setiap harinya, waktu yang dibutuhkan menjadi $2 \\times 9 = 18$ hari."
  },
  { // No 90
    sub: "Numerik (Soal Cerita)", sub2: "",
    q: "Perbandingan usia Ani dan Budi adalah $4 : 5$. Jika jumlah usia mereka 45 tahun, usia Ani adalah ....",
    opt: ["$25$ tahun", "$22$ tahun", "$20$ tahun", "$24$ tahun", "$18$ tahun"],
    a: 2,
    pembahasan: "<b>Konsep Matematika Dasar:</b> Pembagian proporsional berdasarkan jumlah rasio.<br><br><b>Cara Cepat SKD (< 10 detik):</b> Total rasio = $4 + 5 = 9$ bagian = 45 tahun $\\rightarrow$ 1 bagian = 5 tahun. Usia Ani = $4 \\times 5$ = <b>20 tahun</b>.<br><br><b>Langkah Pengerjaan:</b> Usia Ani = $\\left(\\dfrac{4}{9}\\right) \\times 45$ = <b>20 tahun</b>.<br><br><b>Pertimbangan Jika Soal Berubah Bentuk:</b> Jika ditanya usia Ani <b>5 tahun yang akan datang</b>, tambahkan $5 \\rightarrow 20 + 5 = 25$ tahun."
  },
  { // No 91
    sub: "Numerik (Soal Cerita)", sub2: "",
    q: "Delapan pekerja menghasilkan 120 produk dalam 5 hari. Dengan produktivitas yang sama, 12 pekerja dalam 8 hari akan menghasilkan ....",
    opt: ["$216$ produk", "$288$ produk", "$240$ produk", "$300$ produk", "$264$ produk"],
    a: 1,
    pembahasan: "<b>Konsep Matematika Dasar:</b> Hasil produksi berbanding senilai dengan jumlah pekerja dan lama hari kerja.<br><br><b>Cara Cepat SKD (< 20 detik):</b> Laju 1 orang per hari = $120 \\div (8 \\times 5) = 120 \\div 40$ = <b>3 produk/orang/hari</b>. Maka $12 \\times 8 \\times 3 = 96 \\times 3$ = <b>288 produk</b>.<br><br><b>Langkah Pengerjaan:</b> Produk = $120 \\times \\left(\\dfrac{12}{8}\\right) \\times \\left(\\dfrac{8}{5}\\right) = 24 \\times 12$ = <b>288 produk</b>.<br><br><b>Pertimbangan Jika Soal Berubah Bentuk:</b> Coret angka yang sama di pembilang dan penyebut (8 dan 8 saling mencoret) agar tidak perlu menghitung perkalian besar."
  },
  { // No 92
    sub: "Numerik (Soal Cerita)", sub2: "",
    q: "Seorang pengemudi menempuh perjalanan antarkota sejauh 135 km. Ia berangkat pukul 08.20 dan berkendara dengan kecepatan rata-rata 60 km/jam. Di tengah perjalanan, ia berhenti untuk mengisi bahan bakar selama 15 menit sebelum melanjutkan perjalanan hingga tiba di kota tujuan. Waktu tiba di kota tujuan adalah ....",
    opt: ["11.00", "10.25", "10.35", "10.45", "10.50"],
    a: 4,
    pembahasan: "<b>Konsep Matematika Dasar:</b> Waktu tempuh $t = s \\div v$, lalu waktu tiba akhir = waktu berangkat + waktu tempuh berkendara + total waktu jeda/istirahat di perjalanan.<br><br><b>Cara Cepat SKD (< 20 detik):</b> $135 \\div 60 = 2$ jam 15 menit (ingat 120 km = 2 jam, sisa 15 km = $\\dfrac{1}{4}$ jam = 15 menit). Tambah jeda isi BBM 15 menit $\\rightarrow$ total 2 jam 30 menit. $08.20 + 2.30 = 10.50$ (<b>E</b>).<br><br><b>Langkah Pengerjaan:</b> $t = \\dfrac{135}{60} = 2{,}25$ jam = 2 jam 15 menit. Durasi total termasuk jeda isi bahan bakar = 2 jam 15 menit + 15 menit = 2 jam 30 menit. Waktu tiba = $08.20 + 02.30 = 10.50$.<br><br><b>Pertimbangan Jika Soal Berubah Bentuk:</b> Perhatikan apakah kalimat menyebut berhenti <b>di tengah perjalanan</b> (wajib ditambahkan ke waktu tiba) atau <b>setelah tiba di tujuan</b> (tidak ikut menambah waktu tiba)."
  },
  { // No 93
    sub: "Numerik (Soal Cerita)", sub2: "",
    q: "Dua kendaraan berangkat bersamaan dari titik yang sama dan bergerak ke arah berlawanan pada jalan lurus. Kecepatan kendaraan pertama 50 km/jam dan kendaraan kedua 70 km/jam. Jika keduanya bergerak selama 1 jam 30 menit tanpa berhenti, jarak antara kedua kendaraan adalah ....",
    opt: ["$175$ km", "$180$ km", "$150$ km", "$190$ km", "$165$ km"],
    a: 1,
    pembahasan: "<b>Konsep Matematika Dasar:</b> Dua benda bergerak ke arah berlawanan dari titik yang sama saling menjauh dengan kecepatan gabungan $(V_{1} + V_{2})$.<br><br><b>Cara Cepat SKD (< 15 detik):</b> Kecepatan gabung = $50 + 70 = 120$ km/jam. Selama 1,5 jam: $120 \\times 1{,}5 = 120 + 60$ = <b>180 km</b>.<br><br><b>Langkah Pengerjaan:</b> Jarak = $(50 + 70) \\times 1{,}5 = 120 \\times 1{,}5$ = <b>180 km</b>.<br><br><b>Pertimbangan Jika Soal Berubah Bentuk:</b> Jika keduanya bergerak <b>searah</b> dari titik yang sama, jarak di antara keduanya adalah selisih kecepatan $\\times$ waktu = $(70 - 50) \\times 1{,}5 = 30$ km."
  },
  { // No 94
    sub: "Numerik (Soal Cerita)", sub2: "",
    q: "Diketahui $A : B = 3 : 4$ dan $B : C = 6 : 5$. Perbandingan $A : C$ adalah ....",
    opt: ["$18 : 20$", "$10 : 9$", "$12 : 10$", "$3 : 5$", "$9 : 10$"],
    a: 4,
    pembahasan: "<b>Konsep Matematika Dasar:</b> Menyamakan rasio penghubung (B) menggunakan KPK dari kedua nilai B.<br><br><b>Cara Cepat SKD (< 15 detik):</b> Nilai B pada dua rasio adalah 4 dan 6 (KPK = 12). Ubah: $A : B = 3 : 4$ ($\\times 3 \\rightarrow \\mathbf{9 : 12}$) dan $B : C = 6 : 5$ ($\\times 2 \\rightarrow \\mathbf{12 : 10}$). Maka $A : C = \\mathbf{9 : 10}$.<br><br><b>Langkah Pengerjaan:</b> $A : B : C = 9 : 12 : 10 \\rightarrow A : C = \\mathbf{9 : 10}$.<br><br><b>Pertimbangan Jika Soal Berubah Bentuk:</b> Bisa juga memakai aturan rantai: $\\left(\\dfrac{A}{B}\\right) \\times \\left(\\dfrac{B}{C}\\right) = \\left(\\dfrac{3}{4}\\right) \\times \\left(\\dfrac{6}{5}\\right) = \\dfrac{18}{20} = \\dfrac{9}{10}$."
  },
  { // No 95
    sub: "Numerik (Soal Cerita)", sub2: "",
    q: "Sebuah tangki kosong diisi oleh pipa yang dapat memenuhi tangki dalam 6 jam. Pada saat yang sama, saluran pembuangan dapat mengosongkan tangki penuh dalam 12 jam. Jika keduanya dibuka bersamaan, tangki akan penuh dalam ....",
    opt: ["$10$ jam", "$9$ jam", "$8$ jam", "$18$ jam", "$12$ jam"],
    a: 4,
    pembahasan: "<b>Konsep Matematika Dasar:</b> Pipa pengisi bersifat positif $(+)$ sedangkan saluran pembuangan bersifat negatif $(-)$: $\\dfrac{1}{T} = \\dfrac{1}{T}$_isi − $\\dfrac{1}{T}$_buang.<br><br><b>Cara Cepat SKD (< 15 detik):</b> Rumus selisih dua pipa: $(A \\times B) \\div (B - A) = (6 \\times 12) \\div (12 - 6) = 72 \\div 6$ = <b>12 jam</b>.<br><br><b>Langkah Pengerjaan:</b> $\\dfrac{1}{T} = \\dfrac{1}{6} - \\dfrac{1}{12} = \\dfrac{2}{12} - \\dfrac{1}{12} = \\dfrac{1}{12} \\rightarrow T$ = <b>12 jam</b>.<br><br><b>Pertimbangan Jika Soal Berubah Bentuk:</b> Jika pipa pembuangan lebih cepat mengosongkan daripada pipa pengisi, maka tangki penuh tidak akan pernah tercapai (justru habis)."
  },
  { // No 96
    sub: "Numerik (Soal Cerita)", sub2: "",
    q: "Lima buku tulis memiliki harga total Rp75.000. Jika harga setiap buku sama, harga delapan buku tulis adalah ....",
    opt: ["Rp125.000", "Rp115.000", "Rp110.000", "Rp120.000", "Rp105.000"],
    a: 3,
    pembahasan: "<b>Konsep Matematika Dasar:</b> Perbandingan senilai: cari harga satuan lalu kalikan dengan jumlah yang diminta.<br><br><b>Cara Cepat SKD (< 10 detik):</b> 1 buku = $75.000 \\div 5 = \\text{Rp}15.000$. 8 buku = $8 \\times 15.000 = \\mathbf{Rp120.000}$.<br><br><b>Langkah Pengerjaan:</b> $\\left(\\dfrac{8}{5}\\right) \\times \\text{Rp}75.000 = 8 \\times \\text{Rp}15.000 = \\mathbf{Rp120.000}$.<br><br><b>Pertimbangan Jika Soal Berubah Bentuk:</b> Jika tersedia diskon $10\\%$ untuk pembelian lebih dari 5 buku, kalikan Rp120.000 dengan $90\\% = \\text{Rp}108.000$."
  },
  { // No 97
    sub: "Numerik (Soal Cerita)", sub2: "",
    q: "Jumlah penduduk sebuah desa 8.000 orang. Dalam satu tahun jumlahnya naik $5\\%$, lalu pada tahun berikutnya turun $5\\%$ dari jumlah terbaru. Jumlah penduduk akhirnya adalah ....",
    opt: ["$8.020$ orang", "$8.000$ orang", "$7.980$ orang", "$7.900$ orang", "$7.950$ orang"],
    a: 2,
    pembahasan: "<b>Konsep Matematika Dasar:</b> Kenaikan $p\\%$ diikuti penurunan $p\\%$ selalu menghasilkan nilai akhir lebih kecil dari nilai awal: Nilai akhir = Awal $\\times$ $\\left(1 - \\dfrac{p^{2}}{10.000}\\right)$.<br><br><b>Cara Cepat SKD (< 15 detik):</b> Naik $5\\%$ lalu turun $5\\%$ $\\rightarrow$ turun bersih sebesar $\\dfrac{5 \\times 5}{100} = \\mathbf{0{,}25\\%}$. Penurunan = $0{,}25\\% \\times 8.000 = 20$ orang. Akhir = $8.000 - 20$ = <b>7.980 orang</b>.<br><br><b>Langkah Pengerjaan:</b> Tahun $1 = 8.000 \\times 105\\% = 8.400$. Tahun $2 = 8.400 \\times 95\\%$ = <b>7.980 orang</b>.<br><br><b>Pertimbangan Jika Soal Berubah Bentuk:</b> Urutan dibalik (turun $5\\%$ dulu baru naik $5\\%$) tetap menghasilkan angka akhir yang sama persis (7.980 orang)."
  },
  { // No 98
    sub: "Numerik (Soal Cerita)", sub2: "",
    q: "Panitia menyiapkan paket alat tulis yang masing-masing berisi 1 lusin pensil. Untuk peserta pertama disiapkan 3 kodi pensil, sedangkan untuk peserta kedua disiapkan 4 lusin pensil. Jumlah seluruh pensil yang disiapkan adalah ....",
    opt: ["$96$ pensil", "$120$ pensil", "$132$ pensil", "$108$ pensil", "$112$ pensil"],
    a: 3,
    pembahasan: "<b>Konsep Matematika Dasar:</b> Konversi satuan jumlah: 1 kodi = 20 buah, 1 lusin = 12 buah.<br><br><b>Cara Cepat SKD (< 15 detik):</b> 3 kodi = $3 \\times 20 = \\mathbf{60}$. 4 lusin = $4 \\times 12 = \\mathbf{48}$. Total = $60 + 48$ = <b>108 pensil</b>.<br><br><b>Langkah Pengerjaan:</b> $(3 \\times 20) + (4 \\times 12) = 60 + 48$ = <b>108 pensil</b>.<br><br><b>Pertimbangan Jika Soal Berubah Bentuk:</b> Jika pertanyaannya <b>\"berapa paket yang dapat dibuat$?$\"</b> (1 paket = 1 lusin = 12 pensil), bagi $108 \\div 12 = 9$ paket."
  },
  { // No 99
    sub: "Numerik (Soal Cerita)", sub2: "",
    q: "Sebanyak 20 liter larutan mengandung $30\\%$ zat terlarut. Jika ditambahkan 10 liter air murni, persentase zat terlarut dalam campuran menjadi ....",
    opt: ["$25\\%$", "$20\\%$", "$15\\%$", "$22\\%$", "$18\\%$"],
    a: 1,
    pembahasan: "<b>Konsep Matematika Dasar:</b> Penambahan air murni $(0\\%)$ tidak mengubah jumlah zat terlarut, hanya memperbesar volume total larutan.<br><br><b>Cara Cepat SKD (< 15 detik):</b> Kekekalan zat: $20 \\times 30\\% = (20 + 10) \\times K_{2} \\rightarrow 600\\% = 30 \\times K_{2} \\rightarrow K_{2} = \\mathbf{20\\%}$.<br><br><b>Langkah Pengerjaan:</b> Zat terlarut = $30\\% \\times 20 = 6$ liter. Volume baru = 30 liter. Kadar baru = $(6 \\div 30) \\times 100\\% = \\mathbf{20\\%}$.<br><br><b>Pertimbangan Jika Soal Berubah Bentuk:</b> Jika yang ditambahkan adalah 10 liter larutan berkadar $60\\%$, hitung: $(20 \\times 30\\% + 10 \\times 60\\%) \\div 30 = 1.200\\% \\div 30 = 40\\%$."
  },
  { // No 100
    sub: "Numerik (Soal Cerita)", sub2: "",
    q: "Sebuah kelompok memiliki 240 anggota. Sebanyak $\\dfrac{3}{4}$ anggota hadir. Dari anggota yang hadir, $20\\%$ mengikuti sesi lanjutan. Banyak anggota yang mengikuti sesi lanjutan adalah ....",
    opt: ["$40$ orang", "$42$ orang", "$32$ orang", "$48$ orang", "$36$ orang"],
    a: 4,
    pembahasan: "<b>Konsep Matematika Dasar:</b> Persentase bertingkat dihitung berurutan dari basis kelompok sebelumnya.<br><br><b>Cara Cepat SKD (< 15 detik):</b> Yang hadir = $\\dfrac{3}{4} \\times 240 = 180$ orang. Yang ikut sesi lanjutan = $20\\% \\times 180 = \\dfrac{1}{5} \\times 180$ = <b>36 orang</b>.<br><br><b>Langkah Pengerjaan:</b> $20\\% \\times \\left(\\dfrac{3}{4} \\times 240\\right) = 0{,}2 \\times 180$ = <b>36 orang</b>.<br><br><b>Pertimbangan Jika Soal Berubah Bentuk:</b> Bisa juga langsung mengalikan proporsinya: $\\left(\\dfrac{3}{4}\\right) \\times \\left(\\dfrac{1}{5}\\right) = \\dfrac{3}{20}$ dari $240 = 36$ orang."
  },
  { // No 101
    sub: "Numerik (Soal Cerita)", sub2: "",
    q: "Harga barang Rp250.000 mendapat potongan $20\\%$, kemudian harga setelah potongan naik $10\\%$. Harga akhir barang adalah ....",
    opt: ["Rp220.000", "Rp210.000", "Rp225.000", "Rp230.000", "Rp200.000"],
    a: 0,
    pembahasan: "<b>Konsep Matematika Dasar:</b> Perubahan persentase bertahap dihitung dari nilai terbaru setelah perubahan pertama.<br><br><b>Cara Cepat SKD (< 15 detik):</b> Kalikan faktornya: $80\\% \\times 110\\% = \\mathbf{88\\%}$. Harga akhir = $88\\% \\times 250.000 = 88 \\times 2.500 = 22 \\times 10.000 = \\mathbf{Rp220.000}$.<br><br><b>Langkah Pengerjaan:</b> Diskon $20\\% \\rightarrow 80\\% \\times 250.000 = 200.000$. Naik $10\\% \\rightarrow 110\\% \\times 200.000 = \\mathbf{Rp220.000}$.<br><br><b>Pertimbangan Jika Soal Berubah Bentuk:</b> Berbeda dengan naik $10\\%$ lalu turun $20\\%$... tunggu: $80\\% \\times 110\\% = 110\\% \\times 80\\% = 88\\%$, sehingga urutan diskon dan kenaikan persentase sebenarnya menghasilkan nilai akhir yang sama!"
  },
  { // No 102
    sub: "Numerik (Soal Cerita)", sub2: "",
    q: "Harga sebuah barang Rp250.000 naik $12\\%$, kemudian harga setelah kenaikan tersebut mendapat potongan $10\\%$. Harga akhirnya adalah ....",
    opt: ["Rp245.000", "Rp260.000", "Rp280.000", "Rp252.000", "Rp250.000"],
    a: 3,
    pembahasan: "<b>Konsep Matematika Dasar:</b> Kenaikan $12\\%$ berarti $112\\%$, lalu potongan $10\\%$ berarti dikali $90\\%$.<br><br><b>Cara Cepat SKD (< 15 detik):</b> $112\\% \\times 250.000 = 112 \\times 2.500 = 28 \\times 10.000 = 280.000$. Potong $10\\%$ (kurang 28.000) = $280.000 - 28.000 = \\mathbf{Rp252.000}$.<br><br><b>Langkah Pengerjaan:</b> $90\\% \\times (112\\% \\times 250.000) = 0{,}9 \\times 280.000 = \\mathbf{Rp252.000}$.<br><br><b>Pertimbangan Jika Soal Berubah Bentuk:</b> Gunakan trik $\\times$ 25 = bagi 4 lalu kali 100 $(112 \\div 4 = 28)$ agar tidak perlu perkalian bersusun."
  },
  { // No 103
    sub: "Numerik (Soal Cerita)", sub2: "",
    q: "Sebuah gulungan kabel memiliki panjang 1,8 km. Untuk empat gedung, teknisi menggunakan kabel masing-masing 325 meter. Sisa kabel setelah seluruh pemasangan adalah ....",
    opt: ["$400$ meter", "$450$ meter", "$500$ meter", "$600$ meter", "$550$ meter"],
    a: 2,
    pembahasan: "<b>Konsep Matematika Dasar:</b> Samakan satuan panjang terlebih dahulu: 1 km = 1.000 meter.<br><br><b>Cara Cepat SKD (< 15 detik):</b> Total kabel = 1,8 km = 1.800 m. Terpakai = $4 \\times 325 = 1.300 m$. Sisa = $1.800 - 1.300$ = <b>500 meter</b>.<br><br><b>Langkah Pengerjaan:</b> $1.800 - (4 \\times 325) = 1.800 - 1.300$ = <b>500 meter</b>.<br><br><b>Pertimbangan Jika Soal Berubah Bentuk:</b> Jika sisa kabel diminta dalam satuan km, ubah 500 m menjadi 0,5 km."
  },
  { // No 104
    sub: "Numerik (Soal Cerita)", sub2: "",
    q: "Seseorang memperoleh gaji Rp4.000.000 per bulan. Sebanyak $40\\%$ digunakan untuk biaya tempat tinggal dan $15\\%$ ditabung. Jumlah uang yang ditabung setiap bulan adalah ...",
    opt: ["Rp550.000", "Rp600.000", "Rp500.000", "Rp400.000", "Rp650.000"],
    a: 1,
    pembahasan: "<b>Konsep Matematika Dasar:</b> Persentase tabungan dihitung dari total gaji (kecuali disebutkan \"dari sisa gaji\").<br><br><b>Cara Cepat SKD (< 10 detik):</b> $15\\% \\times 4.000.000 = 15 \\times 40.000 = \\mathbf{Rp600.000}$.<br><br><b>Langkah Pengerjaan:</b> Tabungan = $\\left(\\dfrac{15}{100}\\right) \\times \\text{Rp}4.000.000 = \\mathbf{Rp600.000}$.<br><br><b>Pertimbangan Jika Soal Berubah Bentuk:</b> Waspadai jika kalimatnya berbunyi <b>\"$15\\%$ dari sisa gaji\"</b>; jika demikian, hitung dulu sisa setelah $40\\% (= 60\\% \\times 4\\text{juta} = 2{,}4\\text{juta})$, baru dikali $15\\% (= \\text{Rp}360.000)$."
  },
  { // No 105
    sub: "Numerik (Soal Cerita)", sub2: "",
    q: "Sebuah toko membeli barang seharga Rp160.000 dan menjualnya seharga Rp184.000. Persentase keuntungan terhadap harga beli adalah ....",
    opt: ["$12\\%$", "$20\\%$", "$10\\%$", "$15\\%$", "$18\\%$"],
    a: 3,
    pembahasan: "<b>Konsep Matematika Dasar:</b> Persentase untung terhadap harga beli = (Untung $\\div$ Harga Beli) $\\times$ $100\\%$.<br><br><b>Cara Cepat SKD (< 15 detik):</b> Untung = $184.000 - 160.000 = 24.000$. Coret nol: $\\dfrac{24}{160} = \\dfrac{3}{20} = \\mathbf{15\\%}$.<br><br><b>Langkah Pengerjaan:</b> $(24.000 \\div 160.000) \\times 100\\% = \\mathbf{15\\%}$.<br><br><b>Pertimbangan Jika Soal Berubah Bentuk:</b> Jika ditanya persentase untung terhadap <b>harga jual</b>, penyebutnya berubah menjadi 184.000 $\\left(\\dfrac{24}{184} \\approx 13{,}04\\%\\right)$."
  },
  { // No 106
    sub: "Numerik (Soal Cerita)", sub2: "",
    q: "Sebuah koperasi menerima 8 karung beras, masing-masing berbobot 25 kg. Sebanyak 375 kg beras akan disiapkan untuk kegiatan sosial. Berapa kilogram beras tambahan yang harus dibeli agar kebutuhan terpenuhi$?$",
    opt: ["$170$ kg", "$160$ kg", "$185$ kg", "$175$ kg", "$150$ kg"],
    a: 3,
    pembahasan: "<b>Konsep Matematika Dasar:</b> Kekurangan stok = Kebutuhan total − Stok yang tersedia.<br><br><b>Cara Cepat SKD (< 15 detik):</b> Stok = $8 \\times 25 = 200$ kg. Tambahan = $375 - 200$ = <b>175 kg</b>.<br><br><b>Langkah Pengerjaan:</b> Tambahan = $375 - (8 \\times 25) = 375 - 200$ = <b>175 kg</b>.<br><br><b>Pertimbangan Jika Soal Berubah Bentuk:</b> Jika yang ditanya <b>\"berapa karung beras tambahan$?$\"</b> (dengan ukuran 25 kg/karung), bagi $175 \\div 25 = 7$ karung."
  },
  { // No 107
    sub: "Numerik (Soal Cerita)", sub2: "Kombinasi Optimal",
    q: "Panitia kegiatan bakti sosial menyediakan tiga jenis tenda bagi para relawan. Kapasitas dan biaya sewa tiap jenis tenda ditunjukkan pada tabel berikut.<table style=\"border-collapse:collapse;margin:8px 0;\"><tr><th style=\"border:1px solid #888;padding:4px 12px;\">Jenis Tenda</th><th style=\"border:1px solid #888;padding:4px 12px;\">Kapasitas</th><th style=\"border:1px solid #888;padding:4px 12px;\">Biaya Sewa</th></tr><tr><td style=\"border:1px solid #888;padding:4px 12px;text-align:center;\">Tipe P</td><td style=\"border:1px solid #888;padding:4px 12px;text-align:center;\">$20$ orang</td><td style=\"border:1px solid #888;padding:4px 12px;text-align:center;\">Rp320.000</td></tr><tr><td style=\"border:1px solid #888;padding:4px 12px;text-align:center;\">Tipe Q</td><td style=\"border:1px solid #888;padding:4px 12px;text-align:center;\">$30$ orang</td><td style=\"border:1px solid #888;padding:4px 12px;text-align:center;\">Rp450.000</td></tr><tr><td style=\"border:1px solid #888;padding:4px 12px;text-align:center;\">Tipe R</td><td style=\"border:1px solid #888;padding:4px 12px;text-align:center;\">$50$ orang</td><td style=\"border:1px solid #888;padding:4px 12px;text-align:center;\">Rp800.000</td></tr></table><b>Pernyataan:</b><ol style=\"margin:6px 0;padding-left:26px;\"><li>Jumlah relawan yang harus ditampung adalah 140 orang.</li><li>Tidak boleh ada relawan yang tidak mendapat tempat di dalam tenda.</li><li>Setiap tenda yang disewa harus terisi penuh sesuai kapasitasnya.</li><li>Panitia ingin mengeluarkan biaya sewa seminimal mungkin.</li></ol><br>Berdasarkan informasi tersebut, kombinasi tenda yang paling hemat adalah ....",
    opt: ["$2$ Tenda R dan $2$ Tenda P", "$4$ Tenda Q dan $1$ Tenda P", "$1$ Tenda R, $2$ Tenda Q, dan $1$ Tenda P", "$1$ Tenda R dan $3$ Tenda Q", "$7$ Tenda P"],
    a: 1,
    pembahasan: "<b>Konsep Matematika Dasar:</b> Masalah optimasi dengan kapasitas penuh menuntut dua syarat: (1) total kapasitas <b>tepat sama</b> dengan target (tidak kurang dan tidak lebih/kosong), dan (2) biaya total minimum diperoleh dengan memprioritaskan unit yang <b>biaya per orangnya paling murah</b>.<br><br><b>Cara Cepat SKD (< 40 detik):</b><br>1) Hitung tarif per orang: Tipe $P = 320\\text{rb} \\div 20 = \\mathbf{16.000}$; Tipe $Q = 450\\text{rb} \\div 30$ = <b>15.000 (termurah)</b>; Tipe $R = 800\\text{rb} \\div 50 = \\mathbf{16.000}$.<br>2) Cek opsi yang tepat <b>140 orang</b>: Opsi C $(50 + 60 + 20 = 130)$ langsung <b>gugur</b>.<br>3) Di antara opsi yang tepat 140 (A, B, D, E), <b>Opsi B</b> paling banyak memakai Tipe Q (4 Tenda $Q + 1$ Tenda P), sehingga biayanya pasti paling murah ($\\mathbf{Rp2.120.000}$).<br><br><b>Langkah Pengerjaan:</b><br>• Opsi A $(2 R + 2 P)$: $100 + 40 = 140$ $\\rightarrow$ Biaya = $2 (800.000) + 2 (320.000) = \\text{Rp}2.240.000$.<br>• <b>Opsi B $(4 Q + 1 P)$: $120 + 20 = 140$ $\\rightarrow$ Biaya = $4 (450.000) + 320.000 = 1.800.000 + 320.000 = \\text{Rp}2.120.000$ (Termurah).</b><br>• Opsi C $(1 R + 2 Q + 1 P)$: $50 + 60 + 20 = 130 \\neq 140$ (tidak memenuhi syarat).<br>• Opsi D $(1 R + 3 Q)$: $50 + 90 = 140$ $\\rightarrow$ Biaya = $800.000 + 1.350.000 = \\text{Rp}2.150.000$.<br>• Opsi E (7P): 140 $\\rightarrow$ Biaya = $7 \\times 320.000 = \\text{Rp}2.240.000$.<br><br><b>Pertimbangan Jika Soal Berubah Bentuk:</b> Jika pernyataan 3 dihapus (tenda <b>boleh tidak terisi penuh</b>), selalu cek opsi berkapasitas > 140 karena bisa saja total biayanya lebih rendah. Jika target berubah menjadi 150 orang, 5 Tenda Q (Rp2.250.000) langsung menjadi solusi terhemat."
  },
  { // No 108
    sub: "Numerik (Soal Cerita)", sub2: "Kombinasi Optimal",
    q: "Sebuah dinas sosial akan mengirimkan paket beras ke lokasi bencana menggunakan tiga jenis karung kemasan. Daya muat dan biaya angkut tiap jenis karung ditunjukkan pada tabel berikut.<table style=\"border-collapse:collapse;margin:8px 0;\"><tr><th style=\"border:1px solid #888;padding:4px 12px;\">Jenis Karung</th><th style=\"border:1px solid #888;padding:4px 12px;\">Daya Muat</th><th style=\"border:1px solid #888;padding:4px 12px;\">Biaya Angkut</th></tr><tr><td style=\"border:1px solid #888;padding:4px 12px;text-align:center;\">Karung Kecil</td><td style=\"border:1px solid #888;padding:4px 12px;text-align:center;\">$15$ kg</td><td style=\"border:1px solid #888;padding:4px 12px;text-align:center;\">Rp33.000</td></tr><tr><td style=\"border:1px solid #888;padding:4px 12px;text-align:center;\">Karung Sedang</td><td style=\"border:1px solid #888;padding:4px 12px;text-align:center;\">$30$ kg</td><td style=\"border:1px solid #888;padding:4px 12px;text-align:center;\">Rp63.000</td></tr><tr><td style=\"border:1px solid #888;padding:4px 12px;text-align:center;\">Karung Besar</td><td style=\"border:1px solid #888;padding:4px 12px;text-align:center;\">$45$ kg</td><td style=\"border:1px solid #888;padding:4px 12px;text-align:center;\">Rp90.000</td></tr></table><b>Pernyataan:</b><ol style=\"margin:6px 0;padding-left:26px;\"><li>Total beras yang akan dikirim adalah 240 kg.</li><li>Seluruh beras harus terkirim dalam satu kali pengiriman.</li><li>Setiap karung yang dipakai harus terisi penuh sesuai daya muatnya.</li><li>Dinas ingin menekan biaya angkut serendah mungkin.</li></ol><br>Berdasarkan informasi tersebut, kombinasi karung yang paling hemat adalah ....",
    opt: ["$8$ Karung Sedang", "$4$ Karung Besar dan $2$ Karung Sedang", "$4$ Karung Besar, $1$ Karung Sedang, dan $2$ Karung Kecil", "$5$ Karung Besar dan $1$ Karung Kecil", "$2$ Karung Besar dan $5$ Karung Sedang"],
    a: 3,
    pembahasan: "<b>Konsep Matematika Dasar:</b> Meminimalkan biaya angkut dengan syarat muatan penuh dilakukan dengan menghitung rasio biaya per kilogram tiap kemasan, lalu memaksimalkan kemasan termurah hingga mendekati target 240 kg.<br><br><b>Cara Cepat SKD (< 40 detik):</b><br>1) Hitung tarif per kg: Kecil = $33\\text{rb} \\div 15 = \\mathbf{2.200}$; Sedang = $63\\text{rb} \\div 30 = \\mathbf{2.100}$; Besar = $90\\text{rb} \\div 45$ = <b>2.000 (termurah)</b>.<br>2) Kelima opsi berkapasitas tepat 240 kg, jadi langsung pilih yang memakai <b>Karung Besar paling banyak</b> $\\rightarrow$ <b>Opsi D (5 Karung Besar)</b>!<br><br><b>Langkah Pengerjaan:</b><br>• Opsi A (8 Sedang): 240 kg $\\rightarrow$ Biaya = $8 \\times 63.000 = \\text{Rp}504.000$.<br>• Opsi B (4 Besar + 2 Sedang): $180 + 60 = 240$ kg $\\rightarrow$ Biaya = $360.000 + 126.000 = \\text{Rp}486.000$.<br>• Opsi C (4 Besar + 1 Sedang + 2 Kecil): $180 + 30 + 30 = 240$ kg $\\rightarrow$ Biaya = $360.000 + 63.000 + 66.000 = \\text{Rp}489.000$.<br>• <b>Opsi D (5 Besar + 1 Kecil): $225 + 15 = 240$ kg $\\rightarrow$ Biaya = $450.000 + 33.000 = \\text{Rp}483.000$ (Termurah).</b><br>• Opsi E (2 Besar + 5 Sedang): $90 + 150 = 240$ kg $\\rightarrow$ Biaya = $180.000 + 315.000 = \\text{Rp}495.000$.<br><br><b>Pertimbangan Jika Soal Berubah Bentuk:</b> Jika pertanyaan dibalik menjadi <b>kombinasi paling mahal</b> (A: Rp504.000) atau <b>selisih termurah dan termahal</b> $(504.000 - 483.000 = \\text{Rp}21.000)$, cukup bandingkan opsi terboros (Sedang saja) dan terhemat."
  },
  { // No 109
    sub: "Numerik (Soal Cerita)", sub2: "Kombinasi Optimal",
    q: "Sebuah lembaga diklat akan membeli modul pelatihan dalam bentuk paket ikatan dari percetakan. Isi dan harga tiap jenis paket ditunjukkan pada tabel berikut.<table style=\"border-collapse:collapse;margin:8px 0;\"><tr><th style=\"border:1px solid #888;padding:4px 12px;\">Jenis Paket</th><th style=\"border:1px solid #888;padding:4px 12px;\">Isi Paket</th><th style=\"border:1px solid #888;padding:4px 12px;\">Harga Paket</th></tr><tr><td style=\"border:1px solid #888;padding:4px 12px;text-align:center;\">Paket A</td><td style=\"border:1px solid #888;padding:4px 12px;text-align:center;\">$25$ eksemplar</td><td style=\"border:1px solid #888;padding:4px 12px;text-align:center;\">Rp275.000</td></tr><tr><td style=\"border:1px solid #888;padding:4px 12px;text-align:center;\">Paket B</td><td style=\"border:1px solid #888;padding:4px 12px;text-align:center;\">$50$ eksemplar</td><td style=\"border:1px solid #888;padding:4px 12px;text-align:center;\">Rp525.000</td></tr><tr><td style=\"border:1px solid #888;padding:4px 12px;text-align:center;\">Paket C</td><td style=\"border:1px solid #888;padding:4px 12px;text-align:center;\">$100$ eksemplar</td><td style=\"border:1px solid #888;padding:4px 12px;text-align:center;\">Rp1.000.000</td></tr></table><b>Pernyataan:</b><ol style=\"margin:6px 0;padding-left:26px;\"><li>Kebutuhan modul pelatihan adalah 250 eksemplar.</li><li>Tidak boleh ada kekurangan maupun kelebihan modul yang dibeli.</li><li>Setiap paket yang dibeli bersifat utuh sesuai isi paketnya.</li><li>Lembaga ingin mengeluarkan biaya pembelian seminimal mungkin.</li></ol><br>Berdasarkan informasi tersebut, kombinasi paket yang paling hemat adalah ....",
    opt: ["$2$ Paket C dan $1$ Paket B", "$2$ Paket C dan $2$ Paket A", "$1$ Paket C dan $3$ Paket B", "$5$ Paket B", "$1$ Paket C, $2$ Paket B, dan $2$ Paket A"],
    a: 0,
    pembahasan: "<b>Konsep Matematika Dasar:</b> Pembelian paket utuh dengan jumlah tepat berarti mencari kombinasi yang jumlah isinya pas 250 eksemplar sambil memprioritaskan paket berharga per eksemplar paling murah.<br><br><b>Cara Cepat SKD (< 35 detik):</b><br>1) Hitung harga per eksemplar: Paket $A = 275\\text{rb} \\div 25 = \\mathbf{11.000}$; Paket $B = 525\\text{rb} \\div 50 = \\mathbf{10.500}$; Paket $C = 1.000\\text{rb} \\div 100$ = <b>10.000 (termurah)</b>.<br>2) Semua opsi tepat 250 eksemplar. Ambil yang memakai <b>Paket C paling banyak</b> (2 paket) lalu sisanya pakai <b>Paket B</b> (lebih murah dari A) $\\rightarrow$ <b>Opsi A $(2 C + 1 B)$</b>!<br><br><b>Langkah Pengerjaan:</b><br>• <b>Opsi A $(2 C + 1 B)$: $200 + 50 = 250$ $\\rightarrow$ Biaya = $2.000.000 + 525.000 = \\text{Rp}2.525.000$ (Termurah).</b><br>• Opsi B $(2 C + 2 A)$: $200 + 50 = 250$ $\\rightarrow$ Biaya = $2.000.000 + 550.000 = \\text{Rp}2.550.000$.<br>• Opsi C $(1 C + 3 B)$: $100 + 150 = 250$ $\\rightarrow$ Biaya = $1.000.000 + 1.575.000 = \\text{Rp}2.575.000$.<br>• Opsi D (5B): 250 $\\rightarrow$ Biaya = $5 \\times 525.000 = \\text{Rp}2.625.000$.<br>• Opsi E $(1 C + 2 B + 2 A)$: $100 + 100 + 50 = 250$ $\\rightarrow$ Biaya = $1.000.000 + 1.050.000 + 550.000 = \\text{Rp}2.600.000$.<br><br><b>Pertimbangan Jika Soal Berubah Bentuk:</b> Jika syarat \"tidak boleh ada kelebihan\" dihapus dan kebutuhan menjadi 290 eksemplar, membandingkan 3 Paket C (300 eks, Rp3.000.000) melawan $2 C + 1 B + 2 A$ (290+ eks) bisa membuat opsi berlebih lebih hemat!"
  },
  { // No 110
    sub: "Numerik (Soal Cerita)", sub2: "Kombinasi Optimal",
    q: "Sebuah rombongan wisata akan menyeberang ke pulau menggunakan perahu sewaan. Kapasitas dan tarif sewa tiap jenis perahu ditunjukkan pada tabel berikut.<table style=\"border-collapse:collapse;margin:8px 0;\"><tr><th style=\"border:1px solid #888;padding:4px 12px;\">Jenis Perahu</th><th style=\"border:1px solid #888;padding:4px 12px;\">Kapasitas</th><th style=\"border:1px solid #888;padding:4px 12px;\">Tarif Sewa</th></tr><tr><td style=\"border:1px solid #888;padding:4px 12px;text-align:center;\">Perahu Kencana</td><td style=\"border:1px solid #888;padding:4px 12px;text-align:center;\">$10$ orang</td><td style=\"border:1px solid #888;padding:4px 12px;text-align:center;\">Rp250.000</td></tr><tr><td style=\"border:1px solid #888;padding:4px 12px;text-align:center;\">Perahu Bahari</td><td style=\"border:1px solid #888;padding:4px 12px;text-align:center;\">$20$ orang</td><td style=\"border:1px solid #888;padding:4px 12px;text-align:center;\">Rp460.000</td></tr><tr><td style=\"border:1px solid #888;padding:4px 12px;text-align:center;\">Perahu Samudra</td><td style=\"border:1px solid #888;padding:4px 12px;text-align:center;\">$35$ orang</td><td style=\"border:1px solid #888;padding:4px 12px;text-align:center;\">Rp840.000</td></tr></table><b>Pernyataan:</b><ol style=\"margin:6px 0;padding-left:26px;\"><li>Jumlah anggota rombongan adalah 110 orang.</li><li>Seluruh anggota rombongan harus terangkut dalam satu kali penyeberangan.</li><li>Setiap perahu yang disewa harus terisi penuh sesuai kapasitasnya.</li><li>Rombongan ingin membayar total tarif sewa semurah mungkin.</li></ol><br>Berdasarkan informasi tersebut, kombinasi perahu yang paling hemat adalah ....",
    opt: ["$2$ Perahu Samudra dan $2$ Perahu Bahari", "$1$ Perahu Samudra, $3$ Perahu Bahari, dan $1$ Perahu Kencana", "$5$ Perahu Bahari dan $1$ Perahu Kencana", "$2$ Perahu Samudra dan $4$ Perahu Kencana", "$3$ Perahu Bahari dan $5$ Perahu Kencana"],
    a: 2,
    pembahasan: "<b>Konsep Matematika Dasar:</b> Ketika jenis perahu berkapasitas terbesar justru memiliki tarif per penumpang lebih mahal daripada perahu menengah, memaksimalkan perahu berkapasitas terbesar bukanlah solusi paling hemat.<br><br><b>Cara Cepat SKD (< 40 detik):</b><br>1) Hitung tarif per orang: Kencana = $250\\text{rb} \\div 10 = \\mathbf{25.000}$; Bahari = $460\\text{rb} \\div 20$ = <b>23.000 (termurah)</b>; Samudra = $840\\text{rb} \\div 35 = \\mathbf{24.000}$.<br>2) Filter kapasitas tepat <b>110 orang</b>: Opsi B $(35 + 60 + 10 = 105)$ langsung <b>gugur</b>.<br>3) Di antara yang pas 110 (A, C, D, E), pilih yang paling banyak memakai <b>Perahu Bahari</b> $\\rightarrow$ <b>Opsi C (5 Bahari + 1 Kencana)</b> = $\\mathbf{Rp2.550.000}$!<br><br><b>Langkah Pengerjaan:</b><br>• Opsi A (2 Samudra + 2 Bahari): $70 + 40 = 110$ $\\rightarrow$ Biaya = $1.680.000 + 920.000 = \\text{Rp}2.600.000$.<br>• Opsi B (1 Samudra + 3 Bahari + 1 Kencana): $35 + 60 + 10 = 105 \\neq 110$ (gagal, kurang 5 orang).<br>• <b>Opsi C (5 Bahari + 1 Kencana): $100 + 10 = 110$ $\\rightarrow$ Biaya = $2.300.000 + 250.000 = \\text{Rp}2.550.000$ (Termurah).</b><br>• Opsi D (2 Samudra + 4 Kencana): $70 + 40 = 110$ $\\rightarrow$ Biaya = $1.680.000 + 1.000.000 = \\text{Rp}2.680.000$.<br>• Opsi E (3 Bahari + 5 Kencana): $60 + 50 = 110$ $\\rightarrow$ Biaya = $1.380.000 + 1.250.000 = \\text{Rp}2.630.000$.<br><br><b>Pertimbangan Jika Soal Berubah Bentuk:</b> Jangan pernah mengasumsikan ukuran terbesar otomatis paling murah per satuannya! Jika rombongan berjumlah 105 orang, Opsi B menjadi valid dan perlu dihitung $(840\\text{rb} + 1.380\\text{rb} + 250\\text{rb} = \\text{Rp}2.470.000)$."
  }
  ],
  tkp: []
};
// Pendaftaran ke aplikasi (jangan dihapus)
(window.TRYOUT_REG = window.TRYOUT_REG || {})[tryoutTIU2.no] = tryoutTIU2;
