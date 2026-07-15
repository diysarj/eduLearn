// js/pages/quiz.js

document.addEventListener("DOMContentLoaded", () => {
  // 1. Proteksi Sesi: Tendang user jika belum login
  if (typeof Storage === "undefined" || !Storage.getCurrentUser()) {
    window.location.href = "login.html";
    return;
  }

  const urlParams = new URLSearchParams(window.location.search);
  const courseId = urlParams.get("courseId");
  const moduleId = urlParams.get("moduleId");

  if (!courseId || !moduleId) {
    window.location.href = "dashboard.html";
    return;
  }

  // Cari data kuis yang cocok di quizzes.js
  const course = courses.find(c => c.id === courseId);
  const module = course ? course.modules.find(m => m.id === moduleId) : null;
  const questionsKey = `${courseId}-${moduleId}`;
  const quizQuestions = quizzes[questionsKey];

  if (!course || !module || !quizQuestions) {
    window.location.href = courseId ? `course-detail.html?id=${courseId}` : "dashboard.html";
    return;
  }

  // 2. Setup Teks Judul Kuis
  const returnLink = document.getElementById("return-classroom-link");
  if (returnLink) returnLink.href = `learn.html?courseId=${courseId}&moduleId=${moduleId}`;

  const titleEl = document.getElementById("quiz-title");
  const subtitleEl = document.getElementById("quiz-subtitle");
  
  if (titleEl) titleEl.innerText = `Kuis: ${module.title}`;
  if (subtitleEl) subtitleEl.innerText = `Mata Kuliah: ${course.title} (Dosen: ${course.lecturer})`;

  // 3. Render daftar pertanyaan kuis ke DOM
  renderQuestions(quizQuestions);

  // 4. Proses Submit Form Evaluasi Kuis
  const form = document.getElementById("quiz-form");
  const submitBtn = document.getElementById("submit-quiz-btn");
  const retryBtn = document.getElementById("retry-quiz-btn");
  const scorePanel = document.getElementById("score-panel");

  if (form) {
    form.addEventListener("submit", (e) => {
      e.preventDefault();
      
      const answers = {};
      let allAnswered = true;

      // Cek apakah mahasiswa telah mengisi semua soal
      quizQuestions.forEach((q, idx) => {
        const checkedInput = form.querySelector(`input[name="q_${idx}"]:checked`);
        if (!checkedInput) {
          allAnswered = false;
        } else {
          answers[idx] = parseInt(checkedInput.value);
        }
      });

      if (!allAnswered) {
        alert("Harap jawab semua soal kuis terlebih dahulu!");
        return;
      }

      // Hitung skor kuis dan beri warna hijau/merah pada pilihan jawaban
      let score = 0;
      quizQuestions.forEach((q, idx) => {
        const selected = answers[idx];
        const optionCards = document.querySelectorAll(`.option-card-q_${idx}`);
        
        const inputs = document.querySelectorAll(`input[name="q_${idx}"]`);
        inputs.forEach(i => i.disabled = true); // Kunci semua radio button

        optionCards.forEach((card, optIdx) => {
          card.classList.remove("border-brand", "bg-brand/5");
          
          if (optIdx === q.answer) {
            // Beri warna hijau untuk jawaban yang benar
            card.classList.add("bg-success/16", "border-success", "text-success-dark");
            const indicator = card.querySelector(".indicator");
            if (indicator) {
              indicator.innerHTML = `<span class="text-success font-bold flex items-center justify-center">✓</span>`;
            }
          } else if (selected === optIdx) {
            // Beri warna merah untuk jawaban salah pilihan mahasiswa
            card.classList.add("bg-error/12", "border-error", "text-error-dark");
            const indicator = card.querySelector(".indicator");
            if (indicator) {
              indicator.innerHTML = `<span class="text-error font-bold flex items-center justify-center">✗</span>`;
            }
          }
        });

        if (selected === q.answer) {
          score++;
        }
      });

      // Simpan skor terbaru ke LocalStorage (hanya jika skor lebih tinggi dari sebelumnya)
      Storage.saveQuizScore(courseId, moduleId, score, quizQuestions.length);

      // Render Hasil Panel Skor dengan animasi scale-up Motion One
      const percent = Math.round((score / quizQuestions.length) * 100);
      const scorePctEl = document.getElementById("score-percentage");
      const scoreDetailsEl = document.getElementById("score-details");
      const feedbackEl = document.getElementById("quiz-feedback-text");

      if (scorePctEl) scorePctEl.innerText = `${percent}%`;
      if (scoreDetailsEl) scoreDetailsEl.innerText = `Anda menjawab ${score} dari ${quizQuestions.length} soal dengan benar.`;
      
      if (feedbackEl) {
        if (percent >= 80) {
          feedbackEl.innerHTML = `<span class="text-success-dark font-semibold">Luar biasa!</span> Pemahaman materi Anda sangat baik. Nilai telah disimpan di halaman progres.`;
        } else if (percent >= 50) {
          feedbackEl.innerHTML = `<span class="text-brand font-semibold">Cukup Baik!</span> Anda memahami sebagian besar konsep. Anda dapat mengulangi kuis untuk mendapatkan nilai maksimal.`;
        } else {
          feedbackEl.innerHTML = `<span class="text-error-dark font-semibold">Perlu Belajar Lagi!</span> Silakan baca ulang modul materi dan coba lagi.`;
        }
      }

      if (scorePanel) {
        scorePanel.classList.remove("hidden");
        if (typeof Motion !== "undefined") {
          const { animate } = Motion;
          animate(scorePanel, { opacity: [0, 1], scale: [0.93, 1] }, { duration: 0.5, easing: "ease-out" });
        }
      }
      if (submitBtn) submitBtn.classList.add("hidden");
      if (retryBtn) retryBtn.classList.remove("hidden");

      if (scorePanel) scorePanel.scrollIntoView({ behavior: "smooth", block: "nearest" });
    });
  }

  // 5. Aksi Ulangi Kuis (Reset state halaman kuis)
  if (retryBtn) {
    retryBtn.addEventListener("click", () => {
      form.reset();
      
      if (scorePanel) scorePanel.classList.add("hidden");
      if (submitBtn) submitBtn.classList.remove("hidden");
      if (retryBtn) retryBtn.classList.add("hidden");

      renderQuestions(quizQuestions);
      window.scrollTo({ top: 0, behavior: "smooth" });
    });
  }
});

// Merender daftar kartu soal pertanyaan kuis dengan transisi masuk staggered
function renderQuestions(questions) {
  const container = document.getElementById("questions-container");
  if (!container) return;

  container.innerHTML = "";

  questions.forEach((q, idx) => {
    let optionsHtml = "";

    q.options.forEach((opt, optIdx) => {
      const optionId = `q_${idx}_opt_${optIdx}`;
      optionsHtml += `
        <label for="${optionId}" 
          class="option-card-q_${idx} flex items-center justify-between border border-bordergray rounded-card p-4 transition-custom cursor-pointer bg-white hover:border-brand hover:bg-graybg/30">
          <div class="flex items-center gap-3.5">
            <input type="radio" id="${optionId}" name="q_${idx}" value="${optIdx}" class="hidden" 
              onclick="selectQuizOption(${idx}, ${optIdx})">
            <span class="w-5 h-5 rounded-full border border-bordergray flex-shrink-0 bg-white flex items-center justify-center text-xs font-semibold select-none text-coolgray" id="radio_dot_${idx}_${optIdx}">
              ${String.fromCharCode(65 + optIdx)}
            </span>
            <span class="text-sm font-medium text-nearblack">${opt}</span>
          </div>
          <div class="indicator w-5 h-5 flex items-center justify-center font-bold text-sm"></div>
        </label>
      `;
    });

    container.innerHTML += `
      <div class="bg-white border border-bordergray rounded-card p-5 shadow-micro" style="opacity: 0;">
        <h3 class="text-sm font-bold text-nearblack mb-4 flex items-start gap-2">
          <span class="bg-brand/10 text-brand text-xs font-semibold px-2 py-0.5 rounded-badge flex-shrink-0">Soal ${idx + 1}</span>
          <span>${q.question}</span>
        </h3>
        <div class="grid grid-cols-1 gap-3">
          ${optionsHtml}
        </div>
      </div>
    `;
  });

  if (typeof Motion !== "undefined") {
    const { animate, stagger } = Motion;
    animate("#questions-container > div", { opacity: [0, 1], y: [16, 0] }, {
      duration: 0.5,
      delay: stagger(0.08),
      easing: "ease-out"
    });
  } else {
    document.querySelectorAll("#questions-container > div").forEach(el => {
      el.style.opacity = 1;
    });
  }
}

// Fungsi global dipicu ketika radio pilihan jawaban diklik
window.selectQuizOption = (questionIdx, optionIdx) => {
  const optionCards = document.querySelectorAll(`.option-card-q_${questionIdx}`);
  optionCards.forEach((card, idx) => {
    const radio = card.querySelector(`input[type="radio"]`);
    if (radio.disabled) return;

    card.classList.remove("border-brand", "bg-brand/5");
    const labelCircle = card.querySelector(`#radio_dot_${questionIdx}_${idx}`);
    if (labelCircle) {
      labelCircle.classList.remove("bg-brand", "text-white", "border-brand");
      labelCircle.classList.add("bg-white", "text-coolgray", "border-bordergray");
    }
  });

  const activeCard = document.querySelector(`label[for="q_${questionIdx}_opt_${optionIdx}"]`);
  const activeRadio = activeCard ? activeCard.querySelector(`input[type="radio"]`) : null;
  
  if (activeCard && activeRadio && !activeRadio.disabled) {
    activeCard.classList.add("border-brand", "bg-brand/5");
    const labelCircle = activeCard.querySelector(`#radio_dot_${questionIdx}_${optionIdx}`);
    if (labelCircle) {
      labelCircle.classList.remove("bg-white", "text-coolgray", "border-bordergray");
      labelCircle.classList.add("bg-brand", "text-white", "border-brand");
    }
  }
};
