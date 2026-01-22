function Cart({ cart, increaseQty, decreaseQty }) {
  const total = cart.reduce(
    (sum, item) => sum + item.price * item.qty,
    0
  );

  return (
    <div className="cart">
      <h3>Your Cart</h3>

      {cart.length === 0 && <p>No items added</p>}

      {cart.map((item) => (
        <div key={item.id} className="cart-item">
          <span>{item.name}</span>
          <div>
            <button onClick={() => decreaseQty(item.id)}>-</button>
            <span>{item.qty}</span>
            <button onClick={() => increaseQty(item.id)}>+</button>
          </div>
        </div>
      ))}

      <h4>Total: ₹{total}</h4>
    </div>
  );
}

export default Cart;
