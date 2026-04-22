import { useEffect, useRef, useState } from "react";
import { Link } from "react-router-dom";
import { COLLECTIONS } from "../data";

// ── GOLD DIVIDER ──
export function GoldDivider({ color = "var(--primary-accent)", style = {} }) {
  return (
    <div className="gold-divider" style={style}>
      <svg width="14" height="14" viewBox="0 0 14 14" fill={color}>
        <path d="M7 0L8.5 5.5L14 7L8.5 8.5L7 14L5.5 8.5L0 7L5.5 5.5Z" />
      </svg>
    </div>
  );
}

// ── STARS ──
export function Stars({ count = 5, size = 13 }) {
  return (
    <div style={{ display: "flex", gap: 3, alignItems: "center" }}>
      {Array.from({ length: 5 }).map((_, i) => (
        <svg
          key={i}
          width={size}
          height={size}
          viewBox="0 0 14 14"
          fill={
            i < count ? "var(--primary-accent)" : "rgba(243, 229, 171, 0.2)"
          }
        >
          <path d="M7 0L8.5 5.5L14 7L8.5 8.5L7 14L5.5 8.5L0 7L5.5 5.5Z" />
        </svg>
      ))}
    </div>
  );
}

// ── REVEAL HOOK ──
export function useReveal() {
  const ref = useRef(null);
  const [visible, setVisible] = useState(false);
  useEffect(() => {
    const obs = new IntersectionObserver(
      ([e]) => {
        if (e.isIntersecting) setVisible(true);
      },
      { threshold: 0.12 },
    );
    if (ref.current) obs.observe(ref.current);
    return () => obs.disconnect();
  }, []);
  return [ref, visible];
}

// ── CURSOR ──
export function Cursor() {
  const dot = useRef(null);
  const ring = useRef(null);
  useEffect(() => {
    let x = 0,
      y = 0,
      rx = 0,
      ry = 0;
    const move = (e) => {
      x = e.clientX;
      y = e.clientY;
      if (dot.current) {
        dot.current.style.left = x + "px";
        dot.current.style.top = y + "px";
      }
    };
    const animate = () => {
      rx += (x - rx) * 0.12;
      ry += (y - ry) * 0.12;
      if (ring.current) {
        ring.current.style.left = rx + "px";
        ring.current.style.top = ry + "px";
      }
      requestAnimationFrame(animate);
    };
    window.addEventListener("mousemove", move);
    animate();
    return () => window.removeEventListener("mousemove", move);
  }, []);
  return (
    <div className="cursor" aria-hidden="true">
      <div ref={ring} className="cursor-ring" style={{ position: "fixed" }} />
      <div ref={dot} className="cursor-dot" style={{ position: "fixed" }} />
    </div>
  );
}

// ── MARQUEE ──
export function Marquee({ items, dark = true }) {
  const text = items.flatMap((item) => [item, "·"]);
  return (
    <div
      style={{
        background: dark ? "var(--text-heading)" : "var(--primary-accent)",
        padding: "13px 0",
        overflow: "hidden",
        whiteSpace: "nowrap",
      }}
    >
      <div
        style={{
          display: "inline-flex",
          animation: "marqueeScroll 26s linear infinite",
        }}
      >
        {[...text, ...text].map((t, i) => (
          <span
            key={i}
            style={{
              fontSize: 10,
              letterSpacing: 4,
              textTransform: "uppercase",
              fontFamily: "var(--sans)",
              fontWeight: 300,
              color:
                t === "·"
                  ? "var(--primary-accent)"
                  : dark
                    ? "rgba(255,255,255,0.5)"
                    : "var(--muted)",
              padding: "0 18px",
            }}
          >
            {t}
          </span>
        ))}
      </div>
    </div>
  );
}

// ── PRODUCT CARD ──
export function ProductCard({ product, delay = 0, visible = true }) {
  const [hovered, setHovered] = useState(false);
  return (
    <div
      className="product-card reveal"
      style={{
        opacity: visible ? 1 : 0,
        transform: visible ? "translateY(0)" : "translateY(32px)",
        transition: `all 0.7s var(--ease-luxury) ${delay}s`,
      }}
      onMouseEnter={() => setHovered(true)}
      onMouseLeave={() => setHovered(false)}
    >
      <div className="product-img-wrap">
        <img className="img-main" src={product.img} alt={product.name} />
        <img
          className="img-hover"
          src={product.hoverImg}
          alt={product.name + " alt"}
        />
        {product.badge && (
          <div
            style={{
              position: "absolute",
              top: 14,
              left: 14,
              background: "var(--primary-accent)",
              color: "var(--text-heading)",
              fontSize: 9,
              letterSpacing: 2.5,
              textTransform: "uppercase",
              fontFamily: "var(--sans)",
              fontWeight: 500,
              padding: "5px 12px",
            }}
          >
            {product.badge}
          </div>
        )}
        <div
          style={{
            position: "absolute",
            inset: 0,
            background: "rgba(243, 229, 171, 0.04)",
            opacity: hovered ? 1 : 0,
            transition: "opacity 0.4s",
          }}
        />
      </div>
      <div style={{ padding: "1.4rem 1.6rem 1.6rem" }}>
        <div
          style={{
            fontSize: 9,
            letterSpacing: 3,
            color: "var(--primary-accent)",
            textTransform: "uppercase",
            fontFamily: "var(--sans)",
            marginBottom: 6,
          }}
        >
          {product.material}
        </div>
        <h3
          style={{
            fontFamily: "var(--serif)",
            fontSize: 21,
            fontWeight: 400,
            color: "var(--text-heading)",
            marginBottom: 8,
            letterSpacing: 0.5,
          }}
        >
          {product.name}
        </h3>
        <div
          style={{
            display: "flex",
            alignItems: "center",
            gap: 8,
            marginBottom: "1.2rem",
          }}
        >
          <Stars count={Math.round(product.rating)} />
          <span
            style={{
              fontSize: 11,
              color: "var(--text-body)",
              fontFamily: "var(--sans)",
            }}
          >
            ({product.reviews})
          </span>
        </div>
        <div
          style={{
            display: "flex",
            justifyContent: "space-between",
            alignItems: "center",
          }}
        >
          <span
            style={{
              fontFamily: "var(--serif)",
              fontSize: 24,
              fontWeight: 400,
              color: "var(--secondary-accent)",
            }}
          >
            {product.currency}
            {product.price.toLocaleString()}
          </span>
          <Link to={`/product/${product.id}`}>
            <button
              className="btn btn-outline-gold"
              style={{ padding: "9px 18px", fontSize: 9, letterSpacing: 2 }}
            >
              View Details
            </button>
          </Link>
        </div>
      </div>
    </div>
  );
}

// ── FOOTER ──
export function Footer() {
  return (
    <footer
      style={{
        background: "var(--text-heading)",
        padding: "5.5rem 2.5rem 2.5rem",
        color: "var(--muted)",
      }}
    >
      <div style={{ maxWidth: 1320, margin: "0 auto" }}>
        <div
          style={{
            display: "grid",
            gridTemplateColumns: "repeat(auto-fit, minmax(200px, 1fr))",
            gap: "3rem",
            marginBottom: "4rem",
          }}
        >
          <div>
            <div style={{ marginBottom: "1.5rem" }}>
              <div
                style={{
                  fontFamily: "var(--serif)",
                  fontSize: 26,
                  fontWeight: 300,
                  letterSpacing: 7,
                  color: "var(--primary-accent)",
                  textTransform: "uppercase",
                }}
              >
                Bharathi{" "}
              </div>
              <div
                style={{
                  fontSize: 8,
                  letterSpacing: 4,
                  color: "var(--primary-accent)",
                  textTransform: "uppercase",
                  marginTop: 4,
                  fontFamily: "var(--sans)",
                }}
              >
                Fine Jewellery · Est. 1924
              </div>
            </div>
            <p
              style={{
                fontSize: 13,
                lineHeight: 2.1,
                color: "var(--muted)",
                fontFamily: "var(--sans)",
                fontWeight: 300,
                maxWidth: 260,
              }}
            >
              Crafting timeless jewellery from our SALEMian atelier for over a
              century. Each piece — a legacy.
            </p>
            <div style={{ display: "flex", gap: 10, marginTop: "1.8rem" }}>
              {["IG", "FB", "TW", "PI", "YT"].map((s) => (
                <div
                  key={s}
                  style={{
                    width: 38,
                    height: 38,
                    borderRadius: "50%",
                    border: "1px solid rgba(243, 229, 171, 0.25)",
                    display: "flex",
                    alignItems: "center",
                    justifyContent: "center",
                    cursor: "pointer",
                    transition: "all 0.3s",
                  }}
                  onMouseEnter={(e) => {
                    e.currentTarget.style.borderColor = "var(--primary-accent)";
                    e.currentTarget.style.background =
                      "rgba(243, 229, 171, 0.08)";
                  }}
                  onMouseLeave={(e) => {
                    e.currentTarget.style.borderColor =
                      "rgba(243, 229, 171, 0.25)";
                    e.currentTarget.style.background = "transparent";
                  }}
                >
                  <span
                    style={{
                      fontSize: 9,
                      fontWeight: 700,
                      letterSpacing: 1,
                      color: "var(--subtle)",
                      fontFamily: "var(--sans)",
                    }}
                  >
                    {s}
                  </span>
                </div>
              ))}
            </div>
          </div>

          <div>
            <h4
              style={{
                fontSize: 10,
                letterSpacing: 4,
                textTransform: "uppercase",
                color: "var(--primary-accent)",
                marginBottom: "1.5rem",
                fontFamily: "var(--sans)",
                fontWeight: 500,
              }}
            >
              Collections
            </h4>
            <div style={{ display: "flex", flexDirection: "column", gap: 12 }}>
              {COLLECTIONS.map((col) => (
                <Link
                  key={col.id}
                  to={`/collection/${col.id}`}
                  style={{ textDecoration: "none" }}
                >
                  <FooterLink label={col.title} />
                </Link>
              ))}
            </div>
          </div>

          {[
            {
              title: "Company",
              links: [
                "Our Story",
                "Atelier",
                "Sustainability",
                "Press",
                "Careers",
              ],
            },
            {
              title: "Client Care",
              links: [
                "Contact",
                "Sizing Guide",
                "Care Guide",
                "Returns & Exchanges",
                "FAQ",
              ],
            },
          ].map((col) => (
            <div key={col.title}>
              <h4
                style={{
                  fontSize: 10,
                  letterSpacing: 4,
                  textTransform: "uppercase",
                  color: "var(--primary-accent)",
                  marginBottom: "1.5rem",
                  fontFamily: "var(--sans)",
                  fontWeight: 500,
                }}
              >
                {col.title}
              </h4>
              <div
                style={{ display: "flex", flexDirection: "column", gap: 12 }}
              >
                {col.links.map((l) => (
                  <FooterLink key={l} label={l} />
                ))}
              </div>
            </div>
          ))}

          <div>
            <h4
              style={{
                fontSize: 10,
                letterSpacing: 4,
                textTransform: "uppercase",
                color: "var(--primary-accent)",
                marginBottom: "1.5rem",
                fontFamily: "var(--sans)",
                fontWeight: 500,
              }}
            >
              Newsletter
            </h4>
            <p
              style={{
                fontSize: 12,
                lineHeight: 2,
                color: "var(--muted)",
                marginBottom: "1.2rem",
                fontFamily: "var(--sans)",
                fontWeight: 300,
              }}
            >
              Be first to receive new collections and private event invitations.
            </p>
            <div style={{ display: "flex", flexDirection: "column", gap: 10 }}>
              <input
                placeholder="Your email address"
                style={{
                  background: "rgba(255,255,255,0.04)",
                  border: "1px solid rgba(243, 229, 171, 0.2)",
                  padding: "12px 14px",
                  color: "#FFF",
                  fontFamily: "var(--sans)",
                  fontSize: 12,
                  letterSpacing: 1,
                  outline: "none",
                  width: "100%",
                }}
                onFocus={(e) =>
                  (e.target.style.borderColor = "var(--primary-accent)")
                }
                onBlur={(e) =>
                  (e.target.style.borderColor = "rgba(243, 229, 171, 0.2)")
                }
              />
              <button
                className="btn btn-gold"
                style={{ width: "100%", justifyContent: "center" }}
              >
                Subscribe
              </button>
            </div>
          </div>
        </div>

        <div
          style={{
            borderTop: "1px solid rgba(243, 229, 171, 0.1)",
            paddingTop: "2rem",
            display: "flex",
            justifyContent: "space-between",
            alignItems: "center",
            flexWrap: "wrap",
            gap: 14,
          }}
        >
          <p
            style={{
              fontSize: 11,
              color: "rgba(107,91,62,0.5)",
              letterSpacing: 1,
              fontFamily: "var(--sans)",
            }}
          >
            © 2024 Bharathi Fine Jewellery. All rights reserved.
          </p>
          <div style={{ display: "flex", gap: 24 }}>
            {["Privacy Policy", "Terms of Service", "Cookie Policy"].map(
              (l) => (
                <FooterLink key={l} label={l} small />
              ),
            )}
          </div>
        </div>
      </div>
    </footer>
  );
}

function FooterLink({ label, small }) {
  return (
    <span
      style={{
        fontSize: small ? 11 : 13,
        color: "var(--muted)",
        cursor: "pointer",
        fontFamily: "var(--sans)",
        fontWeight: 300,
        letterSpacing: 0.5,
        transition: "color 0.3s",
      }}
      onMouseEnter={(e) => (e.currentTarget.style.color = "var(--gold)")}
      onMouseLeave={(e) => (e.currentTarget.style.color = "var(--muted)")}
    >
      {label}
    </span>
  );
}
