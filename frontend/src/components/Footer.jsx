import { Link } from "react-router-dom";
import { useRachna } from "../context/RachnaContext.jsx";

const quickLinks = [
  ["Create Outfit", "/create"],
  ["Fabrics", "/fabrics"],
  ["Rewear & Reuse", "/rewear"],
  ["Find a Tailor", "/tailor"],
  ["Delivery", "/delivery"],
];

const rachnaLinks = [
  ["About Us", "/about"],
  ["Contact Us", "/contact"],
  ["FAQ & Help Centre", "/faq"],
  ["Become a Partner", "/partner"],
  ["My Account", "/account"],
  ["Wishlist", "/wishlist"],
];

export default function Footer({ onToast }) {
  const { go } = useRachna();

  return (
    <footer>
      <div className="wrap">
        <div className="foot">
          <div>
            <img src="/assets/logo.jpg" alt="RACHNA logo" />
            <p className="tl">Imagine it. Create it. Reimagine it.</p>
            <div className="social-links">
              {["Instagram", "Pinterest", "Facebook"].map((label) => (
                <a
                  href="#"
                  key={label}
                  onClick={(event) => {
                    event.preventDefault();
                    onToast(`Add your ${label} link here`);
                  }}
                >
                  {label}
                </a>
              ))}
            </div>
          </div>
          <div>
            <h4>Quick Links</h4>
            {quickLinks.map(([label, path]) => <Link key={path} to={path}>{label}</Link>)}
            <a href="#/bag" onClick={(event) => { event.preventDefault(); go("bag"); }}>Wishlist &amp; Bag</a>
          </div>
          <div>
            <h4>RACHNA</h4>
            {rachnaLinks.map(([label, path]) => <Link key={path} to={path}>{label}</Link>)}
            <a href="#/bag" onClick={(event) => { event.preventDefault(); go("bag"); }}>Shopping Bag</a>
          </div>
        </div>
        <div className="copy">© 2026 RACHNA. All rights reserved.</div>
      </div>
    </footer>
  );
}
