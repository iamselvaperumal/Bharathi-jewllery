import { useEffect, useState } from "react";
import { Link, useParams } from "react-router-dom";
import {
  GoldDivider,
  Marquee,
  ProductCard,
  useReveal,
} from "../components/shared";
import { COLLECTIONS, PRODUCTS } from "../data";

// Rings collection images

// Bracelets collection images

// Chains collection images

// Earrings collection images

function CollectionHero({ col }) {
  const [loaded, setLoaded] = useState(false);
  useEffect(() => {
    setTimeout(() => setLoaded(true), 80);
  }, [col]);

  return (
    <section
      style={{
        position: "relative",
        height: "80vh",
        minHeight: 560,
        display: "flex",
        alignItems: "center",
        overflow: "hidden",
      }}
    >
      <img
        src={col.hero}
        alt={col.title}
        style={{
          position: "absolute",
          inset: 0,
          width: "100%",
          height: "100%",
          objectFit: "cover",
          objectPosition: "center",
          transform: "scale(1.04)",
          animation: "heroZoom 20s ease-in-out infinite alternate",
        }}
      />
      <div
        style={{
          position: "absolute",
          inset: 0,
          background:
            "linear-gradient(120deg, rgba(10,6,2,0.8) 0%, rgba(10,6,2,0.35) 65%)",
        }}
      />

      <div
        style={{
          position: "relative",
          maxWidth: 1320,
          margin: "0 auto",
          padding: "0 2.5rem",
          width: "100%",
        }}
      >
        <nav
          style={{
            display: "flex",
            alignItems: "center",
            gap: 10,
            marginBottom: "1.5rem",
            opacity: loaded ? 1 : 0,
            transition: "opacity 0.8s 0.2s",
          }}
        >
          <Link
            to="/"
            style={{
              fontSize: 11,
              color: "rgba(255,255,255,0.5)",
              textDecoration: "none",
              fontFamily: "var(--sans)",
              letterSpacing: 2,
              textTransform: "uppercase",
            }}
          >
            Home
          </Link>
          <span style={{ color: "var(--gold)", fontSize: 11 }}>›</span>
          <span
            style={{
              fontSize: 11,
              color: "var(--gold)",
              fontFamily: "var(--sans)",
              letterSpacing: 2,
              textTransform: "uppercase",
            }}
          >
            {col.title}
          </span>
        </nav>
        <div
          style={{
            opacity: loaded ? 1 : 0,
            transform: loaded ? "none" : "translateY(36px)",
            transition: "all 1s var(--ease-luxury) 0.3s",
          }}
        >
          <span
            style={{
              fontSize: 10,
              letterSpacing: 5,
              textTransform: "uppercase",
              color: "var(--gold)",
              display: "block",
              marginBottom: 14,
              fontFamily: "var(--sans)",
              fontWeight: 300,
            }}
          >
            {col.subtitle}
          </span>
          <h1
            style={{
              fontFamily: "var(--serif)",
              fontSize: "clamp(56px,9vw,100px)",
              fontWeight: 300,
              color: "#FFF",
              lineHeight: 0.95,
              letterSpacing: 1,
              marginBottom: "1.2rem",
            }}
          >
            {col.title}
          </h1>
          <p
            style={{
              fontFamily: "var(--serif)",
              fontSize: "clamp(18px,2.5vw,26px)",
              fontWeight: 300,
              fontStyle: "italic",
              color: "var(--gold-light)",
              marginBottom: "1.4rem",
              letterSpacing: 0.5,
            }}
          >
            "{col.tagline}"
          </p>
          <p
            style={{
              fontSize: 14,
              color: "rgba(255,255,255,0.6)",
              lineHeight: 2,
              maxWidth: 460,
              fontFamily: "var(--sans)",
              fontWeight: 300,
              marginBottom: "2rem",
            }}
          >
            {col.description}
          </p>
          <div style={{ display: "flex", alignItems: "center", gap: 16 }}>
            <span
              style={{
                fontFamily: "var(--serif)",
                fontSize: 32,
                fontWeight: 300,
                color: "var(--gold)",
              }}
            >
              {col.count}
            </span>
            <span
              style={{
                fontSize: 10,
                letterSpacing: 3,
                color: "rgba(255,255,255,0.4)",
                textTransform: "uppercase",
                fontFamily: "var(--sans)",
              }}
            >
              pieces available
            </span>
          </div>
        </div>
      </div>
    </section>
  );
}

function FilterBar({ active, onChange }) {
  const filters = [
    "All",
    "New Arrivals",
    "Bestsellers",
    "Exclusive",
    "Under $2,000",
    "Over $5,000",
  ];
  return (
    <div
      style={{
        background: "var(--cream)",
        borderBottom: "1px solid rgba(201,168,76,0.12)",
        padding: "1rem 2.5rem",
        display: "flex",
        gap: 6,
        flexWrap: "wrap",
        alignItems: "center",
        justifyContent: "center",
      }}
    >
      {filters.map((f) => (
        <button
          key={f}
          onClick={() => onChange(f)}
          style={{
            fontFamily: "var(--sans)",
            fontSize: 10,
            letterSpacing: 2.5,
            textTransform: "uppercase",
            fontWeight: active === f ? 500 : 300,
            padding: "8px 18px",
            cursor: "pointer",
            transition: "all 0.3s var(--ease-luxury)",
            background: active === f ? "var(--gold)" : "transparent",
            color: active === f ? "#FFF" : "var(--muted)",
            border: `1px solid ${active === f ? "var(--gold)" : "rgba(201,168,76,0.2)"}`,
          }}
        >
          {f}
        </button>
      ))}
    </div>
  );
}

function ProductSection({ collId }) {
  const [ref, vis] = useReveal();
  const [filter, setFilter] = useState("All");
  const products = PRODUCTS.filter((p) => p.collection === collId);
  const allProducts = products.length > 0 ? products : PRODUCTS;

  return (
    <>
      <FilterBar active={filter} onChange={setFilter} />
      <section ref={ref} style={{ padding: "5rem 2.5rem 7rem" }}>
        <div style={{ maxWidth: 1320, margin: "0 auto" }}>
          <div
            style={{
              display: "flex",
              justifyContent: "space-between",
              alignItems: "center",
              marginBottom: "3rem",
            }}
          >
            <div>
              <span
                style={{
                  fontFamily: "var(--sans)",
                  fontSize: 11,
                  letterSpacing: 2,
                  color: "var(--subtle)",
                  textTransform: "uppercase",
                }}
              >
                Showing {allProducts.length} pieces
              </span>
            </div>
            <select
              style={{
                fontFamily: "var(--sans)",
                fontSize: 11,
                letterSpacing: 2,
                color: "var(--espresso)",
                border: "1px solid rgba(201,168,76,0.25)",
                background: "#FFF",
                padding: "8px 16px",
                cursor: "pointer",
                outline: "none",
                textTransform: "uppercase",
              }}
            >
              <option>Sort: Featured</option>
              <option>Price: Low–High</option>
              <option>Price: High–Low</option>
              <option>Newest First</option>
            </select>
          </div>

          <div
            style={{
              display: "grid",
              gridTemplateColumns: "repeat(auto-fill, minmax(280px, 1fr))",
              gap: 28,
            }}
          >
            {allProducts.map((p, i) => (
              <ProductCard
                key={p.id}
                product={p}
                delay={i * 0.09}
                visible={vis}
              />
            ))}
          </div>

          {/* LOAD MORE */}
          <div style={{ textAlign: "center", marginTop: "4rem" }}>
            <button className="btn btn-outline-gold">Load More Pieces</button>
          </div>
        </div>
      </section>
    </>
  );
}

// GIF atmosphere row between products
function AtmosphereRow({ col }) {
  const [ref, vis] = useReveal();
  return (
    <div
      ref={ref}
      style={{
        background: "var(--espresso)",
        padding: "3.5rem 2.5rem",
        display: "flex",
        gap: 20,
        alignItems: "center",
        justifyContent: "center",
        flexWrap: "wrap",
        opacity: vis ? 1 : 0,
        transform: vis ? "none" : "translateY(24px)",
        transition: "all 0.8s var(--ease-luxury)",
      }}
    >
      {[
        { media: col.gif, type: "gif", style: { width: 160, height: 200 } },
        { media: col.hero, type: "img", style: { width: 260, height: 200 } },
        {
          media: "https://media.giphy.com/media/xUPGcguWZHRC2HyBRS/giphy.gif",
          type: "gif",
          style: { width: 160, height: 200 },
        },
      ].map((item, i) => (
        <div
          key={i}
          style={{
            ...item.style,
            overflow: "hidden",
            border: "1px solid rgba(201,168,76,0.2)",
            position: "relative",
          }}
        >
          <img
            src={item.media}
            alt=""
            style={{ width: "100%", height: "100%", objectFit: "cover" }}
          />
          {item.type === "gif" && (
            <div
              style={{
                position: "absolute",
                bottom: 8,
                right: 8,
                background: "var(--gold)",
                fontSize: 8,
                color: "#FFF",
                letterSpacing: 1.5,
                fontFamily: "var(--sans)",
                fontWeight: 700,
                padding: "2px 6px",
              }}
            >
              GIF
            </div>
          )}
        </div>
      ))}
      <div style={{ maxWidth: 280, textAlign: "center" }}>
        <div
          style={{
            fontFamily: "var(--serif)",
            fontSize: 28,
            fontWeight: 300,
            color: "#FFF",
            fontStyle: "italic",
            letterSpacing: 1,
            lineHeight: 1.3,
          }}
        >
          "Every piece a<br />
          work of art"
        </div>
        <div
          style={{
            marginTop: 12,
            fontSize: 10,
            letterSpacing: 3,
            color: "var(--gold)",
            fontFamily: "var(--sans)",
            textTransform: "uppercase",
          }}
        >
          — Le Monde
        </div>
      </div>
    </div>
  );
}

export default function CollectionPage() {
  const { id } = useParams();
  const col = COLLECTIONS.find((c) => c.id === id) || COLLECTIONS[0];

  useEffect(() => {
    window.scrollTo(0, 0);
  }, [id]);

  return (
    <>
      <CollectionHero col={col} />
      <Marquee
        items={[
          "New Arrivals",
          col.title,
          "Handcrafted in SALEM",
          "GIA Certified",
          "Lifetime Warranty",
        ]}
        dark={false}
      />
      <ProductSection collId={col.id} />
      <AtmosphereRow col={col} />

      {/* CROSS-SELL */}
      <section style={{ padding: "5rem 2.5rem" }}>
        <div style={{ maxWidth: 1320, margin: "0 auto", textAlign: "center" }}>
          <h2
            style={{
              fontFamily: "var(--serif)",
              fontSize: "clamp(30px,4vw,48px)",
              fontWeight: 300,
              marginBottom: "1rem",
            }}
          >
            Explore Other <em style={{ fontStyle: "italic" }}>Collections</em>
          </h2>
          <GoldDivider style={{ margin: "0 auto 3rem" }} />
          <div
            style={{
              display: "flex",
              gap: 16,
              justifyContent: "center",
              flexWrap: "wrap",
            }}
          >
            {COLLECTIONS.filter((c) => c.id !== id).map((c) => (
              <Link
                key={c.id}
                to={`/collection/${c.id}`}
                style={{ textDecoration: "none" }}
              >
                <div
                  style={{
                    position: "relative",
                    width: 200,
                    height: 260,
                    overflow: "hidden",
                    cursor: "pointer",
                  }}
                  onMouseEnter={(e) => {
                    e.currentTarget.querySelector("img").style.transform =
                      "scale(1.08)";
                  }}
                  onMouseLeave={(e) => {
                    e.currentTarget.querySelector("img").style.transform =
                      "scale(1)";
                  }}
                >
                  <img
                    src={c.thumb}
                    alt={c.title}
                    style={{
                      width: "100%",
                      height: "100%",
                      objectFit: "cover",
                      transition: "transform 0.6s var(--ease-luxury)",
                    }}
                  />
                  <div
                    style={{
                      position: "absolute",
                      inset: 0,
                      background:
                        "linear-gradient(to top, rgba(15,12,6,0.72) 0%, transparent 60%)",
                      display: "flex",
                      alignItems: "flex-end",
                      padding: "1.2rem 1rem",
                    }}
                  >
                    <div>
                      <p
                        style={{
                          fontFamily: "var(--serif)",
                          fontSize: 22,
                          fontWeight: 300,
                          color: "#FFF",
                        }}
                      >
                        {c.title}
                      </p>
                      <p
                        style={{
                          fontSize: 9,
                          color: "var(--gold)",
                          letterSpacing: 2,
                          fontFamily: "var(--sans)",
                          marginTop: 3,
                        }}
                      >
                        {c.count} pieces
                      </p>
                    </div>
                  </div>
                </div>
              </Link>
            ))}
          </div>
        </div>
      </section>
    </>
  );
}
