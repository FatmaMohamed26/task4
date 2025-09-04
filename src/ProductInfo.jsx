
function ProductInfo({ product }) {
  return (
    <div
      style={{
        border: "1px solid gray",
        padding: "10px",
        margin: "10px 0",
        borderRadius: "8px",
      }}
    >
      <h2>{product.name}</h2>
      <p>Price: {product.price} EGP</p>
    </div>
  );
}

export default ProductInfo;