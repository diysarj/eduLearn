// js/pages/courses.js

document.addEventListener("DOMContentLoaded", () => {
  const gridContainer = document.getElementById("courses-grid");
  const noResultsPlaceholder = document.getElementById("no-results-placeholder");
  const searchInput = document.getElementById("search-input");
  const categoryFilter = document.getElementById("filter-category");
  const semesterFilter = document.getElementById("filter-semester");

  if (!gridContainer) return;

  // 1. Jalankan animasi masuk Motion One untuk header & filter pencarian
  if (typeof Motion !== "undefined") {
    const { animate } = Motion;
    animate("#courses-header", { opacity: [0, 1], y: [16, 0] }, { duration: 0.6, easing: "ease-out" });
    animate("#courses-filters", { opacity: [0, 1], y: [16, 0] }, { duration: 0.6, delay: 0.15, easing: "ease-out" });
  } else {
    const head = document.getElementById("courses-header");
    const filters = document.getElementById("courses-filters");
    if (head) head.classList.remove("opacity-0");
    if (filters) filters.classList.remove("opacity-0");
  }

  // 2. Render katalog awal saat pertama kali dimuat
  filterAndRenderCourses();

  // 3. Pasang event listener untuk melacak input pencarian nama kelas/dosen
  if (searchInput) {
    searchInput.addEventListener("input", filterAndRenderCourses);
  }

  // 4. Pasang event listener untuk drop-down filter kategori
  if (categoryFilter) {
    categoryFilter.addEventListener("change", filterAndRenderCourses);
  }

  // 5. Pasang event listener untuk drop-down filter semester
  if (semesterFilter) {
    semesterFilter.addEventListener("change", filterAndRenderCourses);
  }

  // Fungsi inti untuk memfilter array `courses` berdasarkan kueri pencarian, kategori, dan semester
  function filterAndRenderCourses() {
    const query = searchInput ? searchInput.value.toLowerCase().trim() : "";
    const selectedCategory = categoryFilter ? categoryFilter.value : "all";
    const selectedSemester = semesterFilter ? semesterFilter.value : "all";

    // Operasi pencocokan kondisi filter
    const filtered = courses.filter(course => {
      // Pencarian string nama kelas atau dosen
      const matchesSearch = 
        course.title.toLowerCase().includes(query) || 
        course.lecturer.toLowerCase().includes(query);
      
      // Pencocokan kategori terpilih
      const matchesCategory = 
        selectedCategory === "all" || 
        course.category === selectedCategory;

      // Pencocokan semester terpilih
      const matchesSemester = 
        selectedSemester === "all" || 
        course.semester === selectedSemester;

      return matchesSearch && matchesCategory && matchesSemester;
    });

    // Kosongkan grid sebelum merender hasil penyaringan
    gridContainer.innerHTML = "";

    // Tampilkan placeholder kosong jika tidak ada kelas yang cocok
    if (filtered.length === 0) {
      if (noResultsPlaceholder) noResultsPlaceholder.classList.remove("hidden");
      gridContainer.classList.add("hidden");
    } else {
      if (noResultsPlaceholder) noResultsPlaceholder.classList.add("hidden");
      gridContainer.classList.remove("hidden");
      
      // Render setiap kartu mata kuliah
      filtered.forEach(course => {
        CourseCard.render(course, gridContainer);
      });

      // Jalankan animasi transisi staggered kartu yang terender
      if (typeof Motion !== "undefined") {
        const { animate, stagger } = Motion;
        animate("#courses-grid > div", { opacity: [0, 1], y: [20, 0] }, {
          duration: 0.5,
          delay: stagger(0.08),
          easing: "ease-out"
        });
      }
    }
  }
});
