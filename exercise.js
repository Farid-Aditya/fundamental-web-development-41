//1
let angka = 10;
if (angka % 2 === 0) {
  console.log("bilangan genap");
} else {
  console.log ("bilangan ganjil");
}

//2
let angkaa = 7;
let prima = true
if (angka <= 1) {
  prima = false;
}else {
  for(let i= 2; i < angka;i++){
    if(angka % i === 0) {
      prima = false;
      break;
    }
  }
}
if (prima) {
  console.log(angka + "bilangan prima")
} else {
  console.log(angka + "bukan bilangan prima");
}


//3
let N = 10;
let total = 0;
for (let i = 1; i <= N; i++){
  total = total + i;
}
console.log("Total: "+total);