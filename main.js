/**
 * Divya Subramaniyan - Portfolio Interactive Scripts
 * Handles theme switching, mobile navigation, scroll animations,
 * active link tracking, and contact form validation.
 */

(function () {
  "use strict";

  const THEME_STORAGE_KEY = "divya-portfolio-theme";

  /* ==================== 1. DARK / LIGHT MODE ==================== */
  const htmlEl = document.documentElement;
  const themeToggleBtn = document.getElementById("theme-toggle");

  function applyTheme(theme) {
    htmlEl.setAttribute("data-theme", theme);
    if (themeToggleBtn) {
      const nextLabel = theme === "dark" ? "Switch to light mode" : "Switch to dark mode";
      themeToggleBtn.setAttribute("aria-label", nextLabel);
    }
  }

  function getInitialTheme() {
    try {
      const savedTheme = localStorage.getItem(THEME_STORAGE_KEY);
      if (savedTheme === "dark" || savedTheme === "light") {
        return savedTheme;
      }
    } catch (_) {
      // Ignore storage errors in restricted environments
    }
    return window.matchMedia && window.matchMedia("(prefers-color-scheme: dark)").matches
      ? "dark"
      : "light";
  }

  applyTheme(getInitialTheme());

  if (themeToggleBtn) {
    themeToggleBtn.addEventListener("click", () => {
      const current = htmlEl.getAttribute("data-theme") === "dark" ? "dark" : "light";
      const next = current === "dark" ? "light" : "dark";
      applyTheme(next);
      try {
        localStorage.setItem(THEME_STORAGE_KEY, next);
      } catch (_) {
        // Ignore storage errors
      }
    });
  }

  /* ==================== 2. MOBILE NAVIGATION ==================== */
  const menuToggleBtn = document.getElementById("menu-toggle");
  const navLinksList = document.getElementById("nav-links");
  const navLinks = document.querySelectorAll(".nav-link");

  function setMenuState(isOpen) {
    if (!menuToggleBtn || !navLinksList) return;
    navLinksList.classList.toggle("is-open", isOpen);
    menuToggleBtn.setAttribute("aria-expanded", String(isOpen));
    menuToggleBtn.setAttribute(
      "aria-label",
      isOpen ? "Close navigation menu" : "Open navigation menu"
    );
  }

  if (menuToggleBtn && navLinksList) {
    menuToggleBtn.addEventListener("click", () => {
      const isCurrentlyOpen = navLinksList.classList.contains("is-open");
      setMenuState(!isCurrentlyOpen);
    });

    navLinks.forEach((link) => {
      link.addEventListener("click", () => setMenuState(false));
    });

    document.addEventListener("keydown", (event) => {
      if (event.key === "Escape") {
        setMenuState(false);
      }
    });

    document.addEventListener("click", (event) => {
      const clickedInsideNav =
        navLinksList.contains(event.target) || menuToggleBtn.contains(event.target);
      if (!clickedInsideNav && navLinksList.classList.contains("is-open")) {
        setMenuState(false);
      }
    });
  }

  /* ==================== 3. ACTIVE NAV LINK ON SCROLL ==================== */
  const sections = document.querySelectorAll("main section[id]");

  function updateActiveNavLink(activeId) {
    navLinks.forEach((link) => {
      const href = link.getAttribute("href");
      link.classList.toggle("active", href === `#${activeId}`);
    });
  }

  if ("IntersectionObserver" in window && sections.length > 0) {
    const sectionObserver = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            updateActiveNavLink(entry.target.id);
          }
        });
      },
      {
        rootMargin: "-35% 0px -55% 0px",
        threshold: 0,
      }
    );

    sections.forEach((section) => sectionObserver.observe(section));
  }

  /* ==================== 4. SCROLL REVEAL ANIMATIONS ==================== */
  const revealItems = document.querySelectorAll(".reveal");

  if ("IntersectionObserver" in window && revealItems.length > 0) {
    const revealObserver = new IntersectionObserver(
      (entries, observer) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            entry.target.classList.add("is-visible");
            observer.unobserve(entry.target);
          }
        });
      },
      {
        threshold: 0.12,
        rootMargin: "0px 0px -40px 0px",
      }
    );

    revealItems.forEach((item) => revealObserver.observe(item));
  } else {
    revealItems.forEach((item) => item.classList.add("is-visible"));
  }

  /* ==================== 5. CONTACT FORM VALIDATION ==================== */
  const contactForm = document.getElementById("contact-form");
  const nameInput = document.getElementById("name");
  const emailInput = document.getElementById("email");
  const messageInput = document.getElementById("message");

  const nameError = document.getElementById("name-error");
  const emailError = document.getElementById("email-error");
  const messageError = document.getElementById("message-error");
  const formStatus = document.getElementById("form-status");

  const EMAIL_PATTERN = /^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/;

  function setFieldError(inputEl, errorEl, message) {
    if (!inputEl || !errorEl) return;
    errorEl.textContent = message;
    inputEl.classList.toggle("input-invalid", Boolean(message));
    inputEl.setAttribute("aria-invalid", message ? "true" : "false");
  }

  function validateName() {
    const value = nameInput.value.trim();
    if (!value) {
      setFieldError(nameInput, nameError, "Please enter your name.");
      return false;
    }
    if (value.length < 2) {
      setFieldError(nameInput, nameError, "Name should be at least 2 characters long.");
      return false;
    }
    setFieldError(nameInput, nameError, "");
    return true;
  }

  function validateEmail() {
    const value = emailInput.value.trim();
    if (!value) {
      setFieldError(emailInput, emailError, "Please enter your email address.");
      return false;
    }
    if (!EMAIL_PATTERN.test(value)) {
      setFieldError(emailInput, emailError, "Please enter a valid email address (e.g. name@example.com).");
      return false;
    }
    setFieldError(emailInput, emailError, "");
    return true;
  }

  function validateMessage() {
    const value = messageInput.value.trim();
    if (!value) {
      setFieldError(messageInput, messageError, "Please write a message before submitting.");
      return false;
    }
    if (value.length < 10) {
      setFieldError(messageInput, messageError, "Message should be at least 10 characters long.");
      return false;
    }
    setFieldError(messageInput, messageError, "");
    return true;
  }

  if (contactForm && nameInput && emailInput && messageInput) {
    nameInput.addEventListener("input", validateName);
    emailInput.addEventListener("input", validateEmail);
    messageInput.addEventListener("input", validateMessage);

    contactForm.addEventListener("submit", (event) => {
      event.preventDefault();

      const isNameValid = validateName();
      const isEmailValid = validateEmail();
      const isMessageValid = validateMessage();

      if (!isNameValid || !isEmailValid || !isMessageValid) {
        formStatus.className = "form-status is-error";
        formStatus.textContent = "Please fix the highlighted fields before sending your message.";
        return;
      }

      const senderName = nameInput.value.trim();
      formStatus.className = "form-status is-success";
      formStatus.textContent =
        `Thank you, ${senderName}! Your message has been validated locally. ` +
        "You can also connect via LinkedIn or explore my code on GitHub using the links beside this form.";

      contactForm.reset();
      setFieldError(nameInput, nameError, "");
      setFieldError(emailInput, emailError, "");
      setFieldError(messageInput, messageError, "");
    });
  }

  /* ==================== 6. FOOTER YEAR ==================== */
  const yearEl = document.getElementById("current-year");
  if (yearEl) {
    yearEl.textContent = String(new Date().getFullYear());
  }
})();
