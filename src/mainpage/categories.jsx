import React, { useState } from "react";
import "./categor.css";

const categoriesList = [
  "Ramen",
  "Curry",
  "Sushi",
  "Onigiri",
  "Tempura",
  "Donburi",
  "Okonomiyaki",
  "Yakitori",
  "Udon",
  "Mochi",
];

const Categories = () => {
  const [index, setIndex] = useState(0);
  const [direction, setDirection] = useState("slide-left");

  const next = () => {
    setDirection("slide-right");
    setIndex((prev) => (prev + 4) % categoriesList.length);
  };

  const prev = () => {
    setDirection("slide-left");
    setIndex((prev) => (prev - 4 + categoriesList.length) % categoriesList.length);
  };

  const visible = categoriesList.slice(index, index + 4);
  if (visible.length < 4) {
    visible.push(...categoriesList.slice(0, 4 - visible.length));
  }

  return (
    <div className="categories-slider">
      <button className="slider-btn prev-btn" onClick={prev} aria-label="Previous">
        ‹
      </button>
      <div className={`categories-track ${direction}`} key={index}>
        {visible.map((cat) => (
          <button key={cat} className="category-chip">
            {cat}
          </button>
        ))}
      </div>
      <button className="slider-btn next-btn" onClick={next} aria-label="Next">
        ›
      </button>
    </div>
  );
};

export default Categories;