/*
buat program untuk menghitung total belanja customer dengan ketentuan :
1. apabila total belanja >= 300000 dan memiliki member -> akan mendapatkan diskon sebesar 5%
2. apabila total belnja >= 300000 da tidak memiliki member -> akan mendapatkan diskon sebesar 3%
3. apabila total belanja <300000 (member/non member) -
*/

// 1
const TotalPrice = 210000;
const isMember = true;
const minPurchase = 300000;
let discount = 0;
let deduction = 0;
let totalPayment = 0;

if (TotalPrice >= minPurchase && isMembermember === true) {
  discount = 0.05;
  deduction = TotalPrice * discount;
  totalPayment = TotalPrice - deduction;
} else if (TotalPrice >= minPurchase && isMember === false) {
discount = 0.03;
  deduction = TotalPrice * discount;
  totalPayment = totalPrice - deduction;
} else {
  discount = 0;
  deduction = TotalPrice * discount;
  totalPayment = TotalPrice - deduction;
}
console.log(`
  Total Belanja: ${TotalPrice} \n
  potongan: ${deduction} \n
  total Bayar: ${totalPayment}`);

