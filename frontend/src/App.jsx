import { Navigate, Route, Routes, useLocation } from "react-router-dom";
import { useEffect } from "react";
import SearchDialog from "./components/SearchDialog.jsx";
import About from "./pages/About.jsx";
import Account from "./pages/Account.jsx";
import Contact from "./pages/Contact.jsx";
import Create from "./pages/Create.jsx";
import Delivery from "./pages/Delivery.jsx";
import Fabrics from "./pages/Fabrics.jsx";
import FAQ from "./pages/FAQ.jsx";
import Home from "./pages/Home.jsx";
import Partner from "./pages/Partner.jsx";
import Rewear from "./pages/Rewear.jsx";
import Tailor from "./pages/Tailor.jsx";
import Wishlist from "./pages/Wishlist.jsx";

export default function App() {
  const location = useLocation();

  useEffect(() => {
    window.scrollTo(0, 0);
  }, [location.pathname]);

  return (
    <main className="app-shell">
      <Routes>
        <Route path="/" element={<Navigate to="/home" replace />} />
        <Route path="/home" element={<Home />} />
        <Route path="/create" element={<Create />} />
        <Route path="/fabrics" element={<Fabrics />} />
        <Route path="/rewear" element={<Rewear />} />
        <Route path="/tailor" element={<Tailor />} />
        <Route path="/delivery" element={<Delivery />} />
        <Route path="/account" element={<Account />} />
        <Route path="/partner" element={<Partner />} />
        <Route path="/about" element={<About />} />
        <Route path="/contact" element={<Contact />} />
        <Route path="/faq" element={<FAQ />} />
        <Route path="/wishlist" element={<Wishlist />} />
        <Route path="*" element={<Navigate to="/home" replace />} />
      </Routes>
      <SearchDialog />
    </main>
  );
}
