// js/pages/course-detail.js

document.addEventListener("DOMContentLoaded", () => {
  // 1. Ekstrak ID kelas dari URL parameter
  const urlParams = new URLSearchParams(window.location.search);
  const courseId = urlParams.get("id");

  if (!courseId) {
    window.location.href = "courses.html";
    return;
  }

  // 2. Cari kelas yang sesuai di database statis
  const course = courses.find(c => c.id === courseId);
  if (!course) {
    window.location.href = "courses.html";
    return;
  }

  // 3. Render detil kelas ke halaman
  renderCourseDetail(course);
});

// Mengisi konten detail kelas ke elemen HTML
function renderCourseDetail(course) {
  document.title = `${course.title} - eduLearn`;
  
  const titleEl = document.getElementById("course-title");
  const categoryEl = document.getElementById("course-category-badge");
  const semesterEl = document.getElementById("course-semester");
  const descEl = document.getElementById("course-description");
  const lecturerNameEl = document.getElementById("lecturer-name");
  const lecturerAvatarEl = document.getElementById("lecturer-avatar");

  if (titleEl) titleEl.innerText = course.title;
  if (categoryEl) categoryEl.innerText = course.category;
  if (semesterEl) semesterEl.innerText = course.semester;
  if (descEl) descEl.innerText = course.description;
  if (lecturerNameEl) lecturerNameEl.innerText = course.lecturer;
  if (lecturerAvatarEl) {
    lecturerAvatarEl.innerText = course.lecturer.charAt(0).toUpperCase();
  }

  // Ambil sesi user dan status progres
  const currentUser = typeof Storage !== "undefined" ? Storage.getCurrentUser() : null;
  const progress = typeof Storage !== "undefined" ? Storage.getCourseProgress(course.id) : { enrolled: false, completedModules: [] };

  // Render daftar modul silabus
  renderSyllabus(course, progress, currentUser);

  // Render panel kartu aksi pendaftaran/belajar
  renderEnrollmentCard(course, progress, currentUser);

  // Jalankan animasi masuk grid layout
  if (typeof Motion !== "undefined") {
    const { animate } = Motion;
    animate("#course-detail-layout", { opacity: [0, 1] }, { duration: 0.6, easing: "ease-out" });
  } else {
    const layout = document.getElementById("course-detail-layout");
    if (layout) layout.classList.remove("opacity-0");
  }
}

// Merender daftar modul silabus dan mengecek status terbukanya akses modul
function renderSyllabus(course, progress, currentUser) {
  const container = document.getElementById("syllabus-list");
  if (!container) return;

  container.innerHTML = "";

  const isEnrolled = currentUser && progress.enrolled;

  course.modules.forEach((mod, idx) => {
    const isCompleted = isEnrolled && progress.completedModules.includes(mod.id);
    
    // Konfigurasi lencana status (Selesai, Belum Mulai, Terkunci)
    let badgeHtml = "";
    if (isEnrolled) {
      if (isCompleted) {
        badgeHtml = `
          <span class="bg-success/16 text-success-dark text-[11px] font-medium px-2 py-0.5 rounded-badge">
            Selesai
          </span>
        `;
      } else {
        badgeHtml = `
          <span class="bg-[#686b82]/12 text-[#484b5e] text-[11px] font-medium px-2 py-0.5 rounded-badge">
            Belum Mulai
          </span>
        `;
      }
    } else {
      badgeHtml = `
        <span class="text-silverblue flex items-center gap-1 text-[11px]">
          <svg class="w-3.5 h-3.5" fill="none" stroke="currentColor" viewBox="0 0 24 24" xmlns="http://www.w3.org/2000/svg">
            <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M12 15v2m-6 4h12a2 2 0 002-2v-6a2 2 0 00-2-2H6a2 2 0 00-2 2v6a2 2 0 002 2zm10-10V7a4 4 0 00-8 0v4h8z"></path>
          </svg>
          Terkunci
        </span>
      `;
    }

    // Ubah tag pembungkus menjadi tautan jika user sudah mendaftar kelas
    let itemTag = "div";
    let itemProps = `class="p-4 flex items-center justify-between transition-colors bg-white hover:bg-graybg/30"`;
    
    if (isEnrolled) {
      itemTag = "a";
      itemProps = `href="learn.html?courseId=${course.id}&moduleId=${mod.id}" class="p-4 flex items-center justify-between transition-colors bg-white hover:bg-graybg/50 group"`;
    }

    container.innerHTML += `
      <${itemTag} ${itemProps} style="opacity: 0;">
        <div class="flex items-center gap-4">
          <span class="w-8 h-8 rounded-full bg-brand/10 text-brand flex items-center justify-center text-sm font-bold flex-shrink-0 group-hover:bg-brand group-hover:text-white transition-colors">
            ${idx + 1}
          </span>
          <div>
            <h3 class="text-sm font-semibold text-nearblack group-hover:text-brand transition-colors">${mod.title}</h3>
            <p class="text-xs text-coolgray">Modul Pembelajaran</p>
          </div>
        </div>
        <div>
          ${badgeHtml}
        </div>
      </${itemTag}>
    `;
  });

  // Animasi staggered daftar silabus modul
  if (typeof Motion !== "undefined") {
    const { animate, stagger } = Motion;
    animate("#syllabus-list > a, #syllabus-list > div", { opacity: [0, 1], y: [12, 0] }, {
      duration: 0.5,
      delay: stagger(0.06),
      easing: "ease-out"
    });
  } else {
    document.querySelectorAll("#syllabus-list > a, #syllabus-list > div").forEach(el => {
      el.style.opacity = 1;
    });
  }
}

// Merender panel pendaftaran kelas berdasarkan status masuk mahasiswa
function renderEnrollmentCard(course, progress, currentUser) {
  const card = document.getElementById("enrollment-card");
  if (!card) return;

  card.innerHTML = "";

  if (!currentUser) {
    // Tampilan jika user belum masuk (guest)
    card.innerHTML = `
      <h3 class="text-base font-bold text-nearblack">Mulai Mengikuti Kelas</h3>
      <p class="text-xs text-coolgray leading-normal">
        Anda harus masuk menggunakan akun akademik mahasiswa untuk mendaftar kelas dan memantau kemajuan belajar Anda.
      </p>
      <div class="flex flex-col gap-2 pt-2">
        <a href="login.html" class="w-full text-center py-2.5 text-sm font-semibold border border-brand text-brand rounded-button hover:bg-brand/5 transition-custom">
          Masuk Akun
        </a>
        <a href="register.html" class="w-full text-center py-2.5 text-sm font-semibold bg-brand text-white rounded-button hover:bg-brand-dark transition-custom">
          Daftar Sekarang
        </a>
      </div>
    `;
  } else if (!progress.enrolled) {
    // Tampilan jika user sudah login tetapi belum terdaftar kelas
    card.innerHTML = `
      <h3 class="text-base font-bold text-nearblack">Daftarkan Kelas Semester</h3>
      <p class="text-xs text-coolgray leading-normal">
        Mata kuliah ini tersedia untuk semester Anda. Mendaftarlah sekarang untuk membuka kunci seluruh modul silabus dan mengakses kuis serta ujian.
      </p>
      <button id="enroll-btn" class="w-full py-2.5 text-sm font-semibold bg-brand text-white rounded-button hover:bg-brand-dark transition-custom mt-2">
        Daftar Kelas Ini
      </button>
    `;

    // Pasang tombol aksi pendaftaran kelas
    const enrollBtn = document.getElementById("enroll-btn");
    if (enrollBtn) {
      enrollBtn.addEventListener("click", () => {
        if (typeof Storage !== "undefined") {
          Storage.enrollInCourse(course.id);
          renderCourseDetail(course); // Render ulang status baru
        }
      });
    }
  } else {
    // Tampilan jika user sudah mendaftar kelas
    const totalModules = course.modules.length;
    const completedCount = progress.completedModules.length;
    const percentage = totalModules > 0 ? Math.round((completedCount / totalModules) * 100) : 0;

    let ctaHtml = "";
    if (percentage === 100) {
      ctaHtml = `
        <div class="bg-success/10 border border-success/20 text-success-dark text-xs p-3 rounded-input leading-normal mb-1">
          Selamat! Anda telah menyelesaikan seluruh modul materi untuk kelas ini. Silakan ikuti ujian akhir semester.
        </div>
        <a href="learn.html?courseId=${course.id}" class="w-full text-center py-2.5 text-sm font-semibold border border-brand text-brand rounded-button hover:bg-brand/5 transition-custom block">
          Belajar Ulang
        </a>
      `;
    } else {
      const nextModId = course.modules.find(m => !progress.completedModules.includes(m.id))?.id || course.modules[0].id;
      ctaHtml = `
        <a href="learn.html?courseId=${course.id}&moduleId=${nextModId}" class="w-full text-center py-2.5 text-sm font-semibold bg-brand text-white rounded-button hover:bg-brand-dark transition-custom block">
          Lanjutkan Belajar
        </a>
      `;
    }

    card.innerHTML = `
      <div class="flex items-center justify-between">
        <h3 class="text-base font-bold text-nearblack">Status Kelas Anda</h3>
        <span class="bg-success/16 text-success-dark text-[10px] font-semibold uppercase tracking-wider px-2 py-0.5 rounded-badge">
          Terdaftar
        </span>
      </div>
      
      <!-- Progress Bar status pengerjaan modul -->
      <div>
        <div class="flex justify-between items-center text-xs mb-1.5">
          <span class="text-coolgray font-medium">Progres Modul</span>
          <span class="text-brand font-semibold">${percentage}% (${completedCount}/${totalModules})</span>
        </div>
        <div class="w-full bg-[#9497a9]/16 h-1.5 rounded-full overflow-hidden">
          <div class="bg-brand h-full rounded-full transition-all duration-500" style="width: ${percentage}%"></div>
        </div>
      </div>
      
      <div class="pt-2">
        ${ctaHtml}
      </div>
    `;
  }
}
