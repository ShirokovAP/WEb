const revealItems = document.querySelectorAll(".reveal");
const profileImage = document.querySelector(".photo-frame img");
const photoFrame = document.querySelector(".photo-frame");
const navToggle = document.querySelector(".nav-toggle");
const siteNav = document.querySelector(".site-nav");
const navLinks = document.querySelectorAll(".site-nav a");
const contactForm = document.querySelector("#contact-form");
const formNote = document.querySelector("#form-note");
const sections = [...document.querySelectorAll("main section[id]")];

// Reveal animation on scroll.
const observer = new IntersectionObserver(
  (entries) => {
    entries.forEach((entry) => {
      if (!entry.isIntersecting) {
        return;
      }

      entry.target.classList.add("is-visible");
      observer.unobserve(entry.target);
    });
  },
  { threshold: 0.16 }
);

revealItems.forEach((item, index) => {
  item.style.transitionDelay = `${index * 70}ms`;
  observer.observe(item);
});

// Hide placeholder when the profile image is available.
if (profileImage && photoFrame) {
  const markReady = () => photoFrame.classList.add("is-ready");
  const markPending = () => photoFrame.classList.remove("is-ready");

  if (profileImage.complete && profileImage.naturalWidth > 0) {
    markReady();
  } else {
    markPending();
    profileImage.addEventListener("load", markReady, { once: true });
    profileImage.addEventListener("error", markPending, { once: true });
  }
}

// Mobile navigation toggle.
if (navToggle && siteNav) {
  navToggle.addEventListener("click", () => {
    const isOpen = siteNav.classList.toggle("is-open");

    navToggle.classList.toggle("is-open", isOpen);
    navToggle.setAttribute("aria-expanded", String(isOpen));
    document.body.classList.toggle("menu-open", isOpen);
  });

  navLinks.forEach((link) => {
    link.addEventListener("click", () => {
      siteNav.classList.remove("is-open");
      navToggle.classList.remove("is-open");
      navToggle.setAttribute("aria-expanded", "false");
      document.body.classList.remove("menu-open");
    });
  });
}

// Highlight current section in navigation.
const setActiveLink = () => {
  const checkpoint = window.scrollY + window.innerHeight * 0.25;
  let currentId = "";

  sections.forEach((section) => {
    if (checkpoint >= section.offsetTop) {
      currentId = section.id;
    }
  });

  navLinks.forEach((link) => {
    const isActive = link.getAttribute("href") === `#${currentId}`;
    link.classList.toggle("is-active", isActive);
  });
};

setActiveLink();
window.addEventListener("scroll", setActiveLink, { passive: true });

// Frontend-only feedback for the contact form.
if (contactForm && formNote) {
  contactForm.addEventListener("submit", (event) => {
    event.preventDefault();
    formNote.textContent = "Сообщение подготовлено. Для реальной отправки формы можно подключить backend или почтовый сервис.";
    formNote.classList.add("is-success");
    contactForm.reset();
  });
}
