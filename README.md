# Portofolio Pribadi — Hanif Faiza Wijaya

## Deskripsi Singkat Project

Website **Portofolio Pribadi Hanif Faiza Wijaya** adalah aplikasi web statis yang modern, responsif, dan interaktif untuk menampilkan profil profesional secara lengkap. Website ini memuat informasi biodata diri, keahlian teknis (*skills*), riwayat pendidikan dan pengalaman, galeri foto kegiatan, daftar sertifikat dan lisensi terverifikasi, katalog proyek unggulan, serta formulir kontak yang terhubung langsung ke WhatsApp.

Seluruh konten website dikelola secara terpusat melalui satu file data (`assets/js/data.js`), sehingga pembaruan biodata, penambahan foto, maupun pembaruan sertifikat dapat dilakukan dengan cepat tanpa harus mengubah struktur HTML utama.

---

## Fitur Utama

- **Hero Section & Profil Utama** — Menampilkan nama, profesi, tagline, status ketersediaan, foto profil, ringkasan statistik, serta tombol aksi cepat (*Hubungi Saya*, *Lihat Sertifikat*, dan *Unduh CV*).
- **Biodata Lengkap & Keahlian** — Ringkasan profil diri, detail informasi pribadi, serta pengelompokan keahlian (*Frontend*, *Backend & Database*, *Alat & Platform*, dan *Soft Skills*).
- **Timeline Pendidikan & Pengalaman** — Tampilan kronologis untuk riwayat akademik dan pengalaman proyek.
- **Galeri Foto Interaktif** — Dilengkapi filter kategori (*Semua*, *Karya*, *Kegiatan*, *Prestasi*) serta tampilan **Lightbox Modal** untuk memperbesar foto beserta keterangannya.
- **Sertifikat & Lisensi** — Menampilkan kartu sertifikat lengkap dengan penerbit, tanggal, ID kredensial, filter kategori, dan pratinjau ukuran penuh melalui Lightbox Modal.
- **Proyek Unggulan** — Katalog proyek lengkap dengan deskripsi, tag teknologi, tautan *source code* GitHub, dan pratinjau demo.
- **Kontak & Integrasi WhatsApp** — Informasi kontak langsung, tautan media sosial, dan formulir pesan yang otomatis menyiapkan tautan chat WhatsApp.
- **Desain Responsif & Modern** — Mengusung tema gelap (*dark mode*) dengan efek *glassmorphism*, navigasi *mobile drawer*, dan tata letak adaptif untuk desktop, tablet, maupun ponsel.

---

## Teknologi yang Digunakan

| Kategori | Teknologi | Keterangan |
| :--- | :--- | :--- |
| **Markup** | HTML5 | Struktur semantik halaman website |
| **Styling** | CSS3 & Tailwind CSS (CDN) | Desain responsif, animasi hover, *glassmorphism*, dan kustomisasi tema |
| **Interaktivitas** | JavaScript (ES6+) | Rendering konten dinamis dari data terpusat, filter kategori, menu mobile, dan modal lightbox |
| **Ikon** | Lucide Icons (CDN) | Set ikon vektor modern dan ringan |
| **Tipografi** | Google Fonts (`Plus Jakarta Sans` & `Space Grotesk`) | Font utama untuk teks isi dan judul |

---

## Struktur Folder

Struktur folder proyek disusun rapi dengan pemisahan antara halaman utama, dokumentasi, dan aset statis (`css`, `js`, `foto`, `sertifikat`):

```text
portofolio-Hanif-Faiza-Wijaya/
├── index.html                      # Halaman utama website portofolio
├── README.md                       # Dokumentasi utama repository
├── PETUNJUK_PENGGUNAAN.md          # Panduan kustomisasi cepat
├── .gitignore                      # Daftar file/folder yang diabaikan Git
└── assets/
    ├── css/
    │   └── style.css               # Stylesheet kustom, font, animasi, dan glassmorphism
    ├── js/
    │   ├── data.js                 # Data terpusat (profil, biodata, galeri, sertifikat, proyek, kontak)
    │   └── script.js               # Logika rendering DOM, filter kategori, modal lightbox, & form kontak
    ├── foto/                       # Koleksi foto profil dan dokumentasi kegiatan
    │   ├── profile.svg
    │   ├── foto-1.svg
    │   ├── foto-2.svg
    │   ├── foto-3.svg
    │   └── foto-4.svg
    └── sertifikat/                 # Koleksi gambar sertifikat dan lisensi
        ├── sertifikat-1.svg
        ├── sertifikat-2.svg
        ├── sertifikat-3.svg
        └── sertifikat-4.svg
```

---

## Langkah Menjalankan Project

Karena project ini berbasis web statis (HTML, CSS, dan JavaScript murni tanpa *build step*), project dapat langsung dijalankan dengan salah satu cara berikut:

### 1. Clone Repository

```bash
git clone https://github.com/haniffaizawijaya-maker/portofolio-Hanif-Faiza-Wijaya.git
cd portofolio-Hanif-Faiza-Wijaya
```

### 2. Jalankan Project secara Lokal

Pilih salah satu metode di bawah ini:

- **Cara A — Buka Langsung di Browser (Paling Cepat):**
  Klik ganda (*double-click*) file `index.html` untuk membukanya langsung di browser modern (Google Chrome, Microsoft Edge, Mozilla Firefox, atau Safari).

- **Cara B — Menggunakan VS Code Live Server (Direkomendasikan untuk Pengembangan):**
  1. Buka folder project di **Visual Studio Code**.
  2. Pastikan ekstensi **Live Server** (oleh Ritwick Dey) sudah terpasang.
  3. Klik kanan pada file `index.html`, lalu pilih **Open with Live Server**.

- **Cara C — Menggunakan Local HTTP Server via Terminal:**
  - Menggunakan **Node.js**:
    ```bash
    npx serve .
    ```
  - Atau menggunakan **Python 3**:
    ```bash
    python -m http.server 8000
    ```
    Kemudian buka `http://localhost:8000` di browser.

> **Catatan:** Koneksi internet diperlukan saat membuka halaman untuk memuat Tailwind CSS, Lucide Icons, dan Google Fonts melalui CDN.

---

## Cara Kustomisasi Konten

1. Letakkan foto pribadi/kegiatan Anda di folder `assets/foto/` dan gambar sertifikat di folder `assets/sertifikat/`.
2. Buka file `assets/js/data.js` menggunakan editor teks atau VS Code.
3. Ubah data pada objek `portfolioData` sesuai informasi pribadi Anda (`profile`, `biodata`, `riwayat`, `fotoGaleri`, `sertifikat`, `proyek`, dan `kontak`).
4. Simpan perubahan dan muat ulang (*refresh*) browser untuk melihat hasilnya.

Untuk panduan kustomisasi yang lebih rinci, lihat juga file [PETUNJUK_PENGGUNAAN.md](PETUNJUK_PENGGUNAAN.md).

---

## Pemilik Project

**Hanif Faiza Wijaya**  
Repository: [https://github.com/haniffaizawijaya-maker/portofolio-Hanif-Faiza-Wijaya](https://github.com/haniffaizawijaya-maker/portofolio-Hanif-Faiza-Wijaya)
