// js/components/course-card.js

// Objek helper untuk merender kartu (card) mata kuliah secara dinamis
const CourseCard = {
  // Membuat string HTML untuk kartu mata kuliah
  createHTML(course) {
    const currentUser = typeof Storage !== "undefined" ? Storage.getCurrentUser() : null;
    let progressHtml = "";
    let buttonText = "Detail Kelas";
    let buttonHref = `course-detail.html?id=${course.id}`;

    // Cek apakah mahasiswa sudah mendaftar (enroll) kelas ini untuk merender progress bar
    if (currentUser && typeof Storage !== "undefined") {
      const progress = Storage.getCourseProgress(course.id);
      const totalModules = course.modules ? course.modules.length : 0;
      const completedCount = progress.completedModules ? progress.completedModules.length : 0;
      const percentage = totalModules > 0 ? Math.round((completedCount / totalModules) * 100) : 0;

      if (progress.enrolled) {
        buttonText = percentage === 100 ? "Lihat Progres" : (completedCount > 0 ? "Lanjutkan" : "Mulai Belajar");
        buttonHref = percentage === 100 ? `progress.html` : `learn.html?courseId=${course.id}`;
        
        progressHtml = `
          <div class="mt-4">
            <div class="flex justify-between items-center text-xs mb-1.5">
              <span class="text-coolgray font-medium">Progres Belajar</span>
              <span class="text-brand font-semibold">${percentage}% (${completedCount}/${totalModules})</span>
            </div>
            <div class="w-full bg-[#9497a9]/16 h-1.5 rounded-full overflow-hidden">
              <div class="bg-brand h-full rounded-full transition-all duration-500" style="width: ${percentage}%"></div>
            </div>
          </div>
        `;
      }
    }

    // Peta warna gradien latar belakang header kartu berdasarkan kategori mata kuliah
    const gradientColors = {
      "Pemrograman": "from-[#7132f5]/10 to-[#5741d8]/5",
      "Desain": "from-[#e53939]/10 to-[#7132f5]/5",
      "Basis Data": "from-[#149e61]/10 to-[#5741d8]/5",
      "Rekayasa": "from-[#5741d8]/15 to-[#5b1ecf]/5",
      "Jaringan": "from-[#5b1ecf]/10 to-[#7132f5]/5"
    };
    const gradient = gradientColors[course.category] || "from-brand/10 to-brand/5";

    return `
      <div class="bg-white border border-bordergray rounded-card p-4 transition-custom shadow-micro hover:shadow-subtle hover:-translate-y-0.5 flex flex-col justify-between h-full">
        <div>
          <!-- Header Visual Kartu -->
          <div class="w-full h-24 rounded-lg bg-gradient-to-br ${gradient} flex items-center justify-center mb-4 relative overflow-hidden">
            <span class="text-3xl font-extrabold text-brand/20 select-none uppercase tracking-widest">${course.category.substring(0, 3)}</span>
            <div class="absolute top-2 right-2">
              <span class="bg-[#686b82]/12 text-[#484b5e] text-[10px] font-semibold uppercase tracking-wider px-2 py-0.5 rounded-badge">
                ${course.category}
              </span>
            </div>
          </div>

          <!-- Deskripsi Kelas & Dosen Pengampu -->
          <div class="flex items-center justify-between gap-2 mb-1">
            <span class="text-xs text-silverblue font-medium">${course.semester}</span>
          </div>
          
          <h3 class="text-lg font-bold text-nearblack leading-tight mb-2 hover:text-brand transition-colors">
            <a href="course-detail.html?id=${course.id}">${course.title}</a>
          </h3>
          
          <div class="flex items-center gap-1.5 mb-2">
            <svg class="w-3.5 h-3.5 text-silverblue" fill="none" stroke="currentColor" viewBox="0 0 24 24" xmlns="http://www.w3.org/2000/svg">
              <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M16 7a4 4 0 11-8 0 4 4 0 018 0zM12 14a7 7 0 00-7 7h14a7 7 0 00-7-7z"></path>
            </svg>
            <span class="text-xs text-coolgray font-medium">${course.lecturer}</span>
          </div>
        </div>

        <!-- Tombol Aksi Kelas -->
        <div>
          ${progressHtml}
          
          <div class="mt-4 pt-3 border-t border-bordergray flex gap-2">
            <a href="course-detail.html?id=${course.id}" class="flex-1 text-center py-2 text-xs font-semibold rounded-button border border-bordergray text-nearblack hover:bg-graybg transition-custom">
              Detail Silabus
            </a>
            <a href="${buttonHref}" class="flex-1 text-center py-2 text-xs font-semibold rounded-button bg-brand/16 text-brand hover:bg-brand hover:text-white transition-custom">
              ${buttonText}
            </a>
          </div>
        </div>
      </div>
    `;
  },

  // Menyuntikkan kartu yang sudah dirender ke dalam container halaman
  render(course, container) {
    if (!container) return;
    container.innerHTML += this.createHTML(course);
  }
};
