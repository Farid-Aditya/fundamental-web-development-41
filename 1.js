// .1

let panjang = 10;
let lebar = 5;

let luas = panjang * lebar;

console.log("Luas Persegi Panjang:");
console.log(luas);



// .2
let p = 10;
let l = 5;

let keliling = 2 * (p + l);

console.log("Keliling Persegi Panjang:");
console.log(keliling);


// .3

let r = 7;

let diameter = 2 * r;
let kel = 3.14 * diameter;
let lu = 3.14 * r * r;

console.log(diameter);
console.log(kel);
console.log(lu);


// .4


let sudut1 = 60;
let sudut2 = 70;

let sudut3 = 180 - sudut1 - sudut2;

console.log("Sudut pertama: " + sudut1);
console.log("Sudut kedua: " + sudut2);
console.log("Sudut ketiga: " + sudut3);


// .5

let jumlahHari = 400;

let tahun = Math.floor(jumlahHari / 365);
let sisaHari = jumlahHari - (tahun * 365);

let bulan = Math.floor(sisaHari / 30);
let hari = sisaHari - (bulan * 30);

console.log("Tahun: " + tahun);
console.log("Bulan: " + bulan);
console.log("Hari: " + hari);

// .6

let tanggal1 = new Date("2026-12-01");
let tanggal2 = new Date("2026-12-10");

let selisih = tanggal2 - tanggal1;

let jumlahHarii = selisih / (1000 * 60 * 60 * 24);

console.log("Selisih hari: " + jumlahHari);

