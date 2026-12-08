import { useState } from "react";

export default function Header() {
  const [menuOpen, setMenuOpen] = useState(false);

  const links = [
    { label: "Home", href: "#home" },
    { label: "Explore Products", href: "#catalogue" },
    { label: "Basket Optimizer", href: "#optimizer" },
    { label: "Our Evidence", href: "#evidence" },
  ];

  return (
    <header className="site-header">
      <div className="container header-inner">
        <a href="#home" className="brand" onClick={() => setMenuOpen(false)}>
          <span className="brand-arabic" lang="ar" dir="rtl">
            أصل وزاد
          </span>
          <span className="brand-english">ASL WA ZAD</span>
        </a>

        <button
          type="button"
          className="menu-toggle"
          aria-expanded={menuOpen}
          aria-controls="main-navigation"
          onClick={() => setMenuOpen(!menuOpen)}
        >
          {menuOpen ? "Close" : "Menu"}
        </button>

        <nav
          id="main-navigation"
          aria-label="Main navigation"
          className={menuOpen ? "navigation open" : "navigation"}
        >
          {links.map((link) => (
            <a
              key={link.href}
              href={link.href}
              onClick={() => setMenuOpen(false)}
            >
              {link.label}
            </a>
          ))}
        </nav>
      </div>
    </header>
  );
}
