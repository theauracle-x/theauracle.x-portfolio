/**
 * Portfolio Interactive Script
 * Organizes mobile navigation, theme management, and footer state separately.
 */

const THEME_STORAGE_KEY = "portfolio-theme";
const THEME_META_COLORS = {
  light: "#F3F7F5",
  dark: "#101E27",
};

document.addEventListener("DOMContentLoaded", () => {
  initMobileNavigation();
  initThemeToggle();
  setCurrentYear();
});

/**
 * Sets up the mobile navigation toggle button with accessible ARIA state
 * and automatic closing on link selection, outside click, Escape key, or desktop resize.
 */
function initMobileNavigation() {
  const toggleButton = document.querySelector(".nav-toggle");
  const nav = document.getElementById("primary-navigation");
  const brandLink = document.querySelector(".brand");
  const themeButton = document.getElementById("theme-toggle");

  if (!toggleButton || !nav) {
    return;
  }

  const closeMenu = () => {
    nav.classList.remove("is-open");
    toggleButton.setAttribute("aria-expanded", "false");
  };

  toggleButton.addEventListener("click", () => {
    const isExpanded = toggleButton.getAttribute("aria-expanded") === "true";
    const nextState = !isExpanded;

    nav.classList.toggle("is-open", nextState);
    toggleButton.setAttribute("aria-expanded", String(nextState));
  });

  // Close mobile menu when a navigation link or brand link is clicked
  nav.querySelectorAll(".nav-link").forEach((link) => {
    link.addEventListener("click", closeMenu);
  });

  if (brandLink) {
    brandLink.addEventListener("click", closeMenu);
  }

  // Close mobile menu when clicking outside the navigation drawer and header controls
  document.addEventListener("click", (event) => {
    if (
      nav.classList.contains("is-open") &&
      !nav.contains(event.target) &&
      !toggleButton.contains(event.target) &&
      (!themeButton || !themeButton.contains(event.target))
    ) {
      closeMenu();
    }
  });

  // Close mobile menu when pressing Escape
  document.addEventListener("keydown", (event) => {
    if (event.key === "Escape" && nav.classList.contains("is-open")) {
      closeMenu();
      toggleButton.focus();
    }
  });

  // Reset mobile menu state when viewport expands to desktop size (48rem = 768px)
  const desktopQuery = window.matchMedia("(min-width: 48rem)");
  desktopQuery.addEventListener("change", (event) => {
    if (event.matches) {
      closeMenu();
    }
  });
}

/**
 * Manages Light and Dark theme switching, persistence in localStorage,
 * and accessible toggle button attributes.
 */
function initThemeToggle() {
  const toggleButton = document.getElementById("theme-toggle");
  if (!toggleButton) {
    return;
  }

  const applyTheme = (theme) => {
    const normalizedTheme = theme === "dark" ? "dark" : "light";
    const isDark = normalizedTheme === "dark";
    const actionLabel = isDark ? "Switch to light mode" : "Switch to dark mode";

    document.documentElement.setAttribute("data-theme", normalizedTheme);
    toggleButton.setAttribute("aria-pressed", String(isDark));
    toggleButton.setAttribute("aria-label", actionLabel);
    toggleButton.setAttribute("title", actionLabel);

    const metaTheme = document.querySelector('meta[name="theme-color"]');
    if (metaTheme) {
      metaTheme.setAttribute("content", THEME_META_COLORS[normalizedTheme]);
    }
  };

  const getSavedTheme = () => {
    try {
      const saved = localStorage.getItem(THEME_STORAGE_KEY);
      return saved === "dark" ? "dark" : "light";
    } catch {
      return "light";
    }
  };

  const saveTheme = (theme) => {
    try {
      localStorage.setItem(THEME_STORAGE_KEY, theme);
    } catch {
      // Ignore storage failures in restricted browsing contexts
    }
  };

  // Sync UI state with the early-applied theme (defaulting to light mode)
  const initialTheme =
    document.documentElement.getAttribute("data-theme") === "dark"
      ? "dark"
      : getSavedTheme();
  applyTheme(initialTheme);

  toggleButton.addEventListener("click", () => {
    const currentTheme =
      document.documentElement.getAttribute("data-theme") === "dark"
        ? "dark"
        : "light";
    const nextTheme = currentTheme === "dark" ? "light" : "dark";

    applyTheme(nextTheme);
    saveTheme(nextTheme);
  });
}

/**
 * Updates the footer copyright year automatically.
 */
function setCurrentYear() {
  const yearElement = document.getElementById("current-year");
  if (yearElement) {
    yearElement.textContent = String(new Date().getFullYear());
  }
}
