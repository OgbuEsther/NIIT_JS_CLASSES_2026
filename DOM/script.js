// ============================================
// STEP 1: Grab the elements we need from the DOM
// ============================================
const form = document.getElementById("signupForm");

const nameInput = document.getElementById("name");
const emailInput = document.getElementById("email");
const phoneInput = document.getElementById("phone");
const passwordInput = document.getElementById("password");

// ============================================
// STEP 2: Helper functions to show / clear errors
// ============================================
function showError(input, message) {
  // Each input has an error <small> with the id "<inputId>Error"
  const errorEl = document.getElementById(input.id + "Error");
  errorEl.textContent = message;
  input.classList.add("invalid");
  input.classList.remove("valid");
}

function showSuccess(input) {
  const errorEl = document.getElementById(input.id + "Error");
  errorEl.textContent = "";
  input.classList.remove("invalid");
  input.classList.add("valid");
}

// ============================================
// STEP 3: One validation function per field
// Each returns true (valid) or false (invalid)
// ============================================
function validateName() {
  const value = nameInput.value.trim(); // trim() removes extra spaces

  if (value === "") {
    showError(nameInput, "Name is required");
    return false;
  }
  if (value.length < 2) {
    showError(nameInput, "Name must be at least 2 characters");
    return false;
  }
  showSuccess(nameInput);
  return true;
}

function validateEmail() {
  const value = emailInput.value.trim();

  // Simple email pattern: something@something.something
  const emailPattern = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

  if (value === "") {
    showError(emailInput, "Email is required");
    return false;
  }
  if (!emailPattern.test(value)) {
    showError(emailInput, "Enter a valid email address");
    return false;
  }
  showSuccess(emailInput);
  return true;
}

function validatePhone() {
  const value = phoneInput.value.trim();

  // Nigerian format: 11 digits starting with 0 (e.g. 08012345678)
  // or +234 followed by 10 digits (e.g. +2348012345678)
  const phonePattern = /^(0\d{10}|\+234\d{10})$/;

  if (value === "") {
    showError(phoneInput, "Phone number is required");
    return false;
  }
  if (!phonePattern.test(value)) {
    showError(phoneInput, "Enter a valid phone number e.g. 08012345678");
    return false;
  }
  showSuccess(phoneInput);
  return true;
}

function validatePassword() {
  const value = passwordInput.value;

  if (value === "") {
    showError(passwordInput, "Password is required");
    return false;
  }
  if (value.length < 8) {
    showError(passwordInput, "Password must be at least 8 characters");
    return false;
  }
  if (!/[A-Z]/.test(value)) {
    showError(passwordInput, "Include at least one uppercase letter");
    return false;
  }
  if (!/[0-9]/.test(value)) {
    showError(passwordInput, "Include at least one number");
    return false;
  }
  showSuccess(passwordInput);
  return true;
}

// ============================================
// STEP 4: Live validation (runs while the user types)
// "blur" fires when the user leaves a field
// ============================================
nameInput.addEventListener("blur", validateName);
emailInput.addEventListener("blur", validateEmail);
phoneInput.addEventListener("blur", validatePhone);
passwordInput.addEventListener("blur", validatePassword);

// ============================================
// STEP 5: Handle form submission
// ============================================
form.addEventListener("submit", function (event) {
  // Stop the page from refreshing
  event.preventDefault();

  // Run ALL validations (store results first so every field shows its error)
  const isNameValid = validateName();
  const isEmailValid = validateEmail();
  const isPhoneValid = validatePhone();
  const isPasswordValid = validatePassword();

  const isFormValid =
    isNameValid && isEmailValid && isPhoneValid && isPasswordValid;

  if (!isFormValid) {
    return; // stop here, don't collect data
  }

  // ============================================
  // STEP 6: Data collection
  // ============================================

  // Option A: build the object manually
  const userData = {
    name: nameInput.value.trim(),
    email: emailInput.value.trim(),
    phone: phoneInput.value.trim(),
    password: passwordInput.value,
  };

  // Option B: use FormData (reads every input that has a "name" attribute)
  // const formData = new FormData(form);
  // const userData = Object.fromEntries(formData.entries());

  console.log("Collected data:", userData);

  // In a real app you'd send it to a backend, like this:
  // fetch("https://your-api.com/signup", {
  //   method: "POST",
  //   headers: { "Content-Type": "application/json" },
  //   body: JSON.stringify(userData),
  // });

  alert("Form submitted successfully! Check the console for the data.");

  // Clear the form and the green borders
  form.reset();
  [nameInput, emailInput, phoneInput, passwordInput].forEach((input) =>
    input.classList.remove("valid", "invalid")
  );
});