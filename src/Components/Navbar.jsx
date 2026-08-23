import React, { useState } from "react";
import { NavLink, Link } from "react-router-dom";
import { HashLink } from "react-router-hash-link";
import logo from "../assets/logo.png";

export default function Navbar() {
  const [menuOpen, setMenuOpen] = useState(false);

  const closeMenu = () => {
    setMenuOpen(false);
  };

  return (
    <nav className="shoe-navbar">
      <div className="navbar-container">

        {/* ================= LOGO ================= */}
        <Link to="/" className="shoe-brand" onClick={closeMenu}>
          <div className="logo-box">
            <img
              src={logo}
              alt="ShoeMart"
              className="shoe-logo"
            />
          </div>

          <div className="brand-text">
            <span className="brand-name">ShoeMart</span>
            <span className="brand-tagline">STEP INTO STYLE</span>
          </div>
        </Link>

        {/* ================= MOBILE BUTTON ================= */}
        <button
          type="button"
          className={`navbar-toggle ${menuOpen ? "active" : ""}`}
          onClick={() => setMenuOpen(!menuOpen)}
          aria-label="Toggle navigation"
        >
          <span></span>
          <span></span>
          <span></span>
        </button>

        {/* ================= NAVIGATION ================= */}
        <div className={`navbar-menu ${menuOpen ? "show" : ""}`}>
          <div className="navbar-links">

            <NavLink
              to="/"
              onClick={closeMenu}
              className={({ isActive }) =>
                `navbar-link ${isActive ? "active" : ""}`
              }
            >
              Home
            </NavLink>

            <NavLink
              to="/products"
              onClick={closeMenu}
              className={({ isActive }) =>
                `navbar-link ${isActive ? "active" : ""}`
              }
            >
              Products
            </NavLink>

            <HashLink
              smooth
              to="/#about"
              onClick={closeMenu}
              className="navbar-link"
            >
              About
            </HashLink>

            <HashLink
              smooth
              to="/#contact"
              onClick={closeMenu}
              className="navbar-link"
            >
              Contact
            </HashLink>

          </div>

          {/* ================= AUTH BUTTONS ================= */}
          <div className="navbar-actions">

            <Link
              to="/login"
              onClick={closeMenu}
              className="login-link"
            >
              Login
            </Link>

            <Link
              to="/register"
              onClick={closeMenu}
              className="register-button"
            >
              Register
              <span className="register-arrow">→</span>
            </Link>

          </div>
        </div>

      </div>
    </nav>
  );
}