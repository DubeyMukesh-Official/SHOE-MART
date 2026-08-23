import React from "react";

export default function About() {
  return (
    <section id="about" className="about-section">
      <div className="container">
        <div className="about-header">
          <span className="section-label">ABOUT US</span>

          <h2>Step Into Your Style</h2>

          <p>
            At ShoeMart, we believe the right pair of shoes can
            change the way you walk, feel, and express yourself.
          </p>
        </div>

        <div className="about-grid">
          <div className="about-card">
            <div className="about-icon">👟</div>

            <h3>Quality Footwear</h3>

            <p>
              We focus on stylish and comfortable footwear made
              for everyday life.
            </p>
          </div>

          <div className="about-card">
            <div className="about-icon">⭐</div>

            <h3>Premium Selection</h3>

            <p>
              Discover carefully selected shoes for casual,
              sports, running and everyday wear.
            </p>
          </div>

          <div className="about-card">
            <div className="about-icon">❤️</div>

            <h3>Made For You</h3>

            <p>
              Whether you're running, walking or relaxing,
              there's a perfect pair waiting for you.
            </p>
          </div>
        </div>

        <div className="about-stats">
          <div>
            <strong>100+</strong>
            <span>Shoe Styles</span>
          </div>

          <div>
            <strong>50+</strong>
            <span>Happy Customers</span>
          </div>

          <div>
            <strong>10+</strong>
            <span>Popular Brands</span>
          </div>

          <div>
            <strong>24/7</strong>
            <span>Customer Support</span>
          </div>
        </div>
      </div>
    </section>
  );
}