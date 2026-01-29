const form = document.getElementById("registerForm");
const nameInput = document.getElementById("name");
const emailInput = document.getElementById("email");
const passwordInput = document.getElementById("password");
const confirmPasswordInput = document.getElementById("confirmPassword");

// Reusable functions
function showError(input, message) {
  const formGroup = input.parentElement;
  const errorText = formGroup.querySelector("small");
  input.classList.add("error");
  input.classList.remove("success");
  errorText.textContent = message;
  errorText.classList.add("visible");
}

function showSuccess(input) {
  const formGroup = input.parentElement;
  const errorText = formGroup.querySelector("small");
  input.classList.remove("error");
  input.classList.add("success");
  errorText.classList.remove("visible");
}

// Validators
function checkName() {
  if (nameInput.value.trim() === "") {
    showError(nameInput, "Name is required");
    return false;
  }
  showSuccess(nameInput);
  return true;
}

function checkEmail() {
  const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
  if (!emailRegex.test(emailInput.value.trim())) {
    showError(emailInput, "Enter a valid email");
    return false;
  }
  showSuccess(emailInput);
  return true;
}

function checkPassword() {
  if (passwordInput.value.length < 6) {
    showError(passwordInput, "Password must be at least 6 characters");
    return false;
  }
  showSuccess(passwordInput);
  return true;
}

function checkConfirmPassword() {
  if (confirmPasswordInput.value !== passwordInput.value) {
    showError(confirmPasswordInput, "Passwords do not match");
    return false;
  }
  showSuccess(confirmPasswordInput);
  return true;
}

// Real-time validation
nameInput.addEventListener("blur", checkName);
emailInput.addEventListener("blur", checkEmail);
passwordInput.addEventListener("blur", checkPassword);
confirmPasswordInput.addEventListener("blur", checkConfirmPassword);

// Submit
form.addEventListener("submit", function (e) {
  e.preventDefault(); // 🔴 prevent form submission

  const isValid =
    checkName() &
    checkEmail() &
    checkPassword() &
    checkConfirmPassword();

  if (isValid) {
    alert("Form submitted successfully!");
    form.reset();
  }
});

const toggle = document.querySelector(".toggle");
toggle.addEventListener("click", () => {
  passwordInput.type =
    passwordInput.type === "password" ? "text" : "password";
});
passwordInput.addEventListener("keyup", () => {
  const strengthBar = document.querySelector(".strength span");
  const value = passwordInput.value;

  let strength = 0;
  if (value.length >= 6) strength += 30;
  if (/[A-Z]/.test(value)) strength += 30;
  if (/[0-9]/.test(value)) strength += 20;
  if (/[^A-Za-z0-9]/.test(value)) strength += 20;

  strengthBar.style.width = strength + "%";
  strengthBar.style.background =
    strength < 50 ? "#e63946" : strength < 80 ? "#f4a261" : "#2ecc71";
});
