//CLASS : template untuk membuat object

class User {
  username = '';
  email = '';
  address = '';

  constructor(username,email){
    this.username = username;
    this.email = email;
  }
  addAddress(newAddress){
    this.address = newAddress
  }
  greeting() {
console.log('hello user!');
  }
};

const user1 = new User('defryan','defryan@gmail.com');
const user2 = new User('immanuel','imm@gmail.com');
console.log(user1);
console.log(user2);
user1.addAddress('bogor');
console.log(user1);


//Encapsulation
class BankAccount{
  fullName = '';
  #balance = 0;

  constructor(fullName,initBalance){
    this.fullName = fullName;
    this.#balance = initBalance;
    Object.freeze(this);
    
  }
  set updateBalance(newBalance){
    if(newBalance <= 0) return
    this.#balance += newBalance;
  }
  get readBalance(){
    return this.#balance
  }
};
 const user01 = new BankAccount('m. defryan', 1000000);
 user01.updateBalance = 5000000;
 console.log(user01.readBalance)
 console.log(user01);