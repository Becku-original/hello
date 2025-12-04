import { useEffect, useState } from "react";
import { Link } from "react-router-dom";

function Products() {
  const [products, setProducts] = useState([]);

  useEffect(() => {
    fetch("https://dummyjson.com/products")
      .then((res) => res.json())
      .then((data) => setProducts(data.products));
  }, []);

  return (
    <div style={{ padding: 20 }}>
      <h1>Барааны жагсаалт</h1>

      <div
        style={{
          display: "grid",
          gridTemplateColumns: "repeat(3, 1fr)",
          gap: 20,
        }}
      >
        {products.map((p) => (
          <div key={p.id} style={{ border: "1px solid #ddd", padding: 15 }}>
            <img src={p.thumbnail} style={{ width: "100%" }} />
            <h3>{p.title}</h3>
            <p>${p.price}</p>

            <Link to={`/product/${p.id}`}>
              <button>Дэлгэрэнгүй</button>
            </Link>
          </div>
        ))}
      </div>
    </div>
  );
}

export default Products;
