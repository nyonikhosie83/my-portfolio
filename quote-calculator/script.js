const service = document.getElementById("service");
const quantity = document.getElementById("quantity");
const calculateBtn = document.getElementById("calculateBtn");
const result = document.getElementById("result");

calculateBtn.addEventListener("click", function () {
  const price = Number(service.value);
  const qty = Number(quantity.value);
  const total = price * qty;
  result.textContent = "Your total is R" + total;
});