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
