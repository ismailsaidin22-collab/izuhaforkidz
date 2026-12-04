// Konfigurasi Firebase proyek "izuha-for-kidz" (aman dibagikan: bukan kunci rahasia).
// Yang melindungi data adalah aturan Firestore (firestore.rules) dan Authorized domains.
export const firebaseConfig = {
  apiKey: "AIzaSyBGv2yU18ekcQZMqXsIZi1uKQzWCWLuNlI",
  authDomain: "izuha-for-kidz.firebaseapp.com",
  projectId: "izuha-for-kidz",
  storageBucket: "izuha-for-kidz.firebasestorage.app",
  messagingSenderId: "1062873261501",
  appId: "1:1062873261501:web:1c7ec3d158ced3165fded4"
};
// true = pengunjung wajib daftar/masuk sebelum membuka game atau konten.
// Ubah ke false kalau mau mencoba situs tanpa kewajiban login.
export const REQUIRE_LOGIN = true;
