import React from "react";
import { Routes, Route } from "react-router-dom";

import Navbar from "./Components/Navbar";
import Hero from "./Components/Hero";
import Products from "./Components/Products";
import About from "./Components/About";
import Contact from "./Components/Contact";
import Footer from "./Components/Footer";

import Login from "./Pages/Login";
import Register from "./Pages/Register";
import ProductsPage from "./Pages/ProductsPage";

import "bootstrap/dist/css/bootstrap.min.css";
import "./Styles/style.css";

function App() {
  return (
    <>
      <Navbar />

      <Routes>

        <Route
          path="/"
          element={
            <>
              <Hero />
              <Products />
              <About />
              <Contact />
              <Footer />
            </>
          }
        />

        <Route
          path="/products"
          element={<ProductsPage />}
        />

        <Route
          path="/login"
          element={<Login />}
        />

        <Route
          path="/register"
          element={<Register />}
        />

      </Routes>
    </>
  );
}

export default App;