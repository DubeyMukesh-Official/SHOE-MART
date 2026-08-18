import React from "react";
import product1 from "../assets/product 1.jpg";
import product2 from "../assets/product 2.jpg";
import product3 from "../assets/product 3.jpg";
import product4 from "../assets/product 4.jpg";
import "../styles/style.css"; // ✅ make sure this line exists

export default function Products() {
  const products = [
    { img: product1, title: "Classic Sneakers", price: "₹12000" },
    { img: product2, title: "Leather Sneakers", price: "₹10000" },
    { img: product3, title: "Running Sneakers", price: "₹15000" },
    { img: product4, title: "High Top Sneakers", price: "₹5000" },
  ];

  return (
    <section id="products" className="py-5 bg-light">
      <div className="container">
        <h2 className="text-center mb-5">Featured Shoes</h2>
        <div className="row">
          {products.map((p, i) => (
            <div className="col-md-3 mb-4 d-flex" key={i}>
              <div className="card product-card shadow-sm w-100">
                <img
                  src={p.img}
                  className="card-img-top product-img"
                  alt={p.title}
                />
                <div className="card-body text-center d-flex flex-column justify-content-between">
                  <div>
                    <h5>{p.title}</h5>
                    <p>{p.price}</p>
                  </div>
                  <button className="btn btn-primary w-100 mt-3" >Add to Cart</button>
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
