const form = document.getElementById("formId");

const name = document.getElementById("name");
const email = document.getElementById("email");
const phone = document.getElementById("phone");
const password = document.getElementById("password");
const confirmPassword = document.getElementById("confirmPassword");

const nameError = document.getElementById("nameError");
const emailError = document.getElementById("emailError");
const phoneError = document.getElementById("phoneError");
const passwordError = document.getElementById("passwordError");
const confirmPasswordError = document.getElementById("confirmPasswordError");

const successMessage = document.getElementById("successMessage");

// Full Name Validation
function validateName() {
  if (name.value.trim() === "") {
    nameError.textContent = "Full name is required";
    name.classList.add("is-invalid");
    name.classList.remove("is-valid");

    return false;
  } else if (name.value.trim().length < 3) {
    nameError.textContent = "Name must contain at least 3 characters";

    name.classList.add("is-invalid");
    name.classList.remove("is-valid");

    return false;
  } else {
    nameError.textContent = "";
    name.classList.remove("is-invalid");
    name.classList.add("is-valid");

    return true;
  }
}

// Email Validation
function validateEmail() {
  const emailPattern = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

  if (email.value.trim() === "") {
    emailError.textContent = "Email is required";
    email.classList.add("is-invalid");
    email.classList.remove("is-valid");

    return false;
  } else if (!emailPattern.test(email.value.trim())) {
    emailError.textContent = "Enter a valid email address";
    email.classList.add("is-invalid");
    email.classList.remove("is-valid");

    return false;
  } else {
    emailError.textContent = "";
    email.classList.remove("is-invalid");
    email.classList.add("is-valid");

    return true;
  }
}

// Phone Validation
function validatePhone() {
  const phonePattern = /^[0-9]{10}$/;

  if (phone.value.trim() === "") {
    phoneError.textContent = "Phone number is required";
    phone.classList.add("is-invalid");
    phone.classList.remove("is-valid");

    return false;
  } else if (!phonePattern.test(phone.value.trim())) {
    phoneError.textContent = "Phone number must contain exactly 10 digits";

    phone.classList.add("is-invalid");
    phone.classList.remove("is-valid");

    return false;
  } else {
    phoneError.textContent = "";
    phone.classList.remove("is-invalid");
    phone.classList.add("is-valid");

    return true;
  }
}

// Password Validation
function validatePassword() {
  if (password.value === "") {
    passwordError.textContent = "Password is required";
    password.classList.add("is-invalid");
    password.classList.remove("is-valid");

    return false;
  } else if (password.value.length < 6) {
    passwordError.textContent = "Password must contain at least 6 characters";

    password.classList.add("is-invalid");
    password.classList.remove("is-valid");

    return false;
  } else {
    passwordError.textContent = "";
    password.classList.remove("is-invalid");
    password.classList.add("is-valid");

    return true;
  }
}

// Confirm Password Validation
function validateConfirmPassword() {
  if (confirmPassword.value === "") {
    confirmPasswordError.textContent = "Please confirm your password";

    confirmPassword.classList.add("is-invalid");
    confirmPassword.classList.remove("is-valid");

    return false;
  } else if (confirmPassword.value !== password.value) {
    confirmPasswordError.textContent = "Passwords do not match";

    confirmPassword.classList.add("is-invalid");
    confirmPassword.classList.remove("is-valid");

    return false;
  } else {
    confirmPasswordError.textContent = "";
    confirmPassword.classList.remove("is-invalid");
    confirmPassword.classList.add("is-valid");

    return true;
  }
}

// Real-time validation
name.addEventListener("input", validateName);

email.addEventListener("input", validateEmail);

phone.addEventListener("input", validatePhone);

password.addEventListener("input", function () {
  validatePassword();

  if (confirmPassword.value !== "") {
    validateConfirmPassword();
  }
});

confirmPassword.addEventListener("input", validateConfirmPassword);

// Form Submit
form.addEventListener("submit", function (event) {
  event.preventDefault();

  const validName = validateName();
  const validEmail = validateEmail();
  const validPhone = validatePhone();
  const validPassword = validatePassword();
  const validConfirmPassword = validateConfirmPassword();

  if (
    validName &&
    validEmail &&
    validPhone &&
    validPassword &&
    validConfirmPassword
  ) {
    successMessage.style.display = "block";

    form.reset();

    name.classList.remove("is-valid");
    email.classList.remove("is-valid");
    phone.classList.remove("is-valid");
    password.classList.remove("is-valid");
    confirmPassword.classList.remove("is-valid");
  } else {
    successMessage.style.display = "none";
  }
});
