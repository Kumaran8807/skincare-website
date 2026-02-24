import React from "react";
import { Link } from "react-router-dom";
import "./Sunscreen.css";

import sunscreen1 from "../components/assets/sunscreen1.jpg";
import sunscreen2 from "../components/assets/sunscreen2.jpg";
import sunscreen3 from "../components/assets/sunscreen3.jpg";
import sunscreen4 from "../components/assets/sunscreen4.jpg";
import sunscreen5 from "../components/assets/sunscreen5.jpg";
import sunscreen6 from "../components/assets/sunscreen6.jpg";
import sunscreen7 from "../components/assets/sunscreen7.jpg";
import sunscreen8 from "../components/assets/sunscreen8.jpg";
import sunscreen9 from "../components/assets/sunscreen9.jpg";

const sunscreenProducts = [
  { id: 201, name: "SPF 50 Ultra Light Sunscreen", price: 499, image: sunscreen1 },
  { id: 202, name: "Mineral Sunscreen SPF 30", price: 599, image: sunscreen2 },
  { id: 203, name: "Waterproof Sunscreen SPF 60", price: 699, image: sunscreen3 },
  { id: 204, name: "Daily Moisturizing Sunscreen SPF 40", price: 549, image: sunscreen4 },
  { id: 205, name: "Gel Based Sunscreen SPF 45", price: 620, image: sunscreen5 },
  { id: 206, name: "Matte Finish Sunscreen SPF 50", price: 580, image: sunscreen6 },
  { id: 207, name: "Sensitive Skin Sunscreen SPF 25", price: 450, image: sunscreen7 },
  { id: 208, name: "Kids Safe Sunscreen SPF 30", price: 520, image: sunscreen8 },
  { id: 209, name: "Brightening Sunscreen SPF 35", price: 560, image: sunscreen9 }
];

const Sunscreen = () => {
  return (
    <div className="sunscreen-page">
      <h1 className="sunscreen-title">Premium Sunscreens</h1>

      <div className="sunscreen-grid">
        {sunscreenProducts.map((item) => (
          <Link to={`/product/${item.id}`} className="product-link" key={item.id}>
            <div className="sunscreen-card">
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

export default Sunscreen;
