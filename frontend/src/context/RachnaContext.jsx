import { createContext, useCallback, useContext, useEffect, useRef, useState } from "react";
import { useNavigate } from "react-router-dom";

const STORAGE_KEY = "rachna-preview-store-v1";
const SEED = {
  wish: ["F2", "F4", "F8", "A0", "A1", "L6"],
  cart: [
    { id: "F2", qty: 2, color: "Pink" },
    { id: "A0", qty: 3, color: "" },
  ],
};

const RachnaContext = createContext(null);

function readStore() {
  try {
    const stored = JSON.parse(localStorage.getItem(STORAGE_KEY));
    if (stored && Array.isArray(stored.wish) && Array.isArray(stored.cart)) {
      return stored;
    }
  } catch (error) {
    console.error("Could not read the saved RACHNA demo store.", error);
  }
  return JSON.parse(JSON.stringify(SEED));
}

export function RachnaProvider({ children }) {
  const navigate = useNavigate();
  const iframeRef = useRef(null);
  const pendingAnchor = useRef("");
  const [store, setStore] = useState(readStore);
  const [searchOpen, setSearchOpen] = useState(false);
  const [activeView, setActiveView] = useState("");

  useEffect(() => {
    try {
      localStorage.setItem(STORAGE_KEY, JSON.stringify(store));
    } catch (error) {
      console.error("Could not persist the RACHNA demo store.", error);
    }
  }, [store]);

  const postState = useCallback((target = iframeRef.current?.contentWindow) => {
    if (!target) return;
    target.postMessage({ rx: 1, t: "state", wish: store.wish, cart: store.cart }, window.location.origin);
  }, [store]);

  const go = useCallback((route) => {
    if (route === "search") {
      setSearchOpen(true);
      return;
    }

    const [page, anchor = ""] = route.split("#");
    const normalized = page === "bag" ? "wishlist" : page;
    const validPages = new Set([
      "home", "create", "fabrics", "rewear", "tailor", "delivery",
      "account", "partner", "about", "contact", "faq", "wishlist",
    ]);

    pendingAnchor.current = anchor;
    setActiveView(
      normalized === "wishlist"
        ? page === "bag" || anchor === "v-bag" ? "bag" : "wishlist"
        : "",
    );
    navigate(`/${validPages.has(normalized) ? normalized : "home"}`);
  }, [navigate]);

  useEffect(() => {
    function onMessage(event) {
      if (event.source !== iframeRef.current?.contentWindow) return;
      const message = event.data;
      if (!message || typeof message !== "object") return;

      if (message.go) {
        go(message.go);
      } else if (message.t === "hello") {
        postState(event.source);
        if (pendingAnchor.current) {
          event.source.postMessage({ rx: 1, anchor: pendingAnchor.current }, window.location.origin);
          pendingAnchor.current = "";
        }
      } else if (message.t === "patch") {
        setStore((current) => {
          const wishPrefixes = message.pxw || [];
          const cartPrefixes = message.pxc || [];
          const keptWish = current.wish.filter((id) => !wishPrefixes.includes(id.charAt(0)));
          const keptCart = current.cart.filter((item) => !cartPrefixes.includes(item.id.charAt(0)));
          return {
            wish: keptWish.concat((message.wish || []).filter((id) => wishPrefixes.includes(id.charAt(0)))),
            cart: keptCart.concat((message.cart || []).filter((item) => cartPrefixes.includes(item.id.charAt(0)))),
          };
        });
      } else if (message.t === "reset") {
        setStore(JSON.parse(JSON.stringify(SEED)));
      }
    }

    window.addEventListener("message", onMessage);
    return () => window.removeEventListener("message", onMessage);
  }, [go, postState]);

  const value = {
    iframeRef,
    store,
    activeView,
    searchOpen,
    setSearchOpen,
    go,
    postState,
  };

  return <RachnaContext.Provider value={value}>{children}</RachnaContext.Provider>;
}

export function useRachna() {
  const context = useContext(RachnaContext);
  if (!context) throw new Error("useRachna must be used within RachnaProvider.");
  return context;
}
