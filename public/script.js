const form = document.querySelector("#quote-form");
const statusEl = document.querySelector("#form-status");

function setError(fieldName, message) {
  const errorEl = document.querySelector(`[data-error-for="${fieldName}"]`);
  if (errorEl) {
    errorEl.textContent = message;
  }
}

function clearErrors() {
  document.querySelectorAll(".error").forEach((errorEl) => {
    errorEl.textContent = "";
  });
  statusEl.textContent = "";
}

function isValidEmail(value) {
  return /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(value);
}

function validateForm(formData) {
  let isValid = true;
  const selectedServices = form.querySelectorAll('input[name="services"]:checked');
  const fields = {
    name: String(formData.get("name") || "").trim(),
    email: String(formData.get("email") || "").trim(),
    phone: String(formData.get("phone") || "").trim(),
    location: String(formData.get("location") || "").trim(),
    message: String(formData.get("message") || "").trim()
  };

  if (fields.name.length < 2) {
    setError("name", "Please enter your name.");
    isValid = false;
  }

  if (!isValidEmail(fields.email)) {
    setError("email", "Please enter a valid email address.");
    isValid = false;
  }

  if (fields.phone.length < 8) {
    setError("phone", "Please enter a phone number we can use.");
    isValid = false;
  }

  if (fields.location.length < 2) {
    setError("location", "Please add the garden location.");
    isValid = false;
  }

  if (!selectedServices.length) {
    setError("services", "Please choose at least one service.");
    isValid = false;
  }

  if (fields.message.length < 20) {
    setError("message", "Please add a little more detail about the garden.");
    isValid = false;
  }

  return { isValid, fields };
}

form.addEventListener("submit", (event) => {
  event.preventDefault();
  clearErrors();

  const formData = new FormData(form);
  const { isValid, fields } = validateForm(formData);

  if (!isValid) {
    statusEl.textContent = "Please check the highlighted details before sending.";
    return;
  }

  form.reset();
  statusEl.textContent = `Thanks, ${fields.name}. Your demo quote request is ready to send once a real form endpoint is connected.`;
});
