# My Tahsin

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
- PDF “My Tahsin” belum dilampirkan. Warna mengikuti nilai perkiraan brief, bukan hasil color-picker PDF. Ilustrasi beranda dibuat khusus; gambar anatomi, kesalahan spesifik, latihan kata/ayat, dan audio dari PDF **belum diambil atau direka**.
- Jumlah “29 halaman huruf” di brief tidak konsisten dengan rincian 3+6+18+4=31. Semua item yang disebutkan dipertahankan: 31 modul huruf/variasi mad ditambah satu Ghunnah. Ini mencakup 29 identitas huruf dasar bila Alif dihitung, dengan Ya/Wau memiliki variasi mad tersendiri.
- Suku kata latihan adalah materi pengucapan, **bukan kutipan ayat Al-Qur’an**. Tidak ada ayat yang dikarang atau dihardcode.
- “Lancar” merupakan penilaian mandiri; belum ada penilaian suara atau fonetik otomatis.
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
Publikasikan dari Lovable. Sertakan konfigurasi publik Cloud yang dibuat platform; tidak ada private key dalam klien. Manifest memakai origin aplikasi, sehingga bekerja pada domain terbit. Deploy Vercel + Next.js tidak berlaku pada template TanStack Start ini. Provider AI/Quran dan uji performa Lighthouse penuh baru menjadi bagian sprint lanjut, bukan hasil Sprint 1.
