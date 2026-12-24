// latihan-tiu.js - Latihan khusus TIU (tampil di Latihan > Perkategori > TIU).
// Tambah latihan baru: buat window.paket102 = {...} dan daftarkan di LATIHAN_EXTRA.
// Nomor mulai 101 agar tidak ikut hitungan paket SKD lengkap (paket1, paket2, ...).
window.paket101 = { twk: [], tkp: [], tiu: [
  { // No 1 (Mudah)
    sub: "Numerik (Berhitung)", q: "Seorang pedagang sembako mencocokkan dua catatan penjualan hariannya. Pasangan operasi hitung yang bernilai sama adalah ....",
    opt: ["17 × 20 sama dengan 5.408 ÷ 16", "13 × 62 sama dengan 9.696 ÷ 12", "13 × 56 sama dengan 8.760 ÷ 12", "13 × 39 sama dengan 7.605 ÷ 15", "26 × 26 sama dengan 8.124 ÷ 12"],
    a: 3,
    pembahasan: "Cek dulu angka satuan, lalu angka indeks, baru hitung penuh:<ul><li>17 × 20 × 16 vs 5.408. Satuan: 7 × 0 × 6 → 0, sedangkan 8. Berbeda, salah.</li><li>13 × 62 × 12 vs 9.696. Satuan: 3 × 2 × 2 → 2, sedangkan 6. Berbeda, salah.</li><li>13 × 56 × 12 vs 8.760. Satuan: 3 × 6 × 2 → 6, sedangkan 0. Berbeda, salah.</li><li><b>13 × 39 × 15 vs 7.605. Satuan (5) dan indeks (9) sama. Hitung: 507 = 507, BENAR.</b></li><li>26 × 26 × 12 vs 8.124. Satuan: 6 × 6 × 2 → 2, sedangkan 4. Berbeda, salah.</li></ul>"
  },
  { // No 2 (Mudah)
    sub: "Numerik (Berhitung)", q: "Pabrik roti ingin menyamakan target produksi dua regu kerja. Perhitungan manakah yang kedua hasilnya setara?",
    opt: ["2.730 ÷ 15 sama dengan 10 × 14", "9.800 ÷ 50 sama dengan 17 × 14", "2.535 ÷ 15 sama dengan 15 × 13", "3.510 ÷ 18 sama dengan 12 × 15", "3.840 ÷ 20 sama dengan 16 × 12"],
    a: 4,
    pembahasan: "Cek dulu angka satuan, lalu angka indeks, baru hitung penuh:<ul><li>2.730 vs 10 × 14 × 15. Satuan (0) dan indeks (3) sama. Hitung: 182 ≠ 140, salah.</li><li>9.800 vs 17 × 14 × 50. Satuan sama (0). Indeks: 8, sedangkan 8 × 5 × 5 → 2. Berbeda, salah.</li><li>2.535 vs 15 × 13 × 15. Satuan sama (5). Indeks: 6, sedangkan 6 × 4 × 6 → 9. Berbeda, salah.</li><li>3.510 vs 12 × 15 × 18. Satuan (0) dan indeks (9) sama. Hitung: 195 ≠ 180, salah.</li><li><b>3.840 vs 16 × 12 × 20. Satuan (0) dan indeks (6) sama. Hitung: 192 = 192, BENAR.</b></li></ul>"
  },
  { // No 3 (Mudah)
    sub: "Numerik (Berhitung)", q: "Sebuah ekspedisi membandingkan muatan paket pada dua rute pengiriman. Pasangan hitungan yang tepat adalah ....",
    opt: ["690 ÷ 15 sama dengan 980 ÷ 20", "3.136 ÷ 16 sama dengan 11 × 14", "62 × 125 sama dengan 34 × 250", "16 × 27 sama dengan 7.776 ÷ 18", "350 ÷ 25 sama dengan 300 ÷ 20"],
    a: 3,
    pembahasan: "Cek dulu angka satuan, lalu angka indeks, baru hitung penuh:<ul><li>690 × 20 vs 980 × 15. Satuan (0) dan indeks (3) sama. Hitung: 46 ≠ 49, salah.</li><li>3.136 vs 11 × 14 × 16. Satuan: 6, sedangkan 1 × 4 × 6 → 4. Berbeda, salah.</li><li>62 × 125 vs 34 × 250. Satuan sama (0). Indeks: 8 × 8 → 1, sedangkan 7 × 7 → 4. Berbeda, salah.</li><li><b>16 × 27 × 18 vs 7.776. Satuan (6) dan indeks (9) sama. Hitung: 432 = 432, BENAR.</b></li><li>350 × 20 vs 300 × 25. Satuan sama (0). Indeks: 8 × 2 → 7, sedangkan 3 × 7 → 3. Berbeda, salah.</li></ul>"
  },
  { // No 4 (Mudah)
    sub: "Numerik (Berhitung)", q: "Petani padi menghitung kebutuhan bibit untuk dua petak sawah. Manakah pasangan operasi dengan hasil akhir sama?",
    opt: ["42 × 42 sama dengan 19 × 84", "32 × 28 sama dengan 55 × 16", "35 × 52 sama dengan 30 × 65", "54 × 70 sama dengan 90 × 42", "54 × 20 sama dengan 22 × 45"],
    a: 3,
    pembahasan: "Cek dulu angka satuan, lalu angka indeks, baru hitung penuh:<ul><li>42 × 42 vs 19 × 84. Satuan: 2 × 2 → 4, sedangkan 9 × 4 → 6. Berbeda, salah.</li><li>32 × 28 vs 55 × 16. Satuan: 2 × 8 → 6, sedangkan 5 × 6 → 0. Berbeda, salah.</li><li>35 × 52 vs 30 × 65. Satuan sama (0). Indeks: 8 × 7 → 2, sedangkan 3 × 2 → 6. Berbeda, salah.</li><li><b>54 × 70 vs 90 × 42. Satuan (0) dan indeks (9) sama. Hitung: 3.780 = 3.780, BENAR.</b></li><li>54 × 20 vs 22 × 45. Satuan (0) dan indeks (9) sama. Hitung: 1.080 ≠ 990, salah.</li></ul>"
  },
  { // No 5 (Mudah)
    sub: "Numerik (Berhitung)", q: "Guru matematika membagi siswa ke dalam kelompok pada dua kegiatan. Pasangan operasi hitung yang bernilai sama adalah ....",
    opt: ["17 × 375 sama dengan 13 × 425", "50 × 975 sama dengan 81 × 625", "31 × 800 sama dengan 29 × 775", "37 × 550 sama dengan 76 × 275", "30 × 325 sama dengan 78 × 125"],
    a: 4,
    pembahasan: "Cek dulu angka satuan, lalu angka indeks, baru hitung penuh:<ul><li>17 × 375 vs 13 × 425. Satuan sama (5). Indeks: 8 × 6 → 3, sedangkan 4 × 2 → 8. Berbeda, salah.</li><li>50 × 975 vs 81 × 625. Satuan: 0 × 5 → 0, sedangkan 1 × 5 → 5. Berbeda, salah.</li><li>31 × 800 vs 29 × 775. Satuan: 1 × 0 → 0, sedangkan 9 × 5 → 5. Berbeda, salah.</li><li>37 × 550 vs 76 × 275. Satuan sama (0). Indeks: 1 × 1 → 1, sedangkan 4 × 5 → 2. Berbeda, salah.</li><li><b>30 × 325 vs 78 × 125. Satuan (0) dan indeks (3) sama. Hitung: 9.750 = 9.750, BENAR.</b></li></ul>"
  },
  { // No 6 (Mudah)
    sub: "Numerik (Berhitung)", q: "Manajer pabrik tekstil mengevaluasi hasil kerja dua lini mesin. Perhitungan manakah yang kedua hasilnya setara?",
    opt: ["10.260 ÷ 20 sama dengan 22 × 27", "10.200 ÷ 50 sama dengan 11 × 17", "13.520 ÷ 80 sama dengan 14 × 13", "10.304 ÷ 32 sama dengan 23 × 14", "10.240 ÷ 32 sama dengan 19 × 16"],
    a: 3,
    pembahasan: "Cek dulu angka satuan, lalu angka indeks, baru hitung penuh:<ul><li>10.260 vs 22 × 27 × 20. Satuan (0) dan indeks (9) sama. Hitung: 513 ≠ 594, salah.</li><li>10.200 vs 11 × 17 × 50. Satuan sama (0). Indeks: 3, sedangkan 2 × 8 × 5 → 8. Berbeda, salah.</li><li>13.520 vs 14 × 13 × 80. Satuan sama (0). Indeks: 2, sedangkan 5 × 4 × 8 → 7. Berbeda, salah.</li><li><b>10.304 vs 23 × 14 × 32. Satuan (4) dan indeks (8) sama. Hitung: 322 = 322, BENAR.</b></li><li>10.240 vs 19 × 16 × 32. Satuan: 0, sedangkan 9 × 6 × 2 → 8. Berbeda, salah.</li></ul>"
  },
  { // No 7 (Mudah)
    sub: "Numerik (Berhitung)", q: "Percetakan menerima dua pesanan brosur dengan total lembar yang harus setara. Pasangan hitungan yang tepat adalah ....",
    opt: ["57 × 40 sama dengan 36.528 ÷ 16", "70 × 78 sama dengan 59 × 91", "10.206 ÷ 18 sama dengan 23 × 27", "10.050 ÷ 25 sama dengan 32.160 ÷ 80", "10.080 ÷ 16 sama dengan 20.256 ÷ 32"],
    a: 3,
    pembahasan: "Cek dulu angka satuan, lalu angka indeks, baru hitung penuh:<ul><li>57 × 40 × 16 vs 36.528. Satuan: 7 × 0 × 6 → 0, sedangkan 8. Berbeda, salah.</li><li>70 × 78 vs 59 × 91. Satuan: 0 × 8 → 0, sedangkan 9 × 1 → 9. Berbeda, salah.</li><li>10.206 vs 23 × 27 × 18. Satuan: 6, sedangkan 3 × 7 × 8 → 8. Berbeda, salah.</li><li><b>10.050 × 80 vs 32.160 × 25. Satuan (0) dan indeks (3) sama. Hitung: 402 = 402, BENAR.</b></li><li>10.080 × 32 vs 20.256 × 16. Satuan: 0 × 2 → 0, sedangkan 6 × 6 → 6. Berbeda, salah.</li></ul>"
  },
  { // No 8 (Mudah)
    sub: "Numerik (Berhitung)", q: "Perusahaan bus menyusun kapasitas angkut untuk dua jadwal keberangkatan. Manakah pasangan operasi dengan hasil akhir sama?",
    opt: ["7.980 ÷ 60 sama dengan 2.176 ÷ 16", "6.640 ÷ 40 sama dengan 1.992 ÷ 12", "9.150 ÷ 75 sama dengan 1.452 ÷ 12", "2.240 ÷ 16 sama dengan 4.290 ÷ 30", "4.416 ÷ 32 sama dengan 5.640 ÷ 40"],
    a: 1,
    pembahasan: "Cek dulu angka satuan, lalu angka indeks, baru hitung penuh:<ul><li>7.980 × 16 vs 2.176 × 60. Satuan (0) dan indeks (6) sama. Hitung: 133 ≠ 136, salah.</li><li><b>6.640 × 12 vs 1.992 × 40. Satuan (0) dan indeks (3) sama. Hitung: 166 = 166, BENAR.</b></li><li>9.150 × 12 vs 1.452 × 75. Satuan (0) dan indeks (9) sama. Hitung: 122 ≠ 121, salah.</li><li>2.240 × 30 vs 4.290 × 16. Satuan (0) dan indeks (6) sama. Hitung: 140 ≠ 143, salah.</li><li>4.416 × 40 vs 5.640 × 32. Satuan sama (0). Indeks: 6 × 4 → 6, sedangkan 6 × 5 → 3. Berbeda, salah.</li></ul>"
  },
  { // No 9 (Mudah)
    sub: "Numerik (Berhitung)", q: "Petugas gudang memeriksa persediaan di dua rak penyimpanan. Pasangan operasi hitung yang bernilai sama adalah ....",
    opt: ["324 ÷ 12 sama dengan 720 ÷ 30", "400 ÷ 25 sama dengan 272 ÷ 16", "400 ÷ 80 sama dengan 180 ÷ 60", "696 ÷ 24 sama dengan 450 ÷ 15", "675 ÷ 75 sama dengan 270 ÷ 30"],
    a: 4,
    pembahasan: "Cek dulu angka satuan, lalu angka indeks, baru hitung penuh:<ul><li>324 × 30 vs 720 × 12. Satuan (0) dan indeks (9) sama. Hitung: 27 ≠ 24, salah.</li><li>400 × 16 vs 272 × 25. Satuan sama (0). Indeks: 4 × 7 → 1, sedangkan 2 × 7 → 5. Berbeda, salah.</li><li>400 × 60 vs 180 × 80. Satuan sama (0). Indeks: 4 × 6 → 6, sedangkan 9 × 8 → 9. Berbeda, salah.</li><li>696 × 15 vs 450 × 24. Satuan (0) dan indeks (9) sama. Hitung: 29 ≠ 30, salah.</li><li><b>675 × 30 vs 270 × 75. Satuan (0) dan indeks (9) sama. Hitung: 9 = 9, BENAR.</b></li></ul>"
  },
  { // No 10 (Mudah)
    sub: "Numerik (Berhitung)", q: "Usaha keripik rumahan mengatur isi kemasan untuk dua varian rasa. Perhitungan manakah yang kedua hasilnya setara?",
    opt: ["10.800 ÷ 60 sama dengan 18 × 12", "96 × 85 sama dengan 97.932 ÷ 12", "240 ÷ 24 sama dengan 750 ÷ 75", "13 × 725 sama dengan 26 × 325", "792 ÷ 24 sama dengan 875 ÷ 25"],
    a: 2,
    pembahasan: "Cek dulu angka satuan, lalu angka indeks, baru hitung penuh:<ul><li>10.800 vs 18 × 12 × 60. Satuan (0) dan indeks (9) sama. Hitung: 180 ≠ 216, salah.</li><li>96 × 85 × 12 vs 97.932. Satuan: 6 × 5 × 2 → 0, sedangkan 2. Berbeda, salah.</li><li><b>240 × 75 vs 750 × 24. Satuan (0) dan indeks (9) sama. Hitung: 10 = 10, BENAR.</b></li><li>13 × 725 vs 26 × 325. Satuan: 3 × 5 → 5, sedangkan 6 × 5 → 0. Berbeda, salah.</li><li>792 × 25 vs 875 × 24. Satuan sama (0). Indeks: 9 × 7 → 9, sedangkan 2 × 6 → 3. Berbeda, salah.</li></ul>"
  },
  { // No 11 (Mudah)
    sub: "Numerik (Berhitung)", q: "Pemilik toko buku menata stok agar dua etalasenya berimbang. Pasangan hitungan yang tepat adalah ....",
    opt: ["39 × 35 sama dengan 94 × 15", "74 × 29 sama dengan 38 × 58", "24 × 32 sama dengan 14 × 48", "69 × 34 sama dengan 48 × 46", "63 × 38 sama dengan 57 × 42"],
    a: 4,
    pembahasan: "Cek dulu angka satuan, lalu angka indeks, baru hitung penuh:<ul><li>39 × 35 vs 94 × 15. Satuan: 9 × 5 → 5, sedangkan 4 × 5 → 0. Berbeda, salah.</li><li>74 × 29 vs 38 × 58. Satuan: 4 × 9 → 6, sedangkan 8 × 8 → 4. Berbeda, salah.</li><li>24 × 32 vs 14 × 48. Satuan: 4 × 2 → 8, sedangkan 4 × 8 → 2. Berbeda, salah.</li><li>69 × 34 vs 48 × 46. Satuan: 9 × 4 → 6, sedangkan 8 × 6 → 8. Berbeda, salah.</li><li><b>63 × 38 vs 57 × 42. Satuan (4) dan indeks (9) sama. Hitung: 2.394 = 2.394, BENAR.</b></li></ul>"
  },
  { // No 12 (Mudah)
    sub: "Numerik (Berhitung)", q: "Koperasi susu membandingkan setoran dari dua kelompok peternak. Manakah pasangan operasi dengan hasil akhir sama?",
    opt: ["10.000 ÷ 20 sama dengan 37.350 ÷ 75", "10.560 ÷ 30 sama dengan 26.325 ÷ 75", "10.432 ÷ 32 sama dengan 24.525 ÷ 75", "10.140 ÷ 30 sama dengan 10.816 ÷ 32", "10.488 ÷ 24 sama dengan 13.140 ÷ 30"],
    a: 3,
    pembahasan: "Cek dulu angka satuan, lalu angka indeks, baru hitung penuh:<ul><li>10.000 × 75 vs 37.350 × 20. Satuan sama (0). Indeks: 1 × 3 → 3, sedangkan 9 × 2 → 9. Berbeda, salah.</li><li>10.560 × 75 vs 26.325 × 30. Satuan (0) dan indeks (9) sama. Hitung: 352 ≠ 351, salah.</li><li>10.432 × 75 vs 24.525 × 32. Satuan sama (0). Indeks: 1 × 3 → 3, sedangkan 9 × 5 → 9. Berbeda, salah.</li><li><b>10.140 × 32 vs 10.816 × 30. Satuan (0) dan indeks (3) sama. Hitung: 338 = 338, BENAR.</b></li><li>10.488 × 30 vs 13.140 × 24. Satuan (0) dan indeks (9) sama. Hitung: 437 ≠ 438, salah.</li></ul>"
  },
  { // No 13 (Mudah)
    sub: "Numerik (Berhitung)", q: "Panitia donor darah menyiapkan konsumsi di dua lokasi. Pasangan operasi hitung yang bernilai sama adalah ....",
    opt: ["21 × 73 sama dengan 49.056 ÷ 32", "79 × 36 sama dengan 71.025 ÷ 25", "68 × 30 sama dengan 50.950 ÷ 25", "41 × 54 sama dengan 26.604 ÷ 12", "41 × 53 sama dengan 52.128 ÷ 24"],
    a: 0,
    pembahasan: "Cek dulu angka satuan, lalu angka indeks, baru hitung penuh:<ul><li><b>21 × 73 × 32 vs 49.056. Satuan (6) dan indeks (6) sama. Hitung: 1.533 = 1.533, BENAR.</b></li><li>79 × 36 × 25 vs 71.025. Satuan: 9 × 6 × 5 → 0, sedangkan 5. Berbeda, salah.</li><li>68 × 30 × 25 vs 50.950. Satuan sama (0). Indeks: 5 × 3 × 7 → 6, sedangkan 1. Berbeda, salah.</li><li>41 × 54 × 12 vs 26.604. Satuan: 1 × 4 × 2 → 8, sedangkan 4. Berbeda, salah.</li><li>41 × 53 × 24 vs 52.128. Satuan: 1 × 3 × 4 → 2, sedangkan 8. Berbeda, salah.</li></ul>"
  },
  { // No 14 (Mudah)
    sub: "Numerik (Berhitung)", q: "Kontraktor menghitung kebutuhan ubin untuk dua lantai gedung. Perhitungan manakah yang kedua hasilnya setara?",
    opt: ["66 × 57 sama dengan 93.975 ÷ 25", "57 × 38 sama dengan 64.890 ÷ 30", "41 × 89 sama dengan 65.718 ÷ 18", "80 × 67 sama dengan 85.760 ÷ 16", "71 × 33 sama dengan 56.160 ÷ 24"],
    a: 3,
    pembahasan: "Cek dulu angka satuan, lalu angka indeks, baru hitung penuh:<ul><li>66 × 57 × 25 vs 93.975. Satuan: 6 × 7 × 5 → 0, sedangkan 5. Berbeda, salah.</li><li>57 × 38 × 30 vs 64.890. Satuan (0) dan indeks (9) sama. Hitung: 2.166 ≠ 2.163, salah.</li><li>41 × 89 × 18 vs 65.718. Satuan: 1 × 9 × 8 → 2, sedangkan 8. Berbeda, salah.</li><li><b>80 × 67 × 16 vs 85.760. Satuan (0) dan indeks (8) sama. Hitung: 5.360 = 5.360, BENAR.</b></li><li>71 × 33 × 24 vs 56.160. Satuan: 1 × 3 × 4 → 2, sedangkan 0. Berbeda, salah.</li></ul>"
  },
  { // No 15 (Mudah)
    sub: "Numerik (Berhitung)", q: "Pekebun sawit merekap hasil panen dari dua blok lahan. Pasangan hitungan yang tepat adalah ....",
    opt: ["525 × 87 sama dengan 720 × 63", "150 × 21 sama dengan 210 × 14", "200 × 72 sama dengan 800 × 18", "875 × 28 sama dengan 510 × 49", "775 × 24 sama dengan 215 × 93"],
    a: 2,
    pembahasan: "Cek dulu angka satuan, lalu angka indeks, baru hitung penuh:<ul><li>525 × 87 vs 720 × 63. Satuan: 5 × 7 → 5, sedangkan 0 × 3 → 0. Berbeda, salah.</li><li>150 × 21 vs 210 × 14. Satuan sama (0). Indeks: 6 × 3 → 9, sedangkan 3 × 5 → 6. Berbeda, salah.</li><li><b>200 × 72 vs 800 × 18. Satuan (0) dan indeks (9) sama. Hitung: 14.400 = 14.400, BENAR.</b></li><li>875 × 28 vs 510 × 49. Satuan sama (0). Indeks: 2 × 1 → 2, sedangkan 6 × 4 → 6. Berbeda, salah.</li><li>775 × 24 vs 215 × 93. Satuan: 5 × 4 → 0, sedangkan 5 × 3 → 5. Berbeda, salah.</li></ul>"
  },
  { // No 16 (Mudah)
    sub: "Numerik (Berhitung)", q: "Apotek memeriksa jumlah tablet pada dua pengadaan obat. Manakah pasangan operasi dengan hasil akhir sama?",
    opt: ["72 × 125 sama dengan 90 × 100", "37 × 750 sama dengan 77 × 375", "22 × 150 sama dengan 30 × 100", "32 × 600 sama dengan 47 × 400", "25 × 575 sama dengan 26 × 625"],
    a: 0,
    pembahasan: "Cek dulu angka satuan, lalu angka indeks, baru hitung penuh:<ul><li><b>72 × 125 vs 90 × 100. Satuan (0) dan indeks (9) sama. Hitung: 9.000 = 9.000, BENAR.</b></li><li>37 × 750 vs 77 × 375. Satuan: 7 × 0 → 0, sedangkan 7 × 5 → 5. Berbeda, salah.</li><li>22 × 150 vs 30 × 100. Satuan sama (0). Indeks: 4 × 6 → 6, sedangkan 3 × 1 → 3. Berbeda, salah.</li><li>32 × 600 vs 47 × 400. Satuan sama (0). Indeks: 5 × 6 → 3, sedangkan 2 × 4 → 8. Berbeda, salah.</li><li>25 × 575 vs 26 × 625. Satuan: 5 × 5 → 5, sedangkan 6 × 5 → 0. Berbeda, salah.</li></ul>"
  },
  { // No 17 (Mudah)
    sub: "Numerik (Berhitung)", q: "Pengelola parkir menganalisis pendapatan dari dua pintu masuk. Pasangan operasi hitung yang bernilai sama adalah ....",
    opt: ["11.220 ÷ 60 sama dengan 14.025 ÷ 75", "3.920 ÷ 20 sama dengan 16 × 14", "26 × 22 sama dengan 6.888 ÷ 12", "10.360 ÷ 20 sama dengan 15.630 ÷ 30", "99 × 52 sama dengan 65 × 78"],
    a: 0,
    pembahasan: "Cek dulu angka satuan, lalu angka indeks, baru hitung penuh:<ul><li><b>11.220 × 75 vs 14.025 × 60. Satuan (0) dan indeks (9) sama. Hitung: 187 = 187, BENAR.</b></li><li>3.920 vs 16 × 14 × 20. Satuan sama (0). Indeks: 5, sedangkan 7 × 5 × 2 → 7. Berbeda, salah.</li><li>26 × 22 × 12 vs 6.888. Satuan: 6 × 2 × 2 → 4, sedangkan 8. Berbeda, salah.</li><li>10.360 × 30 vs 15.630 × 20. Satuan (0) dan indeks (3) sama. Hitung: 518 ≠ 521, salah.</li><li>99 × 52 vs 65 × 78. Satuan: 9 × 2 → 8, sedangkan 5 × 8 → 0. Berbeda, salah.</li></ul>"
  },
  { // No 18 (Mudah)
    sub: "Numerik (Berhitung)", q: "Perajin batik menghitung pemakaian lilin untuk dua pesanan. Perhitungan manakah yang kedua hasilnya setara?",
    opt: ["39 × 20 sama dengan 9.348 ÷ 12", "19 × 39 sama dengan 8.868 ÷ 12", "38 × 12 sama dengan 6.825 ÷ 15", "22 × 24 sama dengan 7.965 ÷ 15", "14 × 17 sama dengan 5.712 ÷ 24"],
    a: 4,
    pembahasan: "Cek dulu angka satuan, lalu angka indeks, baru hitung penuh:<ul><li>39 × 20 × 12 vs 9.348. Satuan: 9 × 0 × 2 → 0, sedangkan 8. Berbeda, salah.</li><li>19 × 39 × 12 vs 8.868. Satuan: 9 × 9 × 2 → 2, sedangkan 8. Berbeda, salah.</li><li>38 × 12 × 15 vs 6.825. Satuan: 8 × 2 × 5 → 0, sedangkan 5. Berbeda, salah.</li><li>22 × 24 × 15 vs 7.965. Satuan: 2 × 4 × 5 → 0, sedangkan 5. Berbeda, salah.</li><li><b>14 × 17 × 24 vs 5.712. Satuan (2) dan indeks (6) sama. Hitung: 238 = 238, BENAR.</b></li></ul>"
  },
  { // No 19 (Mudah)
    sub: "Numerik (Berhitung)", q: "Bendahara sekolah membagi anggaran alat tulis ke dua jenjang kelas. Pasangan hitungan yang tepat adalah ....",
    opt: ["10.332 ÷ 18 sama dengan 40 × 14", "10.092 ÷ 12 sama dengan 29 × 29", "10.200 ÷ 30 sama dengan 19 × 17", "10.032 ÷ 24 sama dengan 16 × 22", "10.150 ÷ 25 sama dengan 12 × 29"],
    a: 1,
    pembahasan: "Cek dulu angka satuan, lalu angka indeks, baru hitung penuh:<ul><li>10.332 vs 40 × 14 × 18. Satuan: 2, sedangkan 0 × 4 × 8 → 0. Berbeda, salah.</li><li><b>10.092 vs 29 × 29 × 12. Satuan (2) dan indeks (3) sama. Hitung: 841 = 841, BENAR.</b></li><li>10.200 vs 19 × 17 × 30. Satuan sama (0). Indeks: 3, sedangkan 1 × 8 × 3 → 6. Berbeda, salah.</li><li>10.032 vs 16 × 22 × 24. Satuan: 2, sedangkan 6 × 2 × 4 → 8. Berbeda, salah.</li><li>10.150 vs 12 × 29 × 25. Satuan sama (0). Indeks: 7, sedangkan 3 × 2 × 7 → 6. Berbeda, salah.</li></ul>"
  },
  { // No 20 (Mudah)
    sub: "Numerik (Berhitung)", q: "Operator pelabuhan menata peti kemas pada dua dermaga. Manakah pasangan operasi dengan hasil akhir sama?",
    opt: ["350 × 23 sama dengan 190 × 46", "625 × 70 sama dengan 880 × 50", "225 × 30 sama dengan 445 × 15", "125 × 64 sama dengan 250 × 32", "450 × 32 sama dengan 190 × 72"],
    a: 3,
    pembahasan: "Cek dulu angka satuan, lalu angka indeks, baru hitung penuh:<ul><li>350 × 23 vs 190 × 46. Satuan sama (0). Indeks: 8 × 5 → 4, sedangkan 1 × 1 → 1. Berbeda, salah.</li><li>625 × 70 vs 880 × 50. Satuan sama (0). Indeks: 4 × 7 → 1, sedangkan 7 × 5 → 8. Berbeda, salah.</li><li>225 × 30 vs 445 × 15. Satuan: 5 × 0 → 0, sedangkan 5 × 5 → 5. Berbeda, salah.</li><li><b>125 × 64 vs 250 × 32. Satuan (0) dan indeks (8) sama. Hitung: 8.000 = 8.000, BENAR.</b></li><li>450 × 32 vs 190 × 72. Satuan (0) dan indeks (9) sama. Hitung: 14.400 ≠ 13.680, salah.</li></ul>"
  },
  { // No 21 (Mudah)
    sub: "Numerik (Berhitung)", q: "Peternak ayam menyusun jadwal pemberian pakan untuk dua kandang. Pasangan operasi hitung yang bernilai sama adalah ....",
    opt: ["9.750 ÷ 50 sama dengan 15 × 15", "3.528 ÷ 18 sama dengan 15 × 14", "5.760 ÷ 32 sama dengan 13 × 15", "7.200 ÷ 50 sama dengan 12 × 12", "2.880 ÷ 16 sama dengan 17 × 12"],
    a: 3,
    pembahasan: "Cek dulu angka satuan, lalu angka indeks, baru hitung penuh:<ul><li>9.750 vs 15 × 15 × 50. Satuan sama (0). Indeks: 3, sedangkan 6 × 6 × 5 → 9. Berbeda, salah.</li><li>3.528 vs 15 × 14 × 18. Satuan: 8, sedangkan 5 × 4 × 8 → 0. Berbeda, salah.</li><li>5.760 vs 13 × 15 × 32. Satuan sama (0). Indeks: 9, sedangkan 4 × 6 × 5 → 3. Berbeda, salah.</li><li><b>7.200 vs 12 × 12 × 50. Satuan (0) dan indeks (9) sama. Hitung: 144 = 144, BENAR.</b></li><li>2.880 vs 17 × 12 × 16. Satuan: 0, sedangkan 7 × 2 × 6 → 4. Berbeda, salah.</li></ul>"
  },
  { // No 22 (Mudah)
    sub: "Numerik (Berhitung)", q: "Pengusaha air minum membandingkan isi galon pada dua armada antar. Perhitungan manakah yang kedua hasilnya setara?",
    opt: ["816 ÷ 24 sama dengan 700 ÷ 20", "975 ÷ 75 sama dengan 500 ÷ 50", "288 ÷ 24 sama dengan 288 ÷ 32", "400 ÷ 50 sama dengan 210 ÷ 30", "300 ÷ 60 sama dengan 100 ÷ 20"],
    a: 4,
    pembahasan: "Cek dulu angka satuan, lalu angka indeks, baru hitung penuh:<ul><li>816 × 20 vs 700 × 24. Satuan sama (0). Indeks: 6 × 2 → 3, sedangkan 7 × 6 → 6. Berbeda, salah.</li><li>975 × 50 vs 500 × 75. Satuan (0) dan indeks (6) sama. Hitung: 13 ≠ 10, salah.</li><li>288 × 32 vs 288 × 24. Satuan: 8 × 2 → 6, sedangkan 8 × 4 → 2. Berbeda, salah.</li><li>400 × 30 vs 210 × 50. Satuan sama (0). Indeks: 4 × 3 → 3, sedangkan 3 × 5 → 6. Berbeda, salah.</li><li><b>300 × 20 vs 100 × 60. Satuan (0) dan indeks (6) sama. Hitung: 5 = 5, BENAR.</b></li></ul>"
  },
  { // No 23 (Mudah)
    sub: "Numerik (Berhitung)", q: "Pustakawan mendistribusikan buku baru ke dua ruang baca. Pasangan hitungan yang tepat adalah ....",
    opt: ["10.044 ÷ 18 sama dengan 30 × 18", "10.200 ÷ 20 sama dengan 31 × 15", "10.400 ÷ 20 sama dengan 40 × 13", "10.200 ÷ 24 sama dengan 15 × 25", "10.080 ÷ 24 sama dengan 31 × 14"],
    a: 2,
    pembahasan: "Cek dulu angka satuan, lalu angka indeks, baru hitung penuh:<ul><li>10.044 vs 30 × 18 × 18. Satuan: 4, sedangkan 0 × 8 × 8 → 0. Berbeda, salah.</li><li>10.200 vs 31 × 15 × 20. Satuan (0) dan indeks (3) sama. Hitung: 510 ≠ 465, salah.</li><li><b>10.400 vs 40 × 13 × 20. Satuan (0) dan indeks (5) sama. Hitung: 520 = 520, BENAR.</b></li><li>10.200 vs 15 × 25 × 24. Satuan sama (0). Indeks: 3, sedangkan 6 × 7 × 6 → 9. Berbeda, salah.</li><li>10.080 vs 31 × 14 × 24. Satuan: 0, sedangkan 1 × 4 × 4 → 6. Berbeda, salah.</li></ul>"
  },
  { // No 24 (Mudah)
    sub: "Numerik (Berhitung)", q: "Penyelenggara konser mengatur kursi di dua tribun. Manakah pasangan operasi dengan hasil akhir sama?",
    opt: ["67 × 40 sama dengan 85.760 ÷ 32", "98 × 46 sama dengan 90.220 ÷ 20", "42 × 60 sama dengan 75.540 ÷ 30", "59 × 59 sama dengan 83.520 ÷ 24", "88 × 86 sama dengan 90.840 ÷ 12"],
    a: 0,
    pembahasan: "Cek dulu angka satuan, lalu angka indeks, baru hitung penuh:<ul><li><b>67 × 40 × 32 vs 85.760. Satuan (0) dan indeks (8) sama. Hitung: 2.680 = 2.680, BENAR.</b></li><li>98 × 46 × 20 vs 90.220. Satuan sama (0). Indeks: 8 × 1 × 2 → 7, sedangkan 4. Berbeda, salah.</li><li>42 × 60 × 30 vs 75.540. Satuan sama (0). Indeks: 6 × 6 × 3 → 9, sedangkan 3. Berbeda, salah.</li><li>59 × 59 × 24 vs 83.520. Satuan: 9 × 9 × 4 → 4, sedangkan 0. Berbeda, salah.</li><li>88 × 86 × 12 vs 90.840. Satuan: 8 × 6 × 2 → 6, sedangkan 0. Berbeda, salah.</li></ul>"
  },
  { // No 25 (Mudah)
    sub: "Numerik (Berhitung)", q: "Pengrajin mebel menghitung sekrup yang diperlukan dua tim perakit. Pasangan operasi hitung yang bernilai sama adalah ....",
    opt: ["59 × 13 sama dengan 9.168 ÷ 12", "12 × 49 sama dengan 7.032 ÷ 12", "40 × 18 sama dengan 8.604 ÷ 12", "15 × 27 sama dengan 9.720 ÷ 24", "14 × 52 sama dengan 8.724 ÷ 12"],
    a: 3,
    pembahasan: "Cek dulu angka satuan, lalu angka indeks, baru hitung penuh:<ul><li>59 × 13 × 12 vs 9.168. Satuan: 9 × 3 × 2 → 4, sedangkan 8. Berbeda, salah.</li><li>12 × 49 × 12 vs 7.032. Satuan: 2 × 9 × 2 → 6, sedangkan 2. Berbeda, salah.</li><li>40 × 18 × 12 vs 8.604. Satuan: 0 × 8 × 2 → 0, sedangkan 4. Berbeda, salah.</li><li><b>15 × 27 × 24 vs 9.720. Satuan (0) dan indeks (9) sama. Hitung: 405 = 405, BENAR.</b></li><li>14 × 52 × 12 vs 8.724. Satuan: 4 × 2 × 2 → 6, sedangkan 4. Berbeda, salah.</li></ul>"
  },
  { // No 26 (Mudah)
    sub: "Numerik (Berhitung)", q: "Nelayan mengelompokkan hasil tangkapan ke dalam dua jenis wadah. Perhitungan manakah yang kedua hasilnya setara?",
    opt: ["1.500 ÷ 75 sama dengan 1.760 ÷ 80", "2.610 ÷ 15 sama dengan 3.540 ÷ 20", "5.460 ÷ 30 sama dengan 4.416 ÷ 24", "2.175 ÷ 75 sama dengan 1.450 ÷ 50", "3.525 ÷ 25 sama dengan 1.680 ÷ 12"],
    a: 3,
    pembahasan: "Cek dulu angka satuan, lalu angka indeks, baru hitung penuh:<ul><li>1.500 × 80 vs 1.760 × 75. Satuan sama (0). Indeks: 6 × 8 → 3, sedangkan 5 × 3 → 6. Berbeda, salah.</li><li>2.610 × 20 vs 3.540 × 15. Satuan (0) dan indeks (9) sama. Hitung: 174 ≠ 177, salah.</li><li>5.460 × 24 vs 4.416 × 30. Satuan (0) dan indeks (9) sama. Hitung: 182 ≠ 184, salah.</li><li><b>2.175 × 50 vs 1.450 × 75. Satuan (0) dan indeks (3) sama. Hitung: 29 = 29, BENAR.</b></li><li>3.525 × 12 vs 1.680 × 25. Satuan sama (0). Indeks: 6 × 3 → 9, sedangkan 6 × 7 → 6. Berbeda, salah.</li></ul>"
  },
  { // No 27 (Mudah)
    sub: "Numerik (Berhitung)", q: "Katering pernikahan menyiapkan porsi makanan untuk dua sesi tamu. Pasangan hitungan yang tepat adalah ....",
    opt: ["4.225 ÷ 25 sama dengan 13 × 13", "3.024 ÷ 18 sama dengan 13 × 12", "9.600 ÷ 50 sama dengan 15 × 12", "8.640 ÷ 60 sama dengan 11 × 12", "5.880 ÷ 30 sama dengan 12 × 14"],
    a: 0,
    pembahasan: "Cek dulu angka satuan, lalu angka indeks, baru hitung penuh:<ul><li><b>4.225 vs 13 × 13 × 25. Satuan (5) dan indeks (4) sama. Hitung: 169 = 169, BENAR.</b></li><li>3.024 vs 13 × 12 × 18. Satuan: 4, sedangkan 3 × 2 × 8 → 8. Berbeda, salah.</li><li>9.600 vs 15 × 12 × 50. Satuan sama (0). Indeks: 6, sedangkan 6 × 3 × 5 → 9. Berbeda, salah.</li><li>8.640 vs 11 × 12 × 60. Satuan (0) dan indeks (9) sama. Hitung: 144 ≠ 132, salah.</li><li>5.880 vs 12 × 14 × 30. Satuan sama (0). Indeks: 3, sedangkan 3 × 5 × 3 → 9. Berbeda, salah.</li></ul>"
  },
  { // No 28 (Mudah)
    sub: "Numerik (Berhitung)", q: "Toko bangunan merekap penjualan batu bata pada dua pekan. Manakah pasangan operasi dengan hasil akhir sama?",
    opt: ["200 × 48 sama dengan 405 × 24", "32 × 26 sama dengan 9.972 ÷ 12", "3.270 ÷ 30 sama dengan 1.944 ÷ 18", "925 × 20 sama dengan 500 × 37", "2.704 ÷ 16 sama dengan 12 × 13"],
    a: 3,
    pembahasan: "Cek dulu angka satuan, lalu angka indeks, baru hitung penuh:<ul><li>200 × 48 vs 405 × 24. Satuan sama (0). Indeks: 2 × 3 → 6, sedangkan 9 × 6 → 9. Berbeda, salah.</li><li>32 × 26 × 12 vs 9.972. Satuan: 2 × 6 × 2 → 4, sedangkan 2. Berbeda, salah.</li><li>3.270 × 18 vs 1.944 × 30. Satuan (0) dan indeks (9) sama. Hitung: 109 ≠ 108, salah.</li><li><b>925 × 20 vs 500 × 37. Satuan (0) dan indeks (5) sama. Hitung: 18.500 = 18.500, BENAR.</b></li><li>2.704 vs 12 × 13 × 16. Satuan: 4, sedangkan 2 × 3 × 6 → 6. Berbeda, salah.</li></ul>"
  },
  { // No 29 (Mudah)
    sub: "Numerik (Berhitung)", q: "Dinas pertanian menyalurkan pupuk ke dua desa. Pasangan operasi hitung yang bernilai sama adalah ....",
    opt: ["10.005 ÷ 15 sama dengan 26 × 23", "1.640 ÷ 20 sama dengan 6.720 ÷ 80", "92 × 66 sama dengan 97.168 ÷ 16", "1.272 ÷ 12 sama dengan 1.908 ÷ 18", "350 × 92 sama dengan 695 × 46"],
    a: 3,
    pembahasan: "Cek dulu angka satuan, lalu angka indeks, baru hitung penuh:<ul><li>10.005 vs 26 × 23 × 15. Satuan: 5, sedangkan 6 × 3 × 5 → 0. Berbeda, salah.</li><li>1.640 × 80 vs 6.720 × 20. Satuan sama (0). Indeks: 2 × 8 → 7, sedangkan 6 × 2 → 3. Berbeda, salah.</li><li>92 × 66 × 16 vs 97.168. Satuan: 2 × 6 × 6 → 2, sedangkan 8. Berbeda, salah.</li><li><b>1.272 × 18 vs 1.908 × 12. Satuan (6) dan indeks (9) sama. Hitung: 106 = 106, BENAR.</b></li><li>350 × 92 vs 695 × 46. Satuan sama (0). Indeks: 8 × 2 → 7, sedangkan 2 × 1 → 2. Berbeda, salah.</li></ul>"
  },
  { // No 30 (Mudah)
    sub: "Numerik (Berhitung)", q: "Pengelola kebun teh menghitung upah petik dua kelompok pekerja. Perhitungan manakah yang kedua hasilnya setara?",
    opt: ["10.140 ÷ 12 sama dengan 16.900 ÷ 20", "10.242 ÷ 18 sama dengan 13.704 ÷ 24", "10.160 ÷ 20 sama dengan 12.675 ÷ 25", "10.375 ÷ 25 sama dengan 13.344 ÷ 32", "10.128 ÷ 24 sama dengan 10.475 ÷ 25"],
    a: 0,
    pembahasan: "Cek dulu angka satuan, lalu angka indeks, baru hitung penuh:<ul><li><b>10.140 × 20 vs 16.900 × 12. Satuan (0) dan indeks (3) sama. Hitung: 845 = 845, BENAR.</b></li><li>10.242 × 24 vs 13.704 × 18. Satuan: 2 × 4 → 8, sedangkan 4 × 8 → 2. Berbeda, salah.</li><li>10.160 × 25 vs 12.675 × 20. Satuan sama (0). Indeks: 8 × 7 → 2, sedangkan 3 × 2 → 6. Berbeda, salah.</li><li>10.375 × 32 vs 13.344 × 25. Satuan sama (0). Indeks: 7 × 5 → 8, sedangkan 6 × 7 → 6. Berbeda, salah.</li><li>10.128 × 25 vs 10.475 × 24. Satuan (0) dan indeks (3) sama. Hitung: 422 ≠ 419, salah.</li></ul>"
  },
  { // No 31 (Sedang)
    sub: "Numerik (Berhitung)", q: "Perusahaan semen menyamakan volume kiriman ke dua distributor. Pasangan hitungan yang tepat adalah ....",
    opt: ["39.100 ÷ 460 sama dengan 79.785 ÷ 985", "52.440 ÷ 920 sama dengan 44.175 ÷ 775", "32.470 ÷ 955 sama dengan 15.450 ÷ 515", "12.615 ÷ 435 sama dengan 25.080 ÷ 760", "36.250 ÷ 625 sama dengan 15.390 ÷ 285"],
    a: 1,
    pembahasan: "Cek dulu angka satuan, lalu angka indeks, baru hitung penuh:<ul><li>39.100 × 985 vs 79.785 × 460. Satuan sama (0). Indeks: 4 × 4 → 7, sedangkan 9 × 1 → 9. Berbeda, salah.</li><li><b>52.440 × 775 vs 44.175 × 920. Satuan (0) dan indeks (6) sama. Hitung: 57 = 57, BENAR.</b></li><li>32.470 × 515 vs 15.450 × 955. Satuan sama (0). Indeks: 7 × 2 → 5, sedangkan 6 × 1 → 6. Berbeda, salah.</li><li>12.615 × 760 vs 25.080 × 435. Satuan sama (0). Indeks: 6 × 4 → 6, sedangkan 6 × 3 → 9. Berbeda, salah.</li><li>36.250 × 285 vs 15.390 × 625. Satuan sama (0). Indeks: 7 × 6 → 6, sedangkan 9 × 4 → 9. Berbeda, salah.</li></ul>"
  },
  { // No 32 (Sedang)
    sub: "Numerik (Berhitung)", q: "Pabrik sepatu mengevaluasi keluaran sif pagi dan sif malam. Manakah pasangan operasi dengan hasil akhir sama?",
    opt: ["625 × 32 sama dengan 510 × 40", "47 × 280 sama dengan 499.852 ÷ 38", "15.200 ÷ 760 sama dengan 16.900 ÷ 845", "99.640 ÷ 940 sama dengan 11.960 ÷ 115", "531.570 ÷ 87 sama dengan 25 × 235"],
    a: 2,
    pembahasan: "Cek dulu angka satuan, lalu angka indeks, baru hitung penuh:<ul><li>625 × 32 vs 510 × 40. Satuan sama (0). Indeks: 4 × 5 → 2, sedangkan 6 × 4 → 6. Berbeda, salah.</li><li>47 × 280 × 38 vs 499.852. Satuan: 7 × 0 × 8 → 0, sedangkan 2. Berbeda, salah.</li><li><b>15.200 × 845 vs 16.900 × 760. Satuan (0) dan indeks (1) sama. Hitung: 20 = 20, BENAR.</b></li><li>99.640 × 115 vs 11.960 × 940. Satuan sama (0). Indeks: 1 × 7 → 7, sedangkan 8 × 4 → 5. Berbeda, salah.</li><li>531.570 vs 25 × 235 × 87. Satuan: 0, sedangkan 5 × 5 × 7 → 5. Berbeda, salah.</li></ul>"
  },
  { // No 33 (Sedang)
    sub: "Numerik (Berhitung)", q: "Pusat daur ulang menimbang botol plastik dari dua wilayah. Pasangan operasi hitung yang bernilai sama adalah ....",
    opt: ["822.970 ÷ 94 sama dengan 16 × 515", "809.970 ÷ 98 sama dengan 29 × 285", "337.820 ÷ 19 sama dengan 30 × 635", "623.480 ÷ 52 sama dengan 25 × 545", "688.000 ÷ 64 sama dengan 89 × 125"],
    a: 1,
    pembahasan: "Cek dulu angka satuan, lalu angka indeks, baru hitung penuh:<ul><li>822.970 vs 16 × 515 × 94. Satuan sama (0). Indeks: 1, sedangkan 7 × 2 × 4 → 2. Berbeda, salah.</li><li><b>809.970 vs 29 × 285 × 98. Satuan (0) dan indeks (6) sama. Hitung: 8.265 = 8.265, BENAR.</b></li><li>337.820 vs 30 × 635 × 19. Satuan sama (0). Indeks: 5, sedangkan 3 × 5 × 1 → 6. Berbeda, salah.</li><li>623.480 vs 25 × 545 × 52. Satuan sama (0). Indeks: 5, sedangkan 7 × 5 × 7 → 2. Berbeda, salah.</li><li>688.000 vs 89 × 125 × 64. Satuan sama (0). Indeks: 4, sedangkan 8 × 8 × 1 → 1. Berbeda, salah.</li></ul>"
  },
  { // No 34 (Sedang)
    sub: "Numerik (Berhitung)", q: "Bank sampah membagikan hasil penjualan kepada dua rukun warga. Perhitungan manakah yang kedua hasilnya setara?",
    opt: ["9.216 ÷ 64 sama dengan 9.150 ÷ 61", "5.670 ÷ 45 sama dengan 3.538 ÷ 29", "255 × 570 sama dengan 205 × 765", "82.500 ÷ 20 sama dengan 110 × 33", "130 × 44 sama dengan 91.520 ÷ 16"],
    a: 4,
    pembahasan: "Cek dulu angka satuan, lalu angka indeks, baru hitung penuh:<ul><li>9.216 × 61 vs 9.150 × 64. Satuan: 6 × 1 → 6, sedangkan 0 × 4 → 0. Berbeda, salah.</li><li>5.670 × 29 vs 3.538 × 45. Satuan (0) dan indeks (9) sama. Hitung: 126 ≠ 122, salah.</li><li>255 × 570 vs 205 × 765. Satuan: 5 × 0 → 0, sedangkan 5 × 5 → 5. Berbeda, salah.</li><li>82.500 vs 110 × 33 × 20. Satuan (0) dan indeks (6) sama. Hitung: 4.125 ≠ 3.630, salah.</li><li><b>130 × 44 × 16 vs 91.520. Satuan (0) dan indeks (8) sama. Hitung: 5.720 = 5.720, BENAR.</b></li></ul>"
  },
  { // No 35 (Sedang)
    sub: "Numerik (Berhitung)", q: "Maskapai kargo memeriksa muatan pada dua penerbangan. Pasangan hitungan yang tepat adalah ....",
    opt: ["47 × 21 sama dengan 98.300 ÷ 100", "24 × 33 sama dengan 91.080 ÷ 115", "41 × 21 sama dengan 85.500 ÷ 100", "14 × 20 sama dengan 74.730 ÷ 265", "35 × 23 sama dengan 97.080 ÷ 120"],
    a: 1,
    pembahasan: "Cek dulu angka satuan, lalu angka indeks, baru hitung penuh:<ul><li>47 × 21 × 100 vs 98.300. Satuan sama (0). Indeks: 2 × 3 × 1 → 6, sedangkan 2. Berbeda, salah.</li><li><b>24 × 33 × 115 vs 91.080. Satuan (0) dan indeks (9) sama. Hitung: 792 = 792, BENAR.</b></li><li>41 × 21 × 100 vs 85.500. Satuan sama (0). Indeks: 5 × 3 × 1 → 6, sedangkan 9. Berbeda, salah.</li><li>14 × 20 × 265 vs 74.730. Satuan sama (0). Indeks: 5 × 2 × 4 → 4, sedangkan 3. Berbeda, salah.</li><li>35 × 23 × 120 vs 97.080. Satuan sama (0). Indeks: 8 × 5 × 3 → 3, sedangkan 6. Berbeda, salah.</li></ul>"
  },
  { // No 36 (Sedang)
    sub: "Numerik (Berhitung)", q: "Pemilik kedai kopi menghitung takaran biji kopi untuk dua cabang. Manakah pasangan operasi dengan hasil akhir sama?",
    opt: ["701.400 ÷ 8.350 sama dengan 245.700 ÷ 3.150", "732.350 ÷ 7.550 sama dengan 413.850 ÷ 4.450", "965.650 ÷ 4.450 sama dengan 444.850 ÷ 2.050", "720.000 ÷ 9.000 sama dengan 669.700 ÷ 9.050", "410.400 ÷ 7.200 sama dengan 439.550 ÷ 7.450"],
    a: 2,
    pembahasan: "Cek dulu angka satuan, lalu angka indeks, baru hitung penuh:<ul><li>701.400 × 3.150 vs 245.700 × 8.350. Satuan (0) dan indeks (9) sama. Hitung: 84 ≠ 78, salah.</li><li>732.350 × 4.450 vs 413.850 × 7.550. Satuan sama (0). Indeks: 2 × 4 → 8, sedangkan 3 × 8 → 6. Berbeda, salah.</li><li><b>965.650 × 2.050 vs 444.850 × 4.450. Satuan (0) dan indeks (1) sama. Hitung: 217 = 217, BENAR.</b></li><li>720.000 × 9.050 vs 669.700 × 9.000. Satuan (0) dan indeks (9) sama. Hitung: 80 ≠ 74, salah.</li><li>410.400 × 7.450 vs 439.550 × 7.200. Satuan (0) dan indeks (9) sama. Hitung: 57 ≠ 59, salah.</li></ul>"
  },
  { // No 37 (Sedang)
    sub: "Numerik (Berhitung)", q: "Panitia ujian mendistribusikan lembar jawaban ke dua gedung. Pasangan operasi hitung yang bernilai sama adalah ....",
    opt: ["570 × 55 sama dengan 345 × 95", "120 × 74 sama dengan 195 × 48", "355 × 72 sama dengan 710 × 36", "705 × 84 sama dengan 625 × 94", "460 × 40 sama dengan 785 × 23"],
    a: 2,
    pembahasan: "Cek dulu angka satuan, lalu angka indeks, baru hitung penuh:<ul><li>570 × 55 vs 345 × 95. Satuan: 0 × 5 → 0, sedangkan 5 × 5 → 5. Berbeda, salah.</li><li>120 × 74 vs 195 × 48. Satuan sama (0). Indeks: 3 × 2 → 6, sedangkan 6 × 3 → 9. Berbeda, salah.</li><li><b>355 × 72 vs 710 × 36. Satuan (0) dan indeks (9) sama. Hitung: 25.560 = 25.560, BENAR.</b></li><li>705 × 84 vs 625 × 94. Satuan sama (0). Indeks: 3 × 3 → 9, sedangkan 4 × 4 → 7. Berbeda, salah.</li><li>460 × 40 vs 785 × 23. Satuan: 0 × 0 → 0, sedangkan 5 × 3 → 5. Berbeda, salah.</li></ul>"
  },
  { // No 38 (Sedang)
    sub: "Numerik (Berhitung)", q: "Perusahaan listrik mencatat pemasangan meteran pada dua kawasan. Perhitungan manakah yang kedua hasilnya setara?",
    opt: ["48 × 235 sama dengan 24 × 470", "54 × 370 sama dengan 75 × 270", "57 × 220 sama dengan 30 × 380", "92 × 595 sama dengan 70 × 805", "62 × 185 sama dengan 36 × 310"],
    a: 0,
    pembahasan: "Cek dulu angka satuan, lalu angka indeks, baru hitung penuh:<ul><li><b>48 × 235 vs 24 × 470. Satuan (0) dan indeks (3) sama. Hitung: 11.280 = 11.280, BENAR.</b></li><li>54 × 370 vs 75 × 270. Satuan (0) dan indeks (9) sama. Hitung: 19.980 ≠ 20.250, salah.</li><li>57 × 220 vs 30 × 380. Satuan sama (0). Indeks: 3 × 4 → 3, sedangkan 3 × 2 → 6. Berbeda, salah.</li><li>92 × 595 vs 70 × 805. Satuan sama (0). Indeks: 2 × 1 → 2, sedangkan 7 × 4 → 1. Berbeda, salah.</li><li>62 × 185 vs 36 × 310. Satuan sama (0). Indeks: 8 × 5 → 4, sedangkan 9 × 4 → 9. Berbeda, salah.</li></ul>"
  },
  { // No 39 (Sedang)
    sub: "Numerik (Berhitung)", q: "Penjahit seragam menghitung kebutuhan kancing untuk dua instansi. Pasangan hitungan yang tepat adalah ....",
    opt: ["6.156 ÷ 81 sama dengan 2.320 ÷ 29", "8.470 ÷ 77 sama dengan 7.384 ÷ 71", "3.402 ÷ 18 sama dengan 4.966 ÷ 26", "1.350 ÷ 15 sama dengan 7.644 ÷ 91", "6.431 ÷ 59 sama dengan 5.232 ÷ 48"],
    a: 4,
    pembahasan: "Cek dulu angka satuan, lalu angka indeks, baru hitung penuh:<ul><li>6.156 × 29 vs 2.320 × 81. Satuan: 6 × 9 → 4, sedangkan 0 × 1 → 0. Berbeda, salah.</li><li>8.470 × 71 vs 7.384 × 77. Satuan: 0 × 1 → 0, sedangkan 4 × 7 → 8. Berbeda, salah.</li><li>3.402 × 26 vs 4.966 × 18. Satuan: 2 × 6 → 2, sedangkan 6 × 8 → 8. Berbeda, salah.</li><li>1.350 × 91 vs 7.644 × 15. Satuan (0) dan indeks (9) sama. Hitung: 90 ≠ 84, salah.</li><li><b>6.431 × 48 vs 5.232 × 59. Satuan (8) dan indeks (6) sama. Hitung: 109 = 109, BENAR.</b></li></ul>"
  },
  { // No 40 (Sedang)
    sub: "Numerik (Berhitung)", q: "Pengelola bioskop membandingkan penjualan tiket pada dua akhir pekan. Manakah pasangan operasi dengan hasil akhir sama?",
    opt: ["65 × 450 sama dengan 760.500 ÷ 26", "28 × 860 sama dengan 626.028 ÷ 26", "52 × 205 sama dengan 383.976 ÷ 36", "69 × 615 sama dengan 806.227 ÷ 19", "64 × 950 sama dengan 729.672 ÷ 12"],
    a: 0,
    pembahasan: "Cek dulu angka satuan, lalu angka indeks, baru hitung penuh:<ul><li><b>65 × 450 × 26 vs 760.500. Satuan (0) dan indeks (9) sama. Hitung: 29.250 = 29.250, BENAR.</b></li><li>28 × 860 × 26 vs 626.028. Satuan: 8 × 0 × 6 → 0, sedangkan 8. Berbeda, salah.</li><li>52 × 205 × 36 vs 383.976. Satuan: 2 × 5 × 6 → 0, sedangkan 6. Berbeda, salah.</li><li>69 × 615 × 19 vs 806.227. Satuan: 9 × 5 × 9 → 5, sedangkan 7. Berbeda, salah.</li><li>64 × 950 × 12 vs 729.672. Satuan: 4 × 0 × 2 → 0, sedangkan 2. Berbeda, salah.</li></ul>"
  },
  { // No 41 (Sedang)
    sub: "Numerik (Berhitung)", q: "Pabrik lampu memeriksa hasil produksi dua mesin otomatis. Pasangan operasi hitung yang bernilai sama adalah ....",
    opt: ["39 × 660 sama dengan 42 × 585", "40 × 185 sama dengan 77 × 100", "30 × 960 sama dengan 36 × 800", "27 × 880 sama dengan 63 × 360", "37 × 870 sama dengan 77 × 435"],
    a: 2,
    pembahasan: "Cek dulu angka satuan, lalu angka indeks, baru hitung penuh:<ul><li>39 × 660 vs 42 × 585. Satuan (0) dan indeks (9) sama. Hitung: 25.740 ≠ 24.570, salah.</li><li>40 × 185 vs 77 × 100. Satuan sama (0). Indeks: 4 × 5 → 2, sedangkan 5 × 1 → 5. Berbeda, salah.</li><li><b>30 × 960 vs 36 × 800. Satuan (0) dan indeks (9) sama. Hitung: 28.800 = 28.800, BENAR.</b></li><li>27 × 880 vs 63 × 360. Satuan (0) dan indeks (9) sama. Hitung: 23.760 ≠ 22.680, salah.</li><li>37 × 870 vs 77 × 435. Satuan: 7 × 0 → 0, sedangkan 7 × 5 → 5. Berbeda, salah.</li></ul>"
  },
  { // No 42 (Sedang)
    sub: "Numerik (Berhitung)", q: "Petani jeruk mengemas panen ke dalam peti untuk dua pembeli. Perhitungan manakah yang kedua hasilnya setara?",
    opt: ["68 × 695 sama dengan 945.080 ÷ 20", "29 × 855 sama dengan 347.186 ÷ 14", "74 × 690 sama dengan 714.840 ÷ 14", "71 × 930 sama dengan 924.504 ÷ 14", "25 × 850 sama dengan 722.296 ÷ 34"],
    a: 2,
    pembahasan: "Cek dulu angka satuan, lalu angka indeks, baru hitung penuh:<ul><li>68 × 695 × 20 vs 945.080. Satuan sama (0). Indeks: 5 × 2 × 2 → 2, sedangkan 8. Berbeda, salah.</li><li>29 × 855 × 14 vs 347.186. Satuan: 9 × 5 × 4 → 0, sedangkan 6. Berbeda, salah.</li><li><b>74 × 690 × 14 vs 714.840. Satuan (0) dan indeks (6) sama. Hitung: 51.060 = 51.060, BENAR.</b></li><li>71 × 930 × 14 vs 924.504. Satuan: 1 × 0 × 4 → 0, sedangkan 4. Berbeda, salah.</li><li>25 × 850 × 34 vs 722.296. Satuan: 5 × 0 × 4 → 0, sedangkan 6. Berbeda, salah.</li></ul>"
  },
  { // No 43 (Sedang)
    sub: "Numerik (Berhitung)", q: "Gudang elektronik menghitung baterai pada dua kiriman impor. Pasangan hitungan yang tepat adalah ....",
    opt: ["2.205 ÷ 63 sama dengan 2.759 ÷ 89", "2.214 ÷ 54 sama dengan 2.961 ÷ 63", "2.992 ÷ 34 sama dengan 2.070 ÷ 23", "5.145 ÷ 21 sama dengan 7.105 ÷ 29", "7.503 ÷ 41 sama dengan 2.353 ÷ 13"],
    a: 3,
    pembahasan: "Cek dulu angka satuan, lalu angka indeks, baru hitung penuh:<ul><li>2.205 × 89 vs 2.759 × 63. Satuan: 5 × 9 → 5, sedangkan 9 × 3 → 7. Berbeda, salah.</li><li>2.214 × 63 vs 2.961 × 54. Satuan: 4 × 3 → 2, sedangkan 1 × 4 → 4. Berbeda, salah.</li><li>2.992 × 23 vs 2.070 × 34. Satuan: 2 × 3 → 6, sedangkan 0 × 4 → 0. Berbeda, salah.</li><li><b>5.145 × 29 vs 7.105 × 21. Satuan (5) dan indeks (3) sama. Hitung: 245 = 245, BENAR.</b></li><li>7.503 × 13 vs 2.353 × 41. Satuan: 3 × 3 → 9, sedangkan 3 × 1 → 3. Berbeda, salah.</li></ul>"
  },
  { // No 44 (Sedang)
    sub: "Numerik (Berhitung)", q: "Rumah sakit merencanakan persediaan masker untuk dua instalasi. Manakah pasangan operasi dengan hasil akhir sama?",
    opt: ["237.900 ÷ 9.150 sama dengan 206.700 ÷ 7.950", "67.260 ÷ 295 sama dengan 20 × 12", "15 × 36 sama dengan 99.530 ÷ 185", "2.750 × 48 sama dengan 1.800 × 66", "771.450 ÷ 6.950 sama dengan 614.250 ÷ 5.250"],
    a: 0,
    pembahasan: "Cek dulu angka satuan, lalu angka indeks, baru hitung penuh:<ul><li><b>237.900 × 7.950 vs 206.700 × 9.150. Satuan (0) dan indeks (9) sama. Hitung: 26 = 26, BENAR.</b></li><li>67.260 vs 20 × 12 × 295. Satuan sama (0). Indeks: 3, sedangkan 2 × 3 × 7 → 6. Berbeda, salah.</li><li>15 × 36 × 185 vs 99.530. Satuan sama (0). Indeks: 6 × 9 × 5 → 9, sedangkan 8. Berbeda, salah.</li><li>2.750 × 48 vs 1.800 × 66. Satuan sama (0). Indeks: 5 × 3 → 6, sedangkan 9 × 3 → 9. Berbeda, salah.</li><li>771.450 × 5.250 vs 614.250 × 6.950. Satuan (0) dan indeks (9) sama. Hitung: 111 ≠ 117, salah.</li></ul>"
  },
  { // No 45 (Sedang)
    sub: "Numerik (Berhitung)", q: "Agen koran menyusun jumlah eksemplar bagi dua kelompok loper. Pasangan operasi hitung yang bernilai sama adalah ....",
    opt: ["4.828 ÷ 71 sama dengan 6.480 ÷ 90", "7.865 ÷ 55 sama dengan 5.720 ÷ 40", "235 × 20 sama dengan 75.168 ÷ 16", "64 × 425 sama dengan 32 × 800", "89.300 ÷ 47 sama dengan 105 × 19"],
    a: 1,
    pembahasan: "Cek dulu angka satuan, lalu angka indeks, baru hitung penuh:<ul><li>4.828 × 90 vs 6.480 × 71. Satuan (0) dan indeks (9) sama. Hitung: 68 ≠ 72, salah.</li><li><b>7.865 × 40 vs 5.720 × 55. Satuan (0) dan indeks (5) sama. Hitung: 143 = 143, BENAR.</b></li><li>235 × 20 × 16 vs 75.168. Satuan: 5 × 0 × 6 → 0, sedangkan 8. Berbeda, salah.</li><li>64 × 425 vs 32 × 800. Satuan sama (0). Indeks: 1 × 2 → 2, sedangkan 5 × 8 → 4. Berbeda, salah.</li><li>89.300 vs 105 × 19 × 47. Satuan: 0, sedangkan 5 × 9 × 7 → 5. Berbeda, salah.</li></ul>"
  },
  { // No 46 (Sedang)
    sub: "Numerik (Berhitung)", q: "Pengelola taman kota menata bibit bunga di dua area. Perhitungan manakah yang kedua hasilnya setara?",
    opt: ["79.350 ÷ 30 sama dengan 115 × 23", "4.914 ÷ 39 sama dengan 4.864 ÷ 38", "265 × 33 sama dengan 155 × 53", "8.268 ÷ 53 sama dengan 8.360 ÷ 55", "305 × 26 sama dengan 95.184 ÷ 12"],
    a: 0,
    pembahasan: "Cek dulu angka satuan, lalu angka indeks, baru hitung penuh:<ul><li><b>79.350 vs 115 × 23 × 30. Satuan (0) dan indeks (6) sama. Hitung: 2.645 = 2.645, BENAR.</b></li><li>4.914 × 38 vs 4.864 × 39. Satuan: 4 × 8 → 2, sedangkan 4 × 9 → 6. Berbeda, salah.</li><li>265 × 33 vs 155 × 53. Satuan sama (5). Indeks: 4 × 6 → 6, sedangkan 2 × 8 → 7. Berbeda, salah.</li><li>8.268 × 55 vs 8.360 × 53. Satuan sama (0). Indeks: 6 × 1 → 6, sedangkan 8 × 8 → 1. Berbeda, salah.</li><li>305 × 26 × 12 vs 95.184. Satuan: 5 × 6 × 2 → 0, sedangkan 4. Berbeda, salah.</li></ul>"
  },
  { // No 47 (Sedang)
    sub: "Numerik (Berhitung)", q: "Perusahaan gim membagikan voucer kepada peserta dua turnamen. Pasangan hitungan yang tepat adalah ....",
    opt: ["32.300 ÷ 170 sama dengan 38.950 ÷ 205", "61.770 ÷ 870 sama dengan 31.740 ÷ 460", "55.930 ÷ 235 sama dengan 24.780 ÷ 105", "33.970 ÷ 790 sama dengan 36.260 ÷ 980", "72.200 ÷ 760 sama dengan 54.945 ÷ 555"],
    a: 0,
    pembahasan: "Cek dulu angka satuan, lalu angka indeks, baru hitung penuh:<ul><li><b>32.300 × 205 vs 38.950 × 170. Satuan (0) dan indeks (2) sama. Hitung: 190 = 190, BENAR.</b></li><li>61.770 × 460 vs 31.740 × 870. Satuan sama (0). Indeks: 3 × 1 → 3, sedangkan 6 × 6 → 9. Berbeda, salah.</li><li>55.930 × 105 vs 24.780 × 235. Satuan sama (0). Indeks: 4 × 6 → 6, sedangkan 3 × 1 → 3. Berbeda, salah.</li><li>33.970 × 980 vs 36.260 × 790. Satuan sama (0). Indeks: 4 × 8 → 5, sedangkan 8 × 7 → 2. Berbeda, salah.</li><li>72.200 × 555 vs 54.945 × 760. Satuan sama (0). Indeks: 2 × 6 → 3, sedangkan 9 × 4 → 9. Berbeda, salah.</li></ul>"
  },
  { // No 48 (Sedang)
    sub: "Numerik (Berhitung)", q: "Produsen sabun menentukan isi kardus untuk dua pasar tujuan. Manakah pasangan operasi dengan hasil akhir sama?",
    opt: ["25 × 16 sama dengan 56.840 ÷ 140", "26 × 31 sama dengan 89.320 ÷ 110", "14 × 66 sama dengan 97.230 ÷ 105", "28 × 16 sama dengan 97.240 ÷ 220", "15 × 47 sama dengan 81.075 ÷ 115"],
    a: 4,
    pembahasan: "Cek dulu angka satuan, lalu angka indeks, baru hitung penuh:<ul><li>25 × 16 × 140 vs 56.840. Satuan sama (0). Indeks: 7 × 7 × 5 → 2, sedangkan 5. Berbeda, salah.</li><li>26 × 31 × 110 vs 89.320. Satuan sama (0). Indeks: 8 × 4 × 2 → 1, sedangkan 4. Berbeda, salah.</li><li>14 × 66 × 105 vs 97.230. Satuan sama (0). Indeks: 5 × 3 × 6 → 9, sedangkan 3. Berbeda, salah.</li><li>28 × 16 × 220 vs 97.240. Satuan sama (0). Indeks: 1 × 7 × 4 → 1, sedangkan 4. Berbeda, salah.</li><li><b>15 × 47 × 115 vs 81.075. Satuan (5) dan indeks (3) sama. Hitung: 705 = 705, BENAR.</b></li></ul>"
  },
  { // No 49 (Sedang)
    sub: "Numerik (Berhitung)", q: "Kantor pos menyortir surat dari dua kecamatan. Pasangan operasi hitung yang bernilai sama adalah ....",
    opt: ["76.320 ÷ 120 sama dengan 52 × 12", "88.440 ÷ 110 sama dengan 64 × 12", "62.930 ÷ 155 sama dengan 30 × 14", "45.900 ÷ 100 sama dengan 26 × 17", "80.600 ÷ 130 sama dengan 20 × 31"],
    a: 4,
    pembahasan: "Cek dulu angka satuan, lalu angka indeks, baru hitung penuh:<ul><li>76.320 vs 52 × 12 × 120. Satuan (0) dan indeks (9) sama. Hitung: 636 ≠ 624, salah.</li><li>88.440 vs 64 × 12 × 110. Satuan (0) dan indeks (6) sama. Hitung: 804 ≠ 768, salah.</li><li>62.930 vs 30 × 14 × 155. Satuan sama (0). Indeks: 2, sedangkan 3 × 5 × 2 → 3. Berbeda, salah.</li><li>45.900 vs 26 × 17 × 100. Satuan sama (0). Indeks: 9, sedangkan 8 × 8 × 1 → 1. Berbeda, salah.</li><li><b>80.600 vs 20 × 31 × 130. Satuan (0) dan indeks (5) sama. Hitung: 620 = 620, BENAR.</b></li></ul>"
  },
  { // No 50 (Sedang)
    sub: "Numerik (Berhitung)", q: "Penggilingan padi mencatat karung beras hasil dua hari kerja. Perhitungan manakah yang kedua hasilnya setara?",
    opt: ["71.725 ÷ 475 sama dengan 75.950 ÷ 490", "74.120 ÷ 340 sama dengan 93.740 ÷ 430", "57.130 ÷ 985 sama dengan 42.120 ÷ 810", "74.420 ÷ 610 sama dengan 96.390 ÷ 765", "24.120 ÷ 670 sama dengan 37.800 ÷ 945"],
    a: 1,
    pembahasan: "Cek dulu angka satuan, lalu angka indeks, baru hitung penuh:<ul><li>71.725 × 490 vs 75.950 × 475. Satuan sama (0). Indeks: 4 × 4 → 7, sedangkan 8 × 7 → 2. Berbeda, salah.</li><li><b>74.120 × 430 vs 93.740 × 340. Satuan (0) dan indeks (8) sama. Hitung: 218 = 218, BENAR.</b></li><li>57.130 × 810 vs 42.120 × 985. Satuan (0) dan indeks (9) sama. Hitung: 58 ≠ 52, salah.</li><li>74.420 × 765 vs 96.390 × 610. Satuan (0) dan indeks (9) sama. Hitung: 122 ≠ 126, salah.</li><li>24.120 × 945 vs 37.800 × 670. Satuan (0) dan indeks (9) sama. Hitung: 36 ≠ 40, salah.</li></ul>"
  },
  { // No 51 (Sedang)
    sub: "Numerik (Berhitung)", q: "Sebuah universitas mengatur peserta orientasi dalam dua gelombang. Pasangan hitungan yang tepat adalah ....",
    opt: ["23.140 ÷ 890 sama dengan 13.100 ÷ 655", "49 × 720 sama dengan 635.148 ÷ 18", "73.000 ÷ 100 sama dengan 91.250 ÷ 125", "84 × 595 sama dengan 71 × 735", "720.000 ÷ 75 sama dengan 62 × 150"],
    a: 2,
    pembahasan: "Cek dulu angka satuan, lalu angka indeks, baru hitung penuh:<ul><li>23.140 × 655 vs 13.100 × 890. Satuan sama (0). Indeks: 1 × 7 → 7, sedangkan 5 × 8 → 4. Berbeda, salah.</li><li>49 × 720 × 18 vs 635.148. Satuan: 9 × 0 × 8 → 0, sedangkan 8. Berbeda, salah.</li><li><b>73.000 × 125 vs 91.250 × 100. Satuan (0) dan indeks (8) sama. Hitung: 730 = 730, BENAR.</b></li><li>84 × 595 vs 71 × 735. Satuan: 4 × 5 → 0, sedangkan 1 × 5 → 5. Berbeda, salah.</li><li>720.000 vs 62 × 150 × 75. Satuan (0) dan indeks (9) sama. Hitung: 9.600 ≠ 9.300, salah.</li></ul>"
  },
  { // No 52 (Sedang)
    sub: "Numerik (Berhitung)", q: "Pedagang kain membandingkan panjang gulungan dari dua pemasok. Manakah pasangan operasi dengan hasil akhir sama?",
    opt: ["6.500 × 90 sama dengan 7.500 × 75", "4.600 × 73 sama dengan 3.650 × 92", "1.450 × 86 sama dengan 4.600 × 29", "7.600 × 39 sama dengan 7.600 × 38", "2.200 × 64 sama dengan 4.500 × 32"],
    a: 1,
    pembahasan: "Cek dulu angka satuan, lalu angka indeks, baru hitung penuh:<ul><li>6.500 × 90 vs 7.500 × 75. Satuan (0) dan indeks (9) sama. Hitung: 585.000 ≠ 562.500, salah.</li><li><b>4.600 × 73 vs 3.650 × 92. Satuan (0) dan indeks (1) sama. Hitung: 335.800 = 335.800, BENAR.</b></li><li>1.450 × 86 vs 4.600 × 29. Satuan sama (0). Indeks: 1 × 5 → 5, sedangkan 1 × 2 → 2. Berbeda, salah.</li><li>7.600 × 39 vs 7.600 × 38. Satuan sama (0). Indeks: 4 × 3 → 3, sedangkan 4 × 2 → 8. Berbeda, salah.</li><li>2.200 × 64 vs 4.500 × 32. Satuan sama (0). Indeks: 4 × 1 → 4, sedangkan 9 × 5 → 9. Berbeda, salah.</li></ul>"
  },
  { // No 53 (Sedang)
    sub: "Numerik (Berhitung)", q: "Depot bahan bakar mengatur pengisian dua rombongan truk tangki. Pasangan operasi hitung yang bernilai sama adalah ....",
    opt: ["570 × 13 sama dengan 88.848 ÷ 12", "235 × 23 sama dengan 97.254 ÷ 18", "415 × 17 sama dengan 98.854 ÷ 14", "240 × 12 sama dengan 46.080 ÷ 16", "275 × 18 sama dengan 64.376 ÷ 13"],
    a: 3,
    pembahasan: "Cek dulu angka satuan, lalu angka indeks, baru hitung penuh:<ul><li>570 × 13 × 12 vs 88.848. Satuan: 0 × 3 × 2 → 0, sedangkan 8. Berbeda, salah.</li><li>235 × 23 × 18 vs 97.254. Satuan: 5 × 3 × 8 → 0, sedangkan 4. Berbeda, salah.</li><li>415 × 17 × 14 vs 98.854. Satuan: 5 × 7 × 4 → 0, sedangkan 4. Berbeda, salah.</li><li><b>240 × 12 × 16 vs 46.080. Satuan (0) dan indeks (9) sama. Hitung: 2.880 = 2.880, BENAR.</b></li><li>275 × 18 × 13 vs 64.376. Satuan: 5 × 8 × 3 → 0, sedangkan 6. Berbeda, salah.</li></ul>"
  },
  { // No 54 (Sedang)
    sub: "Numerik (Berhitung)", q: "Pabrik keramik menghitung piring yang lolos uji pada dua tahap. Perhitungan manakah yang kedua hasilnya setara?",
    opt: ["74.880 ÷ 26 sama dengan 185 × 16", "69.160 ÷ 28 sama dengan 205 × 13", "92.340 ÷ 27 sama dengan 190 × 18", "26.325 ÷ 15 sama dengan 120 × 13", "34.580 ÷ 19 sama dengan 115 × 14"],
    a: 2,
    pembahasan: "Cek dulu angka satuan, lalu angka indeks, baru hitung penuh:<ul><li>74.880 vs 185 × 16 × 26. Satuan sama (0). Indeks: 9, sedangkan 5 × 7 × 8 → 1. Berbeda, salah.</li><li>69.160 vs 205 × 13 × 28. Satuan sama (0). Indeks: 4, sedangkan 7 × 4 × 1 → 1. Berbeda, salah.</li><li><b>92.340 vs 190 × 18 × 27. Satuan (0) dan indeks (9) sama. Hitung: 3.420 = 3.420, BENAR.</b></li><li>26.325 vs 120 × 13 × 15. Satuan: 5, sedangkan 0 × 3 × 5 → 0. Berbeda, salah.</li><li>34.580 vs 115 × 14 × 19. Satuan sama (0). Indeks: 2, sedangkan 7 × 5 × 1 → 8. Berbeda, salah.</li></ul>"
  },
  { // No 55 (Sedang)
    sub: "Numerik (Berhitung)", q: "Lembaga kursus menyusun jam belajar untuk dua program. Pasangan hitungan yang tepat adalah ....",
    opt: ["356.000 ÷ 8.900 sama dengan 312.900 ÷ 7.450", "861.800 ÷ 3.100 sama dengan 430.900 ÷ 1.550", "397.600 ÷ 7.100 sama dengan 192.000 ÷ 3.200", "237.600 ÷ 8.800 sama dengan 256.650 ÷ 8.850", "601.600 ÷ 1.600 sama dengan 687.600 ÷ 1.800"],
    a: 1,
    pembahasan: "Cek dulu angka satuan, lalu angka indeks, baru hitung penuh:<ul><li>356.000 × 7.450 vs 312.900 × 8.900. Satuan sama (0). Indeks: 5 × 7 → 8, sedangkan 6 × 8 → 3. Berbeda, salah.</li><li><b>861.800 × 1.550 vs 430.900 × 3.100. Satuan (0) dan indeks (1) sama. Hitung: 278 = 278, BENAR.</b></li><li>397.600 × 3.200 vs 192.000 × 7.100. Satuan sama (0). Indeks: 7 × 5 → 8, sedangkan 3 × 8 → 6. Berbeda, salah.</li><li>237.600 × 8.850 vs 256.650 × 8.800. Satuan sama (0). Indeks: 9 × 3 → 9, sedangkan 6 × 7 → 6. Berbeda, salah.</li><li>601.600 × 1.800 vs 687.600 × 1.600. Satuan (0) dan indeks (9) sama. Hitung: 376 ≠ 382, salah.</li></ul>"
  },
  { // No 56 (Sedang)
    sub: "Numerik (Berhitung)", q: "Pemasok sayur membagi muatan ke dua pasar induk. Manakah pasangan operasi dengan hasil akhir sama?",
    opt: ["180.500 ÷ 9.500 sama dengan 241.250 ÷ 9.650", "469.200 ÷ 6.900 sama dengan 306.000 ÷ 4.250", "75.520 ÷ 295 sama dengan 14 × 16", "260 × 585 sama dengan 845 × 180", "12 × 19 sama dengan 77.970 ÷ 345"],
    a: 3,
    pembahasan: "Cek dulu angka satuan, lalu angka indeks, baru hitung penuh:<ul><li>180.500 × 9.650 vs 241.250 × 9.500. Satuan sama (0). Indeks: 5 × 2 → 1, sedangkan 5 × 5 → 7. Berbeda, salah.</li><li>469.200 × 4.250 vs 306.000 × 6.900. Satuan sama (0). Indeks: 3 × 2 → 6, sedangkan 9 × 6 → 9. Berbeda, salah.</li><li>75.520 vs 14 × 16 × 295. Satuan sama (0). Indeks: 1, sedangkan 5 × 7 × 7 → 2. Berbeda, salah.</li><li><b>260 × 585 vs 845 × 180. Satuan (0) dan indeks (9) sama. Hitung: 152.100 = 152.100, BENAR.</b></li><li>12 × 19 × 345 vs 77.970. Satuan sama (0). Indeks: 3 × 1 × 3 → 9, sedangkan 3. Berbeda, salah.</li></ul>"
  },
  { // No 57 (Sedang)
    sub: "Numerik (Berhitung)", q: "Perusahaan asuransi merekap berkas yang diproses dua divisi. Pasangan operasi hitung yang bernilai sama adalah ....",
    opt: ["470 × 14 sama dengan 78.984 ÷ 12", "460 × 13 sama dengan 71.784 ÷ 12", "355 × 17 sama dengan 96.560 ÷ 16", "125 × 17 sama dengan 65.999 ÷ 31", "470 × 13 sama dengan 97.856 ÷ 16"],
    a: 2,
    pembahasan: "Cek dulu angka satuan, lalu angka indeks, baru hitung penuh:<ul><li>470 × 14 × 12 vs 78.984. Satuan: 0 × 4 × 2 → 0, sedangkan 4. Berbeda, salah.</li><li>460 × 13 × 12 vs 71.784. Satuan: 0 × 3 × 2 → 0, sedangkan 4. Berbeda, salah.</li><li><b>355 × 17 × 16 vs 96.560. Satuan (0) dan indeks (8) sama. Hitung: 6.035 = 6.035, BENAR.</b></li><li>125 × 17 × 31 vs 65.999. Satuan: 5 × 7 × 1 → 5, sedangkan 9. Berbeda, salah.</li><li>470 × 13 × 16 vs 97.856. Satuan: 0 × 3 × 6 → 0, sedangkan 6. Berbeda, salah.</li></ul>"
  },
  { // No 58 (Sedang)
    sub: "Numerik (Berhitung)", q: "Pengrajin rotan menargetkan jumlah keranjang untuk dua ekspor. Perhitungan manakah yang kedua hasilnya setara?",
    opt: ["2.482 ÷ 73 sama dengan 3.960 ÷ 99", "6.531 ÷ 21 sama dengan 8.034 ÷ 26", "6.314 ÷ 41 sama dengan 8.512 ÷ 56", "1.575 ÷ 45 sama dengan 2.553 ÷ 69", "3.280 ÷ 41 sama dengan 5.120 ÷ 64"],
    a: 4,
    pembahasan: "Cek dulu angka satuan, lalu angka indeks, baru hitung penuh:<ul><li>2.482 × 99 vs 3.960 × 73. Satuan: 2 × 9 → 8, sedangkan 0 × 3 → 0. Berbeda, salah.</li><li>6.531 × 26 vs 8.034 × 21. Satuan: 1 × 6 → 6, sedangkan 4 × 1 → 4. Berbeda, salah.</li><li>6.314 × 56 vs 8.512 × 41. Satuan: 4 × 6 → 4, sedangkan 2 × 1 → 2. Berbeda, salah.</li><li>1.575 × 69 vs 2.553 × 45. Satuan (5) dan indeks (9) sama. Hitung: 35 ≠ 37, salah.</li><li><b>3.280 × 64 vs 5.120 × 41. Satuan (0) dan indeks (4) sama. Hitung: 80 = 80, BENAR.</b></li></ul>"
  },
  { // No 59 (Sedang)
    sub: "Numerik (Berhitung)", q: "Toko daring mencocokkan jumlah paket pada dua masa promosi. Pasangan hitungan yang tepat adalah ....",
    opt: ["479.115 ÷ 91 sama dengan 29 × 195", "700.920 ÷ 66 sama dengan 17 × 590", "872.100 ÷ 45 sama dengan 50 × 380", "452.790 ÷ 78 sama dengan 43 × 135", "114.210 ÷ 47 sama dengan 21 × 135"],
    a: 3,
    pembahasan: "Cek dulu angka satuan, lalu angka indeks, baru hitung penuh:<ul><li>479.115 vs 29 × 195 × 91. Satuan sama (5). Indeks: 9, sedangkan 2 × 6 × 1 → 3. Berbeda, salah.</li><li>700.920 vs 17 × 590 × 66. Satuan sama (0). Indeks: 9, sedangkan 8 × 5 × 3 → 3. Berbeda, salah.</li><li>872.100 vs 50 × 380 × 45. Satuan (0) dan indeks (9) sama. Hitung: 19.380 ≠ 19.000, salah.</li><li><b>452.790 vs 43 × 135 × 78. Satuan (0) dan indeks (9) sama. Hitung: 5.805 = 5.805, BENAR.</b></li><li>114.210 vs 21 × 135 × 47. Satuan: 0, sedangkan 1 × 5 × 7 → 5. Berbeda, salah.</li></ul>"
  },
  { // No 60 (Sedang)
    sub: "Numerik (Berhitung)", q: "Pengelola tol menghitung kendaraan yang melintasi dua gerbang. Manakah pasangan operasi dengan hasil akhir sama?",
    opt: ["41.850 ÷ 18 sama dengan 145 × 15", "97.470 ÷ 19 sama dengan 190 × 27", "79.920 ÷ 37 sama dengan 135 × 18", "75.000 ÷ 15 sama dengan 205 × 25", "52.000 ÷ 20 sama dengan 125 × 20"],
    a: 1,
    pembahasan: "Cek dulu angka satuan, lalu angka indeks, baru hitung penuh:<ul><li>41.850 vs 145 × 15 × 18. Satuan (0) dan indeks (9) sama. Hitung: 2.325 ≠ 2.175, salah.</li><li><b>97.470 vs 190 × 27 × 19. Satuan (0) dan indeks (9) sama. Hitung: 5.130 = 5.130, BENAR.</b></li><li>79.920 vs 135 × 18 × 37. Satuan (0) dan indeks (9) sama. Hitung: 2.160 ≠ 2.430, salah.</li><li>75.000 vs 205 × 25 × 15. Satuan: 0, sedangkan 5 × 5 × 5 → 5. Berbeda, salah.</li><li>52.000 vs 125 × 20 × 20. Satuan sama (0). Indeks: 7, sedangkan 8 × 2 × 2 → 5. Berbeda, salah.</li></ul>"
  },
  { // No 61 (Sedang)
    sub: "Numerik (Berhitung)", q: "Petambak udang merancang penebaran benih pada dua kolam. Pasangan operasi hitung yang bernilai sama adalah ....",
    opt: ["84 × 910 sama dengan 917.280 ÷ 12", "34.825 ÷ 995 sama dengan 32.565 ÷ 835", "948.480 ÷ 78 sama dengan 75 × 160", "8.850 × 24 sama dengan 2.750 × 72", "7.350 × 16 sama dengan 5.300 × 21"],
    a: 0,
    pembahasan: "Cek dulu angka satuan, lalu angka indeks, baru hitung penuh:<ul><li><b>84 × 910 × 12 vs 917.280. Satuan (0) dan indeks (9) sama. Hitung: 76.440 = 76.440, BENAR.</b></li><li>34.825 × 835 vs 32.565 × 995. Satuan sama (5). Indeks: 4 × 7 → 1, sedangkan 3 × 5 → 6. Berbeda, salah.</li><li>948.480 vs 75 × 160 × 78. Satuan sama (0). Indeks: 6, sedangkan 3 × 7 × 6 → 9. Berbeda, salah.</li><li>8.850 × 24 vs 2.750 × 72. Satuan (0) dan indeks (9) sama. Hitung: 212.400 ≠ 198.000, salah.</li><li>7.350 × 16 vs 5.300 × 21. Satuan (0) dan indeks (6) sama. Hitung: 117.600 ≠ 111.300, salah.</li></ul>"
  },
  { // No 62 (Sedang)
    sub: "Numerik (Berhitung)", q: "Pabrik minuman sari buah menata botol ke dalam palet. Perhitungan manakah yang kedua hasilnya setara?",
    opt: ["150 × 41 sama dengan 80.028 ÷ 13", "250 × 22 sama dengan 66.000 ÷ 12", "125 × 32 sama dengan 83.916 ÷ 21", "325 × 23 sama dengan 97.201 ÷ 13", "175 × 37 sama dengan 77.628 ÷ 12"],
    a: 1,
    pembahasan: "Cek dulu angka satuan, lalu angka indeks, baru hitung penuh:<ul><li>150 × 41 × 13 vs 80.028. Satuan: 0 × 1 × 3 → 0, sedangkan 8. Berbeda, salah.</li><li><b>250 × 22 × 12 vs 66.000. Satuan (0) dan indeks (3) sama. Hitung: 5.500 = 5.500, BENAR.</b></li><li>125 × 32 × 21 vs 83.916. Satuan: 5 × 2 × 1 → 0, sedangkan 6. Berbeda, salah.</li><li>325 × 23 × 13 vs 97.201. Satuan: 5 × 3 × 3 → 5, sedangkan 1. Berbeda, salah.</li><li>175 × 37 × 12 vs 77.628. Satuan: 5 × 7 × 2 → 0, sedangkan 8. Berbeda, salah.</li></ul>"
  },
  { // No 63 (Sedang)
    sub: "Numerik (Berhitung)", q: "Panitia kurban membagikan kupon di dua lingkungan. Pasangan hitungan yang tepat adalah ....",
    opt: ["53.280 ÷ 120 sama dengan 40 × 12", "87.000 ÷ 290 sama dengan 16 × 20", "90.160 ÷ 140 sama dengan 48 × 14", "95.060 ÷ 485 sama dengan 14 × 14", "64.600 ÷ 170 sama dengan 21 × 20"],
    a: 3,
    pembahasan: "Cek dulu angka satuan, lalu angka indeks, baru hitung penuh:<ul><li>53.280 vs 40 × 12 × 120. Satuan (0) dan indeks (9) sama. Hitung: 444 ≠ 480, salah.</li><li>87.000 vs 16 × 20 × 290. Satuan sama (0). Indeks: 6, sedangkan 7 × 2 × 2 → 1. Berbeda, salah.</li><li>90.160 vs 48 × 14 × 140. Satuan sama (0). Indeks: 7, sedangkan 3 × 5 × 5 → 3. Berbeda, salah.</li><li><b>95.060 vs 14 × 14 × 485. Satuan (0) dan indeks (2) sama. Hitung: 196 = 196, BENAR.</b></li><li>64.600 vs 21 × 20 × 170. Satuan sama (0). Indeks: 7, sedangkan 3 × 2 × 8 → 3. Berbeda, salah.</li></ul>"
  },
  { // No 64 (Sedang)
    sub: "Numerik (Berhitung)", q: "Kebun hidroponik menghitung lubang tanam pada dua rumah kaca. Manakah pasangan operasi dengan hasil akhir sama?",
    opt: ["2.800 × 76 sama dengan 5.300 × 38", "3.000 × 44 sama dengan 1.850 × 80", "3.800 × 20 sama dengan 2.000 × 40", "8.600 × 27 sama dengan 6.250 × 36", "9.250 × 24 sama dengan 7.400 × 30"],
    a: 4,
    pembahasan: "Cek dulu angka satuan, lalu angka indeks, baru hitung penuh:<ul><li>2.800 × 76 vs 5.300 × 38. Satuan sama (0). Indeks: 1 × 4 → 4, sedangkan 8 × 2 → 7. Berbeda, salah.</li><li>3.000 × 44 vs 1.850 × 80. Satuan sama (0). Indeks: 3 × 8 → 6, sedangkan 5 × 8 → 4. Berbeda, salah.</li><li>3.800 × 20 vs 2.000 × 40. Satuan sama (0). Indeks: 2 × 2 → 4, sedangkan 2 × 4 → 8. Berbeda, salah.</li><li>8.600 × 27 vs 6.250 × 36. Satuan (0) dan indeks (9) sama. Hitung: 232.200 ≠ 225.000, salah.</li><li><b>9.250 × 24 vs 7.400 × 30. Satuan (0) dan indeks (6) sama. Hitung: 222.000 = 222.000, BENAR.</b></li></ul>"
  },
  { // No 65 (Sedang)
    sub: "Numerik (Berhitung)", q: "Penerbit menentukan jumlah halaman yang dicetak untuk dua judul. Pasangan operasi hitung yang bernilai sama adalah ....",
    opt: ["870 × 15 sama dengan 435 × 29", "440 × 84 sama dengan 420 × 88", "110 × 68 sama dengan 455 × 17", "825 × 49 sama dengan 535 × 77", "175 × 94 sama dengan 465 × 35"],
    a: 1,
    pembahasan: "Cek dulu angka satuan, lalu angka indeks, baru hitung penuh:<ul><li>870 × 15 vs 435 × 29. Satuan: 0 × 5 → 0, sedangkan 5 × 9 → 5. Berbeda, salah.</li><li><b>440 × 84 vs 420 × 88. Satuan (0) dan indeks (6) sama. Hitung: 36.960 = 36.960, BENAR.</b></li><li>110 × 68 vs 455 × 17. Satuan: 0 × 8 → 0, sedangkan 5 × 7 → 5. Berbeda, salah.</li><li>825 × 49 vs 535 × 77. Satuan sama (5). Indeks: 6 × 4 → 6, sedangkan 4 × 5 → 2. Berbeda, salah.</li><li>175 × 94 vs 465 × 35. Satuan: 5 × 4 → 0, sedangkan 5 × 5 → 5. Berbeda, salah.</li></ul>"
  },
  { // No 66 (Sedang)
    sub: "Numerik (Berhitung)", q: "Perusahaan taksi memantau jarak tempuh dua kelompok armada. Perhitungan manakah yang kedua hasilnya setara?",
    opt: ["642.390 ÷ 14 sama dengan 67 × 665", "898.040 ÷ 13 sama dengan 86 × 785", "471.105 ÷ 87 sama dengan 18 × 285", "633.150 ÷ 45 sama dengan 22 × 670", "197.005 ÷ 41 sama dengan 31 × 155"],
    a: 4,
    pembahasan: "Cek dulu angka satuan, lalu angka indeks, baru hitung penuh:<ul><li>642.390 vs 67 × 665 × 14. Satuan sama (0). Indeks: 6, sedangkan 4 × 8 × 5 → 7. Berbeda, salah.</li><li>898.040 vs 86 × 785 × 13. Satuan sama (0). Indeks: 2, sedangkan 5 × 2 × 4 → 4. Berbeda, salah.</li><li>471.105 vs 18 × 285 × 87. Satuan: 5, sedangkan 8 × 5 × 7 → 0. Berbeda, salah.</li><li>633.150 vs 22 × 670 × 45. Satuan (0) dan indeks (9) sama. Hitung: 14.070 ≠ 14.740, salah.</li><li><b>197.005 vs 31 × 155 × 41. Satuan (5) dan indeks (4) sama. Hitung: 4.805 = 4.805, BENAR.</b></li></ul>"
  },
  { // No 67 (Sedang)
    sub: "Numerik (Berhitung)", q: "Pedagang grosir telur menyusun baki untuk dua pelanggan. Pasangan hitungan yang tepat adalah ....",
    opt: ["455 × 360 sama dengan 525 × 315", "300 × 480 sama dengan 210 × 640", "260 × 570 sama dengan 285 × 520", "325 × 525 sama dengan 890 × 195", "275 × 805 sama dengan 400 × 575"],
    a: 2,
    pembahasan: "Cek dulu angka satuan, lalu angka indeks, baru hitung penuh:<ul><li>455 × 360 vs 525 × 315. Satuan: 5 × 0 → 0, sedangkan 5 × 5 → 5. Berbeda, salah.</li><li>300 × 480 vs 210 × 640. Satuan sama (0). Indeks: 3 × 3 → 9, sedangkan 3 × 1 → 3. Berbeda, salah.</li><li><b>260 × 570 vs 285 × 520. Satuan (0) dan indeks (6) sama. Hitung: 148.200 = 148.200, BENAR.</b></li><li>325 × 525 vs 890 × 195. Satuan: 5 × 5 → 5, sedangkan 0 × 5 → 0. Berbeda, salah.</li><li>275 × 805 vs 400 × 575. Satuan: 5 × 5 → 5, sedangkan 0 × 5 → 0. Berbeda, salah.</li></ul>"
  },
  { // No 68 (Sedang)
    sub: "Numerik (Berhitung)", q: "Proyek jalan desa memperkirakan paving block untuk dua ruas. Manakah pasangan operasi dengan hasil akhir sama?",
    opt: ["315 × 210 sama dengan 240 × 270", "615 × 590 sama dengan 410 × 885", "530 × 990 sama dengan 675 × 795", "430 × 240 sama dengan 875 × 120", "200 × 500 sama dengan 260 × 400"],
    a: 1,
    pembahasan: "Cek dulu angka satuan, lalu angka indeks, baru hitung penuh:<ul><li>315 × 210 vs 240 × 270. Satuan (0) dan indeks (9) sama. Hitung: 66.150 ≠ 64.800, salah.</li><li><b>615 × 590 vs 410 × 885. Satuan (0) dan indeks (6) sama. Hitung: 362.850 = 362.850, BENAR.</b></li><li>530 × 990 vs 675 × 795. Satuan: 0 × 0 → 0, sedangkan 5 × 5 → 5. Berbeda, salah.</li><li>430 × 240 vs 875 × 120. Satuan (0) dan indeks (6) sama. Hitung: 103.200 ≠ 105.000, salah.</li><li>200 × 500 vs 260 × 400. Satuan sama (0). Indeks: 2 × 5 → 1, sedangkan 8 × 4 → 5. Berbeda, salah.</li></ul>"
  },
  { // No 69 (Sedang)
    sub: "Numerik (Berhitung)", q: "Pabrik kertas memeriksa rim yang dihasilkan dua unit. Pasangan operasi hitung yang bernilai sama adalah ....",
    opt: ["91.455 ÷ 105 sama dengan 13 × 67", "49.010 ÷ 145 sama dengan 25 × 13", "48.720 ÷ 140 sama dengan 30 × 12", "36.000 ÷ 125 sama dengan 13 × 24", "88.200 ÷ 210 sama dengan 32 × 12"],
    a: 0,
    pembahasan: "Cek dulu angka satuan, lalu angka indeks, baru hitung penuh:<ul><li><b>91.455 vs 13 × 67 × 105. Satuan (5) dan indeks (6) sama. Hitung: 871 = 871, BENAR.</b></li><li>49.010 vs 25 × 13 × 145. Satuan: 0, sedangkan 5 × 3 × 5 → 5. Berbeda, salah.</li><li>48.720 vs 30 × 12 × 140. Satuan sama (0). Indeks: 3, sedangkan 3 × 3 × 5 → 9. Berbeda, salah.</li><li>36.000 vs 13 × 24 × 125. Satuan sama (0). Indeks: 9, sedangkan 4 × 6 × 8 → 3. Berbeda, salah.</li><li>88.200 vs 32 × 12 × 210. Satuan (0) dan indeks (9) sama. Hitung: 420 ≠ 384, salah.</li></ul>"
  },
  { // No 70 (Sedang)
    sub: "Numerik (Berhitung)", q: "Posko bencana menyalurkan selimut ke dua tenda pengungsian. Perhitungan manakah yang kedua hasilnya setara?",
    opt: ["51 × 650 sama dengan 430.872 ÷ 13", "28 × 265 sama dengan 334.080 ÷ 45", "90 × 815 sama dengan 953.498 ÷ 13", "72 × 580 sama dengan 835.120 ÷ 20", "80 × 740 sama dengan 828.800 ÷ 14"],
    a: 4,
    pembahasan: "Cek dulu angka satuan, lalu angka indeks, baru hitung penuh:<ul><li>51 × 650 × 13 vs 430.872. Satuan: 1 × 0 × 3 → 0, sedangkan 2. Berbeda, salah.</li><li>28 × 265 × 45 vs 334.080. Satuan (0) dan indeks (9) sama. Hitung: 7.420 ≠ 7.424, salah.</li><li>90 × 815 × 13 vs 953.498. Satuan: 0 × 5 × 3 → 0, sedangkan 8. Berbeda, salah.</li><li>72 × 580 × 20 vs 835.120. Satuan sama (0). Indeks: 9 × 4 × 2 → 9, sedangkan 1. Berbeda, salah.</li><li><b>80 × 740 × 14 vs 828.800. Satuan (0) dan indeks (8) sama. Hitung: 59.200 = 59.200, BENAR.</b></li></ul>"
  },
  { // No 71 (Sulit)
    sub: "Numerik (Berhitung)", q: "Pengusaha laundri mencatat pemakaian deterjen di dua gerai. Pasangan hitungan yang tepat adalah ....",
    opt: ["360.316 ÷ 418 sama dengan 230.533 ÷ 269", "393.008 ÷ 319 sama dengan 539.131 ÷ 443", "234.515 ÷ 155 sama dengan 346.477 ÷ 229", "472.992 ÷ 379 sama dengan 139.638 ÷ 111", "352.704 ÷ 704 sama dengan 165.636 ÷ 321"],
    a: 2,
    pembahasan: "Cek dulu angka satuan, lalu angka indeks, baru hitung penuh:<ul><li>360.316 × 269 vs 230.533 × 418. Satuan sama (4). Indeks: 1 × 8 → 8, sedangkan 7 × 4 → 1. Berbeda, salah.</li><li>393.008 × 443 vs 539.131 × 319. Satuan: 8 × 3 → 4, sedangkan 1 × 9 → 9. Berbeda, salah.</li><li><b>234.515 × 229 vs 346.477 × 155. Satuan (5) dan indeks (8) sama. Hitung: 1.513 = 1.513, BENAR.</b></li><li>472.992 × 111 vs 139.638 × 379. Satuan sama (2). Indeks: 6 × 3 → 9, sedangkan 3 × 1 → 3. Berbeda, salah.</li><li>352.704 × 321 vs 165.636 × 704. Satuan (4) dan indeks (9) sama. Hitung: 501 ≠ 516, salah.</li></ul>"
  },
  { // No 72 (Sulit)
    sub: "Numerik (Berhitung)", q: "Museum mengatur jadwal rombongan pengunjung selama dua musim liburan. Manakah pasangan operasi dengan hasil akhir sama?",
    opt: ["841.464 ÷ 403 sama dengan 179 × 12", "887.096 ÷ 434 sama dengan 161 × 14", "782.808 ÷ 193 sama dengan 297 × 13", "264.552 ÷ 146 sama dengan 151 × 12", "511.266 ÷ 329 sama dengan 121 × 14"],
    a: 3,
    pembahasan: "Cek dulu angka satuan, lalu angka indeks, baru hitung penuh:<ul><li>841.464 vs 179 × 12 × 403. Satuan sama (4). Indeks: 9, sedangkan 8 × 3 × 7 → 6. Berbeda, salah.</li><li>887.096 vs 161 × 14 × 434. Satuan sama (6). Indeks: 2, sedangkan 8 × 5 × 2 → 8. Berbeda, salah.</li><li>782.808 vs 297 × 13 × 193. Satuan: 8, sedangkan 7 × 3 × 3 → 3. Berbeda, salah.</li><li><b>264.552 vs 151 × 12 × 146. Satuan (2) dan indeks (6) sama. Hitung: 1.812 = 1.812, BENAR.</b></li><li>511.266 vs 121 × 14 × 329. Satuan sama (6). Indeks: 3, sedangkan 4 × 5 × 5 → 1. Berbeda, salah.</li></ul>"
  },
  { // No 73 (Sulit)
    sub: "Numerik (Berhitung)", q: "Industri pengalengan ikan membandingkan kaleng dari dua jalur. Pasangan operasi hitung yang bernilai sama adalah ....",
    opt: ["7.650 × 29 sama dengan 6.425 × 34", "7.275 × 69 sama dengan 5.375 × 97", "8.525 × 18 sama dengan 6.875 × 22", "3.225 × 86 sama dengan 6.550 × 43", "2.200 × 24 sama dengan 1.100 × 48"],
    a: 4,
    pembahasan: "Cek dulu angka satuan, lalu angka indeks, baru hitung penuh:<ul><li>7.650 × 29 vs 6.425 × 34. Satuan sama (0). Indeks: 9 × 2 → 9, sedangkan 8 × 7 → 2. Berbeda, salah.</li><li>7.275 × 69 vs 5.375 × 97. Satuan sama (5). Indeks: 3 × 6 → 9, sedangkan 2 × 7 → 5. Berbeda, salah.</li><li>8.525 × 18 vs 6.875 × 22. Satuan sama (0). Indeks: 2 × 9 → 9, sedangkan 8 × 4 → 5. Berbeda, salah.</li><li>3.225 × 86 vs 6.550 × 43. Satuan sama (0). Indeks: 3 × 5 → 6, sedangkan 7 × 7 → 4. Berbeda, salah.</li><li><b>2.200 × 24 vs 1.100 × 48. Satuan (0) dan indeks (6) sama. Hitung: 52.800 = 52.800, BENAR.</b></li></ul>"
  },
  { // No 74 (Sulit)
    sub: "Numerik (Berhitung)", q: "Penjual bibit tanaman menyiapkan polybag untuk dua proyek. Perhitungan manakah yang kedua hasilnya setara?",
    opt: ["384 × 545 sama dengan 305 × 654", "417 × 129 sama dengan 387 × 139", "900 × 134 sama dengan 310 × 402", "926 × 244 sama dengan 483 × 463", "884 × 311 sama dengan 627 × 442"],
    a: 1,
    pembahasan: "Cek dulu angka satuan, lalu angka indeks, baru hitung penuh:<ul><li>384 × 545 vs 305 × 654. Satuan (0) dan indeks (3) sama. Hitung: 209.280 ≠ 199.470, salah.</li><li><b>417 × 129 vs 387 × 139. Satuan (3) dan indeks (9) sama. Hitung: 53.793 = 53.793, BENAR.</b></li><li>900 × 134 vs 310 × 402. Satuan sama (0). Indeks: 9 × 8 → 9, sedangkan 4 × 6 → 6. Berbeda, salah.</li><li>926 × 244 vs 483 × 463. Satuan: 6 × 4 → 4, sedangkan 3 × 3 → 9. Berbeda, salah.</li><li>884 × 311 vs 627 × 442. Satuan sama (4). Indeks: 2 × 5 → 1, sedangkan 6 × 1 → 6. Berbeda, salah.</li></ul>"
  },
  { // No 75 (Sulit)
    sub: "Numerik (Berhitung)", q: "Manajer hotel menghitung perlengkapan mandi untuk dua gedung. Pasangan hitungan yang tepat adalah ....",
    opt: ["663 × 66 sama dengan 744.141 ÷ 17", "578 × 98 sama dengan 793.016 ÷ 14", "346 × 27 sama dengan 205.744 ÷ 22", "458 × 93 sama dengan 979.777 ÷ 23", "136 × 37 sama dengan 121.128 ÷ 24"],
    a: 1,
    pembahasan: "Cek dulu angka satuan, lalu angka indeks, baru hitung penuh:<ul><li>663 × 66 × 17 vs 744.141. Satuan: 3 × 6 × 7 → 6, sedangkan 1. Berbeda, salah.</li><li><b>578 × 98 × 14 vs 793.016. Satuan (6) dan indeks (8) sama. Hitung: 56.644 = 56.644, BENAR.</b></li><li>346 × 27 × 22 vs 205.744. Satuan sama (4). Indeks: 4 × 9 × 4 → 9, sedangkan 4. Berbeda, salah.</li><li>458 × 93 × 23 vs 979.777. Satuan: 8 × 3 × 3 → 2, sedangkan 7. Berbeda, salah.</li><li>136 × 37 × 24 vs 121.128. Satuan (8) dan indeks (6) sama. Hitung: 5.032 ≠ 5.047, salah.</li></ul>"
  },
  { // No 76 (Sulit)
    sub: "Numerik (Berhitung)", q: "Perusahaan seluler mendistribusikan kartu perdana ke dua regional. Manakah pasangan operasi dengan hasil akhir sama?",
    opt: ["22.250 × 86 sama dengan 20.000 × 89", "202.215 ÷ 61 sama dengan 260 × 13", "534 × 50 sama dengan 373.800 ÷ 14", "427.516 ÷ 34 sama dengan 264.159 ÷ 21", "98.250 × 30 sama dengan 64.000 × 45"],
    a: 2,
    pembahasan: "Cek dulu angka satuan, lalu angka indeks, baru hitung penuh:<ul><li>22.250 × 86 vs 20.000 × 89. Satuan sama (0). Indeks: 2 × 5 → 1, sedangkan 2 × 8 → 7. Berbeda, salah.</li><li>202.215 vs 260 × 13 × 61. Satuan: 5, sedangkan 0 × 3 × 1 → 0. Berbeda, salah.</li><li><b>534 × 50 × 14 vs 373.800. Satuan (0) dan indeks (3) sama. Hitung: 26.700 = 26.700, BENAR.</b></li><li>427.516 × 21 vs 264.159 × 34. Satuan sama (6). Indeks: 7 × 3 → 3, sedangkan 9 × 7 → 9. Berbeda, salah.</li><li>98.250 × 30 vs 64.000 × 45. Satuan (0) dan indeks (9) sama. Hitung: 2.947.500 ≠ 2.880.000, salah.</li></ul>"
  },
  { // No 77 (Sulit)
    sub: "Numerik (Berhitung)", q: "Pabrik pakan ternak menimbang keluaran dua mesin pencampur. Pasangan operasi hitung yang bernilai sama adalah ....",
    opt: ["18 × 316 sama dengan 73.749 ÷ 13", "16 × 121 sama dengan 50.726 ÷ 26", "30 × 260 sama dengan 93.780 ÷ 12", "17 × 126 sama dengan 34.272 ÷ 16", "24 × 109 sama dengan 75.719 ÷ 29"],
    a: 3,
    pembahasan: "Cek dulu angka satuan, lalu angka indeks, baru hitung penuh:<ul><li>18 × 316 × 13 vs 73.749. Satuan: 8 × 6 × 3 → 4, sedangkan 9. Berbeda, salah.</li><li>16 × 121 × 26 vs 50.726. Satuan sama (6). Indeks: 7 × 4 × 8 → 8, sedangkan 2. Berbeda, salah.</li><li>30 × 260 × 12 vs 93.780. Satuan (0) dan indeks (9) sama. Hitung: 7.800 ≠ 7.815, salah.</li><li><b>17 × 126 × 16 vs 34.272. Satuan (2) dan indeks (9) sama. Hitung: 2.142 = 2.142, BENAR.</b></li><li>24 × 109 × 29 vs 75.719. Satuan: 4 × 9 × 9 → 4, sedangkan 9. Berbeda, salah.</li></ul>"
  },
  { // No 78 (Sulit)
    sub: "Numerik (Berhitung)", q: "Panitia lomba lari menyiapkan air minum di dua pos. Perhitungan manakah yang kedua hasilnya setara?",
    opt: ["138.680 ÷ 40 sama dengan 260.025 ÷ 75", "163.450 ÷ 50 sama dengan 299.368 ÷ 92", "514.750 ÷ 71 sama dengan 238.920 ÷ 33", "863.706 ÷ 41 sama dengan 568.647 ÷ 27", "701.961 ÷ 41 sama dengan 274.016 ÷ 16"],
    a: 0,
    pembahasan: "Cek dulu angka satuan, lalu angka indeks, baru hitung penuh:<ul><li><b>138.680 × 75 vs 260.025 × 40. Satuan (0) dan indeks (6) sama. Hitung: 3.467 = 3.467, BENAR.</b></li><li>163.450 × 92 vs 299.368 × 50. Satuan sama (0). Indeks: 1 × 2 → 2, sedangkan 1 × 5 → 5. Berbeda, salah.</li><li>514.750 × 33 vs 238.920 × 71. Satuan sama (0). Indeks: 4 × 6 → 6, sedangkan 6 × 8 → 3. Berbeda, salah.</li><li>863.706 × 27 vs 568.647 × 41. Satuan: 6 × 7 → 2, sedangkan 7 × 1 → 7. Berbeda, salah.</li><li>701.961 × 16 vs 274.016 × 41. Satuan sama (6). Indeks: 6 × 7 → 6, sedangkan 2 × 5 → 1. Berbeda, salah.</li></ul>"
  },
  { // No 79 (Sulit)
    sub: "Numerik (Berhitung)", q: "Pengelola pasar mencatat retribusi dari dua deretan kios. Pasangan hitungan yang tepat adalah ....",
    opt: ["42 × 105 sama dengan 52.920 ÷ 12", "33 × 191 sama dengan 94.470 ÷ 15", "12 × 351 sama dengan 71.774 ÷ 17", "23 × 180 sama dengan 94.990 ÷ 23", "33 × 140 sama dengan 78.625 ÷ 17"],
    a: 0,
    pembahasan: "Cek dulu angka satuan, lalu angka indeks, baru hitung penuh:<ul><li><b>42 × 105 × 12 vs 52.920. Satuan (0) dan indeks (9) sama. Hitung: 4.410 = 4.410, BENAR.</b></li><li>33 × 191 × 15 vs 94.470. Satuan: 3 × 1 × 5 → 5, sedangkan 0. Berbeda, salah.</li><li>12 × 351 × 17 vs 71.774. Satuan sama (4). Indeks: 3 × 9 × 8 → 9, sedangkan 8. Berbeda, salah.</li><li>23 × 180 × 23 vs 94.990. Satuan sama (0). Indeks: 5 × 9 × 5 → 9, sedangkan 4. Berbeda, salah.</li><li>33 × 140 × 17 vs 78.625. Satuan: 3 × 0 × 7 → 0, sedangkan 5. Berbeda, salah.</li></ul>"
  },
  { // No 80 (Sulit)
    sub: "Numerik (Berhitung)", q: "Perakit sepeda memeriksa jari-jari roda untuk dua pesanan. Manakah pasangan operasi dengan hasil akhir sama?",
    opt: ["615 × 99 sama dengan 791.570 ÷ 13", "580 × 84 sama dengan 682.080 ÷ 14", "830 × 95 sama dengan 946.320 ÷ 12", "239 × 93 sama dengan 688.727 ÷ 31", "338 × 74 sama dengan 975.858 ÷ 39"],
    a: 1,
    pembahasan: "Cek dulu angka satuan, lalu angka indeks, baru hitung penuh:<ul><li>615 × 99 × 13 vs 791.570. Satuan: 5 × 9 × 3 → 5, sedangkan 0. Berbeda, salah.</li><li><b>580 × 84 × 14 vs 682.080. Satuan (0) dan indeks (6) sama. Hitung: 48.720 = 48.720, BENAR.</b></li><li>830 × 95 × 12 vs 946.320. Satuan sama (0). Indeks: 2 × 5 × 3 → 3, sedangkan 6. Berbeda, salah.</li><li>239 × 93 × 31 vs 688.727. Satuan sama (7). Indeks: 5 × 3 × 4 → 6, sedangkan 2. Berbeda, salah.</li><li>338 × 74 × 39 vs 975.858. Satuan sama (8). Indeks: 5 × 2 × 3 → 3, sedangkan 6. Berbeda, salah.</li></ul>"
  },
  { // No 81 (Sulit)
    sub: "Numerik (Berhitung)", q: "Perkebunan kopi membandingkan bobot panen dua musim. Pasangan operasi hitung yang bernilai sama adalah ....",
    opt: ["866.476 ÷ 26 sama dengan 867 × 38", "175.644 ÷ 82 sama dengan 158 × 14", "843.262 ÷ 31 sama dengan 938 × 29", "409.344 ÷ 32 sama dengan 151 × 82", "375.592 ÷ 38 sama dengan 716 × 14"],
    a: 2,
    pembahasan: "Cek dulu angka satuan, lalu angka indeks, baru hitung penuh:<ul><li>866.476 vs 867 × 38 × 26. Satuan sama (6). Indeks: 1, sedangkan 3 × 2 × 8 → 3. Berbeda, salah.</li><li>175.644 vs 158 × 14 × 82. Satuan sama (4). Indeks: 9, sedangkan 5 × 5 × 1 → 7. Berbeda, salah.</li><li><b>843.262 vs 938 × 29 × 31. Satuan (2) dan indeks (7) sama. Hitung: 27.202 = 27.202, BENAR.</b></li><li>409.344 vs 151 × 82 × 32. Satuan sama (4). Indeks: 6, sedangkan 7 × 1 × 5 → 8. Berbeda, salah.</li><li>375.592 vs 716 × 14 × 38. Satuan sama (2). Indeks: 4, sedangkan 5 × 5 × 2 → 5. Berbeda, salah.</li></ul>"
  },
  { // No 82 (Sulit)
    sub: "Numerik (Berhitung)", q: "Dinas pendidikan mengirim modul ke dua gugus sekolah. Perhitungan manakah yang kedua hasilnya setara?",
    opt: ["6.600 × 688 sama dengan 4.900 × 946", "6.550 × 963 sama dengan 8.325 × 786", "8.150 × 537 sama dengan 8.950 × 489", "5.400 × 940 sama dengan 6.650 × 752", "9.300 × 469 sama dengan 5.525 × 804"],
    a: 2,
    pembahasan: "Cek dulu angka satuan, lalu angka indeks, baru hitung penuh:<ul><li>6.600 × 688 vs 4.900 × 946. Satuan sama (0). Indeks: 3 × 4 → 3, sedangkan 4 × 1 → 4. Berbeda, salah.</li><li>6.550 × 963 vs 8.325 × 786. Satuan (0) dan indeks (9) sama. Hitung: 6.307.650 ≠ 6.543.450, salah.</li><li><b>8.150 × 537 vs 8.950 × 489. Satuan (0) dan indeks (3) sama. Hitung: 4.376.550 = 4.376.550, BENAR.</b></li><li>5.400 × 940 vs 6.650 × 752. Satuan sama (0). Indeks: 9 × 4 → 9, sedangkan 8 × 5 → 4. Berbeda, salah.</li><li>9.300 × 469 vs 5.525 × 804. Satuan sama (0). Indeks: 3 × 1 → 3, sedangkan 8 × 3 → 6. Berbeda, salah.</li></ul>"
  },
  { // No 83 (Sulit)
    sub: "Numerik (Berhitung)", q: "Toko alat olahraga menghitung bola yang diterima dua klub. Pasangan hitungan yang tepat adalah ....",
    opt: ["574.080 ÷ 368 sama dengan 125 × 12", "759.915 ÷ 433 sama dengan 112 × 15", "773.916 ÷ 123 sama dengan 291 × 22", "737.472 ÷ 167 sama dengan 189 × 24", "682.465 ÷ 155 sama dengan 259 × 17"],
    a: 4,
    pembahasan: "Cek dulu angka satuan, lalu angka indeks, baru hitung penuh:<ul><li>574.080 vs 125 × 12 × 368. Satuan sama (0). Indeks: 6, sedangkan 8 × 3 × 8 → 3. Berbeda, salah.</li><li>759.915 vs 112 × 15 × 433. Satuan: 5, sedangkan 2 × 5 × 3 → 0. Berbeda, salah.</li><li>773.916 vs 291 × 22 × 123. Satuan sama (6). Indeks: 6, sedangkan 3 × 4 × 6 → 9. Berbeda, salah.</li><li>737.472 vs 189 × 24 × 167. Satuan sama (2). Indeks: 3, sedangkan 9 × 6 × 5 → 9. Berbeda, salah.</li><li><b>682.465 vs 259 × 17 × 155. Satuan (5) dan indeks (4) sama. Hitung: 4.403 = 4.403, BENAR.</b></li></ul>"
  },
  { // No 84 (Sulit)
    sub: "Numerik (Berhitung)", q: "Pabrik kemasan menentukan jumlah gelas plastik per kontainer. Manakah pasangan operasi dengan hasil akhir sama?",
    opt: ["814.191 ÷ 849 sama dengan 843.030 ÷ 870", "5.075 × 916 sama dengan 5.725 × 812", "766.992 ÷ 551 sama dengan 126 × 12", "7.925 × 340 sama dengan 8.300 × 317", "332 × 25 sama dengan 922.965 ÷ 111"],
    a: 1,
    pembahasan: "Cek dulu angka satuan, lalu angka indeks, baru hitung penuh:<ul><li>814.191 × 870 vs 843.030 × 849. Satuan (0) dan indeks (9) sama. Hitung: 959 ≠ 969, salah.</li><li><b>5.075 × 916 vs 5.725 × 812. Satuan (0) dan indeks (2) sama. Hitung: 4.648.700 = 4.648.700, BENAR.</b></li><li>766.992 vs 126 × 12 × 551. Satuan sama (2). Indeks: 3, sedangkan 9 × 3 × 2 → 9. Berbeda, salah.</li><li>7.925 × 340 vs 8.300 × 317. Satuan sama (0). Indeks: 5 × 7 → 8, sedangkan 2 × 2 → 4. Berbeda, salah.</li><li>332 × 25 × 111 vs 922.965. Satuan: 2 × 5 × 1 → 0, sedangkan 5. Berbeda, salah.</li></ul>"
  },
  { // No 85 (Sulit)
    sub: "Numerik (Berhitung)", q: "Perusahaan tambang mengatur perjalanan truk dari dua lokasi. Pasangan operasi hitung yang bernilai sama adalah ....",
    opt: ["4.350 × 40 sama dengan 6.100 × 29", "1.875 × 36 sama dengan 1.300 × 45", "9.350 × 14 sama dengan 1.725 × 68", "4.125 × 42 sama dengan 9.825 × 18", "1.950 × 76 sama dengan 3.800 × 39"],
    a: 4,
    pembahasan: "Cek dulu angka satuan, lalu angka indeks, baru hitung penuh:<ul><li>4.350 × 40 vs 6.100 × 29. Satuan sama (0). Indeks: 3 × 4 → 3, sedangkan 7 × 2 → 5. Berbeda, salah.</li><li>1.875 × 36 vs 1.300 × 45. Satuan (0) dan indeks (9) sama. Hitung: 67.500 ≠ 58.500, salah.</li><li>9.350 × 14 vs 1.725 × 68. Satuan sama (0). Indeks: 8 × 5 → 4, sedangkan 6 × 5 → 3. Berbeda, salah.</li><li>4.125 × 42 vs 9.825 × 18. Satuan (0) dan indeks (9) sama. Hitung: 173.250 ≠ 176.850, salah.</li><li><b>1.950 × 76 vs 3.800 × 39. Satuan (0) dan indeks (6) sama. Hitung: 148.200 = 148.200, BENAR.</b></li></ul>"
  },
  { // No 86 (Sulit)
    sub: "Numerik (Berhitung)", q: "Konveksi kaus membagi pekerjaan sablon kepada dua tim. Perhitungan manakah yang kedua hasilnya setara?",
    opt: ["90.616 ÷ 964 sama dengan 85.634 ÷ 911", "1.050 × 42 sama dengan 2.350 × 18", "58.176 ÷ 606 sama dengan 53.732 ÷ 532", "861 × 27 sama dengan 488.397 ÷ 21", "115.089 ÷ 39 sama dengan 232 × 13"],
    a: 0,
    pembahasan: "Cek dulu angka satuan, lalu angka indeks, baru hitung penuh:<ul><li><b>90.616 × 911 vs 85.634 × 964. Satuan (6) dan indeks (8) sama. Hitung: 94 = 94, BENAR.</b></li><li>1.050 × 42 vs 2.350 × 18. Satuan (0) dan indeks (9) sama. Hitung: 44.100 ≠ 42.300, salah.</li><li>58.176 × 532 vs 53.732 × 606. Satuan sama (2). Indeks: 9 × 1 → 9, sedangkan 2 × 3 → 6. Berbeda, salah.</li><li>861 × 27 × 21 vs 488.397. Satuan sama (7). Indeks: 6 × 9 × 3 → 9, sedangkan 3. Berbeda, salah.</li><li>115.089 vs 232 × 13 × 39. Satuan: 9, sedangkan 2 × 3 × 9 → 4. Berbeda, salah.</li></ul>"
  },
  { // No 87 (Sulit)
    sub: "Numerik (Berhitung)", q: "Lumbung pangan memeriksa cadangan jagung di dua bangunan. Pasangan hitungan yang tepat adalah ....",
    opt: ["359.775 ÷ 2.925 sama dengan 477.900 ÷ 4.425", "407.500 ÷ 4.075 sama dengan 396.750 ÷ 3.450", "622.625 ÷ 2.125 sama dengan 770.400 ÷ 2.675", "770.000 ÷ 1.400 sama dengan 672.000 ÷ 1.200", "906.950 ÷ 9.350 sama dengan 914.225 ÷ 9.425"],
    a: 4,
    pembahasan: "Cek dulu angka satuan, lalu angka indeks, baru hitung penuh:<ul><li>359.775 × 4.425 vs 477.900 × 2.925. Satuan: 5 × 5 → 5, sedangkan 0 × 5 → 0. Berbeda, salah.</li><li>407.500 × 3.450 vs 396.750 × 4.075. Satuan (0) dan indeks (3) sama. Hitung: 100 ≠ 115, salah.</li><li>622.625 × 2.675 vs 770.400 × 2.125. Satuan: 5 × 5 → 5, sedangkan 0 × 5 → 0. Berbeda, salah.</li><li>770.000 × 1.200 vs 672.000 × 1.400. Satuan sama (0). Indeks: 5 × 3 → 6, sedangkan 6 × 5 → 3. Berbeda, salah.</li><li><b>906.950 × 9.425 vs 914.225 × 9.350. Satuan (0) dan indeks (4) sama. Hitung: 97 = 97, BENAR.</b></li></ul>"
  },
  { // No 88 (Sulit)
    sub: "Numerik (Berhitung)", q: "Pengelola kereta barang menyusun muatan dua rangkaian. Manakah pasangan operasi dengan hasil akhir sama?",
    opt: ["803.376 ÷ 56 sama dengan 802 × 18", "390.717 ÷ 27 sama dengan 509 × 29", "719.104 ÷ 53 sama dengan 202 × 64", "797.355 ÷ 39 sama dengan 700 × 29", "442.368 ÷ 54 sama dengan 128 × 64"],
    a: 4,
    pembahasan: "Cek dulu angka satuan, lalu angka indeks, baru hitung penuh:<ul><li>803.376 vs 802 × 18 × 56. Satuan (6) dan indeks (9) sama. Hitung: 14.346 ≠ 14.436, salah.</li><li>390.717 vs 509 × 29 × 27. Satuan (7) dan indeks (9) sama. Hitung: 14.471 ≠ 14.761, salah.</li><li>719.104 vs 202 × 64 × 53. Satuan sama (4). Indeks: 4, sedangkan 4 × 1 × 8 → 5. Berbeda, salah.</li><li>797.355 vs 700 × 29 × 39. Satuan: 5, sedangkan 0 × 9 × 9 → 0. Berbeda, salah.</li><li><b>442.368 vs 128 × 64 × 54. Satuan (8) dan indeks (9) sama. Hitung: 8.192 = 8.192, BENAR.</b></li></ul>"
  },
  { // No 89 (Sulit)
    sub: "Numerik (Berhitung)", q: "Produsen cokelat menghitung keping yang dikemas dalam dua edisi. Pasangan operasi hitung yang bernilai sama adalah ....",
    opt: ["345.600 ÷ 9.600 sama dengan 181.350 ÷ 6.975", "722.500 ÷ 7.225 sama dengan 587.500 ÷ 5.875", "109 × 895 sama dengan 550 × 179", "35 × 203 sama dengan 85.440 ÷ 12", "51.984 ÷ 19 sama dengan 15 × 152"],
    a: 1,
    pembahasan: "Cek dulu angka satuan, lalu angka indeks, baru hitung penuh:<ul><li>345.600 × 6.975 vs 181.350 × 9.600. Satuan (0) dan indeks (9) sama. Hitung: 36 ≠ 26, salah.</li><li><b>722.500 × 5.875 vs 587.500 × 7.225. Satuan (0) dan indeks (4) sama. Hitung: 100 = 100, BENAR.</b></li><li>109 × 895 vs 550 × 179. Satuan: 9 × 5 → 5, sedangkan 0 × 9 → 0. Berbeda, salah.</li><li>35 × 203 × 12 vs 85.440. Satuan (0) dan indeks (3) sama. Hitung: 7.105 ≠ 7.120, salah.</li><li>51.984 vs 15 × 152 × 19. Satuan: 4, sedangkan 5 × 2 × 9 → 0. Berbeda, salah.</li></ul>"
  },
  { // No 90 (Sulit)
    sub: "Numerik (Berhitung)", q: "Kantor kelurahan membagikan formulir kepada dua dusun. Perhitungan manakah yang kedua hasilnya setara?",
    opt: ["196 × 16 sama dengan 879.811 ÷ 281", "268.500 ÷ 8.950 sama dengan 202.500 ÷ 8.100", "7.225 × 46 sama dengan 9.775 × 34", "324.207 ÷ 153 sama dengan 148 × 13", "889.350 ÷ 9.075 sama dengan 983.650 ÷ 9.550"],
    a: 2,
    pembahasan: "Cek dulu angka satuan, lalu angka indeks, baru hitung penuh:<ul><li>196 × 16 × 281 vs 879.811. Satuan: 6 × 6 × 1 → 6, sedangkan 1. Berbeda, salah.</li><li>268.500 × 8.100 vs 202.500 × 8.950. Satuan (0) dan indeks (9) sama. Hitung: 30 ≠ 25, salah.</li><li><b>7.225 × 46 vs 9.775 × 34. Satuan (0) dan indeks (7) sama. Hitung: 332.350 = 332.350, BENAR.</b></li><li>324.207 vs 148 × 13 × 153. Satuan: 7, sedangkan 8 × 3 × 3 → 2. Berbeda, salah.</li><li>889.350 × 9.550 vs 983.650 × 9.075. Satuan sama (0). Indeks: 6 × 1 → 6, sedangkan 4 × 3 → 3. Berbeda, salah.</li></ul>"
  },
  { // No 91 (Sulit)
    sub: "Numerik (Berhitung)", q: "Pabrik ban mengaudit hasil produksi dua triwulan. Pasangan hitungan yang tepat adalah ....",
    opt: ["25.250 × 48 sama dengan 50.500 × 24", "46.500 × 35 sama dengan 24.250 × 70", "29.750 × 32 sama dengan 26.500 × 34", "61.750 × 78 sama dengan 85.000 × 57", "37.750 × 58 sama dengan 74.000 × 29"],
    a: 0,
    pembahasan: "Cek dulu angka satuan, lalu angka indeks, baru hitung penuh:<ul><li><b>25.250 × 48 vs 50.500 × 24. Satuan (0) dan indeks (6) sama. Hitung: 1.212.000 = 1.212.000, BENAR.</b></li><li>46.500 × 35 vs 24.250 × 70. Satuan sama (0). Indeks: 6 × 8 → 3, sedangkan 4 × 7 → 1. Berbeda, salah.</li><li>29.750 × 32 vs 26.500 × 34. Satuan sama (0). Indeks: 5 × 5 → 7, sedangkan 4 × 7 → 1. Berbeda, salah.</li><li>61.750 × 78 vs 85.000 × 57. Satuan sama (0). Indeks: 1 × 6 → 6, sedangkan 4 × 3 → 3. Berbeda, salah.</li><li>37.750 × 58 vs 74.000 × 29. Satuan sama (0). Indeks: 4 × 4 → 7, sedangkan 2 × 2 → 4. Berbeda, salah.</li></ul>"
  },
  { // No 92 (Sulit)
    sub: "Numerik (Berhitung)", q: "Sentra garam membandingkan hasil dari dua hamparan tambak. Manakah pasangan operasi dengan hasil akhir sama?",
    opt: ["41.650 ÷ 25 sama dengan 14 × 119", "23.000 × 344 sama dengan 44.500 × 184", "46.403 ÷ 947 sama dengan 14.160 ÷ 240", "18 × 448 sama dengan 96.828 ÷ 12", "97.682 ÷ 169 sama dengan 67.592 ÷ 119"],
    a: 0,
    pembahasan: "Cek dulu angka satuan, lalu angka indeks, baru hitung penuh:<ul><li><b>41.650 vs 14 × 119 × 25. Satuan (0) dan indeks (7) sama. Hitung: 1.666 = 1.666, BENAR.</b></li><li>23.000 × 344 vs 44.500 × 184. Satuan sama (0). Indeks: 5 × 2 → 1, sedangkan 4 × 4 → 7. Berbeda, salah.</li><li>46.403 × 240 vs 14.160 × 947. Satuan sama (0). Indeks: 8 × 6 → 3, sedangkan 3 × 2 → 6. Berbeda, salah.</li><li>18 × 448 × 12 vs 96.828. Satuan sama (8). Indeks: 9 × 7 × 3 → 9, sedangkan 6. Berbeda, salah.</li><li>97.682 × 119 vs 67.592 × 169. Satuan sama (8). Indeks: 5 × 2 → 1, sedangkan 2 × 7 → 5. Berbeda, salah.</li></ul>"
  },
  { // No 93 (Sulit)
    sub: "Numerik (Berhitung)", q: "Penyedia alat tulis melayani tender pensil untuk dua lembaga. Pasangan operasi hitung yang bernilai sama adalah ....",
    opt: ["259 × 38 sama dengan 994.547 ÷ 101", "205 × 26 sama dengan 539.845 ÷ 101", "205 × 38 sama dengan 981.540 ÷ 126", "308 × 16 sama dengan 619.668 ÷ 126", "268 × 34 sama dengan 967.462 ÷ 106"],
    a: 2,
    pembahasan: "Cek dulu angka satuan, lalu angka indeks, baru hitung penuh:<ul><li>259 × 38 × 101 vs 994.547. Satuan: 9 × 8 × 1 → 2, sedangkan 7. Berbeda, salah.</li><li>205 × 26 × 101 vs 539.845. Satuan: 5 × 6 × 1 → 0, sedangkan 5. Berbeda, salah.</li><li><b>205 × 38 × 126 vs 981.540. Satuan (0) dan indeks (9) sama. Hitung: 7.790 = 7.790, BENAR.</b></li><li>308 × 16 × 126 vs 619.668. Satuan (8) dan indeks (9) sama. Hitung: 4.928 ≠ 4.918, salah.</li><li>268 × 34 × 106 vs 967.462. Satuan sama (2). Indeks: 7 × 7 × 7 → 1, sedangkan 7. Berbeda, salah.</li></ul>"
  },
  { // No 94 (Sulit)
    sub: "Numerik (Berhitung)", q: "Pusat data mengatur berkas cadangan pada dua server. Perhitungan manakah yang kedua hasilnya setara?",
    opt: ["102 × 91 sama dengan 984.952 ÷ 106", "276 × 28 sama dengan 858.363 ÷ 111", "103 × 94 sama dengan 987.564 ÷ 102", "386 × 15 sama dengan 632.745 ÷ 109", "116 × 58 sama dengan 822.036 ÷ 122"],
    a: 2,
    pembahasan: "Cek dulu angka satuan, lalu angka indeks, baru hitung penuh:<ul><li>102 × 91 × 106 vs 984.952. Satuan sama (2). Indeks: 3 × 1 × 7 → 3, sedangkan 1. Berbeda, salah.</li><li>276 × 28 × 111 vs 858.363. Satuan: 6 × 8 × 1 → 8, sedangkan 3. Berbeda, salah.</li><li><b>103 × 94 × 102 vs 987.564. Satuan (4) dan indeks (3) sama. Hitung: 9.682 = 9.682, BENAR.</b></li><li>386 × 15 × 109 vs 632.745. Satuan: 6 × 5 × 9 → 0, sedangkan 5. Berbeda, salah.</li><li>116 × 58 × 122 vs 822.036. Satuan sama (6). Indeks: 8 × 4 × 5 → 7, sedangkan 3. Berbeda, salah.</li></ul>"
  },
  { // No 95 (Sulit)
    sub: "Numerik (Berhitung)", q: "Eksportir rempah menata sachet lada untuk dua negara tujuan. Pasangan hitungan yang tepat adalah ....",
    opt: ["57.960 ÷ 12 sama dengan 49 × 105", "96.968 ÷ 23 sama dengan 31 × 136", "60.099 ÷ 13 sama dengan 26 × 201", "76.160 ÷ 34 sama dengan 12 × 160", "47.616 ÷ 24 sama dengan 14 × 124"],
    a: 1,
    pembahasan: "Cek dulu angka satuan, lalu angka indeks, baru hitung penuh:<ul><li>57.960 vs 49 × 105 × 12. Satuan (0) dan indeks (9) sama. Hitung: 4.830 ≠ 5.145, salah.</li><li><b>96.968 vs 31 × 136 × 23. Satuan (8) dan indeks (2) sama. Hitung: 4.216 = 4.216, BENAR.</b></li><li>60.099 vs 26 × 201 × 13. Satuan: 9, sedangkan 6 × 1 × 3 → 8. Berbeda, salah.</li><li>76.160 vs 12 × 160 × 34. Satuan sama (0). Indeks: 2, sedangkan 3 × 7 × 7 → 3. Berbeda, salah.</li><li>47.616 vs 14 × 124 × 24. Satuan: 6, sedangkan 4 × 4 × 4 → 4. Berbeda, salah.</li></ul>"
  },
  { // No 96 (Sulit)
    sub: "Numerik (Berhitung)", q: "Pengelola asrama menghitung jatah makan penghuni dua blok. Manakah pasangan operasi dengan hasil akhir sama?",
    opt: ["92.070 ÷ 682 sama dengan 15.250 ÷ 122", "88.236 ÷ 817 sama dengan 78.422 ÷ 694", "12.886 ÷ 758 sama dengan 13.447 ÷ 791", "41.844 ÷ 634 sama dengan 40.432 ÷ 722", "33.460 ÷ 956 sama dengan 16.280 ÷ 407"],
    a: 2,
    pembahasan: "Cek dulu angka satuan, lalu angka indeks, baru hitung penuh:<ul><li>92.070 × 122 vs 15.250 × 682. Satuan sama (0). Indeks: 9 × 5 → 9, sedangkan 4 × 7 → 1. Berbeda, salah.</li><li>88.236 × 694 vs 78.422 × 817. Satuan sama (4). Indeks: 9 × 1 → 9, sedangkan 5 × 7 → 8. Berbeda, salah.</li><li><b>12.886 × 791 vs 13.447 × 758. Satuan (6) dan indeks (2) sama. Hitung: 17 = 17, BENAR.</b></li><li>41.844 × 722 vs 40.432 × 634. Satuan sama (8). Indeks: 3 × 2 → 6, sedangkan 4 × 4 → 7. Berbeda, salah.</li><li>33.460 × 407 vs 16.280 × 956. Satuan sama (0). Indeks: 7 × 2 → 5, sedangkan 8 × 2 → 7. Berbeda, salah.</li></ul>"
  },
  { // No 97 (Sulit)
    sub: "Numerik (Berhitung)", q: "Pabrik suku cadang memeriksa baut pada dua rangkaian perakitan. Pasangan operasi hitung yang bernilai sama adalah ....",
    opt: ["718.025 ÷ 9.325 sama dengan 352.275 ÷ 4.575", "153.900 ÷ 4.275 sama dengan 387.550 ÷ 8.425", "335.500 ÷ 7.625 sama dengan 268.250 ÷ 9.250", "164.450 ÷ 7.475 sama dengan 231.250 ÷ 6.250", "518.000 ÷ 2.000 sama dengan 475.800 ÷ 1.950"],
    a: 0,
    pembahasan: "Cek dulu angka satuan, lalu angka indeks, baru hitung penuh:<ul><li><b>718.025 × 4.575 vs 352.275 × 9.325. Satuan (5) dan indeks (6) sama. Hitung: 77 = 77, BENAR.</b></li><li>153.900 × 8.425 vs 387.550 × 4.275. Satuan (0) dan indeks (9) sama. Hitung: 36 ≠ 46, salah.</li><li>335.500 × 9.250 vs 268.250 × 7.625. Satuan sama (0). Indeks: 7 × 7 → 4, sedangkan 5 × 2 → 1. Berbeda, salah.</li><li>164.450 × 6.250 vs 231.250 × 7.475. Satuan sama (0). Indeks: 2 × 4 → 8, sedangkan 4 × 5 → 2. Berbeda, salah.</li><li>518.000 × 1.950 vs 475.800 × 2.000. Satuan (0) dan indeks (3) sama. Hitung: 259 ≠ 244, salah.</li></ul>"
  },
  { // No 98 (Sulit)
    sub: "Numerik (Berhitung)", q: "Petani bawang memperhitungkan umbi tanam untuk dua ladang. Perhitungan manakah yang kedua hasilnya setara?",
    opt: ["37.500 × 550 sama dengan 32.750 × 660", "12.750 × 538 sama dengan 67.250 × 102", "38.000 × 190 sama dengan 19.500 × 361", "21.250 × 880 sama dengan 56.000 × 340", "71.000 × 279 sama dengan 32.500 × 639"],
    a: 1,
    pembahasan: "Cek dulu angka satuan, lalu angka indeks, baru hitung penuh:<ul><li>37.500 × 550 vs 32.750 × 660. Satuan (0) dan indeks (6) sama. Hitung: 20.625.000 ≠ 21.615.000, salah.</li><li><b>12.750 × 538 vs 67.250 × 102. Satuan (0) dan indeks (6) sama. Hitung: 6.859.500 = 6.859.500, BENAR.</b></li><li>38.000 × 190 vs 19.500 × 361. Satuan sama (0). Indeks: 2 × 1 → 2, sedangkan 6 × 1 → 6. Berbeda, salah.</li><li>21.250 × 880 vs 56.000 × 340. Satuan sama (0). Indeks: 1 × 7 → 7, sedangkan 2 × 7 → 5. Berbeda, salah.</li><li>71.000 × 279 vs 32.500 × 639. Satuan (0) dan indeks (9) sama. Hitung: 19.809.000 ≠ 20.767.500, salah.</li></ul>"
  },
  { // No 99 (Sulit)
    sub: "Numerik (Berhitung)", q: "Perusahaan logistik dingin membagi boks vaksin ke dua klinik. Pasangan hitungan yang tepat adalah ....",
    opt: ["47.300 ÷ 860 sama dengan 45.045 ÷ 819", "56.959 ÷ 721 sama dengan 53.475 ÷ 775", "82.740 ÷ 788 sama dengan 81.985 ÷ 863", "36.564 ÷ 277 sama dengan 78.690 ÷ 645", "32.686 ÷ 277 sama dengan 73.283 ÷ 551"],
    a: 0,
    pembahasan: "Cek dulu angka satuan, lalu angka indeks, baru hitung penuh:<ul><li><b>47.300 × 819 vs 45.045 × 860. Satuan (0) dan indeks (9) sama. Hitung: 55 = 55, BENAR.</b></li><li>56.959 × 775 vs 53.475 × 721. Satuan sama (5). Indeks: 7 × 1 → 7, sedangkan 6 × 1 → 6. Berbeda, salah.</li><li>82.740 × 863 vs 81.985 × 788. Satuan sama (0). Indeks: 3 × 8 → 6, sedangkan 4 × 5 → 2. Berbeda, salah.</li><li>36.564 × 645 vs 78.690 × 277. Satuan sama (0). Indeks: 6 × 6 → 9, sedangkan 3 × 7 → 3. Berbeda, salah.</li><li>32.686 × 551 vs 73.283 × 277. Satuan: 6 × 1 → 6, sedangkan 3 × 7 → 1. Berbeda, salah.</li></ul>"
  },
  { // No 100 (Sulit)
    sub: "Numerik (Berhitung)", q: "Panitia pameran mencetak kartu nama bagi peserta dua aula. Manakah pasangan operasi dengan hasil akhir sama?",
    opt: ["69.216 ÷ 48 sama dengan 13 × 103", "92.040 ÷ 60 sama dengan 16 × 118", "93.119 ÷ 29 sama dengan 12 × 247", "92.769 ÷ 51 sama dengan 19 × 107", "66.378 ÷ 23 sama dengan 13 × 222"],
    a: 4,
    pembahasan: "Cek dulu angka satuan, lalu angka indeks, baru hitung penuh:<ul><li>69.216 vs 13 × 103 × 48. Satuan: 6, sedangkan 3 × 3 × 8 → 2. Berbeda, salah.</li><li>92.040 vs 16 × 118 × 60. Satuan (0) dan indeks (6) sama. Hitung: 1.534 ≠ 1.888, salah.</li><li>93.119 vs 12 × 247 × 29. Satuan: 9, sedangkan 2 × 7 × 9 → 6. Berbeda, salah.</li><li>92.769 vs 19 × 107 × 51. Satuan: 9, sedangkan 9 × 7 × 1 → 3. Berbeda, salah.</li><li><b>66.378 vs 13 × 222 × 23. Satuan (8) dan indeks (3) sama. Hitung: 2.886 = 2.886, BENAR.</b></li></ul>"
  }
] };

var LATIHAN_EXTRA = [
  { id: 101, kat: "TIU", name: "Numerik (Berhitung: Kesetaraan Kali dan Bagi)", menit: 100, passing: 230, tag: "BARU" }
];
