import React from "react";
import "./Brands.css";
import minimalist from "../components/assets/minimalist.jfif";
import deconstruct from "../components/assets/deconstruct.webp";
import plum from "../components/assets/plum.jpg";
import ponds from "../components/assets/ponds.webp";

const Brands = () => {
  const brands = [
    {
      name: "The Ordinary",
      rating: "4.6",
      img: "https://images.unsplash.com/photo-1643747394944-89b11e7fb616",
      desc: "Clinical formulations with integrity."
    },
    {
      name: "Deconstruct",
      rating: "4.4",
      img: deconstruct,
      desc: "Science-backed skincare for modern needs."
    },
    {
      name: "Minimalist",
      rating: "4.5",
      img: minimalist,
      desc: "High-performance actives for healthy skin."
    },
    {
      name: "POND'S",
      rating: "4.3",
      img: ponds,
      desc: "Trusted skincare for generations."
    },
    {
      name: "Plum",
      rating: "4.6",
      img: plum,
      desc: "100% vegan and cruelty-free beauty."
    },
    {
      name: "Dove",
      rating: "4.4",
      img: "https://images.unsplash.com/photo-1625772452859-1c03d5bf1137",
      desc: "Gentle care for smooth and soft skin."
    }
  ];

  return (
    <div className="brands-page">

      {/* Hero Section */}
      <div className="hero-section">
        <span className="badge">Brand Discovery</span>
        <h1>
          Expert Skin Care From <span>Global Innovators</span>
        </h1>
        <p>
          Discover a curated collection of skincare brands dedicated to
          clinical excellence and natural purity.
        </p>
      </div>

      {/* Search Bar */}
      <div className="search-bar">
        <input type="text" placeholder="Search for your favorite brand..." />
      </div>

      {/* Brand Grid */}
      <div className="brands-grid">
        {brands.map((brand, index) => (
          <div className="brand-card" key={index}>
            <img src={brand.img} alt={brand.name} />
            <div className="brand-content">
              <h3>{brand.name}</h3>
              <p className="rating"> {brand.rating}</p>
              <p>{brand.desc}</p>
              <button>View Products →</button>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
};

export default Brands;