/**
 * DATA PORTOFOLIO PRIBADI
 * Anda cukup mengedit file ini untuk mengubah isi biodata, foto, sertifikat, dan proyek!
 */

const portfolioData = {
  // 1. INFORMASI DASAR & HERO
  profile: {
    namaLengkap: "Hanif Faiza Wijaya",
    panggilan: "Hanif",
    profesi: "Web Developer & Tech Enthusiast",
    tagline: "Membangun solusi digital yang elegan, fungsional, dan berorientasi pada pengalaman pengguna.",
    status: "Tersedia untuk Pekerjaan / Magang",
    fotoProfil: "assets/foto/profile.svg", // Ganti dengan foto asli Anda (contoh: "assets/foto/foto-saya.jpg")
    cvLink: "#", // Ganti dengan link CV Google Drive atau file lokal "assets/CV_Hanif_Faiza_Wijaya.pdf"
  },

  // 2. BIODATA LENGKAP
  biodata: {
    ringkasan: "Halo! Saya Hanif Faiza Wijaya, seorang pengembang dan pegiat teknologi yang memiliki ketertarikan mendalam dalam pengembangan web, sistem informasi, dan kecerdasan buatan. Saya terbiasa memecahkan masalah dengan pendekatan analitis dan senang mempelajari teknologi baru untuk menciptakan dampak positif.",
    detail: [
      { label: "Nama Lengkap", value: "Hanif Faiza Wijaya", icon: "user" },
      { label: "Domisili", value: "Indonesia", icon: "map-pin" },
      { label: "Email", value: "hanif.wijaya@example.com", icon: "mail" },
      { label: "Status Pendidikan", value: "Mahasiswa / Fresh Graduate", icon: "graduation-cap" },
      { label: "Fokus Bidang", value: "Full-Stack Web & Software Engineering", icon: "code" },
      { label: "Bahasa", value: "Bahasa Indonesia (Aktif), Bahasa Inggris (Menengah)", icon: "languages" }
    ],
    keahlian: [
      { kategori: "Frontend", items: ["HTML5", "CSS3 / Tailwind CSS", "JavaScript (ES6+)", "React.js / Vue.js"] },
      { kategori: "Backend & Database", items: ["Node.js", "Python", "PHP / Laravel", "MySQL / PostgreSQL"] },
      { kategori: "Alat & Platform", items: ["Git & GitHub", "VS Code", "Figma", "Docker Basics", "Postman"] },
      { kategori: "Soft Skills", items: ["Problem Solving", "Komunikasi Tim", "Manajemen Waktu", "Adaptif"] }
    ]
  },

  // 3. RIWAYAT PENDIDIKAN & PENGALAMAN
  riwayat: [
    {
      tipe: "pendidikan",
      periode: "2021 - Sekarang",
      judul: "Teknik Informatika / Ilmu Komputer",
      instansi: "Universitas / Perguruan Tinggi",
      deskripsi: "Mendalami algoritma pemrograman, rekayasa perangkat lunak, sistem basis data, dan kecerdasan buatan dengan fokus proyek berbasis web."
    },
    {
      tipe: "pengalaman",
      periode: "2023 - 2024",
      judul: "Web Developer / Proyek Independen",
      instansi: "Freelance & Kolaborasi",
      deskripsi: "Mengembangkan aplikasi web responsif, mengintegrasikan REST API, serta mengoptimalkan performa halaman web untuk klien dan proyek tim."
    }
  ],

  // 4. GALERI FOTO KEGIATAN & PRIBADI
  // Masukkan foto ke folder assets/foto/ lalu cantumkan nama filenya di bawah ini (.jpg, .png, dsb)
  fotoGaleri: [
    {
      id: 1,
      judul: "Aktivitas Coding & Development",
      kategori: "Karya",
      tanggal: "2024",
      gambar: "assets/foto/foto-1.svg",
      deskripsi: "Fokus membangun dan merancang arsitektur aplikasi web modern."
    },
    {
      id: 2,
      judul: "Seminar & Workshop Teknologi",
      kategori: "Kegiatan",
      tanggal: "2024",
      gambar: "assets/foto/foto-2.svg",
      deskripsi: "Mengikuti sesi berbagi wawasan terkini mengenai tren teknologi perangkat lunak."
    },
    {
      id: 3,
      judul: "Kolaborasi Tim & Brainstorming",
      kategori: "Kegiatan",
      tanggal: "2023",
      gambar: "assets/foto/foto-3.svg",
      deskripsi: "Sesi diskusi rancangan solusi antarmuka dan alur sistem bersama rekan tim."
    },
    {
      id: 4,
      judul: "Pencapaian & Dokumentasi Presentasi",
      kategori: "Prestasi",
      tanggal: "2023",
      gambar: "assets/foto/foto-4.svg",
      deskripsi: "Presentasi hasil karya proyek akhir di hadapan audiens dan mentor."
    }
  ],

  // 5. SERTIFIKAT & LISENSI
  // Masukkan gambar sertifikat ke folder assets/sertifikat/ lalu cantumkan nama filenya di bawah ini (.jpg, .png, dsb)
  sertifikat: [
    {
      id: 1,
      judul: "Front-End Web Development Specialist",
      penerbit: "Dicoding Indonesia / Google",
      tanggal: "November 2024",
      kategori: "Web Development",
      credentialId: "CERT-FE-2024-001",
      gambar: "assets/sertifikat/sertifikat-1.svg",
      deskripsi: "Sertifikasi kompetensi pembuatan aplikasi web modern, responsive design, asynchronous programming, dan best practices."
    },
    {
      id: 2,
      judul: "Cloud Practitioner & Architecture Basics",
      penerbit: "AWS / Google Cloud Skill Badge",
      tanggal: "Agustus 2024",
      kategori: "Cloud Computing",
      credentialId: "CERT-CC-2024-889",
      gambar: "assets/sertifikat/sertifikat-2.svg",
      deskripsi: "Pemahaman dasar infrastruktur komputasi awan, deployment, manajemen penyimpanan, dan jaringan cloud."
    },
    {
      id: 3,
      judul: "UI/UX Design Fundamentals",
      penerbit: "Coursera / Interaction Design",
      tanggal: "Mei 2024",
      kategori: "Design",
      credentialId: "CERT-UIUX-2024-442",
      gambar: "assets/sertifikat/sertifikat-3.svg",
      deskripsi: "Prinsip dasar desain antarmuka, pembuatan wireframe, prototyping di Figma, serta uji usabilitas (usability testing)."
    },
    {
      id: 4,
      judul: "Python for Data & Automation",
      penerbit: "HackerRank / Skill Academy",
      tanggal: "Januari 2024",
      kategori: "Programming",
      credentialId: "CERT-PY-2024-105",
      gambar: "assets/sertifikat/sertifikat-4.svg",
      deskripsi: "Sertifikasi logika algoritma Python, pemrosesan struktur data, dan otomatisasi tugas."
    }
  ],

  // 6. PROYEK UNGGULAN
  proyek: [
    {
      id: 1,
      judul: "Platform E-Commerce Responsive",
      kategori: "Web App",
      deskripsi: "Aplikasi toko online modern dengan katalog produk dinamis, keranjang belanja, dan sistem checkout ramah pengguna.",
      tags: ["React", "Tailwind CSS", "REST API"],
      demoLink: "#",
      repoLink: "https://github.com"
    },
    {
      id: 2,
      judul: "Sistem Manajemen Inventaris & Arsip",
      kategori: "Web App",
      deskripsi: "Sistem informasi pencatatan data barang, pelaporan otomatis, dan sistem autentikasi bertingkat.",
      tags: ["PHP/Laravel", "MySQL", "Bootstrap"],
      demoLink: "#",
      repoLink: "https://github.com"
    },
    {
      id: 3,
      judul: "Dashboard Analitik Interaktif",
      kategori: "Frontend",
      deskripsi: "Visualisasi data metriks kinerja dengan grafik interaktif, filter rentang tanggal, dan mode gelap.",
      tags: ["JavaScript", "Chart.js", "Tailwind CSS"],
      demoLink: "#",
      repoLink: "https://github.com"
    }
  ],

  // 7. KONTAK & SOSIAL MEDIA
  kontak: {
    telepon: "+62 812-3456-7890",
    whatsapp: "https://wa.me/6281234567890", // Ganti dengan nomor WhatsApp Anda
    email: "hanif.wijaya@example.com",
    lokasi: "Indonesia",
    sosialMedia: [
      { nama: "GitHub", url: "https://github.com", icon: "github" },
      { nama: "LinkedIn", url: "https://linkedin.com", icon: "linkedin" },
      { nama: "Instagram", url: "https://instagram.com", icon: "instagram" }
    ]
  }
};
