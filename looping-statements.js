//task untuk menampilkan kalimat "Hello,world" sebanyak 100x

//for loop
/*
syntax :
for(first condition; condition; exit way){
block of code/task
}
*/
//!=1; 1<=10? true
//
//
//
//


for(let i=1; i<=10; i++){
console.log('hello jcwd!') //10
};
//
//
//
for(let i=0; i<3; i++){
  console.log(i); //0--->1--->
};

//for(let i=0; i<3; i--){
//console.log(i);
//};

for(let i=10; i<10; i--){
  console.log(i);
};

//while loop
/*
syntax:
while(condition){
block of code/task
}
*/
let i=1;
while(i <5){
  console.log('hello jcwd!');
  i++;
};
 
//do while
/*
syntax :
do{
block of code/ task
}while(condition)
*/
let init =0;
do {
  console.log(init);
  init++;
}while(init <=5)
{
  let i= 0;
  while(i<0){
    console.log (i);
    i++
  }
}
{
  let x=0;
}


//break : menghentikan looping
// continue : melewati 1 looping

// break
for(let i=5; i<=10; i++){
  console.log(i); //5->6->7
  if(i===7) continue;
  console.log(i);
}


const randomStr = 'Belajar WebDev';
console.log(randomStr[0])
console.log(randomStr[1])
console.log(randomStr[2])

const randomStrr= 'Belajar WebDev';
for(let i=0; i<randomStrr.length; i++){ //0-6
  console.log(randomStrr[i]);
}

const randomstr = "Belajar"
const findChar = "a"
 for (let i = 0; i< randomstr.length; i++) {
  if (randomstr[i]== findChar){
    console.log(i);
    break;
  }
 }

