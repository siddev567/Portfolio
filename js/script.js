const menuToggle = document.querySelector(".menu-toggle");
const navLinks = document.querySelector(".nav-links");

if (menuToggle && navLinks) {
  menuToggle.addEventListener("click", () => {
    const isOpen = navLinks.classList.toggle("active");
    menuToggle.classList.toggle("active");
    menuToggle.setAttribute("aria-expanded", String(isOpen));
  });

  navLinks.querySelectorAll("a").forEach((link) => {
    link.addEventListener("click", () => {
      navLinks.classList.remove("active");
      menuToggle.classList.remove("active");
      menuToggle.setAttribute("aria-expanded", "false");
    });
  });
}

document.querySelectorAll('a[href^="#"]').forEach((link) => {
  link.addEventListener("click", (event) => {
    const targetId = link.getAttribute("href");
    if (!targetId || targetId === "#") return;

    const target = document.querySelector(targetId);
    if (target) {
      event.preventDefault();
      target.scrollIntoView({ behavior: "smooth", block: "start" });
    }
  });
});

const revealObserver = new IntersectionObserver(
  (entries, observer) => {
    entries.forEach((entry) => {
      if (entry.isIntersecting) {
        entry.target.classList.add("visible");
        observer.unobserve(entry.target);
      }
    });
  },
  { threshold: 0.15 }
);

document.querySelectorAll(".reveal").forEach((element) => {
  revealObserver.observe(element);
});

function setImageFallback(img, label) {
  img.addEventListener("error", function () {
    this.onerror = null;
    this.src = `data:image/svg+xml;charset=UTF-8,${encodeURIComponent(`
      <svg xmlns="http://www.w3.org/2000/svg" width="800" height="1000" viewBox="0 0 800 1000">
        <rect width="100%" height="100%" fill="#e2e8f0" />
        <circle cx="400" cy="340" r="180" fill="#94a3b8" />
        <rect x="180" y="570" width="440" height="240" rx="36" fill="#64748b" />
        <text x="400" y="930" text-anchor="middle" font-family="Arial" font-size="42" fill="#0f172a">${label}</text>
      </svg>
    `)}`;
    this.classList.add("fallback-image");
  });
}

document.querySelectorAll("img[data-fallback-label]").forEach((img) => {
  setImageFallback(img, img.getAttribute("data-fallback-label"));
});

const modal = document.getElementById("imageModal");
const modalImage = modal?.querySelector("img");
const modalClose = modal?.querySelector(".modal-close");

document.querySelectorAll(".certificate-link, [data-large-image]").forEach((element) => {
  element.addEventListener("click", (event) => {
    const imageSrc = element.getAttribute("data-large-image") || element.getAttribute("href");
    if (!imageSrc || imageSrc === "#") return;

    event.preventDefault();
    if (modal && modalImage) {
      modalImage.src = imageSrc;
      modal.classList.add("open");
      modal.setAttribute("aria-hidden", "false");
      document.body.classList.add("modal-open");
    }
  });
});

function closeModal() {
  if (modal) {
    modal.classList.remove("open");
    modal.setAttribute("aria-hidden", "true");
    document.body.classList.remove("modal-open");
  }
}

if (modalClose) {
  modalClose.addEventListener("click", closeModal);
}

if (modal) {
  modal.addEventListener("click", (event) => {
    if (event.target === modal) {
      closeModal();
    }
  });
}

document.addEventListener("keydown", (event) => {
  if (event.key === "Escape") {
    closeModal();
  }
});