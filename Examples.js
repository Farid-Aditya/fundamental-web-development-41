let input = '6287822114455'
let output = input.valueOf(0,-3) + '***'
console.log(`input : ${input}\nooutput: ${output}`)


// step -01ndeklarasi input 
const phoneNumber = 6287822114455;

//step-02 konversi ke string
const phoneNumberToString = phoneNumber.toString();

//step-03 ambil digit phone number yang ingin ditampilkan
const showPhoneNumber = phoneNumberToString.slice(0, phoneNumberToString.length-3);
console.log(`${showPhoneNumber}***`);