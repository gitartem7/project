function getPrices() {
  "use strict";
  return {
    prodTypes: [100, 200, 150],
    prodOptions: {
      option0: 0,
      option1: 30,
      option2: 50
    },
    prodProperties: {
      prop1: 40,
      prop2: 15
    }
  };
}

function updatePrice() {
  "use strict";
  var s = document.getElementsByName("prodType"),
    select = s[0],
    qInput = document.getElementById("quantity"),
    optionDiv = document.getElementById("optionDiv"),
    checkboxDiv = document.getElementById("checkboxDiv"),
    optionSelect = document.getElementById("prodOption"),
    checkboxes = document.querySelectorAll("#checkboxDiv input"),
    prodPrice = document.getElementById("prodPrice"),
    prices = getPrices(),
    priceIndex = parseInt(select.value, 10) - 1,
    quantity = parseInt(qInput.value, 10),
    price = 0,
    optionPrice = 0,
    propPrice = 0,
    i;

  if (isNaN(quantity) || quantity < 1) {
    quantity = 0;
  }

  if (priceIndex >= 0 && priceIndex < prices.prodTypes.length) {
    price = prices.prodTypes[priceIndex];
  }

  if (select.value === "1") {
    optionDiv.style.display = "none";
    checkboxDiv.style.display = "none";
  } else if (select.value === "2") {
    optionDiv.style.display = "block";
    checkboxDiv.style.display = "none";

    optionPrice = parseInt(optionSelect.value, 10);
    if (isNaN(optionPrice)) {
      optionPrice = 0;
    }
    price += optionPrice;
  } else {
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
  }

  price = price * quantity;
  prodPrice.textContent = "Стоимость: " + price + " ₽";
}

function init() {
  "use strict";
  var select = document.getElementsByName("prodType")[0],
    qInput = document.getElementById("quantity"),
    optionSelect = document.getElementById("prodOption"),
    checkboxes = document.querySelectorAll("#checkboxDiv input"),
    i;

  select.addEventListener("change", updatePrice);
  qInput.addEventListener("input", updatePrice);
  optionSelect.addEventListener("change", updatePrice);

  for (i = 0; i < checkboxes.length; i += 1) {
    checkboxes[i].addEventListener("change", updatePrice);
  }

  updatePrice();
}

document.addEventListener("DOMContentLoaded", init);
