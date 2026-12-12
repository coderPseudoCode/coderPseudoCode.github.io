document.getElementById("domain-modal").addEventListener("click", (e) => {
  if (e.target.id === "domain-modal") closeDomainModal();
});

document.addEventListener("keydown", (e) => {
  if (e.key === "Escape") closeDomainModal();
});

// Stack Filter Tabs
document.querySelectorAll(".stack-tab").forEach((btn) => {
  btn.addEventListener("click", () => {
    document.querySelectorAll(".stack-tab").forEach((b) => {
      b.classList.remove("bg-sky-600", "text-white");
      b.classList.add(
        "bg-slate-200/80",
        "dark:bg-slate-800/80",
        "text-slate-700",
        "dark:text-slate-300",
      );
    });
    btn.classList.remove(
      "bg-slate-200/80",
      "dark:bg-slate-800/80",
      "text-slate-700",
      "dark:text-slate-300",
    );
    btn.classList.add("bg-sky-600", "text-white");
    renderStack(btn.dataset.filter);
  });
});

// Experience Sector Tabs
document.querySelectorAll(".exp-tab").forEach((btn) => {
  btn.addEventListener("click", () => {
    document.querySelectorAll(".exp-tab").forEach((b) => {
      b.classList.remove("bg-sky-600", "text-white");
      b.classList.add(
        "bg-slate-200/80",
        "dark:bg-slate-800/80",
        "text-slate-700",
        "dark:text-slate-300",
      );
    });
    btn.classList.remove(
      "bg-slate-200/80",
      "dark:bg-slate-800/80",
      "text-slate-700",
      "dark:text-slate-300",
    );
    btn.classList.add("bg-sky-600", "text-white");
    renderTimeline(btn.dataset.sector);
  });
});

// Theme Toggle with localStorage persistence
const themeToggleBtn = document.getElementById("theme-toggle");
if (localStorage.getItem("theme") === "light") {
  document.documentElement.classList.remove("dark");
}
themeToggleBtn.addEventListener("click", () => {
  const isDark = document.documentElement.classList.toggle("dark");
  localStorage.setItem("theme", isDark ? "dark" : "light");
});

// Mobile Nav Toggle
document.getElementById("mobile-menu-btn").addEventListener("click", () => {
  document.getElementById("mobile-menu").classList.toggle("hidden");
});

document.getElementById("current-year").textContent = new Date().getFullYear();
