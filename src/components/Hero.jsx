import React from "react";
import "./Hero.css";
import heroImg from "../components/assets/hero.jpg.png"; // add any skincare image inside assets folder

const Hero = () => {
  return (
    <section className="hero">
      <div className="hero-left">
        <span className="badge">DERMATOLOGIST RECOMMENDED</span>
        <h1>
          Glow Beyond <br />
          <span>The Surface</span>
        </h1>
        <p>
          Discover scientifically proven skincare that works with your skin's
          natural rhythm. Curated by experts for visible, long-lasting results.
        </p>

        <div className="hero-buttons">
          <button className="primary-btn">Shop Best Sellers →</button>
          <button className="secondary-btn">Explore Brands</button>
        </div>

        <div className="stats">
          <div>
            <h3>50+</h3>
            <p>Premium Brands</p>
          </div>
          <div>
            <h3>100k+</h3>
            <p>Happy Users</p>
          </div>
        </div>
      </div>

      <div className="hero-right">
        <img src={heroImg} alt="Skincare Products" />
      </div>
    </section>
  );
};

export default Hero;