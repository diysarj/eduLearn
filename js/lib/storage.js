// js/lib/storage.js

// Objek helper untuk menyimpan dan mengambil data aplikasi dari LocalStorage
const Storage = {
  
  // --- AUTHENTICATION USER ---
  
  // Mengambil sesi data mahasiswa yang sedang login saat ini
  getCurrentUser() {
    const user = localStorage.getItem("eduLearn_currentUser");
    return user ? JSON.parse(user) : null;
  },

  // Menyimpan sesi data mahasiswa yang sedang login
  setCurrentUser(user) {
    localStorage.setItem("eduLearn_currentUser", JSON.stringify(user));
  },

  // Menghapus sesi data mahasiswa saat logout
  clearCurrentUser() {
    localStorage.removeItem("eduLearn_currentUser");
  },

  // Mengambil seluruh data akun mahasiswa yang terdaftar di LocalStorage
  getAllUsers() {
    const users = localStorage.getItem("eduLearn_users");
    return users ? JSON.parse(users) : [];
  },

  // Mendaftarkan akun mahasiswa baru, mengecek duplikasi email
  registerUser(name, email, password) {
    const users = this.getAllUsers();
    if (users.some(u => u.email === email)) {
      return { success: false, message: "Email sudah terdaftar!" };
    }
    const newUser = { id: "u_" + Date.now(), name, email, password };
    users.push(newUser);
    localStorage.setItem("eduLearn_users", JSON.stringify(users));
    return { success: true, user: { id: newUser.id, name: newUser.name, email: newUser.email } };
  },

  // Autentikasi email dan password mahasiswa untuk login
  loginUser(email, password) {
    const users = this.getAllUsers();
    const user = users.find(u => u.email === email && u.password === password);
    if (!user) {
      return { success: false, message: "Email atau password salah!" };
    }
    const sessUser = { id: user.id, name: user.name, email: user.email };
    this.setCurrentUser(sessUser);
    return { success: true, user: sessUser };
  },

  // --- PROGRES BELAJAR KELAS & MODUL ---
  
  // Mengambil peta progres belajar seluruh kelas milik user aktif
  getAllProgress() {
    const user = this.getCurrentUser();
    if (!user) return {};
    const key = `eduLearn_progress_${user.id}`;
    const progress = localStorage.getItem(key);
    return progress ? JSON.parse(progress) : {};
  },

  // Menyimpan peta progres belajar milik user aktif
  saveAllProgress(progress) {
    const user = this.getCurrentUser();
    if (!user) return;
    const key = `eduLearn_progress_${user.id}`;
    localStorage.setItem(key, JSON.stringify(progress));
  },

  // Mengambil data spesifik progres kelas tertentu (status enroll & modul selesai)
  getCourseProgress(courseId) {
    const progress = this.getAllProgress();
    return progress[courseId] || { enrolled: false, completedModules: [] };
  },

  // Mendaftarkan user ke dalam kelas (enrollment)
  enrollInCourse(courseId) {
    const progress = this.getAllProgress();
    if (!progress[courseId]) {
      progress[courseId] = { enrolled: true, completedModules: [] };
      this.saveAllProgress(progress);
    }
  },

  // Menandai modul pembelajaran tertentu sebagai selesai dibaca
  markModuleComplete(courseId, moduleId) {
    this.enrollInCourse(courseId); // Pastikan sudah terdaftar
    const progress = this.getAllProgress();
    if (!progress[courseId].completedModules.includes(moduleId)) {
      progress[courseId].completedModules.push(moduleId);
      this.saveAllProgress(progress);
    }
  },

  // Mengecek status apakah modul pembelajaran tertentu sudah selesai dibaca
  isModuleCompleted(courseId, moduleId) {
    const prog = this.getCourseProgress(courseId);
    return prog.completedModules.includes(moduleId);
  },

  // --- NILAI EVALUASI KUIS ---
  
  // Mengambil daftar riwayat skor kuis mahasiswa aktif
  getQuizScores() {
    const user = this.getCurrentUser();
    if (!user) return [];
    const key = `eduLearn_quizScores_${user.id}`;
    const scores = localStorage.getItem(key);
    return scores ? JSON.parse(scores) : [];
  },

  // Menyimpan skor kuis per modul perkuliahan (menyimpan nilai tertinggi)
  saveQuizScore(courseId, moduleId, score, totalQuestions) {
    const user = this.getCurrentUser();
    if (!user) return;
    const scores = this.getQuizScores();
    
    const existingIndex = scores.findIndex(s => s.courseId === courseId && s.moduleId === moduleId);
    const newEntry = {
      courseId,
      moduleId,
      score,
      totalQuestions,
      percentage: Math.round((score / totalQuestions) * 100),
      date: new Date().toISOString()
    };

    if (existingIndex !== -1) {
      if (newEntry.percentage > scores[existingIndex].percentage) {
        scores[existingIndex] = newEntry;
      }
    } else {
      scores.push(newEntry);
    }

    const key = `eduLearn_quizScores_${user.id}`;
    localStorage.setItem(key, JSON.stringify(scores));
  },

  // Mengambil data skor kuis untuk modul perkuliahan spesifik
  getQuizScoreForModule(courseId, moduleId) {
    const scores = this.getQuizScores();
    return scores.find(s => s.courseId === courseId && s.moduleId === moduleId) || null;
  },

  // --- NILAI UJIAN AKHIR SEMESTER (UAS) ---
  
  // Mengambil daftar riwayat hasil ujian akhir semester mahasiswa aktif
  getExamResults() {
    const user = this.getCurrentUser();
    if (!user) return [];
    const key = `eduLearn_examResults_${user.id}`;
    const results = localStorage.getItem(key);
    return results ? JSON.parse(results) : [];
  },

  // Menyimpan hasil ujian akhir semester (menyimpan nilai tertinggi)
  saveExamResult(examId, courseId, score, totalQuestions) {
    const user = this.getCurrentUser();
    if (!user) return;
    const results = this.getExamResults();

    const newEntry = {
      examId,
      courseId,
      score,
      totalQuestions,
      percentage: Math.round((score / totalQuestions) * 100),
      date: new Date().toISOString()
    };

    const existingIndex = results.findIndex(r => r.examId === examId);
    if (existingIndex !== -1) {
      if (newEntry.percentage > results[existingIndex].percentage) {
        results[existingIndex] = newEntry;
      }
    } else {
      results.push(newEntry);
    }

    const key = `eduLearn_examResults_${user.id}`;
    localStorage.setItem(key, JSON.stringify(results));
  },

  // Mengambil data hasil UAS untuk mata kuliah spesifik
  getExamResultForCourse(courseId) {
    const results = this.getExamResults();
    return results.find(r => r.courseId === courseId) || null;
  }
};
