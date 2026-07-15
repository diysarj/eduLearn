// js/pages/learn.js

document.addEventListener("DOMContentLoaded", () => {
  // 1. Proteksi Sesi: Tendang mahasiswa ke login jika belum diautentikasi
  if (typeof Storage === "undefined" || !Storage.getCurrentUser()) {
    window.location.href = "login.html";
    return;
  }

  const urlParams = new URLSearchParams(window.location.search);
  const courseId = urlParams.get("courseId");
  let moduleId = urlParams.get("moduleId");

  if (!courseId) {
    window.location.href = "dashboard.html";
    return;
  }

  const course = courses.find(c => c.id === courseId);
  if (!course) {
    window.location.href = "dashboard.html";
    return;
  }

  // Pastikan sudah terdaftar di kelas (enrollment)
  const progress = Storage.getCourseProgress(courseId);
  if (!progress.enrolled) {
    Storage.enrollInCourse(courseId);
  }

  // Jika parameter modul kosong, default ke modul pertama
  if (!moduleId && course.modules.length > 0) {
    moduleId = course.modules[0].id;
  }

  const currentModule = course.modules.find(m => m.id === moduleId);
  if (!currentModule) {
    window.location.href = `course-detail.html?id=${courseId}`;
    return;
  }

  // Setup tombol kembali ke detail silabus
  const backBtn = document.getElementById("back-to-course-btn");
  if (backBtn) backBtn.href = `course-detail.html?id=${courseId}`;

  const sidebarTitle = document.getElementById("sidebar-course-title");
  const sidebarLecturer = document.getElementById("sidebar-lecturer");
  if (sidebarTitle) sidebarTitle.innerText = course.title;
  if (sidebarLecturer) sidebarLecturer.innerText = course.lecturer;

  // 2. Render daftar modul di sidebar samping
  renderSidebarModules(course, moduleId);

  // 3. Render isi teks materi modul saat ini
  renderModuleContent(course, currentModule);

  // 4. Setup simulator pemutar video materi pembelajaran
  setupVideoSimulator(currentModule.title);
});

// Merender item sidebar modul lengkap dengan tanda centang sukses (completed checkmarks)
function renderSidebarModules(course, activeModId) {
  const container = document.getElementById("sidebar-modules-list");
  if (!container) return;

  container.innerHTML = "";
  const progress = Storage.getCourseProgress(course.id);

  course.modules.forEach((mod, idx) => {
    const isCompleted = progress.completedModules.includes(mod.id);
    const isActive = mod.id === activeModId;

    let checkIcon = "";
    if (isCompleted) {
      checkIcon = `
        <svg class="w-4 h-4 text-success flex-shrink-0" fill="none" stroke="currentColor" viewBox="0 0 24 24" xmlns="http://www.w3.org/2000/svg">
          <path stroke-linecap="round" stroke-linejoin="round" stroke-width="3" d="M5 13l4 4L19 7"></path>
        </svg>
      `;
    } else {
      checkIcon = `
        <div class="w-4 h-4 rounded border border-bordergray flex-shrink-0 bg-white"></div>
      `;
    }

    container.innerHTML += `
      <a href="learn.html?courseId=${course.id}&moduleId=${mod.id}" 
        class="flex items-center justify-between p-3.5 rounded-lg text-xs font-medium transition-all duration-200 ${
          isActive
            ? "bg-brand/10 text-brand border border-brand/20"
            : "text-nearblack hover:bg-graybg border border-transparent"
        }">
        <div class="flex items-center gap-3">
          <span class="font-bold text-coolgray/60">${idx + 1}.</span>
          <span class="truncate max-w-[170px]">${mod.title}</span>
        </div>
        ${checkIcon}
      </a>
    `;
  });
}

// Merender konten HTML materi dan memasang fungsi tombol navigasi (Sebelumnya, Tandai Selesai, Selanjutnya)
function renderModuleContent(course, module) {
  const contentEl = document.getElementById("material-content");
  if (contentEl) {
    contentEl.innerHTML = module.content;
  }

  const currentIndex = course.modules.findIndex(m => m.id === module.id);
  const prevBtn = document.getElementById("prev-module-btn");
  const nextBtn = document.getElementById("next-module-btn");
  const markCompleteBtn = document.getElementById("mark-complete-btn");
  const markCompleteText = document.getElementById("mark-complete-text");

  // Tombol navigasi sebelumnya
  if (prevBtn) {
    if (currentIndex > 0) {
      prevBtn.disabled = false;
      prevBtn.onclick = () => {
        const prevMod = course.modules[currentIndex - 1];
        window.location.href = `learn.html?courseId=${course.id}&moduleId=${prevMod.id}`;
      };
    } else {
      prevBtn.disabled = true;
    }
  }

  // Tombol Tandai Selesai
  const progress = Storage.getCourseProgress(course.id);
  const isCompleted = progress.completedModules.includes(module.id);

  if (markCompleteBtn && markCompleteText) {
    if (isCompleted) {
      markCompleteBtn.className = "flex-1 sm:flex-none px-6 py-2.5 text-xs font-semibold bg-success text-white rounded-button transition-custom flex items-center justify-center gap-1.5";
      markCompleteText.innerText = "Selesai Dibaca";
      markCompleteBtn.disabled = true;
    } else {
      markCompleteBtn.className = "flex-1 sm:flex-none px-6 py-2.5 text-xs font-semibold bg-success/16 text-success-dark rounded-button hover:bg-success hover:text-white transition-custom flex items-center justify-center gap-1.5";
      markCompleteText.innerText = "Tandai Selesai";
      markCompleteBtn.disabled = false;
      markCompleteBtn.onclick = () => {
        Storage.markModuleComplete(course.id, module.id);
        
        markCompleteBtn.className = "flex-1 sm:flex-none px-6 py-2.5 text-xs font-semibold bg-success text-white rounded-button transition-custom flex items-center justify-center gap-1.5";
        markCompleteText.innerText = "Selesai Dibaca";
        markCompleteBtn.disabled = true;

        renderSidebarModules(course, module.id);

        // Jika modul terakhir selesai dibaca, tampilkan banner kuis evaluasi
        if (currentIndex === course.modules.length - 1) {
          showQuizPrompt(course, module.id);
        }
      };
    }
  }

  // Tombol navigasi berikutnya atau evaluasi kuis jika sudah di modul terakhir
  if (nextBtn) {
    if (currentIndex < course.modules.length - 1) {
      nextBtn.innerHTML = `Modul Berikutnya &rarr;`;
      nextBtn.className = "flex-1 sm:flex-none px-5 py-2.5 text-xs font-semibold bg-brand text-white rounded-button hover:bg-brand-dark transition-custom";
      nextBtn.onclick = () => {
        const nextMod = course.modules[currentIndex + 1];
        window.location.href = `learn.html?courseId=${course.id}&moduleId=${nextMod.id}`;
      };
    } else {
      nextBtn.innerHTML = `Kerjakan Kuis Modul`;
      nextBtn.className = "flex-1 sm:flex-none px-5 py-2.5 text-xs font-semibold bg-brand text-white rounded-button hover:bg-brand-dark transition-custom animate-urgent";
      nextBtn.onclick = () => {
        window.location.href = `quiz.html?courseId=${course.id}&moduleId=${module.id}`;
      };
    }
  }
}

// Menampilkan banner penawaran kuis evaluasi di atas materi
function showQuizPrompt(course, moduleId) {
  const alertContainer = document.createElement("div");
  alertContainer.className = "bg-brand/10 border border-brand/20 text-brand p-4 rounded-card text-xs flex justify-between items-center mb-6 animate-fade-in";
  alertContainer.innerHTML = `
    <div>
      <span class="font-bold">Selamat!</span> Anda telah membaca modul terakhir kelas ini.
      <p class="text-coolgray mt-0.5 font-normal">Silakan evaluasi materi dengan mengerjakan kuis modul.</p>
    </div>
    <a href="quiz.html?courseId=${course.id}&moduleId=${moduleId}" class="px-3.5 py-1.5 bg-brand text-white rounded-button font-semibold hover:bg-brand-dark transition-custom">
      Mulai Kuis
    </a>
  `;

  const mainArea = document.getElementById("material-content");
  if (mainArea && mainArea.parentNode) {
    mainArea.parentNode.insertBefore(alertContainer, mainArea);
  }
}

// Data simulasi pemutar video materi pembelajaran
let videoInterval = null;
let playTime = 175; // Detik awal simulasi (2:55)
const totalVideoDuration = 525; // 8:45 dalam detik

// Fungsi untuk memasang event click dan interval pemutar video
function setupVideoSimulator(moduleTitle) {
  const playBtn = document.getElementById("video-play-btn");
  const pauseBtn = document.getElementById("video-pause-btn");
  const closeBtn = document.getElementById("video-close-btn");
  
  const overlay = document.getElementById("video-overlay");
  const screen = document.getElementById("video-screen");
  
  const titleLabel = document.getElementById("video-title-label");
  const progressFill = document.getElementById("video-progress-fill");
  const timeIndicator = document.getElementById("video-time-indicator");
  const spinner = document.getElementById("video-spinner");

  if (titleLabel) titleLabel.innerText = moduleTitle;

  if (playBtn) {
    playBtn.addEventListener("click", () => {
      overlay.classList.add("hidden");
      screen.classList.remove("hidden");
      startVideoSimulation();
    });
  }

  if (pauseBtn) {
    pauseBtn.addEventListener("click", () => {
      if (videoInterval) {
        clearInterval(videoInterval);
        videoInterval = null;
        pauseBtn.innerHTML = `
          <svg class="w-4 h-4 fill-current" viewBox="0 0 24 24">
            <path d="M8 5v14l11-7z"></path>
          </svg>
        `;
      } else {
        startVideoSimulation();
        pauseBtn.innerHTML = `
          <svg class="w-4 h-4 fill-current" viewBox="0 0 24 24">
            <path d="M6 19h4V5H6v14zm8-14v14h4V5h-4z"></path>
          </svg>
        `;
      }
    });
  }

  if (closeBtn) {
    closeBtn.addEventListener("click", () => {
      clearInterval(videoInterval);
      videoInterval = null;
      screen.classList.add("hidden");
      overlay.classList.remove("hidden");
      playTime = 175;
    });
  }

  // Interval detak video berjalan
  function startVideoSimulation() {
    if (spinner) spinner.classList.add("hidden");
    
    if (videoInterval) clearInterval(videoInterval);
    
    videoInterval = setInterval(() => {
      playTime++;
      if (playTime >= totalVideoDuration) {
        playTime = 0; // loop ulang
      }

      const percent = (playTime / totalVideoDuration) * 100;
      if (progressFill) progressFill.style.width = `${percent}%`;

      const formatTime = (secs) => {
        const m = Math.floor(secs / 60).toString().padStart(2, '0');
        const s = (secs % 60).toString().padStart(2, '0');
        return `${m}:${s}`;
      };

      if (timeIndicator) {
        timeIndicator.innerText = `${formatTime(playTime)} / ${formatTime(totalVideoDuration)}`;
      }
    }, 1000);
  }
}
