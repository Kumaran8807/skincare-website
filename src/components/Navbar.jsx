import React, { useState, useContext } from "react";
import "./Navbar.css";
import { FaShoppingBag, FaSearch, FaBars, FaTimes } from "react-icons/fa";
import { Link } from "react-router-dom";
import { CartContext } from "../context/CartContext";  

const Navbar = () => {
  const [menuOpen, setMenuOpen] = useState(false);
  const { cartItems } = useContext(CartContext);        

  // calculate total count
  const cartCount = cartItems.reduce((acc, item) => acc + item.qty, 0);

  return (
    <nav className="navbar">
      {/* Left - Menu Icon (Mobile) */}
      <div className="menu-icon" onClick={() => setMenuOpen(!menuOpen)}>
        {menuOpen ? <FaTimes /> : <FaBars />}
      </div>

      {/* Logo */}
      <div className="logo">
        <span className="logo-icon">✦</span>
        <h2>Shoppy Skincare</h2>
      </div>

      {/* Nav Links */}
      <ul className={menuOpen ? "nav-links active" : "nav-links"}>
        <li><Link to="/">Home</Link></li>
        <li><Link to="/brands">Brands</Link></li>
        <li><Link to="/serum">Serums</Link></li>
        <li><Link to="/sunscreen">Sunscreen</Link></li>
        <li><Link to="/moisturizer">Moisturizer</Link></li>
      </ul>

      {/* Right Section */}
      <div className="nav-right">
        <div className="search-box">
          <FaSearch />
          <input type="text" placeholder="Search products..." />
        </div>

        {/* Cart icon */}
        <Link to="/cart" className="cart">
          <FaShoppingBag />
          <span className="cart-count">{cartCount}</span>
        </Link>

        {/*  Login button now navigates */}
        <Link to="/login" className="login-btn">Login</Link>
      </div>
    </nav>
  );
};

export default Navbar;
