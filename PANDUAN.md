# Panduan Pasang — Pusat Pengajaran (Apps Script + Google Sheets)

Bagian Apps Script lebih mudah dikerjakan di laptop. Kalau memakai HP, buka Chrome dan aktifkan mode **Situs desktop**.
Waktu yang dibutuhkan ±15 menit, cukup sekali.

## 1. Buat proyek Apps Script
Dua cara, pilih salah satu (keduanya bisa):
- **Langsung di script.google.com → Proyek baru** (cara yang sudah Bapak/Ibu pakai). Sheet data dibuat otomatis oleh `pasang`.
- Atau buka **sheets.new** → **Ekstensi → Apps Script**. Data masuk ke Sheet itu.

## 2. Tempel kode server
1. Hapus semua isi `Kode.gs` (atau `Code.gs`).
2. Buka file `apps-script/Kode.gs` di GitHub, tekan **Copy raw file**, lalu tempel ke Apps Script.
3. Tekan **Simpan** (ikon disket).

## 3. Jalankan `pasang` (sekali saja)
1. Di atas editor, pilih fungsi **`pasang`**, lalu tekan **Jalankan**.
2. Google akan meminta izin. Pilih **Tinjau izin** → pilih akun → **Advanced/Lanjutan** → **Buka … (tidak aman)** → **Izinkan**.
   Peringatan ini wajar untuk skrip buatan sendiri.
3. Di **Log eksekusi** muncul:
   - `Google Sheet data dibuat: https://docs.google.com/…` (hanya untuk proyek langsung). Sheet ini ada di Google Drive Bapak/Ibu dengan nama **Pusat Pengajaran - Data**. **Jangan bagikan** ke siapa pun.
   - `KODE PASANG GURU: XXXXXXXX`. Catat kodenya (jangan dikirim ke chat).
4. Di Sheet ada lembar: Kelas, Siswa, Sesi, Buka, Kemajuan, Box.

## 4. Terapkan sebagai aplikasi web
- **Belum pernah diterapkan:** **Terapkan → Deployment baru** → roda gigi → **Aplikasi web** → **Jalankan sebagai: Saya**, **Yang memiliki akses: Siapa saja** → **Terapkan** → salin **URL aplikasi web** (berakhiran `/exec`).
- **Sudah pernah diterapkan:** **Terapkan → Kelola deployment → Edit (pensil) → Versi: Versi baru → Terapkan**. URL tetap sama. Pastikan aksesnya **Siapa saja**.

URL ini **bukan rahasia**. Tanpa sandi, orang lain tetap tidak bisa membuka data.

## 5. Hubungkan web ke server
URL disimpan di `config.js` (`API_URL`). Kirim URL ke Claude di chat, atau ubah sendiri di GitHub (ikon pensil → **Commit changes**).

## 6. Buka web (GitHub Pages)
1. Buka repo **SMKS-Sentosa/PUSAT-PEMBELAJARAN** → **Settings → Pages**.
2. Source **Deploy from a branch** → cabang **main**, folder **/ (root)** → **Save**.
3. Alamat web: `https://smks-sentosa.github.io/PUSAT-PEMBELAJARAN/` (siap 1–2 menit setelah disimpan).

## 7. Uji coba
1. Buka alamat web → pilih **Guru** → **Pertama kali? Buat sandi guru** → isi kode pasang dan buat sandi (minimal 8 karakter).
2. Tekan kartu kelas → **Tambah siswa** → tempel nama (satu per baris, bisa dari kolom Excel) → **Periksa** → **Simpan**.
3. Pilih tab **MPI** → nyalakan saklar Pertemuan 1.
4. **Keluar**, lalu pilih **Siswa** → ketik nama siswa → buat sandi → pilih karakter → beranda → **Belajar** → buka MPI.

## Perawatan
- **Setelah Kode.gs diubah:** Simpan → **Terapkan → Kelola deployment → Edit (pensil) → Versi: Versi baru → Terapkan**. URL tetap sama. Lembar/kolom baru (mis. lembar **Box**) dibuat otomatis saat web pertama kali dipakai; tidak perlu menjalankan `pasang` lagi.
- **Siswa lupa sandi:** di web guru, buka kelas → ⋯ di samping nama siswa → **Atur ulang sandi**. Siswa lalu masuk dan membuat sandi baru.
- **Akun diambil teman** (karena login pertama tanpa kode): lakukan **Atur ulang** untuk siswa itu, lalu minta siswa yang benar segera masuk.
- **Guru lupa sandi:** di Apps Script jalankan fungsi **`lupaSandiGuru`**. Kode baru muncul di Log, lalu buat sandi lagi lewat "Pertama kali".
- **Cadangan data:** buka Sheet **Pusat Pengajaran - Data** di Google Drive, pilih **File → Buat salinan** secara berkala, misalnya tiap akhir bulan.

## Untuk pengembang: uji tanpa Google
```
node uji/tiruan.js 8123      # tiruan server; kode pasang tercetak di konsol
node uji/e2e.js              # uji alur lengkap dengan Playwright (guru → siswa → MPI)
```
