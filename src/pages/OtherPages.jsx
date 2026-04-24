// ═══════════════════════════════════════════════
//  BestSellersPage
// ═══════════════════════════════════════════════
import { useEffect, useState, useRef, useCallback } from "react";
import { Link, useParams } from "react-router-dom";
const stoneGradingImage = "/media/stone.png";
const chainImage = "/media/chain.png";
const diamondImage = "/media/diamond.png";
const finalPolishImage = "/media/final-polish.png";
const goldsmithingImage = "/media/goldsmithing.jpg";
import {
  GoldDivider,
  Marquee,
  ProductCard,
  Stars,
  useReveal,
} from "../components/shared";
import { COLLECTIONS, PRODUCTS, TESTIMONIALS } from "../data";

export function BestSellersPage() {
  const [ref, vis] = useReveal();
  const [active, setActive] = useState("All");
  useEffect(() => {
    window.scrollTo(0, 0);
  }, []);

  const categories = ["All", ...COLLECTIONS.map((c) => c.title)];
  const filtered =
    active === "All"
      ? PRODUCTS
      : PRODUCTS.filter((p) => {
          const col = COLLECTIONS.find((c) => c.id === p.collection);
          return col?.title === active;
        });

  return (
    <>
      {/* PAGE HERO */}
      <section
        style={{
          position: "relative",
          paddingTop: "14rem",
          paddingBottom: "6rem",
          background: "var(--espresso)",
          textAlign: "center",
          overflow: "hidden",
        }}
      >
        {[320, 450, 560].map((r, i) => (
          <div
            key={i}
            style={{
              position: "absolute",
              top: "50%",
              left: "50%",
              transform: "translate(-50%,-50%)",
              width: r,
              height: r,
              borderRadius: "50%",
              border: "1px solid rgba(201,168,76,0.07)",
              pointerEvents: "none",
            }}
          />
        ))}
        <span
          style={{
            fontSize: 10,
            letterSpacing: 6,
            textTransform: "uppercase",
            color: "var(--gold)",
            display: "block",
            marginBottom: 20,
            fontFamily: "var(--sans)",
            position: "relative",
          }}
        >
          Most Loved
        </span>
        <h1
          style={{
            fontFamily: "var(--serif)",
            fontSize: "clamp(52px,8vw,90px)",
            fontWeight: 300,
            color: "#FFF",
            lineHeight: 1,
            letterSpacing: 1,
            marginBottom: "1.2rem",
            position: "relative",
          }}
        >
          Best{" "}
          <em style={{ fontStyle: "italic", color: "var(--gold-light)" }}>
            Sellers
          </em>
        </h1>
        <p
          style={{
            fontSize: 14,
            color: "rgba(255,255,255,0.55)",
            fontFamily: "var(--sans)",
            fontWeight: 300,
            maxWidth: 440,
            margin: "0 auto",
            lineHeight: 2,
            position: "relative",
          }}
        >
          The pieces our clients return to again and again. Proven favourites,
          timeless choices.
        </p>


      </section>

      <Marquee
        items={[
          "Free Worldwide Shipping",
          "GIA Certified Stones",
          "Lifetime Warranty",
          "Bespoke Packaging",
          "Complimentary Engraving",
        ]}
        dark={false}
      />

      {/* FILTER TABS */}
      <div
        style={{
          background: "#FFF",
          borderBottom: "1px solid rgba(201,168,76,0.12)",
          padding: "1.2rem 2.5rem",
          display: "flex",
          gap: 8,
          flexWrap: "wrap",
          justifyContent: "center",
          position: "sticky",
          top: 72,
          zIndex: 100,
        }}
      >
        {categories.map((c) => (
          <button
            key={c}
            onClick={() => setActive(c)}
            style={{
              fontFamily: "var(--sans)",
              fontSize: 10,
              letterSpacing: 2.5,
              textTransform: "uppercase",
              fontWeight: active === c ? 500 : 300,
              padding: "9px 20px",
              cursor: "pointer",
              transition: "all 0.3s",
              background: active === c ? "var(--espresso)" : "transparent",
              color: active === c ? "var(--gold-light)" : "var(--muted)",
              border: `1px solid ${active === c ? "var(--espresso)" : "rgba(201,168,76,0.2)"}`,
            }}
          >
            {c}
          </button>
        ))}
      </div>

      {/* PRODUCT GRID */}
      <section ref={ref} style={{ padding: "5rem 2.5rem 8rem" }}>
        <div style={{ maxWidth: 1320, margin: "0 auto" }}>
          <p
            style={{
              fontSize: 11,
              letterSpacing: 2,
              color: "var(--subtle)",
              fontFamily: "var(--sans)",
              textTransform: "uppercase",
              marginBottom: "2.5rem",
            }}
          >
            {filtered.length} pieces
          </p>
          <div
            style={{
              display: "grid",
              gridTemplateColumns: "repeat(auto-fill, minmax(270px, 1fr))",
              gap: 28,
            }}
          >
            {filtered.map((p, i) => (
              <ProductCard
                key={p.id}
                product={p}
                delay={i * 0.08}
                visible={vis}
              />
            ))}
          </div>
        </div>
      </section>
    </>
  );
}

// ═══════════════════════════════════════════════
//  ProductImageZoom
// ═══════════════════════════════════════════════
function ProductImageZoom({ mainImage, highResImage }) {
  const containerRef = useRef(null);
  const [lensPos, setLensPos] = useState({ x: 0, y: 0 });
  const [isHovered, setIsHovered] = useState(false);
  const [bgPos, setBgPos] = useState({ x: 0, y: 0 });

  const LENS_SIZE = 120; // px
  const ZOOM_FACTOR = 3;

  const handleMouseMove = useCallback((e) => {
    const rect = containerRef.current.getBoundingClientRect();
    const containerW = rect.width;
    const containerH = rect.height;

    // Clamp lens centre so it stays within the image
    let x = e.clientX - rect.left - LENS_SIZE / 2;
    let y = e.clientY - rect.top - LENS_SIZE / 2;
    x = Math.max(0, Math.min(x, containerW - LENS_SIZE));
    y = Math.max(0, Math.min(y, containerH - LENS_SIZE));

    setLensPos({ x, y });

    // Background-position for the zoom window
    // The zoom panel shows a ZOOM_FACTOR-enlarged copy of the image.
    // We need to shift that enlarged image so the area under the lens is centred.
    const pxPct = (x / (containerW - LENS_SIZE)) * 100;
    const pyPct = (y / (containerH - LENS_SIZE)) * 100;
    setBgPos({ x: pxPct, y: pyPct });
  }, []);

  const handleMouseEnter = () => setIsHovered(true);
  const handleMouseLeave = () => setIsHovered(false);

  return (
    <div style={{ display: "flex", gap: 0, alignItems: "flex-start" }}>
      {/* Main image container */}
      <div
        ref={containerRef}
        onMouseMove={handleMouseMove}
        onMouseEnter={handleMouseEnter}
        onMouseLeave={handleMouseLeave}
        style={{
          position: "relative",
          flex: 1,
          aspectRatio: "4/5",
          overflow: "hidden",
          background: "#F5EFE0",
          cursor: isHovered ? "crosshair" : "default",
        }}
      >
        <img
          src={mainImage}
          alt="product"
          style={{
            width: "100%",
            height: "100%",
            objectFit: "cover",
            display: "block",
            transition: "opacity 0.4s",
          }}
          draggable={false}
        />

        {/* Lens overlay */}
        {isHovered && (
          <div
            style={{
              position: "absolute",
              top: lensPos.y,
              left: lensPos.x,
              width: LENS_SIZE,
              height: LENS_SIZE,
              border: "2px solid rgba(201,168,76,0.9)",
              background: "rgba(201,168,76,0.08)",
              backdropFilter: "blur(1px)",
              pointerEvents: "none",
              boxShadow: "0 0 0 1px rgba(201,168,76,0.25), inset 0 0 0 1px rgba(255,255,255,0.2)",
              transition: "top 0.04s linear, left 0.04s linear",
            }}
          />
        )}
      </div>

      {/* Zoom window panel */}
      <div
        style={{
          position: "absolute",
          left: "calc(100% + 16px)",
          top: 0,
          width: 380,
          aspectRatio: "4/5",
          overflow: "hidden",
          border: "1px solid rgba(201,168,76,0.35)",
          background: `url(${highResImage}) no-repeat`,
          backgroundSize: `${ZOOM_FACTOR * 100}%`,
          backgroundPosition: `${bgPos.x}% ${bgPos.y}%`,
          opacity: isHovered ? 1 : 0,
          pointerEvents: "none",
          transition: "opacity 0.18s ease",
          boxShadow: "0 8px 40px rgba(0,0,0,0.12)",
          zIndex: 50,
        }}
      />
    </div>
  );
}

// ═══════════════════════════════════════════════
//  ProductDetailPage
// ═══════════════════════════════════════════════
export function ProductDetailPage() {
  const { id } = useParams();
  const product = PRODUCTS.find((p) => p.id === parseInt(id)) || PRODUCTS[0];
  const [activeImg, setActiveImg] = useState(0);
  const [qty, setQty] = useState(1);
  const [addedToCart, setAddedToCart] = useState(false);
  const [ref, vis] = useReveal();
  useEffect(() => {
    window.scrollTo(0, 0);
    setActiveImg(0);
    setAddedToCart(false);
  }, [id]);

  const images = [product.img, product.hoverImg, product.img, product.hoverImg];

  const handleAdd = () => {
    setAddedToCart(true);
    setTimeout(() => setAddedToCart(false), 2400);
  };

  return (
    <>
      <div
        style={{
          paddingTop: 90,
          minHeight: "100vh",
          background: "var(--ivory)",
        }}
      >
        <div
          style={{ maxWidth: 1320, margin: "0 auto", padding: "3rem 2.5rem" }}
        >
          {/* BREADCRUMB */}
          <nav
            style={{
              display: "flex",
              gap: 10,
              alignItems: "center",
              marginBottom: "3rem",
            }}
          >
            {[
              ["Home", "/"],
              ["Collections", "/bestsellers"],
              [product.name, null],
            ].map(([l, p], i) => (
              <span
                key={l}
                style={{ display: "flex", alignItems: "center", gap: 10 }}
              >
                {p ? (
                  <Link
                    to={p}
                    style={{
                      fontSize: 11,
                      color: "#1a1714",
                      textDecoration: "none",
                      fontFamily: "var(--sans)",
                      letterSpacing: 2,
                      textTransform: "uppercase",
                    }}
                  >
                    {l}
                  </Link>
                ) : (
                  <span
                    style={{
                      fontSize: 11,
                      color: "var(--muted)",
                      fontFamily: "var(--sans)",
                      letterSpacing: 2,
                      textTransform: "uppercase",
                    }}
                  >
                    {l}
                  </span>
                )}
                {i < 2 && (
                  <span style={{ color: "#1a1714", opacity: 0.5 }}>›</span>
                )}
              </span>
            ))}
          </nav>

          <div
            ref={ref}
            style={{
              display: "grid",
              gridTemplateColumns: "repeat(auto-fit, minmax(300px, 1fr))",
              gap: "5rem",
              alignItems: "start",
              opacity: vis ? 1 : 0,
              transform: vis ? "none" : "translateY(24px)",
              transition: "all 0.9s var(--ease-luxury)",
            }}
          >
            {/* IMAGE GALLERY */}
            <div>
              {/* Badge overlay sits above the zoom container */}
              <div style={{ position: "relative", marginBottom: 12 }}>
                <ProductImageZoom
                  mainImage={images[activeImg]}
                  highResImage={images[activeImg]}
                />
                {product.badge && (
                  <div
                    style={{
                      position: "absolute",
                      top: 16,
                      left: 16,
                      background: "var(--gold)",
                      color: "#FFF",
                      fontSize: 9,
                      letterSpacing: 2.5,
                      textTransform: "uppercase",
                      fontFamily: "var(--sans)",
                      fontWeight: 500,
                      padding: "5px 14px",
                      zIndex: 10,
                      pointerEvents: "none",
                    }}
                  >
                    {product.badge}
                  </div>
                )}
              </div>
              <div style={{ display: "flex", gap: 8 }}>
                {images.map((img, i) => (
                  <button
                    key={i}
                    onClick={() => setActiveImg(i)}
                    style={{
                      flex: 1,
                      aspectRatio: "1/1",
                      overflow: "hidden",
                      border: `2px solid ${activeImg === i ? "var(--gold)" : "transparent"}`,
                      padding: 0,
                      cursor: "pointer",
                      transition: "border 0.3s",
                      background: "none",
                    }}
                  >
                    <img
                      src={img}
                      alt=""
                      style={{
                        width: "100%",
                        height: "100%",
                        objectFit: "cover",
                      }}
                    />
                  </button>
                ))}
              </div>
            </div>

            {/* PRODUCT INFO */}
            <div>
              <span
                style={{
                  fontSize: 9,
                  letterSpacing: 3.5,
                  color: "#1a1714",
                  textTransform: "uppercase",
                  fontFamily: "var(--sans)",
                  display: "block",
                  marginBottom: 10,
                }}
              >
                {product.material}
              </span>
              <h1
                style={{
                  fontFamily: "var(--serif)",
                  fontSize: "clamp(32px,4vw,50px)",
                  fontWeight: 300,
                  color: "var(--espresso)",
                  lineHeight: 1.1,
                  marginBottom: "1rem",
                  letterSpacing: 0.5,
                }}
              >
                {product.name}
              </h1>
              <div
                style={{
                  display: "flex",
                  alignItems: "center",
                  gap: 12,
                  marginBottom: "1.5rem",
                }}
              >
                <Stars count={Math.round(product.rating)} />
                <span
                  style={{
                    fontSize: 12,
                    color: "var(--subtle)",
                    fontFamily: "var(--sans)",
                  }}
                >
                  {product.reviews} reviews
                </span>
                <span
                  style={{
                    fontSize: 12,
                    color: "#1a1714",
                    fontFamily: "var(--sans)",
                  }}
                >
                  · In Stock
                </span>
              </div>
              <div
                style={{
                  fontFamily: "var(--serif)",
                  fontSize: 40,
                  fontWeight: 300,
                  color: "#1a1714",
                  marginBottom: "1.8rem",
                }}
              >
                {product.currency}
                {product.price.toLocaleString()}
              </div>

              <div
                style={{
                  width: "100%",
                  height: 1,
                  background: "rgba(201,168,76,0.15)",
                  marginBottom: "1.8rem",
                }}
              />

              <p
                style={{
                  fontSize: 14,
                  color: "var(--muted)",
                  lineHeight: 2.1,
                  fontFamily: "var(--sans)",
                  fontWeight: 300,
                  marginBottom: "2.2rem",
                }}
              >
                {product.description}
              </p>

              {/* SIZE SELECTOR */}
              <div style={{ marginBottom: "2rem" }}>
                <p
                  style={{
                    fontSize: 10,
                    letterSpacing: 3,
                    textTransform: "uppercase",
                    color: "var(--espresso)",
                    fontFamily: "var(--sans)",
                    fontWeight: 500,
                    marginBottom: 12,
                  }}
                >
                  Select Size
                </p>
                <div style={{ display: "flex", gap: 8, flexWrap: "wrap" }}>
                  {["XS", "S", "M", "L", "XL"].map((s, si) => (
                    <button
                      key={s}
                      style={{
                        width: 48,
                        height: 48,
                        border: `1px solid ${si === 1 ? "var(--gold)" : "rgba(201,168,76,0.25)"}`,
                        background: si === 1 ? "var(--gold)" : "transparent",
                        color: si === 1 ? "#FFF" : "var(--muted)",
                        fontFamily: "var(--sans)",
                        fontSize: 11,
                        letterSpacing: 1,
                        cursor: "pointer",
                        transition: "all 0.3s",
                      }}
                    >
                      {s}
                    </button>
                  ))}
                </div>
              </div>

              {/* QTY + ADD */}
              <div
                style={{
                  display: "flex",
                  gap: 12,
                  marginBottom: "1.5rem",
                  flexWrap: "wrap",
                }}
              >
                <div
                  style={{
                    display: "flex",
                    border: "1px solid rgba(201,168,76,0.25)",
                    alignItems: "center",
                  }}
                >
                  <button
                    onClick={() => setQty((q) => Math.max(1, q - 1))}
                    style={{
                      width: 44,
                      height: 52,
                      background: "none",
                      border: "none",
                      cursor: "pointer",
                      fontSize: 20,
                      color: "#1a1714",
                    }}
                  >
                    −
                  </button>
                  <span
                    style={{
                      width: 44,
                      textAlign: "center",
                      fontFamily: "var(--sans)",
                      fontSize: 15,
                      color: "var(--espresso)",
                    }}
                  >
                    {qty}
                  </span>
                  <button
                    onClick={() => setQty((q) => q + 1)}
                    style={{
                      width: 44,
                      height: 52,
                      background: "none",
                      border: "none",
                      cursor: "pointer",
                      fontSize: 20,
                      color: "#1a1714",
                    }}
                  >
                    +
                  </button>
                </div>
                <button
                  className="btn btn-gold"
                  onClick={handleAdd}
                  style={{
                    flex: 1,
                    justifyContent: "center",
                    background: addedToCart ? "#5a8a5a" : "var(--gold)",
                    borderColor: addedToCart ? "#5a8a5a" : "var(--gold)",
                    transition: "all 0.4s",
                  }}
                >
                  {addedToCart ? "✓ Added to Bag" : "Add to Bag"}
                </button>
              </div>
              <button
                className="btn btn-outline-gold"
                style={{ width: "100%", justifyContent: "center" }}
              >
                ♡ Add to Wishlist
              </button>

              {/* FEATURES */}
              <div
                style={{
                  marginTop: "2.5rem",
                  borderTop: "1px solid rgba(201,168,76,0.12)",
                  paddingTop: "2rem",
                  display: "flex",
                  flexDirection: "column",
                  gap: 14,
                }}
              >
                {[
                  ["🚚", "Free worldwide shipping on orders over $500"],
                  ["↩", "30-day returns — no questions asked"],
                  ["🔒", "Secure checkout with SSL encryption"],
                  ["📦", "Arrives in signature Bharathi  gift packaging"],
                ].map(([icon, text]) => (
                  <div
                    key={text}
                    style={{ display: "flex", gap: 12, alignItems: "center" }}
                  >
                    <span style={{ fontSize: 16 }}>{icon}</span>
                    <span
                      style={{
                        fontSize: 12,
                        color: "var(--muted)",
                        fontFamily: "var(--sans)",
                        fontWeight: 300,
                        lineHeight: 1.6,
                      }}
                    >
                      {text}
                    </span>
                  </div>
                ))}
              </div>
            </div>
          </div>
        </div>
      </div>

      {/* RELATED */}
      <section
        style={{ padding: "5rem 2.5rem 7rem", background: "var(--cream)" }}
      >
        <div style={{ maxWidth: 1320, margin: "0 auto" }}>
          <h2
            style={{
              fontFamily: "var(--serif)",
              fontSize: "clamp(30px,4vw,46px)",
              fontWeight: 300,
              marginBottom: "0.8rem",
            }}
          >
            You May Also <em style={{ fontStyle: "italic" }}>Love</em>
          </h2>
          <GoldDivider style={{ margin: "0 0 3rem" }} />
          <div
            style={{
              display: "grid",
              gridTemplateColumns: "repeat(auto-fill, minmax(250px, 1fr))",
              gap: 24,
            }}
          >
            {PRODUCTS.filter((p) => p.id !== product.id)
              .slice(0, 4)
              .map((p, i) => (
                <ProductCard
                  key={p.id}
                  product={p}
                  delay={i * 0.1}
                  visible={true}
                />
              ))}
          </div>
        </div>
      </section>
    </>
  );
}

// ═══════════════════════════════════════════════
//  AboutPage
// ═══════════════════════════════════════════════
export function AboutPage() {
  const [ref1, vis1] = useReveal();
  const [ref2, vis2] = useReveal();
  const [ref3, vis3] = useReveal();
  useEffect(() => {
    window.scrollTo(0, 0);
  }, []);

  return (
    <>
      {/* HERO */}
      <section
        style={{
          position: "relative",
          height: "70vh",
          minHeight: 520,
          display: "flex",
          alignItems: "center",
          overflow: "hidden",
        }}
      >
        <img
          src="https://images.unsplash.com/photo-1509631179647-0177331693ae?w=1600&q=85"
          alt="atelier"
          style={{
            position: "absolute",
            inset: 0,
            width: "100%",
            height: "100%",
            objectFit: "cover",
            objectPosition: "center 40%",
          }}
        />
        <div
          style={{
            position: "absolute",
            inset: 0,
            background:
              "linear-gradient(to right, rgba(10,6,2,0.85) 0%, rgba(10,6,2,0.3) 100%)",
          }}
        />
        <div
          style={{
            position: "relative",
            maxWidth: 1320,
            margin: "0 auto",
            padding: "0 2.5rem",
            paddingTop: "6rem",
          }}
        >
          <span
            style={{
              fontSize: 10,
              letterSpacing: 6,
              textTransform: "uppercase",
              color: "var(--gold)",
              display: "block",
              marginBottom: 20,
              fontFamily: "var(--sans)",
            }}
          >
            Est. 1924
          </span>
          <h1
            style={{
              fontFamily: "var(--serif)",
              fontSize: "clamp(52px,8vw,90px)",
              fontWeight: 300,
              color: "#FFF",
              lineHeight: 1,
              letterSpacing: 1,
            }}
          >
            Our{" "}
            <em style={{ fontStyle: "italic", color: "var(--gold-light)" }}>
              Story
            </em>
          </h1>
        </div>
      </section>

      {/* STORY */}
      <section ref={ref1} style={{ padding: "7rem 2.5rem" }}>
        <div
          style={{
            maxWidth: 1320,
            margin: "0 auto",
            display: "grid",
            gridTemplateColumns: "repeat(auto-fit, minmax(300px, 1fr))",
            gap: "5rem",
            alignItems: "center",
          }}
        >
          <div
            style={{
              opacity: vis1 ? 1 : 0,
              transform: vis1 ? "none" : "translateX(-40px)",
              transition: "all 0.9s var(--ease-luxury)",
            }}
          >
            <div style={{ position: "relative" }}>
              <img
                src={chainImage}
                alt="craft"
                style={{
                  width: "100%",
                  aspectRatio: "4/5",
                  objectFit: "cover",
                }}
              />
              <div
                style={{
                  position: "absolute",
                  bottom: -24,
                  right: -24,
                  width: 140,
                  height: 140,
                  border: "1px solid rgba(201,168,76,0.35)",
                  zIndex: -1,
                }}
              />
              <div
                style={{
                  position: "absolute",
                  top: 24,
                  left: 24,
                  background: "rgba(253,250,244,0.95)",
                  padding: "1.2rem 1.5rem",
                  borderLeft: "3px solid var(--gold)",
                }}
              >
                <div
                  style={{
                    fontFamily: "var(--serif)",
                    fontSize: 40,
                    fontWeight: 300,
                    lineHeight: 1,
                  }}
                >
                  100
                </div>
                <div
                  style={{
                    fontSize: 9,
                    letterSpacing: 3,
                    color: "var(--subtle)",
                    textTransform: "uppercase",
                    fontFamily: "var(--sans)",
                  }}
                >
                  Years of Craft
                </div>
              </div>
            </div>
          </div>
          <div
            style={{
              opacity: vis1 ? 1 : 0,
              transform: vis1 ? "none" : "translateX(40px)",
              transition: "all 0.9s var(--ease-luxury) 0.15s",
            }}
          >
            <span
              style={{
                fontSize: 10,
                letterSpacing: 5,
                color: "#1a1714",
                textTransform: "uppercase",
                display: "block",
                marginBottom: 18,
                fontFamily: "var(--sans)",
              }}
            >
              Our Heritage
            </span>
            <h2
              style={{
                fontFamily: "var(--serif)",
                fontSize: "clamp(34px,4vw,52px)",
                fontWeight: 300,
                lineHeight: 1.15,
                marginBottom: "1.8rem",
              }}
            >
              Born in SALEM,
              <br />
              <em style={{ fontStyle: "italic" }}>Worn Worldwide</em>
            </h2>
            <GoldDivider style={{ margin: "0 0 2rem" }} />
            <p
              style={{
                fontSize: 14,
                color: "var(--muted)",
                lineHeight: 2.2,
                fontFamily: "var(--sans)",
                fontWeight: 300,
                marginBottom: "1.5rem",
              }}
            >
              In 1924, Émile Bharathi opened a small atelier on Rue du Faubourg
              Saint-Honoré with a single belief: that jewellery should outlive
              its maker and tell stories across generations. Today, his
              great-grandchildren run that same atelier — with 48 master
              goldsmiths, a gemologist who has appraised stones for five royal
              families, and a waiting list that stretches months.
            </p>
            <p
              style={{
                fontSize: 14,
                color: "var(--muted)",
                lineHeight: 2.2,
                fontFamily: "var(--sans)",
                fontWeight: 300,
              }}
            >
              We have never advertised. We have never compromised. Every
              Bharathi piece is made to be worn for a lifetime and given to
              someone you love for theirs.
            </p>
          </div>
        </div>
      </section>

      {/* STATS */}
      <section
        style={{ background: "var(--espresso)", padding: "5rem 2.5rem" }}
      >
        <div
          style={{
            maxWidth: 1320,
            margin: "0 auto",
            display: "grid",
            gridTemplateColumns: "repeat(auto-fit, minmax(160px, 1fr))",
            gap: "3rem",
            textAlign: "center",
          }}
        >
          {[
            ["1924", "Founded"],
            ["100+", "Years Active"],
            ["48", "Master Artisans"],
            ["2,400+", "Designs Created"],
            ["92", "Countries"],
            ["5★", "Average Rating"],
          ].map(([n, l]) => (
            <div key={l}>
              <div
                style={{
                  fontFamily: "var(--serif)",
                  fontSize: "clamp(36px,5vw,56px)",
                  fontWeight: 300,
                  color: "var(--gold-light)",
                  lineHeight: 1,
                }}
              >
                {n}
              </div>
              <div
                style={{
                  fontSize: 9,
                  letterSpacing: 4,
                  color: "rgba(255,255,255,0.35)",
                  textTransform: "uppercase",
                  fontFamily: "var(--sans)",
                  marginTop: 10,
                }}
              >
                {l}
              </div>
            </div>
          ))}
        </div>
      </section>

      {/* TEAM / GIF SECTION */}
      <section
        ref={ref2}
        style={{ padding: "7rem 2.5rem", background: "var(--cream)" }}
      >
        <div
          style={{
            maxWidth: 1320,
            margin: "0 auto",
            textAlign: "center",
            marginBottom: "4rem",
          }}
        >
          <h2
            style={{
              fontFamily: "var(--serif)",
              fontSize: "clamp(36px,5vw,56px)",
              fontWeight: 300,
              opacity: vis2 ? 1 : 0,
              transition: "opacity 0.8s",
            }}
          >
            The <em style={{ fontStyle: "italic" }}>Atelier</em>
          </h2>
          <GoldDivider style={{ marginTop: "1.5rem" }} />
        </div>
        <div
          style={{
            display: "grid",
            gridTemplateColumns: "repeat(auto-fill, minmax(260px, 1fr))",
            gap: 20,
            maxWidth: 1320,
            margin: "0 auto",
          }}
        >
          {[
            {
              img: goldsmithingImage,
              caption: "Goldsmithing Workshop",
              type: "img",
            },
            {
              img: diamondImage,
              caption: "Diamond Setting",
              type: "img",
            },
            {
              img: stoneGradingImage,
              caption: "Stone Grading",
              type: "img",
            },
            {
              img: finalPolishImage,
              caption: "Final Polish",
              type: "img",
            },
          ].map((item, i) => (
            <div
              key={i}
              style={{
                opacity: vis2 ? 1 : 0,
                transform: vis2 ? "none" : "translateY(28px)",
                transition: `all 0.8s var(--ease-luxury) ${i * 0.12}s`,
              }}
            >
              <div
                style={{
                  aspectRatio: "4/3",
                  overflow: "hidden",
                  marginBottom: 12,
                  position: "relative",
                }}
              >
                <img
                  src={item.img}
                  alt={item.caption}
                  style={{ width: "100%", height: "100%", objectFit: "cover" }}
                />
                {item.type === "gif" && (
                  <div
                    style={{
                      position: "absolute",
                      top: 10,
                      left: 10,
                      background: "var(--gold)",
                      fontSize: 8,
                      color: "#FFF",
                      letterSpacing: 1.5,
                      fontFamily: "var(--sans)",
                      fontWeight: 700,
                      padding: "3px 8px",
                    }}
                  >
                    GIF
                  </div>
                )}
              </div>
              <p
                style={{
                  fontFamily: "var(--serif)",
                  fontSize: 17,
                  fontWeight: 400,
                  color: "var(--espresso)",
                  letterSpacing: 0.5,
                }}
              >
                {item.caption}
              </p>
            </div>
          ))}
        </div>
      </section>

      {/* TESTIMONIALS */}
      <section
        ref={ref3}
        style={{ padding: "6rem 2.5rem", background: "var(--ivory)" }}
      >
        <div
          style={{
            maxWidth: 1320,
            margin: "0 auto",
            textAlign: "center",
            marginBottom: "4rem",
          }}
        >
          <h2
            style={{
              fontFamily: "var(--serif)",
              fontSize: "clamp(36px,5vw,54px)",
              fontWeight: 300,
            }}
          >
            Press & <em style={{ fontStyle: "italic" }}>Recognition</em>
          </h2>
        </div>
        <div
          style={{
            display: "grid",
            gridTemplateColumns: "repeat(auto-fill, minmax(280px, 1fr))",
            gap: 28,
            maxWidth: 1320,
            margin: "0 auto",
          }}
        >
          {TESTIMONIALS.map((t, i) => (
            <div
              key={i}
              style={{
                background: "#FFF",
                border: "1px solid rgba(201,168,76,0.12)",
                padding: "2rem",
                opacity: vis3 ? 1 : 0,
                transform: vis3 ? "none" : "translateY(24px)",
                transition: `all 0.7s var(--ease-luxury) ${i * 0.12}s`,
              }}
            >
              <Stars count={t.stars} />
              <p
                style={{
                  fontFamily: "var(--serif)",
                  fontSize: 17,
                  fontStyle: "italic",
                  color: "var(--espresso)",
                  lineHeight: 1.8,
                  margin: "1.2rem 0",
                  fontWeight: 300,
                }}
              >
                "{t.text}"
              </p>
              <div
                style={{
                  borderTop: "1px solid rgba(201,168,76,0.1)",
                  paddingTop: "1rem",
                  display: "flex",
                  alignItems: "center",
                  gap: 10,
                }}
              >
                <div
                  style={{
                    width: 40,
                    height: 40,
                    borderRadius: "50%",
                    background: "rgba(201,168,76,0.1)",
                    border: "1px solid rgba(201,168,76,0.25)",
                    display: "flex",
                    alignItems: "center",
                    justifyContent: "center",
                  }}
                >
                  <span
                    style={{
                      fontFamily: "var(--serif)",
                      color: "#1a1714",
                      fontSize: 13,
                    }}
                  >
                    {t.initials}
                  </span>
                </div>
                <div>
                  <div
                    style={{
                      fontSize: 12,
                      fontWeight: 500,
                      color: "var(--espresso)",
                      letterSpacing: 1.5,
                      textTransform: "uppercase",
                      fontFamily: "var(--sans)",
                    }}
                  >
                    {t.name}
                  </div>
                  <div
                    style={{
                      fontSize: 11,
                      color: "var(--subtle)",
                      fontFamily: "var(--sans)",
                    }}
                  >
                    {t.role}
                  </div>
                </div>
              </div>
            </div>
          ))}
        </div>
      </section>
    </>
  );
}

// ═══════════════════════════════════════════════
//  ContactPage
// ═══════════════════════════════════════════════
export function ContactPage() {
  const [ref, vis] = useReveal();
  const [sent, setSent] = useState(false);
  useEffect(() => {
    window.scrollTo(0, 0);
  }, []);

  return (
    <>
      {/* HERO */}
      <section
        style={{
          position: "relative",
          paddingTop: "14rem",
          paddingBottom: "6rem",
          background: "var(--espresso)",
          textAlign: "center",
          overflow: "hidden",
        }}
      >
        {[300, 420].map((r, i) => (
          <div
            key={i}
            style={{
              position: "absolute",
              top: "50%",
              left: "50%",
              transform: "translate(-50%,-50%)",
              width: r,
              height: r,
              borderRadius: "50%",
              border: "1px solid rgba(201,168,76,0.07)",
              pointerEvents: "none",
            }}
          />
        ))}
        <span
          style={{
            fontSize: 10,
            letterSpacing: 6,
            textTransform: "uppercase",
            color: "var(--gold)",
            display: "block",
            marginBottom: 20,
            fontFamily: "var(--sans)",
            position: "relative",
          }}
        >
          We'd Love to Hear From You
        </span>
        <h1
          style={{
            fontFamily: "var(--serif)",
            fontSize: "clamp(52px,8vw,88px)",
            fontWeight: 300,
            color: "#FFF",
            lineHeight: 1,
            letterSpacing: 1,
            position: "relative",
          }}
        >
          Get in{" "}
          <em style={{ fontStyle: "italic", color: "var(--gold-light)" }}>
            Touch
          </em>
        </h1>
      </section>

      <section
        ref={ref}
        style={{
          padding: "7rem 2.5rem",
          maxWidth: 1320,
          margin: "0 auto",
          display: "grid",
          gridTemplateColumns: "repeat(auto-fit, minmax(300px, 1fr))",
          gap: "5rem",
        }}
      >
        {/* INFO */}
        <div
          style={{
            opacity: vis ? 1 : 0,
            transform: vis ? "none" : "translateX(-30px)",
            transition: "all 0.9s var(--ease-luxury)",
          }}
        >
          <span
            style={{
              fontSize: 10,
              letterSpacing: 5,
              color: "var(--gold)",
              textTransform: "uppercase",
              display: "block",
              marginBottom: 18,
              fontFamily: "var(--sans)",
            }}
          >
            Visit Our Atelier
          </span>
          <h2
            style={{
              fontFamily: "var(--serif)",
              fontSize: "clamp(30px,4vw,46px)",
              fontWeight: 300,
              lineHeight: 1.2,
              marginBottom: "2rem",
            }}
          >
            SALEM & Beyond
          </h2>
          <GoldDivider style={{ margin: "0 0 2.5rem" }} />

          {[
            {
              icon: "📍",
              label: "Atelier",
              value: "14 Rue du Faubourg Saint-Honoré\nSALEM, 75008, France",
            },
            { icon: "📞", label: "Phone", value: "+33 1 42 00 00 00" },
            { icon: "✉️", label: "Email", value: "hello@lumiere-SALEM.com" },
            {
              icon: "🕐",
              label: "Hours",
              value: "Mon–Sat: 10:00 – 19:00\nSunday: By Appointment",
            },
          ].map((item) => (
            <div
              key={item.label}
              style={{ display: "flex", gap: 16, marginBottom: "2rem" }}
            >
              <div
                style={{
                  width: 44,
                  height: 44,
                  border: "1px solid rgba(201,168,76,0.25)",
                  borderRadius: "50%",
                  display: "flex",
                  alignItems: "center",
                  justifyContent: "center",
                  flexShrink: 0,
                  fontSize: 18,
                }}
              >
                {item.icon}
              </div>
              <div>
                <p
                  style={{
                    fontSize: 9,
                    letterSpacing: 3,
                    color: "#1a1714",
                    textTransform: "uppercase",
                    fontFamily: "var(--sans)",
                    fontWeight: 500,
                    marginBottom: 6,
                  }}
                >
                  {item.label}
                </p>
                <p
                  style={{
                    fontSize: 14,
                    color: "var(--muted)",
                    fontFamily: "var(--sans)",
                    fontWeight: 300,
                    lineHeight: 1.8,
                    whiteSpace: "pre-line",
                  }}
                >
                  {item.value}
                </p>
              </div>
            </div>
          ))}

          {/* Map image */}
          <div
            style={{
              marginTop: "1.5rem",
              overflow: "hidden",
              position: "relative",
            }}
          >
            <img
              src="https://images.unsplash.com/photo-1502602898657-3e91760cbb34?w=700&q=80"
              alt="SALEM"
              style={{
                width: "100%",
                height: 200,
                objectFit: "cover",
                objectPosition: "center",
              }}
            />
            <div
              style={{
                position: "absolute",
                inset: 0,
                background: "rgba(201,168,76,0.08)",
                display: "flex",
                alignItems: "center",
                justifyContent: "center",
              }}
            >
              <div
                style={{
                  background: "var(--gold)",
                  color: "#FFF",
                  fontSize: 10,
                  letterSpacing: 2,
                  fontFamily: "var(--sans)",
                  fontWeight: 500,
                  padding: "8px 20px",
                  textTransform: "uppercase",
                }}
              >
                View on Map
              </div>
            </div>
          </div>
        </div>

        {/* FORM */}
        <div
          style={{
            opacity: vis ? 1 : 0,
            transform: vis ? "none" : "translateX(30px)",
            transition: "all 0.9s var(--ease-luxury) 0.15s",
          }}
        >
          <span
            style={{
              fontSize: 10,
              letterSpacing: 5,
              color: "#1a1714",
              textTransform: "uppercase",
              display: "block",
              marginBottom: 18,
              fontFamily: "var(--sans)",
            }}
          >
            Send a Message
          </span>
          <h2
            style={{
              fontFamily: "var(--serif)",
              fontSize: "clamp(28px,3.5vw,42px)",
              fontWeight: 300,
              lineHeight: 1.2,
              marginBottom: "2.5rem",
            }}
          >
            Book a Private <em style={{ fontStyle: "italic" }}>Consultation</em>
          </h2>

          {sent ? (
            <div
              style={{
                textAlign: "center",
                padding: "4rem 2rem",
                border: "1px solid rgba(201,168,76,0.25)",
                background: "rgba(201,168,76,0.04)",
              }}
            >
              <div
                style={{
                  fontFamily: "var(--serif)",
                  fontSize: 56,
                  fontWeight: 300,
                  color: "#1a1714",
                  marginBottom: "1rem",
                }}
              >
                ✓
              </div>
              <h3
                style={{
                  fontFamily: "var(--serif)",
                  fontSize: 28,
                  fontWeight: 300,
                  marginBottom: "1rem",
                }}
              >
                Message Received
              </h3>
              <p
                style={{
                  fontSize: 14,
                  color: "var(--muted)",
                  fontFamily: "var(--sans)",
                  fontWeight: 300,
                  lineHeight: 2,
                }}
              >
                Our team will be in touch within 24 hours to arrange your
                private consultation.
              </p>
            </div>
          ) : (
            <div style={{ display: "flex", flexDirection: "column", gap: 18 }}>
              {[
                ["Full Name", "text", "Your full name"],
                ["Email Address", "email", "your@email.com"],
                ["Phone", "tel", "+1 (000) 000-0000"],
              ].map(([label, type, ph]) => (
                <div key={label}>
                  <label
                    style={{
                      fontSize: 9,
                      letterSpacing: 3,
                      color: "var(--espresso)",
                      textTransform: "uppercase",
                      fontFamily: "var(--sans)",
                      fontWeight: 500,
                      display: "block",
                      marginBottom: 8,
                    }}
                  >
                    {label}
                  </label>
                  <input
                    type={type}
                    placeholder={ph}
                    style={{
                      width: "100%",
                      padding: "14px 16px",
                      border: "1px solid rgba(201,168,76,0.22)",
                      background: "#FFF",
                      fontFamily: "var(--sans)",
                      fontSize: 14,
                      color: "var(--espresso)",
                      outline: "none",
                      transition: "border 0.3s",
                      letterSpacing: 0.5,
                    }}
                    onFocus={(e) =>
                      (e.target.style.borderColor = "var(--gold)")
                    }
                    onBlur={(e) =>
                      (e.target.style.borderColor = "rgba(201,168,76,0.22)")
                    }
                  />
                </div>
              ))}
              <div>
                <label
                  style={{
                    fontSize: 9,
                    letterSpacing: 3,
                    color: "var(--espresso)",
                    textTransform: "uppercase",
                    fontFamily: "var(--sans)",
                    fontWeight: 500,
                    display: "block",
                    marginBottom: 8,
                  }}
                >
                  Interest
                </label>
                <select
                  style={{
                    width: "100%",
                    padding: "14px 16px",
                    border: "1px solid rgba(201,168,76,0.22)",
                    background: "#FFF",
                    fontFamily: "var(--sans)",
                    fontSize: 14,
                    color: "var(--espresso)",
                    outline: "none",
                  }}
                >
                  {[
                    "Engagement Ring",
                    "Necklace Commission",
                    "Bracelet",
                    "Earrings",
                    "Bespoke Piece",
                    "General Enquiry",
                  ].map((o) => (
                    <option key={o}>{o}</option>
                  ))}
                </select>
              </div>
              <div>
                <label
                  style={{
                    fontSize: 9,
                    letterSpacing: 3,
                    color: "var(--espresso)",
                    textTransform: "uppercase",
                    fontFamily: "var(--sans)",
                    fontWeight: 500,
                    display: "block",
                    marginBottom: 8,
                  }}
                >
                  Message
                </label>
                <textarea
                  rows={5}
                  placeholder="Tell us about what you're looking for..."
                  style={{
                    width: "100%",
                    padding: "14px 16px",
                    border: "1px solid rgba(201,168,76,0.22)",
                    background: "#FFF",
                    fontFamily: "var(--sans)",
                    fontSize: 14,
                    color: "var(--espresso)",
                    outline: "none",
                    resize: "vertical",
                    transition: "border 0.3s",
                    letterSpacing: 0.5,
                  }}
                  onFocus={(e) => (e.target.style.borderColor = "var(--gold)")}
                  onBlur={(e) =>
                    (e.target.style.borderColor = "rgba(201,168,76,0.22)")
                  }
                />
              </div>
              <button
                className="btn btn-gold"
                onClick={() => setSent(true)}
                style={{
                  justifyContent: "center",
                  width: "100%",
                  padding: "17px",
                }}
              >
                Send Message →
              </button>
            </div>
          )}
        </div>
      </section>
    </>
  );
}
