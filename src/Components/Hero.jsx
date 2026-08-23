import React from "react";
import { Link } from "react-router-dom";

export default function Hero() {
  return (
    <section id="home" className="hero-section">
      <div>
        <h1>Discover Your Perfect Pair</h1>

        <p>
          Premium Shoes for Every Style and Occasion
        </p>

        <Link to="/products" className="btn btn-warning">
          Shop Now
        </Link>
      </div>
    </section>
  );
}