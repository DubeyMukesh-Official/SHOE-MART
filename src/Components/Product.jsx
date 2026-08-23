import React from "react";
import { Link } from "react-router-dom";

export default function Product({ product }) {
  return (
    <div className="product-card h-100">
      <Link to="/products" className="product-card-link">
        <div className="product-image-wrapper">
          <img
            src={product.img}
            alt={product.title}
            className="product-img"
          />
        </div>
      </Link>

      <div className="product-card-body">
        <span className="product-brand">{product.brand}</span>

        <h5 className="product-title">{product.title}</h5>

        <div className="product-bottom">
          <span className="product-price">
            ₹{product.price.toLocaleString("en-IN")}
          </span>

          <Link to="/products" className="product-view-btn">
            View
          </Link>
        </div>
      </div>
    </div>
  );
}