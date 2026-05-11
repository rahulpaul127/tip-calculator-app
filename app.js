const billInput = document.getElementById('bill');
const customTipInput = document.getElementById('custom-tip');
const peopleInput = document.getElementById('people');
const tipBtns = document.querySelectorAll('.tip-btn');
const tipAmountDisplay = document.getElementById('tip-amount');
const totalAmountDisplay = document.getElementById('total-amount');
const resetBtn = document.getElementById('reset-btn');
const peopleGroup = document.querySelector('.people-group');

let billValue = 0;
let tipValue = 0;
let peopleValue = 0;

// Initialize inputs
billInput.addEventListener('input', setBillValue);
customTipInput.addEventListener('input', setCustomTipValue);
peopleInput.addEventListener('input', setPeopleValue);
resetBtn.addEventListener('click', reset);

tipBtns.forEach(btn => {
  btn.addEventListener('click', handleClick);
});

// Prevent invalid characters
const invalidChars = ['e', 'E', '+', '-'];
billInput.addEventListener('keydown', (e) => {
  if (invalidChars.includes(e.key)) {
    e.preventDefault();
  }
});

customTipInput.addEventListener('keydown', (e) => {
  if (invalidChars.includes(e.key) || e.key === '.') {
    e.preventDefault();
  }
});

peopleInput.addEventListener('keydown', (e) => {
  if (invalidChars.includes(e.key) || e.key === '.') {
    e.preventDefault();
  }
});

function setBillValue() {
  billValue = parseFloat(billInput.value);
  if (isNaN(billValue) || billValue < 0) {
    billValue = 0;
  }
  calculate();
}

function handleClick(event) {
  // Remove active class from all
  tipBtns.forEach(btn => {
    btn.classList.remove('active');
  });

  // Clear custom input if button clicked
  customTipInput.value = '';

  // Add active class to clicked
  event.target.classList.add('active');
  tipValue = parseFloat(event.target.dataset.tip);

  calculate();
}

function setCustomTipValue() {
  // Remove active class from buttons when typing in custom
  tipBtns.forEach(btn => {
    btn.classList.remove('active');
  });

  tipValue = parseFloat(customTipInput.value);
  if (isNaN(tipValue) || tipValue < 0) {
    tipValue = 0;
  }
  calculate();
}

function setPeopleValue() {
  peopleValue = parseInt(peopleInput.value);

  if (isNaN(peopleValue) || peopleValue < 0) {
    peopleValue = 0;
  }

  if (peopleValue === 0 && peopleInput.value !== '') {
    peopleGroup.classList.add('error');
  } else {
    peopleGroup.classList.remove('error');
  }

  calculate();
}

function calculate() {
  if (peopleValue >= 1) {
    const tipAmount = (billValue * tipValue) / 100 / peopleValue;
    const totalAmount = (billValue + (billValue * tipValue) / 100) / peopleValue;

    tipAmountDisplay.innerText = `$${tipAmount.toFixed(2)}`;
    totalAmountDisplay.innerText = `$${totalAmount.toFixed(2)}`;
  } else {
    tipAmountDisplay.innerText = '$0.00';
    totalAmountDisplay.innerText = '$0.00';
  }

  // Enable reset button if any input has value
  if (billValue > 0 || tipValue > 0 || peopleValue > 0 || billInput.value !== '' || peopleInput.value !== '' || customTipInput.value !== '') {
    resetBtn.disabled = false;
  } else {
    resetBtn.disabled = true;
  }
}

function reset() {
  billInput.value = '';
  customTipInput.value = '';
  peopleInput.value = '';

  billValue = 0;
  tipValue = 0;
  peopleValue = 0;

  tipAmountDisplay.innerText = '$0.00';
  totalAmountDisplay.innerText = '$0.00';

  tipBtns.forEach(btn => {
    btn.classList.remove('active');
  });

  peopleGroup.classList.remove('error');
  resetBtn.disabled = true;
}
