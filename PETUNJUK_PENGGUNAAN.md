# 📖 Panduan Penggunaan Portofolio Pribadi
**Pemilik:** Hanif Faiza Wijaya  
**Teknologi:** HTML5, Tailwind CSS, JavaScript ES6+, Lucide Icons

---

## 🚀 Cara Membuka Portofolio
Cukup klik ganda (double-click) file **`index.html`** di browser apa saja (Google Chrome, Microsoft Edge, Firefox, Brave, dsb.). Halaman web portofolio akan langsung terbuka tanpa perlu install software tambahan.

---

## 📁 Struktur Folder Proyek
```text
New folder (2)/
│
├── index.html                   <-- Halaman utama website
├── PETUNJUK_PENGGUNAAN.md       <-- Panduan ini
└── assets/
    ├── css/
    │   └── style.css            <-- Styling & efek animasi
    ├── js/
    │   ├── data.js              <-- 🌟 TEMPAT MENGUBAH BIODATA, FOTO & SERTIFIKAT
    │   └── script.js            <-- Logika interaktif & modal lightbox
    ├── foto/                    <-- Taruh file foto profil & kegiatan di sini
    │   ├── profile.svg          (bisa diganti profile.jpg / profile.png)
    │   ├── foto-1.svg
    │   ├── foto-2.svg
    │   ├── foto-3.svg
    │   └── foto-4.svg
    └── sertifikat/              <-- Taruh gambar sertifikat di sini
        ├── sertifikat-1.svg     (bisa diganti .jpg / .png / screenshot sertifikat)
        ├── sertifikat-2.svg
        ├── sertifikat-3.svg
        └── sertifikat-4.svg
```

---

## ✏️ Cara Mengubah Isi & Menambahkan Foto / Sertifikat

Semua data tersentralisasi di dalam file:  
`assets/js/data.js`

Anda tidak perlu menyentuh kode HTML rumit. Buka file `assets/js/data.js` menggunakan Notepad, VS Code, atau editor teks lainnya:

### 1. Mengganti Foto Profil
1. Salin foto Anda ke dalam folder `assets/foto/` (misalnya `foto-saya.jpg`).
2. Buka `assets/js/data.js`, pada bagian `profile`, ubah:
   ```javascript
   fotoProfil: "assets/foto/foto-saya.jpg",
   ```

### 2. Mengubah Biodata Pribadi
Di `assets/js/data.js`:
- Ubah `namaLengkap`, `panggilan`, `profesi`, dan `tagline`.
- Pada `biodata.ringkasan`, ubah deskripsi diri Anda.
- Pada `biodata.detail`, sesuaikan Domisili, Email, dan Status Pendidikan.
- Pada `biodata.keahlian`, tambahkan skill atau keahlian yang Anda miliki.

### 3. Menambahkan / Mengganti Galeri Foto
1. Taruh foto-foto kegiatan atau foto diri Anda ke folder `assets/foto/`.
2. Di `assets/js/data.js`, tambahkan atau ubah data di array `fotoGaleri`:
   ```javascript
   {
     id: 1,
     judul: "Kegiatan Seminar AI",
     kategori: "Kegiatan",
     tanggal: "2024",
     gambar: "assets/foto/seminar.jpg",
     deskripsi: "Dokumentasi saat mengikuti seminar teknologi..."
   }
   ```

### 4. Menambahkan / Mengganti Sertifikat
1. Simpan gambar screenshot atau hasil export sertifikat Anda (format `.jpg`, `.png`, atau `.webp`) ke folder `assets/sertifikat/`.
2. Di `assets/js/data.js`, sesuaikan data di bagian `sertifikat`:
   ```javascript
   {
     id: 1,
     judul: "Front-End Web Development Specialist",
     penerbit: "Dicoding Indonesia",
     tanggal: "November 2024",
     kategori: "Web Development",
     credentialId: "CERT-123456",
     gambar: "assets/sertifikat/sertifikat-dicoding.jpg",
     deskripsi: "Sertifikasi kompetensi pembuatan aplikasi web modern."
   }
   ```

### 5. Mengubah Nomor WhatsApp & Kontak
Di bagian `kontak` pada `assets/js/data.js`:
- Ubah nomor telepon dan link WhatsApp:
  ```javascript
  telepon: "+62 812-3456-7890",
  whatsapp: "https://wa.me/6281234567890",
  email: "emailanda@gmail.com",
  ```
  *(Gunakan format kode negara untuk WhatsApp, contoh: `628xxxxxxxxxx` tanpa angka 0 di depan).*

---

## ✨ Fitur Unggulan Website
- **Modern & Responsive:** Tampilan rapi dan nyaman dilihat baik di HP, tablet, maupun laptop/PC.
- **Lightbox Zoom Modal:** Klik pada foto atau sertifikat untuk memperbesar dan membaca detail keterangannya secara jelas.
- **Filter Kategori:** Pengunjung bisa menyaring foto dan sertifikat berdasarkan kategori (Karya, Kegiatan, Prestasi, dsb.).
- **Form Terhubung WhatsApp:** Pengunjung yang mengirim pesan melalui form kontak dapat langsung terhubung ke chat WhatsApp Anda.
- **Bebas Diunggah Online:** Siap di-deploy kapan saja ke GitHub Pages, Vercel, Netlify, atau hosting web sendiri.
