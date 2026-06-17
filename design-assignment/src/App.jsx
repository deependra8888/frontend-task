import { motion, AnimatePresence, useReducedMotion } from "framer-motion";
import { useState, useEffect, useCallback } from "react";
import { clsx } from "clsx";
import { twMerge } from "tailwind-merge";
import "./App.css";

// ─── Utility ───
function cn(...inputs) {
  return twMerge(clsx(inputs));
}

// ─── Assets ───
import cancer from "./assets/hero-collage/cancer.webp";
import blue from "./assets/hero-collage/ive-got-this-blue.webp";
import louise from "./assets/hero-collage/louise-and-millie.webp";
import ron from "./assets/hero-collage/ron-confused.webp";
import sour from "./assets/hero-collage/sour-bitch.webp";
import strength from "./assets/hero-collage/strength.webp";
import unicorn from "./assets/hero-collage/unicorn-born-this-way.webp";
import hufflepuff from "./assets/hero-collage/hufflepuff.webp";
import BodyPositive from "./assets/BodyPositive.webp";
import BobsBurgers from "./assets/Burgers.webp";
import vibes from './assets/carousl/Fuck Bad Vibes-Green.png';
import Gryffindor from './assets/carousl/Gryffindor-Round.png';
import Slytherin from './assets/carousl/Slytherin.png';
import sassy from './assets/carousl/sassy unicorn with attitude sticker.png';
import postOne from "./assets/InstagramCarousl/Post-53.webp";
import postTow from "./assets/InstagramCarousl/Post-60.webp";
import postThree from "./assets/InstagramCarousl/Post-68.webp";
import postFour from "./assets/InstagramCarousl/Post-70.webp";
import postFive from "./assets/InstagramCarousl/Post-72.webp";
import postSix from "./assets/InstagramCarousl/Post-75.webp";

// ─── Data ───
const STICKERS = [
  { id: "ron", src: ron, width: 140, height: 160, sx: 0.1, sy: 0.22, rotate: 0, stackRotate: 42, stackX: -25, stackY: 15, bg: "#F3E8F3", border: "#E9D5E9" },
  { id: "strength", src: strength, width: 160, height: 120, sx: 0.58, sy: 0.05, rotate: 0, stackRotate: -22, stackX: 28, stackY: -12, bg: "#FEF3C7", border: "#FDE68A" },
  { id: "louise", src: louise, width: 200, height: 200, sx: 0.92, sy: 0.08, rotate: 0, stackRotate: -40, stackX: 0, stackY: 0, bg: "#FCE7F3", border: "#FBCFE8" },
  { id: "cancer", src: cancer, width: 160, height: 240, sx: 0.1, sy: 0.6, rotate: 0, stackRotate: 48, stackX: -18, stackY: 22, bg: "#F3E8FF", border: "#E9D5FF" },
  { id: "blue", src: blue, width: 150, height: 150, sx: 0.196, sy: 0.65, rotate: 0, stackRotate: -28, stackX: 20, stackY: -18, bg: "#E0F2FE", border: "#BAE6FD" },
  { id: "unicorn", src: unicorn, width: 220, height: 240, sx: 0.88, sy: 0.5, rotate: 0, stackRotate: 18, stackX: -15, stackY: 14, bg: "#E0F2FE", border: "#BAE6FD" },
  { id: "sour", src: sour, width: 140, height: 140, sx: 0.78, sy: 0.7, rotate: 0, stackRotate: -48, stackX: 16, stackY: 25, bg: "#FEF9C3", border: "#FDE68A" },
  { id: "hufflepuff", src: hufflepuff, width: 220, height: 240, sx: 0.18, sy: 0.02, rotate: 0, stackRotate: 10, stackX: 22, stackY: 18, bg: "#FEF3C7", border: "#FDE68A" },
];

function getZIndex(index, id, isScattered) {
  if (!isScattered && id === "louise") return 999;
  if (isScattered && id === "ron") return 20;
  return index < 2 ? index + 2 : index + 1;
}

// ─── Main App ───
export default function App() {
  const [isScattered, setIsScattered] = useState(false);
  const [isAnimating, setIsAnimating] = useState(false);
  const prefersReducedMotion = useReducedMotion();

  useEffect(() => {
    const timer = setTimeout(() => setIsScattered(true), 100);
    return () => clearTimeout(timer);
  }, []);

  useEffect(() => {
    if (!isScattered) {
      const timer = setTimeout(() => setIsScattered(true), 1000);
      return () => clearTimeout(timer);
    }
  }, [isScattered]);

  const handleSceneClick = useCallback((e) => {
    if (isAnimating) return;
    if (e.target.closest("[data-downbtn]")) return;
    if (isScattered) setIsScattered(false);
  }, [isAnimating, isScattered]);

  const scrollToShop = () => {
    document.getElementById("shop-by-vibe")?.scrollIntoView({ 
      behavior: prefersReducedMotion ? "auto" : "smooth" 
    });
  };

  return (
    <div className="flex flex-col w-full min-h-screen overflow-x-hidden bg-white text-ink font-sans">
      <Header />

      <main>
        <section className="relative w-full h-screen mt-0" aria-label="Hero showcase">
          <div 
            className="scene w-full h-full relative overflow-hidden cursor-pointer font-sans" 
            onClick={handleSceneClick} 
            role="button" 
            tabIndex={0} 
            aria-label="Click to restack stickers"
            onKeyDown={(e) => e.key === 'Enter' && handleSceneClick(e)}
          >
            {STICKERS.map((sticker, i) => (
              <motion.div
                key={sticker.id}
                className="sticker"
                style={{
                  width: sticker.width,
                  height: sticker.height,
                  marginLeft: -sticker.width / 2,
                  zIndex: getZIndex(i, sticker.id, isScattered),
                  backgroundColor: sticker.bg,
                  border: `2px solid ${sticker.border}`,
                }}
                initial={{ x: sticker.stackX, y: sticker.stackY, rotate: sticker.stackRotate, scale: 1 }}
                animate={isScattered ? {
                  x: `calc(${sticker.sx * 100}vw - 50vw)`,
                  y: `calc(${sticker.sy * 100}vh - 50vh)`,
                  rotate: sticker.rotate,
                  scale: 1,
                } : {
                  x: sticker.stackX,
                  y: sticker.stackY,
                  rotate: sticker.stackRotate,
                  scale: 1,
                }}
                transition={{
                  type: isScattered ? "spring" : "tween",
                  stiffness: isScattered ? 180 : undefined,
                  damping: isScattered ? 20 : undefined,
                  duration: isScattered ? undefined : 0.65,
                  ease: isScattered ? undefined : [0.76, 0, 0.24, 1],
                  delay: i * (isScattered ? 0.07 : 0.04),
                }}
                onAnimationStart={() => setIsAnimating(true)}
                onAnimationComplete={() => setIsAnimating(false)}
              >
                <img src={sticker.src} alt="" draggable={false} loading="eager" />
              </motion.div>
            ))}

            <motion.div
              className="hero-text"
              initial={{ opacity: 0 }}
              animate={{ opacity: isScattered ? 1 : 0 }}
              transition={{
                duration: isScattered ? 0.5 : 0.25,
                ease: isScattered ? "easeOut" : "easeIn",
                delay: isScattered ? 0.55 : 0,
              }}
            >
              <h1 className="text-[clamp(36px,5.5vw,68px)] font-black text-black leading-[1.05] tracking-[-1.5px] font-display m-0">
                stick to what
              </h1>
              <div className="subtitle-wrapper">
                <svg viewBox="0 0 260 70" preserveAspectRatio="none">
                  <motion.ellipse
                    cx="130" cy="35" rx="124" ry="30" fill="none" stroke="#fff" strokeWidth="5" strokeLinecap="round" strokeDasharray="700"
                    initial={{ strokeDashoffset: 700 }}
                    animate={{ strokeDashoffset: isScattered ? 0 : 700 }}
                    transition={{
                      duration: isScattered ? 0.9 : 0.25,
                      ease: isScattered ? "easeInOut" : "linear",
                      delay: isScattered ? 0.65 : 0,
                    }}
                  />
                </svg>
                <span className="relative z-[2] block px-4 font-serif text-[clamp(32px,5vw,60px)] font-bold italic text-[#e24798]">
                  you love.
                </span>
              </div>
              <p className="text-[clamp(11px,1.3vw,14px)] text-ink-light leading-[1.7] my-2 mx-0">
                premium vinyl stickers built to last 5+ years.
                <br />
                weatherproof, fade-proof, and way too good to keep to yourself.
              </p>
              <button
                type="button"
                data-downbtn="true"
                onClick={scrollToShop}
                className="inline-flex items-center justify-center w-[42px] h-[42px] bg-ink rounded-full border-none cursor-pointer pointer-events-auto transition-transform duration-200 hover:scale-110 hover:bg-[#333] active:scale-95 focus:outline-none focus:ring-2 focus:ring-brand-lime focus:ring-offset-2"
                aria-label="Scroll to shop section"
              >
                <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="#fff" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round">
                  <polyline points="6 9 12 15 18 9" />
                </svg>
              </button>
            </motion.div>
          </div>
        </section>

        <StatsBar />

        <section id="shop-by-vibe" className="w-full bg-surface-warm">
          <ShopByVibe />
        </section>

        <section aria-label="Featured products carousel">
          <Carousel />
        </section>
      </main>

      <Footer />
    </div>
  );
}

// ─── Header ───
function Header() {
  const [menuOpen, setMenuOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);

  useEffect(() => {
    const handleScroll = () => setScrolled(window.scrollY > 50);
    window.addEventListener("scroll", handleScroll, { passive: true });
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  useEffect(() => {
    const handleKeyDown = (e) => {
      if (e.key === "Escape" && menuOpen) setMenuOpen(false);
    };
    document.addEventListener("keydown", handleKeyDown);
    return () => document.removeEventListener("keydown", handleKeyDown);
  }, [menuOpen]);
  const items = [
    "PROOF & UV RESISTANT",
    "THICK 3 MIL STICKER PAPER",
    "SHIPS IN 2–3 DAYS",
    "RETURNS CONDITION ~ 14 DAYS",
    "LAMINATED MATTE FINISH",
  ];

  return (
    <header>
      <motion.header
      className={cn(
        "z-[1000] flex items-center justify-between w-full px-6 py-4 bg-white transition-shadow duration-300",
        scrolled && "shadow-[0_2px_20px_rgba(0,0,0,0.08)] bg-white/95 backdrop-blur-[10px]"
      )}
      initial={{ y: -100 }}
      animate={{ y: 0 }}
      transition={{ duration: 0.6, ease: "easeOut" }}
    >
      <a href="/" className="flex items-center no-underline" aria-label="Seriously Dorky - Home">
        <svg className="w-[160px] h-12" viewBox="0 0 200 60" fill="none" xmlns="http://www.w3.org/2000/svg" aria-hidden="true">
          {[...Array(12)].map((_, i) => (
            <line key={i} x1="100" y1="2" x2="100" y2="10" stroke="#1a1a1a" strokeWidth="2" strokeLinecap="round" transform={`rotate(${i * 30} 100 6)`} />
          ))}
          <text x="100" y="38" textAnchor="middle" fontFamily="Georgia, 'Times New Roman', serif" fontSize="22" fontWeight="400" fill="#1a1a1a" fontStyle="italic">Seriously</text>
          <text x="100" y="54" textAnchor="middle" fontFamily="Georgia, 'Times New Roman', serif" fontSize="22" fontWeight="700" fill="#1a1a1a" fontStyle="italic">Dorky</text>
        </svg>
      </a>

      <div className="relative flex flex-col items-end">
        <div className="flex items-center gap-0 bg-ink rounded-full pl-4 pr-1.5 py-1.5 relative z-[1001]">
          <button
            type="button"
            className="flex items-center gap-2 bg-transparent border-none text-white font-sans text-sm font-medium cursor-pointer px-3 py-2 rounded-full transition-colors duration-200 hover:bg-white/10 focus:outline-none focus:ring-2 focus:ring-brand-lime focus:ring-offset-2"
            onClick={() => setMenuOpen(prev => !prev)}
            aria-expanded={menuOpen}
            aria-haspopup="true"
            aria-controls="menu-popover"
            aria-label={menuOpen ? "Close menu" : "Open menu"}
          >
            {menuOpen ? (
              <>
                <svg width="16" height="16" viewBox="0 0 16 16" fill="none" aria-hidden="true">
                  <line x1="1" y1="1" x2="15" y2="15" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" />
                  <line x1="15" y1="1" x2="1" y2="15" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" />
                </svg>
                <span className="hidden sm:inline">close</span>
              </>
            ) : (
              <>
                <svg width="18" height="14" viewBox="0 0 18 14" fill="none" aria-hidden="true">
                  <line x1="0" y1="1" x2="18" y2="1" stroke="currentColor" strokeWidth="1.5" />
                  <line x1="0" y1="7" x2="18" y2="7" stroke="currentColor" strokeWidth="1.5" />
                  <line x1="0" y1="13" x2="18" y2="13" stroke="currentColor" strokeWidth="1.5" />
                </svg>
                <span className="hidden sm:inline">menu</span>
              </>
            )}
          </button>

          <button
            type="button"
            className="flex items-center justify-center w-9 h-9 bg-transparent border-none text-white rounded-full cursor-pointer transition-colors duration-200 hover:bg-white/10 focus:outline-none focus:ring-2 focus:ring-brand-lime focus:ring-offset-2"
            aria-label="Toggle theme"
          >
            <svg width="20" height="20" viewBox="0 0 20 20" fill="none" aria-hidden="true">
              <circle cx="10" cy="10" r="4" stroke="currentColor" strokeWidth="1.5" />
              {[0, 45, 90, 135, 180, 225, 270, 315].map((deg, i) => (
                <line key={i} x1="10" y1="1" x2="10" y2="3" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" transform={`rotate(${deg} 10 10)`} />
              ))}
            </svg>
          </button>

          <button
            type="button"
            className="flex items-center justify-center w-9 h-9 bg-[#3a3a3a] border-none text-white rounded-full cursor-pointer transition-colors duration-200 hover:bg-[#4a4a4a] focus:outline-none focus:ring-2 focus:ring-brand-lime focus:ring-offset-2"
            aria-label="Search"
          >
            <svg width="18" height="18" viewBox="0 0 18 18" fill="none" aria-hidden="true">
              <circle cx="8" cy="8" r="6" stroke="currentColor" strokeWidth="1.5" />
              <line x1="12.5" y1="12.5" x2="17" y2="17" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" />
            </svg>
          </button>
        </div>

        <AnimatePresence>
          {menuOpen && (
            <>
              <motion.div
                className="fixed inset-0 z-[999] bg-black/12 backdrop-blur-[2px]"
                initial={{ opacity: 0 }}
                animate={{ opacity: 1 }}
                exit={{ opacity: 0 }}
                transition={{ duration: 0.2 }}
                onClick={() => setMenuOpen(false)}
                aria-hidden="true"
              />
              <motion.nav
                id="menu-popover"
                className="absolute top-[calc(100%+10px)] right-0 w-80 max-w-[calc(100vw-48px)] max-h-[calc(100vh-120px)] bg-surface-menu rounded-[20px] z-[1000] overflow-hidden flex flex-col shadow-[0_4px_6px_-1px_rgba(0,0,0,0.1),0_10px_15px_-3px_rgba(0,0,0,0.1),0_20px_25px_-5px_rgba(0,0,0,0.08)] origin-top-right"
                initial={{ opacity: 0, scale: 0.96, y: -6 }}
                animate={{ opacity: 1, scale: 1, y: 0 }}
                exit={{ opacity: 0, scale: 0.96, y: -6 }}
                transition={{ type: "spring", damping: 30, stiffness: 400 }}
                role="navigation"
                aria-label="Main navigation"
              >
                <div className="flex-1 overflow-y-auto px-6 py-7">
                  <MenuSection label="menu" links={["stickers", "about us", "blog", "faq's", "contact us"]} />
                  <div className="h-px bg-[#c8d8a8] my-5" role="separator" />
                  <MenuSection label="other" links={["policy", "shipping", "returns refunds", "exchange"]} />
                  <div className="h-px bg-[#c8d8a8] my-5" role="separator" />
                  <div>
                    <span className="block text-[13px] text-[#8a9a6a] lowercase mb-3 font-medium">social</span>
                    <div className="flex gap-5" role="list">
                      {["ig", "fb", "pins", "tt"].map(social => (
                        <a key={social} href="#" className="text-base text-ink no-underline font-medium transition-opacity duration-200 hover:opacity-60 focus:outline-none focus:ring-2 focus:ring-brand-lime rounded" role="listitem">
                          {social}
                        </a>
                      ))}
                    </div>
                  </div>
                </div>
              </motion.nav>
            </>
          )}
        </AnimatePresence>
      </div>
    </motion.header>
    <div className="bg-ink text-brand-lime py-3.5 overflow-hidden whitespace-nowrap" role="marquee" aria-label="Product features">
      <div className="inline-flex animate-marquee">
        {[...items, ...items, ...items].map((item, i) => (
          <span key={i} className="inline-flex items-center gap-8 px-8 text-[13px] font-semibold tracking-[1.5px] uppercase">
            {item}
            <svg className="w-3.5 h-3.5 shrink-0" viewBox="0 0 24 24" fill="none" aria-hidden="true">
              <path d="M12 2L14.5 9.5L22 12L14.5 14.5L12 22L9.5 14.5L2 12L9.5 9.5L12 2Z" fill="#C4A35A" />
            </svg>
          </span>
        ))}
      </div>
    </div>
    </header>
  );
}

function MenuSection({ label, links }) {
  return (
    <div>
      <span className="block text-[13px] text-[#8a9a6a] lowercase mb-3 font-medium">{label}</span>
      <nav className="flex flex-col gap-2.5" aria-label={`${label} navigation`}>
        {links.map(link => (
          <a key={link} href="#" className="text-xl text-ink no-underline font-medium transition-opacity duration-200 leading-[1.4] hover:opacity-60 focus:outline-none focus:ring-2 focus:ring-brand-lime rounded px-1 -ml-1">
            {link}
          </a>
        ))}
      </nav>
    </div>
  );
}

// ─── Stats Bar ───
function StatsBar() {
  const stats = [
    { number: "109+", label: "designs", sub: "available right now" },
    { number: "35k+", label: "sticker nerds", sub: "and still counting" },
    { number: "4.9★", label: "rated", sub: "by real humans" },
    { number: "3–5", label: "day shipping", sub: "straight to your door" },
  ];

  return (
    <section className="bg-ink w-full" aria-label="Store statistics">
      <div className="max-w-[1200px] mx-auto grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4">
        {stats.map((stat, i) => (
          <motion.div
            key={i}
            className="px-10 py-8 border-r border-white/10 last:border-r-0 sm:[&:nth-child(2)]:border-r-0 lg:[&:nth-child(2)]:border-r sm:border-b sm:last:border-b-0 lg:border-b-0 text-center sm:text-left"
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ delay: i * 0.1, duration: 0.5 }}
          >
            <h3 className="text-[clamp(36px,4vw,52px)] font-extrabold text-white mb-3 leading-none tracking-[-1px]">{stat.number}</h3>
            <p className="text-xl font-medium text-white mb-1.5 leading-[1.3]">{stat.label}</p>
            <p className="text-sm text-ink-subtle leading-[1.4]">{stat.sub}</p>
          </motion.div>
        ))}
      </div>
    </section>
  );
}

// ─── Shop By Vibe ───
const THEME_TOKENS = {
  orange: {
    normal: { bg: "bg-[#8B3A1A]", text: "text-[#F4DCC9]", subtle: "text-[#C9A88A]", button: "bg-[#F4DCC9] text-[#1A0A00]", tagBorder: "border-[#C9A88A]", tagText: "text-[#F4DCC9]" },
    hover: { bg: "bg-[#6B2A10]", text: "text-[#E8CDB5]", subtle: "text-[#B89878]", button: "bg-[#D4B89A] text-[#1A0A00]", tagBorder: "border-[#B89878]", tagText: "text-[#E8CDB5]" },
  },
  pink: {
    normal: { bg: "bg-[#E85BA8]", text: "text-[#1B081A]", subtle: "text-[#3D1538]", button: "bg-[#1B081A] text-[#FFFEFF]", tagBorder: "border-[#9C005C]", tagText: "text-[#1B081A]" },
    hover: { bg: "bg-[#C23D88]", text: "text-[#2D1028]", subtle: "text-[#4D1A48]", button: "bg-[#2D1028] text-[#FFE4F5]", tagBorder: "border-[#7A0048]", tagText: "text-[#2D1028]" },
  },
};

const CARDS = [
  {
    title: "bob's burgers",
    subtitle: "24 stickers – for the belcher loyalists only",
    tags: ["laptops", "lunch boxes", "water bottles", "bags", "lockers", "notebooks", "fridge"],
    cta: "explore all animal stickers",
    image: BodyPositive,
    theme: "orange",
  },
  {
    title: "body positive",
    subtitle: "5 stickers – love yourself, loudly, on everything",
    tags: ["mirrors", "journals", "laptops", "water bottles", "bags", "phone cases", "planners"],
    cta: "explore all animal stickers",
    image: BobsBurgers,
    theme: "pink",
  },
];

function ShopByVibe() {
  return (
    <div className="max-w-[1200px] mx-auto px-6 py-20">
      <header className="text-center pb-10 max-w-[900px] mx-auto">
        <h1 className="text-[clamp(40px,6vw,72px)] font-extrabold text-ink tracking-[-2px] leading-[1.1] mb-5">
          shop by <span className="text-[#7C3AED] font-extrabold">vibe</span>
        </h1>
        <p className="text-lg text-ink-muted leading-[1.5] font-normal">
          high-quality vinyl stickers for every Potterhead — waterproof, vibrant, and built to live on your water bottle forever.
        </p>
      </header>
      <div className="flex flex-col gap-6 w-full">
        {CARDS.map((card, i) => (
          <motion.article
            key={i}
            initial={{ opacity: 0, y: 40 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, margin: "-50px" }}
            transition={{ delay: i * 0.15, duration: 0.6, ease: "easeOut" }}
          >
            <VibeCard data={card} />
          </motion.article>
        ))}
      </div>
    </div>
  );
}

function VibeCard({ data }) {
  const [hovered, setHovered] = useState(false);
  const t = THEME_TOKENS[data.theme];
  const current = hovered ? t.hover : t.normal;

  return (
    <motion.article
      className={cn(
        "flex flex-col lg:flex-row items-center justify-between rounded-[28px] px-8 py-12 lg:px-14 lg:py-12 cursor-pointer overflow-hidden min-h-[340px] transition-colors duration-400",
        current.bg, current.text
      )}
      onMouseEnter={() => setHovered(true)}
      onMouseLeave={() => setHovered(false)}
      whileHover={{ y: -4 }}
      transition={{ duration: 0.3 }}
      tabIndex={0}
      role="article"
      aria-label={`${data.title} sticker collection`}
    >
      <div className="flex-1 pr-0 lg:pr-12 z-[2] max-w-full lg:max-w-[55%] mb-8 lg:mb-0">
        <div className={cn("transition-transform duration-400", hovered && "translate-x-3")}>
          <h2 className="text-[52px] font-extrabold mb-3 leading-[1.05] tracking-[-2px]">{data.title}</h2>
          <p className={cn("text-[17px] font-medium mb-12 opacity-85", current.subtle)}>{data.subtitle}</p>
        </div>
        <div className="mb-9">
          <p className={cn("text-[15px] font-semibold mb-3.5 lowercase opacity-75 tracking-wide", current.subtle)}>best stuck on:</p>
          <div className="flex flex-wrap gap-2.5">
            {data.tags.map((tag, i) => (
              <span key={i} className={cn("px-3.5 py-1.5 rounded-lg border-[1.5px] text-[13px] font-medium tracking-wide", current.tagBorder, current.tagText)}>
                {tag}
              </span>
            ))}
          </div>
        </div>
        <button
          type="button"
          className={cn(
            "inline-flex items-center gap-2.5 px-7 py-3.5 rounded-full border-none text-[15px] font-bold cursor-pointer transition-all duration-400 lowercase tracking-wide",
            current.button
          )}
        >
          {data.cta}
          <span className={cn("text-lg leading-none inline-block transition-transform duration-300", hovered && "translate-x-1")}>→</span>
        </button>
      </div>
      <div className="flex-0 w-full lg:w-auto relative rounded-[20px] border-[10px] border-white overflow-hidden max-w-[480px] min-w-0 lg:min-w-[320px] aspect-[3/2] shadow-[0_20px_40px_rgba(0,0,0,0.08)] bg-white">
        <img
          src={data.image}
          alt={`${data.title} sticker collection preview`}
          className={cn(
            "w-full h-full object-cover transition-transform duration-500 block rounded-[10px]",
            hovered ? "scale-[0.97]" : "scale-100"
          )}
          style={{ transitionTimingFunction: "cubic-bezier(0.34, 1.56, 0.64, 1)" }}
          loading="lazy"
        />
      </div>
    </motion.article>
  );
}

// ─── Instagram Section ───
function InstagramSection() {
  const images = [postOne, postTow, postThree, postFour, postFive, postSix];

  return (
    <section className="bg-brand-lime px-6 py-20 pb-15 text-center" aria-label="Instagram gallery">
      <div className="flex items-center justify-center gap-6 mb-7 relative">
        <svg className="w-[50px] h-[65px] shrink-0 -rotate-[15deg]" viewBox="0 0 60 80" fill="none" aria-hidden="true">
          <path d="M30 5 L45 25 L35 25 L45 45 L30 35 L30 55 L15 45 L25 45 L15 25 L25 25 Z" fill="#FF6B4A" stroke="#FF6B4A" strokeWidth="3" strokeLinejoin="round"/>
          <circle cx="30" cy="65" r="4" fill="#FF6B4A"/>
        </svg>
        <h2 className="text-[clamp(36px,5vw,56px)] font-extrabold text-ink leading-[1.1] tracking-[-1.5px] m-0">
          our ig is just pure<br />lore and vibes.
        </h2>
        <svg className="w-[50px] h-[65px] shrink-0 rotate-[10deg]" viewBox="0 0 60 80" fill="none" aria-hidden="true">
          <path d="M20 10 Q30 5 40 15 Q50 25 45 40 Q40 55 30 60 Q20 65 15 55 Q10 45 15 30 Q20 15 20 10" fill="#7EC8E3" stroke="#7EC8E3" strokeWidth="2"/>
          <circle cx="25" cy="30" r="3" fill="white"/>
          <circle cx="35" cy="35" r="3" fill="white"/>
          <path d="M22 45 Q28 50 35 45" stroke="white" strokeWidth="2" fill="none" strokeLinecap="round"/>
        </svg>
      </div>
      <a
        href="https://instagram.com/seriouslydorkylic"
        target="_blank"
        rel="noopener noreferrer"
        className="inline-flex items-center gap-2.5 bg-ink text-white px-7 py-3.5 rounded-full text-[15px] font-semibold no-underline mb-12 transition-transform duration-200 hover:scale-105 hover:bg-[#333] focus:outline-none focus:ring-2 focus:ring-brand-lime focus:ring-offset-2"
      >
        <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
          <rect x="2" y="2" width="20" height="20" rx="5" ry="5"/>
          <path d="M16 11.37A4 4 0 1 1 12.63 8 4 4 0 0 1 16 11.37z"/>
          <line x1="17.5" y1="6.5" x2="17.51" y2="6.5"/>
        </svg>
        @seriouslydorkylic
      </a>
      <div className="flex gap-4 justify-center flex-wrap max-w-[1200px] mx-auto">
        {images.map((src, i) => (
          <motion.div
            key={i}
            className="w-[180px] h-[240px] rounded-2xl overflow-hidden shrink-0 shadow-[0_8px_24px_rgba(0,0,0,0.12)] transition-transform duration-300 hover:-translate-y-1.5 hover:scale-[1.02]"
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ delay: i * 0.1, duration: 0.5 }}
          >
            <img src={src} alt={`Instagram post ${i + 1}`} className="w-full h-full object-cover block" loading="lazy" />
          </motion.div>
        ))}
      </div>
    </section>
  );
}

// ─── Newsletter Section ───
function NewsletterSection() {
  const [email, setEmail] = useState("");

  return (
    <section className="bg-brand-lime px-6 py-15 pb-20" aria-label="Newsletter signup">
      <div className="max-w-[1200px] mx-auto flex flex-col lg:flex-row justify-between items-start gap-16 flex-wrap">
        <div className="flex-1 min-w-[320px] max-w-[480px] w-full lg:w-auto">
          <h2 className="text-[clamp(36px,4.5vw,52px)] font-extrabold text-ink leading-[1.05] tracking-[-2px] mb-5">
            sub to the<br />monthly chaos.
          </h2>
          <p className="text-[15px] text-[#3d4a0f] leading-[1.6] mb-2">New drops, secret sales, and sticker inspo — straight to your inbox.</p>
          <p className="text-[15px] text-[#3d4a0f] leading-[1.6] mb-0">No spam. Just vibes.</p>
          <form
            className="flex items-center gap-0 mt-7 bg-[#d4e85a] rounded-full p-1.5 max-w-[420px]"
            onSubmit={(e) => { e.preventDefault(); }}
          >
            <input
              type="email"
              placeholder="email address"
              value={email}
              onChange={(e) => setEmail(e.target.value)}
              className="flex-1 border-none bg-transparent px-5 py-3.5 text-[15px] text-ink outline-none font-sans placeholder:text-[#6b7a1f]"
              aria-label="Email address for newsletter"
              required
            />
            <button
              type="submit"
              className="bg-ink text-white border-none px-7 py-3.5 rounded-full text-[15px] font-semibold cursor-pointer flex items-center gap-2 transition-colors duration-200 hover:bg-[#333] focus:outline-none focus:ring-2 focus:ring-brand-lime focus:ring-offset-2 whitespace-nowrap font-sans"
            >
              lock it in! <span className="text-lg transition-transform duration-200 inline-block">→</span>
            </button>
          </form>
        </div>
        <nav className="flex gap-16 flex-wrap flex-1 justify-start lg:justify-end min-w-[280px]" aria-label="Footer navigation">
          <FooterCol title="the basics" links={["home", "about us", "blog", "faq's", "contact"]} />
          <FooterCol title="vibes" links={["astrology", "bob's burgers", "body positive", "express yourself", "harry potter"]} />
          <FooterCol title="latin vibes" links={["mental status", "space", "tarot card"]} />
          <FooterCol title="socials" links={["instagram", "facebook", "pinterest", "tiktok"]} />
        </nav>
      </div>
    </section>
  );
}

function FooterCol({ title, links }) {
  return (
    <div className="flex flex-col gap-3.5 min-w-[100px]">
      <h4 className="text-sm font-semibold text-[#3d4a0f] lowercase m-0 mb-1">{title}</h4>
      {links.map(link => (
        <a key={link} href="#" className="text-[15px] text-ink no-underline font-medium transition-opacity duration-200 hover:opacity-60 focus:outline-none focus:ring-2 focus:ring-brand-lime rounded">
          {link}
        </a>
      ))}
    </div>
  );
}

// ─── Carousel ───
const PRODUCTS = [
  { id: 1, title: "fuck bad vibes sticker", price: "$4.00", badge: "only 3 left", subtitle: "the energy", description: "good energy only, no exceptions. <br />this one's for your mirror, your desk.", image: vibes },
  { id: 2, title: "stay weird sticker", price: "$4.00", badge: "new", subtitle: "the attitude", description: "embrace your inner weirdo. <br />perfect for laptops and water bottles.", image: Gryffindor },
  { id: 3, title: "good vibes only", price: "$4.00", badge: null, subtitle: "the mood", description: "keep it positive. <br />radiate good energy wherever you go.", image: Slytherin },
  { id: 4, title: "be kind sticker", price: "$4.00", badge: "best seller", subtitle: "the reminder", description: "a gentle reminder to be kind. <br />to yourself and others.", image: sassy },
];

function Carousel() {
  return (
    <section className="bg-carousel-bg py-20 w-full" aria-label="Featured products">
      <style>{`.carousel-scroll::-webkit-scrollbar { display: none; } .carousel-scroll { -ms-overflow-style: none; scrollbar-width: none; }`}</style>

      <div className="text-center mb-15 max-w-[600px] mx-auto px-5">
        <div className="inline-flex items-center gap-1.5 bg-[#f0f0f0] text-ink px-3.5 py-1.5 rounded-full text-[13px] font-semibold mb-6">
          <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
            <polygon points="12 2 15.09 8.26 22 9.27 17 14.14 18.18 21.02 12 17.77 5.82 21.02 7 14.14 2 9.27 8.91 8.26 12 2"/>
          </svg>
          fan favorites
        </div>
        <h2 className="text-5xl font-bold text-white leading-[1.1] m-0 mb-4 tracking-[-0.02em]">
          what everyone's<br />
          <span className="text-carousel-highlight">obsessing</span> over
        </h2>
        <p className="text-base text-[#a0a0a0] m-0 mb-6 leading-[1.5]">
          our best-sellers don't stay in stock long — grab yours before they're gone.
        </p>
      </div>

      <div className="carousel-scroll flex overflow-x-auto gap-4 px-5 snap-x snap-mandatory items-stretch w-full box-border">
        {PRODUCTS.map(product => (
          <ProductCard key={product.id} {...product} />
        ))}
      </div>
    </section>
  );
}

function ProductCard({ image, title, price, badge, subtitle, description }) {
  const [isHovered, setIsHovered] = useState(false);

  return (
    <article
      className={cn(
        "bg-carousel-surface rounded-[14px] shadow-[0_4px_12px_rgba(0,0,0,0.15)] p-[18px] w-[25%] min-w-[280px] h-[420px] shrink-0 border-2 border-ink transition-colors duration-300 snap-start box-border flex flex-col",
        isHovered && "bg-[#f0f0f0]"
      )}
      onMouseEnter={() => setIsHovered(true)}
      onMouseLeave={() => setIsHovered(false)}
      tabIndex={0}
      aria-label={`${title} - ${price}`}
    >
      <div className="mb-3">
        <h2 className="text-lg font-bold text-ink m-0 mb-2 leading-[1.2]">{title}</h2>
        <div className="flex items-center gap-2 flex-wrap">
          <span className="text-[22px] font-bold text-carousel-accent">{price}</span>
          {badge && <span className="bg-carousel-warn text-ink px-2 py-0.5 rounded-2xl text-[10px] font-semibold whitespace-nowrap">{badge}</span>}
        </div>
      </div>

      <div className="flex justify-center items-center py-5 px-3 flex-1 min-h-0 bg-transparent">
        <img
          src={image}
          alt={title}
          className={cn(
            "max-w-full h-auto max-h-[180px] transition-all duration-300 cursor-pointer",
            isHovered ? "scale-90 rotate-0" : "scale-100 -rotate-2"
          )}
          style={{
            transitionTimingFunction: "cubic-bezier(0.34, 1.56, 0.64, 1)",
            filter: isHovered ? "drop-shadow(2px 0 0 #fff) drop-shadow(-2px 0 0 #fff) drop-shadow(0 2px 0 #fff) drop-shadow(0 -2px 0 #fff)" : undefined
          }}
          loading="lazy"
        />
      </div>

      <div className="flex justify-between items-end mt-3 gap-2.5">
        <div className="flex-1 min-w-0 overflow-hidden">
          <h3 className="text-sm font-semibold text-ink m-0 mb-1">{subtitle}</h3>
          <p className="text-[11px] text-[#6b7280] m-0 leading-[1.4]" dangerouslySetInnerHTML={{ __html: description }} />
        </div>
        <div className="flex gap-2 shrink-0">
          <button
            type="button"
            className="w-9 h-9 rounded-full bg-ink text-white border-none cursor-pointer flex items-center justify-center transition-colors duration-300 hover:bg-[#333] focus:outline-none focus:ring-2 focus:ring-carousel-accent"
            aria-label="Add to cart"
          >
            <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
              <path d="M6 2L3 6v14a2 2 0 0 0 2 2h14a2 2 0 0 0 2-2V6l-3-4z"/>
              <line x1="3" y1="6" x2="21" y2="6"/>
              <path d="M16 10a4 4 0 0 1-8 0"/>
            </svg>
          </button>
          <button
            type="button"
            className={cn(
              "w-9 h-9 rounded-full border-none cursor-pointer flex items-center justify-center transition-colors duration-300 focus:outline-none focus:ring-2 focus:ring-carousel-accent",
              isHovered ? "bg-carousel-highlight text-ink" : "bg-ink text-white"
            )}
            aria-label="View product details"
          >
            <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
              <line x1="5" y1="12" x2="19" y2="12"/>
              <polyline points="12 5 19 12 12 19"/>
            </svg>
          </button>
        </div>
      </div>
    </article>
  );
}

// ─── Footer ───
function Footer() {
  return (
    <footer>
      <InstagramSection />
      <NewsletterSection />
    </footer>
  );
}