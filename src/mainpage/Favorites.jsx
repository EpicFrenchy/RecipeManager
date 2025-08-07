import React from 'react';
import "./favorites.css";
import tonkotsu from "./tonkotsu.jpg";
import tonkatsu from "./tonkatsu.png";

const Favorite = () => {
  const items = [
    {
      img: tonkotsu,
      title: "Tonkotsu Ramen",
      desc: "Rich pork‑bone broth, springy noodles, and classic toppings.",
    },
    {
      img: tonkatsu,
      title: "Tonkatsu Curry",
      desc: "Panko‑crusted pork cutlet served with fragrant Japanese curry.",
    },
    {
      img: tonkotsu,
      title: "Tonkotsu Ramen",
      desc: "Rich pork‑bone broth, springy noodles, and classic toppings.",
    },
  ];

  return (
    <div className="favorites-container">
      {items.map((item) => (
        <article key={item.title} className="favorite-card">
          <img src={item.img} alt={item.title} className="favorite-image" />
          <div className="favorite-description">
            <h3 className="favorite-title">{item.title}</h3>
            <p className="favorite-text">{item.desc}</p>
          </div>
        </article>
      ))}
    </div>
  );
};

export default Favorite;
