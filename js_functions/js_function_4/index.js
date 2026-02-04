let amount = 0;
function CurrencyEx() {
  let enterUsAmount = +prompt("Enter USD Amount : ");
  console.log("USD Amount : " + enterUsAmount + " $");
  let rate = enterUsAmount * 48;
  let commission = 0.03 * rate;
  rate = rate - commission;
  console.log("US Dollar = " + rate + " EGP");
}
