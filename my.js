function getPrices() {
  "use strict";
  return {
    prodTypes: [100, 200, 150],
    prodOptions: {
      option1: 0,
      option2: 30,
      option3: 50
    },
    prodProperties: {
      prop1: 40,
      prop2: 15
    }
  };
}

function updatePrice() {
  "use strict";
  var prodTypeSelect = document.getElementsByName("prodType")[0],
    quantityInput = document.getElementById("quantity"),
    optionDiv = document.getElementById("optionDiv"),
    checkboxDiv = document.getElementById("checkboxDiv"),
    optionSelect = document.getElementById("prodOption"),
    checkboxes = document.querySelectorAll("#checkboxDiv input"),
    prodPrice = document.getElementById("prodPrice"),
    prices = getPrices(),
    priceIndex = parseInt(prodTypeSelect.value, 10) - 1,
    quantity = 0,
    price = 0,
    optionPrice = 0,
    propPrice = 0,
    i;

  if (/^\d+$/.test(quantityInput.value)) {
    quantity = parseInt(quantityInput.value, 10);
  }
  if (quantity < 1) {
    quantity = 0;
  }

  if (priceIndex >= 0 && priceIndex < prices.prodTypes.length) {
    price = prices.prodTypes[priceIndex];
  }

  if (prodTypeSelect.value === "2") {
    optionDiv.style.display = "block";
    checkboxDiv.style.display = "none";
    optionPrice = prices.prodOptions[optionSelect.value];
    if (typeof optionPrice === "number") {
      price += optionPrice;
    }
  } else if (prodTypeSelect.value === "3") {
    optionDiv.style.display = "none";
    checkboxDiv.style.display = "block";
    for (i = 0; i < checkboxes.length; i += 1) {
      if (checkboxes[i].checked) {
        propPrice = prices.prodProperties[checkboxes[i].name];
        if (typeof propPrice === "number") {
          price += propPrice;
        }
      }
    }
  } else {
    optionDiv.style.display = "none";
    checkboxDiv.style.display = "none";
  }

  prodPrice.textContent = "Стоимость: " + (price * quantity) + " ₽";
}

function stopSubmit(event) {
  "use strict";
  event.preventDefault();
}

function init() {
  "use strict";
  var form = document.getElementById("calc-form"),
    prodTypeSelect = document.getElementsByName("prodType")[0],
    quantityInput = document.getElementById("quantity"),
    optionSelect = document.getElementById("prodOption"),
    checkboxes = document.querySelectorAll("#checkboxDiv input"),
    i;

  form.addEventListener("submit", stopSubmit);
  prodTypeSelect.addEventListener("change", updatePrice);
  quantityInput.addEventListener("input", updatePrice);
  optionSelect.addEventListener("change", updatePrice);

  for (i = 0; i < checkboxes.length; i += 1) {
    checkboxes[i].addEventListener("change", updatePrice);
  }

  updatePrice();
}

document.addEventListener("DOMContentLoaded", init);
