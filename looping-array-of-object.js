const products = [
  {name : 'indomie',price : 3100},
  {name : 'pepsodent',price: 19000}
];

products[0]; // name: 'indomie',price : 19000
products[0].name //'indomie
products[0]['price'] // 3100

for(let i = 0; i < products.length; i++){
  console.log(products[i].name)
  console.log(products[i].price)
}
products.forEach((product) => {
  console.log(product.name);
  console.log(product.price);
})
