# VIBECODING_JOURNAL.md
### Argana Rafif Maynanto — Web Portofolio Personal
### Ujian Praktik Akhir Semester — ReactJS SPA

---

## 1. 📦 Definisi Stack & Arsitektur

### Tools yang Digunakan

| Tool | Kegunaan |
|---|---|
| React + Vite | Framework utama dan build tool yang cepat |
| react-router-dom | Mengatur perpindahan halaman (routing) tanpa reload |
| CSS Murni (Vanilla CSS) | Styling semua komponen tanpa library eksternal |
| localStorage | Menyimpan data form Contact secara lokal di browser |
| Git + GitHub | Version control dan penyimpanan kode sumber |
| Vercel | Platform deployment agar website bisa diakses publik |

### Struktur Folder
src/
├── components/      → Komponen yang dipakai berulang (Navbar)
├── pages/           → Satu file per halaman (Home, About, Project, Contact)
├── styles/          → Semua file CSS dipisah per komponen/halaman
├── data/            → Data statis di-hardcode dalam bentuk Array of Objects
├── assets/          → File gambar/foto
├── App.jsx          → Konfigurasi routing utama
└── main.jsx         → Entry point aplikasi React
### Alasan Struktur Ini

Saya memisahkan folder berdasarkan fungsinya masing-masing agar kode lebih
mudah dibaca dan dirawat. Kalau ada bug di halaman tertentu, saya langsung
tahu harus buka file mana. CSS juga dipisah per halaman agar tidak saling
bentrok antar style. Data project disimpan di folder data/ agar mudah
diupdate tanpa harus masuk ke dalam komponen.

---

## 2. 💡 Strategi Prompting

### Prompt 1 — Membangun Fitur localStorage di Halaman Contact

> "Buatkan halaman Contact.jsx dengan form input Nama, Email, dan Pesan.
> Gunakan useState untuk menangani setiap input. Simpan draft form ke
> localStorage agar tidak hilang saat refresh. Saat form disubmit, simpan
> ke localStorage sebagai array guestbook dan tampilkan daftar pesan di
> bawah form. Tidak ada fetch ke API manapun. CSS murni, dark mode."

**Kenapa prompt ini efektif:**
Saya menjelaskan secara spesifik alur yang saya inginkan — bukan hanya
"buat form contact". Saya menyebutkan useState, localStorage, guestbook,
dan batasan tidak boleh fetch API. Hasilnya AI langsung menghasilkan kode
yang sesuai tanpa perlu revisi besar.

---

### Prompt 2 — Membangun Sistem Routing Antar Halaman

> "Buatkan file App.jsx dengan routing menggunakan react-router-dom untuk
> 4 halaman: / (Home), /about, /project, /contact. Sertakan komponen
> Navbar yang menggunakan NavLink dengan styling aktif pada halaman yang
> sedang dibuka. Gunakan BrowserRouter, Routes, dan Route."

**Kenapa prompt ini efektif:**
Saya menyebutkan nama komponen yang harus dipakai (BrowserRouter, Routes,
Route, NavLink) dan path masing-masing halaman secara eksplisit. Dengan
begitu AI tidak menebak-nebak struktur routing yang saya mau.

---

## 3. 🔧 Log Problem Solving

### Bug — PowerShell "running scripts is disabled on this system"

**Situasi:**
Saat mencoba menjalankan perintah npm run dev di PowerShell Windows,
muncul error:opencode : File C:\Users\HP\AppData\Roaming\npm\opencode.ps1 cannot be
loaded because running scripts is disabled on this system.
CategoryInfo : SecurityError
FullyQualifiedErrorId : UnauthorizedAccessException


**ketika ana analisis:**
Setelah saya baca pesan errornya, saya paham bahwa ini bukan error dari
kode React saya. Windows secara default memblokir eksekusi script .ps1
di PowerShell karena alasan keamanan. Kebijakan ini disebut Execution Policy.

**Cara Saya Mengarahkan AI:**
Saya bertanya ke AI:
> "Di Windows, saat menjalankan perintah npm di PowerShell muncul error
> running scripts is disabled on this system. Apa penyebabnya dan
> bagaimana cara mengatasinya?"

**Solusi yang Saya Pahami:**
AI menjelaskan bahwa saya perlu mengubah Execution Policy di PowerShell.
Saya tidak langsung copy-paste, tapi saya pahami dulu logikanya:
- Set-ExecutionPolicy adalah perintah untuk mengubah kebijakan eksekusi
- RemoteSigned artinya script lokal boleh jalan, script dari internet
  harus ada tanda tangan digital
- -Scope CurrentUser artinya perubahan hanya berlaku untuk user saya,
  tidak mengubah setting sistem secara global

Perintah yang dijalankan:

```powershell
Set-ExecutionPolicy RemoteSigned -Scope CurrentUser
```

Setelah itu ketik Y untuk konfirmasi, dan PowerShell sudah bisa
menjalankan perintah npm seperti biasa.

**Pelajaran:**
Tidak semua error berasal dari kode yang salah. Kadang masalah ada di
environment atau sistem operasi. Membaca pesan error dengan teliti adalah
langkah pertama sebelum minta bantuan AI.

---

*Jurnal ini dibuat sebagai bagian dari Ujian Praktik Akhir Semester*
*menggunakan metode Vibecoding — memanfaatkan AI sebagai asisten coding*
*sambil tetap memahami logika di balik setiap kode yang dihasilkan.*