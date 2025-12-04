import { useEffect, useState, useContext } from "react";
import { useParams } from "react-router-dom";
import { CartContext } from "../context/CartContext";

function ProductDetail() {
  const { id } = useParams();
  const { addToCart } = useContext(CartContext);
  const [product, setProduct] = useState(null);

  useEffect(() => {
    fetch(`https://dummyjson.com/products/${id}`)
      .then((res) => res.json())
      .then((data) => setProduct(data));
  }, [id]);

  if (!product) return <p>Уншиж байна...</p>;

  return (
    <div style={{ padding: 20 }}>
      <h1>{product.title}</h1>
      <img src={product.thumbnail} style={{ width: 300 }} />
      <p>{product.description}</p>
      <h3>${product.price}</h3>

      <button onClick={() => addToCart(product)}>Сагсанд нэмэх</button>
    </div>
  );
}

export default ProductDetail;
