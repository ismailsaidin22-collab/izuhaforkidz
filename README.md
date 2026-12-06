# IZUHA for Kidz: isi folder

| File | Fungsi |
|---|---|
| `index.html` | Halaman utama Izuha for Kidz |
| `auth.js` | Kode daftar/masuk (Firebase) |
| `firebase-config.js` | **Isi konfigurasi Firebase kamu di sini** |
| `firestore.rules` | Aturan keamanan database |
| `manifest.webmanifest` | Data aplikasi PWA (nama, warna, ikon) |
| `sw.js` | Service worker: situs lebih cepat dan sebagian jalan offline |
| `images/trio.webp` | Foto bertiga I, Zu, dan Ha (latar transparan) |
| `images/kid-i.webp`, `kid-zu.webp`, `kid-ha.webp` | Tiap anak terpisah, dipakai untuk avatar profil dan kartu kenalan |
| `icons/` | Ikon aplikasi (lingkaran biru IZH for kidz) |
| `games/hadist-30.html` | Game 30 Hadist Pilihan |
| `games/hafiz-kecil.html` | Game Petualangan Hafiz Kecil (latar hijau-kuning) |
| `games/puzzle-huruf-angka.html` | Game Puzzle Huruf dan Angka |

## 1. Siapkan Firebase (gratis, paket Spark)
1. Buka console.firebase.google.com, **Add project**, beri nama (mis. izuha-for-kidz).
2. **Build > Authentication > Get started**. Aktifkan **Email/Password** dan **Google**.
3. **Build > Firestore Database > Create database** (pilih lokasi terdekat, mis. asia-southeast2 Jakarta). Mulai dengan *production mode*.
4. Tab **Rules**: salin isi `firestore.rules`, lalu **Publish**.
5. **Project settings (ikon roda) > Your apps > ikon web `</>`**, daftarkan aplikasi, lalu salin objek `firebaseConfig`.
6. Tempel nilainya ke `firebase-config.js`. Kode ini boleh terlihat publik; yang melindungi data adalah rules.
7. **Authentication > Settings > Authorized domains**: tambahkan domain situsmu nanti.

## 2. Jalankan
File harus dibuka lewat server, bukan klik dua kali (modul JavaScript dan iframe game tidak jalan dari `file://`).
- Uji lokal: di folder ini jalankan `python -m http.server 8000`, buka http://localhost:8000
- Tayang gratis: Firebase Hosting (`firebase init hosting`, folder publik `.`, lalu `firebase deploy`).

## 3. Cara kerja sekarang
- Firebase belum diisi: situs jalan **mode demo** tanpa login.
- Firebase sudah diisi dan `REQUIRE_LOGIN = true`: klik game atau konten apa pun memunculkan Daftar/Masuk. Yang mendaftar orang tua/wali.
- Data tersimpan di koleksi `users/{uid}`: nama, email, `plan` (free), avatar.
- `plan` tidak bisa diubah dari browser (dikunci rules). Nanti diubah server saat pembayaran.

## 4. Berikutnya
Batas gratis (hadist 1-5), layar ajakan berlangganan, profil anak, simpan bintang/progres, lalu pembayaran + Cloud Functions (butuh paket Blaze).

## 5. PWA (pasang ke layar utama)
- Berjalan otomatis di https (hosting) atau localhost. Android/Chrome: menu samping muncul tombol **Pasang Aplikasi**, atau lewat menu browser > Install app. iPhone: Safari > Bagikan > Tambah ke Layar Utama.
- **Setiap kali mengubah file situs, naikkan nomor `V` di `sw.js`** (izk-v1 menjadi izk-v2, dan seterusnya) supaya HP memuat versi baru.
- Firebase/login tidak pernah disimpan oleh service worker (hanya file situs sendiri).
- Mengganti ikon: timpa file di folder `icons/` dengan nama dan ukuran yang sama.
