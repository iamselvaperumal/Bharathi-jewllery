import braceletImg from "../assets/bracelet.png";
import earingImg from "../assets/earing.png";
import necklaceImg from "../assets/necklace.png";
import ringImg from "../assets/ring.png";

// Rings collection product images
import ring1 from "../assets/rings/image1.webp";
import ring2 from "../assets/rings/image2.webp";
import ring3 from "../assets/rings/image3.webp";

// Bracelets collection product images
import bracelet1 from "../assets/braclets/image1.webp";
import bracelet2 from "../assets/braclets/image2.webp";
import bracelet3 from "../assets/braclets/image3.webp";

// Chains/Necklaces collection product images
import chain1 from "../assets/chains/image1.webp";
import chain2 from "../assets/chains/image2.webp";
import chain3 from "../assets/chains/image3.webp";

// Earrings collection product images
import earing1 from "../assets/earings/image1.webp";
import earing2 from "../assets/earings/image2.webp";
import earing3 from "../assets/earings/image3.webp";

export const COLLECTIONS = [
  {
    id: "necklaces",
    title: "Necklaces",
    subtitle: "Adorn with Grace",
    tagline: "Where every curve tells a story",
    hero: necklaceImg,
    thumb: necklaceImg,
    color: "#8B6914",
    count: 48,
    description:
      "Our necklace collection flows from classic solitaire pendants to bold statement pieces. Each one designed to rest perfectly against the skin and catch light from every angle.",
  },
  {
    id: "rings",
    title: "Rings",
    subtitle: "Eternal Bonds",
    tagline: "A circle with no beginning and no end",
    hero: ringImg,
    thumb: ringImg,
    gif: "https://media.giphy.com/media/3oEdva9BUHPHz2yEAA/giphy.gif",
    color: "#7A5C10",
    count: 62,
    description:
      "From delicate stacking rings to show-stopping cocktail pieces, our ring collection spans a century of SALEMian goldsmithing tradition. Every stone is hand-selected for brilliance.",
  },
  {
    id: "earrings",
    title: "Earrings",
    subtitle: "Delicate Whispers",
    tagline: "Frame your face, define your story",
    hero: earingImg,
    thumb: earingImg,
    gif: "https://media.giphy.com/media/xUPGcguWZHRC2HyBRS/giphy.gif",
    color: "#9A7820",
    count: 37,
    description:
      "Whether you prefer the elegance of drops, the classic charm of studs, or the drama of chandelier earrings — our collection offers each style in gold, platinum and precious stones.",
  },
  {
    id: "bracelets",
    title: "Bracelets",
    subtitle: "Wrist Poetry",
    tagline: "Every movement, a moment of beauty",
    hero: braceletImg,
    thumb: braceletImg,
    gif: "https://media.giphy.com/media/l0HlNQ03J5JxX6lva/giphy.gif",
    color: "#85600E",
    count: 29,
    description:
      "Our bracelets range from whisper-thin golden chains to sculptural cuffs that command attention. Each clasp is engineered for security and opened and closed ten thousand times before leaving our atelier.",
  },
];

export const PRODUCTS = [
  {
    id: 1,
    collection: "rings",
    name: "Celestial Diamond Ring",
    price: 4850,
    currency: "$",
    img: ring1,
    hoverImg: ring1,
    badge: "New Arrival",
    material: "18K White Gold · 1.2ct Diamond",
    rating: 5,
    reviews: 48,
    description:
      "A celestial-inspired solitaire ring featuring a round brilliant-cut diamond set in an open pavé halo. Each stone is GIA-certified D-colour, VVS1 clarity.",
  },
  {
    id: 2,
    collection: "necklaces",
    name: "Pearl Cascade Necklace",
    price: 2390,
    currency: "$",
    img: chain1,
    hoverImg: chain1,
    badge: "Bestseller",
    material: "18K Gold · Akoya Pearls",
    rating: 5,
    reviews: 92,
    description:
      "South Sea Akoya pearls, each matched for lustre and nacre thickness, suspended on an 18-karat gold trace chain. A piece for every generation.",
  },
  {
    id: 3,
    collection: "earrings",
    name: "Sapphire Halo Drops",
    price: 3120,
    currency: "$",
    img: earing1,
    hoverImg: earing1,
    badge: "",
    material: "18K Yellow Gold · Ceylon Sapphires",
    rating: 4.8,
    reviews: 31,
    description:
      "Royal blue Ceylon sapphires encircled by a halo of brilliant-cut diamonds. The drop length catches the light beautifully with every turn of the head.",
  },
  {
    id: 4,
    collection: "bracelets",
    name: "Infinity Tennis Bracelet",
    price: 1750,
    currency: "$",
    img: bracelet1,
    hoverImg: bracelet1,
    badge: "Limited",
    material: "18K Rose Gold · Diamonds",
    rating: 5,
    reviews: 64,
    description:
      "A continuous line of round brilliant diamonds set in rose gold. Forty stones, each prong-set for maximum light return. The bracelet that started a movement.",
  },
  {
    id: 5,
    collection: "rings",
    name: "Rose Solitaire",
    price: 5200,
    currency: "$",
    img: ring2,
    hoverImg: ring2,
    badge: "",
    material: "18K Rose Gold · Oval Diamond",
    rating: 4.9,
    reviews: 27,
    description:
      "A 2-carat oval-cut diamond rises from a delicate rose gold band, elongating the finger with effortless grace. A modern heirloom.",
  },
  {
    id: 6,
    collection: "bracelets",
    name: "Emerald Cuff",
    price: 6800,
    currency: "$",
    img: bracelet2,
    hoverImg: bracelet2,
    badge: "Exclusive",
    material: "Platinum · Colombian Emeralds",
    rating: 5,
    reviews: 18,
    description:
      "A sculptural platinum cuff set with fifteen Colombian emeralds of exceptional origin. A collector's piece, limited to twelve globally.",
  },
  {
    id: 7,
    collection: "necklaces",
    name: "Diamond Rivière",
    price: 8900,
    currency: "$",
    img: chain2,
    hoverImg: chain2,
    badge: "Exclusive",
    material: "Platinum · 7ct Total Diamond Weight",
    rating: 5,
    reviews: 9,
    description:
      "Nineteen graduated round brilliant diamonds set in a seamless platinum collar. The rivière — an unbroken river of light around your neck.",
  },
  {
    id: 8,
    collection: "earrings",
    name: "Gold Stud Classics",
    price: 890,
    currency: "$",
    img: earing2,
    hoverImg: earing2,
    badge: "Bestseller",
    material: "18K Gold · Round Brilliants",
    rating: 4.9,
    reviews: 204,
    description:
      "The definitive gold stud earring. A 0.5ct round brilliant in a six-prong setting — the piece every jewellery wardrobe is built around.",
  },
  {
    id: 9,
    collection: "rings",
    name: "Signature Ring Collection",
    price: 3450,
    currency: "$",
    img: ring3,
    hoverImg: ring3,
    badge: "Featured",
    material: "18K Gold · Mixed Gemstones",
    rating: 4.9,
    reviews: 42,
    description:
      "Our signature collection of hand-crafted rings featuring a carefully curated selection of precious gemstones and intricate gold work.",
  },
  {
    id: 10,
    collection: "necklaces",
    name: "Delicate Chain Necklace",
    price: 1890,
    currency: "$",
    img: chain3,
    hoverImg: chain3,
    badge: "Featured",
    material: "18K Gold · Delicate Links",
    rating: 4.8,
    reviews: 56,
    description:
      "An elegantly crafted chain necklace with delicate links, perfect for layering or wearing alone. Timeless sophistication in every wear.",
  },
  {
    id: 11,
    collection: "earrings",
    name: "Signature Earing Pair",
    price: 2240,
    currency: "$",
    img: earing3,
    hoverImg: earing3,
    badge: "Featured",
    material: "18K Gold · Diamond Accents",
    rating: 4.9,
    reviews: 38,
    description:
      "A beautifully designed earing pair combining timeless elegance with contemporary craftsmanship. Perfect for any occasion.",
  },
  {
    id: 12,
    collection: "bracelets",
    name: "Premium Chain Bracelet Set",
    price: 2980,
    currency: "$",
    img: bracelet3,
    hoverImg: bracelet3,
    badge: "Featured",
    material: "18K Gold · Premium Chains",
    rating: 4.9,
    reviews: 45,
    description:
      "A luxurious set of chain bracelets designed to stack beautifully. Each piece meticulously crafted for lasting beauty and durability.",
  },
];

export const TESTIMONIALS = [
  {
    name: "Isabelle Fontaine",
    role: "Fashion Editor, Vogue SALEM",
    text: "The craftsmanship is extraordinary — every piece tells a story. I've never experienced such attention to detail from any jeweller. Bharathi  has become my only choice.",
    stars: 5,
    initials: "IF",
    color: "#C9A84C",
  },
  {
    name: "Amara Osei",
    role: "Creative Director, London",
    text: "My Celestial Ring arrived in the most exquisite packaging I've ever seen. The piece itself is breathtaking under any light. This is luxury truly redefined for the modern era.",
    stars: 5,
    initials: "AO",
    color: "#C9A84C",
  },
  {
    name: "Charlotte Whitmore",
    role: "Lifestyle Blogger",
    text: "I ordered the Pearl Drop Necklace for my anniversary and it exceeded every single expectation. Timeless, elegant, and perfectly made. I receive compliments every time I wear it.",
    stars: 5,
    initials: "CW",
    color: "#C9A84C",
  },
  {
    name: "Priya Sharma",
    role: "Architect, Mumbai",
    text: "The emerald cuff is a sculpture. When I wear it, I understand what it means to carry art on your body. Bharathi  doesn't just make jewellery — they make conversation.",
    stars: 5,
    initials: "PS",
    color: "#C9A84C",
  },
];
