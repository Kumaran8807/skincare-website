import React from "react";
import { BrowserRouter as Router, Routes, Route } from "react-router-dom";

import Navbar from "./components/Navbar";
import Footer from "./components/Footer";
import Hero from "./components/Hero";
import Products from "./components/Products";
import PromoSection from "./components/PromoSection";

import Serum from "./pages/Serum";
import Brands from "./pages/Brands";
import Sunscreen from "./pages/Sunscreen";       
import Moisturizer from "./pages/Moisturizer";   
import ProductDetails from "./pages/ProductDetails";  
import Cart from "./pages/Cart";   
import Login from "./pages/Login";  

import { CartProvider } from "./context/CartContext";  

function App() {
  return (
    <CartProvider>
      <Router>
        <Navbar />

        <Routes>
          <Route
            path="/"
            element={
              <>
                <Hero />
                <Products />
                <PromoSection />
              </>
            }
          />
          <Route path="/brands" element={<Brands />} />
          <Route path="/serum" element={<Serum />} />
          <Route path="/sunscreen" element={<Sunscreen />} />   
          <Route path="/moisturizer" element={<Moisturizer />} />   
          <Route path="/product/:id" element={<ProductDetails />} />  
          <Route path="/cart" element={<Cart />} />   
          <Route path="/login" element={<Login />} />   {/* ✅ added */}
        </Routes>

        <Footer />
      </Router>
    </CartProvider>
  );
}

export default App;
