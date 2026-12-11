/**
 * LOGIKA INTERAKTIF PORTOFOLIO
 */

document.addEventListener("DOMContentLoaded", () => {
  renderHeroAndProfile();
  renderBiodata();
  renderRiwayat();
  renderGaleri();
  renderSertifikat();
  renderProyek();
  renderKontak();
  setupMobileMenu();
  setupModalLightbox();
  setupContactForm();
  
  // Inisialisasi ikon Lucide
  if (window.lucide) {
    lucide.createIcons();
  }
});

/* 1. HERO & PROFILE */
function renderHeroAndProfile() {
  const p = portfolioData.profile;
  const heroNama = document.getElementById("hero-nama");
  const heroProfesi = document.getElementById("hero-profesi");
  const heroTagline = document.getElementById("hero-tagline");
  const heroStatus = document.getElementById("hero-status");
  const heroFoto = document.getElementById("hero-foto");
  const heroCvBtn = document.getElementById("hero-cv-btn");
  const brandName = document.getElementById("brand-name");

  if (heroNama) heroNama.textContent = p.namaLengkap;
  if (heroProfesi) heroProfesi.textContent = p.profesi;
  if (heroTagline) heroTagline.textContent = p.tagline;
  if (heroStatus) heroStatus.textContent = p.status;
  if (heroFoto) {
    heroFoto.src = p.fotoProfil;
    heroFoto.alt = p.namaLengkap;
  }
  if (heroCvBtn && p.cvLink) {
    heroCvBtn.href = p.cvLink;
    if (p.cvLink !== "#") {
      heroCvBtn.target = "_blank";
    }
  }
  if (brandName) brandName.textContent = p.namaLengkap.split(" ").slice(0, 2).join(" ");
}

/* 2. BIODATA & SKILLS */
function renderBiodata() {
  const bio = portfolioData.biodata;
  const bioRingkasan = document.getElementById("bio-ringkasan");
  const bioDetailGrid = document.getElementById("bio-detail-grid");
  const bioSkillsContainer = document.getElementById("bio-skills-container");

  if (bioRingkasan) bioRingkasan.textContent = bio.ringkasan;

  if (bioDetailGrid) {
    bioDetailGrid.innerHTML = bio.detail.map(item => `
      <div class="p-4 rounded-xl bg-slate-900/60 border border-slate-800 hover:border-indigo-500/40 transition-colors">
        <div class="flex items-center gap-3 mb-1">
          <div class="w-8 h-8 rounded-lg bg-indigo-500/10 text-indigo-400 flex items-center justify-center">
            <i data-lucide="${item.icon || 'check'}" class="w-4 h-4"></i>
          </div>
          <span class="text-xs uppercase tracking-wider text-slate-400 font-semibold">${item.label}</span>
        </div>
        <p class="text-sm md:text-base font-medium text-slate-100 pl-11">${item.value}</p>
      </div>
    `).join("");
  }

  if (bioSkillsContainer) {
    bioSkillsContainer.innerHTML = bio.keahlian.map(skillGroup => `
      <div class="p-5 rounded-2xl bg-slate-900/60 border border-slate-800">
        <h4 class="text-sm font-bold uppercase tracking-wider text-indigo-400 mb-3 flex items-center gap-2">
          <i data-lucide="layers" class="w-4 h-4"></i>
          ${skillGroup.kategori}
        </h4>
        <div class="flex flex-wrap gap-2">
          ${skillGroup.items.map(skill => `
            <span class="px-3 py-1.5 text-xs md:text-sm font-medium rounded-lg bg-slate-800 text-slate-200 border border-slate-700/60 hover:border-indigo-500/60 hover:text-white transition-all">
              ${skill}
            </span>
          `).join("")}
        </div>
      </div>
    `).join("");
  }
}

/* 3. RIWAYAT PENDIDIKAN & PENGALAMAN */
function renderRiwayat() {
  const container = document.getElementById("riwayat-container");
  if (!container) return;

  container.innerHTML = portfolioData.riwayat.map(item => {
    const isPendidikan = item.tipe === "pendidikan";
    const badgeColor = isPendidikan ? "bg-emerald-500/10 text-emerald-400 border-emerald-500/20" : "bg-indigo-500/10 text-indigo-400 border-indigo-500/20";
    const iconName = isPendidikan ? "graduation-cap" : "briefcase";

    return `
      <div class="relative pl-8 pb-8 border-l-2 border-slate-800 last:border-transparent last:pb-0">
        <div class="absolute -left-[17px] top-0 w-8 h-8 rounded-full bg-slate-950 border-2 border-indigo-500 flex items-center justify-center text-indigo-400">
          <i data-lucide="${iconName}" class="w-4 h-4"></i>
        </div>
        <div class="p-5 rounded-xl bg-slate-900/60 border border-slate-800 card-hover">
          <div class="flex flex-wrap items-center justify-between gap-2 mb-2">
            <span class="px-2.5 py-0.5 text-xs font-semibold rounded-full border ${badgeColor}">
              ${isPendidikan ? 'Pendidikan' : 'Pengalaman'}
            </span>
            <span class="text-xs font-medium text-slate-400 flex items-center gap-1">
              <i data-lucide="calendar" class="w-3.5 h-3.5"></i>
              ${item.periode}
            </span>
          </div>
          <h3 class="text-lg font-bold text-white">${item.judul}</h3>
          <p class="text-sm font-semibold text-indigo-400 mb-2">${item.instansi}</p>
          <p class="text-sm text-slate-300 leading-relaxed">${item.deskripsi}</p>
        </div>
      </div>
    `;
  }).join("");
}

/* 4. GALERI FOTO */
let galeriFilterAktif = "Semua";

function renderGaleri() {
  const container = document.getElementById("galeri-container");
  const filterWrapper = document.getElementById("galeri-filters");
  if (!container) return;

  // Dapatkan semua kategori unik
  const kategoriList = ["Semua", ...new Set(portfolioData.fotoGaleri.map(f => f.kategori))];

  if (filterWrapper) {
    filterWrapper.innerHTML = kategoriList.map(kat => `
      <button onclick="setFilterGaleri('${kat}')" 
        class="px-4 py-1.5 text-xs md:text-sm font-medium rounded-full transition-all border ${
          galeriFilterAktif === kat 
            ? 'bg-indigo-600 text-white border-indigo-500 shadow-lg shadow-indigo-600/30' 
            : 'bg-slate-900 text-slate-400 border-slate-800 hover:border-slate-700 hover:text-white'
        }">
        ${kat}
      </button>
    `).join("");
  }

  const items = galeriFilterAktif === "Semua" 
    ? portfolioData.fotoGaleri 
    : portfolioData.fotoGaleri.filter(f => f.kategori === galeriFilterAktif);

  container.innerHTML = items.map(foto => `
    <div class="group relative rounded-2xl overflow-hidden bg-slate-900 border border-slate-800 card-hover cursor-pointer"
         onclick="openGaleriModal(${foto.id})">
      <div class="aspect-[4/3] w-full overflow-hidden bg-slate-950 flex items-center justify-center">
        <img src="${foto.gambar}" alt="${foto.judul}" class="w-full h-full object-cover transition-transform duration-500 group-hover:scale-105"
             onerror="this.src='assets/foto/foto-1.svg'">
      </div>
      <div class="p-4">
        <div class="flex items-center justify-between mb-1.5">
          <span class="text-xs font-semibold px-2 py-0.5 rounded bg-indigo-500/10 text-indigo-400 border border-indigo-500/20">${foto.kategori}</span>
          <span class="text-xs text-slate-400">${foto.tanggal}</span>
        </div>
        <h4 class="font-bold text-white text-base group-hover:text-indigo-400 transition-colors line-clamp-1">${foto.judul}</h4>
        <p class="text-xs text-slate-400 line-clamp-2 mt-1">${foto.deskripsi}</p>
      </div>
      <div class="absolute top-3 right-3 w-8 h-8 rounded-full bg-slate-900/80 backdrop-blur border border-white/20 flex items-center justify-center text-white opacity-0 group-hover:opacity-100 transition-opacity">
        <i data-lucide="maximize-2" class="w-4 h-4"></i>
      </div>
    </div>
  `).join("");

  if (window.lucide) lucide.createIcons();
}

window.setFilterGaleri = function(kat) {
  galeriFilterAktif = kat;
  renderGaleri();
};

window.openGaleriModal = function(id) {
  const foto = portfolioData.fotoGaleri.find(f => f.id === id);
  if (!foto) return;
  openModalLightbox(foto.gambar, foto.judul, foto.deskripsi, `${foto.kategori} • ${foto.tanggal}`);
};

/* 5. SERTIFIKAT */
let sertifikatFilterAktif = "Semua";

function renderSertifikat() {
  const container = document.getElementById("sertifikat-container");
  const filterWrapper = document.getElementById("sertifikat-filters");
  if (!container) return;

  const kategoriList = ["Semua", ...new Set(portfolioData.sertifikat.map(s => s.kategori))];

  if (filterWrapper) {
    filterWrapper.innerHTML = kategoriList.map(kat => `
      <button onclick="setFilterSertifikat('${kat}')" 
        class="px-4 py-1.5 text-xs md:text-sm font-medium rounded-full transition-all border ${
          sertifikatFilterAktif === kat 
            ? 'bg-indigo-600 text-white border-indigo-500 shadow-lg shadow-indigo-600/30' 
            : 'bg-slate-900 text-slate-400 border-slate-800 hover:border-slate-700 hover:text-white'
        }">
        ${kat}
      </button>
    `).join("");
  }

  const items = sertifikatFilterAktif === "Semua" 
    ? portfolioData.sertifikat 
    : portfolioData.sertifikat.filter(s => s.kategori === sertifikatFilterAktif);

  container.innerHTML = items.map(cert => `
    <div class="group rounded-2xl overflow-hidden bg-slate-900/80 border border-slate-800 card-hover flex flex-col">
      <div class="aspect-[16/11] relative overflow-hidden bg-slate-950 cursor-pointer"
           onclick="openSertifikatModal(${cert.id})">
        <img src="${cert.gambar}" alt="${cert.judul}" class="w-full h-full object-cover transition-transform duration-500 group-hover:scale-105"
             onerror="this.src='assets/sertifikat/sertifikat-1.svg'">
        <div class="absolute inset-0 bg-slate-950/40 opacity-0 group-hover:opacity-100 transition-opacity flex items-center justify-center">
          <span class="px-4 py-2 rounded-xl bg-indigo-600/90 text-white text-xs font-semibold backdrop-blur flex items-center gap-1.5 shadow-lg">
            <i data-lucide="zoom-in" class="w-4 h-4"></i> Lihat Sertifikat
          </span>
        </div>
      </div>
      <div class="p-5 flex-1 flex flex-col justify-between">
        <div>
          <div class="flex items-center justify-between gap-2 mb-2">
            <span class="px-2.5 py-0.5 text-xs font-semibold rounded bg-indigo-500/10 text-indigo-400 border border-indigo-500/20">${cert.kategori}</span>
            <span class="text-xs text-slate-400">${cert.tanggal}</span>
          </div>
          <h4 class="font-bold text-white text-base leading-snug group-hover:text-indigo-400 transition-colors">${cert.judul}</h4>
          <p class="text-xs font-medium text-slate-300 mt-1 flex items-center gap-1">
            <i data-lucide="award" class="w-3.5 h-3.5 text-amber-400"></i> ${cert.penerbit}
          </p>
          <p class="text-xs text-slate-400 mt-2 line-clamp-2">${cert.deskripsi}</p>
        </div>
        <div class="mt-4 pt-3 border-t border-slate-800/80 flex items-center justify-between text-xs text-slate-400">
          <span class="font-mono text-[11px] truncate max-w-[200px]" title="ID Kredensial">ID: ${cert.credentialId || 'Verified'}</span>
          <button onclick="openSertifikatModal(${cert.id})" 
                  class="text-indigo-400 hover:text-indigo-300 font-medium inline-flex items-center gap-1">
            Detail <i data-lucide="arrow-right" class="w-3.5 h-3.5"></i>
          </button>
        </div>
      </div>
    </div>
  `).join("");

  if (window.lucide) lucide.createIcons();
}

window.setFilterSertifikat = function(kat) {
  sertifikatFilterAktif = kat;
  renderSertifikat();
};

window.openSertifikatModal = function(id) {
  const cert = portfolioData.sertifikat.find(s => s.id === id);
  if (!cert) return;
  openModalLightbox(cert.gambar, cert.judul, cert.deskripsi, `Penerbit: ${cert.penerbit} | ${cert.tanggal}`);
};

/* 6. PROYEK */
function renderProyek() {
  const container = document.getElementById("proyek-container");
  if (!container) return;

  container.innerHTML = portfolioData.proyek.map(proj => `
    <div class="rounded-2xl p-6 bg-slate-900/70 border border-slate-800 card-hover flex flex-col justify-between">
      <div>
        <div class="flex items-center justify-between mb-3">
          <span class="px-2.5 py-0.5 rounded text-xs font-semibold bg-cyan-500/10 text-cyan-400 border border-cyan-500/20">${proj.kategori}</span>
          <div class="flex items-center gap-2">
            ${proj.repoLink ? `
              <a href="${proj.repoLink}" target="_blank" rel="noopener noreferrer" class="w-8 h-8 rounded-lg bg-slate-800 flex items-center justify-center text-slate-300 hover:text-white hover:bg-slate-700 transition-colors" title="Source Code">
                <i data-lucide="github" class="w-4 h-4"></i>
              </a>
            ` : ''}
            ${proj.demoLink && proj.demoLink !== '#' ? `
              <a href="${proj.demoLink}" target="_blank" rel="noopener noreferrer" class="w-8 h-8 rounded-lg bg-indigo-600/20 text-indigo-400 flex items-center justify-center hover:bg-indigo-600 hover:text-white transition-colors" title="Live Preview">
                <i data-lucide="external-link" class="w-4 h-4"></i>
              </a>
            ` : ''}
          </div>
        </div>
        <h3 class="text-lg font-bold text-white mb-2">${proj.judul}</h3>
        <p class="text-sm text-slate-300 leading-relaxed mb-4">${proj.deskripsi}</p>
      </div>
      <div class="flex flex-wrap gap-1.5 pt-3 border-t border-slate-800">
        ${proj.tags.map(t => `
          <span class="px-2.5 py-1 text-xs rounded-md bg-slate-800/80 text-slate-300 border border-slate-700/50">${t}</span>
        `).join("")}
      </div>
    </div>
  `).join("");
}

/* 7. KONTAK */
function renderKontak() {
  const k = portfolioData.kontak;

  const phoneEl = document.getElementById("kontak-phone");
  const emailEl = document.getElementById("kontak-email");
  const locEl = document.getElementById("kontak-lokasi");
  const waBtn = document.getElementById("kontak-wa-btn");
  const socContainer = document.getElementById("kontak-sosial-links");

  if (phoneEl) phoneEl.textContent = k.telepon;
  if (emailEl) {
    emailEl.textContent = k.email;
    emailEl.href = `mailto:${k.email}`;
  }
  if (locEl) locEl.textContent = k.lokasi;
  if (waBtn && k.whatsapp) {
    waBtn.href = k.whatsapp;
  }

  if (socContainer) {
    socContainer.innerHTML = k.sosialMedia.map(s => `
      <a href="${s.url}" target="_blank" rel="noopener noreferrer" 
         class="w-10 h-10 rounded-xl bg-slate-900 border border-slate-800 flex items-center justify-center text-slate-400 hover:text-indigo-400 hover:border-indigo-500/50 transition-all hover:scale-105"
         title="${s.nama}">
        <i data-lucide="${s.icon || 'link'}" class="w-5 h-5"></i>
      </a>
    `).join("");
  }
}

/* 8. MODAL LIGHTBOX (ZOOM FOTO & SERTIFIKAT) */
function setupModalLightbox() {
  const modal = document.getElementById("image-modal");
  const closeBtn = document.getElementById("modal-close-btn");

  if (closeBtn && modal) {
    closeBtn.addEventListener("click", closeModalLightbox);
    modal.addEventListener("click", (e) => {
      if (e.target === modal) closeModalLightbox();
    });
    document.addEventListener("keydown", (e) => {
      if (e.key === "Escape") closeModalLightbox();
    });
  }
}

window.openModalLightbox = function(src, title, desc, meta) {
  const modal = document.getElementById("image-modal");
  const modalImg = document.getElementById("modal-img");
  const modalTitle = document.getElementById("modal-title");
  const modalDesc = document.getElementById("modal-desc");
  const modalMeta = document.getElementById("modal-meta");

  if (!modal || !modalImg) return;

  modalImg.src = src;
  if (modalTitle) modalTitle.textContent = title || "Pratinjau";
  if (modalDesc) modalDesc.textContent = desc || "";
  if (modalMeta) modalMeta.textContent = meta || "";

  modal.classList.remove("hidden");
  modal.classList.add("flex");
  document.body.style.overflow = "hidden";

  if (window.lucide) lucide.createIcons();
};

window.closeModalLightbox = function() {
  const modal = document.getElementById("image-modal");
  if (!modal) return;
  modal.classList.add("hidden");
  modal.classList.remove("flex");
  document.body.style.overflow = "auto";
};

/* 9. MOBILE MENU */
function setupMobileMenu() {
  const menuBtn = document.getElementById("mobile-menu-btn");
  const mobileMenu = document.getElementById("mobile-menu");
  const navLinks = document.querySelectorAll(".mobile-nav-link");

  if (menuBtn && mobileMenu) {
    menuBtn.addEventListener("click", () => {
      mobileMenu.classList.toggle("hidden");
    });

    navLinks.forEach(link => {
      link.addEventListener("click", () => {
        mobileMenu.classList.add("hidden");
      });
    });
  }
}

/* 10. FORM KONTAK */
function setupContactForm() {
  const form = document.getElementById("contact-form");
  const toast = document.getElementById("contact-toast");

  if (form) {
    form.addEventListener("submit", (e) => {
      e.preventDefault();
      const nama = form.querySelector("input[name='nama']").value;
      const pesan = form.querySelector("textarea[name='pesan']").value;

      // Buat tautan WhatsApp otomatis
      const waNumber = portfolioData.kontak.telepon.replace(/[^0-9]/g, '');
      const waUrl = `https://wa.me/${waNumber}?text=${encodeURIComponent(`Halo ${portfolioData.profile.namaLengkap}, saya ${nama}. ${pesan}`)}`;

      if (toast) {
        toast.classList.remove("hidden");
        setTimeout(() => toast.classList.add("hidden"), 4000);
      }

      // Opsional: Buka tab chat WhatsApp
      window.open(waUrl, '_blank');
      form.reset();
    });
  }
}
