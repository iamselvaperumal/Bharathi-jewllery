import { useEffect, useState } from "react";
import { Link } from "react-router-dom";
import couplesImage from "..//assets/couples.png";
import giftImage from "..//assets/gift.jpeg";
import heroVideo from "..//assets/hero-video.mp4";
import soloImage from "..//assets/solo-image.png";
import {
  GoldDivider,
  Marquee,
  ProductCard,
  Stars,
  useReveal,
} from "../components/shared";
import { COLLECTIONS, PRODUCTS, TESTIMONIALS } from "../data";

// ── PARTICLE RING (decorative SVG animation) ──
function ParticleRing() {
  return (
    <div
      style={{
        position: "absolute",
        top: "50%",
        right: "8%",
        transform: "translateY(-50%)",
        width: 300,
        height: 300,
        opacity: 0.15,
        pointerEvents: "none",
      }}
    >
      <svg viewBox="0 0 300 300" fill="none">
        <circle
          cx="150"
          cy="150"
          r="100"
          stroke="#C9A84C"
          strokeWidth="0.5"
          strokeDasharray="4 8"
        />
        <circle
          cx="150"
          cy="150"
          r="130"
          stroke="#C9A84C"
          strokeWidth="0.3"
          strokeDasharray="2 12"
        />
        <circle
          cx="150"
          cy="150"
          r="70"
          stroke="#C9A84C"
          strokeWidth="0.8"
          strokeDasharray="6 4"
        />
        <style>{`
          @keyframes spinA { from { transform-origin: 150px 150px; transform: rotate(0deg); } to { transform-origin: 150px 150px; transform: rotate(360deg); } }
          @keyframes spinB { from { transform-origin: 150px 150px; transform: rotate(0deg); } to { transform-origin: 150px 150px; transform: rotate(-360deg); } }
          circle:nth-child(1) { animation: spinA 18s linear infinite; }
          circle:nth-child(2) { animation: spinB 28s linear infinite; }
          circle:nth-child(3) { animation: spinA 12s linear infinite; }
        `}</style>
      </svg>
    </div>
  );
}

// ── HERO ──
function Hero() {
  const [loaded, setLoaded] = useState(false);
  useEffect(() => {
    setTimeout(() => setLoaded(true), 100);
  }, []);

  return (
    <section
      style={{
        position: "relative",
        height: "100vh",
        minHeight: 680,
        display: "flex",
        alignItems: "center",
        overflow: "hidden",
      }}
    >
      {/* VIDEO-STYLE BG IMAGE */}
      <video
        src={heroVideo}
        autoPlay
        muted
        loop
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
        onLoad={() => setLoaded(true)}
      ></video>
      <style>{`@keyframes heroZoom { from { transform: scale(1.04); } to { transform: scale(1.0); } }`}</style>

      {/* GRADIENT LAYERS */}
      <div
        style={{
          position: "absolute",
          inset: 0,
          background:
            "linear-gradient(110deg, rgba(10,6,2,0.82) 0%, rgba(10,6,2,0.45) 55%, rgba(10,6,2,0.6) 100%)",
        }}
      />
      <div
        style={{
          position: "absolute",
          inset: 0,
          background:
            "linear-gradient(to bottom, transparent 40%, rgba(10,6,2,0.5) 100%)",
        }}
      />

      {/* DECORATIVE RING */}
      <ParticleRing />

      {/* CONTENT */}
      <div
        style={{
          position: "relative",
          maxWidth: 1320,
          margin: "0 auto",
          padding: "0 2.5rem",
          width: "100%",
        }}
      >
        <div style={{ maxWidth: 680 }}>
          <div
            style={{
              display: "flex",
              alignItems: "center",
              gap: 12,
              marginBottom: "1.2rem",
              opacity: loaded ? 1 : 0,
              transform: loaded ? "none" : "translateY(20px)",
              transition: "all 0.9s var(--ease-luxury) 0.2s",
            }}
          >
            <div style={{ width: 40, height: 1, background: "var(--gold)" }} />
            <span
              style={{
                fontSize: 10,
                letterSpacing: 6,
                textTransform: "uppercase",
                color: "var(--gold)",
                fontFamily: "var(--sans)",
                fontWeight: 300,
              }}
            >
              Est. 1924 · SALEM
            </span>
          </div>

          <h1
            style={{
              fontFamily: "var(--serif)",
              fontSize: "clamp(62px, 9vw, 116px)",
              fontWeight: 300,
              color: "#FFF",
              lineHeight: 0.95,
              letterSpacing: 1,
              marginBottom: "1.4rem",
              opacity: loaded ? 1 : 0,
              transform: loaded ? "none" : "translateY(40px)",
              transition: "all 1.1s var(--ease-luxury) 0.4s",
            }}
          >
            Timeless
            <br />
            <em style={{ fontStyle: "italic", color: "var(--gold-light)" }}>
              Elegance
            </em>
          </h1>

          <p
            style={{
              fontSize: 15,
              letterSpacing: 1,
              color: "rgba(255,255,255,0.68)",
              fontWeight: 300,
              maxWidth: 480,
              lineHeight: 2,
              marginBottom: "2.8rem",
              fontFamily: "var(--sans)",
              opacity: loaded ? 1 : 0,
              transform: loaded ? "none" : "translateY(30px)",
              transition: "all 1s var(--ease-luxury) 0.65s",
            }}
          >
            Handcrafted jewellery for the discerning few — where SALEMian
            artistry meets a century of heritage, and every gem carries a story
            told in light.
          </p>

          <div
            style={{
              display: "flex",
              gap: 16,
              flexWrap: "wrap",
              opacity: loaded ? 1 : 0,
              transition: "opacity 1s 0.9s",
            }}
          >
            <Link to="/bestsellers">
              <button className="btn btn-gold">
                Explore Now <span style={{ fontSize: 16 }}>→</span>
              </button>
            </Link>
            <Link to="/collection/rings">
              <button className="btn btn-ghost-white">Our Collections</button>
            </Link>
          </div>
        </div>

        {/* FLOATING GIF INSET */}
        <div
          style={{
            position: "absolute",
            right: "2.5rem",
            bottom: "-60px",
            width: 160,
            height: 200,
            border: "1px solid rgba(201,168,76,0.4)",
            overflow: "hidden",
            display: "none",
          }}
          className="hero-gif-inset"
        >
          <img
            src="https://media.giphy.com/media/3oEdva9BUHPHz2yEAA/giphy.gif"
            alt="sparkle"
            style={{ width: "100%", height: "100%", objectFit: "cover" }}
          />
          <div
            style={{
              position: "absolute",
              inset: 0,
              background: "rgba(201,168,76,0.08)",
            }}
          />
        </div>
      </div>

      {/* SCROLL INDICATOR */}
      <div
        style={{
          position: "absolute",
          bottom: 40,
          left: "50%",
          transform: "translateX(-50%)",
          display: "flex",
          flexDirection: "column",
          alignItems: "center",
          gap: 10,
          opacity: loaded ? 1 : 0,
          transition: "opacity 1s 1.4s",
        }}
      >
        <span
          style={{
            fontSize: 9,
            letterSpacing: 4,
            color: "rgba(255,255,255,0.4)",
            textTransform: "uppercase",
            fontFamily: "var(--sans)",
          }}
        >
          Scroll
        </span>
        <div
          style={{
            width: 1,
            height: 52,
            background:
              "linear-gradient(to bottom, rgba(201,168,76,0.7), transparent)",
            animation: "shimmerPulse 2.5s ease infinite",
          }}
        />
      </div>

      {/* HERO STATS BAR */}
      <div
        style={{
          position: "absolute",
          bottom: 0,
          left: 0,
          right: 0,
          background: "rgba(15,12,6,0.7)",
          backdropFilter: "blur(10px)",
          borderTop: "1px solid rgba(201,168,76,0.15)",
          padding: "1.2rem 2.5rem",
          display: "flex",
          justifyContent: "center",
          gap: "clamp(2rem, 6vw, 6rem)",
          flexWrap: "wrap",
        }}
      >
        {[
          ["2,400+", "Unique Designs"],
          ["48", "Master Artisans"],
          ["100", "Years of Craft"],
          ["92", "Countries Served"],
        ].map(([n, l]) => (
          <div key={l} style={{ textAlign: "center" }}>
            <div
              style={{
                fontFamily: "var(--serif)",
                fontSize: "clamp(20px, 3vw, 28px)",
                fontWeight: 300,
                color: "var(--gold-light)",
              }}
            >
              {n}
            </div>
            <div
              style={{
                fontSize: 9,
                letterSpacing: 3,
                color: "rgba(255,255,255,0.4)",
                textTransform: "uppercase",
                fontFamily: "var(--sans)",
                marginTop: 3,
              }}
            >
              {l}
            </div>
          </div>
        ))}
      </div>
    </section>
  );
}

// ── COLLECTIONS GRID ──
function CollectionsSection() {
  const [ref, vis] = useReveal();
  return (
    <section ref={ref} style={{ padding: "7rem 2.5rem" }}>
      <div style={{ maxWidth: 1320, margin: "0 auto" }}>
        <div
          style={{
            textAlign: "center",
            marginBottom: "4rem",
            opacity: vis ? 1 : 0,
            transform: vis ? "none" : "translateY(28px)",
            transition: "all 0.8s var(--ease-luxury)",
          }}
        >
          <span
            style={{
              fontSize: 15,
              letterSpacing: 5,
              textTransform: "uppercase",
              color: "var(--gold)",
              display: "block",
              marginBottom: 16,
              fontFamily: "var(--sans)",
            }}
          >
            Curated for You
          </span>
          <h2
            style={{
              fontFamily: "var(--serif)",
              fontSize: "clamp(40px,5vw,62px)",
              fontWeight: 300,
              letterSpacing: 1,
              lineHeight: 1.1,
              marginBottom: "1.4rem",
            }}
          >
            Featured <em style={{ fontStyle: "italic" }}>Collections</em>
          </h2>
          <GoldDivider />
          <p
            style={{
              fontSize: 16,
              color: "var(--muted)",
              maxWidth: 500,
              margin: "0 auto",
              lineHeight: 2,
              fontFamily: "var(--sans)",
              fontWeight: 300,
            }}
          >
            Each collection is a chapter — a story told in gold, diamonds, and
            stone.
          </p>
        </div>

        <div
          style={{
            display: "grid",
            gridTemplateColumns: "repeat(auto-fit, minmax(240px, 1fr))",
            gap: 20,
          }}
        >
          {COLLECTIONS.map((col, i) => (
            <Link
              key={col.id}
              to={`/collection/${col.id}`}
              style={{ textDecoration: "none" }}
            >
              <div
                className="coll-card"
                style={{
                  aspectRatio: "3/4",
                  opacity: vis ? 1 : 0,
                  transform: vis ? "none" : "translateY(40px)",
                  transition: `all 0.8s var(--ease-luxury) ${i * 0.12}s`,
                }}
              >
                <img src={col.thumb} alt={col.title} />
                <div className="coll-overlay">
                  <p
                    style={{
                      fontSize: 9,
                      letterSpacing: 4,
                      color: "var(--gold)",
                      textTransform: "uppercase",
                      marginBottom: 6,
                      fontFamily: "var(--sans)",
                    }}
                  >
                    {col.subtitle}
                  </p>
                  <h3
                    style={{
                      fontFamily: "var(--serif)",
                      fontSize: 30,
                      fontWeight: 300,
                      color: "#FFF",
                      letterSpacing: 1,
                    }}
                  >
                    {col.title}
                  </h3>
                  <span
                    style={{
                      fontSize: 10,
                      color: "rgba(255,255,255,0.5)",
                      letterSpacing: 2,
                      fontFamily: "var(--sans)",
                      marginTop: 4,
                    }}
                  >
                    {col.count} pieces →
                  </span>
                </div>
              </div>
            </Link>
          ))}
        </div>
      </div>
    </section>
  );
}

// ── GIF FEATURE SECTION ──
function GifFeatureSection() {
  const [ref, vis] = useReveal();
  return (
    <section
      ref={ref}
      style={{
        background: "var(--espresso)",
        padding: "6rem 2.5rem",
        overflow: "hidden",
      }}
    >
      <div
        style={{
          maxWidth: 1320,
          margin: "0 auto",
          display: "grid",
          gridTemplateColumns: "repeat(auto-fit, minmax(280px, 1fr))",
          gap: "4rem",
          alignItems: "center",
        }}
      >
        {/* GIF COLUMN */}
        <div
          style={{
            display: "grid",
            gridTemplateColumns: "1fr 1fr",
            gap: 16,
            opacity: vis ? 1 : 0,
            transform: vis ? "none" : "translateX(-40px)",
            transition: "all 0.9s var(--ease-luxury) 0.1s",
          }}
        >
          <div
            style={{
              position: "relative",
              overflow: "hidden",
              aspectRatio: "3/4",
              border: "1px solid rgba(201,168,76,0.2)",
            }}
          >
            <img
              src={couplesImage}
              alt="image"
              style={{
                width: "100%",
                height: "100%",
                objectFit: "cover",
              }}
            />
            <div
              style={{
                position: "absolute",
                inset: 0,
                background: "rgba(201,168,76,0.06)",
              }}
            />
          </div>
          <div style={{ display: "flex", flexDirection: "column", gap: 16 }}>
            <div
              style={{
                overflow: "hidden",
                aspectRatio: "1/1",
                border: "1px solid rgba(201,168,76,0.2)",
                position: "relative",
              }}
            >
              <img
                src={soloImage}
                alt="image"
                style={{ width: "100%", height: "100%", objectFit: "cover" }}
              />
            </div>
            <div
              style={{
                overflow: "hidden",
                flex: 1,
                border: "1px solid rgba(201,168,76,0.2)",
                position: "relative",
              }}
            >
              <img
                src={giftImage}
                alt="diamond sparkle"
                style={{ width: "100%", height: "100%", objectFit: "cover" }}
              />
              <div
                style={{
                  position: "absolute",
                  inset: 0,
                  background: "rgba(15,12,6,0.3)",
                }}
              />
            </div>
          </div>
        </div>

        {/* TEXT */}
        <div
          style={{
            opacity: vis ? 1 : 0,
            transform: vis ? "none" : "translateX(40px)",
            transition: "all 0.9s var(--ease-luxury) 0.25s",
          }}
        >
          <span
            style={{
              fontSize: 10,
              letterSpacing: 5,
              textTransform: "uppercase",
              color: "var(--gold)",
              display: "block",
              marginBottom: 20,
              fontFamily: "var(--sans)",
            }}
          >
            The Bharathi Difference
          </span>
          <h2
            style={{
              fontFamily: "var(--serif)",
              fontSize: "clamp(36px,4.5vw,58px)",
              fontWeight: 300,
              color: "#FFF",
              lineHeight: 1.1,
              letterSpacing: 1,
              marginBottom: "2rem",
            }}
          >
            Where Light
            <br />
            <em style={{ fontStyle: "italic", color: "var(--gold-light)" }}>
              Meets Legacy
            </em>
          </h2>
          <GoldDivider color="var(--gold)" style={{ margin: "0 0 2rem" }} />
          {[
            [
              "Hand-Selected Gemstones",
              "Each stone passes through the hands of our chief gemologist — graded, matched, and certified before setting.",
            ],
            [
              "100-Year Craftmanship",
              "Our goldsmiths apprentice for seven years before touching a Bharathi  piece. Their hands carry a century of knowledge.",
            ],
            [
              "Ethically Sourced",
              "Every material is traced from mine to atelier. We publish full supply chain transparency for each collection.",
            ],
          ].map(([title, desc], i) => (
            <div
              key={title}
              style={{ display: "flex", gap: 16, marginBottom: "1.6rem" }}
            >
              <div
                style={{
                  width: 36,
                  height: 36,
                  border: "1px solid var(--gold)",
                  borderRadius: "50%",
                  display: "flex",
                  alignItems: "center",
                  justifyContent: "center",
                  flexShrink: 0,
                }}
              >
                <span
                  style={{
                    fontFamily: "var(--serif)",
                    fontSize: 14,
                    color: "var(--gold)",
                    fontWeight: 400,
                  }}
                >
                  {i + 1}
                </span>
              </div>
              <div>
                <h4
                  style={{
                    fontFamily: "var(--serif)",
                    fontSize: 18,
                    fontWeight: 400,
                    color: "var(--gold-light)",
                    marginBottom: 4,
                  }}
                >
                  {title}
                </h4>
                <p
                  style={{
                    fontSize: 13,
                    color: "rgba(107,91,62,0.85)",
                    lineHeight: 1.9,
                    fontFamily: "var(--sans)",
                    fontWeight: 300,
                  }}
                >
                  {desc}
                </p>
              </div>
            </div>
          ))}
          <Link to="/about">
            <button className="btn btn-gold" style={{ marginTop: "1rem" }}>
              Our Atelier Story
            </button>
          </Link>
        </div>
      </div>
    </section>
  );
}

// ── BEST SELLERS PREVIEW ──
function BestSellersPreview() {
  const [ref, vis] = useReveal();
  const featured = PRODUCTS.slice(0, 4);
  return (
    <section
      ref={ref}
      style={{ padding: "7rem 2.5rem", background: "var(--cream)" }}
    >
      <div style={{ maxWidth: 1320, margin: "0 auto" }}>
        <div
          style={{
            textAlign: "center",
            marginBottom: "4rem",
            opacity: vis ? 1 : 0,
            transform: vis ? "none" : "translateY(24px)",
            transition: "all 0.8s var(--ease-luxury)",
          }}
        >
          <span
            style={{
              fontSize: 10,
              letterSpacing: 5,
              textTransform: "uppercase",
              color: "var(--gold)",
              display: "block",
              marginBottom: 16,
              fontFamily: "var(--sans)",
            }}
          >
            Most Loved
          </span>
          <h2
            style={{
              fontFamily: "var(--serif)",
              fontSize: "clamp(40px,5vw,62px)",
              fontWeight: 300,
              letterSpacing: 1,
              lineHeight: 1.1,
              marginBottom: "1.4rem",
            }}
          >
            Best <em style={{ fontStyle: "italic" }}>Sellers</em>
          </h2>
          <GoldDivider />
        </div>
        <div
          style={{
            display: "grid",
            gridTemplateColumns: "repeat(auto-fit, minmax(260px, 1fr))",
            gap: 24,
          }}
        >
          {featured.map((p, i) => (
            <ProductCard key={p.id} product={p} delay={i * 0.1} visible={vis} />
          ))}
        </div>
        <div style={{ textAlign: "center", marginTop: "3.5rem" }}>
          <Link to="/bestsellers">
            <button className="btn btn-gold">View All Products</button>
          </Link>
        </div>
      </div>
    </section>
  );
}

// ── FULL-WIDTH MOOD IMAGE ──
function MoodImage() {
  const [ref, vis] = useReveal();
  return (
    <section
      ref={ref}
      style={{ position: "relative", height: 520, overflow: "hidden" }}
    >
      <img
        src="https://images.unsplash.com/photo-1602173574767-37ac01994b2a?w=1800&q=85"
        alt="mood"
        style={{
          width: "100%",
          height: "100%",
          objectFit: "cover",
          objectPosition: "center 30%",
          transform: vis ? "scale(1)" : "scale(1.08)",
          transition: "transform 1.4s var(--ease-luxury)",
        }}
      />
      <div
        style={{
          position: "absolute",
          inset: 0,
          background:
            "linear-gradient(to right, rgba(10,6,2,0.78) 0%, rgba(10,6,2,0.3) 60%)",
        }}
      />
      <div
        ref={ref}
        style={{
          position: "absolute",
          inset: 0,
          display: "flex",
          alignItems: "center",
          padding: "0 clamp(2rem,8vw,8rem)",
        }}
      >
        <div
          style={{
            opacity: vis ? 1 : 0,
            transform: vis ? "none" : "translateY(30px)",
            transition: "all 1s var(--ease-luxury) 0.3s",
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
            A Gift For the Ages
          </span>
          <h2
            style={{
              fontFamily: "var(--serif)",
              fontSize: "clamp(40px,6vw,76px)",
              fontWeight: 300,
              color: "#FFF",
              lineHeight: 1.05,
              letterSpacing: 1,
              marginBottom: "1.6rem",
            }}
          >
            Discover Your
            <br />
            <em style={{ fontStyle: "italic", color: "var(--gold-light)" }}>
              Signature Style
            </em>
          </h2>
          <p
            style={{
              fontSize: 14,
              color: "rgba(255,255,255,0.65)",
              lineHeight: 2,
              maxWidth: 440,
              marginBottom: "2.4rem",
              fontFamily: "var(--sans)",
              fontWeight: 300,
            }}
          >
            Book a private consultation at our SALEM atelier, or explore our
            full collection from anywhere in the world.
          </p>
          <div style={{ display: "flex", gap: 14, flexWrap: "wrap" }}>
            <Link to="/bestsellers">
              <button className="btn btn-gold">Explore Collection</button>
            </Link>
            <Link to="/contact">
              <button className="btn btn-ghost-white">Book Consultation</button>
            </Link>
          </div>
        </div>
      </div>
    </section>
  );
}

// ── TESTIMONIALS ──
function TestimonialsSection() {
  const [ref, vis] = useReveal();
  const [active, setActive] = useState(0);
  useEffect(() => {
    const t = setInterval(
      () => setActive((p) => (p + 1) % TESTIMONIALS.length),
      5500,
    );
    return () => clearInterval(t);
  }, []);
  const t = TESTIMONIALS[active];

  return (
    <section
      ref={ref}
      style={{
        padding: "7rem 2.5rem",
        background: "var(--dark)",
        position: "relative",
        overflow: "hidden",
      }}
    >
      {/* Decorative rings */}
      {[280, 380, 460].map((r, i) => (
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
            border: "1px solid rgba(201,168,76,0.06)",
            pointerEvents: "none",
          }}
        />
      ))}

      <div
        style={{
          maxWidth: 820,
          margin: "0 auto",
          textAlign: "center",
          position: "relative",
        }}
      >
        <span
          style={{
            fontSize: 10,
            letterSpacing: 5,
            color: "var(--gold)",
            textTransform: "uppercase",
            display: "block",
            marginBottom: 20,
            fontFamily: "var(--sans)",
            opacity: vis ? 1 : 0,
            transition: "opacity 0.8s",
          }}
        >
          Client Stories
        </span>
        <h2
          style={{
            fontFamily: "var(--serif)",
            fontSize: "clamp(36px,5vw,58px)",
            fontWeight: 300,
            color: "#FFF",
            letterSpacing: 1,
            marginBottom: "3.5rem",
            opacity: vis ? 1 : 0,
            transition: "opacity 0.8s 0.1s",
          }}
        >
          Worn with{" "}
          <em style={{ fontStyle: "italic", color: "var(--gold-light)" }}>
            Love
          </em>
        </h2>

        {/* Testimonial card */}
        <div
          key={active}
          style={{ animation: "fadeInUp 0.7s var(--ease-luxury) both" }}
        >
          <div
            style={{
              display: "flex",
              justifyContent: "center",
              marginBottom: 20,
            }}
          >
            <Stars count={t.stars} size={15} />
          </div>
          <p
            style={{
              fontFamily: "var(--serif)",
              fontSize: "clamp(17px,2.5vw,23px)",
              fontWeight: 300,
              color: "rgba(255,255,255,0.88)",
              lineHeight: 1.85,
              fontStyle: "italic",
              marginBottom: "2.5rem",
              letterSpacing: 0.4,
            }}
          >
            "{t.text}"
          </p>
          <div
            style={{
              display: "flex",
              flexDirection: "column",
              alignItems: "center",
              gap: 8,
            }}
          >
            <div
              style={{
                width: 52,
                height: 52,
                borderRadius: "50%",
                background: "rgba(201,168,76,0.12)",
                border: "1px solid rgba(201,168,76,0.3)",
                display: "flex",
                alignItems: "center",
                justifyContent: "center",
              }}
            >
              <span
                style={{
                  fontFamily: "var(--serif)",
                  color: "var(--gold)",
                  fontSize: 17,
                  fontWeight: 400,
                }}
              >
                {t.initials}
              </span>
            </div>
            <span
              style={{
                fontSize: 12,
                fontWeight: 500,
                color: "#FFF",
                letterSpacing: 2.5,
                textTransform: "uppercase",
                fontFamily: "var(--sans)",
              }}
            >
              {t.name}
            </span>
            <span
              style={{
                fontSize: 11,
                color: "var(--subtle)",
                letterSpacing: 1,
                fontFamily: "var(--sans)",
              }}
            >
              {t.role}
            </span>
          </div>
        </div>

        {/* Dots */}
        <div
          style={{
            display: "flex",
            justifyContent: "center",
            gap: 10,
            marginTop: "3rem",
          }}
        >
          {TESTIMONIALS.map((_, i) => (
            <button
              key={i}
              onClick={() => setActive(i)}
              style={{
                width: 8,
                height: 8,
                borderRadius: "50%",
                border: "1px solid var(--gold)",
                background: active === i ? "var(--gold)" : "transparent",
                cursor: "pointer",
                transition: "background 0.3s",
              }}
            />
          ))}
        </div>
      </div>
    </section>
  );
}

export default function HomePage() {
  return (
    <>
      <Hero />
      <Marquee
        items={[
          "Handcrafted Excellence",
          "Ethically Sourced",
          "Free Worldwide Shipping",
          "30-Day Returns",
          "Lifetime Warranty",
          "GIA Certified Diamonds",
        ]}
      />
      <CollectionsSection />
      <GifFeatureSection />
      <BestSellersPreview />
      <MoodImage />
      <TestimonialsSection />
    </>
  );
}
