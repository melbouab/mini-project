const form = document.getElementById("form");
const password1El = document.getElementById("password1");
const password2El = document.getElementById("password2");
const messageContainer = document.querySelector(".message-container");
const message = document.getElementById("message");

let isValid = false;
let passwordsMatch = false;
function validateForm() {
  isValid = form.checkVisibility();
  if (!isValid) {
    // Style main message for an errorme
    message.textContent = "plase fill ou all feilds .";
    message.style.color = "red";
    messageContainer.style.borderColor = "red";
    return;
  }
  //   check to see if password match
  if (password1El.value === password2El.value) {
    passwordsMatch = true;
  } else {
    passwordsMatch = false;
    messageContainer.textContent = "Make sur passewords match";
    messageContainer.style.borderColor = "red";
    password1El.style.borderColor = "red";
    password2El.style.borderColor = "red";
    return;
  }
  // If form is valid and passwords match
  if (isValid && passwordsMatch) {
    // Style main message for success
    message.textContent = "Successfully Registered!";
    message.style.color = "green";
    messageContainer.style.borderColor = "green";
    password1El.style.borderColor = "green";
    password2El.style.borderColor = "green";
    return;
  }
}

function storeform() {
  const user = {
    name: form.name.value,
    phone: form.phone.value,
    email: form.email.value,
    website: form.website.value,
    password: form.password.value,
  };
}

function processFormData(e) {
  e.preventDefault();
  //   validat form
  validateForm();
  if (isValid && passwordsMatch) {
    storeform();
  }
}

// Event Listner
form.addEventListener("submit", processFormData);
