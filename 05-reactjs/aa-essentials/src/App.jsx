import { useState } from "react";
import allProducts from "./data/products.json" with { type: "json" };
import Products from "./Products.jsx";
import CartItemBox from "./Cart.jsx";

function App() {
  const [cartItems, setCartItems] = useState([]);

  return (
    <>
      {allProducts.map(({ productName, ingredients, isNonVeg, price }, ind) => (
        <Products
          key={ind}
          productName={productName}
          ingredients={ingredients}
          isNonVeg={isNonVeg}
          price={price}
          cartItems={cartItems}
          setCartItems={setCartItems}
        />
      ))}

      <CartItemBox cartItems={cartItems} />
    </>
  );
}

export default App;
