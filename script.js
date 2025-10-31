// Theme Toggle
const toggleBtn = document.getElementById("theme-toggle");
const body = document.body;

toggleBtn.addEventListener("click", () => {
  body.classList.toggle("light");
  const isLight = body.classList.contains("light");
  toggleBtn.textContent = isLight ? "☀️" : "🌙";
});

// Smooth Scroll Highlight
const navLinks = document.querySelectorAll(".nav-link");
navLinks.forEach(link => {
  link.addEventListener("click", () => {
    document.querySelector(".nav-link.active")?.classList.remove("active");
    link.classList.add("active");
  });
});

// Optional: mark the first nav link as active on load
document.addEventListener("DOMContentLoaded", () => {
  if (!document.querySelector(".nav-link.active")) {
    document.querySelector(".nav-link")?.classList.add("active");
  }
});
