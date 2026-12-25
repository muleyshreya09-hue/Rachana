import { useEffect, useState } from "react";
import { Link } from "react-router-dom";
import { useRachna } from "../context/RachnaContext.jsx";
import Button from "./Button.jsx";

const primaryLinks = [
  ["Home", "/home"],
  ["Create Outfit", "/create"],
  ["Fabrics", "/fabrics"],
  ["Rewear & Reuse", "/rewear"],
  ["Find a Tailor", "/tailor"],
];

const additionalLinks = [
  ["About", "/about"],
  ["Delivery", "/delivery"],
  ["Contact", "/contact"],
  ["Help Centre", "/faq"],
  ["My Account", "/account"],
  ["Become a Partner", "/partner"],
];

function SearchIcon() {
  return <svg viewBox="0 0 24 24" aria-hidden="true"><circle cx="11" cy="11" r="7" /><path d="m20 20-4-4" /></svg>;
}

function WishlistIcon() {
  return <svg viewBox="0 0 24 24" aria-hidden="true"><path d="M12 20s-7-4.5-7-10a4 4 0 0 1 7-2.5A4 4 0 0 1 19 10c0 5.5-7 10-7 10z" /></svg>;
}

function BagIcon() {
  return <svg viewBox="0 0 24 24" aria-hidden="true"><path d="M5 8h14l-1 12H6zM9 8a3 3 0 0 1 6 0" /></svg>;
}

function MenuIcon() {
  return <svg viewBox="0 0 24 24" aria-hidden="true"><path d="M4 7h16M4 12h16M4 17h16" /></svg>;
}

export default function Navbar({ onToast }) {
  const { store, setSearchOpen, go } = useRachna();
  const [menuOpen, setMenuOpen] = useState(false);
  const [loginOpen, setLoginOpen] = useState(false);
  const bagCount = store.cart.reduce((count, item) => count + item.qty, 0);

  useEffect(() => {
    function onKeyDown(event) {
      if (event.key === "Escape") setLoginOpen(false);
    }
    window.addEventListener("keydown", onKeyDown);
    return () => window.removeEventListener("keydown", onKeyDown);
  }, []);

  function closeMenu() {
    setMenuOpen(false);
  }

  return (
    <>
      <nav>
        <div className="wrap nav">
          <Link to="/home" onClick={closeMenu}>
            <img src="/assets/logo.jpg" alt="RACHNA logo" />
          </Link>
          <div className={`links${menuOpen ? " open" : ""}`} id="links">
            {primaryLinks.map(([label, path]) => (
              <Link key={path} to={path} onClick={closeMenu}>{label}</Link>
            ))}
            <button
              type="button"
              className="xl nav-link-button"
              onClick={() => {
                closeMenu();
                setSearchOpen(true);
              }}
            >
              Search
            </button>
            {additionalLinks.map(([label, path]) => (
              <Link className="xl" key={path} to={path} onClick={closeMenu}>{label}</Link>
            ))}
          </div>
          <div className="icons">
            <button className="ib hide s" type="button" aria-label="Search" onClick={() => setSearchOpen(true)}>
              <SearchIcon />
            </button>
            <button className="ib hide w keep" type="button" aria-label="Wishlist" onClick={() => go("wishlist")}>
              <WishlistIcon />
              <span className="bdg" hidden={!store.wish.length}>{store.wish.length}</span>
            </button>
            <button className="ib hide keep" type="button" aria-label="Shopping bag" onClick={() => go("bag")}>
              <BagIcon />
              <span className="bdg" hidden={!bagCount}>{bagCount}</span>
            </button>
            <Button id="login" type="button" onClick={() => setLoginOpen(true)}>Login / Sign Up</Button>
            <button
              className="ib burger"
              id="burger"
              type="button"
              aria-label="Menu"
              aria-expanded={menuOpen}
              onClick={() => setMenuOpen((open) => !open)}
            >
              <MenuIcon />
            </button>
          </div>
        </div>
      </nav>
      {loginOpen && (
        <div className="modal open" role="presentation" onMouseDown={(event) => {
          if (event.target === event.currentTarget) setLoginOpen(false);
        }}>
          <div className="box" role="dialog" aria-modal="true" aria-labelledby="login-title">
            <h3 id="login-title">Welcome to RACHNA</h3>
            <p style={{ margin: "0 0 12px" }}>
              Sign-in is a placeholder in this preview. No account is created.
            </p>
            <input type="email" placeholder="Email" aria-label="Email" />
            <input type="password" placeholder="Password" aria-label="Password" />
            <div className="cta" style={{ marginTop: 12 }}>
              <Button type="button" onClick={() => onToast("Authentication is not connected yet")}>Continue</Button>
              <Button type="button" variant="ghost" onClick={() => setLoginOpen(false)}>Close</Button>
            </div>
          </div>
        </div>
      )}
    </>
  );
}
