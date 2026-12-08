const fruits = ['anggur','jeruk','nanas'];
for (let i = 0; i < fruits.length; i++); {
  console.log(i);
  console.log(fruits[i]); // fruits [0] ---> [1]---
}

// for ... of
const drinks = ['es teh','air mineral','es teller'];
for (let item of drinks) {
  console.log(item);
}

const numbers = [100,50,10];
// .forEach
numbers.forEach((item,idx) => {
  console.log(item);
  console.log(idx);
})

//map 
const newNumbers = numbers.map((item,index) => {
  return item * 2;
});

console.log(newNumbers);

//filter
const alphabets = ['a','b','c','d','e'];
const filteredAlphabets = alphabets.filter((item, index) => {
  if (item === 'a') return item;
})
console.log(filteredAlphabets);