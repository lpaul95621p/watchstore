import Link from "next/link";
import "./Navbar.css";

export default function Navbar() {
  return (
    <header className="navbar glass-panel">
      <div className="container nav-container">
        <Link href="/" className="nav-logo">CHRONOS</Link>
        <nav className="nav-links">
          <Link href="#collections" className="nav-link">Collections</Link>
          <Link href="#men" className="nav-link">Men</Link>
          <Link href="#women" className="nav-link">Women</Link>
          <Link href="#about" className="nav-link">About</Link>
        </nav>
        <div className="nav-actions">
          <button className="icon-btn">🔍</button>
          <button className="icon-btn">🛒</button>
        </div>
      </div>
    </header>
  );
}
