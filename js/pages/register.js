// js/pages/register.js

document.addEventListener("DOMContentLoaded", () => {
  // 1. Cek sesi login: jika mahasiswa sudah login, langsung arahkan ke dashboard
  if (typeof Storage !== "undefined" && Storage.getCurrentUser()) {
    window.location.href = "dashboard.html";
    return;
  }

  const registerForm = document.getElementById("register-form");
  const errorAlert = document.getElementById("error-alert");
  const errorMessage = document.getElementById("error-message");
  const successAlert = document.getElementById("success-alert");

  // 2. Event listener form submit pendaftaran
  if (registerForm) {
    registerForm.addEventListener("submit", (e) => {
      e.preventDefault();
      
      const fullName = document.getElementById("fullName").value.trim();
      const email = document.getElementById("email").value.trim();
      const password = document.getElementById("password").value;
      const confirmPassword = document.getElementById("confirmPassword").value;

      // Validasi input kosong
      if (!fullName || !email || !password || !confirmPassword) {
        showError("Semua field wajib diisi!");
        return;
      }

      // Validasi format email
      const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
      if (!emailRegex.test(email)) {
        showError("Format email akademik tidak valid!");
        return;
      }

      // Validasi panjang kata sandi
      if (password.length < 6) {
        showError("Kata sandi harus minimal 6 karakter!");
        return;
      }

      // Validasi kesesuaian konfirmasi password
      if (password !== confirmPassword) {
        showError("Konfirmasi kata sandi tidak cocok!");
        return;
      }

      // Kirim data ke LocalStorage untuk pendaftaran
      if (typeof Storage !== "undefined") {
        const result = Storage.registerUser(fullName, email, password);
        
        if (result.success) {
          errorAlert.classList.add("hidden");
          successAlert.classList.remove("hidden");
          
          // Loginkan otomatis sesudah pendaftaran sukses
          Storage.setCurrentUser(result.user);

          // Tunggu sebentar agar pengguna dapat melihat notifikasi sukses
          setTimeout(() => {
            window.location.href = "dashboard.html";
          }, 1500);
        } else {
          showError(result.message);
        }
      } else {
        showError("Sistem penyimpanan terganggu. Coba lagi nanti.");
      }
    });
  }

  // Fungsi helper untuk menampilkan alert error di form
  function showError(msg) {
    if (successAlert) successAlert.classList.add("hidden");
    if (errorAlert && errorMessage) {
      errorMessage.textContent = msg;
      errorAlert.classList.remove("hidden");
      errorAlert.scrollIntoView({ behavior: "smooth", block: "nearest" });
    }
  }
});
