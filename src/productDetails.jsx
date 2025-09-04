
import React from "react";

function ProductDetails({ product }) {
  if (!product) {
    return <p>No product selected</p>;
  }

  return (
    <div style={{ border: "1px solid #444", padding: "15px", marginTop: "15px" }}>
      <h2>{product.name}</h2>
      <p><strong>Price:</strong> ${product.price}</p>
      <p><strong>ID:</strong> {product.id}</p>
    </div>
  );
}

export default ProductDetails;