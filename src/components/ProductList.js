import Image from "next/image";
import "./ProductList.css";

const products = [
  { id: 1, name: "Chronograph Elite", price: "$2,450", image: "/hero-watch.png" },
  { id: 2, name: "Aqua Diver Pro", price: "$1,890", image: "/hero-watch.png" },
  { id: 3, name: "Minimalist Classic", price: "$1,200", image: "/hero-watch.png" },
  { id: 4, name: "Aero Pilot X", price: "$3,100", image: "/hero-watch.png" },
];

export default function ProductList() {
  return (
    <section className="products" id="collections">
      <div className="container">
        <div className="section-header">
          <h2 className="section-title">New Arrivals</h2>
          <div className="section-line"></div>
        </div>
        <div className="product-grid">
          {products.map((product) => (
            <div key={product.id} className="product-card glass-panel">
              <div className="product-image-container">
                <Image
                  src={product.image}
                  alt={product.name}
                  fill
                  className="product-image"
                />
                <div className="product-overlay">
                  <button className="btn-secondary">Add to Cart</button>
                </div>
              </div>
              <div className="product-info">
                <h3 className="product-name">{product.name}</h3>
                <p className="product-price">{product.price}</p>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
