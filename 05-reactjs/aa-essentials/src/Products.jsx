import { Cart1 } from "@boxicons/react";

function Products(props) {
  return (
    <>
      <h2>{props.productName}</h2>
      <div>
        {props.ingredients.map((ing, ind) => (
          <p key={ind}>{ing}</p>
        ))}
      </div>
      <div>{props.isNonVeg ? "non-veg" : "veg"}</div>
      <p>{props.price}</p>
      <button
        onClick={() => {
          const currentCartItems = props.cartItems;
          currentCartItems.push({
            productName: props.productName,
            price: props.price,
          });
          const newCartItems = structuredClone(currentCartItems);
          props.setCartItems(newCartItems);
          console.log(props.cartItems);
        }}
      >
        <Cart1 pack="basic" />
      </button>
    </>
  );
}

export default Products;
