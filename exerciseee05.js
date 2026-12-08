//find lowest & highest
function FindLowestHighest(numbers) {
  let lowest = numbers[0]; //3
  let highest = numbers [0]; // 3
  let totalNumbers = numbers [0] // 3
  for (let i = 1; i < numbers.length; i++) {
    if (numbers[i] < lowest) lowest = numbers[i];
    if (numbers[i] > highest) highest = numbers[i]
   totalNumbers += numbers[i];
  }
  return `lowest number is ${lowest}, Highest numbers is ${highest}. Average nmbers is ${totalNumbers / numbers.length}`;
}

console.log(FindLowestHighest([3, 15, 5, 1, 7, 9]));







/*
// join array to string
function ConcateArrString(arrStr) {
  // 1. keluarkan string paling akhir dan tampung kedalam variabel baru
  let lastStr = arrStr.pop();

  // 2. join deret string dan tambahkan string yang paling akhir
return `${arrStr.join(`, `)}, and ${lastStr}`;
}
console.log(
  ConcateArrString(['anggur','jeruk','nanas','mangga','stroberi']),
);
function ConcateArrStringWithout(arrStr) {
  let concateStr = '';

  arrStr.forEach((val,idx)=> {
    if (idx === arrStr.length - 1) {

    }
    
  });
}




// 5.
function AddItemArray(arrNumbers, newItem) {
  if(arrNumbers.includes(newItem)== false) arrNumbers.push(newItem);
  return arrNumbers;
};
console.log(AddItemArray([1, 2, 3, 4], 100));



*/