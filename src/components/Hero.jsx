
import React from "react";

function Hero() {
  return (
    <section className="hero">
      <div className="hero-content">
        <span className="eyebrow">WELCOME TO GUBRE SHOES</span>

        <h1>
          Step Into <span>Style.</span>
          <br />
          Walk With Confidence.
        </h1>

        <p>
          Discover stylish and comfortable shoes for men and women.
          Find your perfect pair at Gubre Shoes in Gubrie, near Welkite.
        </p>

        <div className="hero-buttons">
          <a href="tel:+251945865098" className="btn primary-btn">
            Call Teka: 0945865098
          </a>

          <a
            href="https://wa.me/251945865098"
            target="_blank"
            rel="noreferrer"
            className="btn outline-btn"
          >
            WhatsApp
          </a>
        </div>

        <p className="location">
          📍 Gubrie Adebabay, near Welkite
        </p>
      </div>

      <div className="hero-image">
        <img
          src="https://images.unsplash.com/photo-1542291026-7eec264c27ff?auto=format&fit=crop&w=1000&q=80"
          alt="Stylish red sneakers"
        />
      </div>
    </section>
  );
}

export default Hero;
