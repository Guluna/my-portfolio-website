function toggleMenu() {
  const menu = document.querySelector(".menu-links");
  const icon = document.querySelector(".hamburger-icon");
  const isOpen = menu.classList.toggle("open");
  icon.classList.toggle("open", isOpen);
  icon.setAttribute("aria-expanded", String(isOpen));
  icon.setAttribute("aria-label", isOpen ? "Close menu" : "Open menu");
}

function toggleSubMenu(subMenuId, button) {
  const subMenu = document.getElementById(subMenuId);
  const isOpen = subMenu.classList.toggle("open-submenu");
  if (button) button.setAttribute("aria-expanded", String(isOpen));
  // The open menu is capped at 100vh and scrolls (see mediaqueries.css),
  // so no inline max-height is needed here. (An inline value used to stop
  // the menu from closing again.)
}

// Keep the footer year current
const yearEl = document.getElementById("year");
if (yearEl) yearEl.textContent = new Date().getFullYear();
