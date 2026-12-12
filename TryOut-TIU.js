// TryOut-TIU.js - CONTOH Try Out khusus TIU (hanya 4 soal contoh: ganti dengan soal Anda).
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
  durasi: 35,
  urut: 2,
  passing: { TIU: 12 },   // contoh: 4 soal x 5 = maks. 20 poin
  twk: [],
  tiu: [
  { // No 1
    sub: "Verbal (Silogisme)", sub2: "2 Premis",
    q: "Semua burung memiliki sayap.<br>Tidak ada hewan bersayap yang hidup di dalam air.<br><br>Kesimpulan yang tepat adalah ...",
    opt: ["Semua burung hidup di dalam air", "Sebagian burung hidup di dalam air", "Tidak ada burung yang hidup di dalam air", "Semua hewan bersayap adalah burung", "Sebagian hewan yang hidup di air memiliki sayap"],
    a: 2,
    pembahasan: "Burung termasuk hewan bersayap, dan hewan bersayap tidak ada yang hidup di air. Jadi tidak ada burung yang hidup di air."
  },
  { // No 2
    sub: "Numerik (Deret Angka)", sub2: "",
    q: "Tentukan bilangan berikutnya dari deret: 3, 7, 15, 31, 63, ...",
    opt: ["111", "115", "121", "127", "131"],
    a: 3,
    pembahasan: "Polanya adalah dikali 2 lalu ditambah 1. Maka 63 × 2 + 1 = 127."
  },
  { // No 3
    sub: "Numerik (Berhitung)", sub2: "",
    q: "Hasil dari 25% × 480 + 0,4 × 150 adalah ...",
    opt: ["160", "170", "180", "190", "200"],
    a: 2,
    pembahasan: "25% × 480 = 120 dan 0,4 × 150 = 60. Jumlahnya 180."
  },
  { // No 4
    sub: "Numerik (Soal Cerita)", sub2: "",
    q: "Sebuah motor menempuh jarak 90 km dalam waktu 1,5 jam. Jika kecepatannya tetap, jarak yang ditempuh dalam 4 jam adalah ... km.",
    opt: ["200", "220", "240", "260", "280"],
    a: 2,
    pembahasan: "Kecepatan = 90 ÷ 1,5 = 60 km/jam. Jarak 4 jam = 60 × 4 = 240 km."
  }
  ],
  tkp: []
};
// Pendaftaran ke aplikasi (jangan dihapus)
(window.TRYOUT_REG = window.TRYOUT_REG || {})[tryoutTIU.no] = tryoutTIU;
