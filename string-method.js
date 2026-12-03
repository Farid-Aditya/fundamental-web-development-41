//METHOD : code siap pakai, berfungsi untuk manipulasi data
//string methods
//slice
// .slice(startIndex, endIndex)
const description = 'Lorem Ipsum dolor aamet';
console.log(description.slice(0, 5)); // slice index ke -0 sampai ke-4 ---> 'Lorem'
console.log(description.slice(3, 6)); // slice index ke-3 sampai ke-6 ---> 'em'
console.log(description.slice(8, 4)); //outputnya kosong karena startIndex tidak boleh lebih dari endIndex
console.log(description.slice(0, 1000));

// substring
// .substring(startIndex, endIndex)
const title = 'Belajar Pemrograman';
console.log()




//replace
// .replace(findText, newText)
const desc 'Belajar pemrograman Java Script dan Java Script';
console.log(desc.replace('Java Script', 'Typescript'))

//ToUpperCase & ToLowerCase
// .toUpperCase -> mengkonversi menjadi huruf besar
// .toLowerCase -. mengkonversi menjadi huruf kecil

const alphabets = 'abcDEF';
console.log(alphabets.toUpperCase());
console.log(alphabets.toLowerCase());
 
//indexOf & LastIndex
//indexOf -> mencari index suatu data
// .lastIndexOf -> mencari index suatu data

const characters = 'Purwadhika Digital School';
