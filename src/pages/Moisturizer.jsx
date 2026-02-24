import React from "react";
import { Link } from "react-router-dom";
import "./Moisturizer.css";

import moisturizer1 from "../components/assets/moisturizer1.jpg";
import moisturizer2 from "../components/assets/moisturizer2.jpg";
import moisturizer3 from "../components/assets/moisturizer3.jpg";
import moisturizer4 from "../components/assets/moisturizer4.jpg";
import moisturizer5 from "../components/assets/moisturizer5.jpg";
import moisturizer6 from "../components/assets/moisturizer6.jpg";
import moisturizer7 from "../components/assets/moisturizer7.jpg";
import moisturizer8 from "../components/assets/moisturizer8.jpg";
import moisturizer9 from "../components/assets/moisturizer9.jpg";

const moisturizerProducts = [
  { id: 301, name: "Hydrating Gel Moisturizer", price: 499, image: moisturizer1 },
  { id: 302, name: "Oil-Free Daily Moisturizer", price: 599, image: moisturizer2 },
  { id: 303, name: "Rich Cream Moisturizer", price: 699, image: moisturizer3 },
  { id: 304, name: "Lightweight Lotion Moisturizer", price: 549, image: moisturizer4 },
  { id: 305, name: "Vitamin E Nourishing Moisturizer", price: 620, image: moisturizer5 },
  { id: 306, name: "Matte Finish Moisturizer", price: 580, image: moisturizer6 },
  { id: 307, name: "Sensitive Skin Moisturizer", price: 450, image: moisturizer7 },
  { id: 308, name: "Kids Gentle Moisturizer", price: 520, image: moisturizer8 },
  { id: 309, name: "Brightening Glow Moisturizer", price: 560, image: moisturizer9 }
];

const Moisturizer = () => {
  return (
    <div className="moisturizer-page">
      <h1 className="moisturizer-title">Premium Moisturizers</h1>

      <div className="moisturizer-grid">
        {moisturizerProducts.map((item) => (
          <Link to={`/product/${item.id}`} className="product-link" key={item.id}>
            <div className="moisturizer-card">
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

export default Moisturizer;
