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
