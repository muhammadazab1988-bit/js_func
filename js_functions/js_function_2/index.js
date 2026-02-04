let amount = 0;
function chargeMobile() {
  let enterAmount = +prompt("Enter Amount : ");
  amount = enterAmount;
  let serviceFee = 2;
  console.log("Service Fee : " + serviceFee + "%");
  let startingAmount = amount + serviceFee;
  console.log("Starting Amount : " + startingAmount);
  let vat = 0.14 * startingAmount;
  let finalAmount = startingAmount + vat;
  console.log("Final Amount After (14% VAT) : " + finalAmount);
}
