 import React from "react";
 import "./Footer.css";
import { FaInstagram, FaFacebookF, FaTwitter } from "react-icons/fa";

const Footer = () => {
  return (
    <footer className="footer">

      <div className="footer-container">

        {/* Left Section */}
        <div className="footer-about">
          <h2 className="footer-logo">✦ Radiant Skincare</h2>
          <p>
            Elevate your skincare routine with our curated selection
            of premium dermatologist-approved products.
          </p>

          <div className="social-icons">
            <FaInstagram />
            <FaFacebookF />
            <FaTwitter />
          </div>
        </div>

        {/* Shop */}
        <div className="footer-links">
          <h3>Shop</h3>
          <ul>
            <li>All Products</li>
            <li>Featured Brands</li>
            <li>New Arrivals</li>
            <li>Best Sellers</li>
          </ul>
        </div>

        {/* Support */}
        <div className="footer-links">
          <h3>Support</h3>
          <ul>
            <li>Shipping Policy</li>
            <li>Returns & Refunds</li>
            <li>FAQs</li>
            <li>Contact Us</li>
          </ul>
        </div>

        {/* Newsletter */}
        <div className="footer-newsletter">
          <h3>Newsletter</h3>
          <p>Subscribe for skincare tips and exclusive offers.</p>

          <div className="newsletter-box">
            <input type="email" placeholder="Your email" />
            <button>➤</button>
          </div>
        </div>

      </div>

      <div className="footer-bottom">
        © 2026 Radiant Skincare. All rights reserved.
      </div>

    </footer>
  );
};

export default Footer;

