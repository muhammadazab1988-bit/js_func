let literPrice = 12;
let literUnit = 0;
function EnterLp() {
  let enterLiter = +prompt("Enter Liters & Price Per Liter = 12 EGP : ");

  let startLiterCost = enterLiter * literPrice;

  let discount = 0.05 * startLiterCost;
  let isPayCash = confirm("Want To Pay Cash & Get (-%5) Discount");
  if (isPayCash == true) {
    startLiterCost = startLiterCost - discount;
    console.log("Liters Cost - % 5 : " + startLiterCost + "  EGP");
  }
  let vat = 0.14 * startLiterCost;
  startLiterCost = startLiterCost + vat;
  console.log("Final Price After (14% VAT) : " + startLiterCost + "  EGP");
}

