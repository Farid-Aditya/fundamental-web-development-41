// ARRAY METHODS
const numbers = [1,2,3,4,5];
//push : menambahkan item baru di index terakhir array
numbers.push(1000);
console.log(numbers);

// .unshift : menambahkan item baru di index paling awal array
numbers.unshift(0);
console.log(numbers);

const randomArr = ['banten',true,1000];
//.shift : menghapus item diindex paling awal
randomArr.shift();
console.log(randomArr);

//pop : menghapus index dipaling akhir
randomArr.pop();
console.log(randomArr);
//splice : menambahkan,merubah,menghapus item diarray
// .splice(startIndex,totalDataToDelete,newData,newData,newData,...);
const fruits =['nanas','anggur','jeruk'];
fruits.splice(0, 2);
console.log(fruits);

const cars = ['toyota','daihatsu','honda'];
cars.splice(1, 1, 'wuling','jaecoo');

const vegetables = ['kol','brokoli','wortel'];
vegetables.splice(2,0,'sawi');
console.log(vegetables);

// .concat : menghapus 2 array
const nums1 = [1,2,3];
const nums2 = [111,222,333];
const num3 = [111,222,333];
const result = nums1.concat(nums2,num3);
console.log(result);

//slice
const programInPurwadhika = ['JCWD','JCDM','JCBDA','JCAI']
console.log(programInPurwadhika.slice(0, 3));// slice dari 0-2

//.includes : mengecek  suatu data didalam array
const students = ['maharani','adrian','daffa'];
console.log(students.includes('daffa'));
