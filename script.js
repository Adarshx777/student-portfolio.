// Select DOM elements for interactive features
const themeToggleBtn = document.getElementById("theme-toggle");
const contactForm = document.getElementById("contact-form");
const emailInput = document.getElementById("email");
const emailError = document.getElementById("email-error");
const formStatus = document.getElementById("form-status");
const backToTopBtn = document.getElementById("back-to-top");

// Feature 1: Dark / Light Mode Toggle
function toggleTheme() {
  const isDark = document.body.classList.toggle("dark-mode");
  themeToggleBtn.textContent = isDark ? "Light Mode" : "Dark Mode";
  themeToggleBtn.setAttribute("aria-pressed", String(isDark));
}

themeToggleBtn.addEventListener("click", toggleTheme);

// Feature 2: Contact Form Email Validation
function isValidEmail(email) {
  const emailPattern = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
  return emailPattern.test(email);
}

function validateContactForm(event) {
  event.preventDefault();
  const emailValue = emailInput.value.trim();
  formStatus.textContent = "";

  if (emailValue === "") {
    emailError.textContent = "Email address is required.";
    emailInput.classList.add("input-error");
    emailInput.setAttribute("aria-invalid", "true");
    return;
  }

  if (!isValidEmail(emailValue)) {
    emailError.textContent = "Please enter a valid email address (e.g. adarsh@example.com).";
    emailInput.classList.add("input-error");
    emailInput.setAttribute("aria-invalid", "true");
    return;
  }

  emailError.textContent = "";
  emailInput.classList.remove("input-error");
  emailInput.removeAttribute("aria-invalid");
  formStatus.textContent = "Demo check passed! Email format is valid.";
  contactForm.reset();
}

contactForm.addEventListener("submit", validateContactForm);

// Feature 3: Back-to-Top Button on Scroll
function handleScroll() {
  if (window.scrollY > 200) {
    backToTopBtn.classList.add("visible");
  } else {
    backToTopBtn.classList.remove("visible");
  }
}

function scrollToTop() {
  window.scrollTo({ top: 0, behavior: "smooth" });
}

window.addEventListener("scroll", handleScroll);
backToTopBtn.addEventListener("click", scrollToTop);
