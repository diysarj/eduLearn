// js/pages/dashboard.js

document.addEventListener("DOMContentLoaded", () => {
  // 1. Proteksi Sesi: Jika user belum login, lempar ke halaman login
  if (typeof Storage === "undefined" || !Storage.getCurrentUser()) {
    window.location.href = "login.html";
    return;
  }

  const currentUser = Storage.getCurrentUser();
  
  // Setel ucapan selamat datang untuk mahasiswa yang masuk
  const greetingEl = document.getElementById("user-greeting");
  if (greetingEl) {
    greetingEl.innerText = `Halo, ${currentUser.name}!`;
  }

  // 2. Muat ringkasan panel statistik progres belajar
  loadStats();

  // 3. Muat daftar mata kuliah aktif yang diikuti mahasiswa
  loadActiveCourses();

  // 4. Muat daftar jadwal Ujian Akhir Semester (UAS) online
  loadExams();

  // 5. Jalankan animasi masuk Motion One jika pustaka dimuat
  if (typeof Motion !== "undefined") {
    const { animate, stagger } = Motion;
    animate("#dashboard-header", { opacity: [0, 1], y: [16, 0] }, { duration: 0.6, easing: "ease-out" });
    animate(".stat-card", { opacity: [0, 1], y: [20, 0] }, { duration: 0.5, delay: stagger(0.1), easing: "ease-out" });
    animate("#dashboard-main-section", { opacity: [0, 1] }, { duration: 0.7, delay: 0.35, easing: "ease-out" });
  } else {
    // Fallback jika pustaka Motion One gagal terunduh
    const head = document.getElementById("dashboard-header");
    const mainSec = document.getElementById("dashboard-main-section");
    const statCards = document.querySelectorAll(".stat-card");
    if (head) head.classList.remove("opacity-0");
    if (mainSec) mainSec.classList.remove("opacity-0");
    statCards.forEach(c => c.classList.remove("opacity-0"));
  }
});

// Mengkalkulasi dan merender statistik kelas aktif, modul selesai, & rata-rata nilai
function loadStats() {
  const progressData = Storage.getAllProgress();
  const quizScores = Storage.getQuizScores();
  const examResults = Storage.getExamResults();

  // Hitung jumlah kelas yang diikuti & total modul yang selesai dibaca
  let enrolledCount = 0;
  let totalModulesCompleted = 0;
  for (const cid in progressData) {
    if (progressData[cid].enrolled) {
      enrolledCount++;
      totalModulesCompleted += progressData[cid].completedModules ? progressData[cid].completedModules.length : 0;
    }
  }

  // Hitung rata-rata nilai gabungan kuis dan UAS
  let totalPercentage = 0;
  let scoreCount = 0;

  quizScores.forEach(q => {
    totalPercentage += q.percentage;
    scoreCount++;
  });

  examResults.forEach(e => {
    totalPercentage += e.percentage;
    scoreCount++;
  });

  const averagePercentage = scoreCount > 0 ? Math.round(totalPercentage / scoreCount) : null;

  const activeCoursesEl = document.getElementById("stat-active-courses");
  const completedModulesEl = document.getElementById("stat-completed-modules");
  const avgScoreEl = document.getElementById("stat-average-score");

  // Animate nilai angka statistik (count-up)
  if (typeof Motion !== "undefined") {
    const { animate } = Motion;
    
    if (activeCoursesEl) {
      animate(0, enrolledCount, {
        duration: 0.8,
        onUpdate: latest => {
          activeCoursesEl.innerText = Math.round(latest);
        }
      });
    }

    if (completedModulesEl) {
      animate(0, totalModulesCompleted, {
        duration: 0.8,
        onUpdate: latest => {
          completedModulesEl.innerText = Math.round(latest);
        }
      });
    }

    if (avgScoreEl) {
      if (averagePercentage !== null) {
        animate(0, averagePercentage, {
          duration: 0.8,
          onUpdate: latest => {
            avgScoreEl.innerText = `${Math.round(latest)}%`;
          }
        });
      } else {
        avgScoreEl.innerText = "-";
      }
    }
  } else {
    if (activeCoursesEl) activeCoursesEl.innerText = enrolledCount;
    if (completedModulesEl) completedModulesEl.innerText = totalModulesCompleted;
    if (avgScoreEl) {
      avgScoreEl.innerText = averagePercentage !== null ? `${averagePercentage}%` : "-";
    }
  }
}

// Merender daftar kartu kelas aktif yang didaftarkan mahasiswa
function loadActiveCourses() {
  const container = document.getElementById("active-courses-list");
  const noCoursesNotice = document.getElementById("no-courses-notice");
  if (!container) return;

  const enrolledCourses = courses.filter(course => {
    const progress = Storage.getCourseProgress(course.id);
    return progress.enrolled;
  });

  if (enrolledCourses.length > 0) {
    if (noCoursesNotice) noCoursesNotice.remove();
    
    enrolledCourses.forEach(course => {
      CourseCard.render(course, container);
    });
  }
}

// Merender daftar ujian UAS online berdasarkan kelas yang diambil mahasiswa
function loadExams() {
  const container = document.getElementById("exams-list");
  if (!container) return;

  const enrolledCourses = courses.filter(course => {
    const progress = Storage.getCourseProgress(course.id);
    return progress.enrolled;
  });

  if (enrolledCourses.length === 0) {
    container.innerHTML = `
      <div class="p-4 bg-graybg rounded-card text-center text-xs text-coolgray border border-bordergray border-dashed">
        Daftar mata kuliah terlebih dahulu untuk melihat jadwal Ujian Akhir Semester.
      </div>
    `;
    return;
  }

  let htmlContent = "";

  enrolledCourses.forEach(course => {
    const exam = exams.find(ex => ex.courseId === course.id);
    if (!exam) return;

    const examResult = Storage.getExamResultForCourse(course.id);

    if (examResult) {
      // Tampilan jika ujian UAS sudah disubmit (Selesai)
      htmlContent += `
        <div class="p-4 bg-graybg rounded-card border border-bordergray flex flex-col justify-between">
          <div>
            <div class="flex items-center justify-between mb-1.5">
              <span class="bg-success/16 text-success-dark text-[10px] font-semibold uppercase tracking-wider px-2 py-0.5 rounded-badge">
                Selesai
              </span>
              <span class="text-xs text-silverblue font-medium">${new Date(examResult.date).toLocaleDateString("id-ID")}</span>
            </div>
            <h3 class="text-sm font-bold text-nearblack mb-1">${exam.title}</h3>
            <p class="text-xs text-coolgray mb-3">${course.title}</p>
          </div>
          <div class="flex items-center justify-between bg-white px-3.5 py-2.5 rounded-input border border-bordergray shadow-micro">
            <span class="text-xs text-coolgray font-medium">Nilai Akhir:</span>
            <span class="text-base font-bold text-success-dark">${examResult.percentage}% (${examResult.score}/${examResult.totalQuestions})</span>
          </div>
        </div>
      `;
    } else {
      // Tampilan jika ujian UAS belum dikerjakan (Ikuti Ujian)
      htmlContent += `
        <div class="p-4 bg-white border border-brand/50 rounded-card shadow-micro hover:shadow-subtle transition-custom flex flex-col justify-between">
          <div>
            <div class="flex items-center justify-between mb-1.5">
              <span class="bg-brand/10 text-brand text-[10px] font-semibold uppercase tracking-wider px-2 py-0.5 rounded-badge">
                Jadwal Aktif
              </span>
              <span class="text-xs text-brand font-semibold flex items-center gap-1">
                <svg class="w-3.5 h-3.5" fill="none" stroke="currentColor" viewBox="0 0 24 24" xmlns="http://www.w3.org/2000/svg">
                  <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M12 8v4l3 3m6-3a9 9 0 11-18 0 9 9 0 0118 0z"></path>
                </svg>
                ${exam.duration} Menit
              </span>
            </div>
            <h3 class="text-sm font-bold text-nearblack mb-1">${exam.title}</h3>
            <p class="text-xs text-coolgray mb-4">${course.title}</p>
          </div>
          <a href="exam.html?id=${exam.id}" class="w-full text-center py-2 text-xs font-semibold rounded-button bg-brand text-white hover:bg-brand-dark transition-custom block">
            Ikuti Ujian Online
          </a>
        </div>
      `;
    }
  });

  if (htmlContent === "") {
    container.innerHTML = `
      <div class="p-4 bg-graybg rounded-card text-center text-xs text-coolgray">
        Tidak ada jadwal ujian untuk kelas Anda saat ini.
      </div>
    `;
  } else {
    container.innerHTML = htmlContent;
  }
}
