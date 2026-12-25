const form = document.getElementById('contact-form');
const submitBtn = document.getElementById('submit-btn');
const statusEl = document.getElementById('form-status');

const nameInput = document.getElementById('name');
const emailInput = document.getElementById('email');
const messageInput = document.getElementById('message');

const nameError = document.getElementById('name-error');
const emailError = document.getElementById('email-error');
const messageError = document.getElementById('message-error');

let isSubmitting = false;

function clearErrors() {
  nameError.textContent = '';
  emailError.textContent = '';
  messageError.textContent = '';
  statusEl.textContent = '';
}

function validateEmail(value) {
  return /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(value);
}

form.addEventListener('submit', (event) => {
  event.preventDefault();
  if (isSubmitting) return;

  clearErrors();

  const name = nameInput.value.trim();
  const email = emailInput.value.trim();
  const message = messageInput.value.trim();

  let hasError = false;

  if (!name) {
    nameError.textContent = 'Please enter your name.';
    hasError = true;
  }

  if (!email) {
    emailError.textContent = 'Please enter your email address.';
    hasError = true;
  } else if (!validateEmail(email)) {
    emailError.textContent = 'Please enter a valid email address.';
    hasError = true;
  }

  if (!message) {
    messageError.textContent = 'Please enter a short message.';
    hasError = true;
  }

  if (hasError) return;

  isSubmitting = true;
  submitBtn.disabled = true;
  submitBtn.textContent = 'Sending...';

  // Demo client-side completion (replace with your form endpoint if needed)
  setTimeout(() => {
    statusEl.textContent = 'Thanks! Your message has been recorded.';
    form.reset();
    isSubmitting = false;
    submitBtn.disabled = false;
    submitBtn.textContent = 'Send Message';
  }, 600);
});
