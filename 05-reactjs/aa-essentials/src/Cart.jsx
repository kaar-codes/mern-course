function CartItemBox(props) {
  console.log(props.cartItems);
  return (
    <>
      <h1>Cart Items</h1>

      {props.cartItems.length ? (
        props.cartItems.map(({ productName, price }, ind) => {
          return (
            <div key={ind}>
              <h3>{productName}</h3>
              <p>{price}</p>
            </div>
          );
        })
      ) : (
        <p>No Items added to Cart yet</p>
      )}
    </>
  );
}

export default CartItemBox;
