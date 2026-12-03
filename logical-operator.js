//logical operator
/*
AND (&&)
- apabila salah satu kondisi bernilai false,hasil akhir akan false
-apabila ingin output akhir bernilai true,semua kondisi harus bernilai true

OR (||)
-APABILA SALAH SATU KONDISI BERNILAI TRUE,HASIL AKHIR AKAN TRUE
-APABILA INGIN OUTOUT AKHIR BERNILAI FALSE,SEMUA KONDISI HARUS BERNILAI FALSE

NOT (!)
-NEGASI/KEBALIKAN
*/

//AND
console.log(10 === 10 && 1 === '1'); //true and false -> false
console.log(String(123) == '123' && 10 === '10' && Number('1') === '1'); // tur and false -> false
console.log(1 === 1 && 2 === 2 && 'abc' === 'abc'); // true and true ->true

//OR
console.log('abc' == ('ABC') || 1 === 1); // false or true -> true
console.log(parsenInt('123abc') === Number('123abc') || 100 === '100'); // false or true -> true
console.log(NaN === Nan);
const randomStr ='z123abc1';
console.log(pareInt(randomStr));
console.log(Number(randomStr));
console.log('abc' === 'abc' || )

// !NOT