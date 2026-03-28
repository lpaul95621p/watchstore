import "./Footer.css";

export default function Footer() {
  return (
    <footer className="footer border-t border-color-dim">
      <div className="container footer-container">
        <div className="footer-brand">
          <h2 className="footer-logo">CHRONOS</h2>
          <p className="footer-desc">Crafting timepieces that define generations. Premium quality, unparalleled precision.</p>
        </div>
        <div className="footer-links">
          <h3>Shop</h3>
          <ul>
            <li><a href="#">Men's Watches</a></li>
            <li><a href="#">Women's Watches</a></li>
            <li><a href="#">Accessories</a></li>
            <li><a href="#">Special Editions</a></li>
          </ul>
        </div>
        <div className="footer-links">
          <h3>Support</h3>
          <ul>
            <li><a href="#">Contact Us</a></li>
            <li><a href="#">Shipping & Returns</a></li>
            <li><a href="#">Warranty</a></li>
            <li><a href="#">FAQ</a></li>
          </ul>
        </div>
        <div className="footer-subscribe">
          <h3>Newsletter</h3>
          <p>Subscribe for exclusive releases and insider access.</p>
          <form className="subscribe-form">
            <input type="email" placeholder="Email Address" />
            <button type="button" className="btn-primary" style={{padding: '0.8rem 1.5rem', fontSize: '0.7rem'}}>Submit</button>
          </form>
        </div>
      </div>
      <div className="footer-bottom">
        <p>&copy; {new Date().getFullYear()} Chronos Watches. All rights reserved.</p>
      </div>
    </footer>
  );
}
