import React from "react";
import { Routes, Route, Link } from "react-router-dom";

import Favorite from "./mainpage/Favorites";
import Categories from "./mainpage/categories";
import SignUp from "./mainpage/SignUp";
import Login  from "./mainpage/LogIn";
import Chatbot from "./mainpage/Chatbot";
import "./App.css";

/* ---------------- Home page wrapper ---------------- */
const HomePage = () => (


  <div className="App">
    {/* ---------------- Header ---------------- */}
    <header className="head">
      <h1 className="mainTitle">Recipe Manager</h1>
      <nav className="navLinks">
        <button className="nav-btn" id="aboutus">About&nbsp;Us</button>
        <button className="nav-btn" id="viewrecipes">View&nbsp;Recipes</button>
        <button className="nav-btn" id="addrecipes">Add&nbsp;Recipe</button>
      </nav>

      {/* Sign Up / Log In now use <Link> */}
      <div className="auth-buttons">
        <Link to="/signup" className="btn signUp">Sign&nbsp;Up</Link>
        <Link to="/login"  className="btn logIn">Log&nbsp;In</Link>
      </div>
    </header>

    {/* ---------------- Main ---------------- */}
    <main className="mainpage">
      <section className="welcome">
        <h2 className="welcomehead">Welcome to Recipe Manager!</h2>
        <p className="welcomepara">
          We are so excited to have you search through our database to find the
          recipes you need for that perfect dinner at home.
        </p>
      </section>

      <section>
        <h2 className="recipehead">Favourite Recipes</h2>
        <Favorite />
      </section>

      <section>
        <h2 className="categoryhead">Browse By Category</h2>
        <Categories />
      </section>
    </main>

    <Chatbot />

    {/* ---------------- Footer ---------------- */}
    <footer className="site-footer">
      <div className="footer-logo">Recipe Manager</div>
      <div className="brand-text">
        Discover, organise, and share your favourite dishes – transforming
        mealtime into an elevated culinary experience.
      </div>

      <div className="footer-links">
        <h4 className="footer-heading">Quick Links</h4>
        <a href="#aboutus"   className="footer-link">About&nbsp;Us</a>
        <a href="#viewrecipes" className="footer-link">View&nbsp;Recipes</a>
        <a href="#addrecipes" className="footer-link">Add&nbsp;Recipe</a>
        <a href="#contact"     className="footer-link">Contact</a>
      </div>

      <div className="footer-contact">
        <h4 className="footer-heading">Get In Touch</h4>
        <p className="contact-line">spideysirtaj@gmail.com</p>
        <p className="contact-line">123 Sakura St, Kyoto, JP</p>
        <div className="social-icons">
          <a href="#" className="social-link" aria-label="Instagram"></a>
          <a href="#" className="social-link" aria-label="YouTube"></a>
          <a href="#" className="social-link" aria-label="GitHub"></a>
        </div>
      </div>
    </footer>

    <div className="copyright">
      © {new Date().getFullYear()} Recipe Manager. All rights reserved.
    </div>
  </div>
);

/* ---------------- Router ---------------- */
export default function App() {
  return (
    <Routes>
      <Route path="/signup" element={<SignUp />} />
      <Route path="/login"  element={<Login  />} />
      <Route path="/"       element={<HomePage />} />
    </Routes>
  );
}
