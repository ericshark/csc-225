
let numberOfCoffees = 1;
let size = 8; 
let style = '';
let pricePerCoffee = 0.0;
const taxRate = 0.088; 


const prices = {
  'espresso': 1.40,
  'latte': { '8': 1.95, '12': 2.35, '16': 2.75 },
  'cappuccino': { '8': 2.00, '12': 2.40, '16': 2.80 },
  'americano': 1.20
};

function setNumberOfCoffees(number) {
  numberOfCoffees = number;
  updatePriceDisplay();
}


function setSize(ounceSize) {
  size = ounceSize;
  updatePriceDisplay();
}


function setStyle(coffeeStyle) {
  style = coffeeStyle;
  updatePriceDisplay();
}
function calculateTotalPrice() {
  if (style === 'espresso' || style === 'americano') {
    pricePerCoffee = prices[style];
  } else {
    pricePerCoffee = prices[style][size];
  }

  if (style === 'americano') {
   
    pricePerCoffee += 0.30 * ((size / 8) - 1);
  }

  let totalPrice = (pricePerCoffee * numberOfCoffees);
  totalPrice += totalPrice * taxRate; 
  return totalPrice;
}
function updatePriceDisplay() {
  let totalPrice = calculateTotalPrice();
  document.Bean.price.value = totalPrice.toFixed(2);
}

function clearOrder() {
  document.Bean.price.value = "0.00";
  numberOfCoffees = 1;
  size = 8;
  style = '';
}

function calculateTotal() {
  let totalPrice = calculateTotalPrice();
  alert("Total price: $" + totalPrice.toFixed(2));
  clearOrder(); 
}
