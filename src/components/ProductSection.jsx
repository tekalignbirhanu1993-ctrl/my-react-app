
import React from "react";

function ProductSection({ title, id, products }) {
  return (
    <section className="products-section" id={id}>
      <div className="section-heading">
        <h2>{title}</h2>
        <p>Find your perfect shoes at Gubre Shoes.</p>
      </div>

      <div className="product-grid">
        {products.map((product) => (
          <div className="product-card" key={product.name}>
            <img src={product.image} alt={product.name} loading="lazy" />

            <div className="product-info">
              <h3>{product.name}</h3>

              <p>Available sizes: {product.sizes}</p>

              <h4>ETB {product.price}</h4>

              <a
                href={`https://wa.me/251945865098?text=${encodeURIComponent(
                  `Hello Teka, I want to check the size of ${product.name}.`
                )}`}
                target="_blank"
                rel="noreferrer"
                className="product-button"
              >
                Check Size / ሳይዝ ይጠይቁ
              </a>
            </div>
          </div>
        ))}
      </div>
    </section>
  );
}

export default ProductSection;
