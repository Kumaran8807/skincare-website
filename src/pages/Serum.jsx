import React from "react";
import { Link } from "react-router-dom";
import "./Serum.css";

import serum1 from "../components/assets/serum1.jpg";
import serum2 from "../components/assets/serum2.webp";
import serum3 from "../components/assets/serum3.avif";
import serum4 from "../components/assets/serum4.webp";
import serum5 from "../components/assets/serum5.jpg";
import serum6 from "../components/assets/serum6.webp";
import serum7 from "../components/assets/serum7.webp";
import serum8 from "../components/assets/serum8.webp";
import serum9 from "../components/assets/serum9.jfif";

const serumProducts = [
  { id: 1, name: "Niacinamide 10% Serum", price: 599, image: serum1 },
  { id: 2, name: "Vitamin C Brightening Serum", price: 699, image: serum2 },
  { id: 3, name: "Hyaluronic Acid Hydration Serum", price: 499, image: serum3 },
  { id: 4, name: "Retinol Anti-Aging Serum", price: 799, image: serum4 },
  { id: 5, name: "Alpha Arbutin Glow Serum", price: 649, image: serum5 },
  { id: 6, name: "Salicylic Acid Acne Serum", price: 550, image: serum6 },
  { id: 7, name: "Peptide Firming Serum", price: 720, image: serum7 },
  { id: 8, name: "Ceramide Repair Serum", price: 680, image: serum8 },
  { id: 9, name: "Brightening Skin Serum", price: 599, image: serum9 }
];

const Serum = () => {
  return (
    <div className="serum-page">
      <h1 className="serum-title">Premium Serums</h1>

      <div className="serum-grid">
        {serumProducts.map((item) => (
          <Link to={`/product/${item.id}`} className="product-link" key={item.id}>
            <div className="serum-card">
              <img src={item.image} alt={item.name} />
              <h3>{item.name}</h3>
              <p className="price">₹{item.price}</p>
              <div className="btn-group">
                <button className="cart-btn">Add to Cart</button>
                <button className="buy-btn">Buy Now</button>
              </div>
            </div>
          </Link>
        ))}
      </div>
    </div>
  );
};

export default Serum;
