import { useEffect, useMemo, useRef, useState } from "react";
import { useRachna } from "../context/RachnaContext.jsx";

const SEARCH_INDEX = [
  ["Home", "home", "Imagine it. Create it. Reimagine it.", "start welcome rachna"],
  ["Create Your Outfit", "create", "Upload inspiration, describe your outfit and choose a fabric source", "pinterest instagram design custom outfit brief upload budget"],
  ["Fabric Marketplace", "fabrics", "Browse fabrics, accessories and fabric dealers", "cotton silk linen georgette chiffon velvet organza printed lace buttons shop colour"],
  ["Rewear & Reuse", "rewear", "Sell, donate or transform your old clothes", "pre-loved upcycle wardrobe circular"],
  ["Find a Tailor", "tailor", "Search tailors and designers by location and speciality", "stitch blouse kurti bridal alteration quote"],
  ["RACHNA Delivery", "delivery", "Pickup requests, sample tracking and delivery partners", "courier van parcel"],
  ["My Account", "account", "Orders, saved designs, wardrobe, listings and settings", "profile login dashboard reviews donations"],
  ["Become a Partner", "partner", "Join as a tailor, supplier, reuse or delivery partner", "register dashboard apply"],
  ["About RACHNA", "about", "Our story, mission, vision and values", "circular fashion community"],
  ["Contact Us", "contact", "Send a message to the RACHNA team", "email support enquiry"],
  ["FAQ & Help Centre", "faq", "Answers to common questions", "help questions how privacy"],
  ["Wishlist", "wishlist", "Fabrics, accessories and pre-loved finds you saved", "hearts saved favourites"],
  ["Shopping Bag", "bag", "Review your selected materials and delivery details", "cart checkout total"],
  ["Banarasi Silk", "fabrics", "Sample fabric in the marketplace", "silk zari festive"],
  ["Handloom Cotton", "fabrics", "Sample fabric in the marketplace", "cotton weave"],
  ["Laces, buttons and trims", "fabrics#acc", "Fashion accessories section", "accessories embroidery tassels beads"],
  ["Pre-loved fabrics", "fabrics#pre", "Recovered fabrics and reusable materials", "recovered reuse"],
  ["Design With My Wardrobe", "rewear#wardrobe", "Upload clothes you own for sample ideas", "reimagine ideas"],
  ["Sell your clothes", "rewear#sell", "Listing form for pre-loved garments", "resale list"],
  ["Donate clothes", "rewear#donate", "Demonstration donation request form", "charity give"],
  ["Transform old clothes", "rewear#transform", "Saree to dress, kurti to co-ord and more", "upcycle"],
  ["Track a delivery", "delivery#track", "Sample tracking timeline", "tracking id status"],
  ["Request a pickup", "delivery#request", "Demonstration pickup request form", "collect fabric"],
  ["Delivery partner form", "delivery#join", "Demo registration for delivery partners", "rider vehicle"],
  ["Contact form", "contact#form", "Demo message form", "write message"],
  ["Social media", "contact", "Placeholder social links", "instagram pinterest"],
];

export default function SearchDialog() {
  const { searchOpen, setSearchOpen, go } = useRachna();
  const [query, setQuery] = useState("");
  const inputRef = useRef(null);

  const results = useMemo(() => {
    const terms = query.toLowerCase().trim().split(/\s+/).filter(Boolean);
    return SEARCH_INDEX.filter((item) => {
      const haystack = `${item[0]} ${item[2]} ${item[3]}`.toLowerCase();
      return terms.every((term) => haystack.includes(term));
    }).slice(0, query ? 10 : 8);
  }, [query]);

  useEffect(() => {
    if (searchOpen) inputRef.current?.focus();
    else setQuery("");
  }, [searchOpen]);

  useEffect(() => {
    function onKeyDown(event) {
      if (event.key === "Escape") setSearchOpen(false);
    }
    window.addEventListener("keydown", onKeyDown);
    return () => window.removeEventListener("keydown", onKeyDown);
  }, [setSearchOpen]);

  if (!searchOpen) return null;

  return (
    <div
      className="search-overlay"
      role="presentation"
      onMouseDown={(event) => {
        if (event.target === event.currentTarget) setSearchOpen(false);
      }}
    >
      <section className="search-panel" role="dialog" aria-modal="true" aria-label="Search RACHNA">
        <div className="search-controls">
          <input
            ref={inputRef}
            type="search"
            placeholder="Search pages, fabrics, topics…"
            aria-label="Search RACHNA"
            value={query}
            onChange={(event) => setQuery(event.target.value)}
            onKeyDown={(event) => {
              if (event.key === "Enter" && results[0]) {
                go(results[0][1]);
                setSearchOpen(false);
              }
            }}
          />
          <button type="button" aria-label="Close search" onClick={() => setSearchOpen(false)}>✕</button>
        </div>
        <div className="search-results">
          {results.length ? results.map(([title, route, description]) => (
            <button
              type="button"
              className="search-result"
              key={`${title}-${route}`}
              onClick={() => {
                go(route);
                setSearchOpen(false);
              }}
            >
              <strong>{title}</strong>
              <span>{description}</span>
            </button>
          )) : <p className="search-empty">No matches. Try another word, or visit the FAQ & Help Centre.</p>}
        </div>
      </section>
    </div>
  );
}
