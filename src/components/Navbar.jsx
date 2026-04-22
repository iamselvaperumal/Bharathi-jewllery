import { useEffect, useState } from "react";
import { Link, useLocation } from "react-router-dom";
import { COLLECTIONS } from "../data";

export default function Navbar() {
  const [scrolled, setScrolled] = useState(false);
  const [menuOpen, setMenuOpen] = useState(false);
  const [collOpen, setCollOpen] = useState(false);
  const [cartCount] = useState(2);
  const location = useLocation();
  const isHome = location.pathname === "/";

  useEffect(() => {
    const fn = () => setScrolled(window.scrollY > 60);
    window.addEventListener("scroll", fn);
    return () => window.removeEventListener("scroll", fn);
  }, []);

  useEffect(() => {
    setMenuOpen(false);
    setCollOpen(false);
  }, [location]);

  const isDark = !scrolled && isHome;

  return (
    <>
      <nav
        className="navbar"
        style={{
          background: scrolled ? "rgba(255,255,255,0.98)" : "transparent",
          borderBottom: scrolled
            ? "1px solid rgba(243, 229, 171, 0.2)"
            : "none",
          padding: scrolled ? "0.85rem 0" : "1.6rem 0",
        }}
      >
        <div
          style={{
            maxWidth: 1320,
            margin: "0 auto",
            padding: "0 2.5rem",
            display: "flex",
            alignItems: "center",
            justifyContent: "space-between",
          }}
        >
          {/* LOGO */}
          <Link
            to="/"
            style={{
              textDecoration: "none",
              display: "flex",
              flexDirection: "column",
              lineHeight: 1,
            }}
          >
            <span
              style={{
                fontFamily: "var(--serif)",
                fontSize: 24,
                fontWeight: 300,
                letterSpacing: 7,
                color: isDark ? "#FFF" : "var(--text-heading)",
                textTransform: "uppercase",
                transition: "color 0.4s",
              }}
            >
              BHARATHI
            </span>
            <span
              style={{
                fontSize: 8,
                letterSpacing: 5,
                color: isDark ? "var(--primary-accent)" : "#1a1714",
                textTransform: "uppercase",
                marginTop: 3,
                fontFamily: "var(--sans)",
              }}
            >
              Fine Jewellery · SALEM
            </span>
          </Link>

          {/* DESKTOP NAV */}
          <div
            style={{ display: "flex", gap: 36, alignItems: "center" }}
            className="desktop-only"
          >
            <Link
              className={`nav-link${location.pathname === "/" ? " active" : ""}`}
              to="/"
              style={{
                color: isDark
                  ? "rgba(255,255,255,0.85)"
                  : "var(--text-heading)",
                fontFamily: "var(--sans)",
              }}
            >
              Home
            </Link>

            {/* COLLECTIONS DROPDOWN */}
            <div
              style={{ position: "relative" }}
              onMouseEnter={() => setCollOpen(true)}
              onMouseLeave={() => setCollOpen(false)}
            >
              <span
                className="nav-link"
                style={{
                  color: isDark
                    ? "rgba(255,255,255,0.85)"
                    : "var(--text-heading)",
                  fontFamily: "var(--sans)",
                  cursor: "pointer",
                  display: "flex",
                  alignItems: "center",
                  gap: 5,
                }}
              >
                Collections
                <svg width="10" height="6" viewBox="0 0 10 6" fill="none">
                  <path
                    d="M1 1l4 4 4-4"
                    stroke="currentColor"
                    strokeWidth="1.2"
                    strokeLinecap="round"
                  />
                </svg>
              </span>
              <div
                style={{
                  position: "absolute",
                  top: "100%",
                  left: "50%",
                  transform: "translateX(-50%)",
                  background: "rgba(255,255,255,0.99)",
                  border: "1px solid rgba(243, 229, 171, 0.25)",
                  backdropFilter: "blur(20px)",
                  padding: "1.5rem",
                  opacity: collOpen ? 1 : 0,
                  visibility: collOpen ? "visible" : "hidden",
                  transform: collOpen
                    ? "translateX(-50%) translateY(0)"
                    : "translateX(-50%) translateY(-8px)",
                  transition: "all 0.3s var(--ease-luxury)",
                  minWidth: 480,
                  boxShadow: "0 20px 60px rgba(28, 28, 28, 0.1)",
                  display: "grid",
                  gridTemplateColumns: "1fr 1fr",
                  gap: 4,
                }}
              >
                {COLLECTIONS.map((col) => (
                  <Link
                    key={col.id}
                    to={`/collection/${col.id}`}
                    style={{ textDecoration: "none" }}
                  >
                    <div
                      style={{
                        display: "flex",
                        alignItems: "center",
                        gap: 14,
                        padding: "12px 14px",
                        transition: "background 0.25s",
                        borderRadius: 2,
                      }}
                      onMouseEnter={(e) =>
                        (e.currentTarget.style.background =
                          "rgba(243, 229, 171, 0.08)")
                      }
                      onMouseLeave={(e) =>
                        (e.currentTarget.style.background = "transparent")
                      }
                    >
                      <img
                        src={col.thumb}
                        alt={col.title}
                        style={{
                          width: 44,
                          height: 44,
                          objectFit: "cover",
                          borderRadius: 2,
                          border: "1px solid rgba(243, 229, 171, 0.2)",
                        }}
                      />
                      <div>
                        <div
                          style={{
                            fontFamily: "var(--serif)",
                            fontSize: 17,
                            fontWeight: 400,
                            color: "var(--text-heading)",
                          }}
                        >
                          {col.title}
                        </div>
                        <div
                          style={{
                            fontSize: 10,
                            color: "#1a1714",
                            letterSpacing: 1.5,
                          }}
                        >
                          {col.count} pieces
                        </div>
                      </div>
                    </div>
                  </Link>
                ))}
              </div>
            </div>

            {[
              ["Best Sellers", "/bestsellers"],
              ["About", "/about"],
              ["Contact", "/contact"],
            ].map(([label, path]) => (
              <Link
                key={path}
                className={`nav-link${location.pathname === path ? " active" : ""}`}
                to={path}
                style={{
                  color: isDark
                    ? "rgba(255,255,255,0.85)"
                    : "var(--text-heading)",
                  fontFamily: "var(--sans)",
                  textDecoration: "none",
                }}
              >
                {label}
              </Link>
            ))}
          </div>

          {/* ICONS */}
          <div style={{ display: "flex", gap: 18, alignItems: "center" }}>
            {[
              <svg
                width="18"
                height="18"
                viewBox="0 0 24 24"
                fill="none"
                stroke="currentColor"
                strokeWidth="1.5"
              >
                <circle cx="11" cy="11" r="8" />
                <path d="m21 21-4.35-4.35" />
              </svg>,
              <svg
                width="18"
                height="18"
                viewBox="0 0 24 24"
                fill="none"
                stroke="currentColor"
                strokeWidth="1.5"
              >
                <path d="M20 21v-2a4 4 0 0 0-4-4H8a4 4 0 0 0-4 4v2" />
                <circle cx="12" cy="7" r="4" />
              </svg>,
            ].map((icon, i) => (
              <button
                key={i}
                style={{
                  background: "none",
                  border: "none",
                  cursor: "pointer",
                  color: isDark ? "#FFF" : "var(--text-heading)",
                  padding: 4,
                  transition: "color 0.3s",
                }}
              >
                {icon}
              </button>
            ))}
            <button
              style={{
                background: "none",
                border: "none",
                cursor: "pointer",
                color: isDark ? "#FFF" : "var(--text-heading)",
                position: "relative",
                padding: 4,
              }}
            >
              <svg
                width="18"
                height="18"
                viewBox="0 0 24 24"
                fill="none"
                stroke="currentColor"
                strokeWidth="1.5"
              >
                <path d="M6 2 3 6v14a2 2 0 0 0 2 2h14a2 2 0 0 0 2-2V6l-3-4z" />
                <line x1="3" y1="6" x2="21" y2="6" />
                <path d="M16 10a4 4 0 0 1-8 0" />
              </svg>
              <span
                style={{
                  position: "absolute",
                  top: -1,
                  right: -1,
                  width: 16,
                  height: 16,
                  background: "var(--primary-accent)",
                  borderRadius: "50%",
                  fontSize: 9,
                  color: "var(--text-heading)",
                  display: "flex",
                  alignItems: "center",
                  justifyContent: "center",
                  fontWeight: 700,
                }}
              >
                {cartCount}
              </span>
            </button>

            {/* HAMBURGER */}
            <button
              className="mobile-only"
              onClick={() => setMenuOpen(!menuOpen)}
              style={{
                background: "none",
                border: "none",
                cursor: "pointer",
                color: isDark ? "#FFF" : "var(--text-heading)",
                padding: 4,
              }}
            >
              <svg
                width="22"
                height="22"
                viewBox="0 0 24 24"
                fill="none"
                stroke="currentColor"
                strokeWidth="1.5"
              >
                {menuOpen ? (
                  <>
                    <line x1="18" y1="6" x2="6" y2="18" />
                    <line x1="6" y1="6" x2="18" y2="18" />
                  </>
                ) : (
                  <>
                    <line x1="3" y1="6" x2="21" y2="6" />
                    <line x1="3" y1="12" x2="21" y2="12" />
                    <line x1="3" y1="18" x2="21" y2="18" />
                  </>
                )}
              </svg>
            </button>
          </div>
        </div>

        {/* MOBILE MENU */}
        {menuOpen && (
          <div
            style={{
              background: "rgba(255,255,255,0.99)",
              borderTop: "1px solid rgba(243, 229, 171, 0.2)",
              padding: "1.5rem 2.5rem",
              display: "flex",
              flexDirection: "column",
              gap: 20,
            }}
          >
            {[
              ["Home", "/"],
              ...COLLECTIONS.map((c) => [c.title, `/collection/${c.id}`]),
              ["Best Sellers", "/bestsellers"],
              ["About", "/about"],
              ["Contact", "/contact"],
            ].map(([label, path]) => (
              <Link
                key={path}
                to={path}
                style={{
                  fontFamily: "var(--sans)",
                  fontSize: 11,
                  letterSpacing: 3,
                  textTransform: "uppercase",
                  color: "var(--text-heading)",
                  textDecoration: "none",
                }}
                onClick={() => setMenuOpen(false)}
              >
                {label}
              </Link>
            ))}
          </div>
        )}
      </nav>

      <style>{`
        @media (max-width: 900px) {
          .desktop-only { display: none !important; }
          .mobile-only { display: block !important; }
        }
        @media (min-width: 901px) {
          .mobile-only { display: none !important; }
          .desktop-only { display: flex !important; }
        }
      `}</style>
    </>
  );
}
