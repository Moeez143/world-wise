import { useEffect, useRef, useState } from "react";
import { NavLink } from "react-router-dom";
import styles from "./PageNav.module.css";
import Logo from "./Logo";

function PageNav() {
  const [menuOpen, setMenuOpen] = useState(false);
  const navRef = useRef(null);

  useEffect(() => {
    if (!menuOpen) return;

    function handlePointerDown(event) {
      if (!navRef.current?.contains(event.target)) setMenuOpen(false);
    }

    function handleKeyDown(event) {
      if (event.key === "Escape") setMenuOpen(false);
    }

    document.addEventListener("pointerdown", handlePointerDown);
    document.addEventListener("keydown", handleKeyDown);

    return () => {
      document.removeEventListener("pointerdown", handlePointerDown);
      document.removeEventListener("keydown", handleKeyDown);
    };
  }, [menuOpen]);

  return (
    <nav className={styles.nav} ref={navRef} aria-label="Main navigation">
      <Logo />

      <button
        type="button"
        className={styles.menuButton}
        aria-label={menuOpen ? "Close menu" : "Open menu"}
        aria-controls="page-menu"
        aria-expanded={menuOpen}
        onClick={() => setMenuOpen((open) => !open)}
      >
        <span />
        <span />
        <span />
      </button>

      <ul id="page-menu" className={menuOpen ? styles.menuOpen : undefined}>
        <li>
          <NavLink to="/product" onClick={() => setMenuOpen(false)}>
            Product
          </NavLink>
        </li>
        <li>
          <NavLink to="/pricing" onClick={() => setMenuOpen(false)}>
            Pricing
          </NavLink>
        </li>
        <li>
          <NavLink
            to="/login"
            className={styles.ctaLink}
            onClick={() => setMenuOpen(false)}
          >
            Log in
          </NavLink>
        </li>
      </ul>
    </nav>
  );
}

export default PageNav;
