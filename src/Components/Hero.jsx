import React from "react";

 import bg from "../assets/bg.jpg";
export default function Hero() {
const heroStyle = {
  background: `linear-gradient(rgba(0,0,0,0.5), rgba(0,0,0,0.5)), url(${bg}) center/cover`,
  height: "60vh",
  color: "white",
  display: "flex",
  alignItems: "center",
  justifyContent: "center",
  textAlign: "center",
};




  return (
    <section id="home" style={heroStyle}>
      <div>
        <h1>Discover Your Perfect Pair</h1>
        <p>Premium Shoes for Every Style and Occasion</p>
        <a href="#products" className="btn btn-warning">Shop Now</a>
      </div>
    </section>
  );
}

