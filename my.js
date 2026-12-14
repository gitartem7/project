"use strict";

function getPrices() {
  return {
    prodTypes: [100, 200, 150],
    prodOptions: {
      option2: 10,
      option3: 5
    },
    prodProperties: {
      prop1: 1,
      prop2: 2
    }
  };
}

function updatePrice() {
  var s = document.getElementsByName("prodType");
  var select = s[0];
  var price = 0;
  var prices = getPrices();
  var priceIndex = parseInt(select.value, 10) - 1;
  var radioDiv = document.getElementById("radios");
  var checkDiv = document.getElementById("checkboxes");
  var radios = document.getElementsByName("prodOptions");
  var checkboxes = document.querySelectorAll("#checkboxes input");
  var prodPrice = document.getElementById("prodPrice");
  var i;
  var optionPrice;
  var propPrice;

  if (priceIndex >= 0 && priceIndex < prices.prodTypes.length) {
    price = prices.prodTypes[priceIndex];
  }

  if (select.value === "3") {
    radioDiv.style.display = "block";
    checkDiv.style.display = "none";

    for (i = 0; i < radios.length; i += 1) {
      if (radios[i].checked) {
        optionPrice = prices.prodOptions[radios[i].value];
        if (typeof optionPrice === "number") {
          price += optionPrice;
        }
      }
    }
  } else {
    radioDiv.style.display = "none";
    checkDiv.style.display = "block";

    for (i = 0; i < checkboxes.length; i += 1) {
      if (checkboxes[i].checked) {
        propPrice = prices.prodProperties[checkboxes[i].name];
        if (typeof propPrice === "number") {
          price += propPrice;
        }
      }
    }
  }

  prodPrice.textContent = "Стоимость: " + price + " ₽";
}

function init() {
  var s = document.getElementsByName("prodType");
  var select = s[0];
  var radios = document.getElementsByName("prodOptions");
  var checkboxes = document.querySelectorAll("#checkboxes input");
  var i;

  select.addEventListener("change", updatePrice);

  for (i = 0; i < radios.length; i += 1) {
    radios[i].addEventListener("change", updatePrice);
  }

  for (i = 0; i < checkboxes.length; i += 1) {
    checkboxes[i].addEventListener("change", updatePrice);
  }

  updatePrice();
}

document.addEventListener("DOMContentLoaded", init);
