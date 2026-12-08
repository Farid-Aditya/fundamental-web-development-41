// object
const user = {
  username: 'defryan',
  email: 'defryan@gmail.com',
  password: 'abc12345'
};
const user1 = {
  // ....
  //....
}

const profile = new Object()
profile.fullName = 'm defryan';
profile.addres = 'bogor';
profile.hobby ='ngoding'
 console.log(user);
 console.log(profile);

 const student = {
 greeting(){
  console.log('hello student')
 }
 };
 student.greeting();

 const uesrProfile = {
  firstName :'muhammad',
  lastName : 'defryan',
  password : 'abc12345',
  'full-addres' : '...'
 }
 console.log(uesrProfile.firstName)
 console.log(uesrProfile.lastName)
 console.log(['password']);
 console.log(uesrProfile['full-addres']);


 // MUTABLE vs IMUTABLE
 //IMUTABLE
 let fullName ='m defryan';
fullName[0] = 's'// tidak merubah full name
fullName = 'S defryan' // harus di re-create
console.log(fullName);

//MUTABLE
const fruits = ['anggur'];
fruits.push('nanas');
console.log(fruits);


const vegetables =['brokoli','sawi'];
const newVegetables = vegetables;
newVegetables.push('kangkung');
console.log(newVegetables);
console.log(vegetables);

// Spread operator ( untuk menghindari reference data / type)
{
  const vegetables = ['brokoli','sawi'];
  const newVegetables = [... vegetables]; // ...disebut dengan spread operator
  newVegetables.push('wortel');
  console.log(vegetables);
  console.log(newVegetables);

  const user = {
    username : 'defryan'
  };
  const newUser = {...user};
  newUser.password = 'abc12345';
  console.log(user);
  console.log(newUser);
}

