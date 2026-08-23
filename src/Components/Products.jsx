import React from "react";
import { Link } from "react-router-dom";
import Product from "./Product";
import products from "../Data/products";

export default function Products() {
  const featuredProducts = products.slice(0, 4);

  return (
    <section id="products" className="featured-section">
      <div className="container">
        <div className="section-heading">
          <span>OUR COLLECTION</span>
          <h2>Featured Shoes</h2>
          <p>
            Discover some of our most popular shoes for every style and
            occasion.
          </p>
        </div>

        <div className="row g-4">
          {featuredProducts.map((product) => (
            <div
              className="col-12 col-sm-6 col-lg-3"
              key={product.id}
            >
              <Product product={product} />
            </div>
          ))}
        </div>

        <div className="featured-button-wrapper">
          <Link to="/products" className="btn btn-warning shop-all-btn">
            View All Shoes
          </Link>
        </div>
      </div>
    </section>
  );
}