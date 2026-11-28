import React, { useState } from "react";
import "./Navbar.css";
import { Menu, X, ArrowUpRight } from "lucide-react";

const Navbar = () => {
  const [menuOpen, setMenuOpen] = useState(false);

  const navLinks = [
    { name: "Home", href: "#home" },
    { name: "About", href: "#about" },
    { name: "Skills", href: "#skills" },
    { name: "Projects", href: "#projects" },
    { name: "Experience", href: "#experience" },
  ];

  const closeMenu = () => {
    setMenuOpen(false);
  };

  return (
    <header className="navbar">
      <div className="nav-container">

        {/* Logo */}
        <a href="#home" className="nav-logo" onClick={closeMenu}>
          <span className="logo-icon">N</span>

          <div className="logo-text">
            <h2>NAJIB AHMED</h2>
            <span>ARCHITECT & DESIGNER</span>
          </div>
        </a>

        {/* Desktop Navigation */}
        <nav className={`nav-menu ${menuOpen ? "active" : ""}`}>

          {navLinks.map((link, index) => (
            <a
              key={index}
              href={link.href}
              className="nav-link"
              onClick={closeMenu}
            >
              {link.name}
            </a>
          ))}

          {/* Mobile Contact Button */}
          <a
            href="#contact"
            className="mobile-contact"
            onClick={closeMenu}
          >
            Let's Talk <ArrowUpRight size={17} />
          </a>

        </nav>

        {/* Desktop Contact Button */}
        <a href="#contact" className="nav-contact">
          Let's Talk
          <ArrowUpRight size={17} />
        </a>

        {/* Mobile Menu Button */}
        <button
          className="menu-toggle"
          onClick={() => setMenuOpen(!menuOpen)}
          aria-label="Toggle navigation"
          aria-expanded={menuOpen}
        >
          {menuOpen ? <X size={27} /> : <Menu size={27} />}
        </button>

      </div>
    </header>
  );
};

export default Navbar;