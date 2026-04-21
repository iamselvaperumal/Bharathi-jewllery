import { useEffect, useState } from "react";
import { BrowserRouter, Route, Routes, useLocation } from "react-router-dom";
import Navbar from "./components/Navbar";
import { Cursor, Footer } from "./components/shared";
import "./index.css";
import CollectionPage from "./pages/CollectionPage";
import HomePage from "./pages/HomePage";
import {
  AboutPage,
  BestSellersPage,
  ContactPage,
  ProductDetailPage,
} from "./pages/OtherPages";

function PageLoader() {
  const [done, setDone] = useState(false);
  useEffect(() => {
    const t = setTimeout(() => setDone(true), 2000);
    return () => clearTimeout(t);
  }, []);
  return (
    <div className={`page-loader${done ? " done" : ""}`}>
      <div style={{ textAlign: "center" }}>
        <div
          style={{
            fontFamily: "var(--serif)",
            fontSize: 36,
            fontWeight: 300,
            letterSpacing: 10,
            color: "var(--gold-light)",
            textTransform: "uppercase",
            marginBottom: 8,
          }}
        >
          Bharathi{" "}
        </div>
        <div
          style={{
            fontSize: 9,
            letterSpacing: 5,
            color: "var(--gold)",
            textTransform: "uppercase",
            fontFamily: "var(--sans)",
            marginBottom: 28,
          }}
        >
          Fine Jewellery · SALEM
        </div>
        <div className="loader-bar" />
        <div
          style={{
            fontSize: 10,
            letterSpacing: 3,
            color: "rgba(201,168,76,0.4)",
            textTransform: "uppercase",
            fontFamily: "var(--sans)",
            marginTop: 16,
          }}
        >
          Est. 1924
        </div>
      </div>
    </div>
  );
}

function ScrollToTop() {
  const { pathname } = useLocation();
  useEffect(() => {
    window.scrollTo({ top: 0, behavior: "instant" });
  }, [pathname]);
  return null;
}

function AppRoutes() {
  return (
    <>
      <ScrollToTop />
      <Navbar />
      <main>
        <Routes>
          <Route path="/" element={<HomePage />} />
          <Route path="/collection/:id" element={<CollectionPage />} />
          <Route path="/bestsellers" element={<BestSellersPage />} />
          <Route path="/product/:id" element={<ProductDetailPage />} />
          <Route path="/about" element={<AboutPage />} />
          <Route path="/contact" element={<ContactPage />} />
          <Route path="*" element={<HomePage />} />
        </Routes>
      </main>
      <Footer />
    </>
  );
}

export default function App() {
  return (
    <BrowserRouter>
      <PageLoader />
      <Cursor />
      <AppRoutes />
    </BrowserRouter>
  );
}
