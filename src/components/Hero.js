import Image from "next/image";
import "./Hero.css";

export default function Hero() {
  return (
    <section className="hero">
      <div className="container hero-container">
        <div className="hero-content animate-slide-up">
          <h2 className="hero-subtitle">Masterpiece Collection</h2>
          <h1 className="hero-title">Timeless <br/><span className="text-gold">Elegance</span></h1>
          <p className="hero-desc">
            Discover the pinnacle of precision engineering and luxurious design.
          </p>
          <div className="hero-cta">
            <button className="btn-primary">Explore Now</button>
          </div>
        </div>
        <div className="hero-image-wrapper animate-fade-in">
          <Image
            src="/hero-watch.png"
            alt="Premium mechanical watch"
            fill
            className="hero-image"
            priority
          />
        </div>
      </div>
    </section>
  );
}
