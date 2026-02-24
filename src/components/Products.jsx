 import React from "react";
import "./Products.css";

const productData = [
  {
    id: 1,
    name: "Vitamin C Serum",
    brand: "Minimalist",
    price: 599,
    image: "https://images.unsplash.com/photo-1608248597279-f99d160bfcbc"
  },
  {
    id: 2,
    name: "SPF 50 Sunscreen",
    brand: "The Derma Co",
    price: 499,
    image: "https://images.unsplash.com/photo-1612817288484-6f916006741a"
  },
  {
    id: 3,
    name: "Hydrating Moisturizer",
    brand: "Dr Sheth's",
    price: 699,
    image: "https://images.unsplash.com/photo-1598440947619-2c35fc9aa908"
  },
  {
    id: 4,
    name: "Lip Balm",
    brand: "Plum",
    price: 199,
    image: "https://images.unsplash.com/photo-1585386959984-a4155224a1ad"
  }
];

const Products = () => {
  return (
    <section className="products">
      <h2>Featured Products</h2>

      <div className="product-grid">
        {productData.map((item) => (
          <div className="product-card" key={item.id}>
            <img src={item.image} alt={item.name} />
            <h3>{item.name}</h3>
            <p className="brand">{item.brand}</p>
            <p className="price">₹{item.price}</p>
            <button>Add to Cart</button>
          </div>
        ))}
      </div>
    </section>
  );
};

export default Products;