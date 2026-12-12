// Materi TIU — disesuaikan dengan kategori (Verbal / Numerik / Figural), sublabel, dan sub-sublabel (sub2) soal Paket 6 dan 7.
// Nama tab = "Kategori: Sublabel". Di dalam tab: <h2> = sub-sublabel (sub2), <h3>/<h4> = topik.
// Gambar soal/pembahasan ada di folder images/materi-tiu/.
// Materi SKD 2024 yang tidak diujikan lagi ada di arsip-materi-2024.js (tidak dimuat di index.html).
var materiTIU = {
  judul: "TIU — Tes Intelegensia Umum",
  konten: "",
  kategori: [
    {
      id: "tema1",
      nama: "Verbal: Silogisme",
      konten: `
<blockquote class="kisi">
<p><strong>Kisi-kisi SKD 2026 – Silogisme:</strong> Mengukur kemampuan bernalar secara deduktif dengan menghubungkan premis-premis yang diberikan untuk menarik satu kesimpulan logis yang pasti benar tanpa menambahkan asumsi di luar batas informasi.</p>
</blockquote>

<h2>A. KONSEP DASAR SILOGISME</h2>
<p>Silogisme adalah penalaran <strong>deduktif</strong>: kesimpulan ditarik dari premis-premis dan harus <strong>pasti benar</strong>. Jangan menambah asumsi di luar informasi yang diberikan.</p>
<p>Ada empat bentuk pernyataan yang perlu dikuasai:</p>
<div class="mt-table-wrap"><table>
<thead><tr><th><strong>Bentuk</strong></th><th><strong>Makna</strong></th><th><strong>Negasi (lawan)</strong></th></tr></thead>
<tbody>
<tr><td>Semua A adalah B</td><td>A seluruhnya berada di dalam B</td><td>Sebagian A bukan B</td></tr>
<tr><td>Tidak ada A yang B</td><td>A dan B terpisah</td><td>Sebagian A adalah B</td></tr>
<tr><td>Sebagian A adalah B</td><td>Ada minimal satu A yang B</td><td>Tidak ada A yang B</td></tr>
<tr><td>Sebagian A bukan B</td><td>Ada minimal satu A di luar B</td><td>Semua A adalah B</td></tr>
</tbody></table></div>
<blockquote>
<p><strong>Aturan penting:</strong></p>
<p>1. "Sebagian" berarti minimal satu (boleh jadi semua).</p>
<p>2. Semua A adalah B <strong>tidak dapat dibalik</strong> menjadi Semua B adalah A.</p>
<p>3. "Sebagian A adalah B" dapat dibalik menjadi "Sebagian B adalah A". "Tidak ada A yang B" dapat dibalik menjadi "Tidak ada B yang A".</p>
<p>4. Kontraposisi: Semua A adalah B, maka yang bukan B pasti bukan A.</p>
<p>5. "Tidak semua A adalah B" sama dengan "Sebagian A bukan B".</p>
</blockquote>
<h2>B. 2 PREMIS</h2>
<p>Pola kesimpulan yang pasti benar:</p>
<div class="mt-table-wrap"><table>
<thead><tr><th><strong>Premis 1</strong></th><th><strong>Premis 2</strong></th><th><strong>Kesimpulan pasti</strong></th></tr></thead>
<tbody>
<tr><td>Semua A adalah B</td><td>Semua B adalah C</td><td>Semua A adalah C</td></tr>
<tr><td>Semua A adalah B</td><td>Tidak ada B yang C</td><td>Tidak ada A yang C</td></tr>
<tr><td>Semua A adalah B</td><td>Sebagian C adalah A</td><td>Sebagian C adalah B</td></tr>
<tr><td>Tidak ada A yang B</td><td>Sebagian C adalah A</td><td>Sebagian C bukan B</td></tr>
<tr><td>Sebagian A adalah B</td><td>Semua B adalah C</td><td>Sebagian A adalah C</td></tr>
<tr><td>Dua premis "sebagian", atau dua premis negatif</td><td></td><td>Tidak ada kesimpulan yang pasti</td></tr>
</tbody></table></div>
<p><strong>Contoh:</strong></p>
<p>Tidak ada kucing yang makan rumput. Sebagian hewan peliharaan adalah kucing. Kesimpulan yang tepat adalah ...</p>
<blockquote>
<p>A. Semua hewan peliharaan makan rumput</p>
<p>B. Tidak ada hewan peliharaan yang makan rumput</p>
<p>C. Sebagian hewan peliharaan tidak makan rumput</p>
<p>D. Semua kucing adalah hewan peliharaan</p>
<p>E. Sebagian hewan yang makan rumput adalah kucing</p>
</blockquote>
<p class="mt-pembahasan"><strong>Pembahasan:</strong></p>
<p>Sebagian hewan peliharaan adalah kucing, dan kucing tidak ada yang makan rumput. Jadi sebagian hewan peliharaan (yang kucing) tidak makan rumput. Pilihan B terlalu luas karena hewan peliharaan yang bukan kucing tidak dibahas.</p>
<p class="mt-jawaban"><strong>Jawaban: C</strong></p>
<h2>C. 3 PREMIS</h2>
<p>Pada 3 premis, susun premis menjadi rantai. Kesimpulan pasti hanya muncul jika rantai tersambung lewat "semua" atau "tidak ada". Mata rantai "sebagian" membuat kesimpulan setelahnya tidak pasti.</p>
<blockquote>
<p><strong>Langkah:</strong></p>
<p>1) Ubah tiap premis menjadi simbol, mis. P = lulus pelatihan, S = bersertifikat, R = promosi.</p>
<p>2) Tulis rantainya: P ke S; sebagian S ke R; Budi adalah P.</p>
<p>3) Tarik kesimpulan selangkah demi selangkah, berhenti ketika bertemu "sebagian".</p>
</blockquote>
<p><strong>Contoh:</strong> Semua pegawai yang lulus pelatihan memperoleh sertifikat. Sebagian pegawai yang memperoleh sertifikat mendapat promosi. Budi lulus pelatihan. Kesimpulan yang pasti benar adalah ...</p>
<blockquote>
<p>A. Budi mendapat promosi</p>
<p>B. Budi memperoleh sertifikat</p>
<p>C. Semua pegawai bersertifikat lulus pelatihan</p>
<p>D. Budi tidak mendapat promosi</p>
<p>E. Sebagian pegawai yang lulus pelatihan tidak mendapat promosi</p>
</blockquote>
<p class="mt-pembahasan"><strong>Pembahasan:</strong></p>
<p>Budi lulus pelatihan, maka pasti bersertifikat. Premis kedua hanya menyebut "sebagian", sehingga promosi Budi tidak pasti. Premis pertama juga tidak bisa dibalik (opsi C).</p>
<p class="mt-jawaban"><strong>Jawaban: B</strong></p>
<h2>D. NARASI (2 PREMIS – NARASI, 3 PREMIS – NARASI)</h2>
<p>Pada tipe narasi, premis disajikan sebagai cerita atau paragraf pendek, kemudian diberikan dua kesimpulan, yaitu (1) dan (2). Anda diminta menilai kesimpulan mana yang tepat. Perhatikan pilihan jawaban, misalnya: hanya (1) yang tepat, hanya (2) yang tepat, (1) atau (2) tepat, atau tidak satu pun tepat.</p>
<blockquote>
<p><strong>Strategi:</strong></p>
<p>1) Ubah kalimat cerita menjadi bentuk "Semua / Tidak ada / Sebagian".</p>
<p>2) Uji tiap kesimpulan secara terpisah dengan tabel pola di atas.</p>
<p>3) Kesimpulan yang merupakan <strong>kebalikan (konversi)</strong> dari "semua" hampir selalu menjebak, karena tidak pasti benar.</p>
<p>4) Kesimpulan yang memakai kata "semua" atau "pasti" lebih mudah salah daripada "sebagian".</p>
</blockquote>
<p><strong>Contoh:</strong> Semua tim yang lolos verifikasi adalah tim yang terdaftar. Semua tim yang terdaftar diperbolehkan bertanding.</p>
<blockquote>
<p>Kesimpulan:</p>
<p>(1) Semua tim yang lolos verifikasi diperbolehkan bertanding.</p>
<p>(2) Semua tim yang diperbolehkan bertanding lolos verifikasi.</p>
</blockquote>
<p class="mt-pembahasan"><strong>Pembahasan:</strong></p>
<p>Lolos verifikasi ke terdaftar ke boleh bertanding, jadi (1) pasti benar. Kesimpulan (2) adalah kebalikannya dan tidak pasti: bisa saja ada tim terdaftar yang boleh bertanding tanpa verifikasi ketat. Hanya (1) yang tepat.</p>
`
    },
    {
      id: "tema2",
      nama: "Verbal: Analitis",
      konten: `
<blockquote class="kisi">
<p><strong>Kisi-kisi SKD 2026 – Analitis:</strong> Mengukur kemampuan mengurai informasi kompleks, memetakan struktur hubungan antarvariabel, serta menyusun atau mengevaluasi kombinasi keputusan yang valid berdasarkan seperangkat syarat dan batasan.</p>
</blockquote>

<p>Soal analitis memuat beberapa syarat yang harus digabungkan. Pola umum penyelesaian:</p>
<blockquote>
<p>1) Beri singkatan untuk tiap objek.</p>
<p>2) Gambar kerangka (lingkaran, deretan kursi, tabel hari, panah) sebelum membaca syarat.</p>
<p>3) Mulai dari syarat yang paling pasti (posisi tertentu, "berhadapan", "tepat di antara").</p>
<p>4) Perhatikan kata kunci pertanyaan: <strong>pasti benar</strong>, <strong>mungkin benar</strong>, atau <strong>salah</strong>.</p>
<p>5) Jika ada tambahan syarat pada pertanyaan ("jika ..."), gunakan hanya untuk soal itu.</p>
</blockquote>
<h2>A. SUSUNAN &amp; POSISI</h2>
<blockquote>
<p><strong>Tips susunan melingkar dan berbaris:</strong></p>
<p>Jika semua duduk menghadap ke tengah, "sebelah kanan" seseorang berarti arah berlawanan jarum jam.</p>
<p>Pada n kursi melingkar, orang yang berhadapan terpisah $n \\div 2$ kursi.</p>
<p>"Terpisah satu kursi" berarti ada satu kursi di antara keduanya.</p>
<p>Mulai dari syarat yang menempatkan seseorang pada posisi tetap.</p>
</blockquote>
<h3>1. DUDUK MELINGKAR</h3>
<p>Salah satu model soal yang ada di Logika Analitik adalah duduk melingkar. Berikut metode yang mudah untuk mengerjakan soal duduk melingkar.</p>
<p><strong>Contoh:</strong></p>
<p><strong>a.</strong> Bu Lena akan melakukan diskusi dengan enam siswanya dengan menempati delapan kursi yang tersusun melingkar.</p>
<blockquote>
<p>1) Bu Lena duduk berhadapan dengan Farhan.</p>
<p>2) Bayu terpisah satu kursi di kiri Bu Lena dan menghadap Anisa.</p>
<p>3) Citra duduk tepat di kanan Farhan dan menghadap Endah.</p>
</blockquote>
<p>Jika Anisa duduk di sebelah kursi kosong maka pernyataan yang salah adalah …</p>
<blockquote>
<p>A. Anisa dan Farhan dipisahkan oleh kursi kosong</p>
<p>B. Dimas menempati kursi tepat di kanan Bayu</p>
<p>C. Farhan dan Dimas dipisahkan oleh dua kursi</p>
<p>D. Endah terpisah dua kursi dengan kursi kosong</p>
<p>E. Bu Lena menempati kursi antara Dimas dan Endah</p>
</blockquote>
<p class="mt-pembahasan"><strong>Pembahasan:</strong></p>
<p>Misal: BL = Bu Lena, A = Anisa, B = Bayu, C = Citra, D = Dimas, F = Farhan, E = Endah</p>
<p>Pertama, gambar lingkaran dan beri delapan tempat untuk mengisi nama-nama. Selanjutnya, susun pernyataan yang diketahui secara melingkar. Sehingga terbentuk lingkaran dengan posisi (searah jarum jam dari atas): BL, B, C, F, kursi kosong, A, E.</p>
<div class="mt-fig"><img src="images/materi-tiu/t10_duduk_melingkar.png" alt="Gambar soal dan pembahasan" loading="lazy"></div>
<p>Berdasarkan gambar tersebut Endah hanya terpisah satu kursi dengan kursi kosong, sehingga pernyataan Endah terpisah dua kursi dengan kursi kosong bernilai salah.</p>
<p class="mt-jawaban"><strong>Jawaban: D</strong></p>
<h3>2. MENEMPATI POSISI (BARISAN)</h3>
<p><strong>a.</strong> Enam siswa akan menempati enam kursi bernomor 1-6 dari kiri ke kanan.</p>
<blockquote>
<p>1) Fitri duduk bersebelahan dengan Dinda</p>
<p>2) Dinda menempati kursi bernomor 4</p>
<p>3) Elsa dengan Fitri dipisahkan dua kursi</p>
</blockquote>
<p>Jika Aulia duduk di sebelah kanan Dinda dan tidak mau menempati kursi ujung, maka pernyataan yang pasti benar adalah …</p>
<blockquote>
<p>A. Cantika menempati kursi nomor 1</p>
<p>B. Bimo menempati kursi nomor 1</p>
<p>C. Bimo menempati kursi nomor 2</p>
<p>D. Aulia menempati kursi nomor 5</p>
<p>E. Elsa menempati kursi nomor 5</p>
</blockquote>
<p class="mt-pembahasan"><strong>Pembahasan:</strong></p>
<p>Pertama, siapkan enam tempat untuk untuk mengisi nama-nama. Selanjutnya, susun pernyataan yang diketahui dari petunjuk yang paling jelas:</p>
<blockquote>
<p>1) Tempatkan Dinda di nomor 4.</p>
<p>2) Dari soal kita ketahui bahwa Aulia duduk di sebelah kanan Dinda dan tidak mau menempati kursi ujung, sehingga Aulia menempati kursi nomor 5.</p>
<p>3) Fitri duduk bersebelahan dengan Dinda, sehingga Fitri menempati nomor 3.</p>
<p>4) Elsa dan Fitri dipisahkan dua kursi, sehingga Elsa menempati kursi nomor 6.</p>
<p>5) Terdapat kursi nomor 1 dan 2 yang kosong, kursi tersebut kemungkinan diisi oleh Bimo dan Cantika</p>
<div class="mt-fig"><img src="images/materi-tiu/t10_menempati_posisi.png" alt="Gambar soal dan pembahasan" loading="lazy"></div>
<p>Sehingga Pernyataan yang pasti benar adalah Aulia menempati kursi nomor 5.</p>
<p class="mt-jawaban"><strong>Jawaban: D</strong></p>
</blockquote>
<h2>B. URUTAN &amp; PERINGKAT</h2>
<h3>SISTEM PANAH UNTUK URUTAN</h3>
<p>Metode ini memudahkan kita untuk menyelesaikan model soal Logika Analitik untuk tipe soal urutan, seperti urutan tinggi badan, berat badan, prestasi dll.</p>
<p><strong>Contoh:</strong></p>
<p><strong>a.</strong> Rizky dan Maya akan pergi berlibur sebagai pasangan kekasih yang baru saja menikah. Mereka akan mengunjungi 5 daerah di Lampung dengan ketentuan sebagai berikut:</p>
<blockquote>
<p>1) Daerah pertama yang dikunjungi mereka adalah Pesawaran karena ingin menikmati pemandangan Pulau Pahawang.</p>
<p>2) Bandarlampung harus dikunjungi di antara urutan kunjungan ke Pesawaran dan Merak Belatung.</p>
<p>3) Kasui harus dikunjungi sebelum ke Suoh.</p>
<p>4) Merak Belatung harus dikunjungi sebelum Kasui dan Suoh.</p>
</blockquote>
<p>Banyak cara mengunjungi Merak Belatung di urutan ke 3 adalah ….</p>
<blockquote>
<p>A. 3 D. Tidak terhingga</p>
<p>B. 2 E. Tidak dapat ditentukan</p>
<p>C. 1</p>
</blockquote>
<p class="mt-pembahasan"><strong>Pembahasan:</strong></p>
<p>Misal: P = Pesawaran, B = Bandarlampung, M = Merak Belatung, K = Kasui, S = Suoh</p>
<p><strong>Sistem Panah</strong></p>
<p>Tips: gambar panah dan urutkan sesuai dengan pernyataan yang diberikan, gambar panah lain jika ada pernyataan di luar pernyataan awal.</p>
<p>Pertama, siapkan panah dan tentukan tujuan arah panah, pada kasus ini semakin ke atas maka semakin akhir tempat tersebut dikunjungi.</p>
<p>Selanjutnya, susun pernyataan yang diketahui dari petunjuk yang paling jelas:</p>
<blockquote>
<p>1) Daerah pertama yang dikunjungi mereka adalah Pesawaran karena ingin menikmati pemandangan Pulau Pahawang.</p>
<p>2) Bandarlampung harus dikunjungi di antara urutan kunjungan ke Pesawaran dan Merak Belatung. Letakkan Bandarlampung di atas Pesawaran dan Merak Belatung di atas Bandarlampung.</p>
<p>3) Merak Belatung harus dikunjungi sebelum Kasui dan Suoh. Kasui harus dikunjungi sebelum ke Suoh. Sehingga letakkan Kasui di atas Merak Belatung dan Suoh di atas Kasui.</p>
</blockquote>
<p>Hasil panah (dari atas = akhir, ke bawah = awal):</p>
<div class="mt-table-wrap"><table>
<colgroup>
<col style="width: 27%" />
<col style="width: 36%" />
<col style="width: 36%" />
</colgroup>
<thead>
<tr>
<th><strong>Posisi</strong></th>
<th><strong>Daerah</strong></th>
<th rowspan="6"><img src="images/materi-tiu/t10_sistem_panah.png" alt="Gambar soal dan pembahasan" loading="lazy"></th>
</tr>
<tr>
<td>Akhir (atas)</td>
<td>S (Suoh)</td>
</tr>
<tr>
<td></td>
<td>K (Kasui)</td>
</tr>
<tr>
<td></td>
<td>M (Merak Belatung)</td>
</tr>
<tr>
<td></td>
<td>B (Bandarlampung)</td>
</tr>
<tr>
<td>Awal (bawah)</td>
<td>P (Pesawaran)</td>
</tr>
</thead>
<tbody>
</tbody>
</table></div>
<p>Berdasarkan pernyataan yang telah di susun, hanya bisa membentuk satu kemungkinan yang sudah pasti dimana Merak Belatung ada di urutan ke tiga. Sehingga, banyak cara mengunjungi Merak Belatung di urutan ke 3 adalah 1.</p>
<p class="mt-jawaban"><strong>Jawaban: C</strong></p>
<h2>C. JADWAL</h2>

<p>Soal jadwal memadankan kegiatan dengan hari, jam, atau urutan. Gunakan tabel dan eliminasi kemungkinan.</p>
<p><strong>Contoh:</strong> Lima mata kuliah, yaitu Statistik, Akuntansi, Hukum, Ekonomi, dan Bahasa, diajarkan Senin sampai Jumat, masing-masing satu hari.</p>
<blockquote>
<p>1) Hukum diajarkan tepat sehari sebelum Ekonomi.</p>
<p>2) Statistik tidak diajarkan pada hari Senin.</p>
<p>3) Akuntansi diajarkan lebih awal daripada Statistik dan lebih akhir daripada Hukum.</p>
<p>4) Bahasa diajarkan pada hari Jumat.</p>
</blockquote>
<p>Ekonomi diajarkan pada hari ...</p>
<blockquote>
<p>A. Senin &nbsp; B. Selasa &nbsp; C. Rabu &nbsp; D. Kamis &nbsp; E. Jumat</p>
</blockquote>
<p class="mt-pembahasan"><strong>Pembahasan:</strong></p>
<p>Bahasa di Jumat, sehingga empat mata kuliah lain mengisi Senin sampai Kamis. Urutan harus memenuhi: Hukum, lalu Akuntansi, lalu Statistik, dengan Ekonomi tepat setelah Hukum. Karena Hukum sebelum Akuntansi dan Statistik, Ekonomi yang tepat setelah Hukum hanya mungkin jika Hukum Senin dan Ekonomi Selasa (agar Akuntansi dan Statistik masih punya dua hari sesudahnya).</p>
<div class="mt-table-wrap"><table>
<thead><tr><th><strong>Senin</strong></th><th><strong>Selasa</strong></th><th><strong>Rabu</strong></th><th><strong>Kamis</strong></th><th><strong>Jumat</strong></th></tr></thead>
<tbody><tr><td>Hukum</td><td>Ekonomi</td><td>Akuntansi</td><td>Statistik</td><td>Bahasa</td></tr></tbody></table></div>
<p class="mt-jawaban"><strong>Jawaban: B</strong></p>
<h2>D. LOGIKA PERNYATAAN</h2>
<h3>1. PENARIKAN KESIMPULAN DARI PERNYATAAN MAJEMUK</h3>
<p>Penarikan kesimpulan dilakukan dari beberapa pernyataan yang diketahui nilai kebenarannya yang disebut premis. Kemudian, dengan menggunakan prinsip-prinsip logika diperoleh pernyataan baru yang disebut kesimpulan/konklusi yang diturunkan dari premis yang ada.</p>
<h3>A. MACAM-MACAM LOGIKA</h3>
<h4>1. Disjungsi = atau ($\\lor$)</h4>
<p>Disjungsi adalah pernyataan majemuk dengan kata hubung “atau”. Digunakan untuk menentukan pilihan sehingga harus memilih salah satu saja.</p>
<p>$p \\lor q$ dibaca $p$ atau $q$.</p>
<p>Contoh:</p>
<blockquote>
<p>Premis 1: Raka diterima kuliah di PKN STAN atau UGM.</p>
<p>Premis 2: Ternyata tidak kuliah di UGM.</p>
<p>Kesimpulan: Raka kuliah di PKN STAN.</p>
</blockquote>
<h4>2. Konjungsi = dan, tapi, tetapi, juga ($\\land$)</h4>
<p>Konjungsi adalah pernyataan majemuk dengan kata hubung “dan”. Konjungsi bernilai benar jika terpenuhi semuanya (kedua pernyataan benar).</p>
<p>$p \\land q$ dibaca $p$ dan $q$.</p>
<p>Contoh:</p>
<blockquote>
<p>Premis 1: Semua pantai berpasir dan panas.</p>
<p>Premis 2: Gita berada di tempat yang tidak berpasir dan tidak panas.</p>
<p>Kesimpulan: Gita berada di bukan pantai.</p>
</blockquote>
<h4>3. Implikasi = jika…maka… ($\\rightarrow$)</h4>
<p>Implikasi adalah pernyataan majemuk dengan kata hubung “jika…maka…”.</p>
<p>$p \\rightarrow q$ dibaca jika $p$ maka $q$. Juga bisa dibaca $q$ jika $p$.</p>
<p>Contoh: Jika aku makan maka aku kenyang.</p>
<h4>4. Biimplikasi = jika dan hanya jika ($\\leftrightarrow$)</h4>
<p>Biimplikasi adalah pernyataan majemuk dengan kata hubung “…jika dan hanya jika…”.</p>
<p>$p \\leftrightarrow q$ dibaca $p$ jika dan hanya jika $q$.</p>
<p>Contoh: Manusia dapat hidup dengan sehat jika dan hanya jika asupan nutrisi terpenuhi.</p>

<h4>5. NEGASI DAN EKUIVALENSI</h4>
<div class="mt-table-wrap"><table>
<thead><tr><th><strong>Pernyataan</strong></th><th><strong>Negasi</strong></th></tr></thead>
<tbody>
<tr><td>p dan q</td><td>bukan p atau bukan q</td></tr>
<tr><td>p atau q</td><td>bukan p dan bukan q</td></tr>
<tr><td>Jika p maka q</td><td>p dan bukan q</td></tr>
</tbody></table></div>
<p>Pernyataan "Jika p maka q" ekuivalen dengan kontraposisinya "Jika bukan q maka bukan p", serta dengan "bukan p atau q". Kebalikan (jika q maka p) dan invers (jika bukan p maka bukan q) <strong>tidak</strong> ekuivalen.</p>
<h4>6. PENARIKAN KESIMPULAN</h4>
<blockquote>
<p><strong>Modus ponens:</strong> Jika p maka q; p benar; maka q.</p>
<p><strong>Modus tollens:</strong> Jika p maka q; q salah; maka p salah.</p>
<p><strong>Silogisme hipotetis:</strong> Jika p maka q; jika q maka r; maka jika p maka r.</p>
</blockquote>
<h3>TIDAK ADA DAN TIDAK SEMUA</h3>
<p>Secara simbolis, tidak ada $x$ yang memiliki sifat $P(x)$ dapat ditulis sebagai: $\\sim(\\exists x\\, P(x))$</p>
<p>Ini setara dengan mengatakan bahwa semua anggota tidak memiliki sifat tersebut, atau dalam simbol: $\\forall x\\, (\\sim P(x))$</p>
<p><strong>Contoh Tidak Ada:</strong></p>
<blockquote>
<p>Premis: Tidak ada buah di keranjang yang busuk.</p>
<p>Artinya, tidak ada satu pun buah di keranjang yang dalam kondisi busuk. Dengan kata lain, semua buah di keranjang adalah tidak busuk.</p>
</blockquote>
<h4>I. Perbandingan Tidak Semua dan Tidak Ada</h4>
<p><strong>Tidak semua</strong> berarti ada sebagian anggota yang tidak memenuhi kondisi tertentu.</p>
<p><strong>Tidak ada</strong> berarti tidak ada satu pun anggota yang memenuhi kondisi tersebut.</p>
<p><strong>Contoh Perbandingan:</strong></p>
<ul>
<li><p>Tidak semua anak di taman bermain memakai topi.</p></li>
</ul>
<blockquote>
<p>Ada beberapa anak yang tidak memakai topi. Bisa jadi ada yang memakai dan ada yang tidak.</p>
</blockquote>
<ul>
<li><p>Tidak ada anak di taman bermain yang memakai topi.</p></li>
</ul>
<blockquote>
<p>Tidak ada satu pun anak yang memakai topi. Semua anak tidak memakai topi.</p>
</blockquote>
<h2>E. DISTRIBUSI &amp; KATEGORI</h2>

<p>Soal distribusi dan kategori meminta kita membagi objek ke dalam kelompok, divisi, atau jenis dengan syarat tertentu. Gunakan <strong>tabel centang dan silang</strong>, lalu cari objek yang hanya punya satu kemungkinan.</p>
<p><strong>Contoh:</strong> Empat pegawai (Ani, Budi, Cici, Dedi) ditempatkan di empat divisi (Keuangan, SDM, Umum, TI), masing-masing satu divisi.</p>
<blockquote>
<p>1) Ani tidak di Keuangan dan tidak di SDM.</p>
<p>2) Budi tidak di Umum.</p>
<p>3) Cici tidak di Keuangan dan tidak di TI.</p>
<p>4) Dedi tidak di TI dan tidak di Keuangan.</p>
</blockquote>
<p>Ani ditempatkan di divisi ...</p>
<blockquote>
<p>A. Keuangan &nbsp; B. SDM &nbsp; C. Umum &nbsp; D. TI &nbsp; E. Tidak dapat ditentukan</p>
</blockquote>
<p class="mt-pembahasan"><strong>Pembahasan:</strong></p>
<div class="mt-table-wrap"><table>
<thead><tr><th><strong></strong></th><th><strong>Keuangan</strong></th><th><strong>SDM</strong></th><th><strong>Umum</strong></th><th><strong>TI</strong></th></tr></thead>
<tbody>
<tr><td>Ani</td><td>X</td><td>X</td><td>?</td><td>?</td></tr>
<tr><td>Budi</td><td>?</td><td>?</td><td>X</td><td>?</td></tr>
<tr><td>Cici</td><td>X</td><td>?</td><td>?</td><td>X</td></tr>
<tr><td>Dedi</td><td>X</td><td>?</td><td>?</td><td>X</td></tr>
</tbody></table></div>
<p>Kolom Keuangan hanya tersisa untuk Budi, jadi Budi di Keuangan. Cici hanya bisa SDM atau Umum, Dedi hanya SDM atau Umum, sehingga keduanya mengisi SDM dan Umum. Satu-satunya divisi tersisa untuk Ani adalah TI.</p>
<p class="mt-jawaban"><strong>Jawaban: D</strong></p>
<h2>F. RUTE &amp; JALUR</h2>

<p>Soal rute dan jalur menanyakan banyaknya cara atau jalur terpendek antartitik. Gambarlah peta sederhana (titik dan garis penghubung).</p>
<blockquote>
<p><strong>Aturan menghitung:</strong></p>
<p>Perjalanan bertahap: <strong>kalikan</strong> banyak jalur tiap tahap.</p>
<p>Pilihan alternatif yang saling lepas: <strong>jumlahkan</strong>.</p>
<p>Jalur terpendek: jumlahkan jarak tiap ruas, bandingkan semua alternatif.</p>
</blockquote>
<p><strong>Contoh 1:</strong> Dari kota A ke B ada 2 jalur, dari B ke C ada 3 jalur, dari C ke D ada 2 jalur. Banyak rute berbeda dari A ke D adalah $2 \\times 3 \\times 2 = 12$ rute.</p>
<p><strong>Contoh 2:</strong> Titik P, Q, R, S, T dihubungkan jalan: P–Q (4 km), P–R (3 km), Q–S (2 km), R–S (5 km), S–T (6 km). Jarak terpendek dari P ke T?</p>
<p class="mt-pembahasan"><strong>Pembahasan:</strong></p>
<blockquote>
<p>P–Q–S–T = $4 + 2 + 6 = 12$ km</p>
<p>P–R–S–T = $3 + 5 + 6 = 14$ km</p>
</blockquote>
<p>Jarak terpendek adalah 12 km melalui Q dan S.</p>
`
    },
    {
      id: "tema3",
      nama: "Verbal: Penalaran Induktif",
      konten: `
<blockquote class="kisi">
<p><strong>Kisi-kisi SKD 2026 – Penalaran Induktif:</strong> Mengukur kemampuan mengidentifikasi pola hubungan, tren, atau prinsip umum dari serangkaian informasi yang terpisah untuk merumuskan generalisasi, penjelasan, atau perkiraan yang paling berpeluang benar.</p>
</blockquote>

<p>Berbeda dengan deduktif (pasti benar), penalaran <strong>induktif</strong> menarik kesimpulan umum dari data atau fakta khusus. Hasilnya berupa kemungkinan terbaik, bukan kepastian.</p>
<h2>A. MEMPERKUAT / MEMPERLEMAH</h2>

<p>Soal biasanya memuat <strong>Argumen 1</strong>, <strong>Argumen 2</strong>, dan satu <strong>fakta</strong>. Anda menilai apakah fakta memperkuat atau memperlemah salah satu argumen, atau tidak relevan.</p>
<blockquote>
<p><strong>Langkah:</strong></p>
<p>1) Temukan hubungan sebab-akibat pada tiap argumen (apa yang menyebabkan apa).</p>
<p>2) Cari kata kunci fakta yang sama dengan salah satu argumen.</p>
<p>3) Fakta yang menunjukkan sebab diikuti akibat yang diklaim berarti <strong>memperkuat</strong>.</p>
<p>4) Fakta yang menunjukkan sebab tidak menimbulkan akibat, atau akibat terjadi tanpa sebab, berarti <strong>memperlemah</strong>.</p>
<p>5) Fakta yang tidak menyinggung variabel argumen berarti <strong>tidak relevan</strong>.</p>
</blockquote>
<p><strong>Contoh:</strong></p>
<blockquote>
<p>Argumen 1: Pembatasan kendaraan pribadi di pusat kota dapat mengurangi kemacetan.</p>
<p>Argumen 2: Penambahan armada bus kota meningkatkan jumlah pengguna transportasi umum.</p>
<p>Fakta: Setelah sistem ganjil-genap diberlakukan di pusat kota, waktu tempuh rata-rata kendaraan di kawasan tersebut menurun.</p>
</blockquote>
<p class="mt-pembahasan"><strong>Pembahasan:</strong></p>
<p>Fakta membahas pembatasan kendaraan (ganjil-genap) dan hasilnya waktu tempuh berkurang, yang sejalan dengan berkurangnya kemacetan. Jadi fakta memperkuat Argumen 1 dan tidak berkaitan dengan armada bus (Argumen 2).</p>
<p class="mt-jawaban"><strong>Jawaban: Memperkuat argumen 1</strong></p>
<p>Jika faktanya berbunyi "Setelah armada bus ditambah, penumpang bus justru tidak bertambah karena jadwal sering terlambat", maka fakta tersebut <strong>memperlemah Argumen 2</strong>.</p>
<p><strong>Jebakan umum:</strong> fakta yang terlihat mirip topiknya tetapi menyangkut variabel berbeda adalah tidak relevan.</p>
<h2>B. ANALOGI VERBAL</h2>

<p>Analogi verbal membandingkan dua pasang kata dengan hubungan yang sama (A : B = C : D). Hubungan yang sering muncul:</p>
<div class="mt-table-wrap"><table>
<thead><tr><th><strong>Hubungan</strong></th><th><strong>Contoh</strong></th></tr></thead>
<tbody>
<tr><td>Sinonim / antonim</td><td>Cepat : Lambat = Tinggi : Rendah</td></tr>
<tr><td>Bagian dan keseluruhan</td><td>Roda : Mobil = Daun : Pohon</td></tr>
<tr><td>Alat dan fungsi</td><td>Pisau : Memotong = Pena : Menulis</td></tr>
<tr><td>Pelaku dan objek kerja</td><td>Petani : Sawah = Nelayan : Laut</td></tr>
<tr><td>Sebab dan akibat</td><td>Hujan : Banjir = Api : Asap</td></tr>
<tr><td>Upaya dan tujuan</td><td>Mediasi : Konflik = Klarifikasi : Kesalahpahaman</td></tr>
<tr><td>Tingkatan intensitas</td><td>Hangat : Panas = Sejuk : Dingin</td></tr>
<tr><td>Bahan dan hasil</td><td>Kayu : Meja = Tanah liat : Gerabah</td></tr>
</tbody></table></div>
<p>Pada contoh "Mediasi : Konflik", mediasi adalah upaya menengahi dan menyelesaikan konflik. Hubungan yang sama adalah klarifikasi yang meluruskan dan menyelesaikan kesalahpahaman. Waspadai pilihan yang hubungannya terbalik atau berbeda jenis.</p>
<h4>Trik mengerjakan soal analogi</h4>
<ul>
<li><p>Tentukan pola antar kata (depan ke belakang atau belakang ke depan) dalam satu ruas dan pola yang telah ditentukan berlaku juga untuk jawabannya.</p></li>
</ul>
<p><strong>A : B = C : D</strong></p>
<p>Ruas kiri = ruas kanan</p>
<ul>
<li><p>Hubungkan dua kata tersebut dengan sebuah kata hubung atau membentuk sebuah kalimat sehingga dapat berlaku juga untuk dua kata jawabannya. Kata hubung harus bersifat umum, tidak spesifik.</p></li>
<li><p>Mencari kesamaan kata di ruas kiri dengan ruas kanan.</p></li>
</ul>
<h3>1. Berpola dari depan ke belakang</h3>
<p>A : B = C : D (A dihubungkan dengan B, C dihubungkan dengan D)</p>
<p>Contoh:</p>
<p>KANDANG : SAPI = … : …</p>
<blockquote>
<p>A. Kantor : Pekerja</p>
<p>B. Rumah : Manusia</p>
<p>C. Kebun Binatang : Pawang</p>
<p>D. Angkasa : Roket</p>
<p>E. Motor : Bengkel</p>
</blockquote>
<p class="mt-pembahasan"><strong>Pembahasan:</strong></p>
<p>Kandang tempat tinggal bagi sapi, sebagaimana rumah tempat tinggal bagi manusia.</p>
<p class="mt-jawaban"><strong>Jawaban: B</strong></p>
<h3>2. Berpola dari belakang ke depan</h3>
<p>A : B = C : D (B dihubungkan dengan A, D dihubungkan dengan C)</p>
<p>Contoh:</p>
<p>PILOT : PESAWAT = … : …</p>
<blockquote>
<p>A. Sapi : Andong</p>
<p>B. Dosen : Mahasiswa</p>
<p>C. Masinis : Kereta Api</p>
<p>D. Bensin : Motor</p>
<p>E. Kereta Api : Masinis</p>
</blockquote>
<p class="mt-pembahasan"><strong>Pembahasan:</strong></p>
<p>Pesawat dikemudikan pilot, sebagaimana kereta api dikemudikan masinis.</p>
<p class="mt-jawaban"><strong>Jawaban: C</strong></p>
<h3>3. Berpola A ke C dan B ke D</h3>
<p>A : B = C : D (A dengan C, B dengan D)</p>
<p>Biasanya untuk pola ini merupakan jenis sinonim atau antonim.</p>
<p>Contoh:</p>
<p>KECIL : BASAH = BESAR : …</p>
<blockquote>
<p>A. Kering</p>
<p>B. Kemarau</p>
<p>C. Hujan</p>
<p>D. Panas</p>
<p>E. Banjir</p>
</blockquote>
<p class="mt-pembahasan"><strong>Pembahasan:</strong></p>
<p>Kecil lawan katanya adalah besar, sebagaimana basah lawan katanya kering.</p>
<p class="mt-jawaban"><strong>Jawaban: A</strong></p>
<h3>4. Analogi Kalimat</h3>
<p>Untuk materi analogi kalimat yang keluar di SKD CPNS 2023, cara untuk mengerjakan soal model ini adalah dengan menghubungkan atau mencari hubungan kedua objek pada kalimat di soal dengan hubungan kedua objek pada pilihan jawaban.</p>
<h4>Contoh soal:</h4>
<p><strong>1.</strong> Elang memiliki sayap dan paruh. Hubungan ini sama dengan …</p>
<blockquote>
<p>A. Gadis itu memiliki gelang dan kalung.</p>
<p>B. Kuda memiliki pelana dan ladam.</p>
<p>C. Kepiting memiliki cangkang dan capit.</p>
<p>D. Bunga mawar memiliki bunga dan mawar.</p>
<p>E. Becak memiliki pedal dan speaker.</p>
</blockquote>
<p class="mt-pembahasan"><strong>Pembahasan:</strong> Sayap dan paruh adalah bagian tubuh dari elang, sama seperti cangkang dan capit merupakan bagian tubuh dari kepiting.</p>
<p class="mt-jawaban"><strong>Jawaban: C</strong></p>
<p><strong>2.</strong> Tebu memiliki batang dan daun. Hubungan ini sama dengan …</p>
<blockquote>
<p>A. Sapi memiliki kaki dan ekor.</p>
<p>B. Anak itu memiliki topi dan sendal.</p>
<p>C. Komputer memiliki mouse dan software.</p>
<p>D. TV memiliki remote dan antena.</p>
<p>E. Kuda memiliki pelana dan sepatu.</p>
</blockquote>
<p class="mt-pembahasan"><strong>Pembahasan:</strong> Batang dan daun adalah bagian yang ada pada tebu, seperti halnya kaki dan ekor merupakan bagian yang ada pada sapi (bagian yang memang ada).</p>
<p class="mt-jawaban"><strong>Jawaban: A</strong></p>
<p><strong>3.</strong> Tenda dan api unggun berada di tempat perkemahan. Hubungan ini sama dengan …</p>
<blockquote>
<p>A. Bulan dan bintang berada di malam hari</p>
<p>B. Kata dan kalimat berada dalam paragraf</p>
<p>C. Buku dan kamus berada di dalam perpustakaan</p>
<p>D. Praktek dan teori berada di dalam proses kuliah</p>
<p>E. Monitor dan keyboard berada pada CPU</p>
</blockquote>
<p class="mt-pembahasan"><strong>Pembahasan:</strong> Tenda dan api unggun adalah bagian yang berada di tempat perkemahan, seperti halnya jawaban buku dan kamus berada di dalam perpustakaan.</p>
<p class="mt-jawaban"><strong>Jawaban: C</strong></p>
`
    },
    {
      id: "tema4",
      nama: "Numerik: Berhitung",
      konten: `
<blockquote class="kisi">
<p><strong>Kisi-kisi SKD 2026 – Berhitung:</strong> Mengukur kemampuan hitung sederhana.</p>
</blockquote>
<h2>A. OPERASI HITUNG – PECAHAN SEDERHANA</h2>
<h3>1. OPERASI BILANGAN</h3>
<h4>a. Operasi Penjumlahan</h4>
<p>Penjumlahan bilangan bulat memiliki sifat-sifat berikut:</p>
<ul>
<li><p><strong>Komutatif:</strong> $a + b = b + a$</p></li>
</ul>
<blockquote>
<p>Contoh: $3 + 2 = 2 + 3$. Hasilnya sama-sama 5.</p>
</blockquote>
<ul>
<li><p><strong>Asosiatif:</strong> $(a + b) + c = a + (b + c)$</p></li>
</ul>
<blockquote>
<p>Contoh: $(5 + 3) + 2 = 5 + (3 + 2)$. Hasilnya sama-sama 10.</p>
</blockquote>
<h4>b. Operasi Pengurangan</h4>
<p>Pengurangan bilangan bulat sering melibatkan bilangan positif dan negatif.</p>
<p>Contoh: $3 - 5 = -2$</p>
<h4>c. Operasi Perkalian</h4>
<p>Perkalian bilangan bulat memiliki sifat-sifat berikut:</p>
<ul>
<li><p><strong>Komutatif:</strong> $a \\times b = b \\times a$</p></li>
</ul>
<blockquote>
<p>Contoh: $3 \\times 2 = 2 \\times 3$. Hasilnya sama-sama 6.</p>
</blockquote>
<ul>
<li><p><strong>Distributif:</strong> $a \\times (b + c) = (a \\times b) + (a \\times c)$</p></li>
</ul>
<blockquote>
<p>Contoh: $5 \\times (3 + 2) = (5 \\times 3) + (5 \\times 2)$. Hasilnya sama-sama 25.</p>
</blockquote>
<h4>d. Operasi Pembagian</h4>
<p>Pembagian bilangan bulat menghasilkan bilangan bulat lain atau bilangan desimal.</p>
<p>Contoh: $20 \\div 4 = 5$ dan $10 \\div 4 = 2{,}5$</p>
<h3>2. OPERASI BILANGAN PECAHAN</h3>
<p>Bilangan pecahan adalah bilangan yang dinyatakan dalam bentuk a/b, dimana:</p>
<ul>
<li><p>a disebut pembilang</p></li>
<li><p>b disebut penyebut $(b \\neq 0)$</p></li>
</ul>
<h4>a. Penjumlahan dan Pengurangan Pecahan</h4>
<p>Untuk melakukan operasi penjumlahan dan pengurangan pecahan bisa dengan langkah-langkah berikut:</p>
<blockquote>
<p><strong>1) Samakan Penyebut</strong> – Jika menemukan penyebut yang tidak sama, cari KPK dari penyebutnya.</p>
<p><strong>2) Lakukan Operasi pada Pembilang</strong> – Setelah penyebut disamakan, operasikan pembilang.</p>
<p><strong>3) Sederhanakan Pecahan</strong> – Jika hasilnya dapat disederhanakan, bagi pembilang dan penyebut dengan FPB.</p>
</blockquote>
<ul>
<li><p><strong>Pecahan biasa dengan pecahan biasa (penyebut sama)</strong></p></li>
</ul>
<blockquote>
<p>$\\dfrac{2}{5} + \\dfrac{1}{5} = \\dfrac{2 + 1}{5} = \\dfrac{3}{5}$</p>
</blockquote>
<ul>
<li><p><strong>Pecahan biasa dengan pecahan biasa (penyebut beda)</strong></p></li>
</ul>
<blockquote>
<p>$\\dfrac{2}{3} + \\dfrac{3}{5} = \\ldots$</p>
<p><em>Cara 1:</em> Samakan penyebutnya dengan mencari KPK dari 3 dan 5</p>
<p>$\\dfrac{2}{3} + \\dfrac{3}{5} = \\dfrac{2\\times 5}{15} + \\dfrac{3\\times 3}{15} = \\dfrac{10}{15} + \\dfrac{9}{15} = \\dfrac{19}{15}$</p>
<p><em>Cara 2:</em> Khusus untuk penjumlahan dua pecahan, bisa dengan kali silang</p>
<p>$\\dfrac{2}{3} + \\dfrac{3}{5} = \\dfrac{(2\\times 5) + (3\\times 3)}{3\\times 5} = \\dfrac{10 + 9}{15} = \\dfrac{19}{15}$</p>
</blockquote>
<ul>
<li><p><strong>Pecahan biasa dengan bilangan bulat</strong></p></li>
</ul>
<blockquote>
<p>a. $\\dfrac{2}{3} + 6 = \\ldots$</p>
<p><em>Cara 1:</em> Samakan penyebutnya</p>
<p>$\\dfrac{2}{3} + \\dfrac{6}{1} = \\dfrac{2}{3} + \\dfrac{6\\cdot 3}{3} = \\dfrac{2}{3} + \\dfrac{18}{3} = \\dfrac{20}{3}$</p>
<p><em>Cara 2:</em> Kalikan bilangan bulat (6) dengan penyebut 3.</p>
<p>$\\dfrac{2}{3} + 6 = \\dfrac{2 + 6\\cdot 3}{3} = \\dfrac{2 + 18}{3} = \\dfrac{20}{3}$</p>
<p>b. $\\dfrac{8}{3} + 2 = \\ldots$</p>
<p><em>Cara 2:</em> Kalikan bilangan bulat (2) dengan penyebut 3.</p>
<p>$\\dfrac{8}{3} + 2 = \\dfrac{8 + 2\\cdot 3}{3} = \\dfrac{8 + 6}{3} = \\dfrac{14}{3}$</p>
<p>c. $\\dfrac{11}{3} - 2 = \\dfrac{11 - 2\\cdot 3}{3} = \\dfrac{11 - 6}{3} = \\dfrac{5}{3}$</p>
<p>d. $4 - \\dfrac{2}{5} = \\dfrac{4\\cdot 5 - 2}{5} = \\dfrac{20 - 2}{5} = \\dfrac{18}{5}$</p>
</blockquote>
<ul>
<li><p><strong>Pecahan biasa dengan pecahan campuran</strong></p></li>
</ul>
<blockquote>
<p>a. $\\dfrac{8}{3} + 2\\dfrac{1}{3} = \\ldots$</p>
<p>Ubah pecahan campuran menjadi pecahan biasa:</p>
<p>$\\dfrac{8}{3} + 2\\dfrac{1}{3} = \\dfrac{8}{3} + \\dfrac{(3\\times 2) + 1}{3} = \\dfrac{8}{3} + \\dfrac{7}{3} = \\dfrac{15}{3} = 5$</p>
<p>b. $2\\dfrac{2}{3} - \\dfrac{1}{2} = \\ldots$</p>
<p>$2\\dfrac{2}{3} - \\dfrac{1}{2} = \\dfrac{(3\\times 2) + 2}{3} - \\dfrac{1}{2} = \\dfrac{8}{3} - \\dfrac{1}{2} = \\dfrac{2\\times 8}{6} - \\dfrac{3\\times 1}{6} = \\dfrac{16}{6} - \\dfrac{3}{6} = \\dfrac{13}{6}$</p>
</blockquote>
<h4>b. Perkalian Pecahan</h4>
<p>Untuk melakukan operasi perkalian pecahan bisa dengan langkah-langkah berikut:</p>
<blockquote>
<p><strong>1) Kalikan Pembilang dan Penyebut</strong> – Operasikan langsung pembilang dengan pembilang dan penyebut dengan penyebut.</p>
<p><strong>2) Sederhanakan Hasil</strong> – Jika memungkinkan, sederhanakan hasil akhir.</p>
</blockquote>
<p>Contoh: $\\dfrac{2}{3} \\times \\dfrac{4}{5}$</p>
<p class="mt-pembahasan"><strong>Pembahasan:</strong> Kalikan pembilang dan penyebut.</p>
<p>$\\dfrac{2 \\times 4}{3 \\times 5} = \\dfrac{8}{15}$</p>
<h4>c. Pembagian Pecahan</h4>
<p>Untuk melakukan operasi pembagian pecahan bisa dengan langkah-langkah berikut:</p>
<blockquote>
<p><strong>1) Ubah Pembagian menjadi Perkalian dengan Invers</strong> – Invers atau kebalikan pecahan adalah menukar pembilang dan penyebut.</p>
<p><strong>2) Kalikan seperti Operasi Perkalian Pecahan.</strong></p>
</blockquote>
<p>Contoh: $\\dfrac{3}{4} \\div \\dfrac{5}{6}$</p>
<p class="mt-pembahasan"><strong>Pembahasan:</strong> Ubah pembagian menjadi perkalian dengan invers:</p>
<p>$\\dfrac{3}{4} \\div \\dfrac{5}{6} = \\dfrac{3}{4} \\times \\dfrac{6}{5} = \\dfrac{18}{20}$</p>
<h4>d. Tips Pengerjaan Operasi Pecahan</h4>
<blockquote>
<p><strong>1) Pahami KPK dan FPB</strong> – KPK sangat penting untuk menyamakan penyebut, sedangkan FPB untuk menyederhanakan hasil.</p>
<p><strong>2) Sederhanakan Pecahan di Awal</strong> – Jika memungkinkan, sederhanakan pembilang dan penyebut sebelum melakukan operasi untuk menghindari angka besar.</p>
<p><strong>3) Periksa Hasil Akhir</strong> – Pastikan pecahan dalam bentuk paling sederhana.</p>
</blockquote>
<h3>3. TIPS PENTING PECAHAN</h3>
<p>Pastikan penyebut sudah sama:</p>
<blockquote>
<p>a. $\\dfrac{2}{3} + \\dfrac{4}{3} = \\dfrac{2 + 4}{3} = \\dfrac{6}{3}$</p>
</blockquote>
<p>Jika angka sudah sederhana bisa langsung dikalikan:</p>
<blockquote>
<p>b. $\\dfrac{2}{3} \\times \\dfrac{4}{3} = \\dfrac{2\\times 4}{3\\times 3} = \\dfrac{8}{9}$</p>
</blockquote>
<p>Jika pembagian pecahan maka pembagi dibalik dan tanda operasi berubah jadi kali:</p>
<blockquote>
<p>c. $\\dfrac{2}{3} \\div \\dfrac{4}{3} = \\dfrac{2}{3} \\times \\dfrac{3}{4} = \\dfrac{2\\times 3}{3\\times 4} = \\dfrac{6}{12}$</p>
</blockquote>
<h4>Urutan Pengerjaan Operasi Hitung Campuran</h4>
<blockquote>
<p>1. Tanda kurung</p>
<p>2. Pangkat</p>
<p>3. Perkalian dan pembagian</p>
<p>4. Penjumlahan dan pengurangan</p>
</blockquote>
<p>Catatan: Untuk perkalian dan pembagian dikerjakan dari paling kiri/depan.</p>
<h3>4. DASAR PERSENTASE</h3>
<blockquote>
<p>a. $1\\% = \\dfrac{1}{100}$</p>
<p>b. $20\\% = 20 \\times \\dfrac{1}{100} = \\dfrac{20}{100}$</p>
<p>c. $20\\%$ dari $35 = \\dfrac{20}{100} \\times 35 = \\dfrac{1}{5} \\times 35 = 7$</p>
<p>d. $25\\%$ dari $\\dfrac{4}{5} = \\dfrac{25}{100} \\times \\dfrac{4}{5} = \\dfrac{1}{4} \\times \\dfrac{4}{5} = \\dfrac{1}{5}$</p>
</blockquote>
<h3>5. PERKALIAN DESIMAL</h3>
<p><strong>Tips perkalian desimal.</strong> Untuk menentukan letak koma perkalian desimal: jumlahkan banyak angka di belakang koma bilangan pertama dengan bilangan kedua.</p>
<blockquote>
<p>a. $0{,}05 \\times 0{,}03 = \\ldots$</p>
<p>Tinggal kalikan $5 \\times 3 = 15$. Letak koma: $0{,}05 = 2$ angka dan $0{,}03 = 2$ angka. Jadi letak koma $2 + 2 = 4$ angka di belakang koma sehingga menjadi <strong>0,0015</strong>.</p>
<p>b. $0{,}24 \\times 0{,}2 = \\ldots$</p>
<p>Tinggal kalikan $24 \\times 2 = 48$. Letak koma: $0{,}24 = 2$ angka dan $0{,}2 = 1$ angka. Jadi letak koma $2 + 1 = 3$ angka di belakang koma sehingga menjadi <strong>0,048</strong>.</p>
<p>c. $28 \\times 0{,}2 = \\ldots$</p>
<p>Tinggal kalikan $28 \\times 2 = 56$. Letak koma: $28 = 0$ angka dan $0{,}2 = 1$ angka. Jadi letak koma $0 + 1 = 1$ angka di belakang koma sehingga menjadi <strong>5,6</strong>.</p>
<p>d. $250 \\times 0{,}02 = \\ldots$</p>
<p>Tinggal kalikan $250 \\times 2 = 500$. Letak koma: $250 = 0$ angka dan $0{,}02 = 2$ angka. Jadi letak koma $0 + 2 = 2$ angka di belakang koma sehingga menjadi <strong>5,00 atau 5</strong>.</p>
</blockquote>
<h3>6. PEMBAGIAN DESIMAL</h3>
<p><strong>Tips pembagian desimal.</strong> Untuk menentukan letak koma pembagian desimal: kurangkan banyak angka di belakang koma bilangan pertama dengan bilangan kedua.</p>
<blockquote>
<p>a) $0{,}24 : 0{,}2 = \\ldots$</p>
<p>Tinggal bagi 24 dengan $2 = 12$. Letak koma: $0{,}24 = 2$ angka dan $0{,}2 = 1$ angka. Jadi letak koma $2 - 1 = 1$ angka di belakang koma sehingga menjadi <strong>1,2</strong>.</p>
<p>b) $0{,}12 : 0{,}6 = \\ldots$</p>
<p>Tinggal bagi 12 dengan $6 = 2$. Letak koma: $0{,}12 = 2$ angka dan $0{,}6 = 1$ angka. Jadi letak koma $2 - 1 = 1$ angka di belakang koma sehingga menjadi <strong>0,2</strong>.</p>
<p>c) $0{,}64 : 8 = \\ldots$</p>
<p>Tinggal bagi 64 dengan $8 = 8$. Letak koma: $0{,}64 = 2$ angka dan $8 = 0$ angka. Jadi letak koma $2 - 0 = 2$ angka di belakang koma sehingga menjadi <strong>0,08</strong>.</p>
<p>d) $18 : 0{,}9 = \\ldots$</p>
<p>Tinggal bagi 18 dengan $9 = 2$. Letak koma: $18 = 0$ angka dan $0{,}9 = 1$ angka. Jadi letak koma $0 - 1 = -1$, didapat −1 maka hasil pembagian dikali 10. Sehingga hasilnya menjadi <strong>20</strong>.</p>
<p>Jika didapat −3 maka hasil pembagian dikali 1.000.</p>
<p>Jika didapat −4 maka hasil pembagian dikali 10.000.</p>
<p>Dan seterusnya.</p>
</blockquote>
<h2>B. KESETARAAN (PERKALIAN SETARA, PEMBAGIAN SETARA)</h2>

<p>Soal kesetaraan meminta Anda mencari pasangan operasi (perkalian atau pembagian) yang <strong>hasilnya sama</strong>, atau mencari nilai yang membuat dua operasi setara.</p>
<blockquote>
<p><strong>Perkalian setara:</strong> $a \\times b = c \\times d$. Jika salah satu bilangan hilang, gunakan pembagian: $24 \\times 15 = 18 \\times x$, maka $x = (24 \\times 15) \\div 18 = 20$.</p>
<p><strong>Pembagian setara:</strong> $a \\div b = c \\div d$ sama artinya dengan $a \\times d = b \\times c$ (perkalian silang).</p>
<p><strong>Sederhanakan dahulu</strong> dengan membagi pembilang dan penyebut dengan FPB agar mudah dibandingkan.</p>
</blockquote>
<p><strong>Contoh:</strong> Pasangan perhitungan yang hasilnya sama adalah ...</p>
<blockquote>
<p>A. $960 \\div 24$ dan $1.140 \\div 30$</p>
<p>B. $840 \\div 28$ dan $930 \\div 31$</p>
<p>C. $750 \\div 25$ dan $820 \\div 20$</p>
<p>D. $1.200 \\div 40$ dan $1.300 \\div 50$</p>
<p>E. $1.100 \\div 25$ dan $1.250 \\div 25$</p>
</blockquote>
<p class="mt-pembahasan"><strong>Pembahasan:</strong></p>
<p>Hitung hasil tiap pasangan: A) 40 dan 38; B) 30 dan 30 (sama); C) 30 dan 41; D) 30 dan 26; E) 44 dan 50. Hanya B yang hasilnya sama.</p>
<p class="mt-jawaban"><strong>Jawaban: B</strong></p>
<p><strong>Tips:</strong> jika hasil bagi pertama sudah sama pada beberapa pilihan, tetap periksa hasil bagi kedua sebelum menentukan jawaban.</p>
<h3>HUBUNGAN RUAS (TEKNIK MENCORET)</h3>
<h4>a. $A \\times B = B \\times A$ (Sifat Komutatif Perkalian)</h4>
<p>Ketika bilangan dikalikan kemudian ditukar posisinya akan tetap menghasilkan hasil yang sama.</p>
<p>Contoh: $4 \\times 2 = 2 \\times 4$</p>
<h4>b. Mencoret Bilangan dalam 1 Ruas</h4>
<p>Digunakan untuk menyederhanakan suatu bilangan. Jika satu ruas maka boleh mencoret atas dengan bawah.</p>
<p>Contoh:</p>
<blockquote>
<p>$\\dfrac{8}{10} = \\dfrac{12}{x}$</p>
<p>$\\dfrac{8}{10}$ disederhanakan (sama-sama dibagi 2) menjadi $\\dfrac{4}{5}$, sehingga $\\dfrac{4}{5} = \\dfrac{12}{x}$</p>
<p>$x = \\dfrac{12 \\times 5}{4}$</p>
<p>$x = 15$</p>
</blockquote>
<h4>c. Mencoret Bilangan Beda Ruas</h4>
<p>Digunakan untuk menyederhanakan suatu bilangan. Jika beda ruas maka boleh coret atas dengan atas dan bawah dengan bawah.</p>
<p>Contoh:</p>
<blockquote>
<p>$\\dfrac{8}{10} = \\dfrac{12}{x}$</p>
<p>8 dan 12 (sama-sama dibagi 4) menjadi $\\dfrac{2}{10} = \\dfrac{3}{x}$</p>
<p>$x = \\dfrac{3 \\times 10}{2}$</p>
<p>$x = 15$</p>
</blockquote>
<h2>C. ESTIMASI</h2>

<p>Estimasi menuntut hasil <strong>perkiraan terdekat</strong>, bukan hasil tepat. Bulatkan bilangan ke nilai yang mudah dihitung, kemudian pilih jawaban terdekat.</p>
<blockquote>
<p><strong>Langkah:</strong></p>
<p>1) Bulatkan tiap bilangan ke puluhan, ratusan, atau bilangan "ramah" (mis. 49 menjadi 50).</p>
<p>2) Usahakan satu bilangan dibulatkan ke atas dan satu ke bawah agar galatnya saling meniadakan.</p>
<p>3) Hitung, kemudian cocokkan dengan opsi terdekat.</p>
<p>4) Jika opsi berdekatan, hitung lebih teliti.</p>
</blockquote>
<p><strong>Contoh:</strong> Estimasi terdekat dari hasil $(1.204 \\times 4{,}9) \\div 3{,}1$ adalah ...</p>
<blockquote>
<p>A. 1.000 &nbsp; B. 1.500 &nbsp; C. 2.000 &nbsp; D. 2.500 &nbsp; E. 3.000</p>
</blockquote>
<p class="mt-pembahasan"><strong>Pembahasan:</strong></p>
<p>Bulatkan: 1.204 menjadi 1.200, 4,9 menjadi 5, dan 3,1 menjadi 3. Maka $(1.200 \\times 5) \\div 3 = 2.000$. Hasil sebenarnya sekitar 1.903, paling dekat dengan 2.000.</p>
<p class="mt-jawaban"><strong>Jawaban: C</strong></p>
`
    },
    {
      id: "tema5",
      nama: "Numerik: Deret Angka",
      konten: `
<blockquote class="kisi">
<p><strong>Kisi-kisi SKD 2026 – Deret Angka:</strong> Mengukur kemampuan individu dalam melihat pola hubungan angka.</p>
</blockquote>

<h2>A. JENIS-JENIS POLA</h2>
<div class="mt-table-wrap"><table>
<thead><tr><th><strong>Pola</strong></th><th><strong>Ciri</strong></th><th><strong>Contoh</strong></th></tr></thead>
<tbody>
<tr><td>Aritmetika (1 tingkat)</td><td>Selisih tetap</td><td>3, 7, 11, 15, 19 (+4)</td></tr>
<tr><td>Selisih bertingkat 2</td><td>Selisih membentuk deret aritmetika</td><td>2, 3, 5, 8, 12, 17 (selisih 1, 2, 3, 4, 5)</td></tr>
<tr><td>Selisih bertingkat 3</td><td>Selisih tingkat 2 membentuk deret aritmetika</td><td>1, 2, 5, 11, 21, 36 (selisih 1, 3, 6, 10, 15; lalu 2, 3, 4, 5)</td></tr>
<tr><td>Geometri</td><td>Rasio tetap</td><td>3, 6, 12, 24, 48 ($\\times 2$)</td></tr>
<tr><td>Fibonacci</td><td>Suku = jumlah dua suku sebelumnya</td><td>1, 1, 2, 3, 5, 8, 13</td></tr>
<tr><td>Kuadrat / kubik</td><td>Bilangan berpangkat</td><td>1, 4, 9, 16, 25 / 1, 8, 27, 64</td></tr>
<tr><td>Kali lalu tambah/kurang</td><td>Suku = suku sebelumnya $\\times a \\pm b$</td><td>7, 13, 25, 49 ($\\times 2 - 1$)</td></tr>
<tr><td>Selang-seling (melompat)</td><td>Dua deret tergabung</td><td>64, 63, 65, 64, 66, 65 ...</td></tr>
<tr><td>Campuran</td><td>Operasi berganti-ganti</td><td>2, 4, 6, 12, 14, 28 ($\\times 2$, $+2$, $\\times 2$ ...)</td></tr>
</tbody></table></div>
<p>Pola selisih bertingkat sering disebut dengan istilah 1 towew, 2 towew, dan 3 towew. Urutan pemeriksaan: cek selisih, cek rasio, cek pola melompat, lalu pola campuran.</p>
<h2>B. POLA GESER DAN POLA MELOMPAT</h2>
<h3>1. Pola Bilangan</h3>
<p>Materi pola bilangan merupakan salah satu materi favorit yang selalu muncul di SKD CPNS maupun Kedinasan. Untuk mengerjakan materi ini gunakan <strong>pola geser</strong> dan <strong>pola melompat</strong>. Usahakan teman-teman menggunakan pola geser terlebih dahulu baru pola melompat.</p>
<p><strong>a.</strong> 64, 63, 65, 64, x, 65, 67, 66</p>
<blockquote>
<p>A. 64 D. 68</p>
<p>B. 65 E. 70</p>
<p>C. 66</p>
</blockquote>
<p class="mt-pembahasan"><strong>Pembahasan:</strong></p>
<p><strong>Cara 1 : cara geser</strong></p>
<blockquote>
<p>64, 63, 65, 64, 66, 65, 67, 66</p>
<p>Selisih antar suku: −1, +2, −1, +2, −1, +2, −1</p>
</blockquote>
<p><strong>Cara 2 : cara melompat</strong></p>
<blockquote>
<p>Suku ke-1, 3, 5, 7: 64, 65, 66, 67 (+1 tiap lompatan)</p>
<p>Suku ke-2, 4, 6, 8: 63, 64, 65, 66 (+1 tiap lompatan)</p>
</blockquote>
<p>Kalau kita perhatikan cara geser lebih aman daripada pola melompat.</p>
<p class="mt-jawaban"><strong>Jawaban: C</strong></p>
<p><strong>b.</strong> 50, 40, 100, 90, x, 140, 200, 190</p>
<blockquote>
<p>A. 120 D. 150</p>
<p>B. 130 E. 160</p>
<p>C. 140</p>
</blockquote>
<p class="mt-pembahasan"><strong>Pembahasan:</strong></p>
<p><strong>Cara 1 : cara geser</strong></p>
<blockquote>
<p>50, 40, 100, 90, 150, 140, 200, 190</p>
<p>Selisih antar suku: −10, +60, −10, +60, −10, +60, −10</p>
</blockquote>
<p><strong>Cara 2 : cara melompat</strong></p>
<blockquote>
<p>Suku ke-1, 3, 5, 7: 50, 100, 150, 200 (+50 tiap lompatan)</p>
<p>Suku ke-2, 4, 6, 8: 40, 90, 140, 190 (+50 tiap lompatan)</p>
</blockquote>
<p class="mt-jawaban"><strong>Jawaban: D</strong></p>
<p><strong>c.</strong> 27, 23, 19, 15, 11, …, …</p>
<blockquote>
<p>A. 9,5 D. 10,6</p>
<p>B. 8,4 E. 11,7</p>
<p>C. 7,3</p>
</blockquote>
<p class="mt-pembahasan"><strong>Pembahasan:</strong></p>
<blockquote>
<p>27, 23, 19, 15, 11, 7, 3</p>
<p>Selisih antar suku: −4 setiap suku</p>
</blockquote>
<p class="mt-jawaban"><strong>Jawaban: C</strong></p>
<p><strong>d.</strong> 7, 13, 25, 49, …, …</p>
<blockquote>
<p>A. 93, 183 D. 94, 190</p>
<p>B. 97, 193 E. 92, 192</p>
<p>C. 95, 191</p>
</blockquote>
<p class="mt-pembahasan"><strong>Pembahasan:</strong></p>
<p><strong>Cara 1</strong></p>
<blockquote>
<p>7, 13, 25, 49, 97, 193</p>
<p>Selisih: +6, +12, +24, +48, +96 (setiap selisih dikali 2)</p>
</blockquote>
<p><strong>Cara 2</strong></p>
<blockquote>
<p>7, 13, 25, 49, 97, 193 → setiap suku: $\\times 2 - 1$</p>
</blockquote>
<p class="mt-jawaban"><strong>Jawaban: B</strong></p>
<p><strong>e.</strong> 31, 32, 36, 37, 46, 47, 66, 67, …, …</p>
<blockquote>
<p>A. 100, 109 D. 104, 109</p>
<p>B. 102, 108 E. 103, 108</p>
<p>C. 106, 107</p>
</blockquote>
<p class="mt-pembahasan"><strong>Pembahasan:</strong></p>
<blockquote>
<p>31, 32, 36, 37, 46, 47, 66, 67, 106, 107</p>
<p>Suku ke-1, 3, 5, 7, 9: 31, 36, 46, 66, 106 → selisih +5, +10, +20, +40 (dikali 2 tiap langkah)</p>
<p>Suku ke-2, 4, 6, 8, 10: 32, 37, 47, 67, 107 → selisih +5, +10, +20, +40 (dikali 2 tiap langkah)</p>
</blockquote>
<p class="mt-jawaban"><strong>Jawaban: C</strong></p>
<p><strong>36.</strong> 212, 101, 313, −212, 101, −313, −212, −101, …, …</p>
<p class="mt-pembahasan"><strong>Pembahasan:</strong> (diagram pembahasan pada scan berupa kotak dan tanda +/−)</p>
<blockquote>
<p>212, 101, 313, −212, 101, −313, −212, −101, −313, 212</p>
</blockquote>
<p class="mt-jawaban"><strong>Jawaban: A</strong></p>
<h2>C. MATRIKS DERET</h2>

<p>Pada matriks deret, bilangan disusun dalam tabel. Setiap baris (atau kolom) memakai aturan yang sama untuk menghasilkan bilangan terakhirnya.</p>
<blockquote>
<p><strong>Langkah:</strong></p>
<p>1) Pilih baris yang lengkap dan cari hubungan antarkolom dengan operasi dasar (tambah, kurang, kali, kuadrat).</p>
<p>2) Uji aturan itu pada semua baris lengkap lainnya.</p>
<p>3) Terapkan aturan pada baris yang memuat bilangan hilang.</p>
<p>4) Jika tidak cocok, coba hubungan antarbaris atau antarkolom lain.</p>
</blockquote>
<p><strong>Contoh:</strong> Tentukan nilai x!</p>
<div class="mt-table-wrap"><table>
<tbody>
<tr><td>2</td><td>5</td><td>9</td></tr>
<tr><td>3</td><td>4</td><td>13</td></tr>
<tr><td>4</td><td>6</td><td>x</td></tr>
</tbody></table></div>
<blockquote>
<p>A. 20 &nbsp; B. 21 &nbsp; C. 22 &nbsp; D. 23 &nbsp; E. 24</p>
</blockquote>
<p class="mt-pembahasan"><strong>Pembahasan:</strong></p>
<p>Pada tiap baris: $(\\text{kolom 1})^2 + \\text{kolom 2} = \\text{kolom 3}$. Cek: $2^2 + 5 = 9$ dan $3^2 + 4 = 13$. Maka $x = 4^2 + 6 = 22$.</p>
<p class="mt-jawaban"><strong>Jawaban: C</strong></p>
<h2>D. POLA BILANGAN TABEL</h2>

<p>Pada soal ini diberikan tabel "suku ke-n" dan nilainya. Anda diminta mencari nilai pada suku tertentu yang jauh.</p>
<blockquote>
<p><strong>Langkah:</strong></p>
<p>1) Hitung selisih nilai dibagi selisih suku untuk mendapat beda ($b$).</p>
<p>2) Rumus: $\\text{nilai} = b \\times n + c$, dengan $n$ adalah nomor suku. Cari $c$ dari satu data.</p>
<p>3) Uji rumus pada data lain, lalu hitung suku yang ditanyakan.</p>
</blockquote>
<p><strong>Contoh:</strong></p>
<div class="mt-table-wrap"><table>
<thead><tr><th style="text-align:center">Suku ke-</th><th style="text-align:center">Nilai</th></tr></thead>
<tbody>
<tr><td style="text-align:center">1</td><td style="text-align:center">8</td></tr>
<tr><td style="text-align:center">4</td><td style="text-align:center">17</td></tr>
<tr><td style="text-align:center">7</td><td style="text-align:center">26</td></tr>
<tr><td style="text-align:center">12</td><td style="text-align:center">41</td></tr>
</tbody></table></div>
<p>Nilai pada suku ke-30 adalah ...</p>
<blockquote>
<p>A. 85 &nbsp; B. 90 &nbsp; C. 95 &nbsp; D. 98 &nbsp; E. 105</p>
</blockquote>
<p class="mt-pembahasan"><strong>Pembahasan:</strong></p>
<p>Beda = $(17 - 8) \\div (4 - 1) = 3$. Maka $\\text{nilai} = 3n + c$; dari $n = 1$: $3 + c = 8$, sehingga $c = 5$. Cek $n = 7$: $3(7) + 5 = 26$ (cocok). Untuk $n = 30$: $3(30) + 5 = 95$.</p>
<p class="mt-jawaban"><strong>Jawaban: C</strong></p>
<p>Jika selisih antar nilai tidak tetap tetapi selisih berikutnya tetap, polanya kuadrat (selisih bertingkat 2).</p>
`
    },
    {
      id: "tema6",
      nama: "Numerik: Perbandingan Kuantitatif",
      konten: `
<blockquote class="kisi">
<p><strong>Kisi-kisi SKD 2026 – Perbandingan Kuantitatif:</strong> Mengukur kemampuan individu untuk menarik kesimpulan berdasarkan dua atau tiga data kuantitatif.</p>
</blockquote>

<h2>A. KONSEP KECUKUPAN DATA</h2>
<p>Pada soal kecukupan data, Anda <strong>tidak perlu menghitung hasil akhir</strong>. Anda hanya memutuskan apakah informasi pada pernyataan (1) dan (2) cukup untuk menjawab pertanyaan.</p>
<p>Pilihan jawaban baku:</p>
<blockquote>
<p>A. Pernyataan (1) SAJA cukup untuk menjawab</p>
<p>B. Pernyataan (2) SAJA cukup untuk menjawab</p>
<p>C. DUA pernyataan BERSAMA-SAMA cukup, tetapi masing-masing tidak cukup</p>
<p>D. Pernyataan (1) SAJA cukup atau (2) SAJA cukup (masing-masing cukup)</p>
<p>E. Pernyataan (1) DAN (2) bersama-sama TIDAK cukup</p>
</blockquote>
<blockquote>
<p><strong>Alur keputusan:</strong></p>
<p>1) Nilai pernyataan (1) sendiri, lalu pernyataan (2) sendiri.</p>
<p>2) Hanya (1) cukup: A. Hanya (2) cukup: B. Keduanya cukup sendiri-sendiri: D.</p>
<p>3) Tidak ada yang cukup sendiri: gabungkan. Jika cukup: C; jika tetap tidak: E.</p>
<p>4) Untuk pertanyaan ya/tidak, data cukup jika jawabannya <strong>pasti ya</strong> atau <strong>pasti tidak</strong>.</p>
</blockquote>
<h2>B. KECUKUPAN DATA – ALJABAR</h2>
<p>Untuk menentukan n variabel diperlukan n persamaan yang <strong>saling bebas</strong>. Waspadai dua persamaan yang sebenarnya sama.</p>
<p><strong>Contoh 1:</strong> Berapakah nilai $x + y$?</p>
<blockquote>
<p>(1) $x - y = 2$</p>
<p>(2) $2x + 2y = 18$</p>
</blockquote>
<p class="mt-pembahasan"><strong>Pembahasan:</strong> Pernyataan (1) tidak cukup ($x + y$ bisa bermacam nilai). Pernyataan (2) dibagi 2 menjadi $x + y = 9$, cukup.</p>
<p class="mt-jawaban"><strong>Jawaban: B</strong></p>
<p><strong>Contoh 2:</strong> Berapakah nilai x?</p>
<blockquote>
<p>(1) $2x + y = 10$</p>
<p>(2) $4x + 2y = 20$</p>
</blockquote>
<p class="mt-pembahasan"><strong>Pembahasan:</strong> Persamaan (2) adalah (1) dikali 2, sehingga tidak memberi informasi baru. Bersama-sama pun nilai x tidak dapat ditentukan.</p>
<p class="mt-jawaban"><strong>Jawaban: E</strong></p>
<h2>C. KECUKUPAN DATA – BILANGAN</h2>
<p>Ingat sifat bilangan: genap, ganjil, prima (2 adalah satu-satunya prima genap), kelipatan, dan faktor.</p>
<h3>MACAM-MACAM BILANGAN (REFERENSI)</h3>
<h4>a. Bilangan Asli</h4>
<p>Bilangan asli adalah himpunan bilangan bulat positif yang dimulai dari angka 1 sampai tak terhingga.</p>
<p>Contoh: 1, 2, 3, 4, …</p>
<h4>b. Bilangan Cacah</h4>
<p>Bilangan cacah adalah himpunan bilangan positif yang dimulai dari angka 0 sampai tak terhingga.</p>
<p>Contoh: 0, 1, 2, 3, 4, …</p>
<h4>c. Bilangan Bulat</h4>
<p>Bilangan bulat adalah himpunan bilangan yang bukan bilangan desimal maupun pecahan. Bilangan bulat terdiri dari bilangan bulat negatif, bilangan nol dan bilangan bulat positif.</p>
<p>Contoh: …, −2, −1, 0, 1, 2, 3, …</p>
<h4>d. Bilangan Genap</h4>
<p>Bilangan genap adalah bilangan asli yang habis dibagi 2.</p>
<p>Contoh: 0, 2, 4, 6, 8, …</p>
<h4>e. Bilangan Ganjil</h4>
<p>Bilangan ganjil adalah bilangan asli yang tidak habis dibagi 2.</p>
<p>Contoh: 1, 3, 5, 7, …</p>

<p><strong>Contoh 1:</strong> Apakah bilangan positif n habis dibagi 6?</p>
<blockquote>
<p>(1) n habis dibagi 3.</p>
<p>(2) n adalah bilangan genap.</p>
</blockquote>
<p class="mt-pembahasan"><strong>Pembahasan:</strong> (1) saja tidak cukup (mis. 9 dan 12). (2) saja tidak cukup (mis. 4 dan 6). Bersama-sama, n habis dibagi 2 dan 3 sehingga habis dibagi 6.</p>
<p class="mt-jawaban"><strong>Jawaban: C</strong></p>
<p><strong>Contoh 2:</strong> Apakah n bilangan ganjil?</p>
<blockquote>
<p>(1) $n + 1$ adalah bilangan genap.</p>
<p>(2) n adalah bilangan prima.</p>
</blockquote>
<p class="mt-pembahasan"><strong>Pembahasan:</strong> (1) $n + 1$ genap, maka n pasti ganjil, cukup. (2) tidak cukup karena n bisa 2 (genap) atau 3 (ganjil).</p>
<p class="mt-jawaban"><strong>Jawaban: A</strong></p>
<h2>D. KECUKUPAN DATA – SOAL CERITA</h2>
<p>Pada soal cerita, tentukan dahulu rumus yang menghubungkan besaran yang ditanya (mis. $\\text{jarak} = \\text{kecepatan} \\times \\text{waktu}$). Hanya informasi yang membuat besaran itu dapat dihitung yang dianggap cukup. Informasi pelengkap (jam mulai, warna kendaraan) biasanya tidak relevan.</p>
<p><strong>Contoh 1:</strong> Berapa jarak kota A ke kota B yang ditempuh Budi dengan motor?</p>
<blockquote>
<p>(1) Kecepatan motor 40 km/jam.</p>
<p>(2) Waktu tempuh 3 jam.</p>
</blockquote>
<p class="mt-pembahasan"><strong>Pembahasan:</strong> $\\text{Jarak} = \\text{kecepatan} \\times \\text{waktu}$. Masing-masing sendirian tidak cukup, tetapi bersama-sama diperoleh $40 \\times 3 = 120$ km.</p>
<p class="mt-jawaban"><strong>Jawaban: C</strong></p>
<p><strong>Contoh 2:</strong> Berapa jumlah uang Rina?</p>
<blockquote>
<p>(1) Jika ia membeli 4 pensil seharga Rp3.000 per buah, uangnya tersisa Rp8.000.</p>
<p>(2) Jika ia membeli 5 pensil seharga Rp3.000 per buah, uangnya tersisa Rp5.000.</p>
</blockquote>
<p class="mt-pembahasan"><strong>Pembahasan:</strong> (1) uang = $12.000 + 8.000$ = Rp20.000, cukup. (2) uang = $15.000 + 5.000$ = Rp20.000, juga cukup. Masing-masing cukup.</p>
<p class="mt-jawaban"><strong>Jawaban: D</strong></p>
`
    },
    {
      id: "tema7",
      nama: "Numerik: Soal Cerita",
      konten: `
<blockquote class="kisi">
<p><strong>Kisi-kisi SKD 2026 – Soal Cerita:</strong> Mengukur kemampuan individu untuk melakukan analisis kuantitatif dari informasi yang diberikan.</p>
</blockquote>

<h2>A. SOAL CERITA UMUM</h2>
<p>Langkah: (1) tulis yang diketahui dan ditanya, (2) ubah cerita menjadi persamaan atau perbandingan, (3) hitung, (4) cek kewajaran hasil. Kata kunci seperti "persen dari", "lebih dari", "sebanding", dan "rata-rata" menentukan operasi yang dipakai.</p>
<p><strong>Contoh (persentase kapasitas):</strong> Sebuah bak terisi 25% dari kapasitasnya. Setelah ditambah air hingga 60%, volume air yang ditambahkan adalah 700 liter. Berapa liter air yang harus ditambahkan untuk mengisi dari 25% hingga 90%?</p>
<p class="mt-pembahasan"><strong>Pembahasan:</strong></p>
<p>Dari 25% ke 60% adalah tambahan $35\\% = 700$ liter, sehingga $1\\% = 20$ liter. Dari 25% ke 90% adalah tambahan 65%, yaitu $65 \\times 20 = 1.300$ liter.</p>
<p class="mt-jawaban"><strong>Jawaban: 1.300 liter</strong></p>
<h3>1. PERBANDINGAN SENILAI</h3>
<p>Perbandingan senilai merupakan perbandingan dengan dua variabel atau lebih yang apabila suatu variabel bertambah maka variabel lainnya juga ikut bertambah dan berlaku sebaliknya.</p>
<p>Simple nya,</p>
<ul>
<li><p><strong>Kiri (+) → Kanan (+)</strong> – Jika ruas kiri bertambah maka ruas kanan juga bertambah</p></li>
<li><p><strong>Kiri (−) → Kanan (−)</strong> – Jika ruas kiri berkurang maka ruas kanan juga berkurang</p></li>
</ul>
<p><strong>Contoh:</strong></p>
<p>Sebuah mesin mampu mencetak 3 permen. Berapa banyak permen yang tercetak jika yang bekerja ada 4 mesin?</p>
<blockquote>
<p>A. 7 D. 15</p>
<p>B. 9 E. 16</p>
<p>C. 12</p>
</blockquote>
<p class="mt-pembahasan"><strong>Pembahasan:</strong></p>
<blockquote>
<p>1 mesin → 3 permen</p>
<p>4 mesin → x permen</p>
</blockquote>
<p>Semakin banyak mesin yang bekerja maka semakin banyak juga permen yang tercetak, sehingga perbandingan ini merupakan perbandingan senilai.</p>
<p>$\\dfrac{1}{4} = \\dfrac{3}{x}$</p>
<p>$x = 3 \\cdot 4$</p>
<p>$x = 12$</p>
<p>Jadi, banyak permen yang tercetak jika yang bekerja ada 4 mesin adalah 12 permen.</p>
<h3>2. PERBANDINGAN TAK SENILAI</h3>
<p>Perbandingan tak senilai merupakan perbandingan dengan dua variabel atau lebih yang apabila suatu variabel bertambah maka variabel lainnya jadi berkurang dan berlaku sebaliknya.</p>
<p>Simple nya,</p>
<ul>
<li><p><strong>Kiri (+) → Kanan (−)</strong> – Jika ruas kiri bertambah maka ruas kanan menjadi berkurang</p></li>
<li><p><strong>Kiri (−) → Kanan (+)</strong> – Jika ruas kiri berkurang maka ruas kanan menjadi bertambah</p></li>
</ul>
<p><strong>Contoh:</strong></p>
<p>Suatu pekerjaan dikerjakan oleh 12 orang dalam waktu 6 hari. Berapa banyak orang yang dibutuhkan agar pekerjaan tersebut selesai dalam 3 hari?</p>
<blockquote>
<p>A. 7 D. 15</p>
<p>B. 9 E. 16</p>
<p>C. 24</p>
</blockquote>
<p class="mt-pembahasan"><strong>Pembahasan:</strong></p>
<blockquote>
<p>12 orang → 6 hari</p>
<p>x orang → 3 hari</p>
</blockquote>
<p>Semakin banyak orang yang bekerja maka semakin cepat pekerjaan akan selesai, sehingga waktu yang dibutuhkan semakin singkat atau sedikit. Perbandingan ini merupakan perbandingan tak senilai.</p>
<p>$\\dfrac{12}{x} = \\dfrac{3}{6}$</p>
<p>$12 \\cdot 6 = 3 \\cdot x$</p>
<p>$x = \\dfrac{12 \\cdot 6}{3}$</p>
<p>$x = 24$</p>
<p>Jadi, banyak orang yang dibutuhkan agar pekerjaan selesai dalam 3 hari adalah 24 orang.</p>
<h2>B. TABEL PERNYATAAN</h2>
<h3>TABEL</h3>
<p>Materi analisis tabel merupakan materi yang pernah muncul di tes SKD CPNS 2021, 2023, dan 2024. Materi ini tidak keluar di kedinasan 2023, namun materi ini muncul di SKD kedinasan 2021, 2022, 2024, dan 2025.</p>
<p><strong>Tabel</strong> adalah daftar berisi ikhtisar sejumlah (besar) data informasi, biasanya berupa kata-kata dan bilangan yang tersusun secara bersistem, urut ke bawah dalam lajur dan deret tertentu dengan garis pembatas sehingga dapat dengan mudah disimak.</p>
<p><strong>Grafik</strong> adalah lukisan pasang surut suatu keadaan dengan garis atau gambar (tentang turun naiknya hasil, statistik, dan sebagainya). Umumnya grafik digunakan untuk membandingkan jumlah data. Selain itu, digunakan pula untuk menunjukkan fluktuasi suatu perkembangan jumlah, misalnya dalam rentang waktu lima tahun, enam tahun, sepuluh tahun, atau lebih. Dengan grafik, perbandingan serta naik turunnya suatu jumlah data akan lebih jelas.</p>
<h4>Langkah menjawab soal Tabel dan Grafik</h4>
<ul>
<li><p><strong>Membaca pertanyaan terlebih dahulu</strong> – Dengan membaca pertanyaan, kita dapat mengetahui apa yang diminta pada soal tersebut termasuk syarat-syarat yang berlaku untuk mendapatkan jawaban.</p></li>
<li><p><strong>Membaca keterangan tabel/grafik</strong> – Keterangan tersebut merupakan kunci penjelasan tentang data yang disampaikan, misalnya dalam bentuk urutan tahun, persentase, atau angka-angka. Hal ini sangat penting karena jika kita salah membaca maka jawaban yang kita dapatkan akan salah tentunya.</p></li>
<li><p><strong>Mengolah data jika diperlukan</strong> – Terkadang jawaban yang kita cari tidak langsung terlihat pada tabel/grafik. Kita perlu mengolah data terlebih dahulu, seperti menjumlahkan, mengalikan, mencari selisih, mencari median, rata-rata dan sebagainya.</p></li>
</ul>
<h4>TIPS!</h4>
<ul>
<li><p>Baca terlebih dahulu pertanyaannya</p></li>
<li><p>Beri tanda sesuai syarat yang ada di soal</p></li>
<li><p>Eliminasi jawaban sesuai data yang terdapat disoal</p></li>
</ul>

<p>Pada tipe ini disajikan tabel atau grafik, kemudian beberapa pernyataan yang harus dinilai benar atau salah. Kerjakan dengan langkah berikut.</p>
<p><strong>Contoh:</strong> Perhatikan data penjualan (unit) empat toko berikut.</p>
<div class="mt-table-wrap"><table>
<thead><tr><th><strong>Toko</strong></th><th><strong>Januari</strong></th><th><strong>Februari</strong></th><th><strong>Maret</strong></th></tr></thead>
<tbody>
<tr><td>A</td><td>120</td><td>150</td><td>180</td></tr>
<tr><td>B</td><td>200</td><td>180</td><td>160</td></tr>
<tr><td>C</td><td>90</td><td>110</td><td>130</td></tr>
<tr><td>D</td><td>150</td><td>150</td><td>150</td></tr>
</tbody></table></div>
<blockquote>
<p>(1) Penjualan toko A naik setiap bulan.</p>
<p>(2) Total penjualan tertinggi terjadi pada bulan Februari.</p>
<p>(3) Penjualan toko C naik 20 unit setiap bulan.</p>
<p>(4) Rata-rata penjualan empat toko pada Januari adalah 150 unit.</p>
</blockquote>
<p>Pernyataan yang benar adalah ...</p>
<blockquote>
<p>A. (1) dan (2) &nbsp; B. (1) dan (3) &nbsp; C. (2) dan (4) &nbsp; D. (3) dan (4) &nbsp; E. (1), (2), dan (3)</p>
</blockquote>
<p class="mt-pembahasan"><strong>Pembahasan:</strong></p>
<blockquote>
<p>(1) 120, 150, 180: naik tiap bulan, benar.</p>
<p>(2) Total Januari 560, Februari 590, Maret 620. Tertinggi Maret, salah.</p>
<p>(3) 90, 110, 130: naik 20 tiap bulan, benar.</p>
<p>(4) Rata-rata Januari = $560 \\div 4 = 140$, salah.</p>
</blockquote>
<p class="mt-jawaban"><strong>Jawaban: B</strong></p>
<h2>C. KOMBINASI PERNYATAAN</h2>

<p>Pada tipe ini cerita memuat data, kemudian ada beberapa pernyataan (1), (2), (3), (4) yang harus dihitung dan dinilai. Jawabannya berupa kombinasi pernyataan yang benar. Untuk soal himpunan, gunakan rumus gabungan: $n(A \\cup B) = n(A) + n(B) - n(A \\cap B)$.</p>
<p><strong>Contoh:</strong> Dalam sebuah kelas terdapat 30 siswa. Sebanyak 60% menyukai matematika, 40% menyukai bahasa, dan 10% tidak menyukai keduanya.</p>
<blockquote>
<p>(1) 3 siswa menyukai kedua pelajaran.</p>
<p>(2) 15 siswa hanya menyukai matematika.</p>
<p>(3) 11 siswa hanya menyukai bahasa.</p>
<p>(4) 27 siswa menyukai paling sedikit satu pelajaran.</p>
</blockquote>
<p class="mt-pembahasan"><strong>Pembahasan:</strong></p>
<p>Suka matematika = 18, suka bahasa = 12, tidak suka keduanya = 3 siswa. Suka paling sedikit satu = $30 - 3 = 27$ (pernyataan 4 benar). Suka keduanya = $18 + 12 - 27 = 3$ (pernyataan 1 benar). Hanya matematika = $18 - 3 = 15$ (pernyataan 2 benar). Hanya bahasa = $12 - 3 = 9$, bukan 11 (pernyataan 3 salah).</p>
<p class="mt-jawaban"><strong>Jawaban: pernyataan (1), (2), dan (4) benar</strong></p>
<h2>D. TABEL PERNYATAAN – KOMBINASI OPTIMAL</h2>

<p>Pada kombinasi optimal, Anda memilih kombinasi barang atau paket yang memenuhi syarat (jumlah minimum, anggaran maksimum), lalu menentukan yang paling murah atau paling menguntungkan.</p>
<blockquote>
<p><strong>Langkah:</strong></p>
<p>1) Tulis syarat dan tujuan (mis. minimal 300 kg, biaya paling rendah).</p>
<p>2) Hitung total berat dan biaya tiap opsi.</p>
<p>3) Gugurkan opsi yang tidak memenuhi syarat.</p>
<p>4) Bandingkan sisa opsi sesuai tujuan.</p>
<p>5) Cepat: hitung harga per satuan untuk mengetahui paket paling efisien.</p>
</blockquote>
<p><strong>Contoh:</strong> Sebuah koperasi membutuhkan paling sedikit 300 kg pupuk dengan biaya serendah mungkin. Tersedia paket P (50 kg, Rp400.000), Q (75 kg, Rp550.000), R (100 kg, Rp700.000), dan S (120 kg, Rp900.000). Kombinasi yang paling hemat adalah ...</p>
<blockquote>
<p>A. 3 paket P dan 2 paket Q</p>
<p>B. 4 paket Q</p>
<p>C. 3 paket R</p>
<p>D. 2 paket S dan 1 paket P</p>
<p>E. 1 paket P, 1 paket Q, 1 paket R, dan 1 paket S</p>
</blockquote>
<p class="mt-pembahasan"><strong>Pembahasan:</strong></p>
<blockquote>
<p>A) $150 + 150 = 300$ kg; biaya $1.200.000 + 1.100.000$ = Rp2.300.000.</p>
<p>B) 300 kg; biaya Rp2.200.000.</p>
<p>C) 300 kg; biaya Rp2.100.000.</p>
<p>D) $240 + 50 = 290$ kg, kurang dari 300 kg sehingga gugur.</p>
<p>E) 345 kg; biaya $400.000 + 550.000 + 700.000 + 900.000$ = Rp2.550.000.</p>
</blockquote>
<p>Opsi yang memenuhi syarat adalah A, B, C, dan E. Termurah adalah opsi C (Rp2.100.000).</p>
<p class="mt-jawaban"><strong>Jawaban: C</strong></p>
`
    },
    {
      id: "tema8",
      nama: "Figural: Serial",
      konten: `
<blockquote class="kisi">
<p><strong>Kisi-kisi SKD 2026 – Serial:</strong> Mengukur kemampuan individu dalam melihat pola hubungan dalam bentuk gambar.</p>
</blockquote>

<p>Figural serial menyajikan deretan gambar yang berubah menurut pola tertentu. Tugas Anda menentukan gambar berikutnya.</p>
<blockquote>
<p><strong>Daftar perubahan yang diperiksa:</strong></p>
<p>1) <strong>Posisi</strong>: bergeser, berpindah sudut, naik atau turun.</p>
<p>2) <strong>Arah</strong>: rotasi searah atau berlawanan jarum jam (90°, 45°), pencerminan.</p>
<p>3) <strong>Warna</strong>: hitam dan putih bergantian.</p>
<p>4) <strong>Jumlah</strong>: bertambah atau berkurang secara tetap.</p>
<p>5) <strong>Bentuk atau ukuran</strong>: berubah bertahap.</p>
<p>6) <strong>Dua seri bergantian</strong>: gambar ganjil dan genap memiliki pola sendiri-sendiri (pola melompat).</p>
</blockquote>
<p>Amati satu elemen pada satu waktu, tentukan aturannya, kemudian uji pada seluruh gambar.</p>
<h3>CONTOH SOAL FIGURAL SERIAL</h3>
<p><strong>1.</strong></p>
<div class="mt-fig"><img src="images/materi-tiu/t9_s1_soal.png" alt="Gambar soal dan pembahasan" loading="lazy"></div>
<p class="mt-pembahasan"><strong>Pembahasan:</strong></p>
<div class="mt-fig"><img src="images/materi-tiu/t9_s1_pemb.png" alt="Gambar soal dan pembahasan" loading="lazy"></div>
<p>Setiap objek bergerak ke atas sejauh 2 objek.</p>
<p class="mt-jawaban"><strong>Jawaban: C</strong></p>
<p><strong>2.</strong></p>
<div class="mt-fig"><img src="images/materi-tiu/t9_s2_soal.png" alt="Gambar soal dan pembahasan" loading="lazy"></div>
<p class="mt-pembahasan"><strong>Pembahasan:</strong></p>
<div class="mt-fig"><img src="images/materi-tiu/t9_s2_pemb.png" alt="Gambar soal dan pembahasan" loading="lazy"></div>
<p>Objek pada gambar nomor 5 sama persis seperti objek pada gambar nomor 1. Sehingga, objek pada gambar nomor 6 akan sama persis seperti objek pada gambar nomor 2.</p>
<p class="mt-jawaban"><strong>Jawaban: D</strong></p>
`
    },
    {
      id: "tema9",
      nama: "Figural: Analogi",
      konten: `
<blockquote class="kisi">
<p><strong>Kisi-kisi SKD 2026 – Analogi:</strong> Mengukur kemampuan individu dalam bernalar melalui perbandingan dua gambar yang memiliki hubungan tertentu, kemudian menggunakan konsep hubungan tersebut pada situasi lain.</p>
</blockquote>

<p>Figural analogi berbentuk 1 : 2 = 3 : ?. Cari perubahan dari gambar 1 ke gambar 2, kemudian terapkan perubahan yang sama pada gambar 3.</p>
<blockquote>
<p>Periksa satu per satu: <strong>rotasi, pencerminan, pergantian warna, perpindahan posisi, penambahan atau pengurangan elemen</strong>.</p>
<p>Eliminasi pilihan yang jelas tidak sesuai terlebih dahulu.</p>
</blockquote>
<h3>CONTOH SOAL FIGURAL ANALOGI</h3>
<p><strong>1.</strong></p>
<div class="mt-fig"><img src="images/materi-tiu/t9_a1_soal.png" alt="Gambar soal dan pembahasan" loading="lazy"></div>
<p class="mt-pembahasan"><strong>Pembahasan:</strong></p>
<div class="mt-fig"><img src="images/materi-tiu/t9_a1_p1.png" alt="Gambar soal dan pembahasan" loading="lazy"></div>
<p>Objek pada gambar tersebut berotasi satu: objek pada gambar 1) yang terletak di atas berpindah ke tengah gambar 2), objek pada gambar 1) yang terletak di tengah berpindah ke bawah gambar 2), objek pada gambar 1) yang terletak di bawah berpindah ke atas gambar 2).</p>
<div class="mt-fig"><img src="images/materi-tiu/t9_a1_p2.png" alt="Gambar soal dan pembahasan" loading="lazy"></div>
<p>Pola gambar nomor 3 ke nomor 4 sama dengan pola gambar nomor 1 ke nomor 2. Pada objek putih hitam berubah menjadi hitam putih.</p>
<div class="mt-fig"><img src="images/materi-tiu/t9_a1_p3.png" alt="Gambar soal dan pembahasan" loading="lazy"></div>
<p>Pola gambar nomor 3 ke nomor 4 sama dengan pola gambar nomor 1 ke nomor 2. Pada objek segitiga ke atas berubah menjadi segitiga ke bawah.</p>
<div class="mt-fig"><img src="images/materi-tiu/t9_a1_p4.png" alt="Gambar soal dan pembahasan" loading="lazy"></div>
<p>Pola gambar nomor 3 ke nomor 4 sama dengan pola gambar nomor 1 ke nomor 2. Objek berotasi 90° searah jarum jam.</p>
<p class="mt-jawaban"><strong>Jawaban: D</strong></p>
<p><strong>2.</strong></p>
<div class="mt-fig"><img src="images/materi-tiu/t9_a2_soal.png" alt="Gambar soal dan pembahasan" loading="lazy"></div>
<p class="mt-pembahasan"><strong>Pembahasan:</strong></p>
<div class="mt-fig"><img src="images/materi-tiu/t9_a2_pemb.png" alt="Gambar soal dan pembahasan" loading="lazy"></div>
<p><strong>Pola gambar nomor 1 ke nomor 2</strong></p>
<p>Objek pada bagian atas pada gambar 1 berpindah ke bagian bawah pada gambar 2 dan dicerminkan.</p>
<p>Objek pada bagian bawah pada gambar 1 berpindah ke bagian atas pada gambar 2 dan dicerminkan.</p>
<p><strong>Pola gambar nomor 3 ke nomor 4 sama dengan pola gambar nomor 1 ke nomor 2.</strong></p>
<p class="mt-jawaban"><strong>Jawaban: E</strong></p>
`
    },
    {
      id: "tema10",
      nama: "Figural: Penalaran Matriks",
      konten: `
<blockquote class="kisi">
<p><strong>Kisi-kisi SKD 2026 – Penalaran Matriks:</strong> Mengukur kemampuan individu dalam memahami pola melalui berbagai macam perspektif dan menentukan perspektif mana yang dapat menyelesaikan permasalahan yang dihadapi.</p>
</blockquote>

<h3>1. PENALARAN MATRIKS</h3>
<p>Penalaran matriks (dikenal juga sebagai figural 9 kotak atau gambar berirama) mengukur kemampuan memahami pola dari berbagai arah. Gambar disusun dalam kotak $3 \\times 3$ dan satu kotak kosong harus diisi.</p>
<h3>2. KONSEP FIGURAL 9 KOTAK</h3>
<p>Figural 9 kotak dikenal juga dengan nama gambar berirama. Pada tes ini, peserta diminta untuk menemukan pola atau irama yang menghubungkan gambar di kotak-kotak sebelumnya. Kemudian menggunakan pola tersebut untuk menentukan gambar yang belum diketahui.</p>
<p><strong>Ciri-ciri:</strong></p>
<blockquote>
<p>a. Kotak berukuran 3x3 (9 kotak).</p>
<p>b. Pola dapat bergerak horizontal, vertikal, atau diagonal.</p>
<p>c. Pola bisa berupa pengulangan, perubahan bentuk, atau kombinasi atribut (warna, arah, jumlah, ukuran, dll.).</p>
</blockquote>
<h3>3. CARA MENGERJAKAN FIGURAL 9 KOTAK</h3>
<p>Langkah-langkah:</p>
<blockquote>
<p>a. Amati pola secara keseluruhan.</p>
<p>b. Perhatikan hubungan antara gambar dalam baris, kolom, atau diagonal.</p>
<p>c. Identifikasi elemen-elemen pola.</p>
<p>d. Apa yang berubah? Bentuk, arah, warna, jumlah, atau posisi?</p>
<p>e. Uji hipotesis pola.</p>
<p>f. Coba terapkan pola pada gambar-gambar sebelumnya.</p>
<p>g. Tentukan gambar yang hilang.</p>
<p>h. Gunakan pola untuk mengisi kotak yang ditanyakan.</p>
</blockquote>
<p><strong>Tips:</strong></p>
<ul>
<li><p>Jangan terpaku pada satu jenis pola; pola bisa melibatkan lebih dari satu elemen.</p></li>
<li><p>Periksa hubungan gambar dari berbagai arah: horizontal, vertikal, dan diagonal.</p></li>
</ul>
<h3>CONTOH:</h3>
<p><strong>1.</strong> Perhatikan gambar berikut!</p>
<div class="mt-fig"><img src="images/materi-tiu/t8_1_soal.png" alt="Gambar soal dan pembahasan" loading="lazy"></div>
<p class="mt-pembahasan"><strong>Pembahasan:</strong></p>
<div class="mt-fig"><img src="images/materi-tiu/t8_1_pemb1.png" alt="Gambar soal dan pembahasan" loading="lazy"></div>
<ul>
<li><p>Baris 1 dan baris 2 memiliki pola. Kemudian kolom ketiga merupakan gabungan dari kolom pertama dan kedua. Gambar dikolom pertama mengisi kekosongan garis yang ada pada kolom kedua, kemudian dari kolom kedua berotasi 90° searah jarum jam.</p></li>
<li><p>Dengan menggunakan pola yang sama, maka gambar pada baris ketiga kolom ketiga adalah:</p></li>
</ul>
<div class="mt-fig"><img src="images/materi-tiu/t8_1_pemb2.png" alt="Gambar soal dan pembahasan" loading="lazy"></div>
<p class="mt-jawaban"><strong>Jawaban: C</strong></p>
<p><strong>2.</strong></p>
<div class="mt-fig"><img src="images/materi-tiu/t8_2_soal.png" alt="Gambar soal dan pembahasan" loading="lazy"></div>
<p class="mt-pembahasan"><strong>Pembahasan:</strong></p>
<div class="mt-fig"><img src="images/materi-tiu/t8_2_pemb.png" alt="Gambar soal dan pembahasan" loading="lazy"></div>
<p>Pola pada kolom ke-1 dan ke-2, semakin kebawah objeknya berkurang 1 setiap barisnya. Sehingga pola kolom baris ke 3 kolom ke 3 adalah:</p>
<div class="mt-fig"><img src="images/materi-tiu/t8_2_jwb.png" alt="Gambar soal dan pembahasan" loading="lazy"></div>
<p class="mt-jawaban"><strong>Jawaban: D</strong></p>
<p><strong>3.</strong></p>
<div class="mt-fig"><img src="images/materi-tiu/t8_3_soal.png" alt="Gambar soal dan pembahasan" loading="lazy"></div>
<p class="mt-pembahasan"><strong>Pembahasan:</strong></p>
<p>Tiap baris dan kolom terdapat objek bintang, bulat besar, bulat kecil, segitiga dan persegi panjang. Setiap kolom memiliki objek yang berotasi 45° searah jarum jam dan warna hitam mengisi objek berurutan secara bergantian.</p>
<p class="mt-jawaban"><strong>Jawaban: B</strong></p>
`
    }
  ]
};
