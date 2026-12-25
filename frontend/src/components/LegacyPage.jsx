import { useEffect } from "react";
import { useLocation } from "react-router-dom";
import { useRachna } from "../context/RachnaContext.jsx";

const PAGE_TITLES = {
  home: "Home",
  create: "Create Your Outfit",
  fabrics: "Fabric Marketplace",
  rewear: "Rewear & Reuse",
  tailor: "Find a Tailor",
  delivery: "RACHNA Delivery",
  account: "My Account",
  partner: "Become a Partner",
  about: "About RACHNA",
  contact: "Contact Us",
  faq: "FAQ & Help Centre",
  wishlist: "Wishlist & Shopping Bag",
};

export default function LegacyPage({ page, view }) {
  const { iframeRef, store, activeView, postState } = useRachna();
  const location = useLocation();
  const currentView = view || (page === "wishlist" && activeView === "bag" ? "bag" : "");
  const anchor = location.hash.slice(1);

  useEffect(() => {
    document.title = `RACHNA – ${PAGE_TITLES[page]}`;
  }, [page]);

  function onLoad() {
    postState();
    if (currentView) {
      iframeRef.current?.contentWindow.postMessage(
        { rx: 1, view: currentView },
        window.location.origin,
      );
    }
    iframeRef.current?.contentWindow.postMessage(
      { rx: 1, scroll: "top" },
      window.location.origin,
    );
    if (anchor) {
      iframeRef.current?.contentWindow.postMessage(
        { rx: 1, anchor },
        window.location.origin,
      );
    }
  }

  return (
    <iframe
      key={`${page}-${currentView}-${location.key}`}
      ref={iframeRef}
      className="legacy-page"
      title={`RACHNA – ${PAGE_TITLES[page]}`}
      src={`/pages/${page}.html`}
      onLoad={onLoad}
      data-wishlist-count={store.wish.length}
      data-bag-count={store.cart.reduce((count, item) => count + item.qty, 0)}
    />
  );
}
