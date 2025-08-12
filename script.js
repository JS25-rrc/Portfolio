// ===== THEME TOGGLE =====
const themeButtons = [
  document.getElementById("themeToggle"),
  document.getElementById("themeToggleServices"),
  document.getElementById("themeToggleContact"),
];

themeButtons.forEach((btn) => {
  if (btn) {
    btn.addEventListener("click", function () {
      const currentTheme = document.documentElement.getAttribute("data-theme");
      const newTheme = currentTheme === "dark" ? "light" : "dark";

      if (newTheme === "dark") {
        document.documentElement.setAttribute("data-theme", "dark");
        btn.textContent = "☀️";
      } else {
        document.documentElement.removeAttribute("data-theme");
        btn.textContent = "🌙";
      }
    });
  }
});

// ===== MOBILE MENU =====
const menuButtons = [
  document.getElementById("menuToggle"),
  document.getElementById("menuToggleServices"),
  document.getElementById("menuToggleContact"),
];

const nav = document.getElementById("nav");

menuButtons.forEach((btn) => {
  if (btn) {
    btn.addEventListener("click", function () {
      const isExpanded = this.getAttribute("aria-expanded") === "true";
      this.setAttribute("aria-expanded", !isExpanded);
      this.textContent = !isExpanded ? "✕" : "☰";
      if (nav) {
        nav.style.display = !isExpanded ? "block" : "none";
      }
    });
  }
});

// ===== FORM VALIDATION (REQUIRED) =====
const form = document.getElementById("contactForm");

if (form) {
  const nameField = document.getElementById("name");
  const phoneField = document.getElementById("phone");
  const emailField = document.getElementById("email");

  const nameError = document.getElementById("nameError");
  const phoneError = document.getElementById("phoneError");
  const emailError = document.getElementById("emailError");

  // Regular expressions (REQUIRED)
  const phoneRegex = /^\d{10}$/;
  const emailRegex = /^[a-zA-Z0-9._%+-]+@[a-zA-Z0-9.-]+\.[a-zA-Z]{2,}$/;

  // Focus styling (REQUIRED)
  const formFields = [
    nameField,
    phoneField,
    emailField,
    document.getElementById("comments"),
  ];
  formFields.forEach((field) => {
    if (field) {
      field.addEventListener("focus", function () {
        this.style.backgroundColor = "#e3f2fd";
        this.style.color = "#1976d2";
      });

      field.addEventListener("blur", function () {
        if (
          !this.style.borderColor ||
          this.style.borderColor !== "rgb(255, 107, 107)"
        ) {
          this.style.backgroundColor = "";
          this.style.color = "";
        }
      });
    }
  });

  // Form submission validation (REQUIRED)
  form.addEventListener("submit", function (e) {
    e.preventDefault();

    let isValid = true;

    // Validate name (REQUIRED)
    if (nameField.value.trim() === "") {
      nameError.style.display = "block";
      nameField.focus();
      nameField.select();
      nameField.style.borderColor = "#ff6b6b";
      isValid = false;
    } else {
      nameError.style.display = "none";
      nameField.style.borderColor = "";
    }

    // Validate phone with regex (REQUIRED)
    if (!phoneRegex.test(phoneField.value.trim())) {
      phoneError.style.display = "block";
      if (isValid) {
        phoneField.focus();
        phoneField.select();
      }
      phoneField.style.borderColor = "#ff6b6b";
      isValid = false;
    } else {
      phoneError.style.display = "none";
      phoneField.style.borderColor = "";
    }

    // Validate email with regex (REQUIRED)
    if (!emailRegex.test(emailField.value.trim())) {
      emailError.style.display = "block";
      if (isValid) {
        emailField.focus();
        emailField.select();
      }
      emailField.style.borderColor = "#ff6b6b";
      isValid = false;
    } else {
      emailError.style.display = "none";
      emailField.style.borderColor = "";
    }

    // If validation passes
    if (isValid) {
      alert("Form submitted successfully!");
      form.reset();
    }
  });

  // Reset button
  form
    .querySelector('button[type="reset"]')
    .addEventListener("click", function () {
      setTimeout(() => {
        nameError.style.display = "none";
        phoneError.style.display = "none";
        emailError.style.display = "none";
        formFields.forEach((field) => {
          if (field) {
            field.style.backgroundColor = "";
            field.style.color = "";
            field.style.borderColor = "";
          }
        });
      }, 10);
    });
}
