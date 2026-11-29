# QIRA'A

Aplikasi belajar Al-Qur’an mandiri, mobile-first, bahasa Indonesia.

## Cakupan pengiriman: Sprint 1
- Beranda dengan target harian, lanjutkan latihan, dan progres makhraj.
- Katalog lima makhraj: 28 huruf dasar, tiga variasi mad, serta Ghunnah.
- Halaman huruf reusable: tempat keluar, sifat, catatan membaca, dan empat latihan suku kata; huruf latihan berwarna merah, arah RTL, ukuran Arab dapat diperbesar.
- Rangkuman sifat huruf dari tabel dalam brief.
- Masuk email/password, Google, pendaftaran dengan konfirmasi email, keluar, dan pemulihan kata sandi.
- Profil pribadi dan target belajar; progres latihan disimpan di Lovable Cloud dengan RLS per pengguna.
- Statistik dari latihan nyata: menit hari ini, streak, jumlah latihan dan modul selesai, aktivitas 14 hari, progres tiap makhraj.
- Manifest dan ikon untuk tambah ke layar utama; tanpa service worker dan tanpa cache offline.

## Asumsi dan batasan
- Template Lovable menggunakan **TanStack Start + TypeScript + Tailwind v4 + shadcn**, bukan Next.js. Kerangka yang diwajibkan platform dipertahankan. React Query dipakai untuk state akun dan data; Zustand belum dibutuhkan pada Sprint 1.
- PDF sumber telah diambil dari Google Drive yang diberikan. Warna mengikuti nilai perkiraan brief, bukan hasil color-picker PDF. Ilustrasi beranda dibuat khusus; 31 ilustrasi makhraj asli berformat PNG telah dipetakan ke halaman huruf. Latihan kata dan ayat ditampilkan sebagai potongan PNG asli PDF agar tulisan Arab, harakat, dan sorotan huruf terjaga; audio PDF belum diterapkan.
- Jumlah “29 halaman huruf” di brief tidak konsisten dengan rincian 3+6+18+4=31. Semua item yang disebutkan dipertahankan: 31 modul huruf/variasi mad ditambah satu Ghunnah. Ini mencakup 29 identitas huruf dasar bila Alif dihitung, dengan Ya/Wau memiliki variasi mad tersendiri.
- Empat latihan suku kata adalah materi pengucapan, **bukan kutipan ayat Al-Qur’an**. Latihan tambahan kata/ayat bersumber dari PDF, tanpa transkripsi ayat buatan. Kesalahan umum tersedia untuk 28 huruf pada halaman lanjutan; tiga huruf mad hanya memiliki latihan membaca dan Ghunnah hanya memiliki contoh hukum dengung di PDF, tanpa bagian kesalahan umum atau latihan ayat terpisah.
- “Lancar” tetap penilaian mandiri; umpan balik AI tidak mengubah tanda ini.
- Menit belajar dihitung dari waktu halaman huruf terlihat hingga latihan ditandai lancar; waktu di tab tersembunyi tidak dihitung. Bukan pengukuran seluruh aktivitas aplikasi. Pembatalan tanda menghapus progres dan waktu terkait.
- Hari/streak menggunakan Asia/Jakarta. Target awal 15 menit dan pengaturan 5–60 menit adalah asumsi MVP.
- Statistik kosong bernilai nol; tidak ada data progres palsu.
- Materi statis dalam `curriculum.ts` berasal dari brief dan disalin identik ke tabel `letters` saat migrasi. Materi ini bisa dibaca tanpa akun; progres memerlukan akun. Teks UI berbahasa Indonesia; pemisahan katalog dan metadata memudahkan i18n, tetapi terjemahan bahasa lain belum dibuat.
- PWA tahap ini adalah manifest-only (instalasi/home-screen); bukan offline. Pengalaman pemasangan bergantung pada browser.

## Sprint berikutnya
2. Provider Quran.com v4, akses API terverifikasi, cache Postgres, QCF 604 halaman, timing kata/audio, bookmark, terjemah dan tafsir bersumber.
3. MediaRecorder, Whisper server-side, word diff, rekaman privat, quiz dan rekomendasi. Target <8 detik perlu benchmark nyata; belum dijanjikan.
4. Hafalan empat mode, SM-2, antrean muraja’ah, pemahaman/refleksi.
5. Statistik 30 hari, heatmap, akurasi, polishing dan audit performa.

Lihat `roadmap.md`. Tidak ada kunci Quran.com atau transcription provider yang dibutuhkan untuk Sprint 1.

## Pengembangan dan pengujian
```sh
bun install
bun dev
bunx vitest run --maxWorkers=2
```

## Akun dan keamanan
Email confirmation tetap aktif. Pendaftaran tidak berarti sudah masuk; klik tautan email dahulu. Google menggunakan layanan login terkelola. Profil otomatis dibuat melalui trigger signup. `profiles` hanya dibaca/diubah pemilik, `lesson_progress` hanya dibaca/ditambah/dihapus pemilik. Materi `letters` publik, tanpa hak ubah untuk klien.

## Publikasi
Publikasikan dari Lovable. Sertakan konfigurasi publik Cloud yang dibuat platform; tidak ada private key dalam klien. Manifest memakai origin aplikasi, sehingga bekerja pada domain terbit. Deploy Vercel + Next.js tidak berlaku pada template TanStack Start ini. Provider Quran dan uji Lighthouse penuh masih menunggu sprint berikutnya.

## Rekaman bacaan AI
- Santri yang masuk dapat merekam mikrofon atau mengunggah audio (1–60 detik, maksimal 20 MB). Audio dinormalisasi ke WAV mono 16 kHz dan divalidasi kembali di server.
- Persetujuan eksplisit diperlukan sebelum audio dikirim. Audio dan hasil tidak disimpan oleh aplikasi; tersedia hanya selama sesi halaman.
- Model `google/gemini-3.8-flash` mendengar audio langsung melalui AI Gateway dengan validasi akun. Umpan balik menyebut bunyi, hukum, perkiraan waktu, dan latihan; tidak menjamin kebenaran makhraj dan tidak menggantikan guru.
- Referensi gambar: Drive file `1PfgTd3jyLKgZCwOVGGy7F4_zv5sJ26s9`, ilustrasi asli halaman 6–66; bagian ghunnah pada halaman 69 tidak memuat ilustrasi anatomi.
