// js/pages/login.js

document.addEventListener("DOMContentLoaded", () => {
  // 1. Cek sesi login: jika mahasiswa sudah login, langsung arahkan ke dashboard
  if (typeof Storage !== "undefined" && Storage.getCurrentUser()) {
    window.location.href = "dashboard.html";
    return;
  }

  const loginForm = document.getElementById("login-form");
  const errorAlert = document.getElementById("error-alert");
  const errorMessage = document.getElementById("error-message");

  // 2. Event listener untuk form submit login
  if (loginForm) {
    loginForm.addEventListener("submit", (e) => {
      e.preventDefault();
      
      const email = document.getElementById("email").value.trim();
      const password = document.getElementById("password").value;

      // Validasi input kosong
      if (!email || !password) {
        showError("Semua field wajib diisi!");
        return;
      }

      // Validasi pola email akademik
      const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
      if (!emailRegex.test(email)) {
        showError("Format email akademik tidak valid!");
        return;
      }

      // Proses verifikasi data login ke LocalStorage
      if (typeof Storage !== "undefined") {
        const result = Storage.loginUser(email, password);
        
        if (result.success) {
          loginForm.reset();
          errorAlert.classList.add("hidden");
          window.location.href = "dashboard.html"; // Berhasil login
        } else {
          showError(result.message); // Password atau email salah
        }
      } else {
        showError("Sistem penyimpanan terganggu. Coba lagi nanti.");
      }
    });
  }

  // Fungsi helper untuk menampilkan alert error di form
  function showError(msg) {
    if (errorAlert && errorMessage) {
      errorMessage.textContent = msg;
      errorAlert.classList.remove("hidden");
      errorAlert.scrollIntoView({ behavior: "smooth", block: "nearest" });
    }
  }
});
