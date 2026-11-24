// const data = [
//     {id:'001',product:'Keyboard Amkette', qty:1,price: 300},
//     {id:'002',product:'Mouse Amkette', qty:1,price: 500},
//     {id:'003',product:'Monito Amkette', qty:1,price: 5000},
// ]

// data.push({
//     id:"004",product: "HP Laptop", qty:1, price:"30000"
// })

// localStorage.setItem('data', data)
import products from "./sample.json" with { type: "json" };
console.log(products);
const cards = products.map((current) => {
  console.log(current);
  const card = document.createElement("div");
  card.className = "product-card";

  card.append(document.createTextNode(current.product));

  const addToCartBtn = document.createElement("button");
  addToCartBtn.value = "Add to Cart";
  addToCartBtn.textContent = "Add to cart";
  addToCartBtn.addEventListener("click", () => addToCart(current));

  card.append(addToCartBtn);
  return card;
});

document.body.append(...cards);

function addToCart(productToAdd) {
  const currentCartData = JSON.parse(localStorage.getItem("cart")) ?? [];
  const newCartData = [...currentCartData, productToAdd];
  const uniqueItems = new Set(newCartData);
  console.log(uniqueItems);
  localStorage.setItem("cart", JSON.stringify([...uniqueItems]));
}

``;

// console.log(obj.add());

// const obj = [100];
Array().__proto__.a = 120;
console.dir([900]);
console.dir([56]);

for (let i = -1; i > 10; i++) {
  console.log(i);
}

const arr = [100, 200, 300];

for (const element in [100, 200, 300]) {
  console.log(element);
}

const mapdata = new Map([["Ball", 1000]]);
for (const element in mapdata) {
  console.log(element);
}
const setData = new Set([100, 200, 300, 400, 100, 200, 239]);
console.log([...setData]);
for (const element of setData) {
  console.log(element);
}
