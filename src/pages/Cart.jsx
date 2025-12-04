import { useContext } from "react";
import { CartContext } from "../context/CartContext";

function Cart() {
  const { cart, removeFromCart } = useContext(CartContext);

  return (
    <div style={{ padding: 20 }}>
      <h1>Таны сагс</h1>

      {cart.length === 0 && <p>Сагс хоосон байна...</p>}

      {cart.map((item) => (
        <div
          key={item.id}
          style={{ padding: 10, borderBottom: "1px solid #ddd" }}
        >
          <h3>{item.title}</h3>
          <p>Үнэ: ${item.price}</p>
          <button onClick={() => removeFromCart(item.id)}>Устгах</button>
        </div>
      ))}
    </div>
  );
}

export default Cart;
