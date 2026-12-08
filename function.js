// FUNCTION : wadah menampung code
// function declaration
function Greeting() {
  console.log('Hello,World');
};

// function exspression
const welcome = function () {
  console.log('welcome!');
};

//function arrow
const printOut = () => {
  console.log('Hello!!!');
}
Greeeting();
welcome();
printOut();

// function with parms
function Greeting(name, program) {
  console.log('Hello, ${name}! program: ${program}');
}

Greeting('HIFNI','JCWD');
Greeting('a','jcai');
Greeting('b','jcdm');

const printUser = (username,email) => {
  console.log('Hello ${username}. email${email}');
};


//function scope (function with return)
function printData() {
  const fullName = 'defryan';
  const addre = 'bsd';
  return [fullName = printDat];

  const newFullName = PrintData();
  console.log(newFullName[0]);
  console.log(newFullName[1]);

  //destructuring array
  const [x,z] = PrintData();
  console.log(x);
  console.log(z)
};