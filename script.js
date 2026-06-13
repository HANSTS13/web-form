const form = document.getElementById("studentForm");
const nameInput = document.getElementById("name");
const email = document.getElementById("email");
const phone = document.getElementById("phone");
const dob = document.getElementById("dob");
const course = document.getElementById("course");
const message = document.getElementById("message");
const terms = document.getElementById("terms");
const successMessage = document.getElementById("successMessage");

function showError(input, message) {
  const formGroup = input.closest(".form-group");
  const small = formGroup.querySelector("small");

  small.textContent = message;
  input.classList.add("input-error");
  input.classList.remove("input-success");
}

function showSuccess(input) {
  const formGroup = input.closest(".form-group");
  const small = formGroup.querySelector("small");

  small.textContent = "";
  input.classList.remove("input-error");
  input.classList.add("input-success");
}

function validateForm() {
  let isValid = true;

  if (nameInput.value.trim().length < 3) {
    showError(nameInput, "Name must be at least 3 characters.");
    isValid = false;
  } else {
    showSuccess(nameInput);
  }

  if (!email.value.includes("@") || !email.value.includes(".")) {
    showError(email, "Enter a valid email address.");
    isValid = false;
  } else {
    showSuccess(email);
  }

  if (!/^[0-9]{10}$/.test(phone.value.trim())) {
    showError(phone, "Phone number must be exactly 10 digits.");
    isValid = false;
  } else {
    showSuccess(phone);
  }

  if (dob.value === "") {
    showError(dob, "Please select your date of birth.");
    isValid = false;
  } else {
    showSuccess(dob);
  }

  if (course.value === "") {
    showError(course, "Please select a course.");
    isValid = false;
  } else {
    showSuccess(course);
  }

  const gender = document.querySelector("input[name='gender']:checked");
  const genderError = document.getElementById("genderError");

  if (!gender) {
    genderError.textContent = "Please select your gender.";
    isValid = false;
  } else {
    genderError.textContent = "";
  }

  const skills = document.querySelectorAll("input[name='skills']:checked");
  const skillsError = document.getElementById("skillsError");

  if (skills.length === 0) {
    skillsError.textContent = "Please select at least one skill.";
    isValid = false;
  } else {
    skillsError.textContent = "";
  }

  if (message.value.trim().length < 20) {
    showError(message, "Message must be at least 20 characters.");
    isValid = false;
  } else {
    showSuccess(message);
  }

  const termsError = document.getElementById("termsError");

  if (!terms.checked) {
    termsError.textContent = "You must agree before submitting.";
    isValid = false;
  } else {
    termsError.textContent = "";
  }

  return isValid;
}

form.addEventListener("submit", function(event) {
  event.preventDefault();

  successMessage.textContent = "";

  if (validateForm()) {
    successMessage.textContent = "Form submitted successfully!";
    form.reset();

    const inputs = form.querySelectorAll("input, select, textarea");
    inputs.forEach(function(input) {
      input.classList.remove("input-success");
    });
  }
});