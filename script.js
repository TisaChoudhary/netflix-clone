const form = document.querySelector("#email-form");
const email = document.querySelector("#email");
const message = document.querySelector("#form-message");

form.addEventListener("submit", (event) => {
  event.preventDefault();

  if (!email.checkValidity()) {
    message.textContent = "Please enter a valid email address.";
    message.style.color = "#ffa00a";
    email.focus();
    return;
  }

  message.textContent = "Great. Your Netflix-style signup is ready to continue.";
  message.style.color = "#46d369";
  form.reset();
});
