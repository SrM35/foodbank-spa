import { BASE_PATH } from "../config.js";

function setMenuOpen(isOpen) {
  const sidebar = document.getElementById("sidebar");
  const overlay = document.getElementById("sidebar-overlay");
  sidebar?.classList.toggle("open", isOpen);
  overlay?.classList.toggle("open", isOpen);
}

export default function renderActiveLink(path) {
  document.querySelectorAll("nav a[data-link]").forEach((link) => {
    const linkPath = new URL(link.href).pathname.replace(BASE_PATH, "") || "/";
    link.classList.toggle("active", linkPath === path);
  });

  setMenuOpen(false);
}

export function setupMobileMenu() {
  const menuBtn = document.getElementById("menu-btn");
  const sidebar = document.getElementById("sidebar");
  const overlay = document.getElementById("sidebar-overlay");

  if (!menuBtn || !sidebar) return;

  menuBtn.addEventListener("click", (e) => {
    e.stopPropagation();
    const willOpen = !sidebar.classList.contains("open");
    setMenuOpen(willOpen);
  });

  overlay?.addEventListener("click", () => setMenuOpen(false));

  document.addEventListener("click", (event) => {
    const clickedOutside =
      !sidebar.contains(event.target) && !menuBtn.contains(event.target);

    if (sidebar.classList.contains("open") && clickedOutside) {
      setMenuOpen(false);
    }
  });

  window.addEventListener("resize", () => {
    if (window.innerWidth >= 768 && sidebar.classList.contains("open")) {
      setMenuOpen(false);
    }
  });
}
