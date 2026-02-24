 import React from "react";
import "./PromoSection.css";

const PromoSection = () => {
  return (
    <section className="promo-section">

      {/* LEFT CARD */}
      <div className="promo-card left-card">
        <span className="tag">SUMMER ESSENTIALS</span>
        <h2>Sun Protection <br /> Starts Here.</h2>
        <p>
          Flat 20% off on all dermatologist-approved sunscreens.
        </p>
        <button>Shop Collection</button>
      </div>

      {/* RIGHT CARD */}
      <div className="promo-card right-card">
        <span className="tag light">EXPERT ADVICE</span>
        <h2>The Science <br /> of Serums.</h2>
        <p>
          Learn how to layer active ingredients for the perfect glow.
        </p>
        <button className="light-btn">Read Journal</button>
      </div>

    </section>
  );
};

export default PromoSection;