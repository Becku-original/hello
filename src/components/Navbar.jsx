import { useContext } from "react";
import { CartContext } from "../context/CartContext";
import { Link } from "react-router-dom";

function Navbar() {
  const { cart } = useContext(CartContext);

  return (
    <nav style={{ padding: 20, background: "#eee" }}>
      <Link to="/">Products</Link>
      <Link to="/cart" style={{ marginLeft: 20 }}>
        Cart ({cart.length})
      </Link>
    </nav>
  );
}

export default Navbar;
