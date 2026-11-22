// ===== Task 1: Annual Membership Cost =====
const tierRadios = document.querySelectorAll('input[name="tier"]');
const annualCostMessage = document.getElementById('annual-cost-message');

function updateAnnualCost(event) {
  const monthlyPrice = Number(event.target.dataset.monthly);
  const annualCost = monthlyPrice * 12;

  if (annualCost === 0) {
    annualCostMessage.textContent = 'Annual cost: $0 per year (free tier).';
  } else {
    annualCostMessage.textContent = 'Annual cost: $' + annualCost + ' per year.';
  }
}

tierRadios.forEach(function (radio) {
  radio.addEventListener('change', updateAnnualCost);
});

// ===== Task 2: Show / Hide Password Toggle =====
const passwordInput = document.getElementById('password');
const showPasswordCheckbox = document.getElementById('show-password-checkbox');

showPasswordCheckbox.addEventListener('change', function () {
  if (showPasswordCheckbox.checked) {
    passwordInput.type = 'text';
  } else {
    passwordInput.type = 'password';
  }
});

// ===== Task 3: Textarea Character Counter =====
const commentsBox = document.getElementById('comments');
const charCounter = document.getElementById('char-counter');

commentsBox.addEventListener('input', function () {
  const count = commentsBox.value.length;
  charCounter.textContent = count + ' characters';
});

// ===== Task 4: In-Page Error Validation Before Submit =====
const registrationForm = document.getElementById('registration-form');
const errorContainer = document.getElementById('error-container');

function handleFormSubmit(event) {
  const errors = [];

  const fullName = document.getElementById('fullname').value.trim();
  const email = document.getElementById('email').value.trim();
  const username = document.getElementById('username').value.trim();
  const password = document.getElementById('password').value;
  const termsAccepted = document.getElementById('terms').checked;

  const emailPattern = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

  if (fullName.length < 2) {
    errors.push('Full Legal Name must be at least 2 characters.');
  }
  if (!emailPattern.test(email)) {
    errors.push('Please enter a valid email address (e.g. user@domain.com).');
  }
  if (username.length < 4 || username.length > 20) {
    errors.push('Preferred Username must be between 4 and 20 characters.');
  }
  if (password.length < 8) {
    errors.push('Account Password must be at least 8 characters.');
  }
  if (!termsAccepted) {
    errors.push('You must agree to the Terms of Service.');
  }
 // Clear any errors from a previous attempt
  errorContainer.textContent = '';

  if (errors.length > 0) {
    event.preventDefault();

    const errorList = document.createElement('ul');
    errors.forEach(function (message) {
      const item = document.createElement('li');
      item.textContent = message;
      errorList.appendChild(item);
    });

    errorContainer.appendChild(errorList);
    errorContainer.scrollIntoView({ behavior: 'smooth', block: 'start' });
  }
}

registrationForm.addEventListener('submit', handleFormSubmit);
