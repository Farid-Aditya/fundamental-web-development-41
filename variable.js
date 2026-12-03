
// VARIABLE : UNTUK MENYIMPAN DATA/INFORMASI
// SYNTAX : var NAMAVARIABLE
var programName = 'JCWD';
console.log(programName);

// rules pembuatan variable 
// 1. Nama variable tidak boleh ambigu
var streetname ='Bung Karno';
// 2. nama variable bisa di tulis dengan format caamelCase, PascalCase, snake_case
var studentName;
var studentName;
var student_name;

// student score modul01
var studentScoreModul01 = 100;
var StudentScoreModul01 = 90;
var student_score_modul01 = 70;
console.log(studentScoreModul01);
console.log(student_score_modul01);

// 3. nama variable tidak boleh diawali angka atau special caracter (kecuali _ dan $)
// var 5tudent;
// var @student;
// var !student;
var _student; //boleh
var $tudent; // boleh



// var variable boleh duplikat?    var.  x.  let.  x  const
 //                                  YES.      NO        NO
var studentScore = 100;
var studenntScore = 200;
console.log(studentScore);

const programName1 = 'JCWD';
const programName2 = 'JCDM';
console.log(programName);

 // isi variable bisa diubah?       YES.    YES.    NO
 //const examModule01Score = 100;
 examModule01Score = 80;
 // console.log(examModule01Score);

 //PUNYA ATURAN SCOPE?               NO.  YES.  YES
 const footballName = 'Timnas';
 {
  const footballName = 'Malaysia'
  console.log(footballName);
 }
 console.log(footballName)




