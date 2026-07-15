// js/pages/exam.js

let examTimer = null;
let timeLeft = 0; // dalam detik
let currentQuestionIndex = 0;
let studentAnswers = []; // Menyimpan jawaban mahasiswa (null atau optIndex)
let currentExam = null;
let currentCourse = null;

document.addEventListener("DOMContentLoaded", () => {
  // 1. Proteksi Sesi: Tendang user jika belum login
  if (typeof Storage === "undefined" || !Storage.getCurrentUser()) {
    window.location.href = "login.html";
    return;
  }

  const urlParams = new URLSearchParams(window.location.search);
  const examId = urlParams.get("id");

  if (!examId) {
    window.location.href = "dashboard.html";
    return;
  }

  // Cari data ujian
  currentExam = exams.find(e => e.id === examId);
  if (!currentExam) {
    window.location.href = "dashboard.html";
    return;
  }

  // Cari data mata kuliah
  currentCourse = courses.find(c => c.id === currentExam.courseId);
  if (!currentCourse) {
    window.location.href = "dashboard.html";
    return;
  }

  // Pastikan mahasiswa terdaftar pada kelas mata kuliah terkait
  const progress = Storage.getCourseProgress(currentExam.courseId);
  if (!progress.enrolled) {
    window.location.href = "dashboard.html";
    return;
  }

  // Proteksi Ujian Ganda: Jangan ijinkan akses jika ujian sudah pernah dikerjakan
  const examResult = Storage.getExamResultForCourse(currentExam.courseId);
  if (examResult) {
    window.location.href = "progress.html";
    return;
  }

  // 2. Setup Elemen Judul Halaman Ujian
  const titleEl = document.getElementById("exam-title");
  const courseTitleEl = document.getElementById("exam-course-title");
  if (titleEl) titleEl.innerText = currentExam.title;
  if (courseTitleEl) courseTitleEl.innerText = `Mata Kuliah: ${currentCourse.title} (Dosen: ${currentCourse.lecturer})`;

  // 3. Inisialisasi Status Jawaban & Sisa Waktu
  studentAnswers = new Array(currentExam.questions.length).fill(null);
  timeLeft = currentExam.duration * 60; // ubah ke detik
  currentQuestionIndex = 0;

  // 4. Jalankan Hitung Mundur Timer Ujian
  startExamTimer();

  // 5. Render Soal Pertama & Grid Navigasi Soal
  renderActiveQuestion();
  renderNavigatorGrid();

  // 6. Tombol Aksi Pengiriman Hasil Jawaban Ujian
  const submitBtn = document.getElementById("submit-exam-btn");
  if (submitBtn) {
    submitBtn.addEventListener("click", () => {
      const unansweredCount = studentAnswers.filter(a => a === null).length;
      let confirmMsg = "Apakah Anda yakin ingin menyelesaikan ujian sekarang? Jawaban Anda akan langsung dikunci.";
      
      if (unansweredCount > 0) {
        confirmMsg = `Peringatan: Terdapat ${unansweredCount} soal yang belum Anda jawab. Apakah Anda tetap ingin menyelesaikan ujian?`;
      }

      if (confirm(confirmMsg)) {
        finishExam(false);
      }
    });
  }
});

// Mengatur hitung mundur detik demi detik sisa waktu ujian online
function startExamTimer() {
  if (examTimer) clearInterval(examTimer);

  const timerEl = document.getElementById("exam-timer");
  const timerChip = document.getElementById("exam-timer-chip");

  const updateTimerDisplay = () => {
    const minutes = Math.floor(timeLeft / 60).toString().padStart(2, '0');
    const seconds = (timeLeft % 60).toString().padStart(2, '0');
    if (timerEl) timerEl.innerText = `${minutes}:${seconds}`;

    // Tampilkan gaya mendesak/urgensi jika sisa waktu di bawah 5 menit
    if (timeLeft < 300) {
      if (timerChip) {
        timerChip.className = "bg-error/12 text-error-dark text-sm font-semibold rounded-full px-5 py-2.5 flex items-center gap-2 border border-error/20 select-none animate-urgent";
      }
    }
  };

  updateTimerDisplay();

  examTimer = setInterval(() => {
    timeLeft--;
    
    if (timeLeft <= 0) {
      clearInterval(examTimer);
      updateTimerDisplay();
      finishExam(true); // Kirim otomatis jika waktu habis
    } else {
      updateTimerDisplay();
    }
  }, 1000);
}

// Merender satu soal aktif berdasarkan indeks `currentQuestionIndex`
function renderActiveQuestion() {
  const container = document.getElementById("exam-question-card");
  if (!container || !currentExam) return;

  const question = currentExam.questions[currentQuestionIndex];
  const isFirst = currentQuestionIndex === 0;
  const isLast = currentQuestionIndex === currentExam.questions.length - 1;
  const selectedAnswer = studentAnswers[currentQuestionIndex];

  let optionsHtml = "";

  question.options.forEach((opt, optIdx) => {
    const optionId = `exam_opt_${optIdx}`;
    const isChecked = selectedAnswer === optIdx;

    optionsHtml += `
      <label for="${optionId}" 
        class="flex items-center justify-between border rounded-card p-4 transition-custom cursor-pointer ${
          isChecked
            ? "border-brand bg-brand/5"
            : "border-bordergray bg-white hover:border-brand hover:bg-graybg/30"
        }">
        <div class="flex items-center gap-3.5">
          <input type="radio" id="${optionId}" name="exam_question" value="${optIdx}" class="hidden" 
            ${isChecked ? "checked" : ""} onclick="answerExamQuestion(${optIdx})">
          <span class="w-5 h-5 rounded-full flex-shrink-0 flex items-center justify-center text-xs font-semibold select-none ${
            isChecked
              ? "bg-brand text-white border-brand"
              : "bg-white text-coolgray border border-bordergray"
          }">
            ${String.fromCharCode(65 + optIdx)}
          </span>
          <span class="text-sm font-medium text-nearblack">${opt}</span>
        </div>
      </label>
    `;
  });

  container.innerHTML = `
    <div class="flex justify-between items-center text-xs text-silverblue font-medium mb-4">
      <span>SOAL ${currentQuestionIndex + 1} DARI ${currentExam.questions.length}</span>
      <span class="bg-graybg px-2.5 py-1 rounded-badge text-nearblack">Pilihan Ganda</span>
    </div>

    <h2 class="text-base font-bold text-nearblack mb-6 leading-relaxed">
      ${question.question}
    </h2>

    <div class="grid grid-cols-1 gap-3 mb-6">
      ${optionsHtml}
    </div>

    <div class="flex justify-between items-center pt-4 border-t border-bordergray">
      <button id="prev-question-btn" ${isFirst ? "disabled" : ""} 
        class="px-4 py-2 text-xs font-semibold border border-bordergray text-nearblack rounded-button hover:bg-graybg transition-custom disabled:opacity-40 disabled:hover:bg-transparent disabled:cursor-not-allowed">
        &larr; Soal Sebelumnya
      </button>
      <button id="next-question-btn" 
        class="px-4 py-2 text-xs font-semibold bg-brand text-white rounded-button hover:bg-brand-dark transition-custom">
        ${isLast ? "Review Jawaban" : "Soal Berikutnya &rarr;"}
      </button>
    </div>
  `;

  // Bind Event Tombol Sebelumnya
  const prevBtn = document.getElementById("prev-question-btn");
  if (prevBtn && !isFirst) {
    prevBtn.onclick = () => {
      currentQuestionIndex--;
      renderActiveQuestion();
      renderNavigatorGrid();
    };
  }

  // Bind Event Tombol Selanjutnya
  const nextBtn = document.getElementById("next-question-btn");
  if (nextBtn) {
    nextBtn.onclick = () => {
      if (isLast) {
        alert("Anda berada di soal terakhir. Gunakan panel Navigasi Nomor Soal di bawah untuk me-review jawaban Anda, atau klik 'Kirim Jawaban' untuk mengakhiri.");
      } else {
        currentQuestionIndex++;
        renderActiveQuestion();
        renderNavigatorGrid();
      }
    };
  }

  // Animasi transisi transparan masuk dari Motion One
  if (typeof Motion !== "undefined") {
    const { animate } = Motion;
    animate(container, { opacity: [0.7, 1], y: [6, 0] }, { duration: 0.35, easing: "ease-out" });
  }
}

// Merender daftar grid nomor navigasi ujian (di bagian panel bawah)
function renderNavigatorGrid() {
  const container = document.getElementById("exam-numbers-grid");
  if (!container || !currentExam) return;

  container.innerHTML = "";

  currentExam.questions.forEach((_, idx) => {
    const isActive = idx === currentQuestionIndex;
    const isAnswered = studentAnswers[idx] !== null;

    let styleClass = "";
    if (isActive) {
      styleClass = "bg-brand text-white border-brand shadow-micro";
    } else if (isAnswered) {
      styleClass = "bg-brand/10 text-brand border border-brand/20";
    } else {
      styleClass = "bg-white text-nearblack border border-bordergray hover:bg-graybg/50";
    }

    container.innerHTML += `
      <button onclick="gotoExamQuestion(${idx})" 
        class="w-9 h-9 rounded-badge font-bold text-xs flex items-center justify-center transition-custom ${styleClass}">
        ${idx + 1}
      </button>
    `;
  });
}

// Global handler ketika tombol navigasi nomor soal kuis ditekan
window.gotoExamQuestion = (idx) => {
  currentQuestionIndex = idx;
  renderActiveQuestion();
  renderNavigatorGrid();
};

// Global handler saat salah satu opsi radio jawaban diklik mahasiswa
window.answerExamQuestion = (optionIdx) => {
  studentAnswers[currentQuestionIndex] = optionIdx;
  renderActiveQuestion();
  renderNavigatorGrid();
};

// Menghitung total skor hasil UAS, menyimpannya di storage, dan redirect ke halaman progres
function finishExam(isTimeOut) {
  if (examTimer) clearInterval(examTimer);

  let score = 0;
  currentExam.questions.forEach((q, idx) => {
    if (studentAnswers[idx] === q.answer) {
      score++;
    }
  });

  if (typeof Storage !== "undefined") {
    Storage.saveExamResult(currentExam.id, currentExam.courseId, score, currentExam.questions.length);
  }

  if (isTimeOut) {
    alert("Waktu ujian Anda telah habis! Jawaban ujian dikirimkan secara otomatis.");
  } else {
    alert("Jawaban ujian Anda berhasil dikirim! Silakan lihat hasil nilai Anda.");
  }

  window.location.href = "progress.html";
}
