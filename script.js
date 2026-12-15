// Keep footer year current
const yearEl = document.getElementById("year");
if (yearEl) {
  yearEl.textContent = new Date().getFullYear();
}

// Mobile navigation toggle
const navToggle = document.querySelector(".nav-toggle");
const primaryNav = document.getElementById("primary-nav");

if (navToggle && primaryNav) {
  navToggle.addEventListener("click", () => {
    const expanded = navToggle.getAttribute("aria-expanded") === "true";
    navToggle.setAttribute("aria-expanded", String(!expanded));
    primaryNav.classList.toggle("is-open");
  });

  // Close menu after clicking a section link on mobile
  primaryNav.querySelectorAll("a").forEach((link) => {
    link.addEventListener("click", () => {
      navToggle.setAttribute("aria-expanded", "false");
      primaryNav.classList.remove("is-open");
    });
  });
}

// One-click email copy in Contact section
const copyEmailBtn = document.getElementById("copy-email-btn");
if (copyEmailBtn) {
  const email = "44ront@gmail.com";
  copyEmailBtn.addEventListener("click", async () => {
    try {
      await navigator.clipboard.writeText(email);
      const original = copyEmailBtn.textContent;
      copyEmailBtn.textContent = "Copied!";
      setTimeout(() => {
        copyEmailBtn.textContent = original;
      }, 1800);
    } catch {
      window.location.href = `mailto:${email}`;
    }
  });
}
