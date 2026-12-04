
import Header from "./components/Header.jsx";
import Hero from "./components/Hero.jsx";
import ProductSection from "./components/ProductSection.jsx";
import Contact from "./components/Contact.jsx";

const menProducts = [
  {
    name: "Classic Casual",
    sizes: "39-44",
    price: "[Price]",
    image:
      "https://images.unsplash.com/photo-1495555961986-6d4c1ecb7be3?auto=format&fit=crop&w=700&q=80",
  },
  {
    name: "Sport Sneakers",
    sizes: "40-45",
    price: "[Price]",
    image:
      "https://images.unsplash.com/photo-1600185365483-26d7a4cc7519?auto=format&fit=crop&w=700&q=80",
  },
  {
    name: "Premium Sneakers",
    sizes: "39-44",
    price: "[Price]",
    image:
      "https://images.unsplash.com/photo-1549298916-b41d501d3772?auto=format&fit=crop&w=700&q=80",
  },
];

const womenProducts = [
  {
    name: "Elegant Heels",
    sizes: "36-40",
    price: "[Price]",
    image:
      "https://images.unsplash.com/photo-1543163521-1bf539c55dd2?auto=format&fit=crop&w=700&q=80",
  },
  {
    name: "Casual Comfort",
    sizes: "36-40",
    price: "[Price]",
    image:
      "https://images.unsplash.com/photo-1560343090-f0409e92791a?auto=format&fit=crop&w=700&q=80",
  },
  {
    name: "Fashion Collection",
    sizes: "35-40",
    price: "[Price]",
    image:
      "https://images.unsplash.com/photo-1515347619252-60a4bf4fff4f?auto=format&fit=crop&w=700&q=80",
  },
];

function App() {
  return (
    <>
      <Header />
      <main>
        <Hero />

        <ProductSection
          title="Men's Shoes / የወንዶች ጫማ"
          id="men"
          products={menProducts}
        />

        <ProductSection
          title="Women's Shoes / የሴቶች ጫማ"
          id="women"
          products={womenProducts}
        />

        <Contact />
      </main>

      <footer className="footer">
        <h3>GUBRE SHOES | ጉብሬ</h3>
        <p>Quality Style. Comfortable Steps.</p>
        <p>© 2026 Gubre Shoes. All Rights Reserved.</p>
      </footer>
    </>
  );
}

export default App;
