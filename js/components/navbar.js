// js/components/navbar.js

document.addEventListener("DOMContentLoaded", () => {
  // Render navbar saat halaman selesai dimuat
  renderNavbar();
});

// Fungsi utama untuk menyusun dan merender navigasi bar secara dinamis
function renderNavbar() {
  const container = document.getElementById("navbar-container");
  if (!container) return;

  const currentUser = typeof Storage !== "undefined" ? Storage.getCurrentUser() : null;
  const path = window.location.pathname;

  // Helper untuk mendeteksi halaman aktif saat ini
  const isPage = (fileName) => {
    if (fileName === "index.html") {
      return path.endsWith("/") || path.endsWith("/index.html") || path === "";
    }
    return path.endsWith(fileName);
  };

  // Pilih tautan navigasi berdasarkan status login user
  const navLinks = currentUser
    ? [
        { name: "Dashboard", href: "dashboard.html", active: isPage("dashboard.html") },
        { name: "Katalog Mata Kuliah", href: "courses.html", active: isPage("courses.html") || isPage("course-detail.html") || isPage("learn.html") || isPage("quiz.html") || isPage("exam.html") },
        { name: "Progres & Nilai", href: "progress.html", active: isPage("progress.html") }
      ]
    : [
        { name: "Beranda", href: "index.html", active: isPage("index.html") },
        { name: "Katalog Mata Kuliah", href: "courses.html", active: isPage("courses.html") }
      ];

  const linksHtml = navLinks
    .map(
      (link) => `
      <a href="${link.href}" class="relative py-5 text-sm font-medium transition-colors duration-200 ${
        link.active
          ? "text-brand border-b-2 border-brand font-semibold"
          : "text-nearblack hover:text-brand"
      }">
        ${link.name}
      </a>
    `
    )
    .join("");

  const mobileLinksHtml = navLinks
    .map(
      (link) => `
      <a href="${link.href}" class="block py-3 px-4 text-base font-medium rounded-lg transition-colors ${
        link.active
          ? "bg-brand/10 text-brand font-semibold"
          : "text-nearblack hover:bg-graybg hover:text-brand"
      }">
        ${link.name}
      </a>
    `
    )
    .join("");

  // Template tombol toggle tema dark/light
  const themeToggleHtml = (isMobile) => `
    <button id="theme-toggle-${isMobile ? 'mobile' : 'desktop'}" class="w-9 h-9 rounded-full hover:bg-graybg text-nearblack hover:text-brand transition-custom flex items-center justify-center border border-bordergray/30" aria-label="Toggle Theme">
      <svg class="sun-icon w-5 h-5 hidden" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" viewBox="0 0 24 24">
        <circle cx="12" cy="12" r="4" />
        <path d="M12 2v2M12 20v2M4.93 4.93l1.41 1.41M17.66 17.66l1.41 1.41M2 12h2M20 12h2M6.34 17.66l-1.41 1.41M19.07 4.93l-1.41 1.41" />
      </svg>
      <svg class="moon-icon w-5 h-5" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" viewBox="0 0 24 24">
        <path d="M12 3a6 6 0 0 0 9 9 9 9 0 1 1-9-9Z" />
      </svg>
    </button>
  `;

  let rightSectionHtml = "";
  let mobileRightSectionHtml = "";

  // Render detail akun & tombol logout jika user sudah masuk
  if (currentUser) {
    rightSectionHtml = `
      <div class="flex items-center gap-4">
        ${themeToggleHtml(false)}
        <div class="flex items-center gap-2">
          <div class="w-8 h-8 rounded-full bg-brand/10 text-brand flex items-center justify-center font-bold text-sm border border-brand/20">
            ${currentUser.name.charAt(0).toUpperCase()}
          </div>
          <span class="text-sm font-medium text-nearblack hidden sm:inline">${currentUser.name}</span>
        </div>
        <button id="logout-btn" class="px-4 py-2 text-sm font-semibold border border-brand-dark text-brand-dark rounded-button hover:bg-brand/5 transition-custom">
          Keluar
        </button>
      </div>
    `;
    mobileRightSectionHtml = `
      <div class="pt-4 pb-3 border-t border-bordergray">
        <div class="flex items-center px-4 mb-3">
          <div class="w-9 h-9 rounded-full bg-brand/10 text-brand flex items-center justify-center font-bold text-base border border-brand/20">
            ${currentUser.name.charAt(0).toUpperCase()}
          </div>
          <div class="ml-3">
            <div class="text-sm font-semibold text-nearblack">${currentUser.name}</div>
            <div class="text-xs text-coolgray">${currentUser.email}</div>
          </div>
        </div>
        <button id="mobile-logout-btn" class="w-full text-left block py-3 px-4 text-base font-medium text-error-dark hover:bg-error/10 rounded-lg">
          Keluar
        </button>
      </div>
    `;
  } else {
    // Render tombol login & daftar jika user adalah tamu
    rightSectionHtml = `
      <div class="flex items-center gap-4">
        ${themeToggleHtml(false)}
        <div class="flex items-center gap-3">
          <a href="login.html" class="px-4 py-2 text-sm font-semibold text-brand hover:text-brand-dark transition-custom">
            Masuk
          </a>
          <a href="register.html" class="px-4 py-2 text-sm font-semibold bg-brand text-white rounded-button hover:bg-brand-dark transition-custom shadow-micro">
            Daftar
          </a>
        </div>
      </div>
    `;
    mobileRightSectionHtml = `
      <div class="pt-4 pb-3 border-t border-bordergray flex flex-col gap-2 px-4">
        <a href="login.html" class="w-full text-center py-2 text-base font-semibold border border-bordergray text-nearblack rounded-button hover:bg-graybg transition-custom">
          Masuk
        </a>
        <a href="register.html" class="w-full text-center py-2 text-base font-semibold bg-brand text-white rounded-button hover:bg-brand-dark transition-custom">
          Daftar
        </a>
      </div>
    `;
  }

  container.className = "bg-white border-b border-bordergray sticky top-0 z-50 transition-custom shadow-micro";
  container.innerHTML = `
    <div class="max-w-[1200px] mx-auto px-6 h-16 flex items-center justify-between">
      <!-- Logo -->
      <a href="index.html" class="flex items-center gap-2 group">
        <svg class="w-7 h-7 text-brand group-hover:scale-105 transition-transform" viewBox="0 0 24 24" fill="none" xmlns="http://www.w3.org/2000/svg">
          <path d="M12 2L2 7L12 12L22 7L12 2Z" fill="currentColor"/>
          <path d="M2 17L12 22L22 17" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"/>
          <path d="M2 12L12 17L22 12" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"/>
        </svg>
        <span class="text-xl font-bold tracking-tight text-nearblack">edu<span class="text-brand">Learn</span></span>
      </a>

      <!-- Desktop Navigation Menu -->
      <div class="hidden md:flex items-center gap-8">
        ${linksHtml}
      </div>

      <!-- Right Action Section -->
      <div class="hidden md:block">
        ${rightSectionHtml}
      </div>

      <!-- Mobile Right Section Actions -->
      <div class="flex items-center gap-2 md:hidden">
        ${themeToggleHtml(true)}
        <button id="mobile-menu-toggle" class="p-2 text-nearblack focus:outline-none" aria-label="Toggle Menu">
          <svg class="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24" xmlns="http://www.w3.org/2000/svg">
            <path id="hamburger-icon" stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M4 6h16M4 12h16M4 18h16"></path>
          </svg>
        </button>
      </div>
    </div>

    <!-- Mobile Navigation Menu -->
    <div id="mobile-menu" class="hidden md:hidden bg-white border-t border-bordergray animate-fade-in absolute w-full left-0 top-16 shadow-subtle px-6 py-4 flex flex-col gap-2">
      ${mobileLinksHtml}
      ${mobileRightSectionHtml}
    </div>
  `;

  // Toggle buka/tutup menu hamburger di mobile
  const mobileToggle = document.getElementById("mobile-menu-toggle");
  const mobileMenu = document.getElementById("mobile-menu");
  const hamburgerIcon = document.getElementById("hamburger-icon");

  if (mobileToggle && mobileMenu) {
    mobileToggle.addEventListener("click", () => {
      mobileMenu.classList.toggle("hidden");
      if (mobileMenu.classList.contains("hidden")) {
        hamburgerIcon.setAttribute("d", "M4 6h16M4 12h16M4 18h16");
      } else {
        hamburgerIcon.setAttribute("d", "M6 18L18 6M6 6l12 12");
      }
    });
  }

  // Aksi tombol logout user
  const logoutHandler = (e) => {
    e.preventDefault();
    if (typeof Storage !== "undefined") {
      Storage.clearCurrentUser();
      window.location.href = "index.html";
    }
  };

  const logoutBtn = document.getElementById("logout-btn");
  const mobileLogoutBtn = document.getElementById("mobile-logout-btn");

  if (logoutBtn) logoutBtn.addEventListener("click", logoutHandler);
  if (mobileLogoutBtn) mobileLogoutBtn.addEventListener("click", logoutHandler);

  // Inisialisasi logika switch tema dark mode
  initThemeToggle();
}

// Logika pengelolaan status dark mode (pengaturan localstorage dan class dark)
function initThemeToggle() {
  const getTheme = () => localStorage.getItem("theme") || "light";
  const setTheme = (theme) => {
    localStorage.setItem("theme", theme);
    if (theme === "dark") {
      document.documentElement.classList.add("dark");
    } else {
      document.documentElement.classList.remove("dark");
    }
    updateIcons(theme);
  };

  // Switch ikon bulan/matahari
  const updateIcons = (theme) => {
    const sunIcons = document.querySelectorAll(".sun-icon");
    const moonIcons = document.querySelectorAll(".moon-icon");
    if (theme === "dark") {
      sunIcons.forEach(i => i.classList.remove("hidden"));
      moonIcons.forEach(i => i.classList.add("hidden"));
    } else {
      sunIcons.forEach(i => i.classList.add("hidden"));
      moonIcons.forEach(i => i.classList.remove("hidden"));
    }
  };

  // Setel tema awal
  const currentTheme = getTheme();
  setTheme(currentTheme);

  // Pasang event klik pada tombol desktop & mobile
  const btnDesktop = document.getElementById("theme-toggle-desktop");
  const btnMobile = document.getElementById("theme-toggle-mobile");

  const handleToggle = () => {
    const nextTheme = getTheme() === "dark" ? "light" : "dark";
    setTheme(nextTheme);
  };

  if (btnDesktop) btnDesktop.onclick = handleToggle;
  if (btnMobile) btnMobile.onclick = handleToggle;
}
