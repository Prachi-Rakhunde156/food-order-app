function Navbar({ cartCount }) {
  return (
    <div className="navbar">
      <h2>🍔 Food App</h2>
      <p>🛒 Cart: {cartCount}</p>
    </div>
  );
}

export default Navbar;
