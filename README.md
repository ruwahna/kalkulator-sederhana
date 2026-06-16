# 🧮 Aplikasi Kalkulator Ilmiah Modern (Scientific Calculator)

Aplikasi Kalkulator Ilmiah berbasis web yang dikembangkan menggunakan **HTML5 (Semantic)**, **CSS3 (Custom Variables & Responsive Grid)**, dan **JavaScript (ES6)**. Proyek ini memisahkan struktur, tampilan, dan logika secara modular ke dalam file terpisah untuk kualitas kode yang bersih dan profesional (*clean code structure*).

---

## 📁 Struktur Berkas Proyek
*   `kalkulator.html` - Menyusun tata letak kalkulator ilmiah, tombol grid, dan panel riwayat/pengujian.
*   `style.css` - Mengelola sistem pewarnaan tema (Light & Dark), transisi interaksi, dan tata letak responsif.
*   `script.js` - Mengatur mesin kalkulasi matematika ilmiah, dukungan *keyboard*, local storage untuk riwayat, serta sistem pengujian unit otomatis.
*   `README.md` - Panduan dokumentasi proyek ini.

---

## 🚀 Fitur Unggulan
1.  **Fungsi Ilmiah & Aljabar**:
    *   Perhitungan kuadrat (`x²`) dan akar kuadrat (`√`).
    *   Konstanta matematika bawaan: Pi (`π` ≈ 3.14159) dan bilangan Euler (`e` ≈ 2.71828).
    *   Dukungan prioritas kurung buka/tutup `(` `)` untuk kalkulasi matematika berjenjang.
    *   Konversi persentase (`%`) dan pengubah tanda positif/negatif (`+/-`).
2.  **Sistem Switcher Tema (Light & Dark Mode)**:
    *   Pengguna dapat berpindah tema terang dan gelap secara instan dengan transisi visual yang halus.
    *   Pilihan tema tersimpan secara permanen di browser pengguna (*Local Storage Persistence*).
3.  **Manajemen Riwayat Cerdas**:
    *   Menampilkan daftar riwayat kalkulasi di panel kanan.
    *   Riwayat tetap tersimpan meskipun halaman dimuat ulang.
    *   Pengguna dapat mengklik salah satu item riwayat untuk memuat kembali hasilnya ke layar kalkulator.
4.  **Dukungan Penuh Keyboard Fisik**:
    *   Ketik angka langsung dari keyboard.
    *   Mendukung tombol `Enter` atau `=` untuk hitung cepat, `Escape` untuk menghapus layar (`AC`), `Backspace` untuk koreksi satu per satu, dan tanda kurung.
5.  **Desain Premium & Responsif**:
    *   Desain modern dengan font Google *Outfit*, sudut membulat (*border-radius*), serta efek bayangan halus (*box-shadow*).
    *   Tampilan otomatis menyesuaikan dengan layar tablet maupun smartphone.

---

## 🧪 Kriteria Penilaian Tugas (Review Mandiri)

### 1. Menulis Komentar di JavaScript (✓ Terpenuhi)
Di dalam [script.js](file:///d:/LATIHAN%20WEBSITE/Kalkulator%20sederhana/script.js), dokumentasi kode diimplementasikan secara konsisten menggunakan standar:
*   **Single-line comments (`//`)** untuk menerangkan maksud variabel state secara instan.
*   **Block comments (`/* ... */`)** untuk mempartisi modul sistem (STATE, THEME, INPUT, SCIENTIFIC, EVALUATION, dll).
*   **JSDoc comments (`/** ... */`)** di atas setiap fungsi untuk menjelaskan cara kerja fungsi, parameter input `@param`, serta nilai balik `@returns` (jika ada).

### 2. Gaya Penulisan Konsisten (✓ Terpenuhi)
*   Menggunakan penamaan variabel dan fungsi berformat **camelCase** (contoh: `currentInput`, `inputParenthesis`, `runScientific`).
*   Menggunakan pemformatan blok kode teratur dengan lekukan (indentasi) 4 spasi dan diakhiri titik koma (*semicolon*) secara konsisten.

### 3. Kode Pengujian Otomatis (✓ Terpenuhi)
Aplikasi memuat pengujian mandiri otomatis (*Self-Testing*) di bagian akhir kode JS.
*   Fungsi `runTest(label, actual, expected)` membandingkan hasil komputasi dengan nilai teoretis yang diharapkan.
*   Fungsi `runAllTests()` melakukan pengujian menyeluruh terhadap:
    *   *Operasi dasar*: Penjumlahan, pengurangan, perkalian, pembagian.
    *   *Fungsi ilmiah*: Perpangkatan kuadrat, akar kuadrat, persentase, desimal, nilai Pi.
    *   *Prioritas kurung*: Menguji kebenaran urutan evaluasi seperti `2 × (3 + 4) = 14`.
*   Hasil pengujian unit langsung dirender secara berkala pada panel **Hasil Pengujian Kualitas Kode (Uji Unit)** di sisi kanan layar untuk memberi bukti validasi langsung kepada penilai.

---

## 🛠️ Cara Menjalankan Aplikasi
1.  Letakkan file `kalkulator.html`, `style.css`, dan `script.js` dalam **satu direktori yang sama**.
2.  Buka file `kalkulator.html` menggunakan Google Chrome, Firefox, Safari, atau Microsoft Edge.
