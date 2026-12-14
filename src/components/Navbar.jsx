
import { useState } from "react";
import { Menu, X } from "lucide-react";

function Navbar() {
  const [menuOpen, setMenuOpen] = useState(false);

  const closeMenu = () => setMenuOpen(false);

  return (
    <nav className="navbar">
      <div className="container nav-container">
        <a href="#home" className="logo" onClick={closeMenu}>
          POONAM <span>INDUSTRIES</span>
        </a>

        <button
          className="menu-toggle"
          type="button"
          onClick={() => setMenuOpen(!menuOpen)}
          aria-label={menuOpen ? "Close navigation menu" : "Open navigation menu"}
          aria-expanded={menuOpen}
          aria-controls="main-navigation"
        >
          {menuOpen ? <X size={25} /> : <Menu size={25} />}
        </button>

        <ul
          id="main-navigation"
          className={`nav-links ${menuOpen ? "active" : ""}`}
        >
          <li><a href="#home" onClick={closeMenu}>Home</a></li>
          <li><a href="#about" onClick={closeMenu}>About Us</a></li>
          <li><a href="#products" onClick={closeMenu}>Products</a></li>
          <li><a href="#quality" onClick={closeMenu}>Quality</a></li>
          <li><a href="#compatible" onClick={closeMenu}>Compatibility</a></li>
          <li><a href="#contact" onClick={closeMenu}>Contact</a></li>
        </ul>

        <a href="#contact" className="nav-cta">
          Get a Quote
        </a>
      </div>
    </nav>
  );
}

export default Navbar;
