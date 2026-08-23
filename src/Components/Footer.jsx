import React from "react";
import { Link } from "react-router-dom";
import { HashLink } from "react-router-hash-link";

export default function Footer() {
  return (
    <footer className="footer-section">

      <div className="container">

        <div className="footer-content">

          {/* Brand */}
          <div className="footer-brand">
            <Link to="/" className="footer-logo">
              <span className="footer-logo-icon">👟</span>
              <span>ShoeMart</span>
            </Link>

            <p>
              Step into comfort, style and confidence.
              Discover the perfect pair for every occasion.
            </p>
          </div>

          {/* Quick Links */}
          <div className="footer-column">
            <h4>Quick Links</h4>

            <Link to="/">Home</Link>
            <Link to="/products">Products</Link>

            <HashLink smooth to="/#about">
              About Us
            </HashLink>

            <HashLink smooth to="/#contact">
              Contact
            </HashLink>
          </div>

          {/* Customer */}
          <div className="footer-column">
            <h4>Customer Care</h4>

            <Link to="/login">Login</Link>
            <Link to="/register">Create Account</Link>

            <a href="mailto:info@shoemart.com">
              Email Support
            </a>

            <a href="tel:+919702465977">
              +91 97024 65977
            </a>
          </div>

          {/* Follow */}
          <div className="footer-column">
            <h4>Follow Us</h4>

            <p className="footer-follow-text">
              Stay connected with ShoeMart.
            </p>

            <div className="footer-socials">
              <a href="#" aria-label="Instagram">Instagram</a>
              <a href="#" aria-label="Facebook">Facebook</a>
              <a href="#" aria-label="LinkedIn">LinkedIn</a>
            </div>
          </div>

        </div>

        {/* Bottom */}
        <div className="footer-bottom">

          <p>
            © {new Date().getFullYear()} ShoeMart. All rights reserved.
          </p>

          <p>
            Made with ❤️ for shoe lovers.
          </p>

        </div>

      </div>

    </footer>
  );
}