// js/pages/progress.js

document.addEventListener("DOMContentLoaded", () => {
  // 1. Proteksi Sesi: Tendang user jika belum login
  if (typeof Storage === "undefined" || !Storage.getCurrentUser()) {
    window.location.href = "login.html";
    return;
  }

  // 2. Muat Panel Statistik Ringkasan Progres Nilai & IPK
  loadProgressStats();

  // 3. Muat Detail Progres Modul Kelas dan UAS
  loadCourseProgressDetails();

  // 4. Muat Transkrip Riwayat Nilai Gabungan
  loadGradebook();

  // 5. Jalankan Animasi Masuk Transparan Motion One
  if (typeof Motion !== "undefined") {
    const { animate, stagger } = Motion;
    animate("#progress-header", { opacity: [0, 1], y: [16, 0] }, { duration: 0.6, easing: "ease-out" });
    animate(".stat-card", { opacity: [0, 1], y: [20, 0] }, { duration: 0.5, delay: stagger(0.1), easing: "ease-out" });
  } else {
    const head = document.getElementById("progress-header");
    const statCards = document.querySelectorAll(".stat-card");
    if (head) head.classList.remove("opacity-0");
    statCards.forEach(c => c.classList.remove("opacity-0"));
  }
});

// Menghitung & menganimasikan nilai IPK Kumulatif serta jumlah kuis/ujian selesai
function loadProgressStats() {
  const quizzes = Storage.getQuizScores();
  const exams = Storage.getExamResults();

  const totalQuizzes = quizzes.length;
  const totalExams = exams.length;

  // Hitung rata-rata persentase nilai gabungan kuis dan UAS
  let totalPercentage = 0;
  let gradeCount = 0;

  quizzes.forEach(q => {
    totalPercentage += q.percentage;
    gradeCount++;
  });

  exams.forEach(e => {
    totalPercentage += e.percentage;
    gradeCount++;
  });

  const averagePercentage = gradeCount > 0 ? (totalPercentage / gradeCount) : 0;
  const gpa = calculateGPA(averagePercentage);

  const gpaEl = document.getElementById("overall-gpa");
  const quizCountEl = document.getElementById("total-quizzes-completed");
  const examCountEl = document.getElementById("total-exams-completed");

  // Jalankan animasi hitung angka bergulir (count-up)
  if (typeof Motion !== "undefined") {
    const { animate } = Motion;

    if (gpaEl) {
      animate(0, gpa, {
        duration: 0.8,
        onUpdate: latest => {
          gpaEl.innerText = latest.toFixed(2);
        }
      });
    }

    if (quizCountEl) {
      animate(0, totalQuizzes, {
        duration: 0.8,
        onUpdate: latest => {
          quizCountEl.innerText = Math.round(latest);
        }
      });
    }

    if (examCountEl) {
      animate(0, totalExams, {
        duration: 0.8,
        onUpdate: latest => {
          examCountEl.innerText = Math.round(latest);
        }
      });
    }
  } else {
    if (gpaEl) gpaEl.innerText = gpa.toFixed(2);
    if (quizCountEl) quizCountEl.innerText = totalQuizzes;
    if (examCountEl) examCountEl.innerText = totalExams;
  }
}

// Konversi nilai persen ke angka IPK skala 4.0
function calculateGPA(percentage) {
  if (percentage >= 85) return 4.0;
  if (percentage >= 80) return 3.7;
  if (percentage >= 75) return 3.3;
  if (percentage >= 70) return 3.0;
  if (percentage >= 65) return 2.7;
  if (percentage >= 60) return 2.3;
  if (percentage >= 55) return 2.0;
  if (percentage >= 40) return 1.0;
  return 0.0;
}

// Konversi nilai persen ke lencana huruf mutu (A, B, C, D, E)
function getGradeLetter(percentage) {
  if (percentage >= 85) return { letter: "A", style: "bg-success/16 text-success-dark border border-success/20" };
  if (percentage >= 70) return { letter: "B", style: "bg-success/16 text-success-dark border border-success/20" };
  if (percentage >= 55) return { letter: "C", style: "bg-[#686b82]/12 text-[#484b5e] border border-bordergray" };
  if (percentage >= 40) return { letter: "D", style: "bg-error/12 text-error-dark border border-error/20" };
  return { letter: "E", style: "bg-error/12 text-error-dark border border-error/20" };
}

// Merender detail kemajuan belajar (persentase modul, kuis modul, status UAS) per kelas terdaftar
function loadCourseProgressDetails() {
  const container = document.getElementById("course-progress-list");
  const noProgressNotice = document.getElementById("no-progress-notice");
  if (!container) return;

  container.innerHTML = "";

  // Saring hanya kelas yang diikuti mahasiswa
  const enrolledCourses = courses.filter(course => {
    const progress = Storage.getCourseProgress(course.id);
    return progress.enrolled;
  });

  if (enrolledCourses.length === 0) {
    if (noProgressNotice) noProgressNotice.classList.remove("hidden");
    return;
  }

  if (noProgressNotice) noProgressNotice.classList.add("hidden");

  enrolledCourses.forEach(course => {
    const progress = Storage.getCourseProgress(course.id);
    const totalModules = course.modules.length;
    const completedCount = progress.completedModules.length;
    const percentage = totalModules > 0 ? Math.round((completedCount / totalModules) * 100) : 0;

    // Cek Status Kelulusan/Riwayat Ujian Akhir Semester
    const examResult = Storage.getExamResultForCourse(course.id);
    let uasStatusHtml = "";
    
    if (examResult) {
      uasStatusHtml = `
        <span class="bg-success/16 text-success-dark text-xs px-2.5 py-1 rounded-badge font-semibold">
          UAS Selesai (${examResult.percentage}%)
        </span>
      `;
    } else {
      const examData = typeof exams !== "undefined" ? exams.find(e => e.courseId === course.id) : null;
      if (examData) {
        uasStatusHtml = `
          <a href="exam.html?id=${examData.id}" class="bg-brand/16 text-brand hover:bg-brand hover:text-white transition-custom text-xs px-2.5 py-1 rounded-badge font-semibold">
            Ikuti UAS
          </a>
        `;
      } else {
        uasStatusHtml = `
          <span class="bg-[#686b82]/12 text-[#484b5e] text-xs px-2.5 py-1 rounded-badge font-medium">
            UAS Belum Terjadwal
          </span>
        `;
      }
    }

    // List daftar nilai kuis per modul
    let quizzesProgressHtml = "";
    course.modules.forEach((mod, idx) => {
      const quizScore = Storage.getQuizScoreForModule(course.id, mod.id);
      let quizIndicator = "";
      if (quizScore) {
        quizIndicator = `<span class="text-success-dark font-semibold">${quizScore.percentage}%</span>`;
      } else {
        quizIndicator = `<span class="text-silverblue font-medium">Belum Dikerjakan</span>`;
      }

      quizzesProgressHtml += `
        <div class="flex justify-between items-center text-xs py-1 border-b border-bordergray/50 last:border-b-0">
          <span class="text-coolgray">Modul ${idx + 1}: ${mod.title}</span>
          ${quizIndicator}
        </div>
      `;
    });

    container.innerHTML += `
      <div class="bg-white border border-bordergray rounded-card p-5 shadow-micro flex flex-col justify-between" style="opacity: 0;">
        <div>
          <div class="flex justify-between items-start gap-2 mb-2">
            <div>
              <span class="bg-[#686b82]/12 text-[#484b5e] text-[10px] font-semibold uppercase tracking-wider px-2 py-0.5 rounded-badge mb-1 inline-block">
                ${course.category}
              </span>
              <h3 class="text-base font-bold text-nearblack">${course.title}</h3>
            </div>
            <span class="text-xs text-silverblue font-medium">${course.semester}</span>
          </div>

          <div class="mb-4">
            <div class="flex justify-between items-center text-xs mb-1">
              <span class="text-coolgray font-medium">Progres Modul</span>
              <span class="text-brand font-semibold">${percentage}% (${completedCount}/${totalModules})</span>
            </div>
            <div class="w-full bg-[#9497a9]/16 h-1 rounded-full overflow-hidden">
              <div class="bg-brand h-full rounded-full w-[${percentage}%]" style="width: ${percentage}%"></div>
            </div>
          </div>

          <div class="bg-graybg rounded-input p-3 border border-bordergray mb-4">
            <span class="text-[10px] font-bold text-silverblue uppercase tracking-wider block mb-2">Evaluasi Kuis Modul</span>
            <div class="space-y-1.5">
              ${quizzesProgressHtml}
            </div>
          </div>
        </div>

        <div class="flex justify-between items-center pt-3 border-t border-bordergray">
          <span class="text-xs text-coolgray font-medium">Ujian Akhir Semester:</span>
          ${uasStatusHtml}
        </div>
      </div>
    `;
  });

  // Animasi transisi staggered detail kartu kelas
  if (typeof Motion !== "undefined") {
    const { animate, stagger } = Motion;
    animate("#course-progress-list > div", { opacity: [0, 1], y: [20, 0] }, {
      duration: 0.5,
      delay: stagger(0.08),
      easing: "ease-out"
    });
  } else {
    document.querySelectorAll("#course-progress-list > div").forEach(el => el.style.opacity = 1);
  }
}

// Merender tabel riwayat nilai lengkap (kombinasi kuis & UAS) diurutkan secara kronologis
function loadGradebook() {
  const tbody = document.getElementById("gradebook-tbody");
  const emptyRow = document.getElementById("empty-gradebook-row");
  if (!tbody) return;

  const quizzes = Storage.getQuizScores();
  const exams = Storage.getExamResults();

  const entries = [];

  // Peta data riwayat kuis
  quizzes.forEach(q => {
    const course = courses.find(c => c.id === q.courseId);
    const module = course ? course.modules.find(m => m.id === q.moduleId) : null;
    entries.push({
      date: q.date,
      type: "Kuis",
      typeName: `Kuis: ${module ? module.title : "Modul"}`,
      courseTitle: course ? course.title : "Mata Kuliah",
      rawScore: `${q.score} / ${q.totalQuestions}`,
      percentage: q.percentage
    });
  });

  // Peta data riwayat ujian akhir semester
  exams.forEach(e => {
    const course = courses.find(c => c.id === e.courseId);
    entries.push({
      date: e.date,
      type: "Ujian",
      typeName: "Ujian Akhir Semester (UAS)",
      courseTitle: course ? course.title : "Mata Kuliah",
      rawScore: `${e.score} / ${e.totalQuestions}`,
      percentage: e.percentage
    });
  });

  if (entries.length === 0) {
    if (emptyRow) emptyRow.classList.remove("hidden");
    return;
  }

  if (emptyRow) emptyRow.remove();

  // Urutkan riwayat nilai berdasarkan tanggal terbaru
  entries.sort((a, b) => new Date(b.date) - new Date(a.date));

  entries.forEach(entry => {
    const formattedDate = new Date(entry.date).toLocaleDateString("id-ID", {
      day: "numeric",
      month: "long",
      year: "numeric"
    });

    const typeBadgeClass = entry.type === "Ujian" 
      ? "bg-brand/10 text-brand border border-brand/20" 
      : "bg-[#686b82]/12 text-[#484b5e] border border-bordergray";

    const grade = getGradeLetter(entry.percentage);

    tbody.innerHTML += `
      <tr class="hover:bg-graybg/30 transition-colors" style="opacity: 0;">
        <td class="p-4 text-coolgray whitespace-nowrap">${formattedDate}</td>
        <td class="p-4">
          <span class="px-2 py-0.5 rounded-badge text-[10px] font-semibold uppercase tracking-wider ${typeBadgeClass}">
            ${entry.type}
          </span>
          <span class="block text-nearblack font-semibold mt-1 text-xs truncate max-w-[180px]">${entry.typeName}</span>
        </td>
        <td class="p-4 font-medium text-coolgray">${entry.courseTitle}</td>
        <td class="p-4 font-mono font-semibold text-nearblack">${entry.rawScore}</td>
        <td class="p-4 font-semibold text-nearblack">${entry.percentage}%</td>
        <td class="p-4">
          <span class="px-2.5 py-0.5 rounded-badge text-[10px] font-bold ${grade.style}">
            ${grade.letter}
          </span>
        </td>
      </tr>
    `;
  });

  // Animasi staggered baris tabel transkrip nilai
  if (typeof Motion !== "undefined") {
    const { animate, stagger } = Motion;
    animate("#gradebook-tbody > tr", { opacity: [0, 1], x: [-12, 0] }, {
      duration: 0.4,
      delay: stagger(0.04),
      easing: "ease-out"
    });
  } else {
    document.querySelectorAll("#gradebook-tbody > tr").forEach(el => el.style.opacity = 1);
  }
}
