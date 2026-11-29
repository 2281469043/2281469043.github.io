/* Shared theme toggle, BibTeX drawer, and small interactive utilities */
(function () {
  const STORAGE_KEY = "kc-theme";
  const root = document.documentElement;

  function applyTheme(theme) {
    if (theme === "dark") {
      root.setAttribute("data-theme", "dark");
    } else {
      root.removeAttribute("data-theme");
    }
    const btn = document.getElementById("theme-toggle");
    if (btn) {
      btn.setAttribute("aria-label", theme === "dark" ? "Switch to light mode" : "Switch to dark mode");
      btn.innerHTML =
        theme === "dark"
          ? '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><circle cx="12" cy="12" r="4"/><path d="M12 2v2m0 16v2M4.93 4.93l1.41 1.41m11.32 11.32l1.41 1.41M2 12h2m16 0h2M4.93 19.07l1.41-1.41m11.32-11.32l1.41-1.41"/></svg>'
          : '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M21 12.79A9 9 0 1 1 11.21 3 7 7 0 0 0 21 12.79z"/></svg>';
    }
  }

  const saved = localStorage.getItem(STORAGE_KEY);
  const initial = saved || (window.matchMedia && window.matchMedia("(prefers-color-scheme: dark)").matches ? "dark" : "light");
  applyTheme(initial);

  document.addEventListener("DOMContentLoaded", function () {
    applyTheme(root.getAttribute("data-theme") === "dark" ? "dark" : "light");

    const toggle = document.getElementById("theme-toggle");
    if (toggle) {
      toggle.addEventListener("click", function () {
        const next = root.getAttribute("data-theme") === "dark" ? "light" : "dark";
        localStorage.setItem(STORAGE_KEY, next);
        applyTheme(next);
      });
    }

    // BibTeX toggles on Academic page
    document.querySelectorAll("[data-bib-toggle]").forEach(function (btn) {
      btn.addEventListener("click", function () {
        const id = btn.getAttribute("data-bib-toggle");
        const box = document.getElementById(id);
        if (box) {
          box.classList.toggle("open");
        }
      });
    });

    // Copy BibTeX button
    document.querySelectorAll("[data-bib-copy]").forEach(function (btn) {
      btn.addEventListener("click", function () {
        const id = btn.getAttribute("data-bib-copy");
        const pre = document.querySelector("#" + id + " pre");
        if (!pre) return;
        const text = pre.textContent.trim();
        if (navigator.clipboard && navigator.clipboard.writeText) {
          navigator.clipboard.writeText(text).then(function () {
            const orig = btn.textContent;
            btn.textContent = "Copied";
            setTimeout(function () {
              btn.textContent = orig;
            }, 1400);
          });
        }
      });
    });

    // Graceful avatar fallback if assets/avatar.jpg has not been added yet
    const avatarImg = document.getElementById("avatar-img");
    if (avatarImg) {
      avatarImg.addEventListener("error", function () {
        const wrap = avatarImg.parentElement;
        if (!wrap) return;
        wrap.innerHTML =
          '<div class="avatar-fallback">' +
          '<div class="avatar-monogram">KC</div>' +
          '<div class="avatar-hint">assets/avatar.jpg</div>' +
          "</div>";
      });
    }
  });
})();
