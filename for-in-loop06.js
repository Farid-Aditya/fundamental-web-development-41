// Destructuring
const foods =['Ayam goreng','nasi uduk','nasi padang'];
const [food1, food2, food3] = foods;
console.log(food1);
console.log(food2);
console.log(food3);

{
  const studentPwd = {
    fullName :'immanuel',
    addres : 'bintaro',
    age : 25
  };
  const { age,addres,fullName} = studentPwd;
  console.log(fullName);
  console.log(addres);
  console.log(age);
}


// FOR IN LOOP
const user = {
  username : 'immanuel',
  emaail : 'imm@gmail.com'
};

for(let key in user) {
  console.log(key);
  console.log(user[key]);  //user[username] ---> user[email]
};