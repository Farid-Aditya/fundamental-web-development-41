class product{
  constructor(name,price,discount,category){
    this.name = name;
    this.price = price;
    this.discount = discount;
    this.category = category
  }
}
class foodBeverage extends product{
  constructor(name, price, discount, expiryDate, weight, calories, flavour, category){
    super(name, price, discount, category);
    this.expiryDate = expiryDate;
    this.calories = calories;
    this.flavour = flavour;
  }
}
 class Fashion extends product{
  constructor(name, price, discount, size, color, material, brand, category, ghender) {
    super(name, price, discount, category);
    this.size = size;
    this.color = color;
    this.material = material;
    this.brand = brand;
    this.ghender = ghender;
  }
 }
const fashion = new fashion('uniqlo',20000,0.05,'xl','...')

