# Pusat Pembelajaran SMKS Sentosa

Web pusat pengajaran untuk guru dan siswa: login, beranda siswa per tingkat (X/XI/XII), avatar & koleksi item (misteri box), MPI per pertemuan, halaman guru (kelas, siswa, buka/tutup MPI, Hadiah).

- Halaman web: GitHub Pages (cabang `main`)
- Server & data: Google Apps Script + Google Sheets milik guru (`apps-script/Kode.gs`)
- Cara pasang: [PANDUAN.md](PANDUAN.md)

| Folder | Isi |
|---|---|
| `/` | Aplikasi web (`index.html`, `app.js`, `api.js`, `config.js`, `tema.js`, `style.css`) |
| `item/` | Pustaka avatar & 540 item hadiah (`index.html` = katalog). Jumlah item per tingkat juga dicatat di `ITEM_JUMLAH` di `apps-script/Kode.gs` |
| `mpi/` | Pemutar MPI (`mpi.html?id=<mapel>/pNN`), isi 96 pertemuan di `isi/`; jalankan `node mpi/buat-daftar.js` setelah menambah isi |
| `apps-script/` | Kode server untuk Apps Script |
| `uji/` | Tiruan server (`node uji/tiruan.js`) dan uji alur lengkap (`node uji/e2e.js`) |

**Data siswa tidak pernah disimpan di repo ini** (repo publik). Data hanya ada di Google Sheet guru yang tidak dibagikan. Jangan menaruh sandi, kode pasang, atau kunci apa pun di repo.
