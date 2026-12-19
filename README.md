# BayarKita – Aplikasi Pembayaran Tagihan & Isi Pulsa (Simulasi)

Aplikasi web frontend (HTML5, CSS3, Vanilla JavaScript) tanpa backend. Semua transaksi hanya simulasi.

## Cara Menjalankan
1. Ekstrak folder, buka di **VS Code**.
2. Klik kanan `index.html` → *Open with Live Server* (ekstensi Live Server), atau cukup klik dua kali `index.html` di browser.
3. Perlu internet untuk font dan library qrcode.js (CDN).

## Struktur File
- `index.html` – kerangka halaman
- `style.css` – tema, layout responsif, mode gelap, print
- `data.js` – data dummy (PLN, PDAM, internet, seminar, NIM, kode tagihan, provider)
- `app.js` – state (localStorage), validasi, render view, checkout, struk

## Fitur
- Beranda, Tagihan (PLN/PDAM/Internet/Seminar), Biaya Kuliah (NIM + kode tagihan), Pulsa & Paket, Riwayat
- 3 metode bayar: Virtual Account, QRIS (qrcode.js + countdown 5 menit), Teller/Kasir
- Validasi real-time, loading spinner/skeleton, toast, modal, struk cetak (`window.print()`)
- Riwayat di localStorage dengan filter, pencarian, dan hapus riwayat
- Mode gelap/terang, desktop sidebar, mobile bottom navigation, ARIA dan keyboard (Esc menutup modal)

## Data Uji
PLN `123456789012`, `123456780001` · PDAM `987654321001` · Internet `555000111222` · Seminar `SEM2026A01`
NIM `202310001234`, `202310005678`, `202410009999` · Kode tagihan `986248962486438` · HP `081234567890`

## Edge Case yang Ditangani
NIM tidak terdaftar, tagihan sudah lunas, nomor HP tidak valid, bayar tanpa memilih metode, hapus riwayat.
