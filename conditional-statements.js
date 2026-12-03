 // conditional statements : untuk memberikan keputusaan
// if
const age = 17;
if (age >= 17) {
  console.log('you can create an identity card');
  console.log('>>>');
};

if (age >= 17) console.log('you can create identity card');

//if else

// syntax: 

// if(condition){
//   block of code
// }else{

// }else{
//   block of code
// }
//  */
const totalPrice = 100000
const paymentCustomer = 50000
if (paymentCustomer > totalPrice){
  console.log('payment suces')
}else{
  console.log('payment failed');
}
// nested if

// syntax:
// if (condition){
//   block of code
// }else if (condition){
//   block of code
// }else if(condition){
//   block of code
// }...{
// }else{
//   block of code
// }

const examScore = 50;
if(examScore >= 90){
  console.log('grade: A')
}else if(examScore >= 80){
console.log('grade: B')
}else if(examScore >= 70){
console.log('grade: c')
}else{
  console.log('grade : D')
};

//switch case
const grade = 'A';

switch(grade){
  case 'A':
    console.log('Excellent');
    break;
    case 'B':
      console.log('good');
      break;
      case 'C':
        console.log('average');
        break;
        default:
          console.log('lower')
}



