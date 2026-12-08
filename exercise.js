// 1.fungsi untuk mendapatkan nilai terendah, tertinggi, dan rata-rata dalam suatu array (dengan dan tanpa menggunakan fungsi pengurutan/sort).
// A. menggunakan fungsi sort
let angka = [80, 90, 70, 100, 60];
let urut = [...angka].sort((a, b) => a - b); // mengurutkan angka dari yang  terkecil ke terbesar
let terendah = urut[0]; // mengambil nilai terendah
let tertinggi = urut[urut.length -1];   //mengambil nilai tertinggi

//menghitung rata rata
let total = angka.reduce((jumlah,nilai) => jumlah + nilai,0);  
let rataRata = total/ angka.length;
console.log('nilai terendah:',terendah);
console.log('nilai tertinggi:',tertinggi);
console.log('nilai rata-rata:',rataRata)

/*
1. let angka = membuat array berisi angka.
2 .sort((a,b) => a-b) = mengurutkannangka dari terkecil ke terbesar
3. urut[0] = mengambil angka pertama ( terendah)
4. urut[urut.length -1] = mengambil angka terakhir (tertinggi)
5. reduce() = menjumlahkan seluruh angka
6. total/angka.length = menghitung rata - rata
*/


// B. Tanpa menggunakan sort
function cariNilai(angkaa){
  let terendahh = angkaa[0];
  let tertinggii = angkaa[0];
  let totall = 0;
  for(let i = 0; i < angkaa.length; i++)
  {
    if (angkaa[i] < terendahh) {
      terendahh = angkaa[i];
    }
    if (angkaa[i] > tertinggii) {
      tertinggii = angkaa[i];
    }
    totall += angkaa[i];
  }
  let rataRataa = total / angkaa.length;
  return {
    terendahh,
    tertinggii,
    rataRataa,
  }
}
let hasill = cariNilai([80, 90, 70, 100, 60]);
console.log('nilai terendah :',hasill.terendahh);
console.log('nilai tertinggi :',hasill.tertinggii);
console.log('nilai rata-rata :',hasill.rataRataa)

// 2. Fungsi yang menerima array berisi kata-kata dan mengembalikan sebuah string yang dibentuk dengan menggabungkan kata-kata tersebut, dipisahkan oleh koma, dengan kata terakhir didahului oleh kata 'and'.
function gabunganKata(kata){   //membuat fungsi dengan parameter kata yang menerima array
if(kata.length === 0) {        // memeriksa apakah array kosong
  return "";
}
if(kata.length === 1){         // jika hanya ada satu kata,langsung mengembalikan kata tersebut
  return kata[0];
}
if (kata.length === 2){        //jjika ada dua kata gabungkan dengan and
  return kata[0] + "and " + kata[1];
}
return kata.slice(0, -1).join(", ") +", and " + //mengambil semua kata kecuali kata terakhir, .join menggabungkan kata kata menggunakan koma
kata[kata.length -1];        // mengambil kata teralhir dalam array
 }
 let buah = ["apel", "jeruk", "mangga", "pisang"];
 console.log(gabunganKata(buah));         
 


  // 3. fungsi yang menerima array berisi angka-angka dan mengembalikan angka terkecil kedua.
  function angkaTerkecilKedua(angka) {       // membuat fungsi dengan parameter angka.
    let urutan = [... new Set(angka)] /// menghilangkan angka yang duplikat
    .sort((a,b)=> a-b);  //mengurutkan dari angka terkecil ke terbesar
    if (urutan.length < 2) {          // memerikasa apakah jumlah angka unik kurang dari dua
      return "tidak ada angka terkecil kedua";
    }
    return urutan[1];           // mengambil angka pada indeks 1,yaitu angka terkecil kedua
  }
    let data = [10, 5, 8, 3, 15, 2];
    console.log(angkaTerkecilKedua(data));


    // 4. fungsi untuk menghitung setiap elemen pada posisi yang sama dari dua array bilangan bulat. Asumsikan kedua array memiliki panjang yang sama.
    function jumlahArray(array1, array2) {    
      let hsil = [];                          
      for (let i = 0; i < array1.length; i++) {    
        hsil.push(array1[i] + array2[i]);        
      }
      return hsil;                              
    }
  let angka1 = [1,2,3,4];
  let angka2 = [5,6,7,8];
  console.log(jumlahArray(angka1,angka2));



  // 5. fungsi yang menambahkan elemen ke bagian akhir suatu array. Namun, elemen tersebut hanya boleh ditambahkan jika belum ada di dalam array tersebut.
 function tambahElemen(array,elemen) {
if(!array.includes(elemen)){
  array.push(elemen)
}
return array;
 }

 let buahh = ['apel','pisang','mangga']
  tambahElemen(buahh,"durian")
  tambahElemen(buahh,"sawo")
  console.log(buahh)


  // 6. Tulis sebuah fungsi yang menerima data dari array dengan tipe data campuran dan mengembalikan jumlah semua angka tersebut.
    function jumlahAngka(arr){
      let totalll = 0;
      for (let i = 0; i < arr.length; i++) {
        if (typeof arr[i] === "number") {
          totalll += arr[i];
        }
      }
      return totalll;
    }
    let ddata = [10, 'apel', 20, true, 30,'jeruk', 40];
    console.log(jumlahAngka(ddata));
  // 7. Buatlah sebuah fungsi untuk memasukkan sejumlah bilangan bulat (bukan berupa array) ke dalam sebuah array, dengan menyertakan parameter untuk menentukan ukuran maksimum array tersebut. Array tersebut hanya dapat menampung elemen hingga batas ukuran maksimum yang ditentukan (sebagai contoh, jika ukuran maksimum yang diberikan adalah 5, maka array tersebut hanya dapat berisi 5 elemen).
    function buatArray(maxSize,...angka){
      let hsl = [];
      for (let i = 0; i < angka.length; i++) {
        if(hsl.length < maxSize){
          hsl.push(angka[i]);
        }else {
          break;
        }
      }
      return hsl ;
    }
    let dta = buatArray(5, 10, 20, 30, 40, 50, 60, 70);
    console.log(dta);

  // 8. Tulis sebuah fungsi yang akan menggabungkan 2 array yang diberikan menjadi satu array.
  function gabungArray(array1,array2) {
    let hhsl = [];
    for (let i = 0; i < array1.length; i++) {
       hhsl.push(array1[i]);
    }
    for (let i = 0; i< array2.length; i++) {
      hhsl.push(array2[i]);
    }
    return hhsl;
  }
  let dtta1 = [10, 20, 30];
  let dtta2 = [40, 50, 60];
  console.log(gabungArray(dtta1, dtta2));


  // 9. Tulis sebuah fungsi untuk menemukan nilai-nilai duplikat dalam sebuah array
function cariDuplikat(arr) {
  let hsiil = [];
  for (let i = 0; i <arr.length; i++) {
   for (let j = i + 1;j< arr.length; j++) {
    if ( arr[i] === arr[j] && !hsiil.includes(arr[i])){
      hsiil.push(arr[i]);
    }
   }
  }
  return hsiil;
}
let angkaaa = [10, 20, 30, 20, 40, 10, 50];
console.log(cariDuplikat(angkaaa));

 // 10. Tulis sebuah fungsi untuk mencari selisih antara 2 array yang diberikan
 /*
function selisihArray(array11,array22) {
  let hsl = [];
  for (let i = 0; i < array11.length; i++) {
    if (! array22.includes(array11[i])) {
      hsl.push(array11[i]);
    }
  }
  for (let i = 0; i <)
}
*/
  // 11. Berdasarkan array di bawah ini, buatlah sebuah fungsi yang hanya mengembalikan tipe data primitif.
    //a. let arr = [1, [], undefined, {}, "string", {}, []];
    //b. Fungsi tersebut akan mengembalikan [1, undefined, “string”]


// 12. Buatlah sebuah fungsi yang menerima array angka di bawah ini dan mengembalikan jumlah dari nilai-nilai yang muncul lebih dari satu kali (duplikat).
//a. let arr = [10, 20, 40, 10, 50, 30, 10, 60, 10];
//b. Fungsi tersebut akan mengembalikan nilai 40.

//13. Buatlah fungsi untuk permainan batu, kertas, gunting yang akan mengembalikan nilai 'Win' (menang) atau 'Lose' (kalah). Fungsi tersebut akan memilih secara acak antara batu, kertas, atau gunting.