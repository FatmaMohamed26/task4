
import React, { useState } from "react";
import ProductDetails from "./ProductDetails";

function App() {
  const [products] = useState([
    { id: 1, name: "Laptop", price: 1200 },
    { id: 2, name: "Phone", price: 800 },
    { id: 3, name: "Headphones", price: 150 },
  ]);

  const [selectedProduct, setSelectedProduct] = useState(null);

  return (
    <div style={{ padding: "20px" }}>
      <h1>Product List</h1>
      <ul>
        {products.map((p) => (
          <li key={p.id} style={{ margin: "10px 0" }}>
            {p.name} - ${p.price}
            <button
              style={{ marginLeft: "10px" }}
              onClick={() => setSelectedProduct(p)}
            >
              View Details
            </button>
          </li>
        ))}
      </ul>

      <h2>Product Details</h2>
      <ProductDetails product={selectedProduct} />
    </div>
  );
}

export default App;
