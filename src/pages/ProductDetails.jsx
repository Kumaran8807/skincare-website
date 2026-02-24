import React, { useContext } from "react";
import { useParams, useNavigate } from "react-router-dom";
import "./ProductDetails.css";

import { CartContext } from "../context/CartContext";

//  Serum images
import serum1 from "../components/assets/serum1.jpg";
import serum2 from "../components/assets/serum2.webp";
import serum3 from "../components/assets/serum3.avif";
import serum4 from "../components/assets/serum4.webp";
import serum5 from "../components/assets/serum5.jpg";
import serum6 from "../components/assets/serum6.webp";
import serum7 from "../components/assets/serum7.webp";
import serum8 from "../components/assets/serum8.webp";
import serum9 from "../components/assets/serum9.jfif";

//  Sunscreen images
import sunscreen1 from "../components/assets/sunscreen1.jpg";
import sunscreen2 from "../components/assets/sunscreen2.jpg";
import sunscreen3 from "../components/assets/sunscreen3.jpg";
import sunscreen4 from "../components/assets/sunscreen4.jpg";
import sunscreen5 from "../components/assets/sunscreen5.jpg";
import sunscreen6 from "../components/assets/sunscreen6.jpg";
import sunscreen7 from "../components/assets/sunscreen7.jpg";
import sunscreen8 from "../components/assets/sunscreen8.jpg";
import sunscreen9 from "../components/assets/sunscreen9.jpg";

//  Moisturizer images
import moisturizer1 from "../components/assets/moisturizer1.jpg";
import moisturizer2 from "../components/assets/moisturizer2.jpg";
import moisturizer3 from "../components/assets/moisturizer3.jpg";
import moisturizer4 from "../components/assets/moisturizer4.jpg";
import moisturizer5 from "../components/assets/moisturizer5.jpg";
import moisturizer6 from "../components/assets/moisturizer6.jpg";
import moisturizer7 from "../components/assets/moisturizer7.jpg";
import moisturizer8 from "../components/assets/moisturizer8.jpg";
import moisturizer9 from "../components/assets/moisturizer9.jpg";

//  Serum products
const serumProducts = [
  { id: 1, name: "Niacinamide 10% Serum", price: 599, image: serum1, desc: "Controls oil, reduces pores, improves skin texture." },
  { id: 2, name: "Vitamin C Brightening Serum", price: 699, image: serum2, desc: "Brightens skin tone, reduces pigmentation, antioxidant." },
  { id: 3, name: "Hyaluronic Acid Hydration Serum", price: 499, image: serum3, desc: "Deep hydration, plumps skin, lightweight formula." },
  { id: 4, name: "Retinol Anti-Aging Serum", price: 799, image: serum4, desc: "Reduces wrinkles, boosts collagen, anti-aging care." },
  { id: 5, name: "Alpha Arbutin Glow Serum", price: 649, image: serum5, desc: "Fades dark spots, evens skin tone, radiant glow." },
  { id: 6, name: "Salicylic Acid Acne Serum", price: 550, image: serum6, desc: "Clears acne, unclogs pores, gentle exfoliation." },
  { id: 7, name: "Peptide Firming Serum", price: 720, image: serum7, desc: "Firms skin, improves elasticity, youthful look." },
  { id: 8, name: "Ceramide Repair Serum", price: 680, image: serum8, desc: "Repairs barrier, locks moisture, soothes dryness." },
  { id: 9, name: "Brightening Skin Serum", price: 599, image: serum9, desc: "Boosts radiance, smooth finish, daily use." }
];

//  Sunscreen products
const sunscreenProducts = [
  { id: 201, name: "SPF 50 Ultra Light Sunscreen", price: 499, image: sunscreen1, desc: "Lightweight formula, protects against UVA/UVB rays." },
  { id: 202, name: "Mineral Sunscreen SPF 30", price: 599, image: sunscreen2, desc: "Gentle mineral base, safe for sensitive skin." },
  { id: 203, name: "Waterproof Sunscreen SPF 60", price: 699, image: sunscreen3, desc: "Long-lasting waterproof protection for outdoor use." },
  { id: 204, name: "Daily Moisturizing Sunscreen SPF 40", price: 549, image: sunscreen4, desc: "Hydrates skin while protecting from sun damage." },
  { id: 205, name: "Gel Based Sunscreen SPF 45", price: 620, image: sunscreen5, desc: "Non-sticky gel texture, quick absorption." },
  { id: 206, name: "Matte Finish Sunscreen SPF 50", price: 580, image: sunscreen6, desc: "Oil-free matte finish, perfect for daily wear." },
  { id: 207, name: "Sensitive Skin Sunscreen SPF 25", price: 450, image: sunscreen7, desc: "Dermatologist-tested, gentle on sensitive skin." },
  { id: 208, name: "Kids Safe Sunscreen SPF 30", price: 520, image: sunscreen8, desc: "Safe for children, mild formula, broad protection." },
  { id: 209, name: "Brightening Sunscreen SPF 35", price: 560, image: sunscreen9, desc: "Adds glow while protecting from harmful rays." }
];

//  Moisturizer products
const moisturizerProducts = [
  { id: 301, name: "Hydrating Gel Moisturizer", price: 499, image: moisturizer1, desc: "Light gel texture, hydrates instantly." },
  { id: 302, name: "Oil-Free Daily Moisturizer", price: 599, image: moisturizer2, desc: "Controls shine, perfect for oily skin." },
  { id: 303, name: "Rich Cream Moisturizer", price: 699, image: moisturizer3, desc: "Deep nourishment, ideal for dry skin." },
  { id: 304, name: "Lightweight Lotion Moisturizer", price: 549, image: moisturizer4, desc: "Quick absorption, non-sticky finish." },
  { id: 305, name: "Vitamin E Nourishing Moisturizer", price: 620, image: moisturizer5, desc: "Antioxidant-rich, repairs skin barrier." },
  { id: 306, name: "Matte Finish Moisturizer", price: 580, image: moisturizer6, desc: "Oil-free matte look, daily wear." },
  { id: 307, name: "Sensitive Skin Moisturizer", price: 450, image: moisturizer7, desc: "Gentle formula, dermatologist tested." },
  { id: 308, name: "Kids Gentle Moisturizer", price: 520, image: moisturizer8, desc: "Safe for kids, mild hydration." },
  { id: 309, name: "Brightening Glow Moisturizer", price: 560, image: moisturizer9, desc: "Adds glow, smooth finish." }
];

//  Merge all
const allProducts = [...serumProducts, ...sunscreenProducts, ...moisturizerProducts];

const ProductDetails = () => {
  const { id } = useParams();
  const product = allProducts.find((p) => p.id === parseInt(id));

  const { addToCart } = useContext(CartContext);
  const navigate = useNavigate();

  if (!product) return <h2>Product not found</h2>;

  return (
    <div className="product-details">
      <img src={product.image} alt={product.name} className="product-img" />
      <div className="product-info">
        <h1>{product.name}</h1>
        <p className="price">₹{product.price}</p>
        <p className="desc">{product.desc}</p>
        <div className="btn-group">
          <button
            className="cart-btn"
            onClick={() => {
              addToCart(product);
              navigate("/cart"); 
            }}
          >
            Add to Cart
          </button>
          <button className="buy-btn">Buy Now</button>
        </div>
      </div>
    </div>
  );
};

export default ProductDetails;
